from shot import *
def f(g,er):
  X=lambda s:g.evaluate("__c.xx(%r)"%s)
  g.wait_for_timeout(2500);g.evaluate("document.documentElement.classList.add('notips')")
  g.click('#menu');g.click('#sheet [data-s=home]');g.click('#home [data-h=short]');g.wait_for_timeout(2000)
  X("(()=>{closeMap();hole.pin=PP[2];hole.x=PP[2].x+1;hole.z=PP[2].z-14;playSpot()})()");g.wait_for_timeout(2200);g.screenshot(path='/tmp/fl_lab.png')
run(f,412,800,2,True)
