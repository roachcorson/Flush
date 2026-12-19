from shot import *
def f(g,er):
  E=g.evaluate;B=lambda:g.inner_text('#bag').replace('\n',' ');E("__c.gfx(1)");g.wait_for_timeout(500)
  def fl(dx,n=6):
    r=E("JSON.stringify((r=>[r.left+r.width/2,r.top+r.height/2])(bag.getBoundingClientRect()))");x,y=eval(r);g.mouse.move(x,y);g.mouse.down()
    for i in range(1,n+1):g.mouse.move(x,y+dx*i/n)
    g.mouse.up();g.wait_for_timeout(250)
  print('start',B());fl(-30);print('flick up',B(),'row open',g.is_visible('#clubs'));fl(30);fl(30);print('two down',B());fl(-150,20);print('long slide up',B())
  g.click('#bag');g.wait_for_timeout(300);print('tap opens',g.is_visible('#clubs'),'pct on Normal:',E("document.querySelectorAll('#clubs em').length"));g.click('#clubs [data-c=iron]')
  g.click('#opt');g.click('#set button[data-v="0.55"]');g.wait_for_timeout(200);g.click('#opt');g.wait_for_timeout(300);print('easy',B());g.screenshot(path='e0.png');g.click('#bag');g.wait_for_timeout(400);g.screenshot(path='e1.png');print(g.inner_text('#clubs').replace('\n',' '));g.click('#clubs [aria-pressed=true]');g.wait_for_timeout(200)
  g.click('#play');g.click('#go [data-g=nine]');g.wait_for_timeout(300);g.evaluate("()=>{const b=document.querySelector('#sc9 [data-a=cp-n-sea]');if(b&&!document.querySelector('#sc9').hidden)b.click()}");g.wait_for_timeout(900);g.click('#here');g.wait_for_timeout(1500);print('hole',B());g.click('#bag');g.wait_for_timeout(400);g.screenshot(path='e2.png');print(g.inner_text('#clubs').replace('\n',' '));g.click('#clubs [aria-pressed=true]');g.wait_for_timeout(200);fl(-30);print('flick on hole',B())
  E("__c.fin(6)");g.wait_for_timeout(700);print('green',B());g.screenshot(path='e3.png');fl(30);print('off putter',B());fl(-30);print('back',B())
  g.click('#opt');g.click('#set >> text=Tour');g.wait_for_timeout(300);print('tour',B())
run(f,412,800,2,False)
I=Image.new('RGB',(1664,800))
for i in range(4):I.paste(Image.open(f'e{i}.png').convert('RGB').resize((412,800)),(i*416,0))
I.save('h.png')
