"""Run with Python Playwright and Chromium against the running local chat lab."""
import secrets
import os
from playwright.sync_api import sync_playwright, expect

BASE = "http://localhost:3000"
suffix = secrets.token_hex(4)
mobile_sockets = []

def sign_in(browser, name, width):
    page = browser.new_page(viewport={"width": width, "height": 800})
    if width < 720:
        def track(socket):
            mobile_sockets.append((socket, socket.connect_to_server()))
        page.route_web_socket("**/socket.io/**", track)
    page.set_default_timeout(12000)
    page.on("pageerror", lambda exc: print(str(exc)[:120]))
    email = f"{name}.{suffix}@example.test"
    password = "Lab!7" + secrets.token_hex(8)
    page.goto(BASE + "/register")
    page.locator("#username").fill(name + " " + suffix)
    for route in ["/login", "/onboarding/messages"]:
        page.locator('input[type=email]').fill(email)
        page.locator('input[type=password]').fill(password)
        page.locator('button[type=submit]').click()
        page.wait_for_url(BASE + route)
    expect(page.get_by_role("status").filter(has_text="Connected")).to_be_visible()
    return page

def run(browser):
    alice = sign_in(browser, "Alice", 1320)
    bob = sign_in(browser, "Bobby", 390)
    print("PASS separate desktop and mobile sessions")
    alice.get_by_placeholder("Search by name or exact email").fill("Bobby " + suffix)
    alice.locator(".people button").first.click()
    field = alice.get_by_placeholder("Type a message")
    field.fill("Hello from desktop 👋")
    field.press("Enter")
    expect(bob.locator(".stamp b")).to_have_text("1")
    expect(alice.get_by_label("Delivered", exact=True)).to_be_visible()
    bob.locator(".people button").first.click()
    expect(bob.locator("article")).to_contain_text("Hello from desktop")
    expect(alice.get_by_label("Read", exact=True)).to_be_visible()
    print("PASS search, realtime, unread, delivery and read receipts")
    bob.get_by_label("Message options").click()
    bob.get_by_role("button", name="Reply", exact=True).click()
    bob.get_by_placeholder("Type a message").fill("Hi from mobile")
    expect(alice.get_by_text("typing…", exact=True)).to_be_visible()
    bob.get_by_label("Send", exact=True).click()
    expect(alice.locator("blockquote")).to_contain_text("Hello from desktop")
    alice.locator(".mine .options").first.click()
    alice.get_by_role("button", name="Edit", exact=True).click()
    field.fill("Edited hello")
    field.press("Enter")
    expect(bob.locator("blockquote")).to_have_text("Edited hello")
    for page in (alice, bob):
        assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
    bob.get_by_label("Find messages").click()
    bob.get_by_placeholder("Search this conversation").fill("edited")
    expect(bob.locator(".find-panel p")).to_have_text("Edited hello")
    bob.get_by_label("Close search").click()
    print("PASS typing, reply, edit, history search, mobile layout")
    alice.on("dialog", lambda d: d.accept())
    alice.locator(".mine .options").first.click()
    alice.get_by_role("button", name="Delete", exact=True).click()
    expect(bob.locator("article em")).to_have_text("Message deleted")
    bob.reload()
    bob.locator(".people button").first.click()
    expect(bob.locator("article em")).to_have_text("Message deleted")
    expect(bob.locator("blockquote")).to_have_text("Message deleted")
    print("PASS delete, reload and persistence")
    bob.context.set_offline(True)
    # Offline emulation alone leaves established WebSockets open in Chromium.
    client, server = mobile_sockets[-1]
    server.close()
    client.close()
    expect(alice.locator(".thread header small")).to_have_text("Offline", timeout=40000)
    field.fill("Delivered after reconnect")
    field.press("Enter")
    expect(alice.get_by_label("Sent", exact=True)).to_be_visible()
    bob.context.set_offline(False)
    expect(bob.locator("article").last).to_contain_text("Delivered after reconnect", timeout=20000)
    expect(alice.locator(".mine article").last.get_by_label("Read", exact=True)).to_be_visible()
    print("PASS offline message and automatic reconnect")

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
    try:
        run(browser)
    except Exception:
        for context in browser.contexts:
            for page in context.pages:
                print(page.url, page.locator("body").inner_text()[:350])
        raise
    finally:
        browser.close()
