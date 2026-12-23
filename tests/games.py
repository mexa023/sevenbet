from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',headless=True)
 p=b.new_page(viewport=dict(width=384,height=748))
 errors=[]
 p.on('pageerror',lambda e:(errors.append(str(e)),print(e,flush=True)))
 p.goto((Path(__file__).resolve().parents[1]/'build/test-web/index.html').as_uri())
 p.wait_for_selector('main',timeout=6500)
 p.wait_for_timeout(700)
 def click(a):p.locator('[data-act="'+a+'"]').first.click(timeout=2000)
 def grab(n):p.screenshot(path='seven'+n+'.png')
 for w in [360,412,384]:
  p.set_viewport_size(dict(width=w,height=748))
  for label in ['home','games','casino','hub','categories','providers','all']:
   p.evaluate("""n=>{tab=n==='games'?4:n==='casino'?3:0;nav(['home','games','casino'].includes(n)?'home':n==='all'?'browse':'hall',({hub:2,categories:4,providers:3,all:9})[n]||0,true)}""",label)
   assert p.evaluate("document.querySelector('main').scrollWidth<=innerWidth"),label
   if w==384:grab(label)
 # Demo balans bo'sh bo'lsa, o'yin o'rniga demo to'ldirish sahifasi ochiladi
 p.evaluate("pref.out=false;acct.funds=0;nav('media',3,true)")
 click('play');assert p.evaluate("page")=='deposit'
 click('payMethod:10');click('fund:50000');click('fundConfirm:50000')
 assert p.evaluate("acct.funds===50000&&page==='media'")
 click('play');assert p.locator('#playzone').count()==1
 p.evaluate("gameState=null;acct.funds=100000;nav('home',0,true)")
 # Kazino ichki sahifalari: Promo, Saralanganlar/Ko'rildi, Oxirgi o'yinlar
 p.evaluate("nav('hall',0,true)");t=p.inner_text('main')
 assert 'Turnirlar' in t and 'Promo kod' in t and p.locator('.tourCard').count()==3
 p.evaluate("nav('hall',2,true)");assert 'Oxirgi o‘yinlar' in p.inner_text('main')
 click('hallSeen');assert p.evaluate("arg===1&&section===1") and p.locator('.gameGrid .posterCard').count()>=1
 click('section:0');assert p.evaluate("section===0")
 # Games → Barchasi: toifa chiplari, filtr, o'yinlar menyusi, djekpot va yuklanish ekrani
 p.evaluate("tab=4;nav('home',0,true)");assert p.locator('.jackpot').count()==1
 click('gamesHub:0');assert p.evaluate("page==='gamesHub'&&arg===0") and p.locator('footer.gFoot button').count()==4
 assert p.locator('.gCard').count()==6 and 'Yutuq quyidagicha' in p.inner_text('main')
 click('gcat:3');assert p.evaluate("arg===3&&section===0") and p.locator('.gCard').count()==7
 click('gfilter');click('section:1');assert p.evaluate("section===1")
 click('gcat:9');assert p.locator('.gCard').count()==24
 # Demo garov: MIN 3000, X2, X/2, MAX, tanlash; o'yin boshida yechiladi, yakunda yutuq qo'shiladi
 p.evaluate("pref.stake=3000;acct.funds=100000;nav('media',2,true)")
 click('stake:1');assert p.evaluate("pref.stake===6000");click('stake:2');assert p.evaluate("pref.stake===3000")
 click('stake:0');assert p.evaluate("pref.stake===3000");click('stakePick');click('stakeSet:10000');assert p.evaluate("pref.stake===10000")
 click('stake:3');assert p.evaluate("pref.stake===100000");click('stake:0')
 click('gHistory');p.evaluate("$('.shade')?.remove()")
 click('play');assert p.evaluate("acct.funds===97000") and p.locator('.launch').count()==1
 p.wait_for_timeout(1500);assert p.locator('.launch').count()==0
 p.evaluate("acct.funds=1000;gameState=null;nav('media',2,true)");click('play');assert p.evaluate("page")=='deposit'
 p.evaluate("acct.funds=100000")
 p.evaluate("gameState=null;nav('home',0,true)")
 click('media:0');click('mediaStar:0');assert p.evaluate('db.media.includes(0)')
 p.evaluate('back()')
 for i in range(16):
  p.evaluate('id=>nav("media",id,true)',i)
  click('play')
  if i in (0,4,12):grab('play'+str(i))
  p.evaluate("""i=>{let g=gameState;switch(i){
  case 3:case 14:move(15);break;
  case 4:for(let j=0;j<6;j++)g.deck.forEach((v,k)=>{if(v===j)move(k)});break;
  case 6:break;
  case 7:g.started-=11000;break;
  case 9:move(0);move(0);move(0);break;
  case 12:move(1);break;
  case 15:[1,3,5,7,16].forEach(move);break;
  default:move(0)}}""",i)
  if i in [2,13]:
   for _ in range(2 if i==2 else 4):p.wait_for_timeout(320);p.evaluate('move(0)')
  if i==6:p.wait_for_timeout(4000);p.evaluate('gameState.seq.forEach(move)')
  p.wait_for_selector('.reward',timeout=3600)
  print(i,p.inner_text('.reward'),flush=True)
  click('play');p.evaluate('back()');assert p.locator('[data-act="play"]').count()==1
 # Yangi o'yinlar (16–23): har biri yakunlanadi, garov yechiladi va natija ko'rsatiladi
 finish_moves={16:'move(2)',17:'move(12)|move(0)',18:'move(0)|move(6)',19:'move(30)|move(31)',20:'move(0)',21:'move(5)|if(gameState&&!gameState.ended)move(7)',22:'move(9)',23:'move(4)|move(7)'}
 for gid,mv in finish_moves.items():
  p.evaluate(f"acct.funds=100000;pref.stake=3000;gameState=null;nav('media',{gid},true)")
  click('play');assert p.evaluate("acct.funds===97000")
  for step in mv.split('|'):
   p.evaluate(step);p.wait_for_timeout(1300 if gid==17 else 50)
  p.wait_for_selector('.reward',timeout=3000)
  print(gid,p.inner_text('.reward').split('\n')[0],flush=True)
  if gid==16:grab('coin')
 p.evaluate("acct.funds=100000;gameState=null;nav('media',19,true)");click('play')
 p.evaluate("move(30)");p.evaluate("const m=gameState.mines;const safe=[...Array(25).keys()].find(i=>!m.includes(i));move(safe)")
 assert p.evaluate("gameState.opened.length===1&&gameState.mult>1")
 p.evaluate("move(31)");assert p.evaluate("gameState.ended&&gameState.pts>25")
 assert p.evaluate('scores.rounds')==25
 p.reload();p.wait_for_selector('main')
 assert p.evaluate('scores.rounds===25 && db.media.includes(0)')
 assert not errors,errors
 print('OK')
 b.close()
