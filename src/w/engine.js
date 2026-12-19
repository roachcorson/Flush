let K=null,CY=0; // the hole being played, and how far the camera has ridden up or down with the land
const gridOf=(x0,z0,s,nx,nz,f)=>{const a=new Float32Array(nx*nz);for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)a[j*nx+i]=f(x0+i*s,z0+j*s);return{x0,z0,s,nx,nz,a}};
const lin=(g,x,z)=>{let u=(x-g.x0)/g.s,v=(z-g.z0)/g.s;const n=g.nx,m=g.nz,a=g.a;u=u<0?0:u>n-1.001?n-1.001:u;v=v<0?0:v>m-1.001?m-1.001:v;const i=u|0,j=v|0,f=u-i,h=v-j,k=j*n+i;return(a[k]*(1-f)+a[k+1]*f)*(1-h)+(a[k+n]*(1-f)+a[k+n+1]*f)*h};
const cub=(g,x,z)=>{let u=(x-g.x0)/g.s,v=(z-g.z0)/g.s;const n=g.nx,m=g.nz,a=g.a;u=u<1?1:u>n-2.001?n-2.001:u;v=v<1?1:v>m-2.001?m-2.001:v;const i=u|0,j=v|0,f=u-i,h=v-j,f2=f*f,f3=f2*f,h2=h*h,h3=h2*h,
  p0=(1-3*f+3*f2-f3)/6,p1=(4-6*f2+3*f3)/6,p2=(1+3*f+3*f2-3*f3)/6,p3=f3/6,q0=(1-3*h+3*h2-h3)/6,q1=(4-6*h2+3*h3)/6,q2=(1+3*h+3*h2-3*h3)/6,q3=h3/6;let k=(j-1)*n+i-1,s=q0*(p0*a[k]+p1*a[k+1]+p2*a[k+2]+p3*a[k+3]);k+=n;s+=q1*(p0*a[k]+p1*a[k+1]+p2*a[k+2]+p3*a[k+3]);k+=n;s+=q2*(p0*a[k]+p1*a[k+1]+p2*a[k+2]+p3*a[k+3]);k+=n;return s+q3*(p0*a[k]+p1*a[k+1]+p2*a[k+2]+p3*a[k+3])};
