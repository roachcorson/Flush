from shot import *
def f(g,er):
  E=g.evaluate
  for n,a in enumerate(('0,60,359,2','3,-52,380,2','0,48,300,1')):
    E(f"__c.go({a})");E("__c.play()");g.wait_for_timeout(2600);E("document.getElementById('panel').classList.add('off')");g.wait_for_timeout(400);g.screenshot(path=f'a{n}.png')

  E("__c.go(0,60,359,2)");E("__c.nodraw()") if 0 else None
  E("__c.play()");g.wait_for_timeout(2600);E("__c.hit(.27,0,360,0)");g.wait_for_timeout(1500);g.screenshot(path='a3.png');E("__c.skip()")
  E("__c.go(0,60,359,2)");E("__c.play()");g.wait_for_timeout(2400);E("__c.sink()");g.wait_for_timeout(300);E("__c.skip()");g.wait_for_timeout(1500);print('holed',E("__c.done()"));g.screenshot(path='a4.png')
run(f,390,780,2)
o=Image.new('RGB',(1975,780))
for k in range(5):o.paste(Image.open(f'a{k}.png').resize((390,780)),(395*k,0))
o.save('m.png')
