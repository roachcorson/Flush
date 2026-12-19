// ---------- holes are got ready ahead of time: the ground data and mesh for the hole you are about to play are worked out a few
// milliseconds a frame while you play this one, so walking to the next tee only has to hand them to the graphics chip.
// Only the next hole is kept ready (a hole's ground is tens of megabytes).
const PREP={};let prepWant=null,lastTouch=0,warmed=false;
function* prepGen(){const li=mem.lite,pd=li?24:80,k=Object.create(K);k.x0-=pd;k.x1+=pd;k.z0-=pd;k.z1+=pd;const bx=[k.x0,k.z0,k.x1-k.x0,k.z1-k.z0];const s=li?1:2,w=(k.x1-k.x0)*s,h=(k.z1-k.z0)*s,A=new Float32Array(w*h*4),B=new Float32Array(w*h*4),HT_=new Float32Array((w+2)*(h+2));
  for(let j=0;j<h+2;j++){for(let i=0;i<w+2;i++)HT_[j*(w+2)+i]=HK(k.x0+(i-.5)/s,k.z0+(j-.5)/s);if(j%8==7)yield}
  for(let j=0;j<h;j++){const z=k.z0+(j+.5)/s;for(let i=0;i<w;i++){const x=k.x0+(i+.5)/s,o=(j*w+i)*4,a=x-k.g.x,b=z-k.g.z,r=a*a+b*b,q=(j+1)*(w+2)+i+1;let sb=9,dp=0;for(const c of k.bk){const u=x-c.at[0],v=z-c.at[1];if(u>c.r||u<-c.r||v>c.r||v<-c.r)continue;const t=sdBk(c,x,z);if(t<sb)sb=t;if(t<0)dp=-dig(c,x,z,t)}
    const f=fairS(x,z),gs=r<1936?sdGr(x,z):Math.sqrt(r)-13,ct=(f<gs-1.3?f:gs-1.3)-(6.6+1.9*Math.sin(x*.052+z*.071+k.i)+1.2*Math.sin(z*.13-x*.04));A[o]=Math.min(20,gs);A[o+1]=sb;A[o+2]=dp;A[o+3]=Math.min(20,f);B[o]=Math.min(20,ct);B[o+1]=clamp(seaS(x,z),-40,40);B[o+2]=(HT_[q+1]-HT_[q-1])*s/2;B[o+3]=(HT_[q+w+2]-HT_[q-w-2])*s/2}if(j%4==3)yield}
  // shadows of the trees, and where the long grass grows
  const mw=k.x1-k.x0,mh=k.z1-k.z0,M=new Uint8Array(mw*mh*4);for(let j=0;j<mh;j++){if(j%16==15)yield;for(let i=0;i<mw;i++){const x=k.x0+i+.5,z=k.z0+j+.5,c=B[((j*s*w)+i*s)*4],o=(j*mw+i)*4;{const pq=k.pd?k.pd(x,z):99;const rq=k.rd?rdS(x,z):99;M[o+2]=255*clamp(1-(k.rd?Math.min(pq,rq+1.22):pq)/4,0,1);M[o+1]=k.lk?255*sst(-.9,.9,fesS(x,z))*clamp((pq-2.2)/2.4,0,1)*clamp((rq-.6)/2,0,1):255*clamp((c-2)/9,0,1)*clamp((pq-2.2)/2.4,0,1)}if(k.lk){let a=255;for(const b of k.bk){if(!b.pot)continue;const u=x-b.at[0],v=z-b.at[1];if(u>b.r||u<-b.r||v>b.r||v<-b.r||sdBk(b,x,z)>1.2)continue;a=40+150*sst(-1.6*b.ps,1.4*b.ps,u*b.t[0]+v*b.t[1])}if(a==255&&k.Bn){const bd=lin(k.Bn,x,z);if(bd<7)a=200+Math.round(30*clamp(bd/7,0,1))}M[o+3]=a}else M[o+3]=255}}
  let tn=0;for(const t of k.tr){if(t.f)continue;if(++tn%12==0)yield;const L=t.h*1.25,dx=-.826,dz=-.563,wd=t.h*(t.s<3?.30:.20);for(let j=-18;j<=18;j++)for(let i=-18;i<=18;i++){const X0=Math.floor(t.x-k.x0+dx*L*.5)+i,Z0=Math.floor(t.z-k.z0+dz*L*.5)+j;if(X0<0||Z0<0||X0>=mw||Z0>=mh)continue;const a=X0+.5+k.x0-t.x,b=Z0+.5+k.z0-t.z,u=(a*dx+b*dz)/L,v=(a*dz-b*dx)/wd;if(u<-.08||u>1.1)continue;const q=((u-.5)/.6)**2+(v/(1.05-.35*u))**2;if(q<1){const o=(Z0*mw+X0)*4;M[o]=Math.max(M[o],255*Math.min(1,(1-q)*1.8)*(1-.35*u))}}}
  // the mesh is finest where the ground has the most going on
  const axis=(a,b,hot,ext)=>{const r=[];let v=a;while(v<b){r.push(v);let st=li?4.5:2.4;for(const[c,q,f]of hot)if(v>c-q-1&&v<c+q)st=Math.min(st,f||(li?1.5:.75));v+=st}r.push(b);const lo=[],hi=[];for(let d=5,t=0;t<ext;d*=1.32){t+=d;lo.unshift(a-t);hi.push(b+t)}return[...lo,...r,...hi]};
  const hot=n=>[[n?k.g.z:k.g.x,21],[0,9],...k.bk.map(b=>[b.at[n],b.r-3]),...k.bk.filter(b=>b.pot).map(b=>[b.at[n],b.ps*2.9+1.4,li?.5:.25])],xs=axis(k.x0,k.x1,hot(0),2200),zs=axis(k.z0,k.z1,hot(1),3200),nx=xs.length,nz=zs.length,V=new Float32Array(nx*nz*3),I=new Uint32Array((nx-1)*(nz-1)*6);let q=0;
  for(let j=0;j<nz;j++){for(let i=0;i<nx;i++){const o=(j*nx+i)*3;V[o]=xs[i];V[o+1]=HK(xs[i],zs[j]);V[o+2]=zs[j]}if(j%24==23)yield}
  for(let j=0;j<nz-1;j++)for(let i=0;i<nx-1;i++){const a=j*nx+i;I[q++]=a;I[q++]=a+1;I[q++]=a+nx;I[q++]=a+1;I[q++]=a+nx+1;I[q++]=a+nx}
  return{li,bx,w,h,A,B,mw,mh,M,Q:k.Q,V,I,n:q,verts:nx*nz}}
