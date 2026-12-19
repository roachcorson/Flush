// ---------- looking closer on the hole map: pinch, wheel or double tap to zoom, drag to look around, tap to aim
// map.v is the part being looked at {s: pixels a metre, x, z: centre}; null is the whole hole
const midY=()=>{const lo=H<560;return((lo?12:66)+H-(lo?8:map.bot||190))/2},mapX0=()=>W/2+(H<560?155:0);
function mapViewC(){const B=mapBase(),v=map.v;if(!v)return B;const y=midY();return{s:v.s,x:v.x-(H<560?155/v.s:0),z:v.z,y}}
const wholeV=()=>{const B=mapBase();return{s:B.s,x:B.x+(H<560?155/B.s:0),z:B.z+(B.y-midY())/B.s}};
const fitV=v=>{const b=wholeV();v.s=clamp(v.s,b.s,15);const k=clamp(b.s/v.s,0,1);v.x=clamp(v.x,K.x0+10,K.x1-10)*(1-k)+b.x*k;v.z=clamp(v.z,K.z0+10,K.z1-10)*(1-k)+b.z*k;return v.s<b.s*1.03?null:v};
const mapW=(sx,sy)=>{const M=mapViewC();return[M.x+(sx-W/2)/M.s,M.z+(M.y-sy)/M.s]};
// change the scale by f, keeping the spot under (sx,sy) where it is
function mapZoom(f,sx,sy){const[x,z]=mapW(sx,sy),b=wholeV(),s=clamp((map.v||b).s*f,b.s,15);map.to=null;map.v=fitV({s,x:x-(sx-mapX0())/s,z:z+(sy-midY())/s});mzUI()}
const greenV=()=>{const g=K.g;let r=8;for(const c of g.c)r=Math.max(r,Math.hypot(c[0],c[1])+c[2]);return{s:Math.min((W-(H<560?330:0))*.46/r,(H-(H<560?20:66+(map.bot||190)))*.44/r),x:g.x,z:g.z}};
function mzUI(){const b=$('mz');if(!map||!map.co)return;const on=!!(map.to===undefined||map.to===null?map.v:map.to.s);b.textContent=on?'Whole hole':'Zoom to green';b.setAttribute('aria-pressed',false)}
$('mz').onclick=()=>{if(!map||!map.co)return;map.to=map.v&&!(map.to&&!map.to.s)?{whole:1}:greenV();if(!map.v)map.v=wholeV();mzUI()};
function easeMap(){const t=map.to;if(!t)return;const a=t.whole?wholeV():t,v=map.v||wholeV(),n_=performance.now(),k=calm?1:1-Math.exp(-Math.min(200,n_-(t.n||n_-16))/85);t.n=n_;v.s*=Math.pow(a.s/v.s,k);v.x+=(a.x-v.x)*k;v.z+=(a.z-v.z)*k;map.v=v;if(Math.abs(a.s/v.s-1)<.006&&Math.hypot(a.x-v.x,a.z-v.z)*v.s<.8){map.v=t.whole?null:{s:a.s,x:a.x,z:a.z};map.to=null;mzUI()}}
function mapDown(e){map.pts.set(e.pointerId,[e.clientX,e.clientY]);map.to=null;if(map.pts.size==2){map.drag=null;map.tap=null;map.two=1;return}if(map.pts.size>2)return;map.two=0;
  const M=mapViewC(),p=goalP(),A=[W/2+(p.x-M.x)*M.s,M.y-(p.z-M.z)*M.s],onAim=hole.tgt&&Math.hypot(A[0]-e.clientX,A[1]-e.clientY)<28;
  if(!map.v&&!onAim||onAim){map.tap={x:e.clientX,y:e.clientY,t:e.timeStamp,aim:1};if(onAim)map.drag=e.pointerId;return}map.tap={x:e.clientX,y:e.clientY,t:e.timeStamp}}
function mapMove(e){const o=map.pts.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY];
  if(map.pts.size==2){let q=null;for(const[k,v]of map.pts)if(k!=e.pointerId)q=v;const d0=Math.hypot(o[0]-q[0],o[1]-q[1]),d1=Math.hypot(n[0]-q[0],n[1]-q[1]),mx=(o[0]+q[0])/2,my=(o[1]+q[1])/2;map.pts.set(e.pointerId,n);if(d0>8)mapZoom(d1/d0,mx,my);if(map.v)pan((n[0]-o[0])/2,(n[1]-o[1])/2);return}
  map.pts.set(e.pointerId,n);if(map.two)return;if(map.drag===e.pointerId)return mapTapC(e);const t=map.tap;if(t&&Math.hypot(n[0]-t.x,n[1]-t.y)<9)return;if(t&&t.aim){map.tap=null;map.drag=e.pointerId;return mapTapC(e)}if(t){map.tap=null;map.pan=1}if(map.pan)pan(n[0]-o[0],n[1]-o[1])}
