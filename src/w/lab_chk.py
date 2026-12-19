from shot import *
def f(g,er):
  X=lambda s:g.evaluate("__c.xx(%r)"%s)
  g.wait_for_timeout(2500);g.evaluate("document.documentElement.classList.add('notips')")
  g.click('#menu');g.click('#sheet [data-s=home]');g.click('#home [data-h=short]');g.wait_for_timeout(2500)
  print('lab flag button:',g.evaluate("document.getElementById('flag').textContent"),'| hidden',g.evaluate("document.getElementById('flag').hidden"))
  g.screenshot(path='/tmp/lab_chk.png')
run(f,412,800,2,True)
