// ---------- the dimpled ball (full graphics): the spin meter, the ball on the tee, and the range and Lab ball. The course ball in flight is still the 3D scene's own (gl.js).
// each dimple is a shallow bowl that tilts the surface; cached as a small picture per size and turn. hq = the geodesic ball; without it, the older spiral lattice (kept for reference).
// the regular ball: a geodesic pattern (a subdivided icosahedron), so every dimple has the same neighbours all round bar twelve five-sided spots
function dimGeo(f,ay,ax){const ph=(1+Math.sqrt(5))/2,V=[];for(const a of[-1,1])for(const b of[-ph,ph]){V.push([0,a,b],[a,b,0],[b,0,a])}const U=V.map(v=>{const l=Math.hypot(...v);return v.map(x=>x/l)}),ed=Math.min(...U.slice(1).map(v=>Math.hypot(v[0]-U[0][0],v[1]-U[0][1],v[2]-U[0][2]))),Fc=[];
  for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)for(let k=j+1;k<12;k++){const d=(a,b)=>Math.hypot(U[a][0]-U[b][0],U[a][1]-U[b][1],U[a][2]-U[b][2]);if(Math.abs(d(i,j)-ed)<1e-6&&Math.abs(d(j,k)-ed)<1e-6&&Math.abs(d(i,k)-ed)<1e-6)Fc.push([i,j,k])}
  const seen={},P=[],cy=Math.cos(ay),sy=Math.sin(ay),cx=Math.cos(ax),sx=Math.sin(ax);
  for(const[a,b,c]of Fc)for(let i=0;i<=f;i++)for(let j=0;j<=f-i;j++){const w=[f-i-j,i,j];let p=[0,1,2].map(m=>(U[a][m]*w[0]+U[b][m]*w[1]+U[c][m]*w[2])/f);const l=Math.hypot(...p);p=p.map(x=>x/l);const key=p.map(x=>Math.round(x*1e4)).join();if(seen[key])continue;seen[key]=1;
    // turn the whole pattern so the rows face the viewer the way a real ball is shown
    let x=p[0]*cy+p[2]*sy,z=-p[0]*sy+p[2]*cy,y=p[1];const y2=y*cx-z*sx,z2=y*sx+z*cx;P.push(x,y2,z2)}
  return new Float32Array(P)}
const dimLat=n=>{const a=new Float32Array(n*3);for(let i=0;i<n;i++){const z=1-(2*i+1)/n,q=Math.sqrt(1-z*z),f=i*2.399963229728653;a[i*3]=q*Math.cos(f);a[i*3+1]=z;a[i*3+2]=q*Math.sin(f)}return a},DIMC=dimLat(332),DIMH=dimGeo(6,0,1.0172),DIMS={},DIMK=[];
function dimBall(r,rot,hq){
  const LAT=hq?DIMH:DIMC,NC=LAT.length/3,R0=hq?.5*.1845:.098,rq=Math.max(3.5,Math.round(r*2)/2),tq=Math.round(((rot%6.2832+6.2832)%6.2832)/6.2832*24)%24,key=rq+'_'+tq+(hq?'h':'');let c=DIMS[key];if(c)return c;
  const rr=rq*D,S=Math.ceil(rr*2)+4,h=S/2,cv2=document.createElement('canvas');cv2.width=cv2.height=S;const g2=cv2.getContext('2d'),im=g2.createImageData(S,S),px=im.data,
    cs=Math.cos(tq/24*6.2832),sn=Math.sin(tq/24*6.2832),Lx=hq?-.10:.40,Ly=hq?.72:.62,Lz=hq?.68:.67,Ll=Math.hypot(Lx,Ly,Lz),lx=Lx/Ll,ly=Ly/Ll,lz=Lz/Ll,dm=clamp((rq-3.2)/3.3,0,1),sst=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
  for(let j=0;j<S;j++)for(let i=0;i<S;i++){
    const x=(i+.5-h)/rr,y=-(j+.5-h)/rr,r2=x*x+y*y,a=clamp((1-Math.sqrt(r2))*rr+.5,0,1);if(a<=0)continue;
    const z=Math.sqrt(Math.max(1-r2,0));let nx=x,ny=y,nz=z,ao=1;
    // into the ball's own frame, find the nearest dimple centre, tilt the surface inside its bowl, and back out again
    const py=y*cs-z*sn,pz=y*sn+z*cs;let bd=-2,bi=0;for(let k=0;k<NC;k++){const d=x*LAT[k*3]+py*LAT[k*3+1]+pz*LAT[k*3+2];if(d>bd){bd=d;bi=k}}
    const t=Math.acos(Math.min(bd,1))/R0;if(t<1){const cx=LAT[bi*3],cy=LAT[bi*3+1],cz=LAT[bi*3+2];let ux=x-cx*bd,uy=py-cy*bd,uz=pz-cz*bd;const ul=Math.hypot(ux,uy,uz)+1e-5;ux/=ul;uy/=ul;uz/=ul;
      const gg=(hq?.62:.55)*t*(1-sst(hq?.9:.72,1,t))*dm;let qx=x-gg*ux,qy=py-gg*uy,qz=pz-gg*uz;const ql=Math.hypot(qx,qy,qz);qx/=ql;qy/=ql;qz/=ql;nx=qx;ny=qy*cs+qz*sn;nz=-qy*sn+qz*cs;ao=1-(hq?.12:.07)*(1-t*t)*dm}
    const big=sst(1.6,4.5,rq),lit=big?sst(-.45,.70,nx*lx+ny*ly+nz*lz)*big+.9*(1-big):.9,
      // mirror of the light across the surface, towards the viewer: the small glints on the lit side
      dn=nx*lx+ny*ly+nz*lz,rz=2*dn*nz-lz,sp=Math.pow(Math.max(rz,0),hq?40:28)*(hq?.10:.30)*dm,
      edge=1-(hq?.22:.10)*sst(.72,1,r2)*big;
    const s0=hq?[.46,.47,.49]:[.70,.675,.61],s1=hq?[.98,.98,.98]:[1,.992,.965];let cr=(s0[0]+(s1[0]-s0[0])*lit)*ao*edge+sp,cg=(s0[1]+(s1[1]-s0[1])*lit)*ao*edge+sp,cb=(s0[2]+(s1[2]-s0[2])*lit)*ao*edge+sp;
    const o=(j*S+i)*4;px[o]=clamp(cr,0,1)*255;px[o+1]=clamp(cg,0,1)*255;px[o+2]=clamp(cb,0,1)*255;px[o+3]=a*255}
  g2.putImageData(im,0,0);c={c:cv2,s:S/D};DIMS[key]=c;DIMK.push(key);if(DIMK.length>200)delete DIMS[DIMK.shift()];return c}
// draws the ball centred on (x,y); the caller keeps the old painted ball for Light graphics and for tiny balls
function dimDraw(x,y,r,rot){const b=dimBall(r,rot,1),k=r/Math.max(3.5,Math.round(r*2)/2);X.drawImage(b.c,x-b.s*k/2,y-b.s*k/2,b.s*k,b.s*k)}
// the ball waiting on the tee is drawn inside the club's own scaled frame: work out its size on screen, then paint the sprite in that frame (returns 0 when the old painted ball should be used)
function dimLocal(cx,cy,rl,hq){const T=X.getTransform(),sc=Math.hypot(T.a,T.b)/D,r=rl*sc;if(mem.lite||r<3.2)return 0;const b=dimBall(r,0,hq),k=r/Math.max(3.5,Math.round(r*2)/2),w=b.s*k/sc;X.drawImage(b.c,cx-w/2,cy-w/2,w,w);return 1}
