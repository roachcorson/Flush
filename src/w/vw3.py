import os,json
from shot_old import *
def f(g,er):
  E=g.evaluate
  cls=lambda:E("document.getElementById('view').className+' / vg:'+document.getElementById('vg').className+' vm:'+document.getElementById('vm').className")
  E("__c.gfx(1)");E("__c.go(1)");E("__c.play()");g.wait_for_timeout(2500)
  print('LITE ready      ',cls())
  g.click('#vm');g.wait_for_timeout(2000);print('LITE after Map  ','map',E("__c.xx('!!map')"),cls())
  g.click('#vg');g.wait_for_timeout(2000);print('LITE after Shot ','map',E("__c.xx('!!map')"),cls(),E("__c.st()"))
  g.screenshot(path='/tmp/x_lite.png')
  E("__c.gfx(0)");g.wait_for_timeout(1500)
  E("__c.hit(.9,0)");g.wait_for_timeout(500);print('in flight       ',cls(),E("__c.st()"))
  E("__c.skip()")
  for _ in range(40):
    if E("__c.st()")=='down':break
    g.wait_for_timeout(250)
  g.wait_for_timeout(1500);print('landed (down)   ',cls(),E("__c.st()"))
  g.click('#vm');g.wait_for_timeout(2000);print('Map from landed ','map',E("__c.xx('!!map')"),cls())
  g.click('#vg');g.wait_for_timeout(1500)
  g.click('#mode');g.wait_for_timeout(1200);print('scorecard open  ',cls(),'sc9 hidden',E("document.getElementById('sc9').hidden"))
  g.screenshot(path='/tmp/x_card.png')
  print('tap Map while card open ->',E("document.getElementById('vm').click(),__c.xx('!!map')"))
run(f,390,780,1)