// a closed, rounded outline through a few points, and the distance to it (negative inside)
const spline=(o,n)=>{const m=o.length,q=[];for(let i=0;i<m;i++){const A=o[(i+m-1)%m],B=o[i],C=o[(i+1)%m],E=o[(i+2)%m];for(let k=0;k<n;k++){const t=k/n,f=j=>.5*(2*B[j]+(C[j]-A[j])*t+(2*A[j]-5*B[j]+4*C[j]-E[j])*t*t+(3*B[j]-A[j]-3*C[j]+E[j])*t*t*t);q.push([f(0),f(1)])}}return q};
const sdPoly=(q,X,Z)=>{let d=1e12,ins=false;for(let k=0,p=q.length-1;k<q.length;p=k++){const x1=q[p][0],z1=q[p][1],ex=q[k][0]-x1,ez=q[k][1]-z1;let h=((X-x1)*ex+(Z-z1)*ez)/(ex*ex+ez*ez||1);h=h<0?0:h>1?1:h;const a=X-x1-h*ex,b=Z-z1-h*ez,e=a*a+b*b;if(e<d)d=e;if(z1>Z!=q[k][1]>Z&&X<(Z-z1)*ex/ez+x1)ins=!ins}return Math.sqrt(d)*(ins?-1:1)};
const POT=[[-2.6,-.4],[-2,1.9],[.2,2.9],[2.2,2],[2.8,-.2],[1.4,-2.2],[-1.2,-2.3]];
const stoneAt=(x,z)=>{let m=-99,b=null;for(const s of K.st){const a=x-s[0],c=z-s[1];if(Math.abs(a)>s[2]*1.4||Math.abs(c)>s[2]*1.4)continue;const t=Math.atan2(c,a),d=s[2]*(1+.16*Math.sin(3*t+s[0])+.08*Math.sin(5*t+s[1]))-Math.hypot(a,c);if(d>m){m=d;b=s}}return[m,b]};
const seaS=(x,z)=>{const g=K.S,s=x<g.x0||z<g.z0||x>g.x1||z>g.z1?lin(K.Q,x,z):lin(g,x,z);if(Math.abs(s)>14)return s;if(K.Bn&&lin(K.Bn,x,z)<s+2)return s+.25*(.9*Math.sin(x*.31+z*.17)+.6*Math.sin(x*.13-z*.41));return s+.9*Math.sin(x*.31+z*.17)+.6*Math.sin(x*.13-z*.41)+.35*Math.sin(x*.9)*Math.cos(z*.8)}; // distance inland from the waterline
const fairS=(x,z)=>lin(K.F,x,z),sdGr=(x,z)=>{const g=K.g,a=x-g.x,b=z-g.z;let s=0;for(const c of g.c)s+=Math.exp(-(Math.hypot(a-c[0],b-c[1])-c[2])/2.2);return-2.2*Math.log(s+1e-30)};
const cutS=(x,z)=>{const a=x-K.g.x,b=z-K.g.z,s=Math.hypot(a,b),f=fairS(x,z),g=s<44?sdGr(x,z)-1.3:s-13;return(f<g?f:g)-(6.6+1.9*Math.sin(x*.052+z*.071+K.i)+1.2*Math.sin(z*.13-x*.04))};
const sdBk=(b,x,z)=>{const u=(x-b.at[0]+b.r)*2.5,v=(z-b.at[1]+b.r)*2.5,N=b.N;if(!(u>=0&&v>=0&&u<N-1&&v<N-1))return 9;const i=u|0,j=v|0,f=u-i,g=v-j,k=j*N+i,G=b.f;return(G[k]*(1-f)+G[k+1]*f)*(1-g)+(G[k+N]*(1-f)+G[k+N+1]*f)*g},bkC=(x,z)=>{for(const b of K.bk)if(sdBk(b,x,z)<0)return b;return null};
// height of the ground in metres above the sea
// the tee: a low, rounded pad set into the land, a little uneven at the edges, the way the old links tees are
const teeSD=(x,z)=>{const a=Math.abs(x)-4.2,b=Math.abs(z-.4)-5.6;return Math.hypot(Math.max(a,0),Math.max(b,0))+Math.min(Math.max(a,b),0)-1.6+.16*Math.sin(x*.9+z*.6)+.12*Math.sin(z*1.3-x*.4)};
function HK(x,z){const k=K,sea=seaS(x,z);if(sea<=0){if(k.st.length){const[d,s]=stoneAt(x,z);if(d>0){const t=Math.min(1,d/(s[2]*.5));return s[3]*(1-(1-t)**2)*(.86+.14*Math.sin(x*1.3)*Math.cos(z*1.1))}}return 0}
  let h=cub(k.E,x,z)+k.roll*(Math.sin(x*.083+k.i+1.2*Math.sin(z*.027))*Math.cos(z*.061+.9*Math.sin(x*.041))+.5*Math.sin(x*.15+1.7*Math.sin(z*.063+k.i))*Math.cos(z*.117+k.i*2));
  for(const m of k.m){const a=x-m[0],b=z-m[1],r=m[2],q=a*a+b*b;if(q<r*r*9)h+=m[3]*Math.exp(-q/(2*r*r))*(1-q/(r*r*9))}
  const g=k.g,u=x-g.x,v=z-g.z;if(u*u+v*v<2500){const s=sdGr(x,z);if(s<13)h+=(g.h+contour(g,u,v)-h)*sst(13,1.5,s)}
  const tx=Math.max(0,Math.abs(x)-5.5),tz=Math.max(0,Math.abs(z)-6.5),td=tx*tx+tz*tz;if(td<81)h+=(k.th-h)*sst(9,0,Math.sqrt(td));{const q=teeSD(x,z);if(q<2.4)h+=.26*sst(2.4,-.2,q)}
  for(const b of k.bk){const a=x-b.at[0],c=z-b.at[1];if(Math.abs(a)<b.r&&Math.abs(c)<b.r){const s=sdBk(b,x,z);if(s<3)h+=dig(b,x,z,s)}}
  if(k.Bn&&lin(k.Bn,x,z)<sea+2){if(sea<2.6)h*=1-Math.pow(1-sea/2.6,1.8)}else if(sea<k.cw)h*=1-Math.pow(1-sea/k.cw,2.4);return h}
