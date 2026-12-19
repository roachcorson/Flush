// ================= Links ground: shared by both links courses =================
// A hole drawn with lk:1 plays as links: firm, fast turf, tall fescue past the rough, pot bunkers, and a stronger wind with a
// gust or a lull for every shot. Nothing here is switched on for Seaside, bi, which plays exactly as before.
function onLinks(){return!!(hole&&hole.co&&K&&K.lk)}
// --- the turf. Per surface: [roll drag m/s², pace kept through a bounce, bounce height]
// Seaside, bi for comparison: fairway 3.2 / 1.08 / .27, first cut 4.8 / .85 / .22, rough 7 / .55 / .16, green 3 / 1 / .24
const LKT={tee:[2.8,1.30,.34],fairway:[2.8,1.30,.34],first:[3.8,1.08,.28],fringe:[1.3,1.24,.32],green:[2.1,1.08,.30],rough:[6,.6,.18],fescue:[30,.28,.07],sand:[22,.12,.03],road:[1.1,1.34,.46]};
// links greens take a full shot firmly but putt at the usual pace
function lkDrag(k,V,s){if(k=='green')return V>1.6&&!s.putt?(s.ch?1.45:LKT.green[0]):.6;return(LKT[k]||LKT.fairway)[0]}
function lkB(k,i){return(LKT[k]||LKT.fairway)[i]}
// --- fescue: it starts a few metres past the first cut, with a wandering edge, and the walking path stays clear of it
function fesS(x,z){return cutS(x,z)-(3.4+1.5*Math.sin(x*.071+z*.043+K.i*1.7)+.9*Math.sin(z*.137-x*.052+K.i))}
function fesIn(x,z){return fesS(x,z)>0&&!(K.pd&&K.pd(x,z)<2.4)}
// the longer the club, the more the grass wraps round it: added to the lie's own penalty
const SNAG={wedge:0,w54:.01,w50:.03,i9:.06,iron:.12,i5:.2,i3:.26,hy:.3,w5:.36,dr:.42};
function pctOf(k){return hole.fes?Math.min(.8,hole.pct+(SNAG[k]||0)):hole.pct}
// the club that gets it furthest out of the fescue, and how far that is
function fesBest(){let b='wedge';for(const k in SNAG)if(FULL[k]*(1-pctOf(k))>FULL[b]*(1-pctOf(b)))b=k;return b}
function fesReach(){const k=fesBest();return FULL[k]*(1-pctOf(k))}
function fesTip(){const p=Math.round(pctOf(cl)*100),w=Math.round(pctOf('wedge')*100);return'Fescue. Long clubs snag in it: '+(cl=='wedge'||p==w?`this one takes about ${p}% off.`:`this one takes about ${p}% off, a 58° wedge about ${w}%.`)+(hole.lean?' '+hole.lean.t:'')}
// --- pot bunkers: round and deep, with a sheer face of stacked turf toward the green and a sand slope at the back. Drawn a good deal
// bigger than real ones (PSZ), to sit right next to the game's big ball and club. The floor runs down to the face, and close under it
// no club gets over: the way out is sideways or backwards.
const PSZ=2.16;
function potRamp(f){return 2-1.7*f} // how far in from the edge the full depth is reached: a third of a metre at the face, 2 m at the back
function potDig(b,x,z,s){const v=(x-b.at[0])*b.t[0]+(z-b.at[1])*b.t[1],f=sst(-1.6*b.ps,1.4*b.ps,v),lip=.16*f*Math.exp(-((s/.4)**2));return s>=0?lip:lip-b.d*(.7+.3*f)*sst(0,potRamp(f),-s)}
// which shots get over the face toward the aim from here: 2 a plain wedge, 1 only a Mcflopper, 0 neither
function potOut(){const keep=[cl,ty,wind],b=bkC(hole.x,hole.z),go=c=>{cl='wedge';ty=c;const C=CL[cc()],s=impact(1,0,IDEAL,0,1,1,C),want=interp(TB[cc()],1,0,1)*(1-hole.pct),m=interp(TB[cc()],want,1,0),f=(C.lo+(1-C.lo)*m)/(C.lo+(1-C.lo));s.speed*=f;s.spin*=f;const r=sim({...s,dir:s.dir}),w=toW(r.x,r.z);return bkC(w[0],w[1])!==b};
  try{wind=[0,0];return go('')?2:go('_f')?1:0}finally{[cl,ty,wind]=keep}}
// in a pot bunker the game hands you the wedge, and the Mcflopper when only that gets out forward
function potClub(){const b=hole.lie=='sand'&&bkC(hole.x,hole.z);if(!b||!b.pot)return;hole.potO=potOut();cl='wedge';ty=hole.potO==1?'_f':''}
function potTip(){const o=hole.potO!=null?hole.potO:hole.potO=potOut(),p=Math.round(hole.pct*100);return o==2?`Pot bunker. A wedge clears the face from here. This lie takes about ${p}% off.`:o==1?`Pot bunker, close to the face. Only a Mcflopper gets over it from here. This lie takes about ${p}% off.`:'Pot bunker, right under the face. No club gets over it toward your aim from here, so play out sideways or backwards.'}
// --- the wind: stronger than at Seaside, bi, and every shot gets its own gust or lull around the hole's wind
function lkWind(k){return k==1?rand(4.5,7):rand(7.5,10.5)} // m/s: light 16 to 25 km/h, strong 27 to 38
function lkGust(){const b=hole.wb;if(!b||!b[0])return;const q=b[2]+hole.strokes*7.31+hole.i*3.7,m=.74+.56*Math.pow(rnd(q),1.15),d=(rnd(q+.37)-.5)*.5,v=b[0]*m,a=b[1]+d;
  hw=[v*Math.sin(a),v*Math.cos(a)];gust=v;$('kmh').textContent=Math.round(v*3.6)+' km/h'}
