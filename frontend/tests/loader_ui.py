"""Check loading states with Chromium against a local production build."""
import os
from playwright.sync_api import sync_playwright, expect

base = "http://127.0.0.1:3000"
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    for width, motion in [(390, "no-preference"), (1280, "reduce")]:
        page = browser.new_page(viewport={"width": width, "height": 780}, reduced_motion=motion)
        page.goto(base, wait_until="domcontentloaded")
        intro = page.locator('[data-omnify-loader="intro"]')
        expect(intro).to_have_count(1)
        if motion == "reduce":
            expect(intro).to_have_css("display", "none")
        else:
            expect(intro).to_have_css("pointer-events", "none")
            expect(intro).to_have_css("visibility", "hidden", timeout=4000)
        page.evaluate("localStorage.setItem('user_token', 'local-loader-test')")
        requests = []
        page.route("**/api/v1/c/inbox", lambda route: requests.append(route))
        page.goto(base + "/onboarding", wait_until="domcontentloaded")
        loader = page.locator('[data-omnify-loader="screen"]')
        expect(loader).to_be_visible()
        expect(loader).to_have_accessible_name("Opening Omnify")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        active = loader.evaluate("(el) => el.getAnimations({subtree:true}).length")
        assert (active == 0 if motion == "reduce" else active > 0)
        if os.getenv("TEST_SHOTS"):
            page.screenshot(path=f"/tmp/loader-{width}.png")
        for _ in range(80):
            if requests:
                break
            page.wait_for_timeout(50)
        assert requests
        for request in requests:
            request.fulfill(status=503, headers={"Access-Control-Allow-Origin": base}, json={})
        expect(page.get_by_text("Retry", exact=True)).to_be_visible()
        expect(loader).to_have_count(0)
        print("PASS", width, motion, "intro, dashboard loading and retry")
        page.close()
    browser.close()
