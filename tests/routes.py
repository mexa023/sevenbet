# Har bir marshrut (core/routes.js) ikkala mavzu va uch tilda xatosiz ochilishini tekshiradi.
from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome', headless=True)
    page = browser.new_page(viewport={'width': 384, 'height': 748})
    errors = []
    page.on('pageerror', lambda err: errors.append(str(err)))
    page.goto((Path(__file__).resolve().parents[1] / 'build/test-web/index.html').as_uri())
    page.wait_for_selector('main')
    page.wait_for_timeout(800)
    # Saqlangan kupon sahifasi uchun bitta demo kupon tayyorlanadi.
    page.evaluate("pref.out=false;nav('event',0,true)")
    page.locator('[data-act="pick:0:0:0"]').first.click()
    page.evaluate("nav('coupon',0,true)")
    page.locator('[data-act="commit"]').first.click()
    names = page.evaluate('Object.keys(routes)')
    assert len(names) >= 60, len(names)
    problems = []
    for dark in ('true', 'false'):
        for loc in (2, 0, 1):
            for name in names:
                before = len(errors)
                page.evaluate(f"db.dark={dark};pref.locale={loc};nav('{name}',0,true)")
                if len(errors) > before:
                    problems.append(f'{name} dark={dark} loc={loc}: {errors[-1]}')
                elif page.locator('main').count() != 1:
                    problems.append(f'{name}: main yo‘q')
    assert not problems, problems[:10]
    print(len(names), 'routes OK')
    browser.close()
