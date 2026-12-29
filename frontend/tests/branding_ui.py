"""Check Omnify's shared visual identity against a local production build."""
import os
from playwright.sync_api import sync_playwright, expect

base = "http://127.0.0.1:3000"
mark = "/images/omnify.svg"
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    for width in [320, 390, 768, 1280]:
        page = browser.new_page(viewport={"width": width, "height": 844}, reduced_motion="reduce")
        page.set_default_timeout(5000)
        for route in ["/", "/login", "/register", "/forgot-password", "/verify-otp", "/new-password", "/onboarding"]:
            if route == "/onboarding":
                page.evaluate("localStorage.setItem('user_token', 'local-test')")
                page.route("**/api/v1/c/inbox", lambda r: r.fulfill(
                    headers={"Access-Control-Allow-Origin": base},
                    json={"user": {"id":1, "name":"Alex"}, "chats":[]}))
            page.goto(base + route, wait_until="domcontentloaded")
            if route == "/onboarding" and page.get_by_label("Open navigation").count() == 0:
                page.locator(".ws-top").wait_for()
            if route == "/onboarding" and page.get_by_label("Open navigation").is_visible():
                page.get_by_label("Open navigation").click()
            logos = page.locator('[data-omnify-logo]:visible')
            expect(logos.first).to_be_visible()
            for logo in logos.all():
                expect(logo).to_have_text("Omnify")
                img = logo.locator('img')
                expect(img).to_have_attribute("src", mark)
                assert img.evaluate("async el => {await el.decode(); return el.naturalWidth>0 && Math.abs(el.width-el.height)<1}")
                rect = logo.bounding_box()
                assert rect['x'] >= -1 and rect['x']+rect['width'] <= width+1, (width, route, rect)
            if route == "/":
                expect(page.locator('link[rel=icon][href="/images/omnify.svg"]')).to_have_count(1)
                expect(page.locator('link[rel=apple-touch-icon]')).to_have_count(1)
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (width,route)
            if os.getenv("TEST_SHOTS") and width in (320,1280):
                page.screenshot(path=f"/tmp/brand-{width}-{route[1:]}.png")
        print("PASS",width,"home, account pages, navigation, icons")
        page.close()
    browser.close()
