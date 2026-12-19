# where balls finish when they go into a pot bunker, and how often the way forward is shut
import sys
sys.path.insert(0,'/home/claude/w')
from rig import page,run
url=page('/home/claude/w/index.html','/tmp/lk_t.html')
JS=r"""(function(){const o=[],B=bkC;
 for(const bi of[0,3]){const b=K.bk[bi];const tally={0:0,1:0,2:0},spots=[];let n=0,inn=0,roll=0;
  for(const[c,t,from]of[['i9','',140],['wedge','',100],['w50','_c',35],['wedge','_c',25],['iron','_k',150],['dr','',260]])for(let dx=-14;dx<=14;dx+=.5)for(const L of[.5,.58,.66,.74,.82,.9,.98,1.06]){
   const sx=b.at[0]+dx*.4,sz=b.at[1]-from*YD;hole.x=sx;hole.z=sz;hole.strokes=1;hole.tgt={x:b.at[0]+dx,z:b.at[1]};setShotC(1);cl=c;ty=t;setClub();wind=[0,0];look=0;
   const s=impact(L,0,IDEAL,0,1,1,CL[cc()]);s.grip=GRIP[hole.lie]||1;const r=sim({...s,dir:s.dir}),w=toW(r.x,r.z);n++;
   if(B(w[0],w[1])===b){inn++;const ld=r.pts[Math.min(r.pts.length-1,Math.floor(r.land*120))],lw=toW(ld[0],ld[2]);if(B(lw[0],lw[1])!==b)roll++;
     hole.x=w[0];hole.z=w[1];hole.strokes=1;hole.tgt=null;setShotC(1);tally[hole.potO]++;spots.push([(w[0]-b.at[0]).toFixed(1),(w[1]-b.at[1]).toFixed(1)])}}
  o.push(`pot ${bi}: ${n} shots near it, ${inn} finished in it (${roll} rolled in), way forward: wedge ${tally[2]}, Mcflopper only ${tally[1]}, shut ${tally[0]}`);
  o.push('  resting spots (across, along; face is +): '+spots.slice(0,40).map(p=>p.join(',')).join('  '))}
 return o.join('\n')})()"""
def f(g,er):
  E=g.evaluate;X=lambda js:E("js=>__c.xx(js)",js)
  E("__lk.go('lab',1)")
  print(X(JS))
run(f,url)
