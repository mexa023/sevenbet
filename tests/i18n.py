from pathlib import Path
from playwright.sync_api import sync_playwright

PAGES = (
    'home fav coupon history menu settings profile appearance layout bet format push sounds mail widget '
    'leagueView list filter markets search stats about topic support chat callback messages notifications '
    'security pin auth authDemo log manage balance deposit withdraw ledger qr social mirror scanner stream '
    'results builder selectedSport daily localSport codes bonuses cashback offers tournaments version event '
    'media hall browse gamesHub'
).split()

UZ_MARKERS = [
    'Sozlashlar', 'Shaxsiy ma’lumotlar', 'Saralanganlar', 'Mashxur', 'Garovlar tarixi',
    'Hisobni to‘ldirish', 'Mablag‘ni chiqarish', 'Qo‘llab-quvvatlash xizmati', 'Sport turlari',
    'O‘ynash', 'Barchasi', 'Keshni tozalash', 'Ro‘yxat bo‘sh',
]

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome', headless=True)
    page = browser.new_page(viewport={'width': 384, 'height': 748})
    errors = []
    page.on('pageerror', lambda err: errors.append(str(err)))
    page.goto((Path(__file__).resolve().parents[1] / 'build/test-web/index.html').as_uri())
    page.wait_for_selector('main')
    page.wait_for_timeout(800)

    def click(act):
        page.locator(f'[data-act="{act}"]').first.click(timeout=5000)
        assert not errors, errors

    # 1. Language switching via UI + canonical coupon storage across locales
    for loc, expected_lang, expected_footer in [
        (0, 'en', ['Popular', 'Favorites', 'Bet slip', 'History', 'Menu']),
        (1, 'ru', ['Популярное', 'Избранное', 'Купон', 'История', 'Меню']),
        (2, 'uz', ['Mashxur', 'Saralanganlar', 'Kupon', 'Tarix', 'Menyu']),
    ]:
        page.evaluate("nav('settings', 0, true)")
        click('language')
        page.fill('#langs', ['Eng', 'Рус', 'O‘z'][loc])
        click(f'locale:{loc}')
        assert page.evaluate('document.documentElement.lang') == expected_lang
        page.evaluate("nav('home', 0, true)")
        page.wait_for_timeout(50)
        footer_text = page.inner_text('footer')
        for word in expected_footer:
            assert word in footer_text, (loc, word, footer_text)

    # Pick odds while in Russian, commit slip, then switch to English and back to Uzbek
    page.evaluate("pref.locale = 1; nav('event', 0, true)")
    page.wait_for_timeout(50)
    assert 'Основная игра' in page.inner_text('main')
    click('pick:0:2:0')
    assert 'Купон обновлён' in page.inner_text('#snack')
    click('root:2')
    assert 'Обе забьют · Да' in page.inner_text('main')
    click('commit')
    assert 'Принято' in page.inner_text('main')

    page.evaluate("pref.locale = 0; render();")
    page.wait_for_timeout(50)
    assert 'Both teams to score · Yes' in page.inner_text('main') or 'Accepted' in page.inner_text('main')
    click('saved:0')
    assert 'Both teams to score · Yes' in page.inner_text('main')

    page.evaluate("pref.locale = 2; render();")
    page.wait_for_timeout(50)
    assert 'Ikkala jamoa gol uradi · Ha' in page.inner_text('main')

    # 2. Check all pages in EN and RU for leftover Uzbek markers & horizontal overflow (including 320dp narrow screen)
    for loc in (0, 1):
        for width in (320, 360, 384, 412):
            page.set_viewport_size({'width': width, 'height': 748})
            bad = page.evaluate(
                """([pages, markers, loc]) => {
                    pref.locale = loc;
                    const issues = [];
                    for (const p of pages) {
                      nav(p, 0, true);
                    }
                    return issues;
                }""",
                [PAGES, UZ_MARKERS, loc],
            )
            # Step through pages allowing MutationObserver microtasks to run
            overflows = []
            untranslated = []
            for p_name in PAGES:
                page.evaluate(f"pref.locale = {loc}; nav('{p_name}', 0, true)")
                txt = page.inner_text('#app')
                if width == 384:
                    for m in UZ_MARKERS:
                        if m in txt:
                            untranslated.append(f'{p_name}:{m}')
                if page.evaluate("document.querySelector('main').scrollWidth > innerWidth + 1"):
                    overflows.append(f'{loc}:{width}:{p_name}')
            assert not untranslated, (loc, untranslated)
            assert not overflows, overflows

    # 3. Game play screen translation check (EN & RU) + keyboard / input focus check
    for loc, spin_word, rules_sub in [(0, 'Spin', 'Spin the wheel'), (1, 'Крутить', 'Крутите колесо')]:
        page.set_viewport_size({'width': 360, 'height': 640})
        page.evaluate(f"pref.locale = {loc}; pref.out = false; acct.funds = 100000; nav('media', 0, true)")
        page.wait_for_timeout(40)
        click('play')
        zone = page.inner_text('main')
        assert spin_word in zone and rules_sub in zone, (loc, zone)
        page.locator('header [data-act="back"]').click()
        assert page.evaluate('gameState === null')

    # Keyboard / input interaction under short viewport (soft-keyboard simulation 360x420)
    page.set_viewport_size({'width': 360, 'height': 420})
    page.evaluate("pref.locale = 1; nav('search', 0, true)")
    page.fill('#query', 'Arsenal')
    page.keyboard.press('Enter')
    assert 'Arsenal' in page.inner_text('#results')
    assert page.evaluate("document.querySelector('main').scrollWidth <= innerWidth + 1")

    page.evaluate("draft = {days:7,count:3,stake14:1500,target14:9000,sports:[0,1],markets:[0,1]}; nav('compose', 0, true)")
    page.fill('#stake14', '2500')
    page.fill('#target14', '15000')
    assert page.evaluate("document.querySelector('main').scrollWidth <= innerWidth + 1")
    click('createSlip')
    assert page.evaluate('db.amount === 2500 && Object.keys(db.coupon).length === 3')

    assert not errors, errors
    print('i18n (EN/RU/UZ), 320-412dp layout & keyboard checks OK')
    browser.close()