const pan=(dx,dy)=>{if(map.v)map.v=fitV({s:map.v.s,x:map.v.x-dx/map.v.s,z:map.v.z+dy/map.v.s})||map.v};
function mapUp(e){map.pts.delete(e.pointerId);map.drag=null;map.pan=0;const t=map.tap;map.tap=null;if(e.type!='pointerup'||map.two||!t){if(!map.pts.size)map.two=0;return}
  const l=map.last;map.last=[e.clientX,e.clientY,e.timeStamp];if(l&&e.timeStamp-l[2]<300&&Math.hypot(l[0]-e.clientX,l[1]-e.clientY)<30){map.last=null;hole.tgt=map.was;mapTextC();if(map.v)map.to={whole:1};else{const[x,z]=mapW(e.clientX,e.clientY);map.v=wholeV();map.to={s:Math.max(6,map.v.s*3),x:clamp(x,K.x0+10,K.x1-10),z}}mzUI();return}
  map.was=hole.tgt;mapTapC(e,1);map.drag=null}
cv.addEventListener('wheel',e=>{if(!map||!map.co)return;e.preventDefault();mapZoom(Math.exp(-clamp(e.deltaY,-120,120)*.0022),e.clientX,e.clientY)},{passive:false});
// slopes from above: arrows point downhill, longer and warmer the steeper it is, in the same colours as the putting lines
let slopeM={};
function slopeSet(){if(slopeM.i===hole.i)return slopeM;const G=[],F=[],g=K.g;for(let a=-27;a<=27;a+=2.1)for(let b=-27;b<=27;b+=2.1){const x=g.x+a,z=g.z+b;if(sdGr(x,z)>-.7)continue;const s=slopeC(x,z),m=Math.hypot(...s);G.push([x,z,s[0]/(m||1),s[1]/(m||1),m,Math.min(9,Math.floor(clamp((m-.012)/.058,0,.999)*10)),rnd(a*3.1+b)])}
  for(let x=K.x0;x<K.x1;x+=7)for(let z=9;z<K.z1;z+=7){const k=surfC(x,z);if(k!='fairway'&&k!='first'&&k!='fringe'||sdGr(x,z)<2.5)continue;const s=slopeC(x,z),m=Math.hypot(...s);if(m>.022)F.push([x,z,s[0]/m,s[1]/m,m])}return slopeM={i:hole.i,G,F}}
function slopesMap(M,q,now){const al=clamp((M.s-2.1)/1.3,0,1);if(al<=0)return;const S=slopeSet(),see=p=>p[0]>-12&&p[0]<W+12&&p[1]>-12&&p[1]<H+12,ar=(p,ux,uy,L,hd)=>{const x=p[0]+ux*L/2,y=p[1]+uy*L/2;X.moveTo(p[0]-ux*L/2,p[1]-uy*L/2);X.lineTo(x,y);X.moveTo(x-ux*hd-uy*hd*.75,y-uy*hd+ux*hd*.75);X.lineTo(x,y);X.lineTo(x-ux*hd+uy*hd*.75,y-uy*hd-ux*hd*.75)};X.lineCap=X.lineJoin='round';
  // landing areas: quiet cream arrows where the ground will kick the ball
  for(const[w,c]of[[3.2,'#12302a66'],[1.5,'#fff4e0c8']]){X.globalAlpha=al*.8;X.strokeStyle=c;X.lineWidth=w;X.beginPath();for(const f of S.F){const p=q(f[0],f[1]);if(see(p))ar(p,-f[2],f[3],clamp(M.s*(1.2+f[4]*22),7,M.s*5.2),Math.min(5,M.s*.9))}X.stroke()}
  const B=Array.from({length:10},()=>[]);for(const a of S.G){const p=q(a[0],a[1]);if(see(p))B[a[5]].push([p,a])}
  for(const dark of[1,0])B.forEach((L,c)=>{if(!L.length)return;X.globalAlpha=al*(dark?.5:1);X.strokeStyle=dark?'#123524':GC[c];X.lineWidth=(dark?2.4:0)+clamp(M.s*.24,1.1,2.4);X.beginPath();for(const[p,a]of L){if(a[4]<.012){X.moveTo(p[0],p[1]);X.lineTo(p[0]+.1,p[1]);continue}ar(p,-a[2],a[3],M.s*clamp(.55+a[4]*17,.6,1.85),M.s*.36)}X.stroke()});
  if(!calm){X.globalAlpha=al;X.fillStyle='#fff';for(const L of B)for(const[p,a]of L){if(a[4]<.012||a[6]>.5)continue;const len=M.s*clamp(.55+a[4]*17,.6,1.85),t=(now/1000*(.25+a[4]*9)+a[6]*2)%1,r=clamp(M.s*.17,.9,1.9);X.globalAlpha=al*Math.sin(t*3.14);X.beginPath();X.arc(p[0]-a[2]*len*(t-.5),p[1]+a[3]*len*(t-.5),r,0,7);X.fill()}}X.globalAlpha=1}