function prepEntry(i){let e=PREP[i];if(!e){const cur=K;K=null;const k=buildHole(i);K=cur;e=PREP[i]={k}}return e}
function prepRun(e,ms){if(e.li!==mem.lite){e.li=mem.lite;e.g=null;e.d=null}if(e.d)return true;const cur=K;K=e.k;try{if(!e.g)e.g=prepGen();const t0=performance.now();let r;do{r=e.g.next()}while(!r.done&&performance.now()-t0<ms);if(r.done){e.d=r.value;e.g=null}}finally{K=cur}return!!e.d}
// hand one hole to the graphics chip
function loadC(){const g=C3.g;if(C3.hole==K)return;let e=PREP[K.i];if(!e||e.k!==K)e=PREP[K.i]={k:K};prepRun(e,1e9);const D=e.d;e.d=null;if(prepWant===e)prepWant=null;C3.hole=K;C3.key='';C3.bx=D.bx;
  const up=(n,u,f)=>{g.activeTexture(g.TEXTURE0+u);if(C3.T[n])g.deleteTexture(C3.T[n]);const t=C3.T[n]=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);f();for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b)};g.pixelStorei(g.UNPACK_ALIGNMENT,1);
  up('S',0,()=>g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,D.w,D.h,0,g.RGBA,g.FLOAT,D.A));up('F',1,()=>g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,D.w,D.h,0,g.RGBA,g.FLOAT,D.B));up('M',2,()=>g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,D.mw,D.mh,0,g.RGBA,g.UNSIGNED_BYTE,D.M));up('Q',4,()=>g.texImage2D(g.TEXTURE_2D,0,g.R16F,D.Q.nx,D.Q.nz,0,g.RED,g.FLOAT,D.Q.a));
  g.bindVertexArray(C3.vl);g.bindBuffer(g.ARRAY_BUFFER,C3.bl);g.bufferData(g.ARRAY_BUFFER,D.V,g.STATIC_DRAW);g.bufferData(g.ELEMENT_ARRAY_BUFFER,D.I,g.STATIC_DRAW);g.bindVertexArray(null);C3.n=D.n;C3.verts=D.verts}
// the background helper: which hole to get ready next, and when it is quiet enough to work on it
addEventListener('pointerdown',()=>{lastTouch=performance.now()},true);
function prepTick(now){requestAnimationFrame(prepTick);if(document.hidden||window.PVon||swing||st=='fly'||aiming!==null)return;
  let want=-1;if(hole&&hole.co&&!day){if(hole.i<8)want=hole.i+1}else if(!hole||hole.pr){const c=wkOn&&mem.wk&&mem.wk.co||mem.co;want=c&&c.i<=8&&!c.end?c.i:0}
  if(want<0)return;
  // on the range or in The Lab, warm up the 3D side once you have been still for a moment, so the first hole opens straight away
  if(!hole||hole.pr){if(now-lastTouch<2500)return;if(!warmed){warmed=true;try{initC()}catch(e){}return}}
  if(!C3.ok)return;const e=prepEntry(want);if(C3.hole===e.k)return;prepWant=e;prepRun(e,5)}
requestAnimationFrame(prepTick);
