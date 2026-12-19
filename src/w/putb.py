from shot import *
def f(g,er):
  X=lambda s:g.evaluate("__c.xx(%r)"%s)
  g.wait_for_timeout(2500);g.click('#menu');g.click('#sheet [data-s=home]');g.click('#home [data-h=short]');g.wait_for_timeout(1500)
  X("(()=>{closeMap();hole.x=2;hole.z=26;playSpot()})()");g.wait_for_timeout(1500);g.screenshot(path='/tmp/z0.png')
  g.mouse.move(206,528);g.mouse.down();g.mouse.move(206,600,steps=6);g.mouse.move(206,420,steps=4);g.mouse.up();g.wait_for_timeout(250);g.screenshot(path='/tmp/z1.png')
run(f,412,800,2.625,True)
S=Image.new('RGB',(800,400))
for i in range(2):
  im=Image.open(f'/tmp/z{i}.png');w,h=im.size;S.paste(im.crop((int(w*.3),int(h*.5),int(w*.3)+int(w*.4),int(h*.5)+int(w*.4))).resize((400,400)),(i*400,0))
S.save('h.png')
