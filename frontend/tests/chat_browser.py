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
    for route in ["/login", "/onboarding"]:
        page.locator('input[type=email]').fill(email)
        page.locator('input[type=password]').fill(password)
        page.locator('button[type=submit]').click()
        page.wait_for_url(BASE + route)
    expect(page.locator(".ws-welcome h1")).to_contain_text(name)
    expect(page.locator(".chat-app")).to_have_count(0)
    expect(page.locator(".ws-profile")).to_contain_text(email.lower())
    if os.environ.get("TEST_SHOTS"):
        page.screenshot(path=f"/tmp/home{width}.png")
    if width < 720:
        page.get_by_label("Open navigation").click()
        page.locator("dialog nav").get_by_text("Messages", exact=True).click()
    else:
        page.get_by_role("link",name="Manage apps",exact=True).last.click()
        expect(page.get_by_role("heading",name="Apps",exact=True)).to_be_visible()
        page.get_by_role("link",name="Done").click()
        page.locator(".ws-tile").filter(has_text="Messages").get_by_role("link").click()
        expect(page.locator(".ws-sidebar .ws-current")).to_have_text("Messages")
    page.wait_for_url(BASE+"/onboarding/messages")
    expect(page.locator(".ws-top")).to_have_count(1)
    expect(page.get_by_role("status").filter(has_text="Connected")).to_be_visible()
    return page

def check_mobile_thread(page, sender):
    # Simulate a keyboard that resizes and then pans only the visual viewport.
    draft = page.get_by_placeholder("Type a message")
    draft.focus()
    page.evaluate("""() => {
      const vv = window.visualViewport;
      Object.defineProperty(vv, 'height', {configurable:true, value:365});
      vv.dispatchEvent(new Event('resize'));
      Object.defineProperty(vv, 'offsetTop', {configurable:true, value:72});
      vv.dispatchEvent(new Event('scroll'));
    }""")
    expect(page.locator(".ws-top")).to_be_hidden()
    expect(page.locator(".show-person strong")).to_contain_text("Alice")
    status = page.locator(".show-person small")
    expect(status).to_have_text("Online")
    sender.fill("typing a reply")
    expect(status).to_have_text("typing…")
    sender.fill("")
    draft.fill("First line\nSecond line\nThird line\nFourth line")
    page.wait_for_function("""() => {
      const rect = s => document.querySelector('.thread ' + s).getBoundingClientRect();
      const top = rect('header'), list = rect('.history'), bottom = rect('.composer');
      return top.top === 72 && top.bottom === list.top && list.height > 0 &&
        list.bottom === bottom.top && bottom.bottom === 437 &&
        rect('textarea').bottom <= bottom.bottom && rect('textarea').top >= bottom.top;
    }""")
    if os.environ.get("TEST_SHOTS"):
        page.screenshot(path="/tmp/keyboard.png", clip={"x":0,"y":72,"width":390,"height":365})
    # At landscape keyboard height even a short conversation can overflow.
    page.evaluate("""() => {
      const vv = window.visualViewport;
      Object.defineProperty(vv, 'height', {configurable:true, value:205});
      vv.dispatchEvent(new Event('resize'));
    }""")
    page.wait_for_function("""() => {
      const log = document.querySelector('.history');
      return log.clientHeight < log.scrollHeight &&
        Math.abs(log.scrollHeight - log.clientHeight - log.scrollTop) < 2;
    }""")
    draft.fill("")
    draft.blur()
    page.evaluate("""() => {
      const vv = window.visualViewport;
      delete vv.height;
      delete vv.offsetTop;
      vv.dispatchEvent(new Event('resize'));
    }""")
    page.wait_for_function("""() => document.querySelector('.composer')
        .getBoundingClientRect().bottom === window.innerHeight""")
    page.get_by_label("Back to chats").click()
    expect(page.locator(".ws-top")).to_be_visible()
    page.locator(".people button").first.click()
    expect(page.locator(".thread article").first).to_be_visible()
    print("PASS mobile header, presence, keyboard pan, multiline draft and back navigation")

