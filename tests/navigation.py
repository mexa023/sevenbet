from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',headless=True)
 p=b.new_page(viewport=dict(width=384,height=748))
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto((Path(__file__).resolve().parents[1]/'build/test-web/index.html').as_uri())
 p.wait_for_selector('main')
 p.wait_for_timeout(700)
 def click(a):p.locator('[data-act="'+a+'"]').first.click(timeout=2000)
 for width in [360,384,412]:
  p.set_viewport_size(dict(width=width,height=748))
  for i in [0,1,2,3,4,0]:
   click('tab:'+str(i))
   assert p.evaluate("document.querySelector('main').scrollWidth<=innerWidth")
  click('event:0');click('section:2');click('pick:0:2:0');click('root:2')
  p.fill('#amount','100')
  assert p.inner_text('#result')=='171'
  click('commit');click('saved:0');click('root:0');click('search');p.fill('#query','Nasaf')
  click('event:9');click('back');assert p.input_value('#query')=='Nasaf'
  click('back');click('root:4');click('settings');click('appearance');click('mode:0');click('back');click('back');click('root:0');click('filter');click('toggle:1');click('apply');click('root:0')
  print(width,'OK')
 # Sport: chempionatlar, Liniya taymeri va Kun ekspressi
 p.evaluate("tab=1;nav('home',0,true)")
 assert p.locator('.leagueRail').count()==2 and p.locator('.expressRail').count()==2
 import re
 kick=p.inner_text('[data-kick]')
 assert re.fullmatch(r'\d\d : \d\d : \d\d',kick.strip()),kick
 click('dailyFrom:1:0');assert p.evaluate("page==='daily'&&section===1&&leagueOpen===0")
 p.evaluate("tab=0;nav('home',0,true)")
 assert p.locator('.leagueRail').count()==1 and 'Kibersport LIVE' in p.inner_text('main')
 # Esports: o'yin bo'yicha guruhlar, kibersport Liniya va turnir bannerlari
 p.evaluate("tab=2;nav('home',0,true)")
 assert p.locator('.esTours').count()==2 and p.locator('.gameleague').count()>=6
 assert p.locator('[data-act="event:13"]').count()>0 and p.locator('[data-kick="13"]').count()==1
 click('leagueStar:13');assert p.evaluate("db.leagues.includes(13)");click('leagueStar:13')
 # Betkonstruktor: sport chiplari, jamoaga qo'shish va tozalash
 p.evaluate("db.builder={};nav('builder',0,true)")
 assert p.locator('.bCard').count()==3 and p.locator('.gChips .chip').count()==2
 click('teamPick:1:0');click('teamSet:0');click('teamPick:9:1');click('teamSet:1')
 assert p.evaluate("db.builder['1:0']===1&&db.builder['9:1']===2") and p.locator('.dock .bSum').count()==1
 click('section:1');assert p.locator('.bCard').count()==3
 click('teamClear');assert p.evaluate("Object.keys(db.builder).length===0")
 # Kuponlar skaneri: Skanerlash saqlangan kuponlarni ko'rsatadi
 p.evaluate("nav('scanner',0,true)");click('scan13');assert p.locator('.shade').count()==1
 p.evaluate("$('.shade').remove()")
 assert not errors,errors
 b.close()

