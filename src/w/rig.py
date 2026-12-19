# test pages from any build: the same __c hook shot.py uses, plus w/bot.js (the links rig). Math.random is seeded so pictures repeat
import os,sys,re
sys.path.insert(0,'/home/claude/w')
src=open('/home/claude/w/shot.py').read()
HX=re.search(r'HX="""(.*?)"""',src,re.S).group(1)
from playwright.sync_api import sync_playwright as P
def page(build,out,bot='/home/claude/w/bot.js'):
  s=open(build).read();i=s.rindex("requestAnimationFrame(draw);\n}")
  open(out,'w').write(s[:i]+HX+open(bot).read()+s[i:]);return out
def run(fn,url,w=390,h=780,d=1,touch=False,lite=0):
  with P() as q:
    b=q.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    c=b.new_context(viewport=dict(width=w,height=h),device_scale_factor=d,has_touch=touch);g=c.new_page();er=[]
    g.add_init_script("(()=>{let a=1234567;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})()")
    g.add_init_script("try{localStorage.setItem('flushPv','1');localStorage.setItem('flush',JSON.stringify({lite:%d,tips:0}))}catch(e){}"%lite)
    g.on('pageerror',lambda e:er.append(str(e)+(e.stack or '')[:400]));g.on('console',lambda m:er.append(m.text[:300]) if m.type=='error' and 'ERR_' not in m.text and '403' not in m.text else None)
    g.goto('file://'+url,wait_until='domcontentloaded');g.wait_for_timeout(900);r=fn(g,er);print('errors',er);b.close();return r
