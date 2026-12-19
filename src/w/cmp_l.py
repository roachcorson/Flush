from shot import *
def f(g,er):
  X=lambda s:g.evaluate("__c.xx(%r)"%s)
  g.wait_for_timeout(2500);X("mem.lite=true;save();setGfx&&setGfx()")
  g.evaluate("document.documentElement.classList.add('notips')");g.click('#play');g.click('#go [data-g=nine]');g.wait_for_timeout(300);g.evaluate("()=>{const b=document.querySelector('#sc9 [data-a=cp-n-sea]');if(b&&!document.querySelector('#sc9').hidden)b.click()}");g.wait_for_timeout(2500);g.click('#here');g.wait_for_timeout(2200)
  X("goHole(5)");g.wait_for_timeout(2000);g.click('#here');g.wait_for_timeout(1800);g.screenshot(path='/tmp/lite_tee6.png')
  X("(()=>{hole.x=hole.pin.x+1.5;hole.z=hole.pin.z-3;setShotC()})()");g.wait_for_timeout(1800);g.screenshot(path='/tmp/lite_g6.png')
run(f,412,800,1.5,True)
