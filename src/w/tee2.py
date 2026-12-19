from shot import *
def f(g,er):
  X=lambda s:g.evaluate("__c.xx(%r)"%s)
  g.wait_for_timeout(2500);g.click('#play');g.click('#go [data-g=nine]');g.wait_for_timeout(300);g.evaluate("()=>{const b=document.querySelector('#sc9 [data-a=cp-n-sea]');if(b&&!document.querySelector('#sc9').hidden)b.click()}");g.wait_for_timeout(2500)
  X("mapZoom(4,W*.5,H*.78)");g.wait_for_timeout(800);g.screenshot(path='/tmp/t0.png')
  X("map.v=null;mzUI()");g.click('#here');g.wait_for_timeout(1500)
  g.click('#opt');g.wait_for_timeout(300);g.click('#lite [data-v=\"1\"]');g.click('#opt');g.wait_for_timeout(2500);g.screenshot(path='/tmp/t1.png')
run(f,412,800,2.625,True)
im=[Image.open(f'/tmp/t{i}.png') for i in range(2)]
S=Image.new('RGB',(2*540,1050))
for i,m in enumerate(im):S.paste(m.resize((540,1050)),(i*540,0))
S.save('h.png')
