import os,json
from shot_old import *
def f(g,er):
  E=g.evaluate
  # range first: header flag button must still be there
  g.wait_for_timeout(800)
  print('range: flag display',repr(E("document.getElementById('flag').style.display")),'view hidden',E("document.getElementById('view').hidden"))
  g.screenshot(path='/tmp/w_range.png')
  E("__c.go(1)");E("__c.play()");g.wait_for_timeout(2500)
  g.screenshot(path='/tmp/w_a.png')
  g.set_viewport_size(dict(width=844,height=390));g.wait_for_timeout(1800);g.screenshot(path='/tmp/w_land.png')
  g.click('#vm');g.wait_for_timeout(2500);g.screenshot(path='/tmp/w_landmap.png')
  g.click('#vg');g.wait_for_timeout(1500)
  g.set_viewport_size(dict(width=360,height=640));g.wait_for_timeout(1800);g.screenshot(path='/tmp/w_small.png')
  # leaving the course restores the header button
  E("__c.xx('leaveHole()')");g.wait_for_timeout(800)
  print('after leaving: flag display',repr(E("document.getElementById('flag').style.display")),'view hidden',E("document.getElementById('view').hidden"))
run(f,390,780,1)
o=Image.new('RGB',(390+390+844+844+360,780),'white');x=0
for n in ['w_range','w_a','w_land','w_landmap','w_small']:
  im=Image.open(f'/tmp/{n}.png');o.paste(im,(x,0));x+=im.width
o.resize((o.width*2//3,o.height*2//3)).save('/tmp/ww.png')
