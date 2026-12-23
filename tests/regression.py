from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="chrome", headless=True)
    page = browser.new_page(viewport={"width":384, "height":748})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto((Path(__file__).resolve().parents[1]/'build/test-web/index.html').as_uri())
    page.wait_for_selector("main")
    page.wait_for_timeout(800)
    def click(action):
        page.locator(f'[data-act="{action}"]').first.click(timeout=5000)
        assert not errors, errors

    click('search')
    page.fill('#query','  Orbita  ')
    click('queryType:1')
    assert page.locator('#results .posterCard').count()==1
    click('mediaStar:5')
    assert page.input_value('#query').strip()=='Orbita'
    click('queryType:3')
    page.fill('#query','xxxxxx')
    assert 'topilmadi' in page.inner_text('#results')
    click('back')
    click('line')
    assert page.evaluate("section===1")
    click('period:1')
    assert page.locator('.countryBlock').count()==1
    click('back')
    click('list:0')
    click('expand:0')
    click('event:0')
    click('back')
    assert page.locator('.children').count()==1
    click('back')
    click('root:4')
    click('shortcut:2')
    click('tournaments')
    assert 'Turnirlar' in page.inner_text('header')
    click('back')
    click('settings')
    click('markets')
    click('fold:0')
    assert page.locator('.group .odds').count()==3
    click('fold:0')
    assert page.locator('.group .odds').count()==4
    page.evaluate("nav('event',0,true)")
    click('pick:0:0:0')
    click('root:2')
    page.fill('#amount','45678')
    page.reload()
    page.wait_for_selector('main')
    click('root:2')
    assert page.input_value('#amount')=='45678'
    assert not errors, errors
    print('Search, filters, back, tournaments, markets, amount OK')
    browser.close()
