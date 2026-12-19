from shot import *
def f(g,er):
  E=g.evaluate;C=lambda:g.inner_text('#sc9').replace('\n',' ').replace('\t',' ');n=[0]
  M=lambda:E("(()=>{const m=JSON.parse(localStorage.flush);return JSON.stringify([m.co.i,m.co.sc,m.co.end,m.cb,m.cn,m.cr])})()")
  def s():g.wait_for_timeout(300);g.screenshot(path=f'e{n[0]}.png');n[0]+=1
  def nine():g.click('#play');g.click('#go [data-g=nine]');g.wait_for_timeout(300);g.evaluate("()=>{const b=document.querySelector('#sc9 [data-a=cp-n-sea]');if(b&&!document.querySelector('#sc9').hidden)b.click()}");g.wait_for_timeout(900);g.click('#here');g.wait_for_timeout(900)
  def hole():
    E("__c.fin(4)");g.wait_for_timeout(400);E("__c.sink()");g.wait_for_timeout(300);E("__c.skip()");g.wait_for_timeout(1400);g.mouse.click(195,600);g.wait_for_timeout(500)
  E("__c.gfx(1)");nine();g.click('#mode');print('fresh',C()[-60:]);g.click('#sc9 [data-a=go]');g.wait_for_timeout(700)
  if g.is_visible('#here'):g.click('#here');g.wait_for_timeout(900)
  hole();print('h1',C()[-90:]);g.click('#sc9 [data-a=go]');g.wait_for_timeout(900);g.click('#here');g.wait_for_timeout(900)
  E("__c.hit(.8,0,180,0)");g.wait_for_timeout(300);E("__c.skip()");g.wait_for_timeout(2500);g.mouse.click(195,600);g.wait_for_timeout(1500);print('mid h2',E("__c.st()"))
  g.click('#mode');s();g.click('#sc9 [data-a=new]');print('ask',C()[-170:]);s();g.click('#mode');g.click('#mode');print('backed out',C()[-60:],M())
  g.click('#sc9 [data-a=new]');g.click('#sc9 [data-a=new]');print('ended',C(),M());s()
  g.click('#mode');print('card stays',g.is_visible('#sc9'));g.click('#sc9 [data-a=new]');g.wait_for_timeout(500);print('range',g.inner_text('#big'),g.is_visible('#sc9'))
  nine();print('new round',M());hole()
  for i in range(8):g.click('#sc9 [data-a=go]');g.wait_for_timeout(700);g.click('#here');g.wait_for_timeout(700);hole()
  print('full',C()[-190:],M());s()
run(f,412,800,2,False)
I=Image.new('RGB',(1680,810))
for i in range(4):I.paste(Image.open(f'e{i}.png').convert('RGB').resize((412,800)),(i*420,0))
I.save('h.png')
