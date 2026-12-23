from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',headless=True)
 p=b.new_page(viewport=dict(width=384,height=748))
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto((Path(__file__).resolve().parents[1]/'build/test-web/index.html').as_uri())
 p.wait_for_timeout(3700)
 assert not errors,errors
 for w in [360,384,412]:
  p.set_viewport_size(dict(width=w,height=748))
  results=p.evaluate("""()=>{
  let tested=0, failures=[];
  for(let d of [true,false]){
   db.dark=d;
   pref.scheduled=false;for(let [name,k] of [...Array.from({length:5},(_,k)=>['menu',k]),...('profile settings security pin auth messages support about manage deposit withdraw chat callback social scanner notifications daily results stream localSport codes qr mirror builder log appearance format bet mail push widget'.split(' ').map(n=>[n,0]))]){
    const go=()=>{menuTab=k;nav(name,0,true)};
    go();
    const buttons=[...document.querySelectorAll('header button,main button')].map(e=>e.dataset.act).filter(a=>a!=='back'&&!a.startsWith('root:'));
    if($('main').scrollWidth>innerWidth+1)failures.push(name+k+' overflow');
    for(const action of buttons){
     pref.scheduled=false;go();const el=app.querySelector('[data-act="'+action+'"]');if(!el)continue;
     el.click();tested++;
     if(app.innerText.includes('Ushbu xizmat oflayn'))failures.push(name+' '+action);
     if(['menu','profile','settings'].includes(name)&&page===name&&!$('.shade')&&!action.startsWith('shortcut'))failures.push(name+' unchanged '+action);
    }
   }
  }return {tested,failures:[...new Set(failures)]}
  }""");print(w,results);assert not results["failures"]
  assert not errors,errors[:6]
 p.evaluate("pref.scheduled=false;db.dark=false;pref.demoPin=false;pref.allowEmail=false;pref.locale=2;menuTab=0;nav('menu',0,true)")
 p.set_viewport_size(dict(width=384,height=748))
 for n in ['menu','settings','profile','security','pin','auth','daily','other','game','support']:
  p.evaluate("menuTab="+str({'other':4,'game':3}.get(n,0))+";nav('"+('menu' if n in ['other','game'] else n)+"',0,true)")
  p.screenshot(path='check13'+n+'.png')
 p.evaluate("""()=>{
 const click=a=>{const e=app.querySelector('[data-act="'+a+'"]');if(!e)throw Error(a);e.click()};
 nav('profile',0,true);click('choose:0');click('choice0:1');if(val13(0)!=='Aziz')throw Error('edit');
 nav('settings',0,true);click('deposit');click('payMethod:0');click('fund:10000');click('fundConfirm:10000');if(acct.funds!==10000)throw Error('fund');
 click('withdraw');click('fund:10000');click('fundConfirm:-10000');if(acct.funds!==0)throw Error('fund');
 click('language');click('locale:0');if(!app.innerText.includes('Settings'))throw Error('lang');
 click('language');click('locale:2');click('exit');click('logout13');click('profile');click('login13');
 }""")
 p.reload();p.wait_for_timeout(3500)
 assert p.evaluate("val13(0)==='Aziz'&&!pref.out&&acct.ledger.length===2")
 assert not errors,errors[:6]
 print('flows OK')
 b.close()

