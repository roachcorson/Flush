# night mode (range + Lab) and swipe-trail timing
from shot import *
def f(g,er):
  X=lambda s:g.evaluate("__c.xx(%r)"%s)
  n=[0]
  def sh(name):
    g.screenshot(path=f'/tmp/v9_{n[0]:02d}_{name}.png');n[0]+=1
  g.wait_for_timeout(3000)
  g.evaluate("document.documentElement.classList.add('notips')")
  g.click('#moon');g.wait_for_timeout(2500);sh('night_range_ready')
  cx,cy=206,528
  g.mouse.move(cx,cy);g.mouse.down();g.mouse.move(cx,700,steps=10);g.wait_for_timeout(300);sh('night_pull')
  g.mouse.move(cx+8,380,steps=3);g.mouse.up()
  t0=g.evaluate("performance.now()");rows=[]
  for k in range(14):
    g.wait_for_timeout(500);rows.append((round((g.evaluate("performance.now()")-t0)/1000,1),round(X("ft"),2),bool(X("trail")),X("st")))
  print('trail timing (wall s, sim ft, trail set, st):',rows)
  X("shot&&st=='fly'&&(ft=Math.max(ft,(shot.land||0)-.4))");g.wait_for_timeout(1200);sh('night_land')
  for t in range(40):
    g.wait_for_timeout(500)
    if X("st")=='down':break
  g.wait_for_timeout(2500);sh('night_card')
  X("st=='down'&&next()");g.wait_for_timeout(1500)
  g.click('#menu');g.click('#sheet [data-s=home]');g.click('#home [data-h=short]');g.wait_for_timeout(2500);sh('night_lab')
  X("(()=>{closeMap();hole.x=-23.5;hole.z=13;hole.pin=PP[0];playSpot()})()");g.wait_for_timeout(2200);sh('night_lab_chip')
  X("(()=>{hole.x=hole.pin.x+1.5;hole.z=hole.pin.z-3;setShotC&&0;playSpot()})()");g.wait_for_timeout(2200);sh('night_lab_putt')
run(f,412,800,2,True)