const contour=(g,u,v)=>{let h=g.t[0]*u+g.t[1]*v;for(const b of g.b){const a=u-b[0],c=v-b[1];h+=b[3]*Math.exp(-(a*a+c*c)/(2*b[2]*b[2]))}if(g.dip){const q=(v-1)/4.3;h-=.62*Math.exp(-q*q)}return h};
const slopeC=(x,z)=>[(HK(x+.1,z)-HK(x-.1,z))/.2,(HK(x,z+.1)-HK(x,z-.1))/.2];
const beachy=(x,z,s=seaS(x,z))=>s>0&&s<16&&HK(x,z)<1.7&&!(K.Bn&&lin(K.Bn,x,z)<s+3);
const surfC=(x,z)=>{const s=seaS(x,z);if(s<0)return K.st.length&&stoneAt(x,z)[0]>0?'rough':'water';if(bkC(x,z))return'sand';const a=x-K.g.x,b=z-K.g.z;if(a*a+b*b<2500){const q=sdGr(x,z);if(q<0)return'green';if(q<1.3)return'fringe'}if(K.rd&&rdS(x,z)<0)return'road';if(teeSD(x,z)<0)return'tee';if(fairS(x,z)<0)return'fairway';if(cutS(x,z)<0)return'first';return s<16&&beachy(x,z,s)?'sand':K.lk&&fesIn(x,z)?'fescue':'rough'};
// build one hole from its drawing
function buildHole(i){if(K&&K.i==i)return K;if(typeof PREP!='undefined'&&PREP[i]&&PREP[i].k)return K=PREP[i].k;const d=NINE[i],Y=YD,k=K={i,d,cw:d.cw,roll:d.roll,lk:!!d.lk};
  k.g={...d.g,x:d.g.x*Y,z:d.g.z*Y};k.st=(d.st||[]).map(s=>[s[0]*Y,s[1]*Y,s[2],s[3]]);k.m=d.m.map(m=>[m[0]*Y,m[1]*Y,m[2]*Y,m[3]]);k.rt=d.rt.map(p=>({x:p[0]*Y,z:p[1]*Y}));
  let x0=-34,x1=34,z1=k.g.z+46;for(const f of d.fw)for(const p of f){x0=Math.min(x0,(p[0]-p[2])*Y-34);x1=Math.max(x1,(p[0]+p[2])*Y+34)}x0=Math.floor(Math.min(x0,k.g.x-46));x1=Math.ceil(Math.max(x1,k.g.x+46));k.x0=x0;k.x1=x1;k.z0=-30;k.z1=Math.ceil(z1);
  const hp=d.h.map(p=>[p[0]*Y,p[1]*Y,p[2]]);k.E=gridOf(x0-42,k.z0-42,6,Math.ceil((x1-x0+84)/6)+1,Math.ceil((k.z1-k.z0+84)/6)+1,(x,z)=>{let s=0,h=0;for(const p of hp){const a=x-p[0],b=z-p[1],w=Math.pow(a*a+b*b+420,-1.7);s+=w;h+=w*p[2]}return h/s});k.th=hp.find(p=>!p[0]&&!p[1])[2]+.4;
  const sea=(d.sea||[]).concat(d.burn||[]).map(o=>spline(o.map(p=>[p[0]*Y,p[1]*Y]),6).map(([x,z])=>[Math.abs(x)>270?Math.sign(x)*(270+(Math.abs(x)-270)*90):x,z>620?620+(z-620)*20:z<-50?-50+(z+50)*12:z]));k.S=gridOf(x0-60,k.z0-60,3,Math.ceil((x1-x0+120)/3)+1,Math.ceil((k.z1-k.z0+120)/3)+1,(x,z)=>{let m=99;for(const q of sea)m=Math.min(m,sdPoly(q,x,z));return m});k.S.x1=k.S.x0+(k.S.nx-1)*3;k.S.z1=k.S.z0+(k.S.nz-1)*3;k.Q=gridOf(x0-480,k.z0-240,8,Math.ceil((x1-x0+960)/8)+1,Math.ceil((k.z1-k.z0+1040)/8)+1,(x,z)=>{let m=99;for(const q of sea)m=Math.min(m,sdPoly(q,x,z));return m});
  if(d.burn&&d.burn.length){const bq=d.burn.map(o=>spline(o.map(p=>[p[0]*Y,p[1]*Y]),6));k.Bn=gridOf(k.S.x0,k.S.z0,3,k.S.nx,k.S.nz,(x,z)=>{let m=99;for(const q of bq)m=Math.min(m,sdPoly(q,x,z));return m})}
  const fw=d.fw.map(f=>f.map(p=>p.map(v=>v*Y)));k.F=gridOf(x0-20,k.z0-20,2,Math.ceil((x1-x0+40)/2)+1,Math.ceil((k.z1-k.z0+40)/2)+1,(x,z)=>{let s=0;for(const f of fw)for(let i=1;i<f.length;i++){const A=f[i-1],B=f[i],ex=B[0]-A[0],ez=B[1]-A[1],t=clamp(((x-A[0])*ex+(z-A[1])*ez)/(ex*ex+ez*ez),0,1);s+=Math.exp(-(Math.hypot(x-A[0]-ex*t,z-A[1]-ez*t)-A[2]-(B[2]-A[2])*t)/4.5)}return-4.5*Math.log(s+1e-30)+1.4+.9*Math.sin(x*.09+z*.05)+.7*Math.sin(z*.083-x*.03)});
  k.bk=d.bk.map(b=>{const a=b[2]*R,S=b[4]==3?b[3]*PSZ:b[3],o=(b[4]==3?POT:SHP[b[4]]),s=Math.sin(a),c=Math.cos(a),at=[b[0]*Y,b[1]*Y],out=()=>spline(o.map(p=>[at[0]+(p[0]*c+p[1]*s)*S,at[1]+(-p[0]*s+p[1]*c)*S]),5);let q=out();for(let t=0;t<4;t++){let m=99;for(const p of q)m=Math.min(m,sdGr(p[0],p[1]));if(m>=2.3)break;const u=at[0]-k.g.x,v=at[1]-k.g.z,l=Math.hypot(u,v)||1;at[0]+=u/l*(2.5-m);at[1]+=v/l*(2.5-m);q=out()}const[X0,Z0]=at,r=Math.ceil(10.5*S+4),N=2*r*2.5+1|0,f=new Float32Array(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++)f[j*N+i]=sdPoly(q,X0-r+i/2.5,Z0-r+j/2.5);return{at:[X0,Z0],t:[s,c],d:b[5],deep:b[5]>=1.1,pot:b[4]==3,ps:S,r,N,f}});if(d.lk)lkPre(k,d);
  // flags: four places, each nudged to the flattest spot nearby
  const g=k.g;k.pins=[[-.42,-.5],[.45,-.15],[-.25,.5],[.3,.62]].map(([u,v],n)=>{let w=0,l=0;for(const c of g.c){w=Math.max(w,Math.abs(c[0])+c[2]);l=Math.max(l,Math.abs(c[1])+c[2])}let b=[9];for(let a=-3;a<=3;a+=.5)for(let c=-3;c<=3;c+=.5){const x=g.x+u*w+a,z=g.z+v*l+c;if(sdGr(x,z)>-3)continue;const s=Math.hypot(...slopeC(x,z))+.003*Math.hypot(a,c);if(s<b[0])b=[s,x,z]}return b.length>1?{x:b[1],z:b[2],n:['Front left','Right','Back left','Back right'][n],k:i+1}:{x:g.x,z:g.z,n:'Middle',k:i+1}});
  // the walking path, links style: from beside the tee, through the rough on the inland side, round the back of the green
  // and away toward the next tee. It steers round bunkers and keeps off the water and the short grass.
  {const L=[[0,0],...k.rt.map(p=>[p.x,p.z]),[g.x,g.z]],seg=[];let tot=0;for(let i=1;i<L.length;i++){const A=L[i-1],B=L[i],l=Math.hypot(B[0]-A[0],B[1]-A[1]);seg.push([A,B,l,tot]);tot+=l}
   const at=s=>{for(const[A,B,l,t0]of seg)if(s<=t0+l||B===L.at(-1)){const u=clamp((s-t0)/l,0,1);return[[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u],[(B[0]-A[0])/l,(B[1]-A[1])/l]]}};
   let gr=8;for(const c of g.c)gr=Math.max(gr,Math.hypot(c[0],c[1])+c[2]);gr*=Y;
   const land=(x,z)=>seaS(x,z)-k.cw,bad=(x,z)=>k.bk.some(b=>Math.abs(x-b.at[0])<b.r+3&&Math.abs(z-b.at[1])<b.r+3&&sdBk(b,x,z)<2.6)||sdGr(x,z)<7;
   let side=0;for(let s=20;s<tot-20;s+=15){const[p,t]=at(s);side+=Math.min(60,land(p[0]+t[1]*35,p[1]-t[0]*35))-Math.min(60,land(p[0]-t[1]*35,p[1]+t[0]*35))}side=side>=0?1:-1;
   const P=[];for(let s=-14;s<tot-gr-8;s+=7){const[p,t]=s<0?[[0,s],[0,1]]:at(s),n=[t[1]*side,-t[0]*side];let d=s<14?10:6;
     while(d<70&&(cutS(p[0]+n[0]*d,p[1]+n[1]*d)<1.5||bad(p[0]+n[0]*d,p[1]+n[1]*d)))d+=1;d+=4;
     while(d>6&&land(p[0]+n[0]*d,p[1]+n[1]*d)<4)d-=1;const x=p[0]+n[0]*d,z=p[1]+n[1]*d;if(land(x,z)>2&&!bad(x,z))P.push([x,z])}
   // round the back of the green
   {const[,t]=at(tot),n=[t[1]*side,-t[0]*side];for(let a=0;a<=2.2;a+=.25){let R=gr+9;const dx=n[0]*Math.cos(a)+t[0]*Math.sin(a),dz=n[1]*Math.cos(a)+t[1]*Math.sin(a);while(R<gr+30&&bad(g.x+dx*R,g.z+dz*R))R+=1;const x=g.x+dx*R,z=g.z+dz*R;if(land(x,z)>2)P.push([x,z])}
    const e=P.at(-1);if(e)for(let j=1;j<=6;j++){const x=e[0]+(t[0]-n[0]*.6)*j*9,z=e[1]+(t[1]-n[1]*.6)*j*9;if(land(x,z)<2)break;P.push([x,z])}}
   for(let r=0;r<3;r++)for(let i=1;i<P.length-1;i++)P[i]=[(P[i-1][0]+P[i][0]*2+P[i+1][0])/4,(P[i-1][1]+P[i][1]*2+P[i+1][1])/4];
   k.path=P;k.pd=(x,z)=>{let m=99;for(let i=1;i<P.length;i++){const A=P[i-1],B=P[i];if(x<Math.min(A[0],B[0])-6||x>Math.max(A[0],B[0])+6||z<Math.min(A[1],B[1])-6||z>Math.max(A[1],B[1])+6)continue;const ex=B[0]-A[0],ez=B[1]-A[1],u=clamp(((x-A[0])*ex+(z-A[1])*ez)/(ex*ex+ez*ez||1),0,1);m=Math.min(m,Math.hypot(x-A[0]-ex*u,z-A[1]-ez*u))}return m}}
  // trees, kept clear of every line you would want to play
  const T=k.tr=[],lines=[[0,0],...d.rt,[d.g.x,d.g.z]].map(p=>[p[0]*Y,p[1]*Y]),near=(x,z)=>{let m=99;for(let i=1;i<lines.length;i++){const A=lines[i-1],B=lines[i],ex=B[0]-A[0],ez=B[1]-A[1],t=clamp(((x-A[0])*ex+(z-A[1])*ez)/(ex*ex+ez*ez),0,1);m=Math.min(m,Math.hypot(x-A[0]-ex*t,z-A[1]-ez*t))}return m};
  const put=(x,z,h,s)=>{if(k.pd(x,z)<4.5||cutS(x,z)<3.5||seaS(x,z)<k.cw+5||near(x,z)<15||Math.hypot(x,z)<17||Math.hypot(x-g.x,z-g.z)<26)return;for(const t of T)if(Math.hypot(t.x-x,t.z-z)<2.6)return;T.push({x,z,y:HK(x,z),h,s})};
  d.wd.forEach((w,n)=>{for(let j=0;j<w[3]*1.5;j++){const q=i*97+n*31+j,a=rnd(q+.3)*6.283,r=Math.sqrt(rnd(q+500.7))*w[2]*Y;put(w[0]*Y+Math.cos(a)*r,w[1]*Y+Math.sin(a)*r,9+rnd(q+900)*8,w[4]==1?(rnd(q+70)<.85?3+(q%3):q%3):Math.floor(rnd(q+70)*6))}});
  if(!d.lk)for(let j=0;j<240;j++){const q=i*211+j,sd=rnd(q+.9)<.5?-1:1,o=rnd(q+33)*70,z=k.z0-50+rnd(q+61)*(k.z1-k.z0+150),x=sd<0?x0+6-o:x1-6+o;put(x,z,10+rnd(q+5)*9,rnd(q+8)<.7?3+(q%3):q%3)}
  if(!d.lk)for(let j=0;j<70;j++){const q=i*307+j;put(x0-20+rnd(q)*(x1-x0+40),k.z1+20+rnd(q+9)*60,10+rnd(q+5)*8,rnd(q+8)<.7?3+(q%3):q%3)}
  if(d.lk)for(let j=0;j<3400;j++){const q=i*409+j*1.3,x=x0-30+rnd(q)*(x1-x0+60),z=k.z0-20+rnd(q+77)*(k.z1-k.z0+50),f=fesS(x,z);if(f<.5||rnd(q+3)>clamp(f/5,.3,.92)||seaS(x,z)<2.5||k.pd(x,z)<3||Math.hypot(x,z)<12||k.rd&&rdS(x,z)<1.5||k.obq&&obIn(x,z))continue;T.push({x,z,y:HK(x,z),h:.6+rnd(q+4)*.9,s:6,f:1})}
  else for(let j=0;j<1100;j++){const q=i*401+j*1.7,x=x0+rnd(q)*(x1-x0),z=k.z0+rnd(q+77)*(k.z1-k.z0),c=cutS(x,z);if(Math.sin(x*.11+i)+Math.sin(z*.087+i*2)+Math.sin((x+z)*.053)<.55||Math.hypot(x,z)<26&&Math.abs(x)<9)continue;if(c>3.5&&seaS(x,z)>2.5&&Math.hypot(x,z)>12&&rnd(q+3)<clamp(c/16,.15,.85)&&!K.bk.some(b=>sdBk(b,x,z)<2.5)&&HK(x,z)>1.9)T.push({x,z,y:HK(x,z),h:.5+rnd(q+4)*.75,s:6,f:1})}
  if(d.house){const x=d.house[0]*Y,z=d.house[1]*Y;T.push({x,z,y:HK(x,z),h:13,s:8,f:1})}
  if(d.light){const x=d.light[0]*Y,z=d.light[1]*Y;T.push({x,z,y:HK(x,z),h:19,s:7,f:1})}
  if(d.lk)lkSpr(k,d);
  // lobster boats, each with its own clear stretch of water to work
  k.fleet=[];for(let j=0,n=0;j<700&&n<6;j++){const q=i*503+j,near=n%3<2,z=60+rnd(q+31)*(k.z1+(near?60:250));let x=x0-200+rnd(q)*(x1-x0+400);const ok=u=>seaS(u,z)<(near?-24:-34)&&Math.hypot(u,z)>105;if(!ok(x)||k.fleet.some(b=>Math.abs(b.z-z)<14))continue;let a=x,c=x;while(x-a<70&&ok(a-5))a-=5;while(c-x<70&&ok(c+5))c+=5;if(c-a<45)continue;k.fleet.push({x:a,w:c-a,z,h:8.4+rnd(q+3)*1.6,v:2.8+rnd(q+8)*1.4,p:rnd(q+12)*2,b:[0,4,3,2,3,1][n]});n++}
  k.fleet.sort((a,b)=>b.z-a.z);
  return k}
