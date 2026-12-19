# Seaside, bi must look exactly as before: the 3D ground picture from the tee, from up the fairway and from above, Full and Light.
# usage: python3 sea_px.py /home/claude/w/index.html /tmp/px_new   (checks against px_ref.txt)
import sys,base64,hashlib,os
sys.path.insert(0,'/home/claude/w')
from rig import page,run
build,outdir=sys.argv[1],sys.argv[2];os.makedirs(outdir,exist_ok=True)
url=page(build,'/tmp/sea_px_%s.html'%hashlib.md5(build.encode()).hexdigest()[:6])
JS=r"""(function(i,v){__c.go(i);__c.play();const k=K;
 if(v==1){hole.x=k.rt.length?k.rt[0].x:k.g.x*.6;hole.z=k.rt.length?k.rt[0].z-20:k.g.z*.6;hole.strokes=1;hole.tgt=null;setShotC(1)}
 if(v==2)openHoleMap();
 cam={x:0,z:-CB};CY=0;C3.key='';drawC();return C3.c.toDataURL('image/png')})"""
def f(g,er):
  # the ground's noise texture is made with Math.random when the 3D view starts, so reseed it right there: otherwise how many
  # frames ran before it (which changes with load time) changes the pattern of the rough in every picture
  g.evaluate("js=>__c.xx(js)","(()=>{const o=initC;initC=function(){let a=987654321;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};return o()}})()")
  for lite in (0,1):
    g.evaluate("v=>__c.gfx(v)",lite)
    for i in range(9):
      for v in range(3):
        d=g.evaluate('([js,i,v])=>__c.xx(js+"("+i+","+v+")")',[JS,i,v])
        open(f'{outdir}/h{i+1}_v{v}_l{lite}.png','wb').write(base64.b64decode(d.split(',')[1]))
  import hashlib as H
  ref=dict(l.split(' ') for l in open('/home/claude/w/px_ref.txt').read().split('\n') if l)
  bad=[f for f in sorted(ref) if H.md5(open(f'{outdir}/{f}','rb').read()).hexdigest()!=ref[f]]
  print('SEASIDE PICTURES UNCHANGED' if not bad else 'differ: %s (pictures are tied to this Chrome; if all differ, compare against a build of the previous commit instead)'%bad)
run(f,url)
