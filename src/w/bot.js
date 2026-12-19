// Test-bot hook for the regression scripts: shot.py inserts this file into the test copy (w/t.html).
// The original was lost from the backup; the whole suite passes with it empty. Add test-only helpers here if needed.

// ---- links test rig (test copy only, never in the game): two made-up holes loaded as hole 10
// flat: dead flat and wide, for measuring carry and roll. lab: rumpled links ground with pot bunkers and fescue, for pictures.
window.__lk={
 holes:{
  flat:{n:'Flat',par:5,tip:'Test',cw:6,roll:0,
   h:[[0,-80,8],[0,0,8],[-140,200,8],[140,200,8],[0,300,8],[-140,500,8],[140,500,8],[0,650,8]],
   fw:[[[0,40,30],[0,300,30],[0,520,26]]],rt:[[0,300]],
   g:{x:0,z:560,h:8,c:[[0,-6,9],[0,5,9]],t:[0,0],b:[]},bk:[],m:[],sea:[],st:[],wd:[]},
  lab:{n:'Lab',par:4,tip:'Test',cw:6,roll:.45,
   h:[[0,-60,9],[0,0,9],[-60,120,9.5],[60,140,8.5],[0,220,8],[30,330,7.5],[-50,320,8.5],[0,420,7],[80,300,9],[-90,220,10]],
   fw:[[[0,70,20],[4,170,24],[0,260,22],[-6,330,15]]],rt:[[2,250]],
   g:{x:-6,z:372,h:7.6,c:[[-3,-4,8],[3,2,8.4],[-1,7,7]],t:[.004,-.008],b:[[4,-4,4.5,.15]]},
   bk:[[10,236,0,.85,3,3],[-14,268,0,.75,3,3],[-18,360,-80,.7,3,3],[6,352,0,.75,3,3]],
   m:[[-40,200,14,2.4],[44,290,12,2],[30,392,11,1.6]],sea:[],st:[],wd:[]}
 },
 go(name,lk,x,z,pin=0){const d={...this.holes[name],lk:lk?1:0};NINE[9]=d;const p=[[0,0],...d.rt,[d.g.x,d.g.z]];let y=0;for(let i=1;i<p.length;i++)y+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);YDS[9]=Math.round(y);
  if(!mem.co)newRound();mem.co.pin[9]=pin;mem.co.i=9;mem.co.at=null;K=null;delete PREP[9];if(typeof C3!='undefined')C3.hole=null;initC();goHole(9);
  if(x!=null){hole.x=x*YD;hole.z=z*YD;hole.strokes=1}playC();return C3.err||C3.verts},
 at(x,z,tg){hole.x=x*YD;hole.z=z*YD;hole.strokes=1;hole.tgt=tg?{x:tg[0]*YD,z:tg[1]*YD}:null;setShotC(1);return[hole.lie,hole.pct]},
 // one shot struck perfectly at power L, the way holeShot does it, but without the swing and the camera
 shot(c,t,L,o={}){cl=c;ty=t||'';setClub();if(o.traj!=null)setTraj(o.traj,1);wind=o.w||[0,0];look=o.look||0;const l=surfC(hole.x,hole.z);
  let s=impact(L,o.ang||0,IDEAL,0,1,1,CL[cc()]);const C=CL[cc()],n=Math.min(L,1.15);if(hole.pct){const want=interp(TB[cc()],n,0,1)*(1-pctOf(cl)),m=interp(TB[cc()],want,1,0),sp=x=>C.lo+(1-C.lo)*x,f=sp(m)/sp(n);s.speed*=f;s.spin*=f}
  s.grip=GRIP[l]||1;onSlope(s);s.zip=(cl=='wedge'||cl=='w54'||cl=='w50')&&!ty&&s.flush&&L>.82&&!hole.pct&&(l=='fairway'||l=='tee'||l=='first'||l=='fringe');
  const r=sim({...s,dir:s.dir+look/R}),w=toW(r.x,r.z),ld=r.pts[Math.min(r.pts.length-1,Math.floor(Math.min(r.land,99)*120))],lw=toW(ld[0],ld[2]);
  return{carry:+r.carry.toFixed(1),total:+r.total.toFixed(1),roll:+(r.total-r.carry).toFixed(1),lands:surfC(lw[0],lw[1]),ends:r.wet?'water':r.ob?'out':surfC(w[0],w[1]),x:+(w[0]/YD).toFixed(1),z:+(w[1]/YD).toFixed(1),holed:r.holed,ev:r.ev.map(e=>e[1]).join(' ')}}
};
// the suite starts its checks on the range, so the main menu is put away first
window.closeHome&&closeHome();
