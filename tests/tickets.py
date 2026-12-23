from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',headless=True)
 p=b.new_page(viewport=dict(width=384,height=748))
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto((Path(__file__).resolve().parents[1]/'build/test-web/index.html').as_uri())
 p.wait_for_selector('main');p.wait_for_timeout(650)
 def click(a):
  p.locator('[data-act="'+a+'"]').first.click(timeout=5000)
  assert not errors,errors
 def shot(n):
  if w==384:p.evaluate("document.getElementById('snack').textContent=''");p.screenshot(path='demo14'+n+'.png')
  assert p.evaluate("document.querySelector('main').scrollWidth<=innerWidth"),n
 def go(s):p.evaluate(s)
 for w in [384,360,412]:
  p.set_viewport_size(dict(width=w,height=748))
  go("pref.wide14=false;db.history=[];db.dark="+str(w==360).lower()+";db.coupon={};db.media=[10];db.watched=[];db.fav=[];db.seen=[100,103,0];db.fromCasino[100]=true;nav('fav',0,true)")
  shot('fav');click('fav:4');click('event:4');click('eventMenu');click('monitor:4');click('back')
  click('section:1');shot('mix');click('leagueStar:0');click('section:2');shot('watch');click('monitor:4');assert p.evaluate("db.watched.length===0")
  click('section:3');shot('seen');click('clearFav');click('confirmClear');assert p.evaluate("!db.seen.length && db.fav.length===1")
  click('root:2');shot('coupon');click('newSlip');shot('make');click('sportChoice:-1');click('marketChoice:-1');click('countChoice');click('setCount:3');click('dayChoice');click('setDays:7');click('createSlip');shot('filled')
  assert p.evaluate('Object.keys(db.coupon).length===3')
  click('commit');click('saved:0');shot('detail');click('settle:0');click('settled14:0');click('back');click('root:2');click('loadSlip');shot('load');p.fill('#code14','1');click('find14');click('useQuick:1');click('commit')
  shot('history');click('wide14');shot('wide');click('histFilter');shot('filter');click('filter14:0');click('filter14:1');click('apply14')
  assert p.evaluate('filtered14().length===1')
  click('stats');shot('stats');go('back()');click('period14');shot('period');click('dates14');click('applyDates14')
  click('sale14');click('ticketMenu:0');click('sell14:0');click('sold14:0');assert p.evaluate('db.history[0].state===5')
  click('histFilter');click('filter14:0');click('apply14');click('ticketMenu:0');click('hide14:0');click('type14');click('hidden14');click('mode14:3');click('ticketMenu:0');click('hide14:0')
  click('type14');click('mode14:0');click('saved:0');click('reuse:0');click('emptySlip');click('removeAll14')
  assert p.evaluate('db.history.length===2&&!db.history[0].hidden&&!Object.keys(db.coupon).length')
  print(w,'OK',flush=True)
 p.reload();p.wait_for_selector('main');assert p.evaluate("db.history.length===2&&db.history[0].state===5")
 assert not errors,errors
 b.close()


