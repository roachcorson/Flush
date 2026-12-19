# the GitHub build: a small page, a style sheet, the pictures and sounds, the code, and an offline helper.
# File names carry a hash of their contents, so a phone only fetches what actually changed.
import re,hashlib,json,os,glob
s=open('/home/claude/w/index.html').read()
H=lambda t:hashlib.sha1(t.encode()).hexdigest()[:10]
out='/home/claude/out/site/'
for f in glob.glob(out+'*'):os.remove(f)
# 1. the big style block (it carries the font) becomes its own file
sts=[m for m in re.finditer(r'<style>(.*?)</style>',s,re.S)]
big=max(sts,key=lambda m:len(m.group(1)));css=big.group(1);cn=f'flush.{H(css)}.css'
open(out+cn,'w').write(css);s=s[:big.start()]+f'<link rel="stylesheet" href="{cn}">'+s[big.end():]
# 2. the main script: pictures and sounds out to the assets file, code to the game file
scr=[m for m in re.finditer(r'<script>(.*?)</script>',s,re.S)];main=max(scr,key=lambda m:len(m.group(1)));code=main.group(1)
A=[];parts=[];last=0
for m in re.finditer(r'[A-Za-z0-9+/=]{4000,}',code):
    st,en=m.span();q=max(code.rfind("'",0,st),code.rfind('"',0,st));qc=code[q]
    assert code[en]==qc and '\n' not in code[q:st],(code[st-80:st],code[en:en+5])
    parts.append(code[last:st]+qc+'+__A['+str(len(A))+']+'+qc);A.append(m.group(0));last=en
parts.append(code[last:]);code=''.join(parts)
assets='var __A='+json.dumps(A)+';';an=f'assets.{H(assets)}.js';open(out+an,'w').write(assets)
gn=f'game.{H(code)}.js';open(out+gn,'w').write(code)
reg="<script>if('serviceWorker'in navigator&&(location.protocol=='https:'||location.hostname=='localhost'))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))</script>"
s=s[:main.start()]+f'<script src="{an}"></script><script src="{gn}"></script>'+reg+s[main.end():]
open(out+'Flush.html','w').write(s)
files=['Flush.html',cn,an,gn]
ver=H(''.join(open(out+f).read() for f in files))
sw='''// Flush offline helper. The page is checked online first, so updates arrive straight away; when there is no signal the
// copy on the phone is used. The other files are named by their contents, so a saved copy is always the right one.
const V='flush-%s',FILES=%s;
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('flush-')&&k!=V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin)return;
  const page=r.mode=='navigate'||/\\/(Flush\\.html)?$/.test(u.pathname);
  if(page){e.respondWith(Promise.race([fetch(r).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(r,c));return n}),new Promise((_,no)=>setTimeout(no,4000))]).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('Flush.html'))));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(n=>{if(n.ok){const c=n.clone();caches.open(V).then(x=>x.put(r,c))}return n})))});
'''%(ver,json.dumps(files))
open(out+'sw.js','w').write(sw)
for f in sorted(os.listdir(out)):print(f,os.path.getsize(out+f))