// for the ground picture: where each pot is, the lie of the ground round it (a tilted plane through a ring just outside it) and its
// depth, so the shader can draw the sand line level and the stacked turf above it. Two entries a pot, at most 24 pots on a hole
function potU(){const a=new Float32Array(192);for(let i=0;i<24;i++)a.set([1e5,1e5,-99,1,0,0,0,0],i*8);let n=0;
  for(const b of K.bk){if(!b.pot||n>=24)continue;const P=[];for(let j=0;j<24;j++){const t=j/24*6.283,c=Math.cos(t),s=Math.sin(t);let r=0;while(r<b.r&&sdBk(b,b.at[0]+c*r,b.at[1]+s*r)<1.2)r+=.2;const x=c*r,z=s*r;P.push([x,z,HK(b.at[0]+x,b.at[1]+z)])}
    // least squares plane h = h0 + gx*x + gz*z through the ring
    let sx=0,sz=0,sh=0,xx=0,zz=0,xz=0,xh=0,zh=0;for(const[x,z,h]of P){sx+=x;sz+=z;sh+=h;xx+=x*x;zz+=z*z;xz+=x*z;xh+=x*h;zh+=z*h}const N=P.length,mx=sx/N,mz=sz/N,mh=sh/N,cxx=xx/N-mx*mx,czz=zz/N-mz*mz,cxz=xz/N-mx*mz,cxh=xh/N-mx*mh,czh=zh/N-mz*mh,dt=cxx*czz-cxz*cxz||1,gx=(cxh*czz-czh*cxz)/dt,gz=(czh*cxx-cxh*cxz)/dt,h0=mh-gx*mx-gz*mz;
    a.set([b.at[0],b.at[1],h0,b.d,gx,gz,0,0],n*8);n++}return a}
// ================= Links course features: marker posts, out of bounds, the road, sheds, burns, marker stones, far hills =================
// Each comes from the hole's own drawing (post, ob, road, shed, burn, stone, mtn); Seaside, bi has none of them.
// Out of bounds: each line is walked from its first point to its last, with OB on the left. It is kept as a wide strip
// to the left of the line, so "is this ball out" is a plain inside-the-outline test.
function lkPre(k,d){const Y=YD;k.obl=(d.ob||[]).map(L=>L.map(p=>[p[0]*Y,p[1]*Y]));
  k.obq=k.obl.length?k.obl.map(P=>{const n=P.length,N=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],ex=b[0]-a[0],ez=b[1]-a[1],l=Math.hypot(ex,ez)||1;return[-ez/l,ex/l]});
    return P.concat(P.slice().reverse().map((p,j)=>{const m=N[n-1-j];return[p[0]+m[0]*300,p[1]+m[1]*300]}))}):null;
  k.rd=d.road&&d.road.length>1?d.road.map(p=>[p[0]*Y,p[1]*Y,p[2]||3]):null}
function obIn(x,z){if(!K.obq)return false;for(const q of K.obq)if(sdPoly(q,x,z)<0)return true;return false}
// the road: distance to its edge in metres, negative on it
function rdS(x,z){const R=K.rd;let m=99;for(let i=1;i<R.length;i++){const A=R[i-1],B=R[i],ex=B[0]-A[0],ez=B[1]-A[1],u=clamp(((x-A[0])*ex+(z-A[1])*ez)/(ex*ex+ez*ez||1),0,1);m=Math.min(m,Math.hypot(x-A[0]-ex*u,z-A[1]-ez*u)-(A[2]+(B[2]-A[2])*u))}return m}
// the things that stand on the ground: marker posts for blind shots, white stakes every 20 m along the out of bounds,
// railway sheds, marker stones, and hills far across the water. All are pictures only: a ball flies through them.
function lkSpr(k,d){const Y=YD,T=k.tr,on=(x,z,h,s)=>T.push({x,z,y:HK(x,z),h,s,f:1});
  for(const p of d.post||[])on(p[0]*Y,p[1]*Y,4,9);
  for(const P of k.obl||[]){for(let i=1;i<P.length;i++){const A=P[i-1],B=P[i],l=Math.hypot(B[0]-A[0],B[1]-A[1]);for(let s=0;s<l;s+=20){const t=s/l;on(A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,1.15,10)}}on(P[P.length-1][0],P[P.length-1][1],1.15,10)}
  for(const p of d.shed||[])on(p[0]*Y,p[1]*Y,6.5,11);
  for(const p of d.stone||[])on(p[0]*Y,p[1]*Y,p[2]||1.6,12);
  for(const p of d.mtn||[])T.push({x:p[0]*Y,z:p[1]*Y,y:0,h:p[2]||380,s:13,f:1})}
