# share of a pot's floor from which a wedge, only a Mcflopper, or nothing gets out forward, at several depths.
# The builds to compare are listed in the loop at the end (make a copy of index.html with a different PSZ to compare sizes).
import sys
sys.path.insert(0,'/home/claude/w')
from rig import page,run
JS=r"""(function(d){const H=__lk.holes.lab;H.bk=H.bk.map(b=>[b[0],b[1],b[2],b[3],b[4],d]);__lk.go('lab',1);const o=[];
 for(const bi of[0,3]){const b=K.bk[bi],t={0:0,1:0,2:0};let n=0;const R=b.ps*3.2;
  for(let u=-R;u<=R;u+=.3)for(let v=-R;v<=R;v+=.3){const x=b.at[0]+u,z=b.at[1]+v;if(bkC(x,z)!==b)continue;if(Math.hypot(...slopeC(x,z))>.28)continue;
   hole.x=x;hole.z=z;hole.strokes=1;hole.tgt=null;setShotC(1);t[hole.potO]++;n++}
  o.push(`pot ${bi}: ${(b.ps*5.4).toFixed(1)} m across, ${d} m deep: of the floor a ball can rest on, wedge ${Math.round(t[2]/n*100)}%, Mcflopper only ${Math.round(t[1]/n*100)}%, shut ${Math.round(t[0]/n*100)}%`)}
 return o.join('\n')})"""
def f(g,er):
  for d in DEPTHS:print(g.evaluate("([js,d])=>__c.xx(js+'('+d+')')",[JS,d]))
for build,DEPTHS in (('/home/claude/w/index.html',(3.0,3.3,3.6)),):
  print('==',build);run(f,page(build,'/tmp/pa_t.html'))
