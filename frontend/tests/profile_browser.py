"""Run against two local databases with the frontend and backend running."""
import os
import secrets
import re
from playwright.sync_api import sync_playwright, expect

base = "http://localhost:3000"
suffix = secrets.token_hex(4)

def account(browser, name, width, handle):
    page = browser.new_page(viewport={"width":width,"height":800})
    page.set_default_timeout(10000)
    page.goto(base+"/register")
    page.locator("#username").fill(name)
    page.locator("#handle").fill(handle)
    for target in ("/login","/onboarding"):
        page.locator("input[type=email]").fill(f"{name}.{suffix}@example.test")
        page.locator("input[type=password]").fill("Test!8971")
        page.locator("button[type=submit]").click()
        page.wait_for_url(base+target)
    expect(page.locator(".ws-welcome h1")).to_contain_text(name)
    return page

def check(browser):
    alice = account(browser,"Alice",1280,"alice_"+suffix)
    bob = account(browser,"Bobby",360,"")
    bob.goto(base+"/onboarding/settings")
    expect(bob.get_by_label("Omnify ID",exact=True)).to_have_value(re.compile("user[0-9]+"))
    bob.get_by_label("Display name").fill("Robert")
    bob.get_by_label("Omnify ID",exact=True).fill("bob_"+suffix)
    bob.get_by_label("Profile photo").set_input_files("public/images/logo.png")
    expect(bob.get_by_text("Change photo",exact=True)).to_be_visible()
    bob.get_by_text("Save changes").click()
    expect(bob.locator(".ws-profile img")).to_be_visible()
    bob.reload()
    expect(bob.get_by_label("Display name")).to_have_value("Robert")
    assert bob.evaluate("document.documentElement.scrollWidth <= innerWidth")
    if os.getenv("TEST_SHOTS"):
        bob.screenshot(path="/tmp/mobile-settings.png")
    print("PASS persistent profile, automatic ID and photo on mobile")
    alice.goto(base+"/onboarding/messages")
    alice.locator(".contacts input").fill("@bob_"+suffix)
    result=alice.locator(".people button").first
    expect(result).to_contain_text("Robert")
    expect(result.locator("img")).to_be_visible()
    result.click()
    alice.get_by_placeholder("Type a message").fill("Test message")
    alice.get_by_label("Send", exact=True).click()
    expect(alice.locator("article")).to_contain_text("Test message")
    bob.goto(base+"/onboarding/messages")
    bob.locator(".people button").first.click()
    bob.get_by_label("Block user",exact=True).click()
    expect(bob.locator(".contact-card")).to_contain_text("@alice_"+suffix)
    if os.getenv("TEST_SHOTS"):
        bob.screenshot(path="/tmp/mobile-block.png")
    bob.get_by_text("Block account",exact=True).click()
    expect(bob.locator(".block-notice")).to_contain_text("You blocked")
    expect(alice.locator(".block-notice")).to_contain_text("Messaging unavailable")
    expect(alice.locator(".thread textarea")).to_have_count(0)
    alice.reload()
    expect(alice.locator(".people button").first).to_contain_text("Messaging unavailable")
    alice.locator(".people button").first.click()
    bob.goto(base+"/onboarding/settings")
    bob.get_by_role("button",name="Unblock",exact=True).click()
    expect(alice.get_by_placeholder("Type a message")).to_be_visible()
    expect(alice.locator(".show-person img")).to_be_visible()
    bob.get_by_text("Remove",exact=True).click()
    bob.get_by_label("Display name").fill("Bobby")
    bob.get_by_text("Save changes").click()
    expect(alice.locator(".show-person")).to_contain_text("Bobby")
    expect(alice.locator(".show-person img")).to_have_count(0)
    print("PASS ID search, photo visibility, block, reload, unblock, live name and photo removal")

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    try:
        check(browser)
    except Exception:
        for ctx in browser.contexts:
            for page in ctx.pages:
                print(page.url,page.locator("body").inner_text()[:350])
        raise
    finally:
        browser.close()
