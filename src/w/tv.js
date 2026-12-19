// ---------- TV coverage on the course (full graphics): the tee camera holds still while the ball climbs, then the picture cuts
// to a tower camera by the landing area. The ball drops into frame, lands and runs out, with a slow pan like a camera operator's.
// lowest the tower can stand and still see a spot on the ground over the land in between
function tvY(b,x,z){const gb=gv(b[0],b[2]);let y=gv(x,z)+3.2-CH;for(let i=1;i<12;i++){const t=i/12,g=gv(x+(b[0]-x)*t,z+(b[2]-z)*t);y=Math.max(y,(g+1.2-gb*t)/(1-t)-CH)}return y}
function tvPlan(s){const n=s.pts.length,li=Math.min(n-1,Math.floor(s.land*120)),l=s.pts[li],e=s.pts[n-1];if(!(s.land>1.3)||Math.hypot(l[0],l[2])<45)return null;
  let x,z,h,g,d;if(s.ap){({x,z,h,g}=s.ap);d=Math.max(l[2],e[2])-z}else{const half=W/2/(H*.95),a=Math.min(l[0],e[0]),b=Math.max(l[0],e[0]);d=clamp(Math.max(36,Math.abs(e[2]-l[2])+24,(b-a)/2/half*1.25+14),36,80);x=(a+b)/2;z=Math.max(l[2],e[2])-d;h=.125*d;g=Math.max(gv(l[0],l[2]),gv(e[0],e[2]))}
  if(z<12)return null;
  // slide the tower sideways if trees would stand between it and the landing area
  {const half=W/2/(H*.95),sc=cx=>{let v=Math.abs(cx-x)*.012;for(const t of HT){const dz=t.z-z;if(dz<3||dz>d+6)continue;const u=(t.x-cx)/dz;if(Math.abs(u)>half*1.15)continue;const k=t.h/dz;v+=k*k*(1-.4*Math.abs(u)/half)}return v};let bx=x,bs=sc(x);for(const o of[-6,6,-12,12,-18,18,-26,26]){const v=sc(x+o);if(v<bs-.02){bs=v;bx=x+o}}x=bx}
  let y=0;const zf=Math.max(l[2],e[2]),ge=gv(e[0],e[2]);
  // the tower has to clear the land in front of it; once its height is known, stand it back far enough that the ball comes to rest mid-picture, clear of the shot card
  for(let k=0;k<4;k++){y=Math.max(g+Math.max(h,.147*d)-CH,tvY(l,x,z),tvY(e,x,z));const z2=Math.max(12,zf-Math.max(d,(CH+y-ge)/.235));if(Math.abs(z2-z)<.5)break;z=z2}d=zf-z;
  // cut just before the ball comes into the tower camera's picture
  let t=s.land-.6;for(let i=Math.floor(li*.3);i<li;i+=4){const b=s.pts[i],dz=b[2]-z;if(dz>4&&H*.36+(CH+y-b[1])*H*.95/dz>-10){t=i/120-.5;break}}
  return{x,z,y,far:d+25,t:Math.max(.8,Math.min(t,s.land-.25)),on:0}}
function tvCam(bp,dt){const s=shot;if(!hole||!hole.co||mem.lite||calm||s.putt||CB<40||!s.pts||!s.land)return null;if(s.tv===undefined)s.tv=tvPlan(s);const T=s.tv;if(!T)return null;
  if(!T.on){if(st=='fly'&&ft<T.t)return[0,-CB,0];T.on=1;cam.x=T.px=T.x;cam.z=T.pz=T.z;CY=T.y;trans=Math.max(trans,.45);s.az=1}
  const k=1-Math.exp(-dt*1.2),tx=T.x+(bp[0]-T.x)*.4,tz=Math.max(T.z,bp[2]-T.far);T.px+=(tx-T.px)*k;T.pz+=(tz-T.pz)*k;return[T.px,T.pz,T.y]}
