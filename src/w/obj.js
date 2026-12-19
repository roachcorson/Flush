// ---------- the ball as part of the 3D scene (full graphics on the course). Light graphics keeps the painted ball.
const ballR=(p,bp)=>shot.putt?clamp(p[2]*.05,2.3,5.9+4.5*(shot.cz||0)):CB<20?clamp(p[2]*.06,2.6,7):Math.max(1.3,shot.tv&&shot.tv.on?Math.min(4.5,p[2]*.13):0,6.84*(1-.80*Math.sqrt(clamp(Math.hypot(bp[0],bp[2])/Math.max(1,Math.hypot(shot.pts.at(-1)[0],shot.pts.at(-1)[2])),0,1))));
function ballC(bp,N){C3.ob=null;if(mem.lite||!C3.ok||!shot||!bp||map||(st=='down'&&(shot.holed||shot.wet)))return;const p=P(...bp);if(!p)return;
  const gy=gv(bp[0],bp[2]),hg=Math.max(0,bp[1]-gy),r=ballR(p,bp),d=p[3],f=p[2],cr=Math.max(1.5,CH+CY-gy),az=shot.az||0;
  // the land mesh is a touch coarser than the true ground, so a ball lying on it is tested a little toward the camera
  const bias=.4+Math.min(.12*d,.16*d/cr)*clamp(1-hg/2,0,1);
  // shadow: a round patch on the ground under the ball, softer and fainter the higher the ball. Far away it is stretched just enough to stay visible
  let srx,sA,sS;if(shot.putt){srx=r/f*1.3;sA=.38;sS=.25}else{srx=Math.max(clamp(2.5-(d-30)*.008,1.2,2.5),f*(.18-.1*az))/f*(1+.5*clamp(hg/30,0,1));sA=.53*(1-.45*clamp(hg/45,0,1));sS=.55-.5*clamp(hg/14,0,1)}
  const srz=Math.max(srx,.6*d/(f*cr)),run=Math.hypot(bp[0],bp[2]);
  C3.ob={x:bp[0],y:bp[1],z:bp[2],r,bias,rot:shot.putt||hg<.05?run*7:run*.9,n:N?1:0,lo:clamp(1-hg/1.5,0,1),srx,srz,sA,sS,sx:p[0],sy:p[1]-r*.85,d,
    k:[bp[0].toFixed(3),bp[1].toFixed(3),bp[2].toFixed(3),r.toFixed(2),N?1:0].join('_')}}
// near the hole the cup and pin are still painted on top of the picture, so when the ball is in front of them it is lifted back over
function ballTop(hy,N){const b=C3.ob,[px,pz]=pinV(),c=P(px,gv(px,pz),pz);if(!c||c[3]>70||b.d>c[3]+.02)return;const h=Math.max(10,c[2]*3.6);if(Math.abs(b.sx-c[0])>b.r+c[2]*.2+3||b.sy<c[1]-h-b.r||b.sy>c[1]+b.r+4)return;
  const q=C3.c.width/W,R=b.r+.4,x0=Math.floor(b.sx-R-1),y0=Math.floor(b.sy-R-1),n=Math.ceil(2*R+3);X.save();X.beginPath();X.arc(b.sx,b.sy,R,0,7);X.clip();X.drawImage(C3.c,x0*q,y0*q,n*q,n*q,x0,y0,n,n);
  if(N)hazeN(hy);else if(!C3.bd){const g=X.createLinearGradient(0,hy,0,H);g.addColorStop(0,'#ffc27fb0');g.addColorStop(.07,'#ffcf7a58');g.addColorStop(.3,'#ffcf7a14');g.addColorStop(.6,'#ffcf7a00');g.addColorStop(1,'#0f2e2a40');X.fillStyle=g;X.fillRect(x0,y0,n,n)}X.restore()}
