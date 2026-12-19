# pot bunker physics on the test hole
import sys
sys.path.insert(0,'/home/claude/w')
from rig import page,run
url=page('/home/claude/w/index.html','/tmp/lk_t.html')
JS=r"""(function(){const o=[];const b=K.bk[0],B=bkC;
 // 1. a map of the pot from above: 2 = a wedge gets out forward, 1 = only the Mcflopper, 0 = neither. The flag is up the page
 const rows=[];for(let dz=3.4;dz>=-3.4;dz-=.4){let r='';for(let dx=-3.4;dx<=3.4;dx+=.4){const x=b.at[0]+dx,z=b.at[1]+dz;if(B(x,z)!==b){r+=' ';continue}hole.x=x;hole.z=z;hole.strokes=1;hole.tgt=null;setShotC(1);r+=hole.potO==null?'?':hole.potO}rows.push(r)}o.push('pot map (flag up the page):\n'+rows.join('\n'));
 // depth profile along the line of play through the centre
 let pr='';for(let d=-4;d<=4;d+=.25){pr+=(HK(b.at[0],b.at[1]+d)-HK(b.at[0],b.at[1]-6)).toFixed(2)+' '}o.push('height through the middle, back to face, every 25 cm: '+pr);
 // 2. no tunnelling: every club, full and partial, from all over the pot, straight at the flag. Anything that leaves forward must have been above the face as it crossed it
 let n=0,out=0,bad=0,face=0;const faceZ=b.at[1]+2.9;
 for(let dz=-2.2;dz<=2.2;dz+=.55)for(let dx=-1.6;dx<=1.6;dx+=.8){const x=b.at[0]+dx,z=b.at[1]+dz;if(B(x,z)!==b)continue;hole.x=x;hole.z=z;hole.strokes=1;hole.tgt=null;setShotC(1);
  for(const c of['i5','iron','i9','w50','wedge','wedge_f','w54_c','dr'])for(const L of[.5,.8,1.05]){const ck=c.split('_');cl=ck[0];ty=ck[1]?'_'+ck[1]:'';wind=[0,0];look=0;
   let s=impact(L,0,IDEAL,0,1,1,CL[cc()]);s.grip=.8;const r=sim({...s,dir:s.dir});n++;const w=toW(r.x,r.z);if(r.ev.some(e=>e[1]=='face'))face++;
   if(B(w[0],w[1])!==b){out++;// it left: find where the path crossed the rim and check it was above the ground there
     let ok=true;for(let i=1;i<r.pts.length;i++){const p=r.pts[i],q=toW(p[0],p[2]);if(B(q[0],q[1])===b)continue;const gy=HK(q[0],q[1])-hole.y0;if(p[1]<gy-.05){ok=false;break}break}if(!ok)bad++}}}
 o.push(`no-tunnelling test: ${n} shots, ${out} got out, ${face} hit the face, ${bad} passed through the ground`);
 // 3. from right under the face: sideways and backwards
 hole.x=b.at[0];hole.z=b.at[1]+.9;hole.strokes=1;hole.tgt=null;setShotC(1);o.push('under the face, forward: '+hole.potO+' | '+$('tip').textContent);
 for(const a of[90,-90,135,180,45]){for(const[c,t]of[['wedge','_f'],['wedge','']]){cl=c;ty=t;wind=[0,0];look=a*R;const s=impact(.7,0,IDEAL,0,1,1,CL[cc()]);const r=sim({...s,dir:s.dir+look/R}),w=toW(r.x,r.z);o.push(`  aim ${a}°, ${c}${t} at 70%: ${B(w[0],w[1])===b?'stays in':'out, '+surfC(w[0],w[1])} ${(r.total).toFixed(1)} yd [${r.ev.map(e=>e[1]).join(' ')}]`)}}
 look=0;return o.join('\n')})()"""
def f(g,er):
  E=g.evaluate;X=lambda js:E("js=>__c.xx(js)",js)
  E("__lk.go('lab',1)")
  print(X(JS))
run(f,url)