def run(browser):
    alice = sign_in(browser, "Alice", 1320)
    bob = sign_in(browser, "Bobby", 390)
    print("PASS separate desktop and mobile sessions")
    alice.get_by_placeholder("Search by name, @ID or email").fill("Bobby " + suffix)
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
    check_mobile_thread(bob, field)
    # The language switch must work even when the browser lacks native AI.
    bob.evaluate("""() => {
      Object.defineProperty(window, 'LanguageDetector', {configurable:true, value:undefined});
      Object.defineProperty(window, 'Translator', {configurable:true, value:undefined});
    }""")
    bob.locator(".thread .language-button").click()
    dialog = bob.locator(".reading-dialog")
    expect(dialog.locator("p, input:disabled")).to_have_count(0)
    expect(dialog.locator("input[value=device]")).to_be_enabled()
    expect(dialog.locator("input[value=off]")).to_be_checked()
    expect(dialog.locator("select")).to_be_visible()
    if os.environ.get("TEST_SHOTS"):
        bob.screenshot(path="/tmp/compact-language.png")
    dialog.get_by_text("Save preferences").click()
    expect(dialog).to_have_count(0)
    alice.locator(".thread .language-button").click()
    desktop = alice.locator(".reading-dialog")
    desktop.locator("select").select_option("fr")
    desktop.locator("input[value=device]").check()
    desktop.get_by_text("Save preferences").click()
    expect(desktop).to_have_count(0)
    bob.locator(".thread .language-button").click()
    dialog.locator("select").select_option("hi")
    dialog.locator("input[value=device]").check()
    dialog.get_by_text("Save preferences").click()
    expect(dialog).to_have_count(0)
    expect(bob.get_by_text("Download language pack", exact=False)).to_be_visible()
    expect(bob.locator("article")).to_contain_text("Hello from desktop")
    # Clear browser-only preferences to check the account-backed read.
    for page, language in [(alice, "fr"), (bob, "hi")]:
        page.evaluate("""() => Object.keys(localStorage).filter(k => k.startsWith('omnify:reading:')).forEach(k => localStorage.removeItem(k))""")
        page.evaluate("() => window.dispatchEvent(new Event('focus'))")
        expect(page.locator(".thread .language-button span")).to_have_text(language)
        page.locator(".thread .language-button").click()
        settings = page.locator(".reading-dialog")
        expect(settings.locator("select")).to_have_value(language)
        expect(settings.locator("input[value=device]")).to_be_checked()
        settings.locator("input[value=off]").check()
        settings.get_by_text("Save preferences").click()
        expect(settings).to_have_count(0)
    print("PASS independent language settings, on/off and fallback pack without browser AI")
    # Simulate browser models so CI never downloads packs or sends private text to a provider.
    bob.evaluate("""() => {
      Object.defineProperty(window, 'LanguageDetector', {configurable:true, value:{
        availability: async () => 'available',
        create: async () => ({ detect: async () => [{detectedLanguage:'en',confidence:0.98}] })
      }});
      Object.defineProperty(window, 'Translator', {configurable:true, value:{
        availability: async () => 'available',
        create: async ({targetLanguage}) => ({
          translate: async text => targetLanguage === 'hi' ? 'नमस्ते' : 'Bonjour',
          destroy: () => {}
        })
      }});
    }""")
    def preferences(language, mode):
        bob.locator(".thread .language-button").click()
        settings = bob.locator(".reading-dialog")
        settings.locator("select").select_option(language)
        settings.locator(f'input[value="{mode}"]').check()
        if os.environ.get("TEST_SHOTS") and mode == "device":
            bob.screenshot(path="/tmp/language.png")
        settings.get_by_text("Save preferences").click()
        expect(settings).to_have_count(0)
    preferences("hi", "device")
    expect(bob.locator("article")).to_contain_text("नमस्ते")
    expect(alice.locator("article")).to_contain_text("Hello from desktop")
    bob.get_by_text("Show original", exact=True).click()
    expect(bob.locator("article")).to_contain_text("Hello from desktop")
    bob.get_by_text("Show translation", exact=True).click()
    expect(bob.locator("article")).to_contain_text("नमस्ते")
    preferences("fr", "device")
    expect(bob.locator("article")).to_contain_text("Bonjour")
    preferences("fr", "off")
    expect(bob.locator("article")).to_contain_text("Hello from desktop")
    # A missing settings table must not block the dialog or local translation.
    def fail_settings(route):
        route.fulfill(status=500, json={"message":"Service unavailable"},
                      headers={"Access-Control-Allow-Origin": BASE})
    bob.route("**/api/v1/c/language", fail_settings)
    preferences("hi", "device")
    expect(bob.locator("article")).to_contain_text("नमस्ते")
    bob.locator(".thread .language-button").click()
    expect(bob.locator(".reading-dialog p")).to_have_count(0)
    expect(bob.locator(".reading-dialog select")).to_have_value("hi")
    bob.get_by_label("Close language settings").click()
    bob.unroute("**/api/v1/c/language", fail_settings)
    preferences("hi", "off")
    expect(bob.locator("article")).to_contain_text("Hello from desktop")
    print("PASS incoming translation, original toggle, language changes and opt-out")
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
    if os.environ.get("TEST_SHOTS"):
        alice.screenshot(path="/tmp/chat.png")
        bob.screenshot(path="/tmp/mobile.png")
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
    alice.locator(".ws-sidebar nav").get_by_text("Home",exact=True).click()
    expect(bob.locator(".thread header small")).to_have_text("Offline")
    expect(alice.locator(".ws-recent").first).to_contain_text("Bobby")
    alice.locator(".ws-recent").first.click()
    expect(alice.locator(".thread header")).to_contain_text("Bobby")
    search=alice.get_by_label("Search apps",exact=True)
    search.fill("Home")
    search.press("Enter")
    alice.locator(".ws-rail").get_by_text("New message",exact=True).click()
    expect(alice.get_by_placeholder("Search by name, @ID or email")).to_be_focused()
    alice.get_by_label("Account menu").click()
    alice.locator(".ws-top").get_by_text("Log out",exact=True).click()
    alice.wait_for_url(BASE+"/login")
    alice.goto(BASE+"/onboarding")
    alice.wait_for_url(BASE+"/login")
    print("PASS Home, recent conversations, search, quick actions and logout")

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
