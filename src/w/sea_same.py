# Seaside, bi must play exactly as before: same ground, same lies, same shots, bit for bit.
# Runs a fixed battery on every hole of the build given, writes a fingerprint file and checks it against sea_ref.txt.
# usage: python3 sea_same.py /home/claude/w/index.html /tmp/sea_new.json
import sys,json,hashlib
sys.path.insert(0,'/home/claude/w')
from rig import page,run
build,out=sys.argv[1],sys.argv[2]
url=page(build,'/tmp/sea_t_%s.html'%hashlib.md5(build.encode()).hexdigest()[:6])
JS=r"""(function(i){const o={};__c.go(i);__c.play();const k=K;
 // ground: height, surface and slope on a grid over the hole
 const g=[];for(let z=k.z0;z<k.z1;z+=7.3)for(let x=k.x0;x<k.x1;x+=7.3){g.push(+HK(x,z).toFixed(5),surfC(x,z),slopeC(x,z).map(v=>+v.toFixed(5)).join(','))}o.g=g.join(';');
 o.tr=k.tr.length+':'+k.tr.slice(0,40).map(t=>t.x.toFixed(2)+','+t.z.toFixed(2)+','+t.s).join('|');o.bk=k.bk.map(b=>[b.at,b.d,b.deep,b.r]).join('|');o.pins=JSON.stringify(k.pins);
 // shots from the tee, along the aim points and around the green, with and without wind
 const spots=[[0,0],...k.rt.map(p=>[p.x,p.z]),[k.g.x-18,k.g.z-30],[k.g.x+25,k.g.z-12],[k.g.x+4,k.g.z+2]];for(const b of k.bk)spots.push(b.at);
 const S=[];let n=0;
 for(const[x,z]of spots){hole.x=x;hole.z=z;hole.strokes=1;hole.tgt=null;setShotC(1);S.push('@'+[hole.lie,hole.pct,cl,ty,hole.tgt&&[hole.tgt.x.toFixed(2),hole.tgt.z.toFixed(2)]].join(','));
  for(const c of['dr','i5','iron','wedge','w54_c','wedge_f','putter'])for(const L of[.35,.8,1.05])for(const a of[-6,0,7])for(const W of[[0,0],[3,-4]]){
   const ck=c.split('_');cl=ck[0];ty=ck[1]?'_'+ck[1]:'';if(cl!='putter')setClub();wind=W;look=a*.01;let s;
   if(cl=='putter'){hole.full=hole.full||30;s=puttS(L,a,360,0)}else{s=impact(L,a,IDEAL+a*3,a*.004,1,1,CL[cc()]);s.grip=GRIP[hole.lie]||1;onSlope(s)}
   const r=sim({...s,dir:s.dir+look/R});n++;S.push([c,L,a,W[0],r.pts.length,r.x.toFixed(6),r.z.toFixed(6),r.carry.toFixed(6),r.total.toFixed(6),r.holed,r.wet,r.ob,r.tree,r.ev.map(e=>e[1]+(+e[2]).toFixed(4)).join('/')].join(','))}}
 o.s=S.join('\n');o.n=n;
 // the auto target and club from a few spots
 const A=[];for(const[x,z]of spots){hole.x=x;hole.z=z;hole.strokes=1;hole.lie=surfC(x,z);hole.tgt=autoTgt();setShotC(1);A.push([cl,ty,hole.pct,hole.tgt&&hole.tgt.x.toFixed(3),hole.tgt&&hole.tgt.z.toFixed(3),$('side').textContent,$('tip').textContent].join(','))}o.a=A.join('\n');
 return o})"""
def f(g,er):
  res={}
  for i in range(9):
    r=g.evaluate('([js,i])=>__c.xx(js+"("+i+")")',[JS,i]);res[i]=r;print('hole',i+1,'shots',r['n'],'md5',hashlib.md5(json.dumps(r,sort_keys=True).encode()).hexdigest()[:12])
  json.dump(res,open(out,'w'),sort_keys=True,indent=0)
  ref=dict(l.split(' ',1)[1].split(' ') for l in open('/home/claude/w/sea_ref.txt').read().split('\n') if l)
  bad=[i+1 for i in range(9) if hashlib.md5(json.dumps(res[i],sort_keys=True).encode()).hexdigest()!=ref.get(str(i))]
  print('SEASIDE UNCHANGED' if not bad else 'SEASIDE CHANGED on holes %s'%bad)
run(f,url)
