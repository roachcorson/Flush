
{
const $=s=>document.getElementById(s),cv=$('c'),X=cv.getContext('2d'),YD=.9144,R=Math.PI/180;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let mem={lite:0,traj:.5,diff:1,hand:1,snd:1,wind:0,best:0,best1:0,best2:0,call:0};try{Object.assign(mem,JSON.parse(localStorage.getItem('flush')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('flush',JSON.stringify(mem))}catch(e){}};let wkOn=false;if(!mem.tmp){mem.tmp=180;mem.tl=(mem.tl||[]).map(v=>v+60);save()}

/*PHYS*/
const CL={iron:{v:49.527,lo:0.2,la:24.16,sp:118},iron_k:{v:45.937,lo:0.2,la:16.38,sp:106,st:0.4},dr:{v:74.259,lo:0.2,la:19.2,sp:50,bd:24.6,er:0.557},dr_k:{v:68.168,lo:0.2,la:13.93,sp:45,bd:24.6,er:0.56,st:0.4},w5:{v:68.152,lo:0.2,la:19.64,sp:68,bd:28.4,er:0.666},w5_k:{v:60.507,lo:0.2,la:15.18,sp:61,bd:28.4,er:0.67,st:0.4},hy:{v:63.03,lo:0.2,la:19.98,sp:78,bd:27.4,er:0.732},hy_k:{v:56.562,lo:0.2,la:15.01,sp:70,bd:27.4,er:0.734,st:0.4},i3:{v:57.498,lo:0.2,la:19.9,sp:86,bd:24.6,er:0.797},i3_k:{v:52.895,lo:0.2,la:14.37,sp:77,bd:24.6,er:0.794,st:0.4},i5:{v:53.162,lo:0.2,la:21.77,sp:100,bd:23.5,er:0.892},i5_k:{v:49.125,lo:0.2,la:15.21,sp:90,bd:23.5,er:0.888,st:0.4},i9:{v:47.403,lo:0.2,la:27.91,sp:146},i9_k:{v:43.368,lo:0.2,la:19.39,sp:131,st:0.4},i9_f:{v:40.656,lo:0.2,la:44.71,sp:212,st:0.1,fl:1},w50:{v:46.017,lo:0.16,la:31.55,sp:172},w50_k:{v:41.389,lo:0.16,la:22.44,sp:155,st:0.4},w50_f:{v:40.901,lo:0.16,la:47.52,sp:249,st:0.1,fl:1},w54:{v:43.315,lo:0.12,la:35.23,sp:198},w54_k:{v:38.075,lo:0.12,la:26.06,sp:178,st:0.4},w54_f:{v:39.66,lo:0.12,la:50.24,sp:287,st:0.1,fl:1},wedge:{v:40.084,lo:0.08,la:38.36,sp:225},wedge_k:{v:34.701,lo:0.08,la:29.19,sp:203,st:0.4},wedge_f:{v:37.402,lo:0.08,la:52.64,sp:326,st:0.1,fl:1}}; // _k is the knockdown, _f the Mcflopper; er and bd are set so a given mistake costs about the same yards with every long club as with the 7-iron
// chips: t 0 = low runner with little spin, 1 = high with plenty. Speeds are set so the same pull carries the same distance at any height.
const CHIP={wedge:[20.12,18.24,17.62,17.9,19.35],w54:[22.67,20.5,19.7,19.88,21.15],w50:[25.27,22.77,21.82,21.84,22.97]},CLA={wedge:[19,52],w54:[17,48],w50:[15,44]};
const chipClub=(k,t)=>{const V=CHIP[k],i=Math.min(3,Math.floor(t*4)),f=t*4-i;return{v:V[i]+(V[i+1]-V[i])*f,lo:.08,la:CLA[k][0]+(CLA[k][1]-CLA[k][0])*t,sp:95+465*t,st:.6-.5*t,ch:1,er:.6}};
for(const k in CHIP)CL[k+'_c']=chipClub(k,.5);
const IDEAL=180; // ms from top of swing to ball
const soft=(x,d)=>x*x*x/(x*x+d*d||1); // small errors shrink, big ones stay
// len 0..1.15, ang = swipe angle deg (+right), ms = downswing time, off = miss across ball / full length (+right)
function impact(len,ang,ms,off,diff,hand,C=CL.iron){
  const k=diff*(C.er||1)*(len>1?1+(len-1)*5:1),B=C.bd||22;
  const path=clamp(soft(ang,diff<1?8:diff>1?3.5:5)*.78,-22,22),draw=path*hand/22;
  const late=soft(ms-IDEAL,27);
  const err=-hand*clamp(late*.062*k,-14,14),face=.5*path+err;
  const heel=soft(off,.05)*hand*k,ah=Math.abs(heel);
  let speed=C.v*(C.lo+(1-C.lo)*Math.min(len,1.15))*(1-clamp(Math.max(0,late)/900,0,.25))*(1-Math.min(.4,ah*.9));
  let dir=.75*face+.25*path,launch=C.la-ah*14-draw*1.8,tilt=Math.atan((err-.85*path)/B)/R+hand*-heel*25;
  const shank=heel>.33;
  if(shank){dir=hand*38;launch=9;speed*=.6;tilt=hand*20}
  return{st:C.st,fl:C.fl,ch:C.ch,path,face,err,heel,speed,dir,launch,tilt,shank,late,spin:C.sp*speed*2*Math.PI/60*(1-draw*.12),flush:Math.abs(err)<1.4&&ah<.03&&len>.3};
}
function fly(s,wd=[0,0],gh=null){
  const m=.0459,r=.02135,A=Math.PI*r*r,q=.5*1.2*A/m,dt=1/120;
  const cl=Math.cos(s.launch*R),v=[s.speed*cl*Math.sin(s.dir*R),s.speed*Math.sin(s.launch*R),s.speed*cl*Math.cos(s.dir*R)];
  let x=0,y=0,z=0,w=s.spin,t=0,carry=0,air=true,apex=0,cx=0,tl=0;const pts=[[0,0,0]];
  const ct=Math.cos(s.tilt*R),st=Math.sin(s.tilt*R);
  while(t<16){t+=dt;
    if(air){const a=[v[0]-wd[0],v[1],v[2]-wd[1]],V=Math.hypot(...a)||1e-6,S=r*w/V,Cd=.225+.23*S,Cl=Math.min(.3,.06+.95*S),hz=Math.hypot(a[0],a[2])||1e-6;
      const rx=a[2]/hz,rz=-a[0]/hz; // right-hand unit, then lift = up tilted toward right
      const ux=-a[0]*a[1]/(V*hz),uy=hz/V,uz=-a[2]*a[1]/(V*hz);
      const L=[ux*ct+rx*st,uy*ct,uz*ct+rz*st];
      for(let i=0;i<3;i++)v[i]+=(q*V*(-Cd*a[i]+Cl*V*L[i])-(i==1?9.81:0))*dt;
      w*=1-.04*dt}
    else{const V=Math.hypot(v[0],v[2]),g=gh?[(gh(x+.1,z)-gh(x-.1,z))/.2,(gh(x,z+.1)-gh(x,z-.1))/.2]:[0,0],k=g[0]||g[1]?4.4:3.4,q2=9.81/(1+g[0]*g[0]+g[1]*g[1]);if(V<.25&&Math.hypot(...g)*q2<k)break;const f=Math.max(0,1-k*dt/Math.max(V,.01));v[0]=v[0]*f-g[0]*q2*dt;v[2]=v[2]*f-g[1]*q2*dt}
    x+=v[0]*dt;y+=v[1]*dt;z+=v[2]*dt;apex=Math.max(apex,y);
    const gy=gh?gh(x,z):0;if(!air&&gh)y=gy;
    if(air&&gy>0&&y<=gy){ // a tilted green or its bank: bounce off the slope
      const a=(gh(x+.1,z)-gh(x-.1,z))/.2,b=(gh(x,z+.1)-gh(x,z-.1))/.2,L=Math.hypot(a,1,b),N=[-a/L,1/L,-b/L],vn=v[0]*N[0]+v[1]*N[1]+v[2]*N[2];y=gy;if(vn<0){const k=carry?.7:s.st||.36,up=-vn*.24;if(!carry){carry=Math.hypot(x,z);cx=x;tl=t;w=0}for(let i=0;i<3;i++)v[i]=(v[i]-vn*N[i])*k+up*N[i];if(up<.8){v[1]=0;air=false}}}
    else if(air&&y<=0){y=0;if(!carry){carry=Math.hypot(x,z);cx=x;tl=t;v[0]*=s.st||.36;v[2]*=s.st||.36;w=0}else{v[0]*=.75;v[2]*=.75}
      v[1]*=-.28;if(v[1]<.8){v[1]=0;air=false}}
    pts.push([x,y,z])}
  return{pts,carry:carry/YD,total:Math.hypot(x,z)/YD,side:x/YD,apex:apex/YD,land:tl,x,z};
}
/*END*/
const pure=l=>fly(impact(l,0,IDEAL,0,1,1));
const RTB={};for(const k in CL){RTB[k]=[];for(let i=1;i<=23;i++)RTB[k].push([i/20,fly(impact(i/20,0,IDEAL,0,1,1,CL[k])).total])}

// ---------- state
const flags=[{y:90,x:-18.5},{y:125,x:10},{y:150,x:-6.5},{y:190,x:27},{y:250,x:-24}];
// range greens are 9.5 m across the middle to the edge and tipped 8 degrees toward the tee, on low grass banks
const RG=9.5,TS=Math.sin(8*R),TC=Math.cos(8*R);
const rh=(x,z)=>{let h=0;for(const f of flags){const a=x-f.x*YD,b=z-f.y*YD;if(Math.abs(a)>21||Math.abs(b)>21)continue;const u=b/TC,q=Math.hypot(a,u);h=Math.max(h,(clamp(u,-RG,RG)+RG)*TS-.5*Math.max(0,q-RG))}return h};
let spot0='',pull0=0; // power that finishes at the flag, counting the slope it lands on
function toFlag(){const k=cc()+target+(ty=='_c'?mem.traj:'');if(k!=spot0){spot0=k;const f=flags[target],g=Math.hypot(f.x,f.y),dir=Math.atan2(f.x,f.y)/R,far=l=>fly({...impact(l,0,IDEAL,0,1,1,CL[cc()]),...{}},[0,0],(x,z)=>rh(x*Math.cos(dir*R)+z*Math.sin(dir*R),z*Math.cos(dir*R)-x*Math.sin(dir*R))).total;let a=.04,b=1.1;if(far(b)<g-1)pull0=9;else{for(let i=0;i<12;i++){const m=(a+b)/2;far(m)<g?a=m:b=m}pull0=(a+b)/2}}return pull0}
let hole=null,day=null,CY=0,cl='iron',fr={x:0,z:0,c:1,s:0},HT=[],base=null,fine=null,hw=[0,0],trans=0;
let ty='',CH=14,CB=44,wind=[0,0],gust=0,target=1,look=Math.atan2(8,125),aiming=null,call='',guide=null,gk='',st='ready',swing=null,shot=null,trail=null,ft=0,cam={x:0,z:-CB},landed=[],test=null,held=0,streak=0,W=1,H=1,D=1,last=0,club={x:0,y:0};
const full=()=>Math.min(240,H*.28),ball=()=>[W/2,H*.66];
function size(){D=Math.min(mem.lite?1:3,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D}
addEventListener('resize',size);size();

const TY={'':'Normal',_c:'Chip',_k:'Knockdown',_f:'Mcflopper'},cc=()=>cl=='putter'?cl:cl+ty;
// ---------- sound
let ac;const audio=()=>{if(mem.snd)try{ac=ac||new(window.AudioContext||webkitAudioContext)({latencyHint:'interactive'});if(ac.state!='running')ac.resume().then(late).catch(()=>{});loadClips()}catch(e){}};
// phones only unlock sound when a finger lifts, so listen for every kind of release; a strike that just missed the unlock still plays
let owed=null;const late=()=>{const o=owed;owed=null;if(o&&ac.state=='running'&&performance.now()-o.t<450)play(o.b)},play=b=>{if(typeof b=='function')return b();const n=ac.createBufferSource();n.buffer=b;n.connect(ac.destination);n.start()};
for(const e of['pointerup','touchend','click','keydown'])addEventListener(e,()=>{if(!ac||ac.state!='running')audio()},{capture:true,passive:true});
/*SND*/
// One 0.45 ms blow (the real contact time) drives every resonance, as in an actual strike.
// Ring pitches and decay times follow published measurements of irons and drivers. [Hz, decay ms, level]
const IR=['wedge','w54','w50','i9','iron','i5','i3'];
function voice(c){const k=IR.indexOf(c);if(k>=0){const u=k/6,f=.84+.17*u,b=.82+.3*u;return{
    ring:[[3318*f,2.2+.7*u,.34+.26*u],[3863*f,2.3+.6*u,.28+.22*u],[4647*f,1.3+.5*u,.16+.2*u],[6050*f,.9+.4*u,.06+.16*u]],
    body:[[430*b,5.2-u,.62-.2*u],[820*b,4.2-.6*u,.95-.1*u],[1390*b,3.1,.8],[2150*b,2.2,.5+.15*u]],snap:.5+.4*u,turf:.5-.36*u,air:.05,v:.8+.1*u}}
  if(c=='hy')return{ring:[[2760,7,.42],[3480,7.5,.4],[4550,4,.22]],body:[[390,6.5,.6],[760,5.5,1],[1330,4.4,.85],[1980,3.2,.5]],snap:.7,turf:.12,air:.06,v:.9};
  if(c=='w5')return{ring:[[2480,14,.42],[3260,16,.46],[4120,9,.26],[5300,5,.12]],body:[[330,8,.7],[640,7.5,1],[1120,6.5,.8],[1760,5,.5]],snap:.75,turf:.08,air:.075,v:.95};
  return{ring:[[2050,12,.3],[3393,26,.5],[3931,18,.66],[4510,13,.4],[5750,8,.22],[7300,4,.12]],body:[[235,13,.6],[540,9.5,.95],[1080,8,.8],[1640,6,.5]],snap:1.1,turf:0,air:.11,v:1}}
// p power 0..1, off how far off centre 0..1, lie, shot type, rate -> samples
function strikeSound(c,p,off,lie,ty,sr,rand=Math.random){const V=voice(c),N=Math.floor(sr*(c=='dr'?.5:.36)),o=new Float32Array(N),H=Math.floor(sr*.2),nz=()=>rand()*2-1,ms=sr/1000;
  const mute=lie=='sand'?.3:lie=='rough'||lie=='fescue'?.6:lie=='first'?.88:1,hard=(.35+.65*p)*(ty=='_f'?.6:1)*mute;
  // the blow: a smooth push with fine grit in it, sharper when struck harder
  const x=new Float32Array(Math.ceil(ms*4)),L=ms*(.52-.1*p);for(let k=0;k<x.length;k++){const e=Math.exp(-k/(ms*.55));x[k]=(k<L?Math.sin(Math.PI*k/L):0)+nz()*(.28+.3*hard)*e}
  const res=(f,tau,lev)=>{if(lev<.004)return;f*=1+nz()*.012;const r=Math.exp(-1/(tau*ms)),w=2*Math.PI*f/sr,a=2*r*Math.cos(w),b=r*r,M=Math.min(N,Math.ceil(x.length+tau*ms*8)),y=new Float32Array(M);let y1=0,y2=0,pk=1e-9;
    for(let k=0;k<M;k++){const v=(k<x.length?x[k]:0)+a*y1-b*y2;y2=y1;y1=v;y[k]=v;const m=Math.abs(v);if(m>pk)pk=m}for(let k=0;k<M;k++)o[k]+=y[k]*lev/pk};
  for(const[f,t,l]of V.ring)res(f*(1-off*.1),t*(1+off*.25)*(mute<1?.6:1),l*(c=='dr'?1.75:c=='w5'||c=='hy'?1.75:2.3)*Math.pow(hard,1.15)*(1-off*.5));
  for(const[f,t,l]of V.body)res(f*(1-off*.14),t*(1+off*.2),l*.62*(.5+.5*hard)*(1+off*.2));
  {let h=0;for(let k=0;k<ms*3;k++){const n=nz(),q=n-h;h+=.32*(n-h);o[k]+=q*V.snap*hard*(1-off*.55)*Math.exp(-k/(ms*.42))}}
  // turf or sand: gritty, just behind the ball
  {const sand=lie=='sand',g=(sand?1:lie=='rough'||lie=='fescue'?.62:lie=='first'?.4:V.turf)*(ty=='_f'?1.5:1)*(.45+.55*p),cut=sand?.24:.17,tau=ms*(sand?60:24);let l=0,m=0,gr=1;if(g>.01)for(let k=Math.floor(ms*1.2);k<Math.min(N,tau*6);k++){if(k%37==0)gr=.35+rand()*1.3;l+=cut*(nz()-l);m+=.02*(l-m);const t=(k-ms*1.2)/tau;o[k]+=g*(sand?.75:1.15)*gr*(l-m)*Math.min(1,t*14)*Math.exp(-t)}}
  const dv=c=='dr'?4.6:c=='w5'?2.9:2.4;let pk=1e-9;for(let k=0;k<N;k++)pk=Math.max(pk,Math.abs(o[k]));for(let k=0;k<N;k++)o[k]=Math.tanh(o[k]/pk*dv);
  // open air: scattered faint reflections off the ground and tree line
  const dry=o.slice(0,Math.min(N,Math.floor(ms*70))),taps=70;for(let i=0;i<taps;i++){const at=Math.floor(ms*(9+Math.pow(rand(),1.5)*190)),g=V.air*.55*(rand()<.5?-1:1)*Math.exp(-at/(ms*75));let lp=0;for(let k=0;k<dry.length&&at+k<N;k++){lp+=.3*(dry[k]-lp);o[at+k]+=g*lp}}
  const G=V.v*(c=='dr'?1.06:1)*(.22+.78*Math.pow(p,.85))*(1-off*.12)*.92;for(let k=0;k<N;k++)o[k]=Math.max(-1,Math.min(1,o[k]*G*Math.min(1,(N-k)/(ms*25))));
  return o}
/*SNDEND*/
function hit(s){if(!ac||!mem.snd)return;try{const off=offPure(s);if(clipFor(cl,ty,hole?hole.lie:'')){const q=strikePlan(cl,off,clamp(s.len||.9,.08,1),hole?hole.lie:''),go=()=>playClip(CBUF[q.k][q.t],q.rate,q.g,q.f);if(ac.state=='running')go();else{owed={b:go,t:performance.now()};ac.resume().then(late).catch(()=>{})}return}const o=strikeSound(cl,clamp((s.len||.6)*(s.ch?.36:1),.08,1),off,hole?hole.lie:'',ty,ac.sampleRate),b=ac.createBuffer(1,o.length,ac.sampleRate);b.getChannelData(0).set(o);if(ac.state=='running')play(b);else{owed={b,t:performance.now()};ac.resume().then(late).catch(()=>{})}}catch(e){}}

// ---------- swing input
const blow=()=>{if(day)return dayWind();if(wkOn&&onLinks())return wkWind();const k=wkOn?WEEK().wind:mem.wind,v=k?(onLinks()?lkWind(k):k==1?rand(2,4.5):rand(5,8.5)):0,a=rand(0,6.283);wind=[v*Math.sin(a),v*Math.cos(a)];hw=wind;gust=v;$('wind').hidden=!v;$('arrow').style.transform=`rotate(${a}rad)`;$('kmh').textContent=Math.round(v*3.6)+' km/h';if(onLinks()){hole.wb=[v,a,rand(0,999)];lkGust()}if(hole)windView()};
const rand=(a,b)=>a+Math.random()*(b-a),bk=()=>(mem.call?'call':'best')+(mem.wind||'')+(mem.call?'s':'');
const ready=()=>{flash();if(!hole)blow();call=test&&!test.done&&mem.call?['draw','fade','fade','draw','draw','fade','draw','fade','fade','draw'][test.n]:'';$('call').hidden=!call;$('call').textContent='Hit a '+call;st='ready';shot=null;ft=0;club={x:0,y:0}};
// tap a green, or its flag, to make it the target
let tapped=null;
function greenAt(x,y){let b=-1,bd=1.12;flags.forEach((f,i)=>{const fx=f.x*YD,fz=f.y*YD,c=P(fx,RG*TS,fz),t=P(fx,2*RG*TS,fz+RG*TC),o=P(fx,0,fz-RG*TC);if(!c||!t||!o)return;
  const h=Math.max(i==target?32:20,5*c[2]),pole=Math.abs(x-c[0])<15&&y<c[1]&&y>c[1]-h-10?.45:9,d=Math.min(pole,Math.hypot((x-c[0])/Math.max(RG*c[2]+4,22),(y-(t[1]+o[1])/2)/Math.max((o[1]-t[1])/2+5,17)));if(d<bd){bd=d;b=i}});return b}
function pick(i){aim(i);$('big').textContent=NAME[cl].replace(' wedge','');$('side').textContent='Now aiming at '+flags[i].y+' yd'+(toFlag()>1.1?'. Too far for this club':'')}
// press during a shot to watch it at 4x: hold for as long as you like, or tap to switch it on and off
let press=null,quick=false,rushed=false,spd=1;
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(press&&e.pointerId==press.id){if(n=='pointerup'&&e.timeStamp-press.t<260)quick=!quick;press=null}});
cv.addEventListener('pointerdown',e=>{
  $('set').hidden=true;$('opt').setAttribute('aria-expanded',false);shut();audio();if(map){map.co?mapDown(e):mapTap(e,1);try{cv.setPointerCapture(e.pointerId)}catch(_){}return}
  if(swing||aiming!==null)return;
  if(st=='fly'){press={id:e.pointerId,t:e.timeStamp};return}
  if(!$('sc9').hidden)return;if(st=='down'&&rushed&&held<.6)return; // a press meant to speed up the shot that just ended
  if(test&&test.done)return;
  tapped=null;const hit=hole||test||e.clientY>H*.585?-1:greenAt(e.clientX,e.clientY);
  const wd=st=='down';if(st=='down'){const p=$('panel').getBoundingClientRect(),on=e.clientY<p.bottom&&e.clientY>p.top&&e.clientX>p.left&&e.clientX<p.right;next();cam={x:0,z:-CB};if(hole)return;$('panel').classList.add('off');if(on)return;if(hit>=0)return pick(hit);if(test||gust||e.clientY<H*.585)return}
  if(cam.z>-CB*.9)cam={x:0,z:-CB};
  if(e.clientY<H*.585){if(hit>=0){pick(hit);tapped=[e.clientX,e.clientY]}aiming=e.pointerId;try{cv.setPointerCapture(e.pointerId)}catch(_){}if(!tapped)turn(e);return}
  try{cv.setPointerCapture(e.pointerId)}catch(_){}
  if(pf){pf=null;club={x:0,y:0}}swing={id:e.pointerId,x:e.clientX,y:e.clientY,p:[{x:0,y:0,t:e.timeStamp}],max:0,pw:0,wd};trail=null;$('panel').classList.add('off')});
const turn=e=>{if(hole&&hole.co)return turnC(e);const rg=hole?Math.max(3,toGo()):Math.max(150,flags[target].y),y=Math.max(e.clientY,H*.36+CH*H*.95/(CB+rg*1.05)),d=CH*H*.95/(y-H*.36),x=(e.clientX-W/2)/(H*.95/d),z=Math.max(rg*.17,d-CB);look=clamp(Math.atan2(x,z),hole?-.6:-.27,hole?.6:.27)};
cv.addEventListener('pointermove',e=>{if(map){if(map.co)mapMove(e);else if(map.drag===e.pointerId)mapTap(e);return}if(aiming===e.pointerId){if(tapped&&Math.hypot(e.clientX-tapped[0],e.clientY-tapped[1])<12)return;tapped=null;return turn(e)}if(!swing||e.pointerId!=swing.id)return;
  const L=e.getCoalescedEvents?.()||[];for(const q of L.length?L:[e]){add(q.clientX-swing.x,q.clientY-swing.y,q.timeStamp||e.timeStamp);if(!swing)break}});
const next=()=>{if(hole){if(hole.done)return hole.co?openCard():hole.pr?openMap():startHole();ready();return setShot()}if(test)aim((target+1+(test.n%2))%3);ready()};
const drop=e=>{if(map){if(map.co&&map.pts)mapUp(e);map.drag=null;return}if(aiming===e.pointerId)aiming=null;if(swing&&e.pointerId==swing.id){const w=swing.wd;swing=null;club={x:0,y:0};if(!hole&&!w)$('panel').classList.remove('off')}};
const lost=()=>{if(swing)drop({pointerId:swing.id});aiming=null;press=null};addEventListener('blur',lost);document.addEventListener('visibilitychange',()=>{if(document.hidden)lost()});
cv.addEventListener('pointerup',drop);cv.addEventListener('pointercancel',drop);
function add(x,y,t){const s=swing,F=full();wake(s.p,t,F);const a=s.p.at(-1);
  s.p.push({x,y,t});s.max=Math.max(s.max,y);club={x,y};livePull(s,F);
  if(s.max<F*.1||y>0||a.y<=0)return;
  // crossed the ball line: find the exact moment and place
  const k=a.y/(a.y-y),tx=a.t+(t-a.t)*k,cx=a.x+(x-a.x)*k;
  const q=readSwing(s.p,tx,F);let top=q.top;
  if(q.y<F*.06||q.pk<F*.00025){s.p=[s.p.at(-1)];s.max=s.pw=0;return} // eased all the way back to the ball: start again
  s.p.forEach((p,i)=>{if(i>top&&p.y>=q.y-F*.03)top=i});
  let j=s.p.length-2;while(j>top&&s.p[j].y<F*.32)j--;
  const b=s.p[j],ang=Math.atan2(cx-b.x,Math.max(1,b.y))/R;
  strike(clamp(q.y/F,0,1.1),ang,q.ms,cx/F)}
window.FEEL={f:0,i:0,a:0,c:'#fff8ea',card:null};
window.feel=function(s){const e=Math.abs(s.err||0),h=Math.abs(s.heel||0),q=s.shank?0:s.flush?1:clamp(1-e/8,0,1)*clamp(1-h/.1,0,1)*.6;if(q<.05)return;FEEL.f=0;FEEL.i=0};
window.mkCard=function(left,s,lat){left=Math.max(0,left);const sc=s.wet||s.ob?0:Math.round(clamp(105-left*3.5,0,100)),c=String(hole?cl:cc()),k=(hole?'c':'r')+c;mem.pb=mem.pb||{};const old=mem.pb[k]||0,pb=old>0&&sc>old;if(sc>old)mem.pb[k]=sc;
  mem.sh=(mem.sh||[]).concat([{c,f:s.flush?1:0,t:Math.round(Math.abs(offBeat(s))),x:lat==null?null:Math.round(lat*10)/10}]).slice(-120);save();rate();
  return{carry:Math.round(s.carry||0),total:Math.round(s.total||s.carry||0),spin:Math.round((s.spin||0)*60/(2*Math.PI)/10)*10,left,sc,pb}};
window.showCard=function(c,ex){$('card').innerHTML=c?`<div class="sc"><b>${c.carry}<i>yd</i></b><span>Carry</span></div>${c.total!=null?`<div class="sc"><b>${c.total}<i>yd</i></b><span>Total</span></div>`:''}<div class="sc"><b>${c.spin.toLocaleString('en-US')}<i>rpm</i></b><span>Spin</span></div><div class="sc"><b>${c.left<.05?'In':c.left<10?Math.max(1,Math.round(c.left*3))+'<i>ft</i>':Math.round(c.left)+'<i>yd</i>'}</b><span>To pin</span></div>${c.pb?'<em>Closest yet with this club</em>':''}${ex||''}`:''};
window.rating=function(){const r=(mem.rr||[]).slice().sort((a,b)=>b-a).slice(0,8);return r.length?Math.round(r.reduce((a,b)=>a+b,0)/r.length):0};
window.addRound=function(n){mem.rr=(mem.rr||[]).concat([n]).slice(-20);save();rate()};
window.rate=function(){const el=$('rt');if(!el)return;const sh=mem.sh||[],n=(mem.rr||[]).length,by={};for(const q of sh)if(q.x!=null){const b=String(q.c).split('_')[0];(by[b]=by[b]||[]).push(q.x)}
  const fl=sh.length?Math.round(sh.reduce((a,b)=>a+b.f,0)/sh.length*100)+'%':'–',tm=sh.length?Math.round(sh.reduce((a,b)=>a+b.t,0)/sh.length)+' ms':'–',
  sp=Object.keys(by).filter(k=>by[k].length>=3).map(k=>{const a=by[k],m=a.reduce((p,v)=>p+v,0)/a.length;return`<div class="rr"><span>Spread, ${({iron:'7-iron',dr:'driver',w5:'5-wood',hy:'hybrid',i3:'3-iron',i5:'5-iron',i9:'9-iron',w50:'50° wedge',w54:'54° wedge',wedge:'wedge'})[k]||k}</span><b>±${Math.sqrt(a.reduce((p,v)=>p+(v-m)*(v-m),0)/a.length).toFixed(1)} yd</b></div>`}).join('');
  el.innerHTML=`<p>Flush rating</p><div class="rb"><b>${n?rating():'–'}</b><span>${n?(n<8?'Provisional: '+n+' of 8 challenges':'Best 8 of your last '+n+' challenges'):'Finish a 10-ball challenge to get one'}</span></div><div class="rr"><span>Flushed</span><b>${fl}</b></div><div class="rr"><span>Timing error</span><b>${tm}</b></div>${sp}`};
setTimeout(rate,0);
function strike(len,ang,ms,off){if(window.PVon){const f=window.PVf||{};window.PVf=null;ms=f.ms!=null?f.ms:cl=='putter'?360:IDEAL+4;if(f.len!=null)len=f.len;if(f.ang!=null)ang=f.ang;if(f.off!=null)off=f.off}
  if(prac)return pracHit(len,ang,ms,off);
  if(hole){if(cl=='putter')blip(420,180,.07,.35*clamp(puttS(len,ang,ms,off).speed/4,.3,1));else hit({...impact(len,ang,ms,off,mem.diff,mem.hand,CL[cc()]),len,ms});holeShot(len,ang,ms,off);trail=swing.p.slice();swing=null;st='fly';ft=0;$('big').textContent='';$('side').textContent='';$('card').innerHTML='';if(!shot.putt)feel(shot);return}
  const s=impact(len,ang,ms,off,mem.diff,mem.hand,CL[cc()]);hit({...s,ms,len:ty=='_c'||ty=='_f'?0:len});
  shot={...s,ty,...fly({...s,dir:s.dir+look/R},wind,rh),len,ang,ms,off};
  {const a=Math.atan2(shot.x,shot.z)-look,c=shot.pts[Math.min(shot.pts.length-1,Math.floor(shot.land*120))],b=Math.atan2(c[0],c[2])-look-s.dir*R;shot.side=Math.hypot(shot.x,shot.z)/YD*Math.sin(a);shot.bend=shot.carry*Math.sin(b)};trail=swing.p.slice();swing=null;st='fly';ft=0;
  $('big').textContent='';$('side').textContent='';$('card').innerHTML='';feel(shot);
}
const bendName=s=>{const c=s.tilt*mem.hand;return c>4.5?'fade':c<-4.5?'draw':'straight'};
const side=v=>Math.abs(v)<1?'on line':Math.round(Math.abs(v))+' yd '+(v>0?'right':'left');
function shape(s){if(s.ty=='_c'&&!s.shank)return'Chip: '+Math.round(s.carry)+' yd in the air, '+Math.max(0,Math.round(s.total-s.carry))+' on the ground';return s.ty?TY[s.ty]+', '+shape0(s).toLowerCase():shape0(s)}
function shape0(s){if(s.shank)return'Shank';if(Math.abs(s.err)<2.2){const n=bendName(s);return n=='straight'?'Straight':Math.abs(s.bend)>18?'Big '+n:n[0].toUpperCase()+n.slice(1)}const h=mem.hand,d=s.dir*h,c=s.tilt*h;
  const a=d>2.2?'Push':d<-2.2?'Pull':'',b=c>16?'slice':c>4.5?'fade':c<-16?'hook':c<-4.5?'draw':'';
  return a&&b?a+' '+b:a||(b?b[0].toUpperCase()+b.slice(1):'Straight')}
// Timing in words. off = how many ms from ideal; 'Too' starts where the miss really costs you, which is sooner with hard clubs, past full, and on Tour.
const offBeat=s=>Math.round(s.ms-(s.putt?360:IDEAL)),onBeat=s=>Math.abs(offBeat(s))<=(s.putt?25:15);
const CV={"dr":{"f":{"s":"data:image/webp;base64,"+__A[0]+"","w":225,"h":127,"cx":96.0,"cy":84.2,"tx":214.1,"ty":5.4,"a":-1.116,"p":16,"r":0.6},"t":{"s":"data:image/webp;base64,"+__A[1]+"","w":226,"h":147,"cx":128.0,"cy":2.0,"tx":11.1,"ty":29.8,"a":-3.1416,"p":16,"r":0.6}},"w5":{"f":{"s":"data:image/webp;base64,"+__A[2]+"","w":193,"h":105,"cx":81.0,"cy":72.7,"tx":181.7,"ty":5.4,"a":-1.116,"p":16,"r":0.6},"t":{"s":"data:image/webp;base64,"+__A[3]+"","w":193,"h":119,"cx":110.0,"cy":2.0,"tx":10.5,"ty":24.5,"a":-3.1416,"p":16,"r":0.6}},"hy":{"f":{"s":"data:image/webp;base64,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","w":174,"h":102,"cx":71.0,"cy":71.1,"tx":163.8,"ty":5.1,"a":-1.116,"p":16,"r":0.6},"t":{"s":"data:image/webp;base64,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","w":175,"h":86,"cx":102.0,"cy":2.0,"tx":10.4,"ty":17.6,"a":-3.1416,"p":16,"r":0.6}},"i3":{"f":{"s":"data:image/webp;base64,"+__A[4]+"","w":191,"h":109,"cx":75.0,"cy":76.0,"tx":179.4,"ty":6.1,"a":-1.151,"p":16,"r":0.66},"t":{"s":"data:image/webp;base64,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","w":191,"h":39,"cx":115.0,"cy":8.0,"tx":11.8,"ty":14.0,"a":-3.1416,"p":16,"r":0.66}},"i5":{"f":{"s":"data:image/webp;base64,"+__A[5]+"","w":189,"h":109,"cx":73.0,"cy":74.0,"tx":177.4,"ty":6.1,"a":-1.151,"p":16,"r":0.66},"t":{"s":"data:image/webp;base64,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","w":189,"h":38,"cx":115.0,"cy":7.0,"tx":11.8,"ty":13.0,"a":-3.1416,"p":16,"r":0.66}},"iron":{"f":{"s":"data:image/webp;base64,"+__A[6]+"","w":189,"h":109,"cx":73.0,"cy":72.0,"tx":177.4,"ty":6.1,"a":-1.151,"p":16,"r":0.66},"t":{"s":"data:image/webp;base64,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","w":189,"h":39,"cx":115.0,"cy":7.0,"tx":11.8,"ty":13.0,"a":-3.1416,"p":16,"r":0.66}},"i9":{"f":{"s":"data:image/webp;base64,"+__A[7]+"","w":189,"h":109,"cx":73.0,"cy":70.5,"tx":177.4,"ty":6.1,"a":-1.151,"p":16,"r":0.66},"t":{"s":"data:image/webp;base64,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","w":189,"h":40,"cx":115.0,"cy":7.0,"tx":11.8,"ty":13.0,"a":-3.1416,"p":16,"r":0.66}},"w50":{"f":{"s":"data:image/webp;base64,"+__A[8]+"","w":192,"h":109,"cx":76.0,"cy":70.5,"tx":180.4,"ty":6.1,"a":-1.151,"p":16,"r":0.66},"t":{"s":"data:image/webp;base64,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","w":193,"h":45,"cx":115.0,"cy":7.0,"tx":11.8,"ty":13.0,"a":-3.1416,"p":16,"r":0.66}},"w54":{"f":{"s":"data:image/webp;base64,"+__A[9]+"","w":192,"h":109,"cx":76.0,"cy":69.5,"tx":180.4,"ty":6.1,"a":-1.151,"p":16,"r":0.66},"t":{"s":"data:image/webp;base64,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","w":193,"h":49,"cx":115.0,"cy":8.0,"tx":11.8,"ty":13.0,"a":-3.1416,"p":16,"r":0.66}},"wedge":{"f":{"s":"data:image/webp;base64,"+__A[10]+"","w":192,"h":109,"cx":76.0,"cy":69.0,"tx":180.4,"ty":6.1,"a":-1.151,"p":16,"r":0.66},"t":{"s":"data:image/webp;base64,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","w":193,"h":53,"cx":115.0,"cy":8.0,"tx":11.8,"ty":13.0,"a":-3.1416,"p":16,"r":0.66}}};
// ---------- launch-monitor readout: face and path from above, impact on the face, and timing ----------
const tmN=(v,d=1)=>(v<0?'−':v>0?'+':'')+Math.abs(v).toFixed(d);
function tmStat(l,v,u,w){return`<div class="tst"><span>${l}</span><b>${v}<i>${u}</i></b><em>${w||'&nbsp;'}</em></div>`}
// club pictures come from the same renderer as the clubs in the bag: CV[id].f face-on, CV[id].t from above
const tmCV=id=>CV[id]||CV[String(id).replace(/_.*$/,'')]||CV.iron;
function tmShaft(I,k,L,face){
  // the shaft carries on from the hosel: a black ferrule with an orange ring, then steel out of the picture
  const d=[Math.cos(I.a),Math.sin(I.a)],x0=I.tx*k,y0=I.ty*k,w=Math.max(2.4,I.r*1.05*I.p*k),at=t=>(x0+d[0]*t).toFixed(1)+','+(y0+d[1]*t).toFixed(1);
  return`<path d="M${at(-1)}L${at(5)}" stroke="#16181c" stroke-width="${(w*1.12).toFixed(1)}" stroke-linecap="round"/><path d="M${at(2.1)}L${at(3.2)}" stroke="#ff6a1a" stroke-width="${(w*1.14).toFixed(1)}"/>
<path d="M${at(5)}L${at(L)}" stroke="#87919b" stroke-width="${w.toFixed(1)}" stroke-linecap="round"/><path d="M${at(5)}L${at(L)}" stroke="#e3e8ec" stroke-opacity=".8" stroke-width="${(w*.32).toFixed(1)}" stroke-linecap="round" transform="translate(${(-d[1]*w*.18).toFixed(2)} ${(d[0]*w*.18).toFixed(2)})"/>${face?'':`<path d="M${at(L*.62)}L${at(L)}" stroke="#1d2024" stroke-width="${(w*1.5).toFixed(1)}" stroke-linecap="round"/><path d="M${at(L*.62)}L${at(L*.62+1.6)}" stroke="#ff6a1a" stroke-width="${(w*1.52).toFixed(1)}"/>`}`}
const tmGrad=n=>`<linearGradient id="tsh${n}" gradientUnits="objectBoundingBox" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef2f5"/><stop offset=".45" stop-color="#9aa5b0"/><stop offset="1" stop-color="#5f6973"/></linearGradient>`;
function tmFP(face,path,club,hand){
  // seen from above, target straight up, the whole club turned to the face angle. Angles are drawn 2.5x so small numbers still read
  const P=[78,55],ex=a=>clamp(a*2.5,-42,42)*R,dir=a=>[Math.sin(ex(a)),-Math.cos(ex(a))],pp=dir(path),ff=dir(face),fa=clamp(face*2.5,-42,42),I=tmCV(club).t,k=Math.min(.44,35/tmCV(club).t.h),br=2.135*I.p*k;
  const ln=(d,a,b,c,w)=>`<line x1="${(P[0]+d[0]*a).toFixed(1)}" y1="${(P[1]+d[1]*a).toFixed(1)}" x2="${(P[0]+d[0]*b).toFixed(1)}" y2="${(P[1]+d[1]*b).toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const arw=(d,k,c)=>{const f=v=>v.map(x=>x.toFixed(1)).join(','),e=[P[0]+d[0]*k,P[1]+d[1]*k],n=[-d[1],d[0]],a=[e[0]-d[0]*7+n[0]*3.6,e[1]-d[1]*7+n[1]*3.6],b=[e[0]-d[0]*7-n[0]*3.6,e[1]-d[1]*7-n[1]*3.6];return`<path d="M${f(a)}L${f(e)}L${f(b)}Z" fill="${c}"/>`};
  return`<svg viewBox="0 0 140 92" class="tfp" aria-hidden="true"><defs>${tmGrad(0)}<radialGradient id="tball" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#e4e2dc"/><stop offset="1" stop-color="#b9b6ae"/></radialGradient></defs>
<line x1="${P[0]}" y1="90" x2="${P[0]}" y2="2" stroke="#fff4e04d" stroke-width="1" stroke-dasharray="3 3"/>
<circle cx="${P[0]}" cy="${(P[1]-br-1).toFixed(1)}" r="${br.toFixed(1)}" fill="url(#tball)"/>
<g transform="translate(${P[0]} ${P[1]}) rotate(${fa.toFixed(1)})${hand<0?' scale(-1 1)':''} translate(${(-I.cx*k).toFixed(1)} ${(-I.cy*k).toFixed(1)})">${tmShaft(I,k,150,0)}<image href="${I.s}" width="${(I.w*k).toFixed(1)}" height="${(I.h*k).toFixed(1)}"/></g>
${ln(pp,-34,46,'#4fa8ff',2.6)}${arw(pp,50,'#4fa8ff')}${ln(ff,0,40,'#ff5a4e',2.4)}${arw(ff,44,'#ff5a4e')}</svg>`}
function tmImp(club,hx,hy,hand,shank){
  // the face from in front, toe left and hosel right for a right-hander (mirrored for lefties). Heel is toward the hosel
  const I=tmCV(club).f,k=Math.min(.50,104/tmCV(club).f.w),ox=62-I.w*k/2,oy=50-I.h*k/2+8,cx=ox+I.cx*k,cy=oy+I.cy*k,mm=I.p/10*k;
  const dx=cx+(shank?(I.tx*k+ox-cx)*.85:clamp(hx,-34,34)*mm),dy=cy-clamp(hy,-14,14)*mm;
  return`<svg viewBox="0 0 132 92" class="tim" aria-hidden="true"><defs>${tmGrad(1)}<radialGradient id="tdot"><stop offset="0" stop-color="#ffb066"/><stop offset=".45" stop-color="#ff6a1a"/><stop offset="1" stop-color="#ff6a1a00"/></radialGradient></defs><g${hand<0?' transform="translate(132,0) scale(-1,1)"':''}>
<g transform="translate(${ox.toFixed(1)} ${oy.toFixed(1)})">${tmShaft(I,k,110,1)}<image href="${I.s}" width="${(I.w*k).toFixed(1)}" height="${(I.h*k).toFixed(1)}"/></g>
<line x1="${cx.toFixed(1)}" y1="6" x2="${cx.toFixed(1)}" y2="90" stroke="#fff" stroke-opacity=".75" stroke-width=".9" stroke-dasharray="3 2.5"/><line x1="2" y1="${cy.toFixed(1)}" x2="130" y2="${cy.toFixed(1)}" stroke="#fff" stroke-opacity=".75" stroke-width=".9" stroke-dasharray="3 2.5"/>
<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="9" fill="url(#tdot)" opacity=".75"/><circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="3.6" fill="#ff6a1a" stroke="#ffe2c8" stroke-width=".8"/></g></svg>`}
window.tmGs=function(s){const h=mem.hand,club=String(cc()).split('_')[0],f=s.face||0,p=s.path||0,fp=f-p;
  const sd=v=>Math.abs(v)<.05?'square':(v*h>0?'open':'closed');
  const mmX=Math.round(Math.abs(s.heel||0)*130),hx=(s.heel||0)>0?mmX:-mmX,mmY=Math.round(clamp(-(s.late||0)*.05,-11,11)),
    off=s.shank?tmStat('Impact offset','Hosel','',''):tmStat('Impact offset',mmX,'mm',mmX<1?'centre':(s.heel>0?'heel':'toe')),
    hgt=tmStat('Impact height',Math.abs(mmY),'mm',mmY==0?'centre':mmY>0?'up':'down');
  return`<div class="tmx"><div class="tmp"><p>Face and path</p>${tmFP(f,p,club,h)}<div class="trow">${tmStat('Face angle',tmN(f),'°',sd(f))}${tmStat('Face to path',tmN(fp),'°',sd(fp))}${tmStat('Club path',tmN(p),'°',Math.abs(p)<.05?'neutral':p*h>0?'in to out':'out to in')}</div></div>
<div class="tmp"><p>Impact</p>${tmImp(club,hx,mmY,h,s.shank)}<div class="trow">${off}${hgt}</div></div>${timing(s,1)}</div>`};
// the timing stat as a launch-monitor tile: number and word on one line, a slim scale under it with the last few swings faded
window.tmT=function(o){const at=v=>clamp(50+v/o.R_*47,3,97).toFixed(1);
  return`<div class="ttm"><div class="tth"><span>Timing</span><i class="tbar" style="--b:${clamp(o.far/o.R_*47,7,47).toFixed(1)}%">${o.old.map((v,i)=>`<u style="left:${at(v)}%;opacity:${(.22+.1*(i+5-o.old.length)).toFixed(2)}"></u>`).join('')}<b style="left:${at(o.d)}%"></b><q>Fast</q><q>Slow</q></i><em${o.ok?' class="ok"':''}>${o.word}</em></div></div>`};
function timing(s,v2){const d=offBeat(s),k=mem.diff*(s.putt?1:(CL[cc()].er||1)*(s.len>1?1+(s.len-1)*5:1)),lim=s.putt?.06/(.0007*k):3/(.062*k),w=s.putt?60:27;let far=20;while(far<400&&soft(far,w)<lim)far+=2;
  const R_=s.putt?200:120,at=v=>clamp(50+v/R_*47,3,97).toFixed(1),ok=onBeat(s),key=(s.prac?'x':'')+(s.putt?'tp':'tl'),old=mem[key]||[],word=ok?'Perfect':(Math.abs(d)<far?'Bit ':'Too ')+(d<0?'fast':'slow');
  const h=`<div class="g tm"><span>Timing</span><i class="t" style="--b:${clamp(far/R_*47,7,47).toFixed(1)}%">${old.map((v,i)=>`<u style="left:${at(v)}%;opacity:${(.25+.11*(i+5-old.length)).toFixed(2)}"></u>`).join('')}<b style="left:${at(d)}%"></b></i><em><q>Fast</q><q>Slow</q></em><span${ok?' class="ok"':''}>${word}<small>${d>0?'+':d<0?'−':''}${Math.abs(d)}</small></span></div>`;
  mem[key]=[...old,d].slice(-5);save();return v2?tmT({d,ok,word,far,R_,old}):h}
function tip(s){const t=Math.abs(s.err)/3,h=Math.abs(s.heel)/.09,m=Math.max(t,h),b=bendName(s),by=Math.round(Math.abs(s.bend)),shp=b!='straight'&&by>2&&m<.5;
  if(s.shank)return'Caught the hosel. Bring the club back to the spot you started from.';
  if(shp)return(s.flush?'Pure '+b:'Nice '+b)+', bent '+by+' yd. Swipe at a wider angle for more curve, narrower for less.';
  if(s.flush)return onBeat(s)?'Perfect. Do that again.':'Flushed it. A hair '+(offBeat(s)<0?'slower':'quicker')+' would be perfect.';
  if(s.len>1.04&&m>.5)return'You swung past full, which magnifies every miss. Pull back a little less.';
  if(m<.5)return'Solid strike. Distance is down to how far you pull back.';
  if(m==t)return s.late<0?(t>1?'Too':'A bit')+' fast from the top, so the face was still open. Ease into the downswing.':(t>1?'Too':'A bit')+' slow from the top, so the face closed early. Swing through a little faster.';
  return s.heel>0?'Off the heel. Return to the spot where you started.':'Off the toe. Return to the spot where you started.'}
function finish(){
  if(hole)return endShot();
  st='down';held=0;landed.push([shot.x,shot.z]);if(landed.length>40)landed.shift();
  const f=flags[target],d=Math.hypot(shot.x-f.x*YD,shot.z-f.y*YD)/YD;FEEL.card=mkCard(d,shot,shot.x/YD-f.x);streak=shot.flush?streak+1:0;
  $('big').innerHTML=Math.round(shot.total)+'<small> yd</small>';
  let l=shape(shot)+', '+side(shot.side)+'. '+(d<1?'Stone dead!':Math.round(d)+' yd from the flag');
  if(test){const got=bendName(shot),miss=call&&got!=call,p=Math.round(clamp(105-d*3.5,0,100)*(miss?.4:1));test.n++;test.sum+=p;(test.pts=test.pts||[]).push(p);l=shape(shot)+', '+Math.round(d)+' yd away: +'+p+(miss?' (wrong shape)':'')+'. Ball '+test.n+' of 10, '+test.sum+' points';
    if(test.n>=10){test.done=true;$('call').hidden=true;const nb=test.sum>(mem[bk()]||0);if(nb){mem[bk()]=test.sum;save()}addRound(test.sum);lastTen={s:test.sum,pts:(test.pts||[]).slice(),m:mem.call?1:0,signed:0};
      $('big').innerHTML=test.sum+'<small> / 1000</small>';l=nb?'New best score':'Your best is '+(mem[bk()]||0)}}
  $('side').textContent=l;$('tip').textContent=test&&test.done?'Challenge over. Press "New challenge" to go again, or tap the flag button for free practice.':tip(shot);
  const row=(n,v,t,c='')=>`<div class="g"><span>${n}</span><i${c}><b style="left:${clamp(50+v*12,3,97)}%"></b></i><span>${t}</span></div>`;
  const bn=bendName(shot);
  $('gs').innerHTML=tmGs(shot);
  showCard(FEEL.card,test&&test.done?'<div class="rt1">Flush rating <b>'+rating()+'</b></div><button id="sgn" type="button">Sign for the leaderboard</button>':'');$('panel').classList.remove('off');if(test&&test.done)$('mode').textContent='New challenge';
}
// ---------- buttons
new MutationObserver(()=>$('big').classList.toggle('sm',$('big').textContent.length>7)).observe($('big'),{childList:true,characterData:true,subtree:true});
const aim=i=>{target=i;look=Math.atan2(flags[i].x,flags[i].y);$('flag').textContent='Flag '+flags[i].y};
$('play').onclick=()=>{if(st=='fly'||swing)return;const g=$('go'),o=g.hidden;shut();$('set').hidden=true;g.hidden=!o;$('play').setAttribute('aria-expanded',o);const b=$('play').getBoundingClientRect();g.style.left=clamp(b.left,8,W-228)+'px';for(const k of g.children)k.setAttribute('aria-pressed',k.dataset.g==(!hole?test&&!test.done?'ten':'range':hole.co?day?'day':'nine':hole.pr?'short':'par3'))};
$('go').onclick=e=>{const b=e.target.closest('button');if(!b)return;shut();if(b.dataset.g=='lb')return openLB('w');if(b.dataset.g=='week'||b.dataset.g=='nine')return pickCourse(b.dataset.g=='week'?'w':'n');const G=b.dataset.g,on=test&&!test.done&&!hole;if(G=='range'&&on)$('mode').click();else if(hole||G=='range'||G=='ten'&&!on)leaveHole();if(G=='ten'&&!on){if(test)test=null;$('mode').click()}if(b.dataset.g=='nine'){$('go').hidden=true;enterCourse()}if(b.dataset.g=='short'){$('go').hidden=true;enterPractice()}};
$('here').onclick=()=>{audio();hole.co?playC():playSpot()};$('dice').onclick=()=>{if(hole.co){hole.tgt=autoTgt();return mapTextC()}let x,z,n=0;do{x=-33+Math.random()*66;z=-9+Math.random()*76}while((sdG(x,z)>13||sdG(x,z)<-6||Math.hypot(x-hole.x,z-hole.z)<6)&&n++<400);hole.x=x;hole.z=z;hole.pin=PP[Math.floor(Math.random()*PP.length)];mapText()};
$('flag').onclick=()=>{if(st=='fly'||swing)return;if(hole){if(hole.co){if(!$('sc9').hidden||hole.done)return;openHoleMap()}else if(hole.pr)openMap();return}if(test){test=null;$('mode').textContent='10-ball challenge';$('mode').setAttribute('aria-pressed',false)}
  ready();pick((target+1)%flags.length)};
$('mode').onclick=()=>{if(st=='fly'||swing)return;if(hole&&hole.co){const s=$('sc9');return s.hidden?openCard():hole.done?0:s.hidden=true}if(hole&&hole.pr){const f=hole.first;hole.x=hole.start.x;hole.z=hole.start.z;playSpot();if(f){[cl,ty]=f;setClub()}return}if(hole){$('mode').textContent='Restart';return startHole()}if(test&&!test.done){test=null;$('mode').textContent='10-ball challenge';$('mode').setAttribute('aria-pressed',false);ready();$('big').textContent=NAME[cl].replace(' wedge','');$('side').textContent='Free practice';return}
  test={n:0,sum:0};landed=[];aim(1);ready();$('mode').textContent='Stop challenge';$('mode').setAttribute('aria-pressed',true);$('big').textContent='Ball 1';$('side').textContent='Flag at 125 yd. Closer is worth more, up to 100'+(mem[bk()]?'. Best '+mem[bk()]:'')};
$('opt').onclick=()=>{shut();const o=$('set').hidden;$('set').hidden=!o;$('opt').setAttribute('aria-expanded',o)};
for(const k of['diff','hand','snd','lite','wset','cset']){const u=()=>{for(const b of $(k).children)b.setAttribute('aria-pressed',+b.dataset.v==mem[k=='wset'?'wind':k=='cset'?'call':k])};u();
  $(k).onclick=e=>{if(e.target.dataset.v&&st!='fly'){if(hole&&k=='wset'&&hole.strokes&&!hole.done)return;if(k=='cset'){if(test&&!test.done)return;mem.call=+e.target.dataset.v}else if(k=='wset'){if(test&&!test.done&&test.n)return;mem.wind=+e.target.dataset.v;blow()}else mem[k]=+e.target.dataset.v;save();u();if(k=='lite')setGfx();if(!swing)club={x:0,y:0}}}}
club.x=0;blow();if(mem.hand<0)$('tip').textContent=$('tip').textContent.replace('a draw,','a fade,').replace('left for a fade','left for a draw');

// ---------- art: everything detailed is painted once, then reused each frame
const rnd=i=>{const s=Math.sin(i*127.1+11.7)*43758.5453;return s-Math.floor(s)};
let sd=1;const rr=(a=1,b)=>{sd=(sd*16807)%2147483647;const v=sd/2147483647;return b===undefined?v*a:a+v*(b-a)};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const mix=(stops,t)=>{t=clamp(t,0,.9999)*(stops.length-1);const i=Math.floor(t),a=stops[i],b=stops[i+1],f=t-i;return`rgb(${a.map((v,k)=>Math.round(v+(b[k]-v)*f))})`};
const oval=(g,x,y,a,b,c,r=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,Math.max(.1,a),Math.max(.1,b),r,0,7);g.fill()};
const el=(x,y,a,b,c)=>oval(X,x,y,a,b,c);
const P=(x,y,z)=>{const d=z-cam.z;if(d<CB*.068)return null;const f=H*.95/d;return[W/2+(x-cam.x)*f,H*.36+(CH+CY-y)*f,f,d]};

// --- trees: three leafy, three spruce, low sun from the right
const TW=240,TH=300;
function leafy(n){const c=mk(TW,TH),g=c.getContext('2d');sd=77+n*991;const pal=[[[20,52,42],[38,88,56],[92,130,62],[226,190,98]],[[24,56,38],[52,98,52],[122,142,60],[240,200,104]],[[18,48,46],[34,80,62],[76,120,68],[214,186,104]]][n];
  g.strokeStyle='#3a2b22';g.lineCap='round';g.lineWidth=15;g.beginPath();g.moveTo(120,298);g.quadraticCurveTo(116,240,122,180);g.stroke();
  for(const[a,b,w]of[[70,150,7],[172,140,7],[110,110,8],[146,190,5]]){g.lineWidth=w;g.beginPath();g.moveTo(120,230);g.quadraticCurveTo(120,190,a,b);g.stroke()}
  g.strokeStyle='#a8734a';g.lineWidth=3;g.beginPath();g.moveTo(126,296);g.quadraticCurveTo(122,240,127,200);g.stroke();
  const cl=[];for(let i=0;i<30;i++){const a=rr(6.28),r=Math.sqrt(rr());cl.push([120+Math.cos(a)*r*(80+n*5),118+Math.sin(a)*r*(84-n*8),rr(20,38)])}
  cl.sort((a,b)=>a[1]*-.6+a[0]*.5-(b[1]*-.6+b[0]*.5));
  for(const[x,y,r]of cl){oval(g,x,y,r,r*.86,mix(pal,.1));
    for(let i=0;i<95;i++){const a=rr(6.28),q=Math.sqrt(rr())*r*1.08,dx=Math.cos(a)*q,dy=Math.sin(a)*q*.86;
      const lit=.34+.3*(dx*.62-dy*.78)/r+.2*((x-120)*.6-(y-118)*.7)/90+rr(-.1,.1);oval(g,x+dx,y+dy,rr(2,4.6),rr(1.4,3),mix(pal,lit),rr(3))}}
  return c}
function spruce(n){const c=mk(TW,TH),g=c.getContext('2d');sd=4021+n*577;const pal=[[14,40,40],[26,66,56],[58,98,66],[196,168,98]],wd=[62,52,72][n];
  g.fillStyle='#3a2b22';g.fillRect(115,250,10,48);g.lineCap='round';
  for(let y=14;y<276;y+=3.2){const t=(y-14)/262,w=wd*Math.pow(t,.82)*(.8+.2*Math.sin(y*.42+n))+3;
    for(let i=0;i<14;i++){const u=rr(-1,1),x=120+u*w,lit=.28+.34*u+rr(-.16,.16)+.12*Math.sin(y*.42+n);
      g.strokeStyle=mix(pal,lit);g.lineWidth=rr(1.6,3.4);g.beginPath();g.moveTo(x,y);g.lineTo(x+u*8+rr(-2,2),y+rr(5,12));g.stroke()}}
  return c}
const spr=[0,1,2].map(leafy).concat([0,1,2].map(spruce)).map(s=>[0,.1,.2,.3,.42].map((h,i)=>{const k=[1,1,.6,.5,.35][i],c=mk(TW*k,TH*k),g=c.getContext('2d');g.drawImage(s,0,0,c.width,c.height);g.globalCompositeOperation='source-atop';g.fillStyle=`rgba(228,170,118,${h})`;g.fillRect(0,0,c.width,c.height);return c}));
const trees=[];
for(let i=0;i<170;i++){const l=i%2?1:-1,x=l*(47+rnd(i)*rnd(i+400)*95),z=-24+i*1.9;if(l>0&&x<84&&z>150&&z<196)continue;trees.push({x,z,h:10+rnd(i+99)*8,s:Math.floor(rnd(i+200)*6)})}
for(let i=0;i<74;i++)if((q=>Math.abs(q)>66||q>-7&&q<8||Math.abs(q)>54&&i%2)(-163+i*4.5))trees.push({x:-165+i*4.5+rnd(i+700)*3,z:297+rnd(i+800)*16,h:9+rnd(i+900)*5,s:rnd(i+60)<.3?i%3:3+i%3});
// tall golden grass along the edges
const fes=mk(90,60);{const g=fes.getContext('2d');sd=99;g.lineCap='round';for(let i=0;i<120;i++){const x=rr(18,72),l=rr(18,50);g.strokeStyle=mix([[70,96,50],[150,140,70],[238,204,122]],rr());g.lineWidth=rr(1,2);g.beginPath();g.moveTo(x,59);g.quadraticCurveTo(x+rr(-4,4),59-l*.6,x+rr(-16,12),59-l);g.stroke()}}
const edge=(z,l)=>l*(37+2.6*Math.sin(z/21+l)+1.6*Math.sin(z/8.5+l*2));
for(let i=0;i<150;i++){const z=-30+i*2.1,l=i%2?1:-1;trees.push({x:edge(z,l)+l*(1.6+rnd(i+30)*4),z,h:1.3+rnd(i+31)*1.3,f:1})}
trees.push({x:64,z:172,house:1});trees.sort((a,b)=>b.z-a.z);

// --- clubhouse
const house=mk(300,150);{const g=house.getContext('2d');g.fillStyle='#e9d8bd';g.fillRect(40,78,220,62);g.fillStyle='#b99f86';g.fillRect(40,78,60,62);
  g.fillStyle='#00000018';for(let y=84;y<140;y+=6)g.fillRect(40,y,220,1);
  g.fillStyle='#4a3a3c';g.beginPath();g.moveTo(24,82);g.lineTo(72,30);g.lineTo(236,30);g.lineTo(278,82);g.fill();g.fillStyle='#6d5450';g.beginPath();g.moveTo(112,82);g.lineTo(150,40);g.lineTo(236,30);g.lineTo(278,82);g.fill();
  g.fillStyle='#7a5a4c';g.fillRect(202,12,16,34);g.fillStyle='#f3e6cf';g.beginPath();g.moveTo(112,84);g.lineTo(150,42);g.lineTo(188,84);g.fill();
  for(const x of[52,76,120,146,172,206,232]){g.fillStyle='#fff8ea';g.fillRect(x-2,96,20,30);g.fillStyle='#ffca6b';g.fillRect(x,98,16,26);g.fillStyle='#fff8ea';g.fillRect(x+7,98,2,26)}
  g.fillStyle='#fff8ea';for(let x=40;x<=256;x+=24)g.fillRect(x,126,3,16);g.fillRect(40,126,220,3)}

// --- the ground, painted from above, then laid down in perspective
const GS=6,GX=120,GZ=310,ground=[];{
  const w=240*GS,h=364*GS,c=mk(w,h),g=c.getContext('2d'),u=x=>(x+GX)*GS,v=z=>(GZ-z)*GS;sd=31;
  g.fillStyle='#4d7439';g.fillRect(0,0,w,h);
  for(let i=0;i<2600;i++)oval(g,rr(w),rr(h),rr(3,26),rr(3,15),rr()<.5?'#2f5a3014':'#a39a4a12',rr(3));
  g.strokeStyle='#c9b58c';g.lineWidth=2.6*GS;g.beginPath();for(let z=-54;z<=250;z+=5){const x=u(-43+1.8*Math.sin(z/30));z==-54?g.moveTo(x,v(z)):g.lineTo(x,v(z))}g.stroke();
  const fw=o=>{g.beginPath();for(let z=-56;z<=284;z+=3)g.lineTo(u(edge(z,-1)-o),v(z));for(let z=284;z>=-56;z-=3)g.lineTo(u(edge(z,1)+o),v(z));g.closePath()};
  fw(2.4);g.fillStyle='#5c893f';g.fill();fw(0);g.save();g.clip();g.fillStyle='#69a046';g.fillRect(0,0,w,h);
  for(let i=-40;i<60;i++){g.save();g.translate(w/2,h/2);g.rotate(.5);g.fillStyle=i&1?'#d8e07816':'#14402016';g.fillRect(i*8*GS,-h,8*GS,h*2);g.rotate(-1);g.fillStyle=i&1?'#e4e48422':'#12401e1c';g.fillRect(i*8*GS,-h,8*GS,h*2);g.restore()}
  for(let i=0;i<2200;i++)oval(g,rr(w),rr(h),rr(2,16),rr(2,10),rr()<.5?'#2d66300f':'#d8cf6a10',rr(3));
  for(let i=0;i<420;i++)oval(g,u(rr(-32,32)),v(rr(-6,210)),rr(1,2.6),rr(1,3.4),'#7a6a3a55',rr(3));g.restore();
  // tree shadows reach toward you, away from the sun
  for(const t of trees){if(t.house||t.f)continue;const L=t.h*1.25,a=Math.atan2(L,-L*.5);g.save();g.translate(u(t.x),v(t.z));g.rotate(a);const q=g.createLinearGradient(0,0,L*GS,0);q.addColorStop(0,'#12302a66');q.addColorStop(1,'#12302a1c');oval(g,L*.52*GS,0,L*.55*GS,t.h*(t.s<3?.26:.17)*GS,q);g.restore()}
  flags.forEach(f=>{const x=f.x*YD,z=f.y*YD;for(const[k,a]of[[1,'#12302a30'],[.88,'#12302a38']])oval(g,u(x-5),v(z+1),(RG+7)*k*GS,(RG+4.5)*k*GS,a,.25);oval(g,u(x),v(z),(RG+2.2)*GS,(RG+1.2)*GS,'#4f8238')});
  for(let i=0;i<300;i++){const z=rr(40,195);oval(g,u(rr(-33,33)),v(z),.95,.95,'#fffbeecc')}
  const im=g.getImageData(0,0,w,h),d=im.data;for(let i=0;i<d.length;i+=4){const n=(Math.random()-.5)*17;d[i]+=n;d[i+1]+=n;d[i+2]+=n*.6}g.putImageData(im,0,0);
  ground.push(c);for(let i=0;i<3;i++){const p=ground[i],m=mk(p.width/2,p.height/2);m.getContext('2d').drawImage(p,0,0,m.width,m.height);ground.push(m)}
}
const RT={m:ground,S:GS,X0:GX,Z1:GZ,Z0:-54};
function lay(step,T,only){const f0=H*.95,hy=H*.36;for(let y=Math.ceil(hy)+1;y<H;y+=step){const d=CH*f0/(y-hy+step/2),f=f0/d,dz=CH*f0/(y-hy)-CH*f0/(y-hy+step);if(d>420)continue;const z=cam.z+d;if(only&&(z>T.Z1-.2||z<T.Z0+.2))continue;
    const m=clamp(Math.floor(Math.log2(T.S/(f*D))+.3),0,3),c=T.m[m],s=T.S/2**m,sh=Math.max(.6,Math.min(dz,60)*s);
    const sy=clamp((T.Z1-z)*s-sh/2,0,c.height-sh),sw=W/f*s,sx=(cam.x+T.X0)*s-sw/2;
    const a=Math.max(0,sx),b=Math.min(c.width,sx+sw);if(b>a)X.drawImage(c,a,sy,b-a,sh,(a-sx)/sw*W,y,(b-a)/sw*W,step+.6)}}

// a target green from straight above, laid on its slope in strips
const TG=(()=>{const S=14,n=2*RG*S,c=mk(n,n),g=c.getContext('2d'),m=n/2;sd=77;const disc=(q,f)=>{g.beginPath();for(let a=0;a<6.3;a+=.05){const k=q*(1-.035+.025*Math.sin(2*a+1)+.018*Math.sin(3*a+.5));g.lineTo(m+Math.cos(a)*k*S,m+Math.sin(a)*k*S)}g.closePath();if(f){g.fillStyle=f;g.fill()}};
  g.beginPath();g.arc(m,m,m-1,0,7);g.fillStyle='#5f9440';g.fill();g.save();g.clip();for(let i=0;i<900;i++)oval(g,rr(n),rr(n),rr(1,5),rr(1,3),rr()<.5?'#2f5a3022':'#c9cf7a1c',rr(3));g.restore();disc(RG-1.1,'#7fba54');disc(RG-1.9,'#a3d36c');g.save();disc(RG-1.9);g.clip();for(let i=-8;i<8;i++){g.fillStyle=i&1?'#f8f9b038':'#3a7a3426';g.fillRect(m+i*1.5*S,0,1.5*S,n)}
  let q=g.createLinearGradient(0,0,0,n);q.addColorStop(0,'#fff0a84a');q.addColorStop(.5,'#fff0a810');q.addColorStop(1,'#1f5a2c30');g.fillStyle=q;g.fillRect(0,0,n,n);for(let i=0;i<5000;i++){g.fillStyle=rr()<.5?'#ffffff12':'#1f58261a';g.fillRect(rr(n),rr(n),1.4,1.4)}g.restore();oval(g,m,m,2.4,2.4,'#17352a');
  const L=[c];for(let i=0;i<2;i++){const a=L[i],b=mk(a.width/2,a.height/2);b.getContext('2d').drawImage(a,0,0,b.width,b.height);L.push(b)}return L})();
function tilted(i,now){const f=flags[i],fx=f.x*YD,fz=f.y*YD,E=[],N=40;if(fz+12-cam.z<CB*.15)return;
  for(let k=0;k<N;k++){const a=k/N*6.2832,u=Math.sin(a)*RG,y=(u+RG)*TS,w=RG+y/.5;E.push([P(fx+Math.cos(a)*RG,y,fz+u*TC),P(fx+Math.cos(a)*w,0,fz+Math.sin(a)*w*TC),a])}
  if(E.some(e=>!e[0]||!e[1]))return;
  // banks: back first, lit from the right
  const bank=k=>{const A=E[k],B=E[(k+1)%N],l=.5+.5*Math.cos(A[2]-.5);X.beginPath();X.moveTo(A[0][0],A[0][1]);X.lineTo(B[0][0],B[0][1]);X.lineTo(B[1][0],B[1][1]);X.lineTo(A[1][0],A[1][1]);X.closePath();X.fillStyle=X.strokeStyle=mix([[46,82,42],[74,118,56],[122,158,74]],l);X.lineWidth=.8;X.fill();X.stroke()};
  for(let j=0;j<N/2;j++){bank((N/4+j)%N);bank((N/4-1-j+N)%N)}
  const top=P(fx,2*RG*TS,fz+RG*TC),bot=P(fx,0,fz-RG*TC),n=clamp(Math.ceil((bot[1]-top[1])*D/2),8,90),px=2*RG*top[2]*D,c=TG[px<70?2:px<150?1:0],cs=c.width;
  let yp=null;for(let j=0;j<=n;j++){const u=RG-2*RG*j/n,q=P(fx,(u+RG)*TS,fz+u*TC);if(yp!==null){const um=u+RG/n,w=RG*q[2];X.drawImage(c,0,clamp((RG-um)/(2*RG)*cs-cs/n/2,0,cs-cs/n),cs,cs/n,q[0]-w,yp,w*2,q[1]-yp+.7)}yp=q[1]}
  if(nite())greenN(E,f);
  if(i==target){X.strokeStyle='#ff5a36';X.lineWidth=2.2;X.globalAlpha=.6+.3*Math.sin(now/350);X.beginPath();E.forEach((e,k)=>k?X.lineTo(e[0][0],e[0][1]):X.moveTo(e[0][0],e[0][1]));X.closePath();X.stroke();X.globalAlpha=1}}
// is a ball resting behind one of the mounds?
const tucked=(x,y,z)=>flags.some(f=>{const c=f.y*YD;if(z<c)return 0;for(let k=-1;k<=1;k+=.25){const q=c+k*RG*TC,t=(q-cam.z)/(z-cam.z);if(t>0&&t<.99&&rh(cam.x+(x-cam.x)*t,q)>CH+(y-CH)*t+.1)return 1}return 0});

// --- things that depend on the window size: sky, clouds, the tee
let key='',sky,skyC,clouds,mat,SW,matH,teeW,teeY;
function paint(){key=W+'x'+H+'x'+D;const hy=Math.ceil(H*.36),q=Math.min(D,1.5);SW=W+260;
  sky=mk(SW*q,(hy+4)*q);let g=sky.getContext('2d');g.scale(q,q);
  let l=g.createLinearGradient(0,0,0,hy);for(const[a,c]of[[0,'#5aa7b8'],[.35,'#a5cfc0'],[.62,'#f6deaa'],[.85,'#ffbf85'],[1,'#ff9f74']])l.addColorStop(a,c);g.fillStyle=l;g.fillRect(0,0,SW,hy+4);
  const sx=130+W*.74,sy=hy-H*.085;l=g.createRadialGradient(sx,sy,2,sx,sy,H*.36);l.addColorStop(0,'#fff6d8ee');l.addColorStop(.12,'#fff0c0a0');l.addColorStop(.4,'#ffdc9440');l.addColorStop(1,'#ffdc9400');g.fillStyle=l;g.fillRect(0,0,SW,hy);oval(g,sx,sy,H*.032,H*.032,'#fffbe9');
  const ridge=(y,a,c,c2,o,fr,saw)=>{const m=g.createLinearGradient(0,hy-y-a*1.5,0,hy);m.addColorStop(0,c);m.addColorStop(1,c2);g.fillStyle=m;g.beginPath();g.moveTo(0,hy+4);for(let i=0;i<=SW+3;i+=3){const t=i*fr+o;g.lineTo(i,hy-y-a*(Math.sin(t)+.5*Math.sin(t*2.3+1)+.2*Math.sin(t*6.1))-(saw?(i/3&1?saw*(.4+rnd(i)):0):rnd(i)*.8))}g.lineTo(SW,hy+4);g.fill()};
  ridge(H*.052,H*.013,'#d99a86','#f2b48c',.6,.0052);ridge(H*.036,H*.011,'#b98180','#dba288',2.4,.0075);ridge(H*.023,H*.007,'#8a7478','#b79384',4.4,.011);
  // the bay, catching the sun
  l=g.createLinearGradient(0,0,SW,0);l.addColorStop(0,'#86a3a0');l.addColorStop(sx/SW,'#ffe0a6');l.addColorStop(1,'#a3aa9c');g.fillStyle=l;g.fillRect(0,hy-H*.014,SW,H*.02);
  sd=5;for(let i=0;i<90;i++){const s=(rr()+rr()+rr()-1.5)*W*.25;g.fillStyle='#fffbe4b0';g.fillRect(sx+s,hy-rr(H*.013),rr(3,14),1)}
  skyC=mk(sky.width,sky.height);{const c=skyC.getContext('2d');c.drawImage(sky,0,0);c.scale(q,q);l=c.createLinearGradient(0,hy-H*.0145,0,hy);l.addColorStop(0,'#d8ab90');l.addColorStop(.45,'#ecba8c');l.addColorStop(1,'#f5c185');c.fillStyle=l;c.fillRect(0,hy-H*.0145,SW,H*.03);l=c.createRadialGradient(sx,hy,2,sx,hy,W*.42);l.addColorStop(0,'#ffe9b8b0');l.addColorStop(1,'#ffe9b800');c.fillStyle=l;c.fillRect(0,hy-H*.0145,SW,H*.0145);sd=5;for(let i=0;i<46;i++){const s=(rr()+rr()+rr()-1.5)*W*.2;c.fillStyle='#fffbe480';c.fillRect(sx+s,hy-rr(H*.012),rr(3,12),1)}}
  ridge(H*.002,H*.0035,'#4c6a5e','#5f7a5c',1.2,.016,H*.007);
  clouds=mk(SW*q*.6,hy*q*.6);g=clouds.getContext('2d');g.scale(q*.6,q*.6);sd=812;
  const puff=(x,y,r,s,c,a)=>{g.save();g.translate(x,y);g.scale(1,s);const m=g.createRadialGradient(0,0,0,0,0,r);m.addColorStop(0,`rgba(${c},${a})`);m.addColorStop(.5,`rgba(${c},${a*.6})`);m.addColorStop(1,`rgba(${c},0)`);g.fillStyle=m;g.fillRect(-r,-r,2*r,2*r);g.restore()};
  for(let i=0,n=Math.max(5,SW/150);i<n;i++){const cx=70+(SW-140)*((i+.5)/n),cy=hy*rr(.2,.7),w=rr(50,120),k=.35+.5*(1-cy/hy);for(let j=0;j<22;j++){const o=rr(-1,1),r=rr(14,32)*k*(1.25-Math.abs(o))*1.2;puff(clamp(cx+o*w,r,SW-r),cy+rr(-5,5)*k+4,r,.42,'214,142,128',.2)}for(let j=0;j<24;j++){const o=rr(-1,1),r=rr(10,28)*k*(1.2-Math.abs(o))*1.2;puff(clamp(cx+o*w*.95,r,SW-r),cy-rr(0,9)*k,r,.5,'255,243,218',.32)}}
  // the hitting tee: close turf that melts into the range, between the timbers that mark your stall. Local x,y around the ball; lines meet at the horizon.
  teeW=W/2+90;teeY=-112;const crest=x=>-44+Math.min(46,15*(x/300)**2)+1.6*Math.sin(x*.023+1)+.8*Math.sin(x*.071);matH=H*.34+12;const th=matH-teeY,ms=Math.min(3,D*1.2,Math.sqrt(3.2e6/(2*teeW*th))),vy=H*.3,near=y=>(y+vy)/vy;mat=mk(2*teeW*ms,th*ms);g=mat.getContext('2d');g.scale(ms,ms);g.translate(teeW,-teeY);sd=66;
  const face=(a,b)=>{g.beginPath();g.moveTo(-teeW,a(-teeW));for(let x=-teeW;x<=teeW;x+=4)g.lineTo(x,a(x));for(let x=teeW;x>=-teeW;x-=4)g.lineTo(x,b(x));g.closePath()};
  // the bank, seen over the edge: shaded at the top where it falls away, melting into the fairway at its foot
  for(let x=-teeW;x<teeW;x+=3){const c=crest(x);l=g.createLinearGradient(0,c-40,0,c+3);l.addColorStop(0,'#4f7d3400');l.addColorStop(.28,'#4c7a33b0');l.addColorStop(.62,'#3f6c2cf0');l.addColorStop(1,'#2c5524');g.fillStyle=l;g.fillRect(x,c-40,3.3,44)}
  for(let i=0;i<2600*Math.min(2.6,W/390);i++){const x=rr(-teeW,teeW),o=Math.pow(rr(),.8)*34,c=crest(x)-o,n=1-o/60,f=clamp((36-o)/14,0,1);g.globalAlpha=f;g.strokeStyle=['#7fa64a66','#27491f70','#a9bd5c50','#396628'][i&3]+(i%4==3?'66':'');g.lineWidth=.9*n;g.beginPath();g.moveTo(x,c+1);g.lineTo(x+rr(-1.6,1),c-rr(2,5.4)*n);g.stroke()}g.globalAlpha=1;
  g.save();face(crest,()=>matH);g.clip();
  l=g.createLinearGradient(0,-50,0,matH);l.addColorStop(0,'#92b551');l.addColorStop(.10,'#82a949');l.addColorStop(.35,'#7a9f42');l.addColorStop(1,'#5d8533');g.fillStyle=l;g.fillRect(-teeW,teeY,teeW*2,th);
  const at=()=>{const y=-46+Math.pow(rr(),.85)*(matH+46);return[rr(-teeW,teeW),y,near(y)]},K=Math.min(2.6,W/390);
  for(let i=0;i<260*K;i++){const[x,y,n]=at();oval(g,x,y,rr(10,46)*n,rr(3,10)*n,['#3f6f2a16','#c9c45a14','#2f5f2612'][i%3],0)}
  for(let i=0;i<15000*K;i++){const[x,y,n]=at();g.fillStyle=['#b9c96a30','#3c6a2640','#e2e28a22','#4f7f2e3c'][i&3];g.fillRect(x,y,rr(.7,1.8)*n,rr(.5,1.1)*n)}
  g.lineCap='round';for(let i=0;i<5200*K;i++){const[x,y,n]=at();g.strokeStyle=['#a9c05e48','#44742b55','#cfd67c34','#5c8c3650'][i&3];g.lineWidth=.8*n;g.beginPath();g.moveTo(x,y);g.lineTo(x+rr(-1,1)*n,y-rr(1.4,3.4)*n);g.stroke()}
  // a few old divots ahead of the ball
  for(let i=0;i<7;i++){const x=rr(-62,62),y=rr(-32,-14),n=near(y);oval(g,x,y,rr(2.5,4.5)*n,rr(1,1.7)*n,'#7a6a3a66',rr(-.2,.2));oval(g,x,y-.7,rr(2,3)*n,.5*n,'#4e5a2a55')}
  // the sun is low on the right, so each shadow leans left and toward you: dark where wood meets grass, thin and frayed at its edge
  const logShade=(g,m,t,y1,y0)=>{for(let j=0;j<13;j++){const e=.22+j*.17,y2=y1+t(y1)*(.10+.36*e);g.fillStyle=`rgba(17,38,26,${(.062-.0021*j).toFixed(4)})`;g.beginPath();g.moveTo(m(y1)+t(y1)*.2,y1-t(y1)*.1);g.quadraticCurveTo(m(y1)-t(y1)*(.35+.75*e),y1-t(y1)*.06,m(y2)-t(y2)*e,y2+t(y1)*.35);for(let y=y2+30;y<y0+30;y+=26)g.lineTo(m(y)-t(y)*(e+.06*Math.sin(y*.09+j)+.05*Math.sin(y*.21+j*2)),y);g.lineTo(m(y0),y0+30);g.fill()}
    for(let j=0;j<4;j++){const e=.50+j*.10;g.fillStyle='rgba(14,30,20,.12)';g.beginPath();g.moveTo(m(y1),y1-t(y1)*.04);g.lineTo(m(y1)-t(y1)*e,y1+t(y1)*.12);g.lineTo(m(y0)-t(y0)*e,y0+20);g.lineTo(m(y0),y0+20);g.fill()}
    // blades standing up through the shadow
    for(let i=0;i<420;i++){const y=y1+Math.pow(rr(),.9)*(y0-y1),n=near(y),x=m(y)-t(y)*rr(.35,2.7);g.strokeStyle=['#9db95766','#40702a66','#c2cf7450','#5c8c3655'][i&3];g.lineWidth=.8*n;g.beginPath();g.moveTo(x,y);g.lineTo(x+rr(-1,1)*n,y-rr(1.6,3.8)*n);g.stroke()}};
  // bay dividers: low tiered wooden boards lying on the grass either side, a long base plank, a shorter plank on top
  // and an arched cap board with a small badge. Each sits flush, with a soft contact shadow to the left (sun on the right)
  for(let q=-4;q<5;q++){if(!(q&1))continue;const sg=q<0?-1:1,L=(matH+30-H*.147),k=.60*q,y1=-L*.30,y0=L*.32,m=y=>k*(y+vy),t=y=>.115*(y+vy)/1.65;if(Math.abs(m(y1))>teeW+20)continue;
    const P=(o,h,y)=>[m(y)+sg*o*t(y),y-h*t(y)],A=(ox,y)=>[m(y)+ox*t(y),y],poly=(c,p)=>{g.fillStyle=c;g.beginPath();for(const v of p)g.lineTo(...v);g.closePath();g.fill()},N=14,ys=(a,b)=>Array.from({length:N+1},(_,i)=>a+(b-a)*i/N);
    for(let j=0;j<5;j++){const e=.05+j*.09;poly(`rgba(17,38,26,${(.15-.022*j).toFixed(3)})`,[A(-.58,y1),A(-.58-e-.16,y1+t(y1)*.1),A(-.58-e-.16,y0+t(y0)*.12),A(-.58,y0+t(y0)*.08),A(.58,y0+t(y0)*.05),A(.58,y0)])}
    const box=(w,h0,hf,ya,yb,cT,cS,cE)=>{const Y=ys(ya,yb);poly(cS,[...Y.map(y=>P(-w/2,h0,y)),...Y.slice().reverse().map(y=>P(-w/2,hf(y),y))]);
      poly(cT,[...Y.map(y=>P(-w/2,hf(y),y)),...Y.slice().reverse().map(y=>P(w/2,hf(y),y))]);poly(cE,[P(-w/2,h0,yb),P(w/2,h0,yb),P(w/2,hf(yb),yb),P(-w/2,hf(yb),yb)]);
      g.strokeStyle='#f3cf9a55';g.lineWidth=Math.max(.6,t(yb)*.04);g.beginPath();for(const y of Y)g.lineTo(...P(-w/2,hf(y),y));g.stroke();
      g.strokeStyle='#3b1f0f40';g.beginPath();for(const y of Y)g.lineTo(...P(-w/2,h0,y));g.stroke();
      for(let i=0;i<10;i++){const o=rr(-.45,.45)*w,a=rr(ya,yb),b=Math.min(yb,a+rr(.15,.4)*(yb-ya));g.strokeStyle=i&1?'#5a321a38':'#f0c48a30';g.lineWidth=.6*near(a);g.beginPath();g.moveTo(...P(o,hf(a),a));g.lineTo(...P(o,hf(b),b));g.stroke()}};
    const D=y0-y1,u=y=>(y-y1)/D;
    box(1.15,0,()=>.22,y1,y0,'#b47843','#7a4a29','#94603a');
    box(.84,.22,()=>.40,y1+D*.05,y0-D*.05,'#c18550','#86542f','#a36a3d');
    const ta=y1+D*.13,tb=y0-D*.13,hT=y=>.40+.07+.26*Math.sin(Math.PI*(y-ta)/(tb-ta));box(.50,.40,hT,ta,tb,'#cd9259','#905c34','#b07443');
    {const ym=(ta+tb)/2,d=t(ym)*.32,h=hT(ym);poly('#1d3160',[P(-.17,h,ym-d),P(.17,h,ym-d),P(.17,h,ym+d),P(-.17,h,ym+d)]);poly('#e6e0cf',[P(-.06,h,ym-d*.35),P(.06,h,ym-d*.35),P(.06,h,ym+d*.35),P(-.06,h,ym+d*.35)])}
    for(let i=0;i<170;i++){const y=rr(y1,y0),n=near(y),[x,b]=P(rr(-.70,-.52),0,y);g.strokeStyle=['#9db95777','#40702a77','#c2cf7460','#5c8c3666'][i&3];g.lineWidth=.8*n;g.beginPath();g.moveTo(x,b+rr(0,1.2)*n);g.lineTo(x+rr(-1,1)*n,b-rr(1.5,3.6)*n);g.stroke()}
}
  l=g.createRadialGradient(teeW*.7,0,10,teeW*.7,0,teeW*1.5);l.addColorStop(0,'#ffdf8a30');l.addColorStop(1,'#ffdf8a00');g.fillStyle=l;g.fillRect(-teeW,teeY,teeW*2,th);
  g.restore();
  for(const[o,c,w]of[[1.6,'#21451c50',3],[.2,'#d8e08a70',1.3]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let x=-teeW;x<=teeW;x+=4)g.lineTo(x,crest(x)+(o>1?-o:o));g.stroke()}
  for(let i=0;i<900*K;i++){const x=rr(-teeW,teeW),y=crest(x)+rr(0,2.5);g.strokeStyle=['#b9cd6488','#7fa348aa','#dfe89a66','#5c8a38aa'][i&3];g.lineWidth=.75;g.beginPath();g.moveTo(x,y);g.lineTo(x+rr(-1.2,1.2),y-rr(2,4.6));g.stroke()}}

// ================= the par 3 =================
// World: metres, tee at 0,0, green up +z. Each shot is played in its own frame: ball at 0,0, hole straight ahead.
const blob=(x,z,a,b,p)=>({x,z,a,b,p}),edgeR=(t,p)=>1+.09*Math.sin(2*t+p)+.05*Math.sin(3*t+2*p);
const inB=(o,x,z,m=0)=>{const u=(x-o.x)/(o.a+m),v=(z-o.z)/(o.b+m);return Math.hypot(u,v)<edgeR(Math.atan2(v,u),o.p)};
const GREEN=blob(3,126,13,10.5,.6),WATER=[blob(25,98,24,13,2.1)],SAND=[blob(-16.5,125,3.8,5.4,1),blob(-8,109.5,5,3,2.6),blob(9,142,6.2,3,.4)],FAIR=[blob(-4,34,4.6,30,.3),blob(-9,84,12,30,.9),blob(2,124,20,19,2)];
const PINS=[{n:'Front pin',x:9,z:120.5},{n:'Middle pin',x:2.5,z:127},{n:'Back pin',x:-4,z:131}];
const surf3=(x,z)=>WATER.some(o=>inB(o,x,z))?'water':inB(GREEN,x,z)?'green':SAND.some(o=>inB(o,x,z))?'sand':inB(GREEN,x,z,1.7)?'fringe':Math.abs(x)<5&&z>-5&&z<7?'tee':FAIR.some(o=>inB(o,x,z))?'fairway':'rough';
// green height and slope: falls toward the water, with a swale through it
const ht3=(x,z)=>.012*(z-126)-.007*(x-3)+.045*Math.sin(x/4.6)*Math.cos(z/5.5);
const slope3=(x,z)=>[-.007+.045/4.6*Math.cos(x/4.6)*Math.cos(z/5.5),.012-.045/5.5*Math.sin(x/4.6)*Math.sin(z/5.5)];
const surf=(x,z)=>hole&&hole.co?surfC(x,z):hole&&hole.pr?surfP(x,z):surf3(x,z),ht=(x,z)=>hole&&hole.co?HK(x,z):hole&&hole.pr?H3(x,z):ht3(x,z),slope=(x,z)=>hole&&hole.co?slopeC(x,z):hole&&hole.pr?grad(x,z):slope3(x,z);
const htrees=[];{const far=(x,z)=>surf(x,z)=='rough'&&!WATER.some(o=>inB(o,x,z,5))&&!SAND.some(o=>inB(o,x,z,5))&&!inB(GREEN,x,z,12)&&!FAIR.some(o=>inB(o,x,z,4));
  for(let i=0;i<420;i++){const x=-110+rnd(i+1e3)*220,z=-75+rnd(i+2e3)*300;if(Math.abs(x)<(z<20?20:30)&&z<156&&z>-34||!far(x,z)||(x>0&&x<52&&z>78&&z<118))continue;htrees.push({x,z,h:10+rnd(i+3e3)*8,s:Math.floor(rnd(i+4e3)*6)})}
  htrees.push({x:-25,z:62,h:17,s:4},{x:-28,z:101,h:15,s:0},{x:-11,z:151,h:14,s:3},{x:21,z:150,h:15,s:1});
  for(let i=0;i<90;i++){const o=WATER[0],t=i*.0698,r=edgeR(t,o.p),x=o.x+Math.cos(t)*(o.a+1.2)*r,z=o.z+Math.sin(t)*(o.b+1.2)*r;if(rnd(i+5e3)<.55&&!inB(GREEN,x,z,6))htrees.push({x,z,h:.9+rnd(i+6e3)*1.1,f:1})}
  for(let i=0;i<120;i++){const x=-60+rnd(i+7e3)*120,z=10+rnd(i+8e3)*150;if(far(x,z)&&Math.abs(x)>15)htrees.push({x,z,h:.8+rnd(i)*1,f:1})}}
const toV=(x,z)=>{const a=x-fr.x,b=z-fr.z;return[a*fr.c-b*fr.s,a*fr.s+b*fr.c]},toW=(x,z)=>[fr.x+x*fr.c+z*fr.s,fr.z-x*fr.s+z*fr.c];
const idl=()=>hole&&cl=='putter'?360:IDEAL,FT=.3048;
const noise=mk(256,256);{const g=noise.getContext('2d'),im=g.createImageData(256,256),d=im.data;for(let i=0;i<d.length;i+=4){const n=Math.random();d[i]=d[i+1]=d[i+2]=n>.5?255:0;d[i+3]=Math.abs(n-.5)*46}g.putImageData(im,0,0)}
const grain=(n,len,w,cols,seed)=>{const c=mk(256,256),g=c.getContext('2d');sd=seed;g.lineCap='round';for(let i=0;i<n;i++){const x=rr(256),y=rr(256),l=rr(len*.5,len),b=rr(-len*.22,len*.22);g.strokeStyle=cols[Math.floor(rr(cols.length))];g.lineWidth=rr(w*.6,w);for(const ox of[0,-256])for(const oy of[0,256]){if(ox&&x<250||oy&&y>l+4)continue;g.beginPath();g.moveTo(x+ox,y+oy);g.lineTo(x+b+ox,y-l+oy);g.stroke()}}return c};
const GR={green:grain(5200,4,1,['#ffffff14','#e8f4a01c','#2b6a2a1c','#1f58261a'],41),mid:grain(3600,7,1.3,['#f4f6b41e','#ffffff10','#1d522626','#2b642a1c'],42),rough:grain(2600,15,1.9,['#d8dc8626','#8fc05a30','#17422634','#23562a30','#b8cf6a22'],43)};
function bake(x0,x1,z0,z1,S){ // paint the hole from above, turned to face the current shot
  const c=mk((x1-x0)*S,(z1-z0)*S),g=c.getContext('2d'),C=fr.c,Q=fr.s;g.fillStyle='#58843f';g.fillRect(0,0,c.width,c.height);
  g.setTransform(S*C,-S*Q,-S*Q,-S*C,S*(-fr.x*C+fr.z*Q-x0),S*(z1+fr.x*Q+fr.z*C));
  const path=(o,m=0)=>{g.beginPath();for(let t=0;t<6.28;t+=.05){const r=edgeR(t,o.p);g.lineTo(o.x+Math.cos(t)*(o.a+m)*r,o.z+Math.sin(t)*(o.b+m)*r)}g.closePath()},fill=(o,m,col)=>{path(o,m);g.fillStyle=col;g.fill()};
  const [vx,vz]=toW((x0+x1)/2,(z0+z1)/2),rad=Math.hypot(x1-x0,z1-z0)/2+4,near=(x,z)=>Math.hypot(x-vx,z-vz)<rad;
  sd=313;for(let i=0;i<2400;i++){const x=rr(-110,110),z=rr(-70,220),a=rr(.6,4.5),b=rr(.5,3),k=rr()<.5,q=rr(3);if(near(x,z))oval(g,x,z,a,b,k?'#2f5a3016':'#b3a64e14',q)}
  const gr=k=>{if(S<14)return;g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle=g.createPattern(GR[k],'repeat');g.fill();g.restore()};
  g.beginPath();g.rect(-120,-90,240,330);gr('rough');for(const o of FAIR)fill(o,2.2,'#5a873e');for(const o of FAIR)fill(o,0,'#69a046');for(const o of FAIR){path(o);gr('mid')}
  const stripes=(w,a,c1,c2)=>{g.save();g.translate(0,100);g.rotate(a);for(let i=-30;i<30;i++){g.fillStyle=i&1?c1:c2;g.fillRect(i*w,-160,w,320)}g.restore()};
  g.save();g.beginPath();for(const o of FAIR){for(let t=0;t<6.28;t+=.05){const r=edgeR(t,o.p),X1=o.x+Math.cos(t)*o.a*r,Z1=o.z+Math.sin(t)*o.b*r;t?g.lineTo(X1,Z1):g.moveTo(X1,Z1)}g.closePath()}g.clip();stripes(5,.5,'#dfe67a12','#12401e12');stripes(5,-.6,'#dfe67a10','#12401e0e');g.restore();
  g.fillStyle='#5a873e';g.fillRect(-6.2,-6.2,12.4,14.4);g.fillStyle='#78b150';g.fillRect(-5,-5,10,12);for(let i=0;i<5;i++){g.fillStyle=i&1?'#e9ef8c20':'#12401e18';g.fillRect(-5+i*2,-5,2,12)}
  for(const x of[-3,3])oval(g,x,.6,.16,.16,'#e8401f');
  for(const o of WATER){fill(o,1.5,'#48703a');fill(o,.7,'#a08e62');fill(o,.25,'#5b6a4c');path(o);const q=g.createLinearGradient(o.x-o.a,o.z-o.b,o.x+o.a*.6,o.z+o.b);q.addColorStop(0,'#1f5563');q.addColorStop(.55,'#3b8087');q.addColorStop(1,'#d9b98a');g.fillStyle=q;g.fill();g.save();g.clip();g.lineWidth=.09;for(let i=0;i<150;i++){const x=o.x+rr(-o.a,o.a),z=o.z+rr(-o.b,o.b),l=rr(.5,2.4);g.strokeStyle=i%3?'#ffffff2c':'#10384540';g.beginPath();g.moveTo(x-l,z);g.quadraticCurveTo(x,z+.22,x+l,z);g.stroke()}g.restore()}
  fill(GREEN,3,'#5f9640');fill(GREEN,1.75,'#679f45');fill(GREEN,1.6,'#6ca548');path(GREEN,1.7);gr('mid');fill(GREEN,.1,'#588c3c');fill(GREEN,0,'#95c763');path(GREEN);gr('green');g.save();g.clip();for(const[a,o]of[[.35,1],[.35+1.571,.55]]){g.save();g.translate(0,100);g.rotate(a);for(let i=-26;i<26;i++){const q=g.createLinearGradient(i*3.2,0,i*3.2+3.2,0),A=Math.round(22*o).toString(16).padStart(2,'0');q.addColorStop(0,'#f6f8a800');q.addColorStop(.25,'#f6f8a8'+A);q.addColorStop(.5,'#f6f8a800');q.addColorStop(.75,'#2f6d30'+A);q.addColorStop(1,'#2f6d3000');g.fillStyle=q;g.fillRect(i*3.2,-160,3.2,320)}g.restore()}
  for(let x=-12;x<18;x+=1)for(let z=114;z<138;z+=1){const s=slope(x,z),l=-(s[0]*fr.c-s[1]*fr.s)*7+(s[0]*fr.s+s[1]*fr.c)*-5;oval(g,x,z,1.1,1.1,l>0?`rgba(255,246,170,${Math.min(.16,l)})`:`rgba(16,64,36,${Math.min(.16,-l)})`)}g.restore();
  for(const o of SAND){fill(o,.75,'#3f6d31');fill(o,.35,'#79a84c');fill(o,0,'#b58f5c');path(o);g.save();g.clip();g.save();g.translate(-.3*fr.s-.15*fr.c,-.5*fr.c+.15*fr.s);fill(o,-.15,'#f0dcae');g.restore();g.lineWidth=.05;g.strokeStyle='#c9ab7577';for(let i=-9;i<9;i+=.42){g.beginPath();g.moveTo(o.x-9,o.z+i);g.quadraticCurveTo(o.x,o.z+i+1.2,o.x+9,o.z+i);g.stroke()}g.restore()}
  for(const t of HT){if(t.f||!near(t.wx,t.wz)&&t.h<20&&Math.hypot(t.wx-vx,t.wz-vz)>rad+22)continue;const L=t.h*1.2,dx=-.45*C-Q,dz=.45*Q-C;g.save();g.translate(t.wx,t.wz);g.rotate(Math.atan2(dz,dx));const q=g.createLinearGradient(0,0,L,0);q.addColorStop(0,'#12302a66');q.addColorStop(1,'#12302a14');oval(g,L*.52,0,L*.55,t.h*(t.s<3?.26:.17),q);g.restore()}
  g.setTransform(1,0,0,1,0,0);g.fillStyle=g.createPattern(noise,'repeat');g.fillRect(0,0,c.width,c.height);
  const m=[c];for(let i=0;i<3;i++){const p=m[i],n=mk(p.width/2,p.height/2);n.getContext('2d').drawImage(p,0,0,n.width,n.height);m.push(n)}return{m,S,X0:-x0,Z1:z1,Z0:z0}}
const TB={};for(const k in CL){TB[k]=[];for(let i=1;i<=23;i++)TB[k].push([i/20,fly(impact(i/20,0,IDEAL,0,1,1,CL[k])).carry])}
const setTraj=(t,all)=>{mem.traj=t;for(const k in CHIP){if(!all&&k!=cl)continue;const K=k+'_c';CL[K]=chipClub(k,t);TB[K]=[];RTB[K]=[];for(let i=1;i<=23;i++){const f=fly(impact(i/20,0,IDEAL,0,1,1,CL[K]));TB[K].push([i/20,f.carry]);RTB[K].push([i/20,f.total])}}};
const interp=(t,v,a,b)=>{if(v<=t[0][a])return t[0][b]*v/t[0][a];for(let i=1;i<t.length;i++)if(t[i][a]>=v){const p=t[i-1],q=t[i];return p[b]+(q[b]-p[b])*(v-p[a])/(q[a]-p[a])}return t.at(-1)[b]};
const reach=l=>!hole?interp(RTB[cc()],l,0,1):cl=='putter'?l*hole.full/FT:interp(TB[cc()],l,0,1),pull=y=>!hole?interp(RTB[cc()],y,1,0):cl=='putter'?y*FT/hole.full:interp(TB[cc()],y,1,0);
const GRIP={rough:.6,first:.82,sand:.8,fringe:.95,fescue:.45};
const NAME={dr:'Driver',w5:'5-wood',hy:'Hybrid',i3:'3-iron',i5:'5-iron',iron:'7-iron',i9:'9-iron',w50:'50° wedge',w54:'54° wedge',wedge:'58° wedge',putter:'Putter'},STAMP={i3:'3',i5:'5',iron:'7',i9:'9',w50:'50',w54:'54',wedge:'58'},FULL={};for(const k in CL)FULL[k]=Math.round(interp(TB[k],1,0,1));let rcl='iron';
const pinV=()=>toV(hole.pin.x,hole.pin.z),toGo=()=>Math.hypot(hole.pin.x-hole.x,hole.pin.z-hole.z);
const dist=m=>hole&&(surf(hole.x,hole.z)=='green'||m<9)?Math.round(m/FT)+' ft':Math.round(m/YD)+' yd';
function windView(){wind=[hw[0]*fr.c-hw[1]*fr.s,hw[0]*fr.s+hw[1]*fr.c];$('arrow').style.transform=`rotate(${Math.atan2(wind[0],wind[1])}rad)`}
// one shot on the course: flight, bounce, roll, slope, water, trees, cup
function sim(s){
  const q=.5*1.2*Math.PI*.02135**2/.0459,dt=1/120,cp=Math.cos(s.launch*R),pins=hole.pr?PP.map(p=>toV(p.x,p.z)):[pinV()],co=hole.co,lk=!!(co&&K.lk),pr=hole.pr||co,gh=pr?(a,b)=>{const w=toW(a,b);return ht(w[0],w[1])-hole.y0}:()=>0,pts=[[0,0,0]],ct=Math.cos(s.tilt*R),st=Math.sin(s.tilt*R);
  let v=[s.speed*cp*Math.sin(s.dir*R),s.speed*Math.sin(s.launch*R),s.speed*cp*Math.cos(s.dir*R)],x=0,y=0,z=0,w=s.spin,t=0,air=!s.putt,carry=0,tl=0,apex=0,holed=false,wet=false,ob=false,tree=false,hop=0,dry=[0,0],zp=s.zip,ev=[],pole=0,lip=0;
  const T=HT.filter(a=>!a.f&&Math.hypot(a.x,a.z)>a.h*.3+1.5);
  fly:while(t<30){t+=dt;
    const[wx,wz]=toW(x,z);
    if(air){const a=[v[0]-wind[0],v[1],v[2]-wind[1]],V=Math.hypot(...a)||1e-6,S=.02135*w/V,Cd=.225+.23*S,Cl=Math.min(.3,.06+.95*S),hz=Math.hypot(a[0],a[2])||1e-6,L=[-a[0]*a[1]/(V*hz)*ct+a[2]/hz*st,hz/V*ct,-a[2]*a[1]/(V*hz)*ct-a[0]/hz*st];
      for(let i=0;i<3;i++)v[i]+=(q*V*(-Cd*a[i]+Cl*V*L[i])-(i==1?9.81:0))*dt;w*=1-.04*dt;
      if(!tree)for(const b of T)if(Math.abs(x-b.x)<5&&y-(b.y||0)>b.h*.12&&y-(b.y||0)<b.h*.95&&Math.hypot(x-b.x,z-b.z)<b.h*(b.s<3?.27:.15)*(b.s<3?1:1.25-(y-(b.y||0))/b.h)){tree=true;ev.push([pts.length,'tree',9,0]);v=[v[0]*-.08,-1,v[2]*-.05];w=0;break}}
    else{const k=surf(wx,wz),V=Math.hypot(v[0],v[2]);let f=lk?lkDrag(k,V,s):k=='green'?(V>1.6&&!s.putt?(s.ch?1.9:3)*(firm()?.72:1):firm()?.5:.6):k=='fringe'?(hole.pr?.95:1.5):k=='sand'?22:k=='rough'?7:k=='first'?4.8:hole.pr?1.45:3.2;
      let ax=0,az=0;if(k=='green'||pr){const g=slope(wx,wz);if(k=='sand'&&Math.hypot(...g)>.28)f=2.2;if(co&&k=='rough'&&Math.hypot(...g)>.6)f=1.6;ax=-7*(g[0]*fr.c-g[1]*fr.s);az=-7*(g[0]*fr.s+g[1]*fr.c)}
      if(V<.05&&Math.hypot(ax,az)<f||V<.012&&!(lk&&k=='sand'&&Math.hypot(ax,az)>f))break;const n=Math.max(0,1-f*dt/V);v[0]=v[0]*n+ax*dt;v[2]=v[2]*n+az*dt}
    const ox=x,oz=z,oy=y;x+=v[0]*dt;y+=v[1]*dt;z+=v[2]*dt;apex=Math.max(apex,y);
    let[nx,nz]=toW(x,z),k=surf(nx,nz);const out=co&&(nx<K.x0-20||nx>K.x1+20||nz<K.z0-20||nz>K.z1+20);if(k!='water'&&(co?!out:Math.abs(nx)<75))dry=[x,z];
    let gy=gh(x,z);if(!air)y=gy;if(co?out&&k!='water'&&y<=gy+.01:pr?Math.abs(nx)>52||nz<-32||nz>92:Math.abs(nx)>75||nz<-45||nz>195){ob=true;y=0;pts.push([x,y,z]);break}
    if(air&&y<=gy){let fc=0;if(lk){const g0=gh(ox,oz);if(gy-g0>.15&&oy>g0){let a=0,b=1;for(let i=0;i<10;i++){const m=(a+b)/2;oy+(y-oy)*m<=gh(ox+(x-ox)*m,oz+(z-oz)*m)?b=m:a=m}x=ox+(x-ox)*b;z=oz+(z-oz)*b;[nx,nz]=toW(x,z);k=surf(nx,nz);gy=gh(x,z);fc=k=='sand'}}y=gy;let N=[0,1,0],vn=v[1];if(pr){const g=slope(nx,nz),a=g[0]*fr.c-g[1]*fr.s,b=g[0]*fr.s+g[1]*fr.c,L=Math.hypot(a,1,b);N=[-a/L,1/L,-b/L];vn=v[0]*N[0]+v[1]*N[1]+v[2]*N[2];if(vn>=0){pts.push([x,y+=.002,z]);continue}}
      if(!carry){carry=Math.hypot(x,z);tl=t}
      if(k=='water'){wet=true;pts.push([x,co?gy:0,z]);break}
      if(hop<4)ev.push([pts.length,fc&&N[1]<.5?'face':k,-vn,Math.hypot(v[0],v[2])]);if(!hop&&zp)zp=.95+1.0*clamp((w-560)/380,0,1);
      const ff=(hop?lk?.8:.75:s.ch?clamp(.71-.00086*w*(s.grip||1),.03,.68):clamp(.6-.0007*w*(s.grip||1),s.fl?-.1:.12,.5))*(lk?lkB(k,1):k=='rough'?.55:k=='first'?.85:k=='sand'?.12:k=='green'?1:1.08);const up=-vn*(lk?lkB(k,2):k=='sand'?.03:k=='rough'?.16:k=='first'?.22:k=='green'?firm()?.31:.24:.27);for(let i=0;i<3;i++)v[i]=(v[i]-vn*N[i])*ff+up*N[i];hop++;w*=.3;if(up<.7){v[1]=0;air=false}if(zp&&k=='green'&&(hop==2||!air)){const c=Math.hypot(x,z)||1;v[0]=-x/c*zp;v[2]=-z/c*zp;zp=0}}
    // the flagstick: a ball that meets it dead centre loses nearly all its pace and can drop, off centre it glances away. No luck in it
    if(!s.putt&&!pole&&y-gy<2.3)for(const pin of pins){const dx=x-ox,dz=z-oz,l2=dx*dx+dz*dz||1e-9,u=clamp(((pin[0]-ox)*dx+(pin[1]-oz)*dz)/l2,0,1),qx=ox+dx*u,qz=oz+dz*u,d=Math.hypot(qx-pin[0],qz-pin[1]),V=Math.hypot(v[0],v[2]);if(d>.042||V<.5)continue;
      const side=((pin[0]-ox)*dz-(pin[1]-oz)*dx)>0?1:-1,m=d/.042,ux=v[0]/V,uz=v[2]/V,bk=-(1-m*m)*.16,sd=m*Math.sqrt(1-m*m*.6)*.55*side;pole=1;ev.push([pts.length,'pin',V,0]);x=qx-ux*.05;z=qz-uz*.05;v=[(ux*bk-uz*sd)*V,v[1]*.35,(uz*bk+ux*sd)*V];w*=.3;if(m>=.45)pole=2;if(m<.45&&V<9&&y-gy<.12){holed=true;pts.push([pin[0],gh(pin[0],pin[1]),pin[1]]);x=pin[0];z=pin[1];break fly}break}
    if(!air||y-gy<.05)for(const pin of pins){if(k=='water'){wet=true;pts.push([x,co?gy:0,z]);break fly}
      const dx=x-ox,dz=z-oz,l2=dx*dx+dz*dz||1e-9,u=clamp(((pin[0]-ox)*dx+(pin[1]-oz)*dz)/l2,0,1),d=Math.hypot(ox+dx*u-pin[0],oz+dz*u-pin[1]),V=Math.hypot(v[0],v[2]);
      if(pole==2&&d>.13)pole=1;if(d<.1&&pole<2){const lim=(s.putt?1.75:2.8)*(1-.45*(d/.1)**2);if(V<lim){holed=true;pts.push([pin[0],gh(pin[0],pin[1]),pin[1]]);x=pin[0];z=pin[1];break fly}
        if(V<4&&(!lip||pts.length-lip>40)){lip=pts.length;ev.push([lip,'lip',V,0])}if(d>.04){const a=((pin[0]-x)*v[2]-(pin[1]-z)*v[0])>0?.5:-.5,c=Math.cos(a),n=Math.sin(a);v=[(v[0]*c+v[2]*n)*.8,v[1],(-v[0]*n+v[2]*c)*.8]}}}
    pts.push([x,Math.max(gy,y),z])}
  if(lk&&K.obq&&!holed&&!wet&&!ob){const w=toW(x,z);if(obIn(w[0],w[1]))ob=true}
  if(hole.pr&&!G3.ok)for(const p of pts)p[1]=Math.max(0,p[1]-gh(p[0],p[2]));
  return{ev,pts,x,z,carry:(carry||(wet||ob?Math.hypot(x,z):0))/YD,total:Math.hypot(x,z)/YD,apex,land:s.putt?1e9:tl||t,holed,wet,ob,tree,dry}}
function puttS(len,ang,ms,off){const late=soft(ms-360,60),pathP=clamp(soft(ang,5)*.22*mem.diff,-9,9),heel=soft(off,.06)*mem.hand,pace=clamp(1-late*.0007*mem.diff,.75,1.25)*(1-Math.min(.2,Math.abs(heel)*.5)),slow=1-hole.pct;
    return{putt:1,path:pathP,face:pathP,err:0,heel,late,pace,dir:pathP,launch:0,tilt:0,spin:0,shank:false,speed:Math.sqrt(1.2*len*hole.full)*Math.sqrt(pace)*slow,flush:Math.abs(pace-1)<.03&&Math.abs(pathP)<.5&&Math.abs(heel)<.04}}
function holeShot(len,ang,ms,off){
  if(!hole.strokes)hole.first=[cl,ty];
  const l=surf(hole.x,hole.z),hard=mem.diff;let s;
  if(cl=='putter')s=puttS(len,ang,ms,off);
  else{s=impact(len,ang,ms,off,hard,mem.hand,CL[cc()]);const C=CL[cc()],n=Math.min(len,1.15);if(hole.pct){const want=interp(TB[cc()],n,0,1)*(1-pctOf(cl)),m=interp(TB[cc()],want,1,0),sp=x=>C.lo+(1-C.lo)*x,f=sp(m)/sp(n);s.speed*=f;s.spin*=f}s.grip=GRIP[l]||1;onSlope(s);s.zip=(cl=='wedge'||cl=='w54'||cl=='w50')&&!ty&&s.flush&&len>.82&&!hole.pct&&(l=='fairway'||l=='tee'||l=='first'||l=='fringe')}
  shot={...s,ty:s.putt?'':ty,...sim({...s,dir:s.dir+look/R}),len,ang,ms,off};
  const a=Math.atan2(shot.x,shot.z)-look,c=shot.pts[Math.min(shot.pts.length-1,Math.floor(Math.min(shot.land,99)*120))],b=Math.atan2(c[0],c[2])-look-s.dir*R;shot.side=shot.total*Math.sin(a);shot.bend=s.putt?0:shot.carry*Math.sin(b);shot.en=0;approach();hole.strokes++}
function pickClub(){if(hole.co){const d=goalD()/YD+riseTo(goalP()),l=hole.lie;cl=l=='green'||l=='fringe'&&d<14?'putter':['wedge','w54','w50','i9','iron','i5','i3','hy','w5','dr'].find(k=>(k!='dr'||l=='tee')&&FULL[k]*(1-pctOf(k))>=d*1.03)||(hole.fes?fesBest():l=='tee'?'dr':'w5');return}const d=toGo()/YD,l=surf(hole.x,hole.z);cl=l=='green'||l=='fringe'&&d<14?'putter':['wedge','w54','w50','i9','iron','i5','i3','hy','w5','dr'].find(k=>k!='dr'&&FULL[k]*(1-hole.pct)>=d*1.06)||'w5'}
function setClub(){ // camera height and putter range follow the club
  const d=toGo();CB=cl=='putter'?(d>13?11:7.5):d<42?16:44;if(hole.co&&CB>40){const g=goalD();let u=0;for(let i=3;i<11;i++)u=Math.max(u,gv(0,g*i/10));CB=clamp((u+5)*44/14,44,64)}CH=CB*14/44;
  const ft=d/FT;hole.ticks=ft<15?[5,10,15,20]:ft<40?[10,20,30,40,50]:[25,50,75,100];hole.full=hole.ticks.at(-1)*FT;
  fine=hole.co?null:hole.pr?(G3.ok?null:bakeFlat(CB>20?5:16,CB>20?60:26,CB>20?90:52)):CB>40?null:cl=='putter'?bake(-11,11,-5,Math.min(34,d+8),CB>8?32:44):bake(-30,30,-9,62,15);
  cam={x:0,z:-CB};guide=null;gk='';bagUI();lieUI();mkGrid()}
function setShot(){if(hole.co)return setShotC();trail=null;const p=hole.pin,d=Math.hypot(p.x-hole.x,p.z-hole.z)||1;fr={x:hole.x,z:hole.z,s:(p.x-hole.x)/d,c:(p.z-hole.z)/d};
  hole.y0=hole.pr?H3(hole.x,hole.z):0;HT=(hole.pr?ptrees:htrees).map(t=>{const[x,z]=toV(t.x,t.z);return{...t,wx:t.x,wz:t.z,x,z}}).sort((a,b)=>b.z-a.z);look=0;windView();{const l=surf(hole.x,hole.z);hole.lie=l;const q=rnd(hole.x*7.31+hole.z*3.17),b=hole.pr&&l=='sand'&&bunkerAt(hole.x,hole.z);hole.pct=b?(b.deep?15+Math.round(q*5):10+Math.round(q*5))/100:l=='rough'||l=='sand'?(10+Math.round(q*10))/100:l=='first'?Math.round(q*8)/100:0;lieUI()}base=hole.pr?(G3.ok?null:bakeFlat(5,60,90)):bake(-105,105,-48,235,5);ty='';pickClub();if(CHIP[cl]&&toGo()/YD<=(hole.pr||hole.strokes?27:0)&&hole.lie!='sand'){cl='wedge';ty='_c'}setClub();trans=calm?0:1;
  const l=surf(hole.x,hole.z),first=!hole.strokes;$('big').innerHTML=dist(d).replace(/ (\w+)/,'<small> $1</small>');let t=hole.pr?`${p.n}, from the ${spotName(hole.x,hole.z).toLowerCase()}`:first?`${p.n}. Par 3, water short and right`:`Shot ${hole.strokes+1}, ${l=='green'?'on the green':'from the '+l}`;
  if(cl=='putter')t+='. '+readPutt(d);$('side').textContent=t;
  $('tip').textContent=hole.pr&&l=='sand'&&bunkerAt(hole.x,hole.z)?.deep?`Steep face ahead. A wedge or a Mcflopper clears the lip. This lie takes about ${Math.round(hole.pct*100)}% off.`:first&&!hole.pr?'Left is the safe side. The red arrow is the carry to the pin, so allow for a little roll. Change clubs on the right.':cl=='putter'?'The red arrow is the pace for a flat putt. Beads run downhill, and steeper lines turn yellow, then red. Squares are 3 ft. Drag on the green to aim.':lieTip()||'The red arrow is the power to carry it to the pin in still air. Allow for roll and wind.';$('gs').innerHTML=$('card').innerHTML='';{const k=cl=='putter'?'putt':hole.lie=='sand'?'sand':hole.pct?'lie':first&&!hole.pr?'tee':'arrow';told[k]=(told[k]||0)+1;$('panel').classList.toggle('off',told[k]>2)}}
const told={}; // each tip shows twice, then stays out of the way
function readPutt(d){const p=hole.pin,up=ht(p.x,p.z)-ht(hole.x,hole.z);let b=0;for(let i=1;i<10;i++){const t=i/10,g=slope(hole.x+(p.x-hole.x)*t,hole.z+(p.z-hole.z)*t);b-=(g[0]*fr.c-g[1]*fr.s)*(1-t)}
  const inch=Math.round(Math.abs(up)*39.4);return(inch<2?'Flat':(up>0?'Uphill ':'Downhill ')+inch+' in')+(Math.abs(b)<.02?', straight':', breaks '+(b>0?'right':'left')+(Math.abs(b)>.07?' a lot':''))}
function startHole(){test=null;$('mode').textContent='Restart';$('call').hidden=true;hole={x:0,z:0,strokes:0,pin:PINS[(mem.rounds||0)%3],done:false};blow();ready();setShot()}
function enterHole(){$('flag').hidden=true;$('mode').textContent='Restart';$('mode').setAttribute('aria-pressed',false);startHole()}
function leaveHole(){day=null;wkOn=false;hole=trail=null;CY=0;$('mapui').classList.remove('co');$('sc9').hidden=true;$('dice').textContent='Random spot';$('here').textContent='Play from here';$('mapui').children[1].textContent='Tap anywhere to place your ball. Tap a flag to aim at it.';$('lie').hidden=true;cl=rcl;ty='';bagUI();$('flag').hidden=false;CH=14;CB=44;cam={x:0,z:-44};fine=base=null;map=null;$('mapui').hidden=true;for(const k of['bag','type','traj','lie','read','panel','mode','flag'])$(k).classList.remove('gone');$('mode').textContent='10-ball challenge';aim(target);ready();$('big').textContent=NAME[cl].replace(' wedge','');$('side').textContent='';$('gs').innerHTML=$('card').innerHTML='';$('tip').textContent='Press on the ball, pull back, then swipe through it. Drag on the grass to aim.'}
// the score, big and see-through, after the shout has had its moment
function flash(t,wait){const f=$('flash');f.className='';if(!t)return;f.textContent=t;f.style.fontSize=`min(${Math.min(30,150/t.length).toFixed(1)}vw,${Math.round(Math.min(34,170/t.length*2))}vh)`;f.style.animationDelay=wait+'ms';void f.offsetWidth;f.className='on'}
const SCORE=n=>n==1?'Hole in one!':n==2?'Birdie!':n==3?'Par':n==4?'Bogey':n==5?'Double bogey':'+'+(n-3);
function endShot(){if(hole.co)return endShotC();st='down';held=0;const s=shot,was=surf(hole.x,hole.z);let msg='';
  if(hole.pr)endPractice(s);else if(s.holed){hole.done=true;const n=hole.strokes;mem.rounds=(mem.rounds||0)+1;mem.vs=(mem.vs||0)+n-3;mem.low=Math.min(mem.low||99,n);save();
    const yell=cheer(),sc=SCORE(n);$('big').textContent=yell;flash(sc,yell?1100:250);$('side').textContent=`${n} stroke${n>1?'s':''}`;$('mode').textContent='Play again'}
  else{if(s.wet||s.ob){hole.strokes++;const d=Math.hypot(...s.dry)||1,k=Math.max(0,1-2.5/d);let[x,z]=toW(s.dry[0]*k,s.dry[1]*k);
      if(s.wet&&was=='tee'&&z<95){x=-8;z=72}hole.x=x;hole.z=z;msg=(s.wet?'In the water':'Out of bounds')+'. One-shot penalty, next is shot '+(hole.strokes+1)}
    else{[hole.x,hole.z]=toW(s.x,s.z);const l=surf(hole.x,hole.z),d=toGo();msg=(s.tree?'Off a tree. ':'')+(l=='green'?'On the green':l=='sand'?'In the bunker':l=='rough'?'In the rough':l=='fringe'?'On the fringe':'On the fairway')+', '+(l=='green'||d<9?Math.round(d/FT)+' ft':Math.round(d/YD)+' yd')+' left'}
    $('big').innerHTML=s.putt?Math.round(s.total*3)+'<small> ft</small>':Math.round(s.total)+'<small> yd</small>';$('side').textContent=s.putt?msg:shape(s)+'. '+msg}
  $('tip').textContent=s.holed?(hole.pr?'Tap anywhere to pick your next spot, or hit Same spot to try that again.':`${mem.rounds} played, ${mem.vs>0?'+':''}${mem.vs||'even'} in total, best ${mem.low}. Tap anywhere to play it again.`):s.putt?(s.pace>1.04?'Quick stroke, so it ran out harder than you pulled it.':s.pace<.96?'Slow stroke, so it came up short of your pull.':Math.abs(s.path)>.7?'You pushed the stroke '+(s.path>0?'right':'left')+' of your aim.':'Good stroke. The rest was the read.'):tip(s);
  const row=(n,v,t,c='')=>`<div class="g"><span>${n}</span><i${c}><b style="left:${clamp(50+v*12,3,97)}%"></b></i><span>${t}</span></div>`,hl=Math.abs(s.heel)<.02?'centre':s.heel>0?'heel':'toe';
  $('gs').innerHTML=(s.putt?row('Line',s.path/.6,Math.abs(s.path)<.3?'straight':Math.abs(s.path).toFixed(1)+'° '+(s.path>0?'right':'left'))+timing(s)+row('Strike',s.heel*mem.hand/.06,hl):tmGs(s));if(!s.putt)showCard(mkCard(s.holed?0:toGo()/YD,s,null));
  $('panel').classList.remove('off')}
function blip(f0,f1,d,v){if(!ac||!mem.snd||ac.state!='running')return;const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}
// ================= The Lab (short game area) =================
// Real heights: one function H gives the ground everywhere, used by the ball, the 3D picture and the green reading.
const sst=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)},gs2=(x,z,a,b,r)=>Math.exp(-((x-a)**2+(z-b)**2)/(2*r*r));
const meta=(cs,k,x,z)=>{let s=0;for(const c of cs)s+=Math.exp(-(Math.hypot(x-c[0],z-c[1])-c[2])/k);return-k*Math.log(s+1e-30)}; // distance to a blend of circles, negative inside
const PG_=[[-11,30,13],[8,36,14],[4,22,10],[-4,44,10]],RUN=[[25,30,4.2],[27.5,34.5,4.2],[24.5,37,3.4]],LEDGE=[[-10.5,58.6,4],[-3.5,59.8,4.6],[-7,56.5,4]],HOL=[21.5,52];
const sdG=(x,z)=>meta(PG_,2.2,x,z),inArea=(x,z)=>x>-37&&x<37&&z>-17&&z<77;
// Outlines are drawn as points: u runs along the green, v points at it. Bays of sand reach for the green with grass noses between them, the far edge is one long sweep.
const BK=[
  {n:'left',deep:1,d:1.45,at:[-23.4,14.4],o:[[-8.2,-.6],[-8,1.7],[-6,3.7],[-3.9,3.3],[-3,1.7],[-2.1,.5],[-1.1,1.5],[-.3,3.7],[1.7,4.9],[4,4.2],[4.8,2.5],[5.5,1.2],[6.7,1.6],[8.2,2],[9.3,.9],[8.9,-1],[7,-2.5],[4.2,-3.3],[1.4,-2.9],[-1,-2.3],[-3.5,-2.8],[-6.2,-2.5]]},
  {n:'right',deep:0,d:.6,at:[18.2,12.4],o:[[-8,-.2],[-7.2,2.2],[-4.6,3.5],[-2.1,2.7],[-.5,1.7],[1.2,1.5],[2.8,2.7],[5,4],[7.6,3.1],[8.6,.7],[7.4,-1.6],[4.4,-2.7],[1.2,-2.2],[-1.8,-2.8],[-5.2,-2.5]]}];
const SHP=[BK[0].o,BK[1].o,[[-5.4,-.5],[-5,1.7],[-2.9,3],[-.9,2.2],[.1,1.2],[1.3,1.4],[2.9,2.5],[5,1.9],[5.8,-.2],[4.3,-2],[1.4,-2.7],[-1.5,-2.1],[-3.8,-2.2]]];
for(const b of BK){const[x,z]=b.at,e=.05,n=[sdG(x-e,z)-sdG(x+e,z),sdG(x,z-e)-sdG(x,z+e)],l=Math.hypot(...n),a=n[0]/l,c=n[1]/l,o=b.o,m=o.length,q=[];b.t=[a,c];
  for(let i=0;i<m;i++){const A=o[(i+m-1)%m],B=o[i],C=o[(i+1)%m],E=o[(i+2)%m];for(let k=0;k<6;k++){const t=k/6,f=j=>.5*(2*B[j]+(C[j]-A[j])*t+(2*A[j]-5*B[j]+4*C[j]-E[j])*t*t+(3*B[j]-A[j]-3*C[j]+E[j])*t*t*t),u=f(0),v=f(1);q.push([x+u*c+v*a,z-u*a+v*c])}}
  // distance to the edge, negative in the sand, worked out once on a fine grid
  const r=13,s=.2,N=2*r/s+1,G=b.f=new Float32Array(N*N);b.N=N;b.r=r;
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const X=x-r+i*s,Z=z-r+j*s;let d=1e9,ins=false;for(let k=0,p=q.length-1;k<q.length;p=k++){const[x1,z1]=q[p],[x2,z2]=q[k],ex=x2-x1,ez=z2-z1,h=clamp(((X-x1)*ex+(Z-z1)*ez)/(ex*ex+ez*ez),0,1);d=Math.min(d,(X-x1-h*ex)**2+(Z-z1-h*ez)**2);if(z1>Z!=z2>Z&&X<(Z-z1)*ex/ez+x1)ins=!ins}G[j*N+i]=Math.sqrt(d)*(ins?-1:1)}}
const sdB=(b,x,z)=>{const u=(x-b.at[0]+b.r)*5,v=(z-b.at[1]+b.r)*5,N=b.N;if(!(u>=0&&v>=0&&u<N-1&&v<N-1))return 9;const i=u|0,j=v|0,f=u-i,g=v-j,k=j*N+i,G=b.f;return(G[k]*(1-f)+G[k+1]*f)*(1-g)+(G[k+N]*(1-f)+G[k+N+1]*f)*g};
const runS=(x,z)=>meta(RUN,1.8,x,z),ledS=(x,z)=>meta(LEDGE,1.8,x,z),fair=(x,z)=>Math.min(meta([[-1,-3,6],[3,5,6.5],[2,9.5,5.5],[11.5,2.5,4.8],[-9,2.5,4.6]],2,x,z),runS(x,z),ledS(x,z))+.35*Math.sin(x*.4)*Math.cos(z*.35),core=(x,z)=>-1.6*Math.log(Math.exp(-(sdG(x,z)-1.3)/1.6)+Math.exp(-fair(x,z)/1.6));
const cutW=(x,z)=>{const a=Math.atan2(z-30,x);return(7.45+2.75*Math.tanh(.95*Math.sin(a*2+.6)+.75*Math.sin(a*3-1.2)+.4*Math.sin(a*7+2)+.2*Math.sin(a*13)))*(1-.8*sst(19,27,x))*(1-.62*sst(53,62,z))*(1-.86*gs2(x,z,HOL[0],HOL[1],8))};
// fairway runs up to the front; a first cut 5 to 12 yards wide wraps everything, then the rough
const firstC=(x,z)=>core(x,z)-cutW(x,z);
// steep face and a sharp lip on the green side, an easy walk in from the other
const dig=(b,x,z,s)=>{if(b.pot)return potDig(b,x,z,s);const v=(x-b.at[0])*b.t[0]+(z-b.at[1])*b.t[1];return(b.deep?.22:.13)*sst(-.6,1.8,v)*Math.exp(-((s/.7)**2))-(s<0?b.d*sst(0,b.deep?3.3-1.2*sst(-2.2,1.6,v):2.8-.9*sst(-2.2,1.6,v),-s):0)};
// the green sits about three feet up. Its top keeps the old tiers and breaks; the front edge tips forward so a weak chip comes back
const top_=(x,z)=>.95+.175*(1+Math.tanh((z-34+.3*x)/3.8))+.006*(z-20)-.25*gs2(x,z,-9,22,5.5)+.3*gs2(x,z,12,29,6)+.22*gs2(x,z,-10,41,5)-.13*gs2(x,z,9,42,4.5)-.46*sst(17.4,11.4,z+.12*Math.abs(x-3));
// the land round it: rolling fairway with an uphill, a downhill and a flat stance, a mown hollow on the right, a ledge at the back, a grass hollow back right
const out_=(x,z)=>.92*gs2(x,z,12.5,9,4.3)+.95*gs2(x,z,-11.5,-3.5,4.8)-.3*gs2(x,z,3,-1,4)+1.3*gs2(x,z,-27,45,4.8)+.75*gs2(x,z,27,18,4)+.5*gs2(x,z,-30,27,4)
  -.5*gs2(x,z,27.5,33.5,6.5)+1.75*Math.exp(-((Math.max(0,ledS(x,z)+1.5)/3.2)**2))-.55*gs2(x,z,HOL[0],HOL[1],4.2)+.8*gs2(x,z,28.5,57,4)+.7*gs2(x,z,14,60,4);
const und=(x,z)=>{const d=sdG(x,z),w=5+2.2*gs2(x,z,26,33,8)-2.2*gs2(x,z,3,11,5),k=sst(-.6,w,d);return((1-k)*top_(x,z)+k*(out_(x,z)-.16*gs2(x,z,3,8,4.5))+(1-k)*k*1.2*Math.exp(-((Math.max(0,ledS(x,z)+2)/3)**2)))*sst(36.5,29,Math.abs(x))*sst(-17,-9,z)*sst(77,66,z)};
const H3=(x,z)=>{if(!inArea(x,z))return 0;let h=und(x,z);for(const b of BK){const s=sdB(b,x,z);if(s<3)h+=dig(b,x,z,s)}return h};
const grad=(x,z)=>[(H3(x+.1,z)-H3(x-.1,z))/.2,(H3(x,z+.1)-H3(x,z-.1))/.2],bunkerAt=(x,z)=>BK.find(b=>sdB(b,x,z)<0);
const surfP=(x,z)=>{if(!inArea(x,z))return'rough';if(bunkerAt(x,z))return'sand';const s=sdG(x,z);return s<0?'green':s<1.3?'fringe':fair(x,z)<0?'fairway':firstC(x,z)<0?'first':'rough'};
// flags sit on the flattest spot near where they were asked for
const PP=[[-16,31],[-9,40],[2,20],[10.5,25],[15,41],[2,35],[-3,48]].map(([x,z],i)=>{let b=[9];for(let a=-2;a<=2;a+=.4)for(let c=-2;c<=2;c+=.4){if(sdG(x+a,z+c)>-2.5)continue;const g=grad(x+a,z+c),m=Math.hypot(...g)+.002*Math.hypot(a,c);if(m<b[0])b=[m,x+a,z+c]}return{x:b[1]??x,z:b[2]??z,n:'Flag '+(i+1),k:i+1}});
const ptrees=[];for(let i=0;i<300;i++){const x=-95+rnd(i+11e3)*190,z=-60+rnd(i+12e3)*195;if(Math.abs(x)<41&&z>-32&&z<80||Math.hypot(x+12,z-93)<13)continue;ptrees.push({x,z,h:9+rnd(i+13e3)*8,s:Math.floor(rnd(i+14e3)*6)})}
for(let i=0;i<220;i++){const x=-36+rnd(i+15e3)*72,z=-14+rnd(i+16e3)*88;if(firstC(x,z)>.8&&Math.hypot(x-HOL[0],z-HOL[1])>5.5&&BK.every(b=>sdB(b,x,z)>1.6))ptrees.push({x,z,h:.5+rnd(i+17e3)*.7,f:1})}
ptrees.push({x:-12,z:93,house:1});
const gv=(x,z)=>{if(!hole)return rh(x,z);if(hole.co){const w=toW(x,z),y=HK(w[0],w[1])-hole.y0;return z<-.25?y+(Math.min(y,0)-y)*sst(-.25,-1.4,z):y}if(!hole||!hole.pr||!G3.ok)return 0;const w=toW(x,z);const y=H3(w[0],w[1])-hole.y0;return z<-.25?y+(Math.min(y,0)-y)*sst(-.25,-1.4,z):y};
// --- the 3D ground
const FX=-36,FZ=-16,FW=72,FH=92,FS=5,WEAR=[[-1,-5,3.2,1],[-9,3,2.4,.9],[11.5,2.6,2.4,.9],[3,4.5,2.6,.7],[27,33,2.6,.95],[-7,59,2.6,.95],[21.5,52,2.2,.5]];let field=null,field2=null;const labGround=()=>{if(field)return;field=new Float32Array(FW*FS*FH*FS*4);field2=new Float32Array(FW*FS*FH*FS*2);{const W1=FW*FS,H1=FH*FS;for(let j=0;j<H1;j++)for(let i=0;i<W1;i++){const x=FX+(i+.5)/FS,z=FZ+(j+.5)/FS,k=(j*W1+i)*4;let s=9,dp=0;for(const b of BK){const t=sdB(b,x,z);if(t<s)s=t;if(t<0)dp=-dig(b,x,z,t)}field[k]=clamp(sdG(x,z),-9,20);field[k+1]=s;field[k+2]=dp;field2[k/2]=clamp(firstC(x,z),-9,9);{let w=0;for(const[a,b,r,v]of WEAR)w=Math.max(w,v*gs2(x,z,a,b,r));field2[k/2+1]=w}field[k+3]=clamp(fair(x,z),-9,9)}}};
const G3={ok:false,key:''};
function init3(){if(G3.c)return;labGround();const c=G3.c=mk(4,4),g=c.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true});if(!g)return;
  try{const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o},pr=g.createProgram();
    g.attachShader(pr,sh(g.VERTEX_SHADER,`#version 300 es
in vec3 p;in vec2 q;uniform vec4 fr,cam,m;uniform vec3 v;out vec2 w;out vec2 gr;out float ht;
void main(){w=p.xz;gr=q;ht=p.y;if(m.w>0.){gl_Position=vec4((p.x-m.x)*m.z*2./v.x,1.-2.*(v.z-(p.z-m.y)*m.z)/v.y,-p.y*.01,1.);return;}
vec2 a=p.xz-fr.xy;float x=a.x*fr.z-a.y*fr.w,z=a.x*fr.w+a.y*fr.z,d=z-cam.y,y=p.y-cam.w;y=mix(y,min(y,0.),smoothstep(-.25,-1.4,z));gl_Position=vec4((x-cam.x)*1.9*v.y/v.x,.28*d-1.9*(cam.z-y),1.0014*d-1.0007,d);}`));
    g.attachShader(pr,sh(g.FRAGMENT_SHADER,`#version 300 es
precision highp float;in vec2 w;in vec2 gr;in float ht;uniform sampler2D S,N,F;uniform float map,nt;uniform vec2 lp[6];uniform vec4 fr;out vec4 o;
float e(float x){float f=max(fwidth(x)*.8,.012);return smoothstep(-f,f,x);}
void main(){vec2 uv=(w-vec2(${FX}.,${FZ}.))/vec2(${FW}.,${FH}.);vec4 s=texture(S,uv);if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)s=vec4(20.,9.,0.,9.);vec2 fw=texture(F,uv).rg;float fc=fw.r,we=fw.g;if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.){fc=9.;we=0.;}
vec2 q=w-fr.xy,vw=map>.5?w:vec2(q.x*fr.z-q.y*fr.w,q.x*fr.w+q.y*fr.z);
vec4 A=texture(N,w*.0037)-.5,B=texture(N,vw*vec2(.42,.115))-.5,C=texture(N,vw*vec2(.185,.048)+.37)-.5,E=texture(N,vw*vec2(.080,.018)+.71)-.5;
float n=C.a,n1=E.a,n2=A.r,n3=A.g;
float rb=C.r*.85+E.r*.85+B.r*.45;
vec3 c=vec3(.272,.432,.198)+n2*vec3(.10,.09,.05)+n3*vec3(.06,.07,.02)+n1*.07;c*=1.+rb*.62;c=mix(c,vec3(.62,.68,.33),smoothstep(.30,.85,rb)*.38);
float ab=B.g*.65+C.g*.5;
float a1=smoothstep(-.5,.5,sin(dot(w,vec2(.87,.5))*1.35)),a2=smoothstep(-.5,.5,sin(dot(w,vec2(-.5,.87))*1.35));
vec3 ap=mix(vec3(.418,.640,.282),vec3(.466,.688,.312),a1*.55+a2*.45)+n1*.05+n3*vec3(.04,.04,.01);ap*=1.+ab*.30;
float ed=n*.10+C.b*.09;
float f1=smoothstep(-.6,.6,sin(dot(w,vec2(.64,-.77))*1.75));vec3 fi=mix(vec3(.338,.540,.232),vec3(.378,.588,.256),f1)+n1*.055+n2*vec3(.05,.045,.02)+n3*vec3(.05,.05,.015);fi*=1.+rb*.17+ab*.12;
c*=1.-.20*smoothstep(1.1,.0,fc)*step(.0,fc+.3);c=mix(fi,c,smoothstep(-.20,.20,fc+ed*2.2+rb*.25));
{float wn=A.g*.9+B.r*.5+E.a*.6+.5;ap=mix(ap,ap*vec3(1.16,1.00,.84),smoothstep(.25,.95,we*(.55+wn*.8))*.75);c=mix(c,c*vec3(1.12,1.,.86),smoothstep(.2,.9,we)*.5);}
c*=1.-.16*smoothstep(.55,.0,s.a)*step(.0,s.a);
c=mix(ap,c,smoothstep(-.10,.10,s.a+ed*.9));
if(we>.12&&s.a<.2){for(int L0=0;L0<2;L0++){float cs=L0==0?.62:.95;vec2 g2=w/cs+float(L0)*17.3,ci=floor(g2);vec4 h=fract(sin(vec4(dot(ci,vec2(127.1,311.7)),dot(ci,vec2(269.5,183.3)),dot(ci,vec2(419.2,371.9)),dot(ci,vec2(91.7,57.3))))*43758.5453);
 if(h.x<we*we*.17){vec2 p2=(fract(g2)-.5-(h.yz-.5)*.4)*cs;float an=(h.w-.5)*1.1;p2=mat2(cos(an),-sin(an),sin(an),cos(an))*p2;float ew=max(fwidth(p2.x)+fwidth(p2.y),.006),dd=length(p2/vec2(.062,.135))-1.+n*.25;float dv=1.-smoothstep(-ew*8.,ew*8.,dd);vec3 so=h.z<.45?vec3(.80,.72,.54):vec3(.40,.31,.19);c=mix(c,so*(1.+B.g*.2),dv*.82);}}}
float fb=B.b*.75+C.b*.4;vec3 fr2=vec3(.452,.684,.300)+n1*.04+n3*vec3(.03,.03,.0);fr2*=1.+fb*.24;
c=mix(fr2,c,smoothstep(-.16,.16,s.r-1.3+ed));
vec2 md=vec2(dot(w,vec2(.94,.34)),dot(w,vec2(-.34,.94)));
float gf=B.a*.75+B.r*.35+C.r*.3;
float b1=smoothstep(-.75,.75,sin(md.x*1.95)),b2=smoothstep(-.8,.8,sin(md.y*1.95));
vec3 gn=mix(vec3(.548,.752,.352),vec3(.592,.790,.392),b1*.7+b2*.3)+n2*vec3(.05,.035,.0)+n3*vec3(.045,.02,-.01)+n1*.018;gn*=1.+gf*.15;
float g0=s.r+n*.035+B.g*.03,on=1.-e(g0),sd=1.-e(s.g);
c*=1.-.17*smoothstep(.14,.0,g0)*(1.-on);gn*=1.+.05*smoothstep(-.30,.0,g0);c=mix(c,gn,on);
c*=1.-.38*smoothstep(.45,.0,s.g)*(1.-sd);
vec3 sa=vec3(.925,.835,.655)+n1*.06;sa*=1.+(B.g*.6+C.g*.4)*.17;sa*=.965+.045*sin(s.g*19.+n*1.2)*smoothstep(.0,.8,-s.g);sa*=1.-.26*smoothstep(-.30,.0,s.g);sa*=mix(vec3(1.),vec3(.80,.73,.66),smoothstep(.45,1.2,s.b));c=mix(c,sa,sd);
float k=mix(1.15,3.4,on*(1.-sd));vec3 nr=normalize(vec3(-gr.x*k,1.,-gr.y*k)),L=normalize(vec3(.66,.60,.45));float l=clamp(dot(nr,L)/L.y,.42,1.42);l=mix(l,max(l,.66),sd);if(nt>.5){vec3 li=vec3(.15,.20,.32)*mix(1.,l,.6);for(int i=0;i<6;i++){vec3 d=vec3(lp[i].x-w.x,6.4-ht,lp[i].y-w.y);float r=dot(d,d);li+=vec3(1.,.83,.56)*(.30+.95*max(dot(nr,d*inversesqrt(r)),0.))*(190./(r+190.)+18./(r+30.))*.72;}c*=1.62*li/(1.+li*.55);}else c*=mix(mix(vec3(.80,.90,1.06),vec3(1.02,.94,.88),sd),vec3(1.06,1.02,.92),smoothstep(.6,1.3,l))*mix(1.,l,.92);
float hh=ht/.1,f=abs(fract(hh-.5)-.5)/max(fwidth(hh),1e-4);c=mix(c,vec3(.09,.28,.17),(1.-smoothstep(.5,1.4,f))*on*(1.-sd)*.42*map);
o=vec4(clamp(c,0.,1.),1.);}`));
    g.bindAttribLocation(pr,0,'p');g.bindAttribLocation(pr,1,'q');g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))throw Error(g.getProgramInfoLog(pr));
    const ax=(a,b,st,o)=>{const r=[-o,-o*.5,-90];for(let v=a;v<=b+1e-6;v+=st)r.push(v);r.push(b+53,o*.5,o);return r},xs=ax(-37,37,.36,400),zs=ax(-17,77,.36,600),nx=xs.length,nz=zs.length,hs=new Float32Array(nx*nz),V=new Float32Array(nx*nz*5),I=new Uint32Array((nx-1)*(nz-1)*6);
    for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)hs[j*nx+i]=H3(xs[i],zs[j]);let q=0;
    for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const k=j*nx+i,i0=Math.max(0,i-1),i1=Math.min(nx-1,i+1),j0=Math.max(0,j-1),j1=Math.min(nz-1,j+1);V.set([xs[i],hs[k],zs[j],(hs[j*nx+i1]-hs[j*nx+i0])/(xs[i1]-xs[i0]),(hs[j1*nx+i]-hs[j0*nx+i])/(zs[j1]-zs[j0])],k*5);if(i<nx-1&&j<nz-1){I.set([k,k+1,k+nx,k+1,k+nx+1,k+nx],q);q+=6}}
    g.useProgram(pr);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,V,g.STATIC_DRAW);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,I,g.STATIC_DRAW);
    g.enableVertexAttribArray(0);g.vertexAttribPointer(0,3,g.FLOAT,false,20,0);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,2,g.FLOAT,false,20,12);
    const tex=(u,f)=>{g.activeTexture(g.TEXTURE0+u);g.bindTexture(g.TEXTURE_2D,g.createTexture());f();};
    tex(0,()=>{g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,FW*FS,FH*FS,0,g.RGBA,g.FLOAT,field);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b)});
    tex(2,()=>{g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.texImage2D(g.TEXTURE_2D,0,g.RG16F,FW*FS,FH*FS,0,g.RG,g.FLOAT,field2);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b)});
    tex(1,()=>{const d=new Uint8Array(262144);for(let i=0;i<262144;i++)d[i]=Math.random()*256;g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,256,256,0,g.RGBA,g.UNSIGNED_BYTE,d);g.generateMipmap(g.TEXTURE_2D);{const x=g.getExtension('EXT_texture_filter_anisotropic');if(x)g.texParameterf(g.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(3,g.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))}g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR)});
    const U={};for(const n of['fr','cam','m','v','S','N','F','map','nt','lp'])U[n]=g.getUniformLocation(pr,n);g.uniform2fv(U.lp,LAMPS.flat());g.uniform1i(U.S,0);g.uniform1i(U.N,1);g.uniform1i(U.F,2);g.enable(g.DEPTH_TEST);
    c.addEventListener('webglcontextlost',()=>{G3.ok=false;G3.c=null;G3.key=''});Object.assign(G3,{g,U,n:I.length,ok:true})}catch(e){G3.ok=false;G3.err=String(e)}}
function draw3(){const M=map&&mapView(),k=[W,H,D,M?1:0,M?M.s:0,cam.x.toFixed(3),cam.z.toFixed(3),CH,fr.x,fr.z,fr.s,hole.y0,nite()].join();
  const mv=k!=G3.key&&!M;if(k!=G3.key||G3.soft){const{g,U,n}=G3,q=mv&&G3.key?Math.min(D,Math.max(1,D*.7)):D,w=Math.round(W*q),h=Math.round(H*q);G3.soft=mv&&q<D;if(G3.c.width!=w||G3.c.height!=h){G3.c.width=w;G3.c.height=h}G3.key=k;g.viewport(0,0,w,h);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
    if(M){g.uniform4f(U.m,M.x,M.z,M.s,1);g.uniform3f(U.v,W,H,M.y)}else{g.uniform4f(U.m,0,0,0,0);g.uniform3f(U.v,W,H,0)}g.uniform1f(U.map,M?1:0);g.uniform1f(U.nt,nite()?1:0);g.uniform4f(U.fr,fr.x,fr.z,fr.c,fr.s);g.uniform4f(U.cam,cam.x,cam.z,CH,hole.y0||0);g.drawElements(g.TRIANGLES,n,g.UNSIGNED_INT,0)}
  X.drawImage(G3.c,0,0,W,H)}
// without WebGL2: a flat painting of the same area, shaded by slope
let flatC=null;function flat(){if(flatC)return flatC;labGround();const W1=FW*FS,H1=FH*FS,c=mk(W1,H1),g=c.getContext('2d'),im=g.createImageData(W1,H1),d=im.data;
  for(let j=0;j<H1;j++)for(let i=0;i<W1;i++){const k=(j*W1+i)*4,o=((H1-1-j)*W1+i)*4,x=FX+(i+.5)/FS,z=FZ+(j+.5)/FS,G=grad(x,z),on=field[k]<0,s=field[k+1]<0,c=s?[236,213,167]:on?[149,199,98]:field[k]<1.3?[112,168,74]:field[k+3]<0?[106,160,71]:field2[k/2]<0?[94,144,64]:[82,124,58],q=on&&!s?3:1.1,l=clamp(1-(G[0]*q*1.1+G[1]*q*.75),.5,1.4);for(let m=0;m<3;m++)d[o+m]=c[m]*l;d[o+3]=255}
  g.putImageData(im,0,0);return flatC=c}
function bakeFlat(S,r,z1){const c=mk(2*r*S,(z1+12)*S),g=c.getContext('2d'),C=fr.c,Q=fr.s;g.fillStyle='#56823e';g.fillRect(0,0,c.width,c.height);g.setTransform(S*C,-S*Q,-S*Q,-S*C,S*(-fr.x*C+fr.z*Q+r),S*(z1+fr.x*Q+fr.z*C));g.translate(FX,FZ+FH);g.scale(1/FS,-1/FS);g.drawImage(flat(),0,0);
  const m=[c];for(let i=0;i<3;i++){const p=m[i],n=mk(p.width/2,p.height/2);n.getContext('2d').drawImage(p,0,0,n.width,n.height);m.push(n)}return{m,S,X0:r,Z1:z1,Z0:-12}}
// --- the map
let map=null;
function mapView(){const top=H<560?64:134,bot=H<560?70:150,s=Math.min((W-8)/73,(H-top-bot)/83);return{s,x:0,z:-11,y:H-bot-((H-top-bot)-83*s)/2}} // screen = W/2+(x-M.x)*s , M.y-(z-M.z)*s
const spotName=(x,z)=>{const b=bunkerAt(x,z),k=surfP(x,z);return b?(b.deep?'Deep bunker':'Shallow bunker'):k=='fairway'&&runS(x,z)<1.5?'Run-off':k=='fairway'&&ledS(x,z)<1.5?'Back ledge':k=='rough'&&Math.hypot(x-HOL[0],z-HOL[1])<6?'Grass hollow':{green:'Green',fringe:'Fringe',fairway:'Short grass',first:'First cut',rough:'Rough'}[k]};
const AREAS=[['Deep bunker',-25,11.5],['Bunker',21,10.5],['Run-off',28.5,33.5],['Back ledge',-7,61],['Grass hollow',24.5,53],['Fairway',8.5,-3.5]];
function mapText(){const d=toGo(),g=grad(hole.x,hole.z),k=surfP(hole.x,hole.z);$('spot').innerHTML=`<b>${spotName(hole.x,hole.z)}</b><span>${k=='green'||d<9?Math.round(d/FT)+' ft':Math.round(d/YD)+' yd'} to flag ${hole.pin.k}${Math.hypot(...g)>.12?', sloping lie':''}</span>`}
function openMap(){if(!hole||!hole.pr)return;map={};shot=swing=trail=guide=null;aiming=null;hole.done=false;st='ready';ft=0;if(hole.start){hole.x=hole.start.x;hole.z=hole.start.z}
  for(const k of['bag','type','traj','lie','read','panel','mode','flag'])$(k).classList.add('gone');$('mapui').hidden=false;shut();mapText()}
function playSpot(){map=hole.first=null;hole.start={x:hole.x,z:hole.z};hole.strokes=0;hole.done=false;hole.from=surfP(hole.x,hole.z);for(const k of['bag','type','traj','lie','read','panel','mode','flag'])$(k).classList.remove('gone');$('mapui').hidden=true;ready();setShot()}
function enterPractice(){init3();test=null;$('call').hidden=true;hole={pr:true,x:-2.5,z:-6,y0:0,strokes:0,pin:PP[5],done:false};cl='wedge';ty='';blow();$('flag').hidden=false;$('flag').textContent='Aerial';$('mode').textContent='Same spot';$('mode').setAttribute('aria-pressed',false);openMap()}
function mapTap(e,first){const M=mapView(),x=M.x+(e.clientX-W/2)/M.s,z=M.z+(M.y-e.clientY)/M.s;
  if(first){let b=null,bd=21;for(const p of PP){const px=W/2+(p.x-M.x)*M.s+7,py=M.y-(p.z-M.z)*M.s-19,d=Math.hypot(px-e.clientX,py-e.clientY);if(d<bd){bd=d;b=p}}if(b){hole.pin=b;map.drag=null;mapText();return}}
  map.drag=e.pointerId;hole.x=clamp(x,-35.5,35.5);hole.z=clamp(z,-10.5,71);mapText()}
function drawMap(now){const M=mapView(),q=(x,z)=>[W/2+(x-M.x)*M.s,M.y-(z-M.z)*M.s];X.setTransform(D,0,0,D,0,0);X.fillStyle='#4f7a3a';X.fillRect(0,0,W,H);if(G3.ok)draw3();else{const a=q(FX,FZ+FH);X.drawImage(flat(),a[0],a[1],FW*M.s,FH*M.s)}
  for(const t of ptrees){const p=q(t.x,t.z);if(p[0]<-40||p[0]>W+40||p[1]<-40||p[1]>H+40)continue;if(t.house)continue;if(t.f)continue;
    const r=t.h*(t.s<3?.3:.2)*M.s;el(p[0]-r*.6,p[1]+r*.5,r,r*.95,'#0e2a2266');el(p[0],p[1],r,r,t.s<3?'#2a5c3c':'#1f4c40');el(p[0]+r*.22,p[1]-r*.22,r*.66,r*.66,t.s<3?'#4b8248':'#2f6a50');el(p[0]+r*.36,p[1]-r*.36,r*.3,r*.3,t.s<3?'#8aa852':'#5d8c58')}
  if(nite()){X.globalCompositeOperation='source-over';for(const t of ptrees){if(t.house||t.f)continue;const p=q(t.x,t.z),r=t.h*(t.s<3?.3:.2)*M.s;if(p[0]<-40||p[0]>W+40||p[1]<-40||p[1]>H+40)continue;el(p[0],p[1],r*1.02,r*1.02,`rgba(6,16,24,${(.86-.5*litP(t.x,t.z)).toFixed(2)})`)}mapN(q,M.s)}
  let g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0f2e2acc');g.addColorStop(.2,'#0f2e2a00');g.addColorStop(.78,'#0f2e2a00');g.addColorStop(1,'#0f2e2acc');X.fillStyle=g;X.fillRect(0,0,W,H);
  X.textAlign='center';X.textBaseline='middle';
  X.font='700 15px "Barlow Condensed",sans-serif';X.lineWidth=3;X.lineJoin='round';for(const[n,x,z]of AREAS){const p=q(x,z),w=X.measureText(n).width/2+5;p[0]=clamp(p[0],w,W-w);X.strokeStyle='#12302acc';X.strokeText(n,p[0],p[1]);X.fillStyle='#fff4e0';X.fillText(n,p[0],p[1])}
  const B=q(hole.x,hole.z),T=q(hole.pin.x,hole.pin.z);X.setLineDash([6,6]);X.lineDashOffset=calm?0:-now/60;X.strokeStyle='#fff8ea';X.lineWidth=2;X.beginPath();X.moveTo(...B);X.lineTo(...T);X.stroke();X.setLineDash([]);
  for(const f of[...PP].sort((a,b)=>b.z-a.z)){const p=q(f.x,f.z),on=f==hole.pin,h=on?30:24;X.strokeStyle='#0e2a2266';X.lineWidth=2;X.beginPath();X.moveTo(...p);X.lineTo(p[0]-h*.5,p[1]+h*.25);X.stroke();el(p[0],p[1],3,2.2,'#12261f');X.strokeStyle='#fffaf0';X.lineWidth=2;X.beginPath();X.moveTo(...p);X.lineTo(p[0],p[1]-h);X.stroke();X.fillStyle=on?'#e8331a':'#fff8ea';X.beginPath();X.moveTo(p[0],p[1]-h);X.lineTo(p[0]+h*.72,p[1]-h+2);X.lineTo(p[0]+h*.72,p[1]-h*.42);X.lineTo(p[0],p[1]-h*.45);X.fill();X.fillStyle=on?'#fff8ea':'#12352f';X.font=`700 ${h*.5}px "Barlow Condensed",sans-serif`;X.fillText(f.k,p[0]+h*.36,p[1]-h*.72)}
  const pu=calm?.5:(now/900)%1;X.strokeStyle=`rgba(255,248,234,${1-pu})`;X.lineWidth=2;X.beginPath();X.arc(...B,8+pu*14,0,7);X.stroke();el(B[0]-2,B[1]+3,8,6,'#0e2a2288');el(B[0],B[1],7,7,'#ff5a36');el(B[0],B[1],5,5,'#fffdf6')}
// shout for a hole-out: from off the green, or a putt over 20 ft. Call it before the ball's spot moves.
const cheer=()=>hole.lie!='green'?'Get in there!':Math.round(toGo()/FT)>20?'Hellooo':'';
function endPractice(s){const yell=cheer();if(s.ob){const k=.96;[hole.x,hole.z]=toW(s.dry[0]*k,s.dry[1]*k)}else[hole.x,hole.z]=toW(s.x,s.z);
  if(s.holed){hole.done=true;const n=hole.strokes;$('big').textContent=yell;$('side').textContent=`${n} shot${n>1?'s':''} from the ${spotName(hole.start.x,hole.start.z).toLowerCase()}`;return}
  hole.x=clamp(hole.x,-36,36);hole.z=clamp(hole.z,-15,75);const d=toGo(),m=spotName(hole.x,hole.z);$('big').innerHTML=s.putt?Math.round(s.total*3)+'<small> ft</small>':Math.round(s.total)+'<small> yd</small>';
  $('side').textContent=(s.putt?'':shape(s)+'. ')+(s.tree?'Off a tree. ':'')+m+', '+(surfP(hole.x,hole.z)=='green'||d<9?Math.round(d/FT)+' ft':Math.round(d/YD)+' yd')+' left'}

// a real cup: worn edge, white rim, liner lit on the far wall, dark below, and your ball in it if you made it
// with the cup drawn in the land, only a holed ball is painted, sitting down inside it
function cupIn(x,z){if(!(shot&&st=='down'&&shot.holed&&Math.hypot(shot.x-x,shot.z-z)<.2))return;const c=P(x,gv(x,z),z);if(!c)return;const rx=Math.max(2.5,c[2]*.118),ry=Math.max(1.1,rx*Math.min(.9,(CH+CY-gv(x,z))/c[3]*1.12)),[a,b]=c,r=rx*.39;X.save();X.beginPath();X.ellipse(a,b,rx*.97,ry*.97,0,0,7);X.clip();el(a+rx*.08,b+ry*.42,r*1.15,r*.95,'#00000066');const g=X.createRadialGradient(a+r*.3,b+ry*.2-r*.4,r*.1,a,b+ry*.25,r*1.1);g.addColorStop(0,'#fff');g.addColorStop(.6,'#efe8d8');g.addColorStop(1,'#9a927f');el(a,b+ry*.25,r,r,g);X.restore()}
function cup(x,z){const c=P(x,gv(x,z),z);if(!c||c[3]>70)return;const rx=Math.max(2.5,c[2]*.118),ry=Math.max(1.1,rx*Math.min(.9,CH/c[3]*1.12)),[a,b]=c,E=(dx,dy,k,f)=>{X.beginPath();X.ellipse(a+dx,b+dy,rx*k,ry*k,0,0,7);X.fillStyle=f;X.fill()};
  if(rx<4){E(0,0,1.28,'#fffdf2');E(0,ry*.14,.95,'#12261f');return}
  E(0,ry*.1,1.42,'#1f532a2e');E(0,ry*.04,1.22,'#2a5f2f55');E(0,0,1.1,'#fffef6');X.save();X.beginPath();X.ellipse(a,b,rx*.95,ry*.95,0,0,7);X.clip();
  let g=X.createLinearGradient(a-rx,0,a+rx,0);g.addColorStop(0,'#b9b6a6');g.addColorStop(.3,'#f3f0e2');g.addColorStop(.62,'#dcd8c8');g.addColorStop(1,'#8d8b7e');X.fillStyle=g;X.fillRect(a-rx,b-ry,rx*2,ry*2);
  g=X.createLinearGradient(0,b-ry*.5,0,b+ry);g.addColorStop(0,'#47443a');g.addColorStop(.35,'#16201b');g.addColorStop(1,'#080d0b');E(0,ry*.52,1,g);
  if(shot&&st=='down'&&shot.holed&&Math.hypot(shot.x-x,shot.z-z)<.2){const r=rx*.39;el(a+rx*.08,b+ry*.42,r*1.15,r*.95,'#00000066');g=X.createRadialGradient(a+r*.3,b+ry*.2-r*.4,r*.1,a,b+ry*.25,r*1.1);g.addColorStop(0,'#fff');g.addColorStop(.6,'#efe8d8');g.addColorStop(1,'#9a927f');el(a,b+ry*.25,r,r,g)}
  X.restore();X.strokeStyle='#ffffff';X.lineWidth=Math.max(1,rx*.1);X.beginPath();X.ellipse(a,b,rx*1.02,ry*1.02,0,0,7);X.stroke();X.strokeStyle='#8a877a88';X.lineWidth=Math.max(.6,rx*.05);X.beginPath();X.ellipse(a,b+ry*.03,rx*1.1,ry*1.1,0,.15,2.99);X.stroke()}
// course-only drawing
// the tee furniture: two plain wooden blocks, and a weathered post sign with the hole and par on it
// ---------- the ball as part of the 3D scene (full graphics on the course). Light graphics keeps the painted ball.
const ballR=(p,bp)=>shot.putt?clamp(p[2]*.05,2.3,5.9+4.5*(shot.cz||0)):CB<20?clamp(p[2]*.06,2.6,7):Math.max(1.3,shot.tv&&shot.tv.on?Math.min(4.5,p[2]*.13):0,6.84*(1-.80*Math.sqrt(clamp(Math.hypot(bp[0],bp[2])/Math.max(1,Math.hypot(shot.pts.at(-1)[0],shot.pts.at(-1)[2])),0,1))));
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
function teeKit(){const pt=(x,z)=>{const v=toV(x,z);return P(v[0],gv(...v),v[1])};
  for(const x of[-3.1,3.1]){const p=pt(x,2.1);if(!p||p[3]<CB*.5||p[3]>130)continue;const m=Math.max(6,p[2]),w=m*.44,h=m*.22;el(p[0]+w*.08,p[1]+h*.12,w*.62,h*.42,'#0d221c55');X.fillStyle='#1f2224';X.fillRect(p[0]-w/2,p[1]-h,w,h);X.fillStyle='#3d4245';X.fillRect(p[0]-w/2,p[1]-h-h*.32,w,h*.32);X.fillStyle='#fff4e055';X.fillRect(p[0]-w/2,p[1]-h-h*.32,w,Math.max(.8,h*.07))}
  if(hole.strokes||hole.x||hole.z)return;const p=pt(-6.4,-.6);if(!p||p[3]<CB*.3||p[3]>140)return;const m=Math.max(14,p[2]*2.1),ph=m*.85,sw=m*.9,sh=m*.56,x=p[0],y=p[1];
  el(x+m*.05,y+m*.03,m*.36,m*.08,'#0d221c55');X.fillStyle='#5a4634';X.fillRect(x-m*.045,y-ph,m*.09,ph);X.fillStyle='#3e3024';X.fillRect(x+m*.01,y-ph,m*.035,ph);
  const top=y-ph-sh*.35;X.fillStyle='#7d6448';X.fillRect(x-sw/2,top,sw,sh);X.fillStyle='#8f7656';X.fillRect(x-sw/2,top,sw,sh*.18);X.strokeStyle='#4a3828';X.lineWidth=Math.max(.6,m*.012);X.strokeRect(x-sw/2,top,sw,sh);
  X.fillStyle='#f3e6cc';X.textAlign='center';X.textBaseline='alphabetic';X.font=`700 ${Math.round(sh*.7)}px Flush,"Barlow Condensed",sans-serif`;X.fillText(String(hole.i+1),x-sw*.24,top+sh*.78);
  X.font=`600 ${Math.max(6,Math.round(sh*.25))}px Flush,"Barlow Condensed",sans-serif`;X.fillText('PAR '+hole.par,x+sw*.2,top+sh*.42);X.fillText(YDS[hole.i]+' YD',x+sw*.2,top+sh*.76)}
function drawCourse(now){
  const[px0,pz0]=pinV(),c=P(px0,gv(px0,pz0),pz0);
  drawGrid(now);if(hole.pr){for(const q of PP)cup(...toV(q.x,q.z));return}if(hole.co){if(!calm&&C3.sp&&st!='fly'){X.fillStyle='#fff3cf';C3.sp.forEach((v,i)=>{const p=P(...v);if(!p||p[3]<40||p[0]<-9||p[0]>W+9)return;const al=Math.max(0,Math.sin(now/430+i*2.3))**2*.8;if(al<.05)return;if(v[3]!==cam.z+CY){v[3]=cam.z+CY;v[4]=ridgeAt(v[0],v[2])<p[1]-1}if(v[4])return;X.globalAlpha=al;X.fillRect(p[0],p[1],Math.max(1.6,p[2]*.5),Math.max(1,p[2]*.07))});X.globalAlpha=1}if(st!='fly'||ft<.5)teeKit();return C3.cupOn&&!mem.lite?cupIn(px0,pz0):cup(px0,pz0)}
  if(!calm&&CB>20){X.fillStyle='#fff6d6';for(let i=0;i<60;i++){const o=WATER[0],a=rnd(i+11)*6.28,r=Math.sqrt(rnd(i+12))*.9,v=toV(o.x+Math.cos(a)*o.a*r,o.z+Math.sin(a)*o.b*r),p=P(v[0],0,v[1]);if(!p)continue;X.globalAlpha=Math.max(0,Math.sin(now/500+i*2.3))*.75;X.fillRect(p[0],p[1],Math.max(2,p[2]*.5),1.3)}X.globalAlpha=1}
  cup(px0,pz0)}
// Green grid over the whole putting surface. Squares run straight along your line to the flag, 3 feet each when putting.
// A bead on every side of every square slides from the high corner to the low one, faster the steeper it is.
let grid=null;
function mkGrid(){grid=null;if(!hole||CB>20)return;const s=cl=='putter'?YD:1.7,pr=hole.pr,co=hole.co,on=co?(x,z)=>sdGr(x,z)<-.06:pr?(x,z)=>sdG(x,z)<-.06:(x,z)=>inB(GREEN,x,z,-.06);
  let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;const gx=co?K.g.x:pr?-2:GREEN.x,gz=co?K.g.z:pr?33:GREEN.z,r=co?27:pr?30:Math.max(GREEN.a,GREEN.b)*1.3+2;
  for(let a=-r;a<=r;a+=.8)for(let b=-r;b<=r;b+=.8)if(on(gx+a,gz+b)){const v=toV(gx+a,gz+b);x0=Math.min(x0,v[0]);x1=Math.max(x1,v[0]);z0=Math.min(z0,v[1]);z1=Math.max(z1,v[1])}
  z0=Math.max(z0,-CB*.8);if(z1<z0)return;const i0=Math.floor(x0/s)-1,j0=Math.floor(z0/s)-1,n=Math.ceil(x1/s)+2-i0,m=Math.ceil(z1/s)+2-j0,N=[],E=[],mid=(a,b,t)=>[a.x+(b.x-a.x)*t,a.z+(b.z-a.z)*t];
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const x=(i0+i)*s,z=(j0+j)*s,w=toW(x,z);N.push({x,z,o:i>0&&j>0&&i<n-1&&j<m-1&&on(w[0],w[1]),h:ht(w[0],w[1]),y:0,g:0})}
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const k=j*n+i,A=N[k];if(!A.o)continue;A.y=gv(A.x,A.z)+.012;A.g=Math.hypot(N[k+1].h-N[k-1].h,N[k+n].h-N[k-n].h)/(2*s)}
  // rows get closer together with distance, so every 2nd, 4th and 8th one carries on furthest
  const lv=j=>{let q=0;j=Math.abs(j);if(!j)return 3;while(q<3&&!(j&1)){j>>=1;q++}return q};
  const add=(a,b,q)=>{let A=N[a],B=N[b],l=s;if(!A.o&&!B.o)return;if(!A.o||!B.o){ // stop right at the edge of the green
      const[I,O]=A.o?[A,B]:[B,A];let lo=0,hi=1;for(let i=0;i<7;i++){const t=(lo+hi)/2,p=mid(I,O,t),w=toW(p[0],p[1]);if(on(w[0],w[1]))lo=t;else hi=t}if(lo<.04)return;const p=mid(I,O,lo),w=toW(p[0],p[1]);N.push({x:p[0],z:p[1],o:1,h:ht(w[0],w[1]),y:gv(p[0],p[1])+.012,g:I.g});if(A.o)b=N.length-1;else a=N.length-1;A=N[a];B=N[b];l=s*lo}
    const k=(A.h-B.h)/l;E.push({a:k>=0?a:b,b:k>=0?b:a,v:Math.abs(k),q,f:l/s,c:Math.min(9,Math.floor(clamp(((A.g+B.g)/2-.012)/.058,0,.999)*10)),r:rnd(a*7.3+b*1.9)})};
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const k=j*n+i;if(i<n-1)add(k,k+1,lv(j0+j));if(j<m-1)add(k,k+n,-1)}
  grid={N,E,s}}
const GC=Array.from({length:10},(_,i)=>mix([[255,255,255],[255,250,214],[255,224,74],[255,168,40],[255,84,36],[240,34,24]],i/9));
function drawGrid(now){const GF=st=='fly'?1-ft/.75:1;if(!grid||st=='down'||st=='fly'&&!shot.putt||GF<=0)return;const{N,E}=grid,live=st=='ready',Q=N.map(n=>n.o?P(n.x,n.y,n.z):null),L=new Map(),B=new Map(),put=(M,k,a)=>{const v=M.get(k);v?v.push(a):M.set(k,[a])},T=now/1000;
  for(const e of E){const p=Q[e.a],q=Q[e.b];if(!p||!q||Math.max(p[0],q[0])<-9||Math.min(p[0],q[0])>W+9||Math.min(p[1],q[1])>H)continue;const f=(p[2]+q[2])/2,w=f>66?3:f>42?2:f>25?1:0;
    const gap=f*grid.s*CH/((p[3]+q[3])/2),al=e.q<0?1:clamp((gap*(1<<e.q)-2.2)/2.4,0,1),l=Math.round(al*4*(f>25?1:.62+.38*f/25));if(!l)continue;put(L,e.c*100+l*10+w,[p[0],p[1],q[0],q[1]]);
    if(live&&(e.q<0?f*grid.s>15:gap>5)){const A=N[e.a],C=N[e.b],len=Math.min(.6,.13/e.f),sp=Math.min(1.9,e.v*17/grid.s*1.1)/e.f,u=e.v<.0015?.5-len/2:calm?.4:((T*sp+e.r)%1)*(1+len)-len,u0=clamp(u,0,1),u1=clamp(u+len,0,1);if(u1-u0<.01)continue;
      const at=t=>P(A.x+(C.x-A.x)*t,A.y+(C.y-A.y)*t,A.z+(C.z-A.z)*t),a=at(u0),b=at(u1);if(a&&b)put(B,e.c*100+l*10+w,[a[0],a[1],b[0],b[1]])}}
  const run=(M,wd,al,col)=>{for(const[k,v]of M){if(!wd[k%10])continue;X.strokeStyle=col||GC[Math.floor(k/100)];X.globalAlpha=GF*al*(Math.floor(k/10)%10)/4*(M==B&&!(k%10)?.6:1);X.lineWidth=wd[k%10];X.beginPath();for(const a of v){X.moveTo(a[0],a[1]);X.lineTo(a[2],a[3])}X.stroke()}};
  X.lineCap='round';if(GP<2){run(L,[1.6,2.6,3.6,4.6],live?.2:.1,'#0d3322');run(L,[.85,1.2,1.7,2.2],live?.8:.34)}
  if(live&&!cap){run(B,[0,2,3,4.4],.2);run(B,[.75,1.05,1.5,2.1],.85,'#ffffff')}X.globalAlpha=1}
// No wind: seven real hangs, from a cloth simulation. Each picture stores where on the cloth a pixel is, which side shows and how lit it is,
// so the colour, hem, stitching and number are printed on here and follow the folds.
// prettier-ignore
const FLW=100,FLH=213,FLX=-0.1063,FLY=-0.0054,FLI=''+__A[11]+'';
// Light and strong wind: looped recordings of the same cloth being blown about.
// prettier-ignore
const FLOW=[{w:109,h:126,n:34,u:320,x:-0.0156,y:-0.0044,t:2.2,d:''+__A[12]+''},
{w:124,h:92,n:20,u:320,x:-0.0156,y:-0.0044,t:0.8,d:''+__A[13]+''}];
const HUNG={w:FLW,h:FLH,n:7,u:480,x:FLX,y:FLY,d:FLI},hangs={};for(const q of[HUNG,...FLOW]){q.i=new Image();q.i.src='data:image/webp;base64,'+q.d;q.d=''}
const cloths={};function flagSpot(S,n){S.sp=S.sp||[];if(S.sp[n])return S.sp[n];const P=S.p,N=35*24,G=new Float32Array(N),J=new Float32Array(N*4),E=new Float32Array(N),W2=S.w*2,at=(x,y)=>{const q=((n*S.h+y)*W2+x)*4;return P[q+S.w*4]&&P[q]>=8?[(P[q]-12)/243*349,P[q+1]/255*239]:null};
  for(let y=0;y<S.h-1;y++)for(let x=0;x<S.w-1;x++){const o=at(x,y);if(!o)continue;const c=Math.min(23,o[1]/10|0)*35+Math.min(34,Math.max(0,o[0])/10|0);G[c]++;const r=at(x+1,y),d=at(x,y+1);if(!r||!d)continue;const a=r[0]-o[0],cc=r[1]-o[1],b=d[0]-o[0],e=d[1]-o[1];if(Math.abs(a)+Math.abs(b)+Math.abs(cc)+Math.abs(e)>40)continue;J[c*4]+=a;J[c*4+1]+=b;J[c*4+2]+=cc;J[c*4+3]+=e;E[c]+=a*e-b*cc}
  let sg=0;for(let c=0;c<N;c++)sg+=E[c];sg=sg<0?-1:1;const ok=c=>G[c]>0&&E[c]*sg>=0;const T=[0,0,0,0];for(let c=0;c<N;c++)if(ok(c))for(let k=0;k<4;k++)T[k]+=J[c*4+k];
  const ux=-T[1],uy=-T[3],r=Math.atan2(ux,-uy),m=(Math.cos(r)*T[0]+Math.sin(r)*T[2])<0?1:0,cs=Math.cos(r),sn=Math.sin(r);let best=null;
  for(let s=158;s>=72&&!best;s-=6){const hw=s*.30+8,hh=s*.38+8;let bd=1e9;for(let cy=5;cy<240;cy+=10)for(let cx=5;cx<350;cx+=10){let good=1;for(let ty=-hh;ty<=hh&&good;ty+=6)for(let tx=-hw;tx<=hw;tx+=6){const X0=(m?-tx:tx),px=cx+cs*X0-sn*ty,py=cy+sn*X0+cs*ty;if(px<0||py<0||px>=350||py>=240||!ok(Math.min(23,py/10|0)*35+Math.min(34,px/10|0))){good=0;break}}if(!good)continue;const d=Math.hypot(cx-172,cy-126);if(d<bd){bd=d;best={x:cx,y:cy,s,r:+r.toFixed(3),m}}}}
  return S.sp[n]=best||{x:172,y:126,s:120,r:+r.toFixed(3),m}}
function cloth(on,label,flip,sp){const key=on+'|'+label+'|'+flip+(sp?'|'+[sp.x,sp.y,sp.s,sp.r,sp.m]:'');if(cloths[key])return cloths[key];const c=mk(350,240),g=c.getContext('2d',{willReadFrequently:true}),b=on?'#de2c18':'#f3ead8';g.fillStyle=b;g.fillRect(0,0,350,240);g.strokeStyle=on?'#a81b0b':'#cdbf9f';g.lineWidth=15;g.strokeRect(0,0,350,240);g.strokeStyle=on?'#ff8a70':'#a3936f';g.lineWidth=2;g.setLineDash([6,5]);g.strokeRect(14,14,322,212);g.setLineDash([]);
  if(on=='L'){g.fillStyle='#fbf7ee';g.fillRect(96,26,232,170);g.fillStyle='#d42a1c';for(const y of[82,138])g.fillRect(96,y,232,14);for(const x of[172,250])g.fillRect(x,26,14,170);g.fillStyle='#3c4a7a99';for(const y of[110,166])g.fillRect(96,y,232,4);g.fillRect(212,26,4,170);g.fillRect(290,26,4,170);g.strokeStyle='#a81b0b';g.lineWidth=8;g.strokeRect(96,26,232,170)}
  if(label){g.fillStyle=on?'#fff8ea':'#12352f';g.font='700 '+(sp?Math.round(sp.s*(String(label).length>1?.76:1)):String(label).length>1?120:158)+'px "Barlow Condensed",Impact,sans-serif';g.textAlign='center';g.textBaseline='middle';g.save();if(sp){g.translate(sp.x,sp.y);g.rotate(sp.r);if(sp.m)g.scale(-1,1)}else{g.translate(172,126);if(flip)g.scale(-1,1)}g.fillText(label,0,0);g.restore()}return cloths[key]=g.getImageData(0,0,350,240).data}
function hang(S,n,on,label,flip=0){const key=FLOW.indexOf(S)+'/'+n+(on=='L'?'L':on?'r':'w')+label+flip;if(hangs[key])return hangs[key];if(!S.i.complete||!S.i.naturalWidth)return null;const FLW=S.w,FLH=S.h;
  if(!S.p){const c=mk(FLW*2,FLH*S.n),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(S.i,0,0);S.p=g.getImageData(0,0,FLW*2,FLH*S.n).data}const hangSrc=S.p;
  const sp=S==HUNG&&label?flagSpot(S,n):null,T=cloth(on,label,sp?0:flip,sp),c=mk(FLW,FLH),g=c.getContext('2d'),im=g.createImageData(FLW,FLH),o=im.data,base=on?[222,44,24]:[243,234,216];
  for(let y=0;y<FLH;y++)for(let x=0;x<FLW;x++){const q=((n*FLH+y)*FLW*2+x)*4,al=hangSrc[q+FLW*4],k=(y*FLW+x)*4;if(!al)continue;const u=hangSrc[q],v=hangSrc[q+1],s=hangSrc[q+2],l=(s&127)/88*(s>127?.8:1),hot=Math.max(0,l-.75)*.25;
    const sl=u<8,fx=clamp((u-12)/243*349,0,348.9),fy=clamp(v/255*239,0,238.9),a=fx|0,b=fy|0,f=fx-a,h=fy-b,i=(b*350+a)*4;
    for(let m=0;m<3;m++){const t=sl?base[m]*.9:(T[i+m]*(1-f)+T[i+4+m]*f)*(1-h)+(T[i+1400+m]*(1-f)+T[i+1404+m]*f)*h;o[k+m]=t*(on?.25+.97*l:.46+.66*l)+[255,214,150][m]*hot}o[k+3]=al}
  g.putImageData(im,0,0);const L=[c];for(let i=0;i<3;i++){const p=L[i],d=mk(p.width/2,p.height/2);d.getContext('2d').drawImage(p,0,0,d.width,d.height);L.push(d)}return hangs[key]=L}
document.fonts&&document.fonts.ready.then(()=>{for(const k in hangs)delete hangs[k];for(const k in cloths)delete cloths[k]});
// x,y is the pole top and u the size. It only just stirs.
function limp(x,y,u,on,label,now,seed){const L=hang(HUNG,(seed*3+1)%7,on,label);if(!L)return;const px=u*D*FLH/480/FLH,lv=clamp(Math.floor(Math.log2(1/Math.max(px,.01))),0,3),k=calm?0:Math.sin(now/1500+seed*2.1)*.022+Math.sin(now/830+seed)*.009;
  X.save();X.translate(x,y);X.transform(u,0,k*u,u,0,0);X.imageSmoothingQuality='high';X.drawImage(L[lv],FLX,FLY,FLW/480,FLH/480);X.restore();if(u>40){X.fillStyle='#23302f';X.beginPath();X.ellipse(x,y-u*.006,u*.0125,u*.011,0,0,7);X.fill()}}
// Perfect timing and a clean, centred hit: gold rings roll off the ball
const sweet=s=>s.flush&&onBeat(s);
function pulse(q){const t=ft/1.35;if(t>.6)return;X.save();X.globalCompositeOperation='lighter';if(t<.16){const g=X.createRadialGradient(0,0,2,0,0,58*q);g.addColorStop(0,'#fff0c8');g.addColorStop(1,'#ffb94a00');X.globalAlpha=1-t/.16;X.fillStyle=g;X.beginPath();X.arc(0,0,58*q,0,7);X.fill()}
  for(const[d,w]of calm?[[0,2]]:[[0,4],[.09,2.2]]){const u=(t-d)/.48;if(u<0||u>1)continue;const e=calm?.5:1-(1-u)**3;X.globalAlpha=(1-u)*.95;X.strokeStyle='#ffd67a';X.lineWidth=w*(1-u*.6);X.beginPath();X.ellipse(0,0,(10+78*e)*q,(10+78*e)*q*.62,0,0,7);X.stroke()}X.restore()}
// In the wind: side is how much of it blows across the screen, -1 to 1. Each flag runs at its own point in the loop.
function blown(x,y,u,on,label,now,seed,side){const S=FLOW[gust<4.75?0:1],fd=side<0?-1:1,rate=(S==FLOW[0]?.8+gust*.06:.72+gust*.04)*(.94+rnd(seed+5)*.12),f=calm?3:Math.floor((now/1000*rate/S.t+rnd(seed+3))*S.n)%S.n,L=hang(S,f,on,label,fd<0?1:0);if(!L)return;
  const lv=clamp(Math.floor(Math.log2(S.u/(u*D))),0,3),sx=u*fd*clamp(.48+.56*Math.abs(side),.48,1);X.save();X.translate(x,y);X.scale(sx,u);X.imageSmoothingQuality='high';X.drawImage(L[lv],S.x,S.y,S.w/S.u,S.h/S.u);X.restore();if(u>40){X.fillStyle='#23302f';X.beginPath();X.ellipse(x,y-u*.006,u*.0125,u*.011,0,0,7);X.fill()}}
function holePin(now,pn=hole.pin){if(cap)return;const on=pn==hole.pin,v=toV(pn.x,pn.z),p=P(v[0],gv(...v),v[1]);if(!p||p[3]<2.5)return;const h=Math.max(on?34:22,(CB>40?4-1.4*(shot&&shot.az||0):2.6)*p[2])*(hole.pr?.72:1),w=Math.max(1.6,h*(hole.pr?.028:.022));const see=on?1:clamp((120-h)/40,0,1);if(h>H||!see)return;if(hole.co&&p[3]>30){const r=ridgeAt(...v);if(r<p[1]-1.5){if(r<p[1]-h*1.3)return;X.save();X.beginPath();X.rect(0,-20,W,r+20);X.clip();hole.hid=1}}X.globalAlpha=see;
  if(!(hole.co&&on&&C3.psOn&&!mem.lite)){X.strokeStyle='#12302a66';X.lineWidth=w;X.beginPath();X.moveTo(p[0],p[1]);X.lineTo(p[0]-h*.5,p[1]+h*.16);X.stroke()}if(hole.pr){X.fillStyle='#4e321e';X.fillRect(p[0]-w/2,p[1]-h,w,h);X.fillStyle='#2f1e12';X.fillRect(p[0]+w*.12,p[1]-h,w*.38,h);X.fillStyle='#7a5536';X.fillRect(p[0]-w/2,p[1]-h,w*.22,h)}else for(let k=0;k<5;k++){X.fillStyle=k&1?'#e8331a':'#fffaf0';X.fillRect(p[0]-w/2,p[1]-h*(k+1)/5,w,h/5+.5)}
  {const fo=hole.pr?'L':on,lb=hole.pr?'':pn.k;if(!gust||hole.pr&&mem.lite)limp(p[0],p[1]-h,h,fo,lb,now,pn.k||1);else blown(p[0],p[1]-h,h,fo,lb,now,pn.k||1,wind[0]/gust)}if(hole.pr){X.fillStyle='#1f2626';X.beginPath();X.ellipse(p[0],p[1]-h,Math.max(1.3,w*.85),Math.max(1,w*.6),0,0,7);X.fill()}X.globalAlpha=1;if(hole.hid){hole.hid=0;X.restore()}}
// ================= The course: nine seaside holes =================
// Each hole is drawn on its own map: x across, z up the hole from the tee, in yards (turned to metres when it is built). Heights are metres above the sea.
// h: height points [x,z,height]. fw: fairway spines [x,z,half width]. g: the green, its circles and slopes in metres. bk: bunkers [x,z,face direction,size,outline,depth].
// sea: outlines of water. st: rocks in the sea. wd: woods [x,z,radius,count,kind]. rt: where to aim when the flag is out of reach.
const NINE=[
{n:'Lookout',par:4,light:[-124,300],tip:'Downhill, bending right. The left side is wide; the right side is shorter but has the bunkers.',cw:7,roll:.35,
 h:[[0,-60,27],[0,0,27],[0,60,23],[-60,60,24],[60,40,24],[0,130,16],[10,200,12.5],[20,260,11],[-60,220,14],[85,220,15],[50,320,10],[64,366,9.5],[110,350,11],[0,360,8.5],[70,420,7],[-80,330,8]],
 fw:[[[-1,104,14],[2,165,18],[10,235,21],[33,296,18],[56,336,13]]],rt:[[8,238]],
 g:{x:64,z:366,h:9.8,c:[[-4,-3,8.6],[4,1,8.8],[-1,6,7.6]],t:[-.004,.016],b:[[-5,5,4.5,.22],[6,-4,5,-.16]]},
 bk:[[40,232,-70,1.05,0,.9],[47,262,-60,.9,1,.8],[-20,262,70,.85,2,.8],[83,352,-35,.8,0,1.15],[48,376,120,.7,2,.95]],
 m:[[-38,200,16,3],[62,250,14,2.6],[92,384,13,2.6],[30,372,12,1.8]],
 sea:[[[-320,300],[-150,312],[-95,352],[-58,398],[-10,412],[40,408],[78,418],[128,402],[190,420],[330,440],[330,900],[-320,900]]],st:[[-70,446,6,7],[-48,470,4,4],[120,452,7,9]],
 wd:[[-92,90,40,26,0],[95,110,42,30,0],[104,215,30,20,1],[-95,215,32,16,1],[125,310,26,14,1]]},
{n:'Redan',par:3,light:[112,238],tip:'The green runs away from front right to back left. Land it on the right and let the slope feed it.',cw:6,roll:.3,
 h:[[0,-40,15],[0,0,15],[0,60,10],[0,110,9],[8,176,11],[60,150,13],[50,200,12.5],[-40,120,8],[-30,190,8.5],[10,240,9],[80,60,14],[-50,40,12]],
 fw:[[[16,128,10],[18,150,11]]],rt:[],
 g:{x:6,z:177,h:11.2,c:[[8,-8,7.6],[2,-1,8.2],[-5,7,7.8]],t:[.017,-.016],b:[[11,-9,4.5,.3],[-8,10,4,-.12]]},
 bk:[[-9,163,40,1.15,0,1.5],[-24,181,75,.75,2,1.2],[24,190,-140,.75,1,.9],[30,162,-70,.6,2,.8]],
 m:[[40,172,15,2.4],[16,208,14,1.6],[-34,150,12,1.2]],
 sea:[[[-320,-80],[-70,-60],[-58,0],[-52,60],[-56,120],[-44,165],[-48,205],[-20,232],[30,244],[90,238],[160,262],[330,270],[330,700],[-320,700]]],st:[[-74,130,6,8],[-82,150,4,5],[-30,262,5,6]],
 wd:[[88,40,38,30,0],[92,130,30,24,1],[96,205,24,14,1]]},
{n:'Snake',par:5,tip:'It bends right, then left. The big bunkers cross the second shot: carry them or stay short.',cw:7,roll:.5,
 h:[[0,-50,12],[0,0,12],[0,90,11],[-70,120,14],[70,110,13],[10,180,14],[30,250,16],[95,260,18],[-50,270,15],[44,330,13],[30,390,10.5],[100,390,14],[-60,390,12],[-5,450,9.5],[-26,512,10.5],[40,510,12],[-100,500,9],[-30,570,8]],
 fw:[[[0,86,13],[2,150,17],[18,215,20],[34,268,20],[43,318,17]],[[30,384,17],[8,432,18],[-14,478,13]]],rt:[[26,246],[8,425]],
 g:{x:-26,z:512,h:10.8,c:[[-2,-6,8.4],[3,1,8.8],[-2,8,8.4]],t:[.006,.013],b:[[0,9,5,.4],[-6,-5,4.5,-.15],[7,0,4,.18]]},
 bk:[[18,346,20,1.25,0,1.2],[46,352,0,1.3,1,1.1],[69,338,-25,1.05,2,1.1],[-4,262,75,.95,2,.9],[60,236,-65,1,0,1],[-38,455,60,.9,1,.9],[-8,503,-50,.75,0,1.2],[-44,508,60,.7,2,1.1]],
 m:[[-30,200,16,2.6],[76,290,17,3.4],[60,400,16,2.8],[-56,480,14,2.6],[-6,540,14,2.4]],
 sea:[[[-330,470],[-150,486],[-112,520],[-88,566],[-40,592],[30,598],[120,584],[330,600],[330,1000],[-330,1000]]],st:[[-120,560,6,7],[-20,622,6,8]],
 wd:[[-58,120,34,34,0],[66,150,34,34,0],[-52,330,30,30,1],[104,320,30,28,0],[78,450,34,32,1],[-84,400,24,18,1],[46,545,22,14,1]]},
{n:'Cape',par:4,light:[96,436],tip:'Cut off as much of the bay as you dare. Further left is a longer carry and a shorter second.',cw:5.5,roll:.35,
 h:[[0,-50,15],[0,0,15],[40,30,14],[80,100,13],[60,170,11],[44,240,10.5],[100,250,14],[20,300,10],[60,340,12],[-20,348,9.5],[-60,388,9],[10,410,10],[120,400,13]],
 fw:[[[58,176,15],[50,232,20],[28,288,19],[-4,328,16],[-34,356,12]]],rt:[[42,232]],
 g:{x:-60,z:387,h:9.4,c:[[6,-5,8.2],[0,1,8.6],[-6,6,7.4]],t:[-.011,.013],b:[[4,6,4.5,.26],[-7,-2,4,.14]]},
 bk:[[82,226,-85,1,0,.9],[72,262,-70,1.05,1,.9],[-34,376,-110,.75,2,1.1],[-66,404,150,.7,0,1],[-48,372,0,.6,2,.9]],
 m:[[92,190,16,3],[46,342,16,2.6],[-10,392,13,2]],
 sea:[[[-330,-60],[-60,-46],[-22,-18],[-14,24],[6,66],[30,104],[38,146],[27,190],[14,232],[-8,270],[-38,300],[-64,326],[-102,350],[-114,392],[-94,430],[-48,440],[0,440],[60,452],[140,446],[330,470],[330,900],[-330,900]]],st:[[-40,120,6,8],[-62,150,5,5],[-122,372,6,7],[-30,206,4,4]],
 wd:[[108,60,32,26,0],[126,160,28,24,1],[112,310,30,26,1],[84,400,26,16,1]]},
{n:'Postage',par:3,tip:'A long way down to a small green. Take less club and mind the wind.',cw:6,roll:.35,
 h:[[0,-40,33],[0,0,33],[-40,10,32],[40,0,33],[0,45,23],[0,90,13],[0,138,11],[50,110,15],[-50,100,13],[0,175,9],[70,40,30],[-80,40,28]],
 fw:[[[0,112,8],[0,122,8]]],rt:[],
 g:{x:0,z:138,h:11.4,c:[[-2.5,-4,5.6],[2,0,6],[-1,5,5.6]],t:[.004,.02],b:[[4,4,3,.14]]},
 bk:[[-13,131,80,.7,0,1.5],[13,134,-80,.7,1,1.5],[-11,147,120,.55,2,1.3],[9,150,-140,.55,0,1.3],[1,122,0,.6,2,1.3]],
 m:[[30,140,12,2.4],[-32,146,12,2]],
 sea:[[[-330,120],[-120,128],[-70,150],[-38,176],[0,186],[42,176],[64,140],[74,100],[92,60],[150,30],[330,10],[330,700],[-330,700]]],st:[[70,190,6,8],[-60,196,6,7],[-76,180,4,4]],
 wd:[[-72,40,28,24,1],[-80,96,20,12,1]]},
{n:'Fork',par:4,tip:'Short enough to drive with a swing past full. The safe way is left of the middle bunkers.',cw:7,roll:.4,
 h:[[0,-40,9],[0,0,9.5],[0,70,8],[-50,110,9],[60,100,8],[0,160,9],[-30,210,10],[30,220,10],[0,254,12.5],[8,293,15.5],[60,291,14],[-60,281,13],[10,350,14]],
 fw:[[[-4,96,14],[-22,160,14],[-30,212,13],[-20,248,11],[2,265,10]],[[-4,96,14],[18,160,11],[27,214,9],[20,252,9],[2,265,10]]],rt:[[-29,204]],
 g:{x:8,z:293,h:15.6,c:[[-3,-5,7.6],[3,1,8],[0,6,7]],t:[0,.018],b:[[-5,3,4,.2],[5,-3,4,-.14]]},
 bk:[[0,188,10,.9,0,1],[-4,214,0,1,1,1.1],[3,238,-20,.8,2,1],[-12,283,70,.75,0,1.4],[26,285,-70,.8,2,1.4],[46,204,-80,.8,1,.9]],
 m:[[-58,180,15,2.8],[58,236,14,2.6],[-22,307,12,2]],
 sea:[[[330,-80],[90,-70],[66,-10],[60,60],[66,120],[72,180],[78,240],[70,300],[78,352],[140,400],[330,420]]],st:[[92,140,5,6],[104,160,7,9],[100,330,5,6]],
 wd:[[-70,70,36,34,0],[-82,180,30,28,1],[-70,290,30,28,0],[0,372,34,30,1]]},
{n:'Summit',par:5,light:[178,566],tip:'Uphill all the way, bending right to a green in a bowl. Every yard of climb costs you about a yard.',cw:7,roll:.5,
 h:[[0,-50,9],[0,0,9],[0,90,8.5],[-60,120,11],[60,120,10],[0,190,10],[6,255,12],[-55,270,14],[74,250,15],[36,325,15],[78,392,18],[130,340,20],[10,400,17],[112,450,20.5],[146,506,22],[200,470,23],[100,540,22],[160,570,21]],
 fw:[[[0,88,13],[-3,150,18],[2,212,20],[14,270,19],[42,330,17],[78,390,17],[112,446,15],[130,478,11]]],rt:[[3,240],[76,386]],
 g:{x:146,z:506,h:21.6,c:[[-5,-4,8.8],[3,1,9.2],[4,8,7.6]],t:[.002,.004],b:[[0,0,9,-.3],[10,-8,5,.3],[-11,7,5,.3]]},
 bk:[[38,246,-60,1.15,0,1.1],[-24,262,75,1,2,.9],[56,296,-50,.9,1,1],[46,388,60,.95,0,1],[106,398,-60,1,1,1],[122,498,70,.7,2,1.1]],
 m:[[168,500,11,3.4],[150,530,11,3.2],[126,520,10,2.6],[-40,200,16,2.8],[20,350,13,2]],
 sea:[[[330,180],[240,210],[214,270],[206,340],[214,420],[226,490],[206,560],[150,604],[60,616],[-60,604],[-330,620],[-330,1000],[330,1000]]],st:[[238,330,6,8],[246,400,5,6]],
 wd:[[-58,90,32,30,0],[64,130,32,36,0],[84,210,26,30,1],[-62,320,30,28,1],[10,450,36,34,0],[60,540,28,24,1],[-50,210,20,14,1]]},
{n:'Chasm',par:3,tip:'Cliff to cliff. The green is long, with a deep dip across the middle, so the flag decides the club.',cw:4.5,roll:.25,
 h:[[0,-40,20],[0,0,20],[-60,0,19],[60,0,21],[0,30,18.5],[0,165,16],[0,214,16.5],[-40,200,15],[44,200,17],[0,260,17],[-80,240,14],[80,250,18]],
 fw:[[[0,166,10],[0,182,10]]],rt:[],
 g:{x:0,z:212,h:16.8,c:[[0,-15,8.4],[0,-7,8.6],[0,1,8.6],[0,9,8.6],[0,16,8]],t:[0,.004],b:[],dip:1},
 bk:[[-15.5,198,90,.8,0,1.2],[-15.5,220,90,.8,1,1.2],[15.5,200,-90,.8,2,1.2],[15.5,221,-90,.8,0,1.2]],
 m:[[-34,232,13,2.2],[32,240,13,2.2]],
 sea:[[[-330,30],[-120,34],[-60,42],[-20,36],[20,40],[60,32],[120,44],[330,36],[330,150],[130,146],[70,156],[36,146],[0,150],[-36,144],[-70,156],[-130,150],[-330,158]],[[-330,262],[-120,270],[-60,280],[0,276],[70,284],[330,276],[330,700],[-330,700]]],st:[[-44,90,7,12],[52,104,6,10],[30,74,4,5],[-20,118,4,5]],
 wd:[[-70,-4,22,12,1],[74,-4,22,12,1],[82,214,20,14,1]]},
{n:'Homeward',par:5,tip:'The sea is on your left the whole way home. Long hitters can go for it over the inlet.',cw:5.5,roll:.4,
 h:[[0,-50,14],[0,0,14],[10,80,12],[60,90,14],[24,170,11],[80,200,14],[22,260,11],[70,300,14],[-6,342,11],[50,380,14],[-46,424,12],[10,440,14],[-74,476,14],[-30,520,15.5],[-120,470,11],[40,500,16]],
 fw:[[[10,86,13],[20,150,17],[25,212,20],[20,268,19],[2,324,17],[-24,378,15],[-50,428,13]]],rt:[[24,236],[-16,362]],
 g:{x:-74,z:474,h:14.2,c:[[3,-6,8.4],[0,1,9],[-3,8,8]],t:[-.008,.015],b:[[4,5,5,.3],[-6,-4,4.5,.16]]},
 bk:[[52,222,-80,1.1,0,1],[46,262,-75,1,1,.9],[4,392,-60,.95,2,1],[-26,424,-50,.8,0,1],[-54,470,-80,.8,1,1.2],[-70,492,170,.75,2,1]],
 m:[[74,240,16,3],[34,330,15,2.6],[-20,462,14,2.4],[-60,510,13,2]],
 sea:[[[-330,-80],[-60,-64],[-26,-30],[-18,20],[-12,80],[-10,140],[-6,200],[-12,252],[-34,292],[-40,326],[-58,352],[-104,360],[-96,384],[-84,404],[-108,436],[-122,470],[-120,510],[-140,560],[-330,600]]],st:[[-44,120,6,8],[-62,140,4,4],[-140,420,6,8],[-66,290,5,5]],
 wd:[[90,60,34,30,0],[98,160,28,26,1],[96,280,28,26,0],[74,390,28,24,1]],house:[-14,536]}];
// ================= The links courses: the Scottish nine and the Irish nine (hole data, same format as NINE) =================
const SCOT=[{"n":"Valley of Sin","par":4,"lk":1,"cw":6,"roll":0.3,"tip":"Wide open off the tee, with out of bounds all down the right. Anything short of the green runs back into the Valley of Sin.","h":[[0,-60,5],[0,0,5],[0,120,4.2],[-60,100,4.5],[60,100,4.8],[0,240,4],[-60,250,4.3],[60,240,4.6],[0,330,4.3],[-50,350,4],[50,360,5],[4,362,4.6],[0,430,4.5],[-100,200,2.2],[-100,380,2]],"fw":[[[0,40,30],[0,150,35],[0,250,35],[1,320,30],[-1,345,22]]],"rt":[[0,262]],"g":{"x":4,"z":362,"h":4.6,"c":[[-7,-2,10.5],[6,2,10.5],[0,9,9]],"t":[0.006,0.012],"b":[[-8,-20.5,5,-1.55],[1,-20.5,5,-1.35],[6,7,5,0.18]]},"bk":[],"m":[[-2,341,8,-1.3],[-40,180,12,1.2],[30,120,10,0.8],[-28,300,9,0.9]],"sea":[[[-330,-80],[-125,-60],[-118,100],[-122,250],[-110,380],[-80,450],[-20,495],[60,525],[330,560],[330,900],[-330,900]]],"st":[],"wd":[],"ob":[[[40,410],[44,330],[46,200],[46,60],[40,-10]]]},{"n":"Road Hole","par":4,"lk":1,"cw":6,"roll":0.35,"tip":"Drive over the left end of the sheds; out of bounds runs all down the right. The green is shallow, with a deep pot bunker in front and the road behind.","h":[[0,-60,5],[0,0,5],[-40,60,4.8],[30,60,5.2],[-30,170,4.4],[30,200,4.6],[-20,280,4.6],[60,270,4.8],[90,340,5],[50,360,4.8],[118,420,5.8],[145,440,4.6],[95,460,5.2],[160,400,4.5],[130,500,4.8],[-160,300,1.5]],"fw":[[[2,24,10],[4,88,12]],[[8,172,15],[24,222,21],[44,270,21],[68,318,17],[92,362,13],[106,386,10]]],"rt":[[40,256]],"g":{"x":118,"z":420,"h":5.8,"c":[[3.21,-10.53,7.0],[0.75,0.27,6.8],[-3.21,10.53,6.2],[-2.87,-6.86,5.8],[2.53,7.8,5.6]],"t":[0.011,0.003],"b":[[2.96,2.11,4.5,0.16],[21.18,-7.33,6,-0.6],[16.49,5.86,6,-0.6],[11.8,19.05,6,-0.6]]},"bk":[[105.2,420.7,93.1,0.42,3,3],[83.2,370.1,25.4,0.4,3,3]],"m":[[-30,120,14,1.4],[-20,230,10,1.0],[62,318,9,0.8]],"sea":[[[-330,-80],[-170,-60],[-160,200],[-150,420],[-100,560],[-40,700],[330,720],[330,900],[-330,900]]],"st":[],"wd":[],"shed":[[14,124],[31,127],[48,130]],"road":[[152.6,376.6,3],[146.7,393.1,3],[140.9,409.6,3],[135.0,426.0,3],[129.1,442.5,3],[123.3,459.0,3],[118.2,473.4,3]],"ob":[[[120.9,483.7],[129.7,459.0],[140.7,428.1],[151.7,397.1],[159.7,374.5],[112,322],[84,262],[60,205],[36,166],[-1,141],[-2,108],[14,80],[21,30],[19,-30]]]},{"n":"Postage Stamp","par":3,"lk":1,"cw":6,"roll":0.3,"tip":"A short shot to a tiny green ringed by deep pot bunkers. Short left in the Coffin bunker is the worst place to be.","h":[[0,-40,13],[0,0,13],[-30,5,12],[30,5,12],[0,45,6],[-30,60,7],[30,55,5.5],[0,95,6],[3,126,8.6],[-25,128,11.5],[28,126,5],[3,160,6],[-30,170,8.5],[35,165,4.5]],"fw":[[[0.5,99,6],[1.5,108,6]]],"rt":[],"g":{"x":3,"z":126,"h":8.6,"c":[[0,-6.5,4.4],[0.5,0,4.7],[-0.3,6.8,4.25]],"t":[-0.012,0.006],"b":[[-1.5,9,3.5,0.12]]},"bk":[[-3.6,109.6,21.8,0.38,3,3],[-7.4,127.1,96.0,0.35,3,3],[12.8,119.4,-56.3,0.34,3,3],[12.8,133.7,-127.9,0.32,3,3],[3.5,146.2,-178.5,0.32,3,3]],"m":[[-24,130,12,6.5],[-34,60,14,3.5],[30,66,12,3],[-12,86,8,1.6],[24,102,9,1.8],[30,140,9,-1.2]],"sea":[[[-330,232],[-150,236],[-60,216],[0,205],[60,196],[130,172],[200,122],[330,100],[330,900],[-330,900]]],"st":[[96,212,5,5],[150,170,6,7],[40,222,4,4]],"wd":[]},{"n":"Hogan's Alley","par":5,"lk":1,"tip":"Out of bounds all down the left. Thread the alley between the fence and the twin bunkers to get home in two, or play right of them and lay up.","cw":6,"roll":0.5,"h":[[0,-60,5],[0,0,5],[-45,80,4.5],[45,90,5.5],[2,170,5],[-45,250,4],[50,250,6],[6,300,4.5],[-40,400,4.2],[45,400,5.5],[-2,440,4.8],[-10,557,5.2],[-45,560,4.2],[35,560,5.8],[-8,620,5.5]],"fw":[[[2,60,15],[4,150,21],[6,250,26],[4,320,24],[0,390,21],[-4,450,19],[-8,505,15],[-10,535,12]]],"rt":[[17,250],[-2,450]],"g":{"x":-10,"z":557,"h":5.2,"c":[[1,-9,6.8],[-1,-1,7.2],[-2,7,6.6]],"t":[-0.004,0.004],"b":[[3,8,5,0.16],[-4,-6,4,-0.1]]},"bk":[[-4,268,0,0.5,3,3],[7,250,0,0.5,3,3],[14,428,-15,0.5,3,3],[24,446,-20,0.45,3,3],[-15,470,10,0.45,3,3],[-22,540,35,0.5,3,3],[3,541,-39,0.5,3,3]],"m":[[46,160,16,2.2],[48,330,18,2.6],[40,470,14,2],[24,600,16,2.4],[-44,200,14,1.6],[-46,420,14,1.4],[-33,40,8,1.1],[-33,110,8,1.1],[-33,180,8,1.1],[-33,250,8,1.1],[-33,320,8,1.1],[-33,390,8,1.1],[-33,460,8,1.1],[-33,530,8,1.1],[-33,600,8,1.1]],"sea":[],"st":[],"wd":[],"ob":[[[-27,-30],[-27,300],[-27,440],[-28,650]]]},{"n":"Alps","par":4,"lk":1,"tip":"Drive into the valley, then play blind over the big dune. Aim at the post, and take enough club: the deep Sahara bunker guards the front of the green.","cw":6,"roll":0.45,"h":[[0,-50,5],[0,0,5],[-45,90,5.5],[45,100,4.5],[0,170,4],[-50,230,5],[50,230,4.8],[0,262,3.8],[-60,310,7],[0,310,8],[60,310,7],[0,350,4],[-45,370,4.5],[45,370,4.5],[2,382,4.4],[0,430,5]],"fw":[[[0,60,16],[0,150,19],[1,228,18],[2,256,16]]],"rt":[[0,228]],"g":{"x":2,"z":382,"h":4.4,"c":[[-2,-5,7.8],[3,1,8.4],[-1,7,7.4]],"t":[0.002,0.004],"b":[[0,12,6,0.3],[-8,0,4,0.15]]},"bk":[[1,356,0,1.45,0,1.5],[-12,232,20,0.5,3,3],[13,252,-15,0.5,3,3],[14,392,-110,0.45,3,3]],"m":[[-48,306,13,7],[-24,308,13,7.5],[0,309,13,8],[24,307,13,7.5],[48,305,13,7],[-70,300,12,5],[70,300,12,5]],"post":[[1,309]],"sea":[[[-330,-80],[-130,-60],[-118,40],[-124,140],[-130,260],[-126,380],[-140,480],[-330,560]]],"st":[[-140,120,6,6]],"wd":[]},{"n":"Lighthouse","par":4,"lk":1,"tip":"From the rocks by the lighthouse, carry the cove to the hogback fairway. Anything off the crown runs away, and the sea is all down the left.","cw":6,"roll":0.4,"h":[[0,-40,9],[0,0,9],[30,-20,8],[60,40,6],[70,120,6],[40,190,6.5],[8,230,8],[8,300,8.6],[-30,260,3.5],[48,270,5],[-30,360,3.5],[46,360,5.2],[2,370,8],[-14,440,6.6],[20,452,6],[-10,495,6]],"fw":[[[6,175,14],[8,230,17],[8,300,17],[2,360,15],[-6,405,12],[-10,422,10]]],"rt":[[8,262]],"g":{"x":-14,"z":440,"h":6.6,"c":[[-2,-6,8],[2,1,8.6],[-1,8,7.4]],"t":[0.005,0.004],"b":[[3,6,5,0.18],[-5,-3,4,-0.12]]},"bk":[[24,295,0,0.5,3,3],[4,426,-55,0.45,3,3]],"m":[[8,245,18,1.8],[6,315,18,1.8],[30,140,12,2],[60,300,14,2.4],[50,430,14,2]],"sea":[[[-330,-80],[-60,-50],[-30,-20],[-24,8],[-26,26],[-16,40],[0,38],[18,40],[36,48],[48,80],[46,118],[32,150],[8,164],[-20,172],[-42,200],[-52,260],[-54,320],[-50,380],[-42,420],[-40,450],[-48,485],[-62,520],[-120,565],[-330,620]]],"st":[[-36,10,7,5],[-30,30,5,3],[-30,46,6,4],[-8,54,5,3],[26,56,5,2.5],[-28,152,6,3],[40,120,4,2]],"light":[-12,24],"wd":[]},{"n":"High In","par":3,"lk":1,"wd":[],"tip":"The green slopes hard from back to front, so stay below the hole. A deep pot guards the front right and another sits long left.","cw":6,"roll":0.35,"h":[[0,-40,6.4],[0,0,6.4],[-40,15,6.2],[40,10,6.6],[0,60,5.6],[2,110,5.3],[-50,95,6.6],[52,105,6.2],[-6,168,6.3],[28,160,5.8],[-40,166,6.6],[-8,196,4.2],[-2,214,1.6],[60,205,3.2],[-70,205,3.4]],"fw":[[[1,116,9],[-3,148,12]]],"rt":[],"g":{"x":-6,"z":168,"h":6.4,"c":[[-7,-1,7.2],[1,0,8.4],[8,1.5,6.6]],"t":[0.004,0.034],"b":[[-8,5,4.5,0.22],[6,-6,4,-0.12]]},"bk":[[2,157,-36,0.5,3,3],[-20,177,123,0.5,3,3],[-16,144,24,0.4,3,3]],"m":[[28,95,12,1.8],[-30,80,11,1.6],[26,150,10,1.4],[-36,138,9,1.2],[22,186,9,1.2]],"sea":[[[-330,206],[-140,206],[-70,214],[-20,210],[30,212],[100,220],[330,230],[330,700],[-330,700]]],"st":[]},{"n":"Spectacles","par":5,"lk":1,"wd":[],"tip":"A ridge with two deep pots crosses the fairway short of the green. Carry it with your second or lay up short of it; the post marks the line.","cw":6,"roll":0.45,"h":[[0,-50,5.2],[0,0,5.2],[-50,40,5.6],[50,50,5.0],[0,120,4.6],[-60,150,5.4],[60,170,5.2],[4,250,4.4],[-60,260,5.0],[64,270,4.8],[0,350,4.6],[-60,360,5.2],[60,370,5.0],[-6,470,4.6],[-8,511,4.8],[40,500,5.6],[-60,500,5.4],[-8,560,4.2]],"fw":[[[0,84,15],[2,170,18],[3,262,19],[1,335,18],[-2,400,16]],[[-5,447,14],[-7,482,11]]],"rt":[[3,268],[-2,396]],"g":{"x":-8,"z":511,"h":4.8,"c":[[-4,-6,8.2],[3,0,8.8],[-2,7,7.8]],"t":[-0.006,0.012],"b":[[5,-4,4,0.18],[-6,5,4.5,-0.12]]},"bk":[[-11,423.5,0,0.46,3,3],[-1.5,424,0,0.46,3,3],[-14,258,0,0.44,3,3],[15,274,0,0.44,3,3],[-3,302,0,0.4,3,3],[-15,322,0,0.4,3,3],[-19,496,40,0.42,3,3],[3,494,-30,0.42,3,3],[6,523,-120,0.4,3,3]],"m":[[-50,429.0,6.2,1.55],[-42,429.32,6.2,1.55],[-34,429.64,6.2,1.55],[-26,429.96,6.2,1.55],[-18,430.28,6.2,1.55],[-10,430.6,6.2,1.55],[-2,430.92,6.2,1.55],[6,431.24,6.2,1.55],[14,431.56,6.2,1.55],[22,431.88,6.2,1.55],[30,432.2,6.2,1.55],[38,432.52,6.2,1.55],[46,432.84,6.2,1.55],[-40,200,14,1.6],[44,230,13,1.8],[-44,330,12,1.6],[40,380,12,1.5],[-34,520,11,1.6],[28,540,11,1.4]],"post":[[-6,433]],"sea":[[[330,-120],[190,-90],[176,120],[184,330],[196,520],[214,680],[330,720]]],"st":[]},{"n":"Burn","par":4,"lk":1,"wd":[],"tip":"The burn crosses the fairway twice, past the drive and again just short of the green. Out of bounds runs all the way down the left.","cw":5,"roll":0.4,"h":[[0,-50,3.6],[0,0,3.6],[-45,40,3.8],[45,40,3.6],[0,120,3.4],[-50,150,3.8],[50,160,3.4],[-2,240,3.2],[-50,250,3.6],[50,260,3.0],[-40,326,1.9],[0,330,1.8],[40,338,1.8],[-6,375,2.5],[30,380,2.2],[-50,380,2.8],[62,372,1.8],[0,420,1.8],[40,412,1.8],[-40,424,1.9],[-4,455,3.3],[30,468,3.4],[-40,468,3.4],[18,515,4.2],[-10,522,4.0],[-120,300,2.0],[-120,450,2.0],[-4,300,2.6],[-4,350,2.3],[-4,400,2.4],[-4,438,2.4]],"fw":[[[0,82,16],[-1,170,19],[-3,268,20],[-2,300,15]],[[-1,352,15],[-3,384,15],[-4,404,12]],[[-4,433,11],[-4,441,12]]],"rt":[[-3,255]],"g":{"x":-4,"z":455,"h":3.3,"c":[[-6,-2,8.0],[2,0,8.8],[7,3,6.8]],"t":[0.004,0.009],"b":[[-6,5,4.5,0.2],[6,-4,4,-0.1]]},"bk":[[-18,262,0,0.44,3,3],[14,286,0,0.44,3,3],[-21,450,70,0.42,3,3],[15,461,-80,0.42,3,3]],"m":[[-34,200,13,1.4],[34,230,12,1.3],[-30,380,11,1.2],[36,470,11,1.4],[-34,476,10,1.3]],"ob":[[[-47,20],[-49,150],[-51,300],[-52,420],[-47,520]]],"burn":[[[-112.8,302.4],[-84.8,312.4],[-56.7,321.4],[-30.6,328.7],[-6.5,332.7],[15.2,337.6],[32.7,345.1],[46.1,355.7],[53.6,368.8],[55.5,383.8],[51.8,397.8],[42.6,407.9],[27.2,414.4],[7.7,418.3],[-12.1,419.3],[-34.3,420.3],[-58.5,424.6],[-84.7,431.6],[-112.7,439.6],[-111.3,444.4],[-83.3,436.4],[-57.5,429.4],[-33.7,425.7],[-11.9,424.7],[8.3,423.7],[28.8,419.6],[45.4,412.1],[56.2,400.2],[60.5,384.2],[58.4,367.2],[49.9,352.3],[35.3,340.9],[16.8,332.4],[-5.5,327.3],[-29.4,323.3],[-55.3,316.6],[-83.2,307.6],[-111.2,297.6]]],"house":[18,515],"sea":[],"st":[]}];
const IRISH=[{"n":"Dunes","par":4,"lk":1,"cw":6,"roll":0.5,"tip":"The fairway runs down a valley between the dunes. Keep it in the middle: the fescue on the slopes is no place to be.","h":[[0,-50,7],[0,0,7],[-40,60,6],[40,60,6],[0,150,5],[-40,200,5],[40,210,4.5],[0,280,4],[-30,340,4.5],[30,340,4],[-8,400,4.6],[0,450,6],[120,150,3],[120,350,3]],"fw":[[[0,70,15],[2,160,19],[0,250,20],[-4,320,16],[-7,370,11]]],"rt":[[1,265]],"g":{"x":-8,"z":400,"h":4.6,"c":[[-2,-6,7.8],[3,1,8.4],[-1,8,7.2]],"t":[0.004,0.01],"b":[[5,4,4.5,0.2],[-6,-4,4,-0.12]]},"bk":[[-17,268,30,0.6,3,3],[19,300,-25,0.56,3,3],[-22,388,70,0.52,3,3],[8,382,-60,0.52,3,3],[-48,170,60,1.0,1,1.0],[50,230,-70,0.9,0,1.0]],"m":[[-58,90,18,11],[-60,150,20,14],[-56,215,19,12],[-55,280,18,13],[-48,345,16,11],[-38,420,16,12],[58,100,18,10],[60,170,20,13],[58,245,18,11],[52,310,17,12],[42,375,15,10],[20,440,16,11],[-10,450,16,10]],"sea":[[[330,-80],[150,-60],[118,60],[124,200],[118,330],[130,460],[330,520]]],"st":[[130,250,6,7],[140,400,5,6]],"wd":[]},{"n":"Klondyke","par":5,"lk":1,"cw":6,"roll":0.5,"tip":"Drive into the valley, then play blind over the Klondyke dune. Aim at the post on top; the fairway runs on to the green behind it.","h":[[0,-50,6],[0,0,6],[-40,80,5.5],[40,90,5],[0,170,4.5],[-40,230,5],[40,240,4.5],[0,290,4.2],[0,320,4.5],[0,400,4],[-40,420,4.5],[40,430,4],[3,488,4.4],[0,545,6]],"fw":[[[0,70,15],[1,170,20],[0,250,21],[0,300,15]],[[1,385,15],[2,430,17],[3,468,11]]],"rt":[[0,255],[1,415]],"g":{"x":3,"z":488,"h":4.4,"c":[[-2,-6,8.2],[3,1,8.8],[-1,8,7.6]],"t":[0.002,0.008],"b":[[-5,4,5,0.22],[6,-3,4,-0.15]]},"bk":[[-16,245,20,0.6,3,3],[17,275,-20,0.56,3,3],[-14,445,40,0.52,3,3],[16,476,-70,0.52,3,3],[-28,345,15,1.0,1,1.1]],"m":[[-40,356,13,10],[-14,358,13,11],[12,357,13,11],[36,355,13,10],[-64,350,12,8],[60,352,12,8],[-62,140,18,10],[-60,230,18,11],[62,150,18,9],[60,240,18,10],[-55,440,16,10],[55,450,16,9],[10,545,18,10]],"post":[[1,358]],"sea":[[[-330,-80],[-150,-60],[-122,100],[-128,260],[-120,420],[-140,560],[-330,620]]],"st":[[-140,300,6,7]],"wd":[]},{"n":"Dell","par":3,"lk":1,"cw":6,"roll":0.35,"tip":"The green hides in a hollow between two dunes. Aim over the white stone; the back dune stops a ball that runs long.","h":[[0,-40,6],[0,0,6],[-30,40,5.5],[30,40,5],[0,90,4.5],[0,150,3.6],[-40,150,4],[40,150,4],[0,210,4.5]],"fw":[[[0,60,8],[0,95,9]]],"rt":[],"g":{"x":0,"z":148,"h":3.6,"c":[[-9,-1,5.6],[0,0,7],[9,1,5.6],[-2,6,5.4],[3,-5,5]],"t":[0.003,-0.006],"b":[[0,1,8,0.12]]},"bk":[[-15,146,90,0.45,3,3],[15,151,-90,0.45,3,3]],"m":[[-36,127,10,9],[-18,128,9,9.5],[0,129,9,10],[18,128,9,9.5],[36,127,10,9],[-36,169,10,9],[-18,170,9,10],[0,171,9,10.5],[18,170,9,10],[36,169,10,9],[-48,150,10,6],[48,150,10,6]],"stone":[[0,129,1.8]],"sea":[[[-330,250],[-100,262],[0,268],[120,258],[330,250],[330,900],[-330,900]]],"st":[[60,280,6,7]],"wd":[]},{"n":"Cliff Edge","par":4,"lk":1,"tip":"Downhill all the way along the clifftop. Favour the dunes on the right; the Atlantic takes anything left, and the green sits right on the edge.","cw":5,"roll":0.55,"h":[[0,-50,30],[0,0,30],[40,-20,31],[-30,20,27],[50,80,30],[0,110,25],[-25,150,22],[45,170,24],[5,200,20],[-20,250,17],[40,260,19],[0,300,14.5],[-15,350,12],[35,350,15],[-12,395,10.5],[-8,425,10],[30,420,13],[-10,470,9]],"fw":[[[6,150,11],[8,215,13],[2,265,12],[-6,320,12],[-10,370,11],[-10,392,10]]],"rt":[[4,262]],"g":{"x":-10,"z":420,"h":10.2,"c":[[1,-6,7.6],[-1,1,8.2],[2,7,7]],"t":[-0.006,-0.004],"b":[[4,4,4.5,0.2],[-4,-4,4,-0.12]]},"bk":[[18,280,-20,0.64,3,3],[6,404,0,0.5,3,3],[18,425,-90,0.9,1,1.2]],"m":[[55,120,16,5],[60,210,16,6],[58,300,15,6.5],[42,380,13,5],[38,450,14,6],[-30,90,10,1.5]],"sea":[[[-330,-60],[-70,-40],[-44,20],[-38,90],[-36,150],[-28,210],[-27,260],[-28,310],[-32,360],[-30,400],[-28,430],[-36,460],[-60,500],[-330,560]]],"st":[[-50,200,6,5],[-56,330,7,6],[-46,440,6,5],[-70,120,5,4]],"wd":[]},{"n":"Mountain View","par":4,"lk":1,"tip":"A blind drive over the dunes: aim at the post. From the top the green is far below, with the mountains across the bay.","cw":6,"roll":0.5,"h":[[0,-50,10],[0,0,10],[-40,60,10],[40,60,10],[0,100,10],[0,200,12.5],[-50,210,12.5],[50,210,12.5],[0,280,12.5],[-40,300,13],[40,300,13],[0,340,10],[-30,380,7],[30,380,7],[-4,428,5.5],[0,470,4]],"fw":[[[0,60,13],[0,95,14]],[[0,190,13],[2,245,14],[2,290,13],[-2,340,12],[-4,395,10],[-4,410,9]]],"rt":[[2,262]],"g":{"x":-4,"z":428,"h":5.6,"c":[[0,-6,7.8],[2,1,8.4],[-2,7,7.2]],"t":[0.003,0.006],"b":[[-4,5,4.5,0.2],[5,-3,4,-0.14]]},"bk":[[-14,262,20,0.64,3,3],[16,285,-20,0.64,3,3],[-12,412,40,0.5,3,3],[14,420,-60,0.5,3,3],[3,385,0,0.5,3,3]],"m":[[-50,140,14,10],[-25,148,13,12],[0,150,13,12.5],[25,148,13,12],[50,142,14,10],[-75,360,16,6],[75,360,16,6]],"post":[[1,152]],"sea":[[[-330,450],[-90,452],[-50,470],[0,478],[50,470],[90,455],[330,450],[330,1200],[-330,1200]]],"st":[[60,500,6,5]],"mtn":[[-500,2600,420],[900,2900,360]],"wd":[]},{"n":"Calamity","par":3,"lk":1,"tip":"All carry over the chasm to a green on the ledge. Short and left is the safe miss; anything right falls away into the hollow.","cw":5,"roll":0.4,"h":[[0,-40,20],[0,0,20],[-30,20,19],[30,10,19],[0,40,15],[-38,90,16],[-40,130,16],[-32,170,16],[0,90,5],[6,130,2.5],[30,110,3],[30,160,2],[55,190,3],[-5,212,17.5],[45,230,4],[-12,250,16],[-50,230,15],[-6,160,8],[24,214,12],[10,185,9]],"fw":[[[-34,140,10],[-26,178,9]]],"rt":[],"g":{"x":-4,"z":212,"h":17.5,"c":[[-2,-5,7],[2,1,7.6],[-1,6,6.6]],"t":[0.008,0.006],"b":[[-4,4,4,0.18]]},"bk":[[-18,200,60,0.59,3,3],[8,228,-150,0.59,3,3]],"m":[[12,125,18,-3],[-45,240,13,3],[25,252,12,3]],"sea":[],"st":[],"wd":[]},{"n":"White Rocks","par":4,"lk":1,"wd":[],"wr":1,"tip":"The beach cuts into the inside of the dogleg. The more of it you carry, the shorter the pitch to a green on the cliff edge above the sand.","cw":6,"roll":0.4,"h":[[0,-40,9],[0,0,9],[-40,60,9.5],[25,60,8.5],[0,160,8.4],[-45,200,10],[20,220,8.2],[10,280,8.4],[-30,300,10],[60,300,8.3],[100,300,8.2],[148,322,8.4],[110,360,9],[160,380,8.5],[-20,360,11],[60,360,9.5]],"fw":[[[0,90,14],[4,170,16],[10,235,18],[24,268,18],[55,290,15],[90,302,13],[125,314,11]]],"rt":[[8,238]],"g":{"x":148,"z":322,"h":8.4,"c":[[-5,-3,7.8],[1,1,8.6],[6,4,7]],"t":[0.008,0.003],"b":[[-4,4,4.5,0.18],[5,-4,4,-0.14]]},"bk":[[-16,262,70,0.5,3,1.9],[60,278,80,0.5,3,1.9],[143,300,20,0.5,3,1.9],[136,340,120,0.5,3,1.9]],"m":[[-40,200,18,4],[-25,330,18,5],[70,360,16,3.5],[125,375,14,3],[-20,110,14,2.5]],"sea":[[[45,-80],[42,60],[48,150],[60,215],[80,248],[110,266],[140,280],[170,292],[180,320],[176,360],[200,420],[330,430],[330,-80]]],"st":[[72,190,6,4],[96,236,5,3],[150,262,6,4],[192,302,5,3],[198,362,6,5],[60,40,5,3]]},{"n":"Headland","par":5,"lk":1,"wd":[],"tip":"Cliffs and the Atlantic all down the left. Hug the edge for the best line, but anything pulled is gone.","cw":5,"roll":0.5,"h":[[0,-40,30],[0,0,30],[40,100,29.5],[0,200,28.5],[45,250,29.5],[-5,330,27.5],[45,380,28.5],[-10,450,27.5],[40,480,28.5],[-14,520,27.2],[30,560,28],[-55,585,27],[85,300,32],[90,500,31],[-20,100,29.5]],"fw":[[[2,90,14],[6,180,17],[5,265,18],[0,340,15],[-4,420,16],[-8,470,13]]],"rt":[[5,265],[-4,440]],"g":{"x":-14,"z":520,"h":27.2,"c":[[-2,-6,8],[3,1,8.6],[-1,8,7.2]],"t":[-0.008,0.006],"b":[[4,5,4.5,0.2],[-5,-3,4,-0.14]]},"bk":[[28,262,-10,0.55,3,1.95],[22,432,-20,0.55,3,1.9],[4,506,-60,0.55,3,1.95]],"m":[[50,150,18,2.5],[55,330,18,3],[50,480,16,2.5],[25,545,12,1.8]],"sea":[[[-330,-80],[-40,-60],[-30,20],[-36,100],[-30,180],[-40,260],[-34,340],[-42,420],[-38,500],[-50,545],[-80,575],[-75,610],[-40,620],[0,612],[60,620],[330,640],[330,1000],[-330,1000]]],"st":[[-50,120,7,8],[-48,300,6,7],[-56,470,7,9],[-95,600,6,8]],"light":[-60,590]},{"n":"Clubhouse","par":4,"lk":1,"wd":[],"tip":"Drive down into the valley, then play up into the amphitheatre of dunes. The green is higher than it looks, so take an extra club.","cw":6,"roll":0.4,"h":[[0,-40,12],[0,0,12],[-40,60,11],[40,60,11],[0,150,7],[0,240,4.2],[-40,250,5],[40,260,5],[0,320,5.5],[0,370,7.5],[4,420,9.2],[-40,400,10],[45,400,10],[2,480,9.5],[-50,320,7],[55,330,7],[4,495,10]],"fw":[[[0,80,14],[0,170,18],[0,260,20],[2,330,15],[3,385,12]]],"rt":[[0,260]],"g":{"x":4,"z":420,"h":9.2,"c":[[-3,-5,8.4],[2,1,9],[0,8,7.6]],"t":[0.002,0.012],"b":[[-5,5,4.5,0.2],[5,-3,4,-0.15]]},"bk":[[-17,245,0,0.55,3,1.9],[22,292,0,0.55,3,1.9],[-15,406,60,0.55,3,1.95],[20,412,-70,0.55,3,1.9]],"m":[[-55,150,20,6],[55,180,20,5],[-60,300,20,5],[60,300,20,5],[-42,415,24,7],[48,415,24,7],[-46,462,26,8],[52,462,26,8],[-36,385,14,4],[42,382,14,4]],"sea":[],"st":[],"house":[4,492]}];
// ================= Three courses: Seaside, bi and the two links courses. NINE always holds the nine holes being played =================
// Each course keeps its own round in progress, records, weekly round and leaderboard. Seaside, bi keeps its old save keys
// (co, cn, cb, cr, wk and the w<week> board), so nobody's round or records change.
const COURSES={sea:{n:'Seaside, bi',s:'Seaside, bi',sub:'Nine holes by the sea',h:NINE.slice(),blurb:'Nine holes by the sea. Fewest shots wins.',wk:'same pins for everyone, no wind'},
  sc:{n:'Scottish Links',s:'Scottish',sub:'Links after the Scottish classics',h:SCOT,blurb:'Nine links holes after the Scottish classics. Fewest shots wins.',wk:'same pins and wind for everyone',seed:1},
  ir:{n:'Irish Links',s:'Irish',sub:'Links among the Irish dunes and cliffs',h:IRISH,blurb:'Nine links holes among the Irish dunes and cliffs. Fewest shots wins.',wk:'same pins and wind for everyone',seed:2}};
let CO='sea';
const coKey=(c=CO)=>c=='sea'?'co':'co_'+c,wkKey=(c=CO)=>c=='sea'?'wk':'wk_'+c,wkS=()=>mem[wkKey()],cSeed=()=>COURSES[CO].seed||0,
  wkBoard=(c,n)=>c=='sea'?'w'+n:'w'+c+n,parOf=c=>COURSES[c].h.reduce((a,h)=>a+h.par,0),COS=()=>['sea','sc','ir'].filter(c=>COURSES[c].h.length==9);
function yards(){YDS.length=0;for(const h of NINE){const p=[[0,0],...h.rt,[h.g.x,h.g.z]];let d=0;for(let i=1;i<p.length;i++)d+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);YDS.push(Math.round(d))}PAR=NINE.reduce((a,h)=>a+h.par,0)}
function ydsOf(c){let t=0;for(const h of COURSES[c].h){const p=[[0,0],...h.rt,[h.g.x,h.g.z]];for(let i=1;i<p.length;i++)t+=Math.round(Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]))}return t}
// switch the nine holes being played; the next hole is built afresh
function setCourse(c){if(!COURSES[c]||COURSES[c].h.length!=9)c='sea';if(c==CO&&NINE.length==9)return;const was=CO;CO=c;if((was=='sea')!=(c=='sea')&&C3.ok&&C3.g)sheetUp();NINE.length=0;NINE.push(...COURSES[c].h);yards();COURSE=COURSES[c].n;
  K=null;for(const k in PREP)delete PREP[k];prepWant=null;if(C3.hole){C3.hole=null;C3.key=''}}
// records: rounds played, best and the last twenty, for each course
function recN(c=CO){return c=='sea'?mem.cn:((mem.rec||{})[c]||{}).n}
function recB(c=CO){return c=='sea'?mem.cb:((mem.rec||{})[c]||{}).b}
function recAdd(T){if(CO=='sea'){mem.cn=(mem.cn||0)+1;hole.best=!mem.cb||T<mem.cb;if(hole.best)mem.cb=T;mem.cr=(mem.cr||[]).concat([T]).slice(-20);return}
  const R_=mem.rec=mem.rec||{},r=R_[CO]=R_[CO]||{};r.n=(r.n||0)+1;hole.best=!r.b||T<r.b;if(hole.best)r.b=T;r.r=(r.r||[]).concat([T]).slice(-20)}
// the weekly round on the links has wind, but everyone gets the same wind on the same hole and the same gust on the same shot
function wkWind(){const n=wkNum(),r=j=>rnd(n*31.7+hole.i*7.3+cSeed()*500+j),v=4.6+2.4*r(1),a=r(2)*6.283;wind=[v*Math.sin(a),v*Math.cos(a)];hw=wind;gust=v;
  $('wind').hidden=false;$('arrow').style.transform=`rotate(${a}rad)`;$('kmh').textContent=Math.round(v*3.6)+' km/h';hole.wb=[v,a,Math.floor(999*r(3))];lkGust();if(hole)windView()}
// picking a course, for a round or for the weekly challenge
function pickCourse(m){shut();if(COS().length<2){if(hole)leaveHole();return m=='w'?enterWeekly('sea'):enterCourse('sea')}const sc=$('sc9'),W=m=='w',n=wkNum();sc.dataset.lb=1;delete sc.dataset.sg;
  const row=c=>{const C=COURSES[c],par=parOf(c);let st='';
    if(W){const w=mem[wkKey(c)];if(w&&w.n==n)st=w.co&&w.co.sc.length&&w.co.i<=8&&!w.co.end?'Through '+w.co.sc.length:w.best?'Your best '+w.best+' ('+parTxt(w.best-par)+')':''}
    else{const r=mem[coKey(c)];st=r&&r.sc.length&&r.i<=8&&!r.end?'Through '+r.sc.length:recB(c)?'Best '+recB(c)+' ('+parTxt(recB(c)-par)+')':''}
    return`<button class="cp" data-a="cp-${m}-${c}"><b>${C.n}</b><small>Par ${par} · ${ydsOf(c).toLocaleString('en-CA')} yd${st?' · '+st:''}</small></button>`};
  sc.innerHTML=`<h3>${W?'Weekly challenge':'9 holes'}</h3><h2>Pick a course${W?`<span>${wkRange(n)}</span>`:''}</h2><div class="cps">${COS().map(row).join('')}</div>`+
    `<p class="lbs">${W?`Each course has its own weekly round and leaderboard. ${wkLeft(n)}.`:'Each course keeps its own round and best score.'}</p><div><button data-a="lb-x">Close</button></div>`;sc.hidden=false}
// the links pictures go on the sprite sheet only while a links course is played (see sheet())
function sheetUp(){const g=C3.g;g.activeTexture(g.TEXTURE0+5);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,sheet());g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.generateMipmap(g.TEXTURE_2D)}

let K=null; // the hole being played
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
// --- drawing the course: ground, sea and trees in 3D, so hills really hide what is behind them
const C3={ok:false,key:''},SPR=[]; // SPR: where each picture sits on the sheet, and its width for a height of 1
function sheet(){SPR.length=0;const c=mk(1024,1024),g=c.getContext('2d'),add=(im,x,y,w,h,r)=>{g.drawImage(im,x,y,w,h);SPR.push([(x+.5)/1024,(y+.5)/1024,(w-1)/1024,(h-1)/1024,r])};
  for(let i=0;i<6;i++)add(spr[i][0],4+(i%4)*254,4+(i>>2)*310,240,300,.8);{const f=mk(90,60),q=f.getContext('2d');q.drawImage(fes,0,0);q.globalCompositeOperation='source-atop';q.fillStyle='#5a5a2c66';q.fillRect(0,0,90,60);add(f,520,320,180,120,1.5)}
  // a lighthouse
  {const l=mk(120,300),q=l.getContext('2d');let m=q.createLinearGradient(34,0,86,0);m.addColorStop(0,'#b9aca0');m.addColorStop(.55,'#fff6e6');m.addColorStop(1,'#ffe2b4');const w=y=>15+(y-70)/230*13;const band=(a,b,f)=>{q.beginPath();q.moveTo(60-w(a),a);q.lineTo(60+w(a),a);q.lineTo(60+w(b),b);q.lineTo(60-w(b),b);q.fillStyle=f;q.fill()};band(70,296,m);m=q.createLinearGradient(34,0,86,0);m.addColorStop(0,'#8c2415');m.addColorStop(.6,'#e0432a');m.addColorStop(1,'#ff7a52');band(104,146,m);band(196,238,m);
    q.fillStyle='#2b3432';q.fillRect(38,62,44,9);q.fillRect(46,36,28,27);q.fillStyle='#ffe7a0';q.fillRect(49,40,22,20);q.fillStyle='#fffbe6';q.fillRect(55,42,10,16);q.fillStyle='#8c2415';q.beginPath();q.moveTo(42,37);q.quadraticCurveTo(60,8,78,37);q.fill();q.fillStyle='#2b3432';q.fillRect(58.500,6,3,12);for(let x=38;x<83;x+=6)q.fillRect(x,54,1.500,10);q.fillRect(37,53,46,1.500);q.fillStyle='#5f4a3c';q.fillRect(54,268,12,28);for(const y of[120,168,214]){q.fillStyle='#4b5a5c';q.fillRect(57,y,7,11)}add(l,708,320,120,300,.4)}
  add(house,4,640,300,150,2);
  // links pictures. They are only painted on the sheet while a links course is being played, so Seaside, bi's trees, house and
  // lighthouse sample exactly the same texels (mipmaps included) as before; their places on the sheet are kept either way.
  const addL=(im,x,y,w,h,r)=>{if(typeof CO!='undefined'&&CO!='sea'||window.__lkSheet)g.drawImage(im,x,y,w,h);SPR.push([(x+.5)/1024,(y+.5)/1024,(w-1)/1024,(h-1)/1024,r])};
  // 9: a marker post for blind shots, 10: a white out-of-bounds stake, 11: a long railway shed,
  // 12: a marker stone, 13: hills far across the water
  {const c=mk(16,160),q=c.getContext('2d'),m=q.createLinearGradient(4,0,12,0);m.addColorStop(0,'#cdc6b9');m.addColorStop(.45,'#fffdf6');m.addColorStop(1,'#e2dbcd');q.fillStyle=m;q.fillRect(4,6,8,154);
    q.fillStyle='#e8331a';q.fillRect(4,26,8,22);q.fillStyle='#1d2522';q.fillRect(4,6,8,20);q.fillStyle='#00000026';q.fillRect(10,6,2,154);addL(c,880,352,16,160,.1)}
  {const c=mk(12,60),q=c.getContext('2d');q.fillStyle='#fffdf6';q.fillRect(3,3,6,57);q.fillStyle='#d9d1c3';q.fillRect(7,3,2,57);q.fillStyle='#bfb6a6';q.fillRect(3,3,6,2);addL(c,944,352,12,60,.2)}
  {const c=mk(300,122),q=c.getContext('2d');q.fillStyle='#262d2a';q.beginPath();q.moveTo(2,44);q.lineTo(22,16);q.lineTo(278,16);q.lineTo(298,44);q.fill();
    q.fillStyle='#3b4541';q.fillRect(22,16,256,4);for(let x=26;x<278;x+=9){q.fillStyle='#ffffff10';q.fillRect(x,20,2,22)}
    let m=q.createLinearGradient(0,44,0,121);m.addColorStop(0,'#2b4433');m.addColorStop(1,'#233a2b');q.fillStyle=m;q.fillRect(6,44,288,77);
    for(let x=8;x<292;x+=6){q.fillStyle=x%12?'#ffffff0d':'#00000022';q.fillRect(x,44,1.5,77)}q.fillStyle='#00000040';q.fillRect(6,44,288,5);
    for(const x of[30,92,168,232]){q.fillStyle='#17221c';q.fillRect(x,64,26,20);q.fillStyle='#9aa89c';q.fillRect(x+12,64,2,20);q.fillRect(x,73,26,2)}
    for(const x of[126,262]){q.fillStyle='#1a2a20';q.fillRect(x,70,22,51);q.fillStyle='#ffffff14';q.fillRect(x+10,70,2,51)}
    q.fillStyle='#00000030';q.fillRect(6,116,288,5);addL(c,352,656,300,122,2.46)}
  {const c=mk(120,80),q=c.getContext('2d'),m=q.createRadialGradient(46,30,6,60,48,62);m.addColorStop(0,'#fbf8ef');m.addColorStop(.6,'#ddd8cc');m.addColorStop(1,'#a9a397');q.fillStyle=m;
    q.beginPath();q.moveTo(8,78);q.bezierCurveTo(4,40,30,8,62,8);q.bezierCurveTo(96,8,116,44,112,78);q.fill();q.strokeStyle='#8f897c88';q.lineWidth=1.4;q.beginPath();q.moveTo(40,30);q.lineTo(52,46);q.lineTo(48,62);q.moveTo(78,24);q.lineTo(86,40);q.stroke();
    q.fillStyle='#4e5a3a66';q.fillRect(6,72,108,8);addL(c,880,560,120,80,1.5)}
  {const c=mk(1000,180),q=c.getContext('2d'),ridge=(b,a,f,p)=>{const y=x=>b-a*(.55*Math.exp(-(((x-p[0])/p[1])**2))+.75*Math.exp(-(((x-p[2])/p[3])**2))+.45*Math.exp(-(((x-p[4])/p[5])**2)))-a*.08*Math.sin(x*.031+b)-a*.05*Math.sin(x*.083);q.fillStyle=f;q.beginPath();q.moveTo(0,180);for(let x=0;x<=1000;x+=4)q.lineTo(x,y(x));q.lineTo(1000,180);q.fill()};
    ridge(150,120,'#a7b3bd',[240,150,560,120,830,140]);ridge(165,92,'#8a9aa6',[120,110,430,150,700,110]);ridge(176,52,'#76878f',[330,170,620,200,900,150]);
    const m=q.createLinearGradient(0,60,0,180);m.addColorStop(0,'#ffffff00');m.addColorStop(1,'#d8cfc0aa');q.globalCompositeOperation='source-atop';q.fillStyle=m;q.fillRect(0,0,1000,180);addL(c,4,832,1000,180,5.56)}
  return c}
const GLN=`uniform vec4 fr,cam,m;uniform vec3 v;`,GLV=`vec4 put(vec2 p,float y,vec2 o){vec2 a=p-fr.xy;float x=a.x*fr.z-a.y*fr.w,z=a.x*fr.w+a.y*fr.z,d=z-cam.y;y-=cam.w;y=mix(y,min(y,0.),smoothstep(-.25,-1.4,z));vq=vec2(x-cam.x,d);return vec4((x+o.x-cam.x)*1.9*v.y/v.x,.28*d-1.9*(cam.z-y-o.y),1.0004*d-1.6003,d);}`;
function initC(){if(C3.c)return;const c=C3.c=mk(4,4),g=c.getContext('webgl2',{alpha:true,antialias:!mem.lite,preserveDrawingBuffer:true,powerPreference:'high-performance'});if(!g)return;
  try{const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,'#version 300 es\n'+(mem.lite?'#define LITE\n':'')+s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o},prog=(a,b,at,un)=>{const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,a));g.attachShader(p,sh(g.FRAGMENT_SHADER,b));at.forEach((n,i)=>g.bindAttribLocation(p,i,n));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));const U={};for(const n of un.split(' '))U[n]=g.getUniformLocation(p,n);return{p,U}};
    C3.land=prog(`in vec3 p;out vec2 w;out float ht;out vec2 vq;${GLN}${GLV}
void main(){w=p.xz;ht=p.y;if(m.w>0.){vq=vec2(0.,200.);gl_Position=vec4((p.x-m.x)*m.z*2./v.x,1.-2.*(v.z-(p.z-m.y)*m.z)/v.y,-p.y*.005,1.);return;}gl_Position=put(p.xz,p.y,vec2(0.));}`,`precision highp float;in vec2 w;in float ht;in vec2 vq;uniform sampler2D S,F,M,N,Q;uniform float map,sun,lk,wr;uniform vec4 fr,box,far,sh,cp,ps,cam,PT[48];uniform vec2 sw,pnw;out vec4 o;
uniform vec2 bnd;
vec3 band(vec3 c,float al,float d){if(bnd.x<1.)return c;float t=((bnd.x-gl_FragCoord.y)/bnd.x-.36)/.64;if(t<0.)return c;float ha=t<.07?mix(.69,.345,t/.07):t<.3?mix(.345,.078,(t-.07)/.23):t<.6?mix(.078,0.,(t-.3)/.3):0.;c=mix(c,vec3(1.,.80,.49)*al,ha*smoothstep(60.,170.,d));if(t>.6){float k=(t-.6)/.4;c=mix(c,mix(vec3(1.,.81,.48),vec3(.06,.18,.165),k)*al,k*.25);}return c;}
float e(float x){float f=max(fwidth(x)*.8,.012);return smoothstep(-f,f,x);}
float stripe(float p){return mix(.5,smoothstep(-.5,.5,sin(p)),1.-smoothstep(.7,2.2,fwidth(p)));}
#ifdef LITE
void main(){vec2 uv=(w-box.xy)/box.zw;vec4 s=texture(S,uv),t=texture(F,uv),k4=texture(M,uv);float ou=0.;if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.){ou=1.;s=vec4(20.,9.,0.,20.);t=vec4(20.,texture(Q,(w-far.xy)/far.zw).r,0.,0.);k4=vec4(0.,1.,0.,0.);}
vec2 gr=t.ba;float sea=t.g,dd=vq.y;vec2 q=w-fr.xy,vw=map>.5?w:vec2(q.x*fr.z-q.y*fr.w,q.x*fr.w+q.y*fr.z);
vec4 A=texture(N,w*.0037)-.5,C=texture(N,vw*vec2(.185,.048)+.37)-.5;float rb=C.r*1.3;
vec3 c=vec3(.272,.432,.198)+A.r*vec3(.10,.09,.05)+A.g*vec3(.06,.07,.02);c*=1.+rb*.55;vec3 fe=vec3(.540,.490,.265)*(1.+rb*.6)+A.r*.10;c=mix(c,fe,k4.g*smoothstep(-.05,.22,A.b+A.r*.4+C.b*.16)*.72);if(lk>.5)c=mix(c,vec3(.64,.56,.31)*(1.+rb*.45)+A.r*.10,k4.g*(.62+.3*smoothstep(-.2,.3,A.b+C.b*.3)));float pd=(1.-k4.b)*4.;c=mix(vec3(.355,.352,.350)+A.r*vec3(.05),c,e(pd-1.22)*(1.-ou)+ou);
vec3 fi=vec3(.358,.564,.244)*(1.+rb*.16);c=mix(fi,c,smoothstep(-.3,.3,t.r+C.b*.5));
float a1=stripe(dot(w,vec2(.87,.5))*.62),a2=stripe(dot(w,vec2(-.5,.87))*.62);vec3 ap=mix(vec3(.405,.628,.275),vec3(.480,.700,.322),a1*.55+a2*.45)*(1.+C.g*.14);c=mix(ap,c,smoothstep(-.28,.28,s.a+C.a*.16));
vec2 tq=abs(w-vec2(0.,.4))-vec2(4.2,5.6);float te=length(max(tq,0.))+min(max(tq.x,tq.y),0.)-1.6+.16*sin(w.x*.9+w.y*.6)+.12*sin(w.y*1.3-w.x*.4);c=mix(vec3(.405,.620,.270),c,e(te-.7));c=mix(vec3(.436,.650,.293)*(1.+C.g*.12),c,e(te));c=mix(vec3(.452,.684,.300)*(1.+C.b*.12),c,smoothstep(-.16,.16,s.r-1.3));
float on=1.-e(s.r),sd=1.-e(s.g);vec3 gn=mix(vec3(.548,.752,.352),vec3(.592,.790,.392),stripe(dot(w,vec2(.94,.34))*1.95))*(1.+C.a*.10);c*=1.-.17*smoothstep(.14,.0,s.r)*(1.-on);c=mix(c,gn,on);
float be=smoothstep(1.9,1.6,ht+C.a*.5)*smoothstep(17.,14.,sea)*step(.0,sea)*(1.-ou);c=mix(c,vec3(.865,.765,.590)*mix(.70,1.,smoothstep(.2,3.5,sea)),be);
vec3 fN=normalize(cross(dFdx(vec3(w.x,ht,w.y)),dFdy(vec3(w.x,ht,w.y))));float pa=k4.a*255.,pm=step(pa,195.)*(1.-ou),pf=clamp((pa-40.)/150.,0.,1.),bn=step(196.,pa)*step(pa,235.)*(1.-ou);vec4 pq=vec4(0.,0.,-99.,1.);if(pm>.5){float bd=1e9;vec2 pg=vec2(0.);for(int i=0;i<24;i++){vec2 e=w-PT[2*i].xy;float dd=dot(e,e);if(dd<bd){bd=dd;pq=PT[2*i];pg=PT[2*i+1].xy;}}pq.z+=dot(w-pq.xy,pg);sd*=smoothstep(pq.z-.03,pq.z-.15,ht);}
c*=1.-.38*smoothstep(.45,.0,s.g)*(1.-sd);vec3 sa=vec3(.925,.835,.655)*(1.+C.g*.10)*mix(1.,.80,smoothstep(.45,1.2,s.b));c=mix(c,sa,sd);
float sl=length(gr),rk=smoothstep(.62,1.05,sl+A.r*.3)*(1.-sd)*(1.-on);rk=max(rk,step(sea,-.05)*smoothstep(.3,.8,ht));rk*=(1.-pm)*(1.-bn);rk=mix(rk,smoothstep(6.5,4.5,sea)*smoothstep(.3,1.2,ht),ou);float hx=(w.x-w.y)*.7+(w.x+w.y)*.35;vec4 R1=texture(N,vec2(hx*.0052,ht*.0023))-.5;vec3 ro=mix(vec3(.455,.335,.270),vec3(.850,.675,.510),clamp(.5+.34*sin(ht*1.75+R1.g*2.6+hx*.028)+R1.r*.55,0.,1.));ro=mix(ro,vec3(.93,.92,.88)*(.9+.2*R1.r),wr);ro=mix(ro,vec3(.215,.195,.180),smoothstep(1.9,.3,ht));c=mix(c,ro,rk);
if(pm>.5){float fl=pq.z-pq.w*(.7+.3*pf),rp=2.-1.7*pf,wl=smoothstep(fl+.05,fl+.15,ht)*smoothstep(pq.z-.02,pq.z-.12,ht)*smoothstep(.2,.42,pf)*max(1.-smoothstep(.0,.08,s.g),1.-smoothstep(.55,.85,abs(fN.y)))*(1.-smoothstep(rp+1.,rp+2.,-s.g));gr*=max(wl,1.-sd);if(wl>0.){float cr=ht*6.2+0.,sr=fract(cr),ci=floor(cr),aa=clamp(1.3-fwidth(cr)*1.8,0.,1.),h1=fract(sin(ci*12.9898+floor(w.x*1.7+w.y*1.3)*4.1)*43758.5453);vec3 sod=mix(vec3(.20,.16,.10)*(.8+.4*h1),vec3(.31,.38,.17)*(.85+.3*h1),smoothstep(.45,.85,sr));sod*=1.-.45*smoothstep(.14,.0,sr);sod=mix(vec3(.25,.25,.14),sod,aa);c=mix(c,sod,wl);sd*=1.-wl;}}
float kk=mix(1.15,3.4,on*(1.-sd));vec3 nr=normalize(vec3(-gr.x*kk,1.,-gr.y*kk)),L=normalize(vec3(.66,.60,.45));float l=clamp(dot(nr,L)/L.y,.36,1.46);l=mix(l,max(l,.66),sd);l=mix(l,mix(clamp(l*.75+.38,.70,1.4),.86,ou),rk);c*=mix(vec3(.80,.90,1.06),vec3(1.06,1.02,.92),smoothstep(.6,1.3,l))*mix(1.,l,.92);c*=mix(vec3(1.),vec3(.50,.58,.66),k4.r*.85);
if(map>.5){float hh=ht/2.,f=abs(fract(hh-.5)-.5)/max(fwidth(hh),1e-4);c=mix(c,vec3(.07,.20,.14),(1.-smoothstep(.4,1.2,f))*(1.-on)*(1.-sd)*(1.-rk)*step(.5,sea)*.22);}
float wt=(1.-e(sea))*(1.-smoothstep(.25,.8,ht));if(wt>.0){vec4 W1=texture(N,vw*vec2(.0105,.041))-.5;vec3 a=mix(vec3(.085,.290,.335),vec3(.270,.440,.450),smoothstep(60.,700.,dd));a=mix(a,vec3(.185,.470,.455),smoothstep(-17.,-1.,sea+W1.g*9.));a*=1.+W1.r*.55;a=mix(a,vec3(.960,.780,.580),map>.5?0.:smoothstep(150.,1700.,dd)*.80);if(map<.5){float an=vq.x/max(dd,1.)-sun;a+=vec3(1.,.78,.46)*exp(-an*an*34.)*(.16+smoothstep(.12,.42,W1.b+W1.a*.5)*.8)*smoothstep(14.,160.,dd);}a=mix(a,vec3(.965,.950,.900),smoothstep(-2.6,-.1,sea+W1.a*2.4)*.75);c=mix(c,a,wt);}
if(map<.5)c=mix(c,vec3(.930,.745,.570),(1.-exp(-pow(max(dd-120.,0.)/900.,1.25)))*.75);c=band(c,1.,dd);o=vec4(clamp(c,0.,1.),1.);}
#else
void main(){vec2 uv=(w-box.xy)/box.zw;vec4 s=texture(S,uv),t=texture(F,uv),k4=texture(M,uv);float ou=0.;if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.){s=vec4(20.,9.,0.,20.);t=vec4(20.,texture(Q,(w-far.xy)/far.zw).r,0.,0.);ou=1.;k4=vec4(0.,1.,0.,0.);vec3 a=dFdx(vec3(w.x,ht,w.y)),b=dFdy(vec3(w.x,ht,w.y)),c0=cross(a,b);c0/=max(abs(c0.y),1e-6)*sign(c0.y);t.ba=clamp(-c0.xz,-4.,4.);}
vec2 gr=t.ba;float fc=t.r,sea=t.g,dd=vq.y;vec2 q=w-fr.xy,vw=map>.5?w:vec2(q.x*fr.z-q.y*fr.w,q.x*fr.w+q.y*fr.z);
vec4 A=texture(N,w*.0037)-.5,B=texture(N,vw*vec2(.42,.115))-.5,C=texture(N,vw*vec2(.185,.048)+.37)-.5,E=texture(N,vw*vec2(.080,.018)+.71)-.5,G=texture(N,w*.0011+.2)-.5;
float n=C.a,n1=E.a,n2=A.r,n3=A.g,rb=C.r*.85+E.r*.85+B.r*.45;
vec3 c=vec3(.272,.432,.198)+n2*vec3(.10,.09,.05)+n3*vec3(.06,.07,.02)+n1*.07+G.r*vec3(.10,.07,.03);c*=1.+rb*.62;c=mix(c,vec3(.62,.68,.33),smoothstep(.30,.85,rb)*.38);
vec3 fe=vec3(.600,.520,.285)+n2*vec3(.12,.10,.05)+n1*.10+E.g*.08;fe*=1.+rb*.70;fe=mix(fe,vec3(.36,.42,.20),.35+.3*G.g);c=mix(c,fe,k4.g*smoothstep(-.10,.20,G.b*1.3+n2*.55+n3*.35+C.b*.16-.03)*.78);if(lk>.5){vec3 fl=vec3(.66,.57,.31)+n2*vec3(.13,.10,.05)+E.g*.09+n1*.07;fl*=1.+rb*.45;fl=mix(fl,vec3(.42,.45,.23),.22+.22*G.g);c=mix(c,fl,k4.g*(.62+.32*smoothstep(-.3,.3,G.b*1.2+n2*.6+C.b*.3)));}float pd=(1.-k4.b)*4.,pw=pd-1.22+n1*.035;c*=1.-.16*smoothstep(.45,.0,pw)*e(pw);vec3 pc=vec3(.355,.352,.350)+n2*vec3(.05)+n3*.035+B.g*.03+E.g*.025;pc*=1.+.06*smoothstep(.35,.0,abs(abs(pd-.0)-.55));pc=mix(pc,vec3(.54,.53,.50),smoothstep(-.22,-.05,pw)*.5);c=mix(pc,c,e(pw)*(1.-ou)+ou);
float ab=B.g*.65+C.g*.5,a1=stripe(dot(w,vec2(.87,.5))*.62),a2=stripe(dot(w,vec2(-.5,.87))*.62);
vec3 ap=mix(vec3(.405,.628,.275),vec3(.480,.700,.322),a1*.55+a2*.45)+n1*.05+n3*vec3(.04,.04,.01);ap*=1.+ab*.30;
float ed=n*.10+C.b*.09,f1=stripe(dot(w,vec2(.64,-.77))*1.75);vec3 fi=mix(vec3(.338,.540,.232),vec3(.378,.588,.256),f1)+n1*.055+n2*vec3(.05,.045,.02)+n3*vec3(.05,.05,.015);fi*=1.+rb*.17+ab*.12;
c*=1.-.20*smoothstep(1.1,.0,fc)*step(.0,fc+.3);c=mix(fi,c,smoothstep(-.20,.20,fc+ed*2.2+rb*.25));
c=mix(ap,c,smoothstep(-.28,.28,s.a+ed*1.6));
vec2 tq=abs(w-vec2(0.,.4))-vec2(4.2,5.6);float te=length(max(tq,0.))+min(max(tq.x,tq.y),0.)-1.6+.16*sin(w.x*.9+w.y*.6)+.12*sin(w.y*1.3-w.x*.4);vec3 tc=mix(vec3(.418,.628,.282),vec3(.452,.664,.304),stripe(w.x*1.45))+n1*.035+n3*vec3(.02,.02,.0);tc*=1.+ab*.16;float tf=smoothstep(.8,1.6,te)*smoothstep(4.4,1.9,te)*smoothstep(-.12,.22,C.b+n2*.7+n3*.35)*smoothstep(-.2,.6,s.a)*smoothstep(-.2,.6,fc);c=mix(c,fe*(1.+n1*.25),tf*.62);c=mix(fi*.97,c,e(te-.7+ed*.5));vec2 dq=floor(w*vec2(3.1,4.4)),df=fract(w*vec2(3.1,4.4))-.5;float dh=texture(N,fract(dq*vec2(.01373,.01911)+.13)).r,dv=step(.80,dh)*smoothstep(.34,.20,max(abs(df.x),abs(df.y)*1.35))*smoothstep(-.6,-1.4,te)*mix(.3,1.,smoothstep(-2.5,1.5,w.y));tc=mix(tc,vec3(.700,.635,.450)+n1*.05,dv*.85);c=mix(tc,c,e(te+ed*.6));
float fb=B.b*.75+C.b*.4;vec3 fr2=vec3(.452,.684,.300)+n1*.04+n3*vec3(.03,.03,.0);fr2*=1.+fb*.24;c=mix(fr2,c,smoothstep(-.16,.16,s.r-1.3+ed));
vec2 md=vec2(dot(w,vec2(.94,.34)),dot(w,vec2(-.34,.94)));float gf=B.a*.75+B.r*.35+C.r*.3,b1=stripe(md.x*1.95),b2=stripe(md.y*1.95);
vec3 gn=mix(vec3(.548,.752,.352),vec3(.592,.790,.392),b1*.7+b2*.3)+n2*vec3(.05,.035,.0)+n3*vec3(.045,.02,-.01)+n1*.018;gn*=1.+gf*.15;
float g0=s.r+n*.035+B.g*.03,on=1.-e(g0),sd=1.-e(s.g);c*=1.-.17*smoothstep(.14,.0,g0)*(1.-on);gn*=1.+.05*smoothstep(-.30,.0,g0);c=mix(c,gn,on);
// close-up grass: blades stretched along the line of play, clumps and tufts. Mipmaps fade it to nothing with distance so it never shimmers.
// The rough gets shaggy light tips and dark gaps, the fairway and fringe a fine mown grain, the green only a whisper.
{vec4 D1=texture(N,vw*vec2(1.10,.30)+.13)-.5,D2=texture(N,vw*vec2(.42,.105)+.57)-.5,D3=texture(N,vw*vec2(.16,.042)+.29)-.5;
float mfi=1.-smoothstep(-.20,.20,fc+ed*2.2+rb*.25),mfa=1.-smoothstep(-.28,.28,s.a+ed*1.6),mte=1.-e(te+ed),mfr=1.-smoothstep(-.16,.16,s.r-1.3+ed);
float cut=clamp(mfi+mfa+mte+mfr,0.,1.),ru=(1.-cut)*(1.-on),st=mix(mix(.12,.40+(lk>.5?.34:.14)*k4.g,ru),.05,on);
float bl=D1.r*.75+D2.g*.60+D3.b*.45;c*=1.+bl*st;c+=vec3(.040,.045,.004)*smoothstep(.12,.40,D1.g+D2.r*.6)*st*2.2;
c*=1.-ru*(.20*smoothstep(.10,.42,D2.a+D3.a*.7)+.10*smoothstep(.15,.45,D1.a));c=mix(c,c*vec3(1.06,1.02,.86),ru*smoothstep(.0,.35,D3.r)*.6);}
// beach, where low ground meets the water
float be=smoothstep(2.05,1.55,ht+n*.5)*smoothstep(17.,14.,sea)*step(.0,sea)*(1.-ou);vec3 bs=vec3(.865,.765,.590)+n1*.07;bs*=1.+(B.g*.6+C.g*.4)*.12;bs*=mix(vec3(.66,.60,.55),vec3(1.),smoothstep(.2,3.5,sea+n*1.2));c=mix(c,bs,be);
vec3 fN=normalize(cross(dFdx(vec3(w.x,ht,w.y)),dFdy(vec3(w.x,ht,w.y))));float pa=k4.a*255.,pm=step(pa,195.)*(1.-ou),pf=clamp((pa-40.)/150.,0.,1.),bn=step(196.,pa)*step(pa,235.)*(1.-ou);vec4 pq=vec4(0.,0.,-99.,1.);if(pm>.5){float bd=1e9;vec2 pg=vec2(0.);for(int i=0;i<24;i++){vec2 e=w-PT[2*i].xy;float dd=dot(e,e);if(dd<bd){bd=dd;pq=PT[2*i];pg=PT[2*i+1].xy;}}pq.z+=dot(w-pq.xy,pg);sd*=smoothstep(pq.z-.03,pq.z-.15,ht);}
c*=1.-.38*smoothstep(.45,.0,s.g)*(1.-sd);
vec3 sa=vec3(.925,.835,.655)+n1*.06;sa*=1.+(B.g*.6+C.g*.4)*.17;sa*=.965+.045*sin(s.g*19.+n*1.2)*smoothstep(.0,.8,-s.g);sa*=1.-.26*smoothstep(-.30,.0,s.g);sa*=mix(vec3(1.),vec3(.80,.73,.66),smoothstep(.45,1.2,s.b));c=mix(c,sa,sd);
// bare rock on the cliffs, in layers
float sl=length(gr),rk=smoothstep(.62,1.05,sl+n2*.35+C.a*.25)*(1.-sd)*(1.-on)*step(s.g,8.9)+smoothstep(.62,1.05,sl)*step(8.9,s.g);rk=max(clamp(rk,0.,1.),step(sea,-.05)*smoothstep(.3,.8,ht));rk*=(1.-pm)*(1.-bn);rk=mix(rk,smoothstep(6.5,4.5,sea+n2*2.)*smoothstep(.3,1.2,ht),ou);float hx=(w.x-w.y)*.7+(w.x+w.y)*.35;vec4 R1=texture(N,vec2(hx*.0052,ht*.0023))-.5,R2=texture(N,vec2(hx*.0016,ht*.0105)+.4)-.5;float ly=.5+.34*sin(ht*1.75+R1.g*2.6+hx*.028)+R2.r*1.15,cr=smoothstep(.02,.34,R1.r+R2.b*.45);vec3 ro=mix(vec3(.455,.335,.270),vec3(.870,.690,.520),clamp(ly,0.,1.));ro=mix(ro,vec3(.93,.92,.88)*(.9+.2*R1.r),wr);ro*=1.-cr*.40;ro=mix(ro,vec3(.215,.195,.180),smoothstep(1.9,.3,ht+R1.a*1.4));ro=mix(ro,vec3(.420,.520,.250),smoothstep(.16,.36,R1.a+R2.a*.5)*smoothstep(3.,7.,ht)*.55);c=mix(c,ro,rk);
if(pm>.5){float fl=pq.z-pq.w*(.7+.3*pf),rp=2.-1.7*pf,wl=smoothstep(fl+.05,fl+.15,ht)*smoothstep(pq.z-.02,pq.z-.12,ht)*smoothstep(.2,.42,pf)*max(1.-smoothstep(.0,.08,s.g),1.-smoothstep(.55,.85,abs(fN.y)))*(1.-smoothstep(rp+1.,rp+2.,-s.g));if(wl>0.){float cr=ht*6.2+n*.15,sr=fract(cr),ci=floor(cr),aa=clamp(1.3-fwidth(cr)*1.8,0.,1.),h1=fract(sin(ci*12.9898+floor(w.x*1.7+w.y*1.3)*4.1)*43758.5453);vec3 sod=mix(vec3(.20,.16,.10)*(.8+.4*h1),vec3(.31,.38,.17)*(.85+.3*h1),smoothstep(.45,.85,sr));sod*=1.-.45*smoothstep(.14,.0,sr);sod=mix(vec3(.25,.25,.14),sod,aa);c=mix(c,sod,wl);sd*=1.-wl;}}
float kk=mix(1.15,3.4,on*(1.-sd));vec3 nr=normalize(vec3(-gr.x*kk,1.,-gr.y*kk)),L=normalize(vec3(.66,.60,.45));float l=clamp(dot(nr,L)/L.y,.36,1.46);l=mix(l,max(l,.66),sd);l=mix(l,mix(clamp(l*.75+.38,.70,1.4),.86,ou),rk);c*=mix(mix(vec3(.80,.90,1.06),vec3(1.02,.94,.88),sd),vec3(1.06,1.02,.92),smoothstep(.6,1.3,l))*mix(1.,l,.92);
c*=mix(vec3(1.),vec3(.50,.58,.66),k4.r*.85);
if(map>.5){float hh=ht/.1,f=abs(fract(hh-.5)-.5)/max(fwidth(hh),1e-4);c=mix(c,vec3(.09,.28,.17),(1.-smoothstep(.5,1.4,f))*on*(1.-sd)*.30);hh=ht/2.;f=abs(fract(hh-.5)-.5)/max(fwidth(hh),1e-4);c=mix(c,vec3(.07,.20,.14),(1.-smoothstep(.4,1.2,f))*(1.-on)*(1.-sd)*(1.-rk)*step(.5,sea)*.22);}
// the sea: deep away from shore, clear and foamy at the rocks, with the low sun laid across it
float wt=(1.-e(sea))*(1.-smoothstep(.25,.8,ht));
if(wt>.0){vec4 W1=texture(N,vw*vec2(.0105,.041))-.5,W2=texture(N,vw*vec2(.031,.125)+.31)-.5,W3=texture(N,vw*vec2(.0021,.0085)+.6)-.5;float wv=W1.r*.8+W2.r*.55+W3.r*.9;
vec3 a=mix(vec3(.085,.290,.335),vec3(.270,.440,.450),smoothstep(60.,700.,dd));a=mix(a,vec3(.185,.470,.455),smoothstep(-17.,-1.,sea+W1.g*9.));a*=1.+wv*.50;a=mix(a,vec3(.960,.780,.580),map>.5?0.:smoothstep(150.,1700.,dd)*.80);
if(map<.5){float an=vq.x/max(dd,1.)-sun,st=exp(-an*an*34.);a+=vec3(1.,.78,.46)*st*(.16+smoothstep(.10,.42,W2.g*.7+W1.b*.7+W2.b*.3)*1.15)*smoothstep(14.,160.,dd);}
float fo=smoothstep(-4.2,-.1,sea+W2.a*2.6)*smoothstep(-.12,.34,W2.b+W1.a*.7+B.r*.25)+smoothstep(-.95,-.1,sea+W2.g*1.1)*.8;a=mix(a,vec3(.965,.950,.900),clamp(fo,0.,1.)*.86);c=mix(c,a,wt);}
// the flagstick's shadow, cast the same way as the trees', lying on the land
if(pnw.y>0.){vec2 pa=vq-ps.xy;float hh=clamp(dot(pa,ps.zw)/dot(ps.zw,ps.zw),0.,1.),dw=length(pa-ps.zw*hh),gw=max(length(vec2(dFdx(dw),dFdy(dw))),1e-5),hp=max(pnw.x/gw,.75);c=mix(c,vec3(.070,.190,.160),pnw.y*(1.-smoothstep(hp-.55,hp+.55,dw/gw))*(1.-.45*hh));}
// the hole: a real cup sunk into the green. Each sight line is followed down to the liner wall or the floor, so you see more of the inside the higher you stand
if(cp.w>0.){vec2 q=(vq-cp.xy)*cp.z;float k=length(q);if(k<3.){float gk=max(length(vec2(dFdx(k),dFdy(k))),1e-4),dp=(k-1.)/gk,rw=max(.11/gk,1.25);
c*=1.-.13*(1.-smoothstep(rw,rw+.4/gk,dp));c=mix(vec3(1.,.995,.955),c,smoothstep(rw-.55,rw+.55,dp));
if(dp<.6){vec3 rd=normalize(vec3(vq.x,-max(cam.z-(ht-cam.w),.3),vq.y));vec2 dq=rd.xz*cp.z;float A=max(dot(dq,dq),1e-6),Bq=dot(q,dq),t=(-Bq+sqrt(max(Bq*Bq-A*(dot(q,q)-1.),0.)))/A,dep=-rd.y*t;vec2 wn=q+dq*t;
float li=.60+.40*dot(-wn,vec2(-.80,.60)),D0=.20;vec3 hc=dep>D0?vec3(.030,.045,.038):dep<.034?vec3(.150,.125,.075)*(.65+.35*li):vec3(.955,.945,.885)*li*(1.-.62*dep/D0);
hc=mix(hc,vec3(.060,.110,.090),cp.w-1.);c=mix(hc,c,smoothstep(-.55,.55,dp));}}}
// the ball's shadow lies on the land itself, so it bends over slopes and hides behind ridges with the ground it falls on
if(sw.x>0.){vec2 q=(vq-sh.xy)*sh.zw;float kq=dot(q,q);if(kq<1.)c=mix(c,vec3(.070,.190,.160),sw.x*(1.-smoothstep(sw.y,1.,kq)));}
if(map<.5)c=mix(c,vec3(.930,.745,.570),(1.-exp(-pow(max(dd-120.,0.)/900.,1.25)))*.75);
c=band(c,1.,dd);o=vec4(clamp(c,0.,1.),1.);}
#endif`,['p'],'fr cam m v S F M N Q map sun box far sh sw cp ps pnw bnd lk PT wr');
    C3.tree=prog(`in vec2 c;in vec4 a;in vec2 b;uniform vec4 R[16];uniform float nr;out vec2 uv;out vec2 vq;out float fd;out float hz;${GLN}${GLV}
void main(){vec4 r=R[int(b.x)];float h=a.w;gl_Position=put(a.xz,a.y,vec2(c.x*h*b.y,(c.y-.012)*h));uv=vec2(r.x+(c.x+.5)*r.z,r.y+(1.-c.y)*r.w);fd=clamp((vq.y-nr)/(nr*.6),0.,1.);hz=m.w>0.?-1.:gl_Position.y/gl_Position.w-.28;}`,`precision mediump float;in vec2 uv;in vec2 vq;in float fd;in float hz;uniform sampler2D T;out vec4 o;uniform vec2 bnd;
vec3 band(vec3 c,float al,float d){if(bnd.x<1.)return c;float t=((bnd.x-gl_FragCoord.y)/bnd.x-.36)/.64;if(t<0.)return c;float ha=t<.07?mix(.69,.345,t/.07):t<.3?mix(.345,.078,(t-.07)/.23):t<.6?mix(.078,0.,(t-.3)/.3):0.;c=mix(c,vec3(1.,.80,.49)*al,ha*smoothstep(60.,170.,d));if(t>.6){float k=(t-.6)/.4;c=mix(c,mix(vec3(1.,.81,.48),vec3(.06,.18,.165),k)*al,k*.25);}return c;}
void main(){vec4 t=texture(T,uv);float h=(1.-exp(-pow(max(vq.y-60.,0.)/520.,1.15)))*.62;t.rgb=mix(t.rgb,vec3(.900,.690,.500)*t.a,h);if(hz>0.)t.rgb=mix(t.rgb,vec3(1.,.76,.50)*t.a,.69*exp(-hz*11.)*smoothstep(60.,170.,vq.y));if(hz>-.5)t.rgb=band(t.rgb,t.a,vq.y);o=t*fd;if(o.a<.02)discard;}`,['c','a','b'],'fr cam m v R nr T bnd');
    // the ball: a lit sphere drawn in the scene and depth-tested against the land, so dunes and ridges hide it
    C3.ball=prog(`in vec2 c;uniform vec4 b,e;out vec2 uv;${GLN}
void main(){float d=b.z-cam.y,r=b.w,pd=(r+1.)/r;vec2 q=vec2((b.x-cam.x)*1.9*v.y/v.x,.28*d-1.9*(cam.z-b.y))/d;q.y+=r*.85*2./v.y;vec2 k=vec2(c.x*2.,c.y*2.-1.);uv=k*pd;q+=k*(r+1.)*2./v.xy;gl_Position=vec4(q,1.0004-1.6003/max(d-e.x,.82),1.);}`,
`precision highp float;in vec2 uv;uniform vec4 b,e,hz;uniform vec3 v;out vec4 o;
void main(){float r2=dot(uv,uv),px=b.w*e.w,a=clamp((1.-sqrt(r2))*px+.5,0.,1.);if(a<=0.)discard;
vec3 n=vec3(uv,sqrt(max(1.-r2,0.))),L=normalize(vec3(.40,.62,.67));float big=smoothstep(1.6,4.5,b.w),lit=mix(.9,smoothstep(-.45,.70,dot(n,L)),big);
vec3 col=mix(vec3(.70,.675,.61),vec3(1.,.992,.965),lit);
col=mix(col,col*vec3(.80,.93,.70),smoothstep(.15,-.95,n.y)*.5*hz.w*big);
float dm=smoothstep(3.2,6.5,b.w);if(dm>0.){float cs=cos(e.y),sn=sin(e.y);vec3 q=vec3(n.x,n.y*cs-n.z*sn,n.y*sn+n.z*cs)*3.4,f=fract(q)-.5;col*=1.-.085*dm*smoothstep(.36,.18,length(f))*smoothstep(.0,.5,n.z);}
col+=pow(max(dot(reflect(-L,n),vec3(0.,0.,1.)),0.),28.)*.30*dm;col*=1.-.10*smoothstep(.72,1.,r2)*big;
// the warm evening haze is laid over the whole picture afterwards; lift the ball so it still reads white through it
if(e.z<.5){float t=((v.y-gl_FragCoord.y/e.w)-.36*v.y)/(.64*v.y),ha=t<0.?0.:t<.07?mix(.69,.345,t/.07):t<.3?mix(.345,.078,(t-.07)/.23):t<.6?mix(.078,0.,(t-.3)/.3):0.,hb=smoothstep(.6,1.,t)*.25;
col=(col-vec3(1.,.80,.49)*ha)/(1.-ha);col=(col-vec3(.06,.18,.165)*hb)/(1.-hb);}
o=vec4(clamp(col,0.,1.)*a,a);}`,['c'],'fr cam m v b e hz');
    const tex=(u,im,fill)=>{const t=g.createTexture();g.activeTexture(g.TEXTURE0+u);g.bindTexture(g.TEXTURE_2D,t);fill();return t};
    tex(3,0,()=>{const d=new Uint8Array(262144);for(let i=0;i<262144;i++)d[i]=Math.random()*256;g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,256,256,0,g.RGBA,g.UNSIGNED_BYTE,d);g.generateMipmap(g.TEXTURE_2D);const x=g.getExtension('EXT_texture_filter_anisotropic');if(x)g.texParameterf(g.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(3,g.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR)});
    tex(5,0,()=>{g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,sheet());g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAX_LEVEL,4);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR)});
    C3.vl=g.createVertexArray();C3.bl=g.createBuffer();C3.il=g.createBuffer();C3.vt=g.createVertexArray();C3.bq=g.createBuffer();C3.bt=g.createBuffer();
    g.bindVertexArray(C3.vl);g.bindBuffer(g.ARRAY_BUFFER,C3.bl);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,3,g.FLOAT,false,0,0);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,C3.il);
    g.bindVertexArray(C3.vt);g.bindBuffer(g.ARRAY_BUFFER,C3.bq);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-.5,0,.5,0,-.5,1,.5,1]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);g.bindBuffer(g.ARRAY_BUFFER,C3.bt);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,4,g.FLOAT,false,24,0);g.vertexAttribDivisor(1,1);g.enableVertexAttribArray(2);g.vertexAttribPointer(2,2,g.FLOAT,false,24,16);g.vertexAttribDivisor(2,1);g.bindVertexArray(null);
    g.enable(g.DEPTH_TEST);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);c.addEventListener('webglcontextlost',()=>{if(C3.c!=c)return;C3.ok=false;C3.c=null;C3.key='';C3.hole=null});Object.assign(C3,{g,tex,T:{},ok:true,hole:null})}catch(e){C3.ok=false;C3.err=String(e)}}
// hand one hole to the graphics chip
// trees go back to front for the shot in hand
function sortC(){const g=C3.g,L=K.tr.filter(t=>!mem.lite||t.s!=6).map(t=>[t,toV(t.x,t.z)[1]]).sort((a,b)=>b[1]-a[1]),D_=new Float32Array(L.length*6);L.forEach(([t],i)=>D_.set([t.x,t.y-(t.f?0:.12),t.z,t.h,t.s,SPR[t.s][4]*((t.x*7|0)&1&&t.s<7?-1:1)],i*6));g.bindBuffer(g.ARRAY_BUFFER,C3.bt);g.bufferData(g.ARRAY_BUFFER,D_,g.DYNAMIC_DRAW);C3.nt=L.length;C3.key='';
  // spots of open water in view, for the sun to sparkle on
  C3.sp=[];if(!mem.lite)for(let i=0,n=0;i<260&&n<70;i++){const z=30+rnd(i+.5)**1.6*520,x=(rnd(i+71.3)-.36)*(z+50)*.9*W/H*1.3,w=toW(x,z);if(seaS(w[0],w[1])<-2.5&&stoneAt(w[0],w[1])[0]<0){C3.sp.push([x,-hole.y0,z]);n++}}}
function drawC(){C3.bd=0;if(!C3.ok){initC();if(!C3.ok)return;loadC();sortC()}const M=map&&mapViewC(),g=C3.g,ky=[W,H,D,M?1:0,M?[M.s.toFixed(3),M.x.toFixed(2),M.y.toFixed(1)]:0,cam.x.toFixed(2),cam.z.toFixed(2),(CH+CY).toFixed(2),fr.x,fr.z,fr.s,hole.y0,!M&&C3.ob?C3.ob.k:0].join(),B=!M&&C3.ob;
  const mv=ky!=C3.key&&!M;if(ky!=C3.key||C3.soft){const q=mem.lite?mv&&C3.key?mem.lq||.7:1:mv&&C3.key?Math.min(D,Math.max(1,D*.7)):D,w=Math.round(W*q),h=Math.round(H*q);C3.soft=mv&&q<D;if(C3.c.width!=w||C3.c.height!=h){C3.c.width=w;C3.c.height=h}C3.key=ky;g.viewport(0,0,w,h);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
    const set=U=>{g.uniform4f(U.fr,fr.x,fr.z,fr.c,fr.s);g.uniform4f(U.cam,cam.x,cam.z,CH+CY,hole.y0||0);if(M){g.uniform4f(U.m,M.x,M.z,M.s,1);g.uniform3f(U.v,W,H,M.y)}else{g.uniform4f(U.m,0,0,0,0);g.uniform3f(U.v,W,H,0)}};
    let{p,U}=C3.land;g.useProgram(p);set(U);['S','F','M','N','Q'].forEach((n,i)=>g.uniform1i(U[n],i));for(const[n,u]of[['S',0],['F',1],['M',2],['Q',4]]){g.activeTexture(g.TEXTURE0+u);g.bindTexture(g.TEXTURE_2D,C3.T[n])}g.uniform1f(U.map,M?1:0);g.uniform1f(U.lk,K.lk?1:0);g.uniform1f(U.wr,K.d.wr?1:0);if(K.lk)g.uniform4fv(U.PT,K.potU||(K.potU=potU()));g.uniform2f(U.bnd,M?0:h,0);g.uniform1f(U.sun,(W*.74-W/2-clamp(cam.x*1.4,-120,120))/(H*.95));g.uniform4f(U.box,...C3.bx);g.uniform4f(U.far,K.Q.x0-4,K.Q.z0-4,K.Q.nx*8,K.Q.nz*8);if(B&&B.sA>0){g.uniform4f(U.sh,B.x-cam.x,B.z-cam.z,1/B.srx,1/B.srz);g.uniform2f(U.sw,B.sA,B.sS)}else g.uniform2f(U.sw,0,0);
    // the cup and the flagstick's shadow are part of the land in full graphics
    {C3.cupOn=C3.psOn=0;g.uniform4f(U.cp,0,0,1,0);g.uniform2f(U.pnw,1,0);if(!M&&!mem.lite&&hole&&hole.pin){const v=pinV(),pp=P(v[0],gv(v[0],v[1]),v[1]);if(pp){if(pp[3]<=70){const cr=Math.max(.118,2.5/pp[2]),ryp=cr*pp[2]*Math.max(.05,(CH+CY-gv(v[0],v[1]))/pp[3]);g.uniform4f(U.cp,v[0]-cam.x,v[1]-cam.z,1/cr,1+clamp((3.2-ryp)/2,0,1));C3.cupOn=1}
      const ph=Math.max(34,(CB>40?4-1.4*(shot&&shot.az||0):2.6)*pp[2]);if(pp[3]>=2.5&&ph<=H&&!cap){const L=1.25*ph/pp[2],dx=-.826*L,dz=-.563*L;g.uniform4f(U.ps,v[0]-cam.x,v[1]-cam.z,dx*fr.c-dz*fr.s,dx*fr.s+dz*fr.c);g.uniform2f(U.pnw,Math.max(1.6,ph*.022)/2/pp[2],.40);C3.psOn=1}}}}
    g.disable(g.BLEND);g.depthMask(true);g.bindVertexArray(C3.vl);g.drawElements(g.TRIANGLES,C3.n,g.UNSIGNED_INT,0);
    if(!M&&C3.nt){({p,U}=C3.tree);g.useProgram(p);set(U);g.uniform1i(U.T,5);g.uniform1f(U.nr,CB*(CB<30?.5:.42));g.uniform2f(U.bnd,h,0);g.uniform4fv(U.R,SPR.flatMap(r=>r.slice(0,4)).concat(Array(64).fill(0)).slice(0,64));g.enable(g.BLEND);g.depthMask(false);g.bindVertexArray(C3.vt);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,C3.nt);g.depthMask(true)}
    if(B){({p,U}=C3.ball);g.useProgram(p);set(U);g.uniform4f(U.b,B.x,B.y,B.z,B.r);g.uniform4f(U.e,B.bias,B.rot,1,h/H);g.uniform4f(U.hz,0,0,0,B.lo);g.enable(g.BLEND);g.depthMask(false);g.bindVertexArray(C3.vt);g.drawArrays(g.TRIANGLE_STRIP,0,4);g.depthMask(true)}g.bindVertexArray(null)}
  X.drawImage(C3.c,0,0,W,H);C3.bd=1}
// does the land hide this spot? returns the screen height it peeks over
function ridgeAt(x,z){const d=z-cam.z;let y=1e9;for(let i=1;i<40;i++){const t=i/40,b=d*t;if(b<CB*.4)continue;const q=P(cam.x+(x-cam.x)*t,gv(cam.x+(x-cam.x)*t,cam.z+b),cam.z+b);if(q&&q[1]<y)y=q[1]}return y}
// --- playing the course
// Light graphics: fewer pixels, a simpler ground, and it rests between shots
const gsOf=()=>mem.lite?3:1.5;
function setGfx(){size();slow=0;gs=gsOf();G3.key='';C3.key='';if(!C3.c)return;const g=C3.g;C3.c=null;C3.ok=false;C3.hole=null;C3.key='';const x=g&&g.getExtension('WEBGL_lose_context');if(x)x.loseContext();if(hole&&hole.co){initC();if(C3.ok){loadC();sortC()}}}
const resting=()=>mem.lite&&st!='fly'&&!swing&&!(pf&&pf.t<.9)&&aiming===null&&trans<=0&&!(st=='down'&&held<1.6)&&!(map&&map.drag!=null);
const goalP=()=>hole.co&&hole.tgt||hole.pin,goalD=()=>{const p=goalP();return Math.hypot(p.x-hole.x,p.z-hole.z)};
const YDS=[];let PAR=0;yards();
const LIE={tee:'tee',fairway:'fairway',first:'first cut',rough:'rough',fescue:'fescue',sand:'sand',fringe:'fringe',green:'green',road:'road'},sName=(n,p)=>n==1?'Hole in one!':({'-3':'Albatross!','-2':'Eagle!','-1':'Birdie!',0:'Par',1:'Bogey',2:'Double bogey'})[n-p]||'+'+(n-p),toPar=n=>n>0?'+'+n:n<0?'−'+-n:'E';
let COURSE='Seaside, bi';const riseTo=p=>(HK(p.x,p.z)-HK(hole.x,hole.z))/YD,MAXN=10;
function newRound(){const r=recN()||0;mem[coKey()]={i:0,sc:[],st:[],pin:NINE.map((_,i)=>(r*3+i*5+i*i+cSeed())%4),at:null};save()}
function enterCourse(c){day=null;wkOn=false;if(c)setCourse(c);initC();if(!C3.ok){$('big').textContent='No 3D';$('side').textContent='The nine holes need 3D graphics, and this browser has them switched off.';return}test=null;$('call').hidden=true;$('mode').setAttribute('aria-pressed',false);{const r=()=>mem[coKey()];if(!r()||r().i>8||r().end)newRound();goHole(r().i)}}
function goHole(i){const k=buildHole(i);loadC();hole={co:true,i,par:k.d.par,x:0,z:0,strokes:0,pin:k.pins[rd().pin[i]],done:false,y0:0,tgt:null,pct:0,lie:'tee',on:0,stat:{f:0,g:0,p:0}};hole.marks=[];const a=rd().at;if(a&&a.i==i)Object.assign(hole,{x:a.x,z:a.z,strokes:a.n,on:a.on,stat:a.s});
  cl='iron';ty='';$('flag').hidden=false;$('flag').textContent='Aerial';$('mode').textContent='Card';$('sc9').hidden=true;blow();hole.lie=surfC(hole.x,hole.z);hole.tgt=autoTgt();openHoleMap()}
// the power that lands it at the aim point, hill included (still air, clean lie)
function air(C,l,dy){const s=impact(l,0,IDEAL,0,1,1,C),q=.5*1.2*Math.PI*.02135**2/.0459,dt=1/90;let u=s.speed*Math.cos(s.launch*R),v=s.speed*Math.sin(s.launch*R),x=0,y=0,w=s.spin,px=0,py=0;for(let t=0;t<14;t+=dt){const V=Math.hypot(u,v)||1e-6,S=.02135*w/V,Cd=.225+.23*S,Cl=Math.min(.3,.06+.95*S);const a=q*V*(-Cd*u-Cl*v),b=q*V*(-Cd*v+Cl*u)-9.81;u+=a*dt;v+=b*dt;w*=1-.04*dt;px=x;py=y;x+=u*dt;y+=v*dt;if(v<0&&y<=dy)return py<dy?0:px+(x-px)*(py-dy)/((py-y)||1)}return x}
let needK='',needV=0;function need(){const p=goalP(),d=goalD(),dy=ht(p.x,p.z)-hole.y0,k=[cc(),ty=='_c'?mem.traj:0,d.toFixed(1),dy.toFixed(1)].join();if(k!=needK){needK=k;const C=CL[cc()];let a=.03,b=1.16;if(air(C,b,dy)<d)needV=9;else{for(let i=0;i<14;i++){const m=(a+b)/2;air(C,m,dy)<d?a=m:b=m}needV=(a+b)/2}}return needV}
// out of reach? then aim at the next landing area
function autoTgt(){const d=toGo()/YD,tee=hole.lie=='tee',max=tee&&hole.par>3?280:(hole.fes?fesReach():FULL.w5*(1-hole.pct))*1.02;if(tee&&hole.par==3||d+riseTo(hole.pin)<=max)return null;if(tee)return{...K.rt[0]};
  // otherwise as far up the hole as this lie and club allow, on grass
  const L=[{x:0,z:0},...K.rt,{x:K.g.x,z:K.g.z}],Q=[];for(let i=1;i<L.length;i++)for(let j=1;j<=30;j++)Q.push({x:L[i-1].x+(L[i].x-L[i-1].x)*j/30,z:L[i-1].z+(L[i].z-L[i-1].z)*j/30,w:i<L.length-1&&j==30});const far=p=>Math.hypot(p.x-hole.x,p.z-hole.z)/YD;
  for(const p of Q.slice().reverse())if(p.w&&far(p)<=max&&far(p)>max*.6&&Math.hypot(K.g.x-p.x,K.g.z-p.z)/YD<d-30)return{x:p.x,z:p.z};
  for(let i=Q.length-1;i>=0;i--){const p=Q[i],k=surfC(p.x,p.z);if(far(p)<=max*.95&&k!='water'&&k!='sand'&&k!='fescue'&&k!='road'&&!obIn(p.x,p.z)&&!bkC(p.x,p.z-6))return{x:p.x,z:p.z}}
  const t=max*.9/d;return{x:hole.x+(hole.pin.x-hole.x)*t,z:hole.z+(hole.pin.z-hole.z)*t}}
function setShotC(keep){trail=null;CY=0;const l=hole.lie=surfC(hole.x,hole.z);hole.y0=HK(hole.x,hole.z);{const q=rnd(hole.x*7.31+hole.z*3.17),b=l=='sand'&&bkC(hole.x,hole.z);hole.pct=(b?(b.pot?18:b.deep?15:10)+Math.round(q*5):l=='sand'?10+Math.round(q*4):l=='fescue'?28+Math.round(6*clamp(fesS(hole.x,hole.z)/8,0,1)+q*4):l=='rough'?10+Math.round(5*clamp(cutS(hole.x,hole.z)/12,0,1)+q*5):l=='first'?Math.round(q*8):0)/100;hole.fes=l=='fescue';hole.potO=null}
  if(!keep)hole.tgt=autoTgt();const p=goalP(),d=goalD()||1;fr={x:hole.x,z:hole.z,s:(p.x-hole.x)/d,c:(p.z-hole.z)/d};HT=K.tr.filter(t=>!t.f).map(t=>{const[x,z]=toV(t.x,t.z);return{h:t.h,s:t.s,x,z,y:t.y-hole.y0}});look=0;if(K.lk)lkGust();windView();lieUI();base=fine=null;
  ty='';pickClub();const G=toGo();if(CHIP[cl]&&hole.strokes&&G/YD<=27&&l!='sand'){cl='wedge';ty='_c'}if(K.lk)potClub();setClub();sortC();trans=calm?0:1;
  const first=!hole.strokes,up=riseTo(p),y=Math.round(goalD()/YD),pl=cl!='putter'&&need()<1.1?Math.round(reach(need())):Math.round(y+up),hd=Math.abs(up)>=1.5&&cl!='putter'?`${hole.tgt?'':'Flag is '}${Math.round(Math.abs(up))} yd ${up>0?'up':'down'}${mem.diff<1.4?', plays '+pl:''}`:'';
  $('big').innerHTML=dist(G).replace(/ (\w+)/,'<small> $1</small>');let t=first?`${day?'Hole of the Day':(hole.i?'':(wkOn?'Weekly challenge':COURSE)+'. ')+'Hole '+(hole.i+1)}, ${K.d.n}. Par ${hole.par}`:`Shot ${hole.strokes+1}, ${l=='green'?'on the green':'from '+(K.lk&&l=='sand'&&bkC(hole.x,hole.z)?.pot?'a pot bunker':'the '+LIE[l])}`;if(hole.tgt)t+=`. Aiming ${y} yd out`+(hd?', '+hd:'');else if(hd)t+='. '+hd;if(cl=='putter')t+='. '+readPutt(G);$('side').textContent=t;
  const bk=l=='sand'&&bkC(hole.x,hole.z);$('tip').textContent=cl=='putter'?'The red arrow is the pace for a flat putt. Beads run downhill, and steeper lines turn yellow, then red. Squares are 3 ft. Drag on the green to aim.':bk&&bk.pot?potTip():bk&&bk.deep?`Steep face ahead. A wedge or a Mcflopper clears the lip. This lie takes about ${Math.round(hole.pct*100)}% off.`:lieTip()||'The red arrow allows for the hill, but not the wind. Drag on the grass to aim, or tap Aerial to pick a spot.';
  $('gs').innerHTML=$('card').innerHTML='';const k=cl=='putter'?'putt':l=='sand'?'sand':hole.lean?'slope'+hole.lean.w[0]:hole.pct?'lie':'hill';told[k]=(told[k]||0)+1;$('panel').classList.toggle('off',told[k]>2&&hole.potO!==0);
  if(!hole.done){const c=rd();c.at=hole.strokes?{i:hole.i,x:hole.x,z:hole.z,n:hole.strokes,on:hole.on,s:hole.stat}:null;if(day&&!day.free)mem.dy.at=c.at;save()}}
// after a penalty: back along the line of flight to the last playable, level ground
function dropC(s){const a=toW(s.dry[0],s.dry[1]);let d=Math.hypot(a[0]-hole.x,a[1]-hole.z);const ux=(a[0]-hole.x)/(d||1),uz=(a[1]-hole.z)/(d||1);for(d-=1.5;d>1;d--){const x=hole.x+ux*d,z=hole.z+uz*d,k=surfC(x,z);if(k!='water'&&k!='sand'&&k!='green'&&k!='fescue'&&k!='road'&&!obIn(x,z)&&seaS(x,z)>K.cw+1.5&&x>K.x0&&x<K.x1&&z>K.z0&&z<K.z1&&Math.hypot(...slopeC(x,z))<.3&&!K.tr.some(t=>!t.f&&Math.hypot(t.x-x,t.z-z)<3))return[x,z]}return[hole.x,hole.z]}
function endShotC(){st='down';held=0;const s=shot,S=hole.stat,n0=hole.strokes;let msg='';hole.aimed=hole.tgt?Math.abs(shot.side)+Math.max(0,goalD()/YD-30-s.total)*.5+.01:0;if(s.putt)S.p++;
  if(!s.holed){if(s.wet||s.ob){hole.strokes++;[hole.x,hole.z]=dropC(s);msg=(s.wet?'In the water':'Out of bounds')+'. One-shot penalty, next is shot '+(hole.strokes+1)}
    else{[hole.x,hole.z]=toW(s.x,s.z);const l=surfC(hole.x,hole.z),d=toGo();if(n0==1&&hole.par>3&&(l=='fairway'||l=='green'||l=='fringe'))S.f=1;if(l=='green'&&!hole.on){hole.on=n0;S.g=n0<=hole.par-2?1:0}
      msg=(s.tree?'Off a tree. ':'')+({green:'On the green',sand:bkC(hole.x,hole.z)?bkC(hole.x,hole.z).pot?'In a pot bunker':'In the bunker':'On the beach',rough:'In the rough',fescue:'In the fescue',road:'On the road',fringe:'On the fringe',first:'In the first cut',tee:'On the tee'}[l]||'On the fairway')+', '+(l=='green'||d<9?Math.round(d/FT)+' ft':Math.round(d/YD)+' yd')+' left'}
    if(hole.strokes>=MAXN){hole.strokes=MAXN;hole.done=true;msg='Ten is the limit. Pick it up and move on'}}
  else if(!hole.on){hole.on=n0;S.g=n0<=hole.par-2?1:0}
  if(s.holed||hole.done){hole.done=true;const n=hole.strokes,c=rd();if(s.holed){const yell=cheer();$('big').textContent=yell;flash(sName(n,hole.par),yell?1100:250);$('side').textContent=`${n} on a par ${hole.par}`}else{$('big').textContent='10';$('side').textContent=msg}
    if(day)dayDone(n);else{c.sc[hole.i]=n;c.st[hole.i]=S;c.i=hole.i+1;c.at=null;const T=c.sc.reduce((a,b)=>a+b,0);if(c.i>8&&wkOn)wkDone(T,c);else if(c.i>8){recAdd(T)}save()}}
  else{$('big').innerHTML=s.putt?Math.round(s.total*3)+'<small> ft</small>':Math.round(s.total)+'<small> yd</small>';$('side').textContent=s.putt?msg:shape(s)+'. '+msg;rd().at={i:hole.i,x:hole.x,z:hole.z,n:hole.strokes,on:hole.on,s:S};if(day&&!day.free)mem.dy.at=rd().at;save()}
  $('tip').textContent=hole.done?'Tap anywhere for the scorecard.':s.putt?(s.pace>1.04?'Quick stroke, so it ran out harder than you pulled it.':s.pace<.96?'Slow stroke, so it came up short of your pull.':Math.abs(s.path)>.7?'You pushed the stroke '+(s.path>0?'right':'left')+' of your aim.':'Good stroke. The rest was the read.'):(s.wet||s.ob)&&(s.flush||Math.abs(s.err)<1.5)?'Well struck, wrong line. Tap Aerial to see the carry.':tip(s);
  const row=(n,v,t,c='')=>`<div class="g"><span>${n}</span><i${c}><b style="left:${clamp(50+v*12,3,97)}%"></b></i><span>${t}</span></div>`,hl=Math.abs(s.heel)<.02?'centre':s.heel>0?'heel':'toe';
  $('gs').innerHTML=(s.putt?row('Line',s.path/.6,Math.abs(s.path)<.3?'straight':Math.abs(s.path).toFixed(1)+'° '+(s.path>0?'right':'left'))+timing(s)+row('Strike',s.heel*mem.hand/.06,hl):tmGs(s));if(!s.putt){const t=hole.aimed,c=mkCard(s.holed?0:t?99:toGo()/YD,s,null);if(t){c.left=toGo()/YD;c.sc=s.wet||s.ob?0:Math.round(clamp(106-t*2.6,0,100))}showCard(c)}$('panel').classList.remove('off')}
// the scorecard
function openCard(){if(day)return dayCard();const c=rd(),n=c.sc.length,T=c.sc.reduce((a,b)=>a+b,0),P_=NINE.slice(0,n).reduce((a,h)=>a+h.par,0),done=n>8,end=!!c.end,none=!n&&!(hole&&hole.strokes),S=c.st.reduce((a,s)=>({f:a.f+s.f,g:a.g+s.g,p:a.p+s.p}),{f:0,g:0,p:0}),F4=NINE.slice(0,n).filter(h=>h.par>3).length;
  const cell=(v,i)=>{if(v==null)return i==n&&!done?`<td${end?'':' class="now"'}></td>`:'<td></td>';const d=v-NINE[i].par;return`<td><b class="${d<-1?'e':d<0?'b':d>1?'d':d>0?'o':''}">${v}</b></td>`};
  $('sc9').innerHTML=`<h3>${COURSE}</h3><h2>${end?'Round ended':done?(hole&&hole.best?'New best round':'Round finished'):n?'Through '+n:'Scorecard'}<span>${n?`${T} (${toPar(T-P_)})`:'Par '+PAR}</span></h2><table><tr><th>Hole</th>${NINE.map((_,i)=>`<th>${i+1}</th>`).join('')}<th>Out</th></tr><tr><td>Yards</td>${YDS.map(y=>`<td>${y}</td>`).join('')}<td>${YDS.reduce((a,b)=>a+b)}</td></tr><tr><td>Par</td>${NINE.map(h=>`<td>${h.par}</td>`).join('')}<td>${PAR}</td></tr><tr class="you"><td>You</td>${NINE.map((_,i)=>cell(c.sc[i],i)).join('')}<td><b>${n?T:''}</b></td></tr></table>
  <p id="cp">${end?`Not counted, ${n} of 9 holes finished.<br>`:''}${n?`Fairways ${S.f} of ${F4}, greens ${S.g} of ${n}, putts ${S.p}`:end?'':COURSES[CO].blurb}${recB()?`<br>Best round ${recB()} (${toPar(recB()-PAR)}), ${recN()} played`:''}</p><div><button data-a="new">${done||end||none?'Driving range':'End round'}</button><button data-a="go">${end?'New round':done?'Play again':hole&&hole.done||!hole.strokes?'Hole '+(n+1):'Back to the hole'}</button></div>`;$('sc9').hidden=false;if(wkOn)wkCard(c,done,T)}
// the hole from above
function mapBase(){const w=K.x1-K.x0,h=K.z1-K.z0+10,lo=H<560,top=lo?12:66,bot=lo?8:map.bot||190,s=Math.min((W-(lo?330:6))/(w*.92),(H-top-bot)/h);return{s,x:(K.x0+K.x1)/2-(lo?155/s:0),z:K.z0+14,y:H-bot-((H-top-bot)-h*s)/2}}
const GONE=['bag','type','traj','lie','read','panel','mode','flag','wind'];
function openHoleMap(){map={co:1,pts:new Map(),v:null};$('mz').classList.remove('gone');mzUI();shot=swing=trail=guide=null;aiming=null;st='ready';ft=0;CY=0;for(const k of GONE)if(k!='wind')$(k).classList.add('gone');$('mapui').hidden=false;$('mapui').classList.add('co');$('dice').textContent='Reset aim';$('here').textContent=hole.strokes?'Back to the shot':'Play the hole';shut();mapTextC()}
function closeMap(){map=null;$('mz').classList.add('gone');$('mapui').classList.remove('co');for(const k of GONE)$(k).classList.remove('gone');$('mapui').hidden=true}
function playC(){closeMap();ready();setShotC(1)}
// what the straight line to the aim point has to clear
function clears(){const p=goalP(),d=goalD(),n=Math.round(d);let w=0,b=0;for(let i=3;i<n;i++){const x=hole.x+(p.x-hole.x)*i/n,z=hole.z+(p.z-hole.z)*i/n;if(seaS(x,z)<K.cw*.6)w=i;else if(bkC(x,z))b=i}return w?`Carry ${Math.round(w/YD)+2} yd to clear the water.`:b?`Carry ${Math.round(b/YD)+2} yd to clear the sand.`:''}
function mapTextC(){const p=goalP(),y=Math.round(goalD()/YD),up=riseTo(p),left=Math.round(Math.hypot(hole.pin.x-p.x,hole.pin.z-p.z)/YD);$('spot').innerHTML=`<em>${day?'Hole of the Day'+(day.sun?', Sunday setup':''):COURSE}</em><b>${hole.i+1}. ${K.d.n}</b><span>Par ${hole.par}, ${YDS[hole.i]} yd</span>`;
  $('mapui').children[1].textContent=(map.moved||hole.strokes?'':(day?day.free?'Just for fun. ':'One try counts. ':'')+K.d.tip+' ')+`Aim ${y} yd${Math.abs(up)>=1.5?` (${Math.round(Math.abs(up))} ${up>0?'up':'down'})`:''}${hole.tgt?`, then ${left} to the flag`:', at the flag'}. ${clears()}`;map.bot=Math.max(map.bot||0,H-$('mapui').getBoundingClientRect().top+14)}
function mapTapC(e,first){const M=mapViewC(),x=M.x+(e.clientX-W/2)/M.s,z=M.z+(M.y-e.clientY)/M.s;map.moved=1;if(first&&Math.hypot(W/2+(hole.pin.x-M.x)*M.s+6-e.clientX,M.y-(hole.pin.z-M.z)*M.s-12-e.clientY)<24){hole.tgt=null;map.drag=null;return mapTextC()}
  map.drag=e.pointerId;const X1=clamp(x,K.x0+2,K.x1-2),Z1=clamp(z,K.z0+2,K.z1-2);if(Math.hypot(X1-hole.x,Z1-hole.z)<9)return;hole.tgt={x:X1,z:Z1};mapTextC()}
function drawMapC(now){easeMap();const M=mapViewC(),q=(x,z)=>[W/2+(x-M.x)*M.s,M.y-(z-M.z)*M.s];X.setTransform(D,0,0,D,0,0);X.fillStyle='#2b6672';X.fillRect(0,0,W,H);drawC();slopesMap(M,q,now);
  for(const t of K.tr){if(t.f)continue;const p=q(t.x,t.z);if(p[0]<-20||p[0]>W+20||p[1]<-20||p[1]>H+20)continue;const r=Math.max(2,t.h*(t.s<3?.3:.22)*M.s);el(p[0],p[1],r,r,t.s<3?'#2a5c3c':'#1f4c40');el(p[0]+r*.22,p[1]-r*.22,r*.66,r*.66,t.s<3?'#4b8248':'#2f6a50');el(p[0]+r*.36,p[1]-r*.36,r*.3,r*.3,t.s<3?'#8aa852':'#5d8c58')}
  if(K.obl)for(const L of K.obl){X.setLineDash([5,5]);X.lineDashOffset=0;X.strokeStyle='#0f2e2a88';X.lineWidth=4;X.beginPath();L.forEach((p,i)=>{const s=q(p[0],p[1]);i?X.lineTo(...s):X.moveTo(...s)});X.stroke();X.strokeStyle='#fffdf6';X.lineWidth=2;X.stroke();X.setLineDash([])}
  let g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0f2e2a99');g.addColorStop(.12,'#0f2e2a00');g.addColorStop(.74,'#0f2e2a00');g.addColorStop(1,'#0f2e2acc');X.fillStyle=g;X.fillRect(0,0,W,H);
  const B=q(hole.x,hole.z),p=goalP(),A=q(p.x,p.z),F=q(hole.pin.x,hole.pin.z),tee=hole.lie=='tee'&&hole.par>3,rc=(hole.fes?fesReach():(tee?FULL.dr:FULL.w5)*(1-hole.pct))*YD*M.s,a0=Math.atan2(A[1]-B[1],A[0]-B[0]);X.lineCap='round';
  if(goalD()/YD>120){X.strokeStyle='#fff8ea88';X.lineWidth=1.5;X.setLineDash([3,6]);X.beginPath();X.arc(...B,rc,a0-.34,a0+.34);X.stroke()}
  const ln=(a,b,c,w)=>{X.setLineDash([7,6]);X.lineDashOffset=calm?0:-now/60;X.strokeStyle='#0f2e2a88';X.lineWidth=w+2.5;X.beginPath();X.moveTo(...a);X.lineTo(...b);X.stroke();X.strokeStyle=c;X.lineWidth=w;X.stroke();X.setLineDash([])};if(hole.tgt)ln(A,F,'#fff8eab0',1.6);ln(B,A,'#fff8ea',2.4);
  const tag=(x,y,t,c,f)=>{X.font='700 18px "Barlow Condensed",sans-serif';X.textAlign='center';X.textBaseline='middle';const w=X.measureText(t).width+14;x=clamp(x,w/2+4,W-w/2-4);X.fillStyle=c;X.beginPath();X.roundRect?X.roundRect(x-w/2,y-12,w,24,6):X.rect(x-w/2,y-12,w,24);X.fill();X.fillStyle=f;X.fillText(t,x,y+1)};
  el(F[0],F[1],2.6,2.2,'#12261f');X.strokeStyle='#fffaf0';X.lineWidth=2;X.beginPath();X.moveTo(...F);X.lineTo(F[0],F[1]-26);X.stroke();X.fillStyle='#e8331a';X.beginPath();X.moveTo(F[0],F[1]-26);X.lineTo(F[0]+18,F[1]-21);X.lineTo(F[0],F[1]-15);X.fill();
  if(hole.tgt){const r=9+(calm?0:Math.sin(now/300)*1.5);X.strokeStyle='#0f2e2a99';X.lineWidth=5;X.beginPath();X.arc(...A,r,0,7);X.stroke();X.strokeStyle='#ffd98a';X.lineWidth=2.6;X.stroke();el(A[0],A[1],2.5,2.5,'#ffd98a');const m=B[0]>A[0]?1:-1;tag(A[0]-m*36,A[1],Math.round(goalD()/YD)+'','#12352fe6','#ffd98a');tag((A[0]+F[0])/2+m*24,(A[1]+F[1])/2,Math.round(Math.hypot(hole.pin.x-p.x,hole.pin.z-p.z)/YD)+'','#12352fcc','#fff8ea')}else tag((B[0]+F[0])/2+30,(B[1]+F[1])/2,Math.round(toGo()/YD)+'','#12352fe6','#ffd98a');
  el(B[0]-1.5,B[1]+2.5,7,5,'#0e2a2288');el(B[0],B[1],6.5,6.5,'#ff5a36');el(B[0],B[1],4.5,4.5,'#fffdf6')}
// keep the camera above the land and in sight of the ball
function rideC(b,cx,cz){const gb=gv(b[0],b[2]);let y=gb;for(let i=0;i<9;i++){const t=i/10,g=gv(cx+(b[0]-cx)*t,cz+(b[2]-cz)*t),m=CB<30?1:2.5;y=Math.max(y,(g+m-gb*t)/(1-t)-CH,i?-99:g+(CB<30?2.5:6)-CH)}return Math.min(y,gb+36)}
function turnC(e){const f0=H*.95,py=e.clientY;let x=(e.clientX-W/2)*(goalD()+CB)/f0+cam.x,z=goalD();for(let d=CB*.75;d<CB+650;d*=1.015){const Z=cam.z+d,x1=cam.x+(e.clientX-W/2)*d/f0;if(H*.36+(CH+CY-gv(x1,Z))*f0/d<=py){x=x1;z=Math.max(Z,goalD()*.2);break}}look=clamp(Math.atan2(x,z),-.8,.8)}
$('sc9').onclick=e=>{const a=(e.target.closest('[data-a]')||{dataset:{}}).dataset.a;if(!a)return;if(lbClick(e,a))return;if(day)return dayClick(a);const c=rd(),over=c.end||c.sc.length>8;if(a=='go'){if(over){wkOn?wkNew():newRound();goHole(0)}else if(hole.done||!hole.strokes&&!map)goHole(c.i);else $('sc9').hidden=true}else if(over||!c.sc.length&&!hole.strokes){$('sc9').hidden=true;leaveHole()}
  // ending early: the round is closed for good and never reaches the best score or the list of finished rounds
  else if(e.target.dataset.sure){c.end=1;c.at=null;hole.done=true;save();openCard()}else{e.target.dataset.sure=1;e.target.textContent='Tap again to end';$('cp').textContent=`You have finished ${c.sc.length} of 9 holes. A round that ends early does not count toward your records.`}};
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
// ---------- the ground underfoot
// how the ground tilts where you stand, in degrees, for the way you are aiming: rise to the right, and rise toward the target
function stance(a=0){if(!hole||!(hole.co||hole.pr)||cl=='putter')return[0,0];const k=surf(hole.x,hole.z);if(k=='tee'||k=='green'||k=='sand'||hole.lie=='tee')return[0,0];
  let gx=0,gz=0;for(const[u,v]of[[0,0],[.7,0],[-.7,0],[0,.7],[0,-.7]]){const g=slope(hole.x+u,hole.z+v);gx+=g[0]/5;gz+=g[1]/5}const r=gx*fr.c-gz*fr.s,f=gx*fr.s+gz*fr.c,c=Math.cos(a),s=Math.sin(a),
  e=v=>{const d=Math.atan(v)/R;return Math.sign(d)*Math.min(9,Math.max(0,Math.abs(d)-1))};return[e(r*c-f*s),e(r*s+f*c)]} // the first degree is nothing
// the ball bends toward the low side, leaves higher from an upslope and lower from a downslope. Same slope, same effect, every time
function onSlope(s){const[a,f]=stance(look);if(!a&&!f||s.shank)return s;const k=s.ch?.6:1;s.tilt-=1.15*a*k;s.dir-=.09*a*k;s.launch=Math.max(5,s.launch+f*(s.ch?.5:.75));s.slope=[a,f];return s}
const LOW=1.6; // tilt worth telling you about
function lean(){const[a,f]=stance(0);if(Math.abs(a)<LOW&&Math.abs(f)<LOW)return null;if(Math.abs(a)*1.15>=Math.abs(f)){const up=a*mem.hand>0;return{v:a,w:[up?'Above':'Below','your feet'],t:`Ball ${up?'above':'below'} your feet, so it bends ${a>0?'left':'right'}. Aim a little ${a>0?'right':'left'}.`}}
  return{v:f,f:1,w:[f>0?'Uphill':'Downhill','lie'],t:f>0?'Uphill lie. It flies higher and lands shorter.':'Downhill lie. It comes out low and runs on.'}}
const lieTip=()=>{if(hole.fes)return fesTip();const p=hole.pct?`This lie takes about ${Math.round(pctOf(cl)*100)}% off. The red arrow ignores that and the wind.`:'',l=hole.lean;return l?(hole.pct?`This lie takes about ${Math.round(hole.pct*100)}% off. `:'')+l.t:p};
function lieUI(){const L=$('lie'),le=hole?hole.lean=lean():null;L.hidden=!(hole&&(hole.pct||hole.lie=='first'||le));if(L.hidden)return;const p=pctOf(cl)*100,sand=hole.lie=='sand',k=Math.min(1.6,Math.max(-.45,(p-10)/10));let g='';
  if(hole.lie!='first'&&!p)g='<path d="M-20 33H68V70H-20Z" fill="#6fae4b"/><path d="M-20 33H68V35.500H-20Z" fill="#8fc766"/>';else if(!p)g='<path d="M-20 34H68V70H-20Z" fill="#6fae4b"/>';else if(sand){const y=30-k*9;g=`<path d="M0 ${y+1} Q9 ${y-3} 15 ${y+3} Q24 ${y+9} 33 ${y+3} Q39 ${y-3} 48 ${y+1} V44 H0Z" fill="#f0dcae"/><path d="M5 ${y+9} q8 -3 16 0 M27 ${y+12} q8 -3 16 0" stroke="#c9a978" fill="none"/>`}
  else{if(le)g='<path d="M-20 41H68V72H-20Z" fill="#4f8a3a"/>';for(let i=le?-6:0;i<(le?23:17);i++){const x=1+i*2.9,h=11+k*13+rnd(i+5)*6,b=(rnd(i+40)-.5)*7;g+=`<path d="M${x} 44 Q${x+b*.3} ${44-h*.6} ${x+b} ${44-h}" stroke="${(hole.lie=='fescue'?['#d8c47c','#a9a35a','#ecdca4']:['#8fc766','#5f9a44','#b9d77c'])[((i%3)+3)%3]}" stroke-width="2.4" stroke-linecap="round" fill="none"/>`}}
  // the picture leans with the ground: side on for left and right, toward a little flag for up and down
  const turn=le?-Math.sign(le.v)*Math.min(24,9+Math.abs(le.v)*2.6):0,fl=le&&le.f?`<path d="M40 35v-15" stroke="#fffaf0" stroke-width="1.6"/><path d="M40 20l-9 3.500 9 3.500z" fill="#e8331a"/>`:'';
  const ball='<circle cx="24" cy="23" r="11" fill="#fffdf6"/><path d="M15 29a11 11 0 0 0 19-2 13 13 0 0 1-19 2z" fill="#cfc7b4"/>',small='<circle cx="20" cy="27" r="6.500" fill="#fffdf6"/><path d="M14.500 30.500a6.500 6.500 0 0 0 11.500-1 8 8 0 0 1-11.500 1z" fill="#cfc7b4"/>';
  const name=hole.co&&sand&&bkC(hole.x,hole.z)?.pot?'Pot':hole.co&&sand&&!bkC(hole.x,hole.z)?'Beach':(hole.pr||hole.co)&&sand?(p>=15?'Deep':'Shallow'):sand?'Sand':hole.lie=='first'?'First cut':hole.lie=='fringe'?'Fringe':hole.lie=='fescue'?'Fescue':'Rough';
  L.setAttribute('aria-label',(p?`Lie takes ${Math.round(p)} percent off. `:'')+(le?le.t:''));
  L.innerHTML=`<svg viewBox="0 0 48 44" width="52" height="48" aria-hidden="true">${le?`<g transform="rotate(${turn.toFixed(1)} 24 34)">${fl}${le.f?small:ball}${g}</g>`:ball+g}</svg><div>${p||!le?`<b${p?'':' class="ok"'}>${p?'−':''}${Math.round(p)}%</b><span>${name}</span>${le?`<span class="sl">${le.f?le.w[0].toLowerCase():le.w[0].toLowerCase()+' feet'}</span>`:`<i>${Array.from({length:5},(_,i)=>`<u${p>=(i?10+i*2.4:1)?' class="on"':''}></u>`).join('')}</i>`}`:`<b class="tl">${le.w[0]}</b><span>${le.w[1]}</span>`}</div>`}
// ---------- landings
// what the ground sounds like: k surface, v how hard (0 to 1)
function thud(k,v){if(!ac||!mem.snd||ac.state!='running')return;const t=ac.currentTime,j=.9+Math.random()*.2,sr=ac.sampleRate,out=ac.destination,
  low=(f0,f1,d,g)=>{const o=ac.createOscillator(),a=ac.createGain();o.frequency.setValueAtTime(f0*j,t);o.frequency.exponentialRampToValueAtTime(f1*j,t+d*.7);a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(g*v,t+.004);a.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(a).connect(out);o.start(t);o.stop(t+d+.02)},
  air=(type,f,q,d,g,at=.003)=>{const b=ac.createBuffer(1,Math.ceil(sr*d),sr),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length);const n=ac.createBufferSource(),F=ac.createBiquadFilter(),G=ac.createGain();n.buffer=b;F.type=type;F.frequency.value=f*j;F.Q.value=q;G.gain.setValueAtTime(.0001,t);G.gain.exponentialRampToValueAtTime(g*v,t+at);G.gain.exponentialRampToValueAtTime(.0005,t+d);n.connect(F).connect(G).connect(out);n.start(t)};
  if(k=='green'||k=='fringe'){low(170,74,.13,.42);low(330,165,.08,.30);air('lowpass',900,.6,.05,.34)}
  else if(k=='sand'){low(120,58,.10,.26);air('bandpass',2600,.5,.26,.42,.008);air('highpass',4200,.4,.15,.10,.02)}
  else if(k=='tree'){low(420,250,.06,.34);air('bandpass',1500,2.2,.07,.34);air('highpass',3000,.5,.30,.10,.05)}
  else if(k=='rough'||k=='first'||k=='fescue'||k=='face'){low(112,58,.12,k=='first'?.34:.22);low(250,130,.07,k=='first'?.2:.12);air('lowpass',k=='first'?1100:700,.5,.16,.34,.006)}
  else{low(142,62,.12,.38);low(300,140,.08,.28);air('lowpass',1300,.6,.07,.32)}}
const DUST={green:['#a9d873','#6fa64a','#c9e58f'],fairway:['#b9d77c','#6b9a48','#8a7347'],first:['#9cc364','#5f9444','#b9d77c'],rough:['#8fb35a','#4d7d38','#c5b56a'],sand:['#f3e2b8','#dfc389','#fff4d6','#cda86c'],tree:['#4b8248','#2a5c3c','#8aa852']};
// one touch of the ground (or a tree): [point in flight, surface, speed into it, speed along it]
function landFx(e,n,late){if(e[1]=='lip'||e[1]=='pin'){if(!late)tick(e[1]=='lip'?LIPS:POLE,clamp(.35+e[2]/(e[1]=='lip'?3:12),.3,1));return}const[i,k,vn,vh]=e,p=shot.pts[Math.min(i,shot.pts.length-1)],hard=clamp(vn/17,0,1);
  if((k=='green'||k=='fringe')&&vn>4&&hole){const w=toW(p[0],p[2]);(hole.marks=hole.marks||[]).push([w[0],w[1],.55+.45*hard,Math.atan2(p[0],p[2])]);if(hole.marks.length>14)hole.marks.shift()}
  if(late)return;thud(k,k=='tree'?.8:clamp(.16+.84*hard,.1,1)*(n?.6:1));
  const y=p[1]-gv(p[0],p[2]),big=n?.45:1;burst(p[0],k=='tree'?y:.06,p[2],Math.round((k=='sand'?34:k=='green'||k=='fringe'?8:k=='tree'?22:15)*big*(.5+.5*hard)),(k=='sand'?6:k=='green'?2.6:k=='tree'?3:4)*(.6+.5*hard),DUST[k=='fringe'?'green':k=='fescue'||k=='face'?'rough':k]||DUST.fairway,n||k=='tree'?0:k=='sand'?1.5:1.1)}
// where balls have bitten into the green: they stay for the hole
function marks(){for(const m of hole.marks||[]){const v=toV(m[0],m[1]),p=P(v[0],gv(v[0],v[1]),v[1]);if(!p||p[3]>48||p[3]<1.5)continue;const r=clamp(p[2]*.062*m[2],1.1,11),q=clamp(CH/p[3]*1.15,.2,.7);X.globalAlpha=clamp((48-p[3])/14,0,1);el(p[0],p[1]+r*q*.30,r*1.22,r*q*1.22,'#cfe79a70');el(p[0],p[1],r,r*q,'#24491fc0');el(p[0]-r*.12,p[1]+r*q*.2,r*.62,r*q*.55,'#5b4a2c90')}X.globalAlpha=1}
// coming in to the green: the camera slides ahead and down so the ball drops in front of you, near the flag.
// It does this for every approach that gets near the green, good or bad, and it always keeps the ball in view.
function approach(){const s=shot;s.az=0;if(calm||!hole.co||s.putt||CB<40||hole.tgt)return;const g=pinV(),e=s.pts.at(-1),l=s.pts[Math.min(s.pts.length-1,Math.round(Math.min(s.land,99)*120))];if(Math.min(Math.hypot(e[0]-g[0],e[2]-g[1]),Math.hypot(l[0]-g[0],l[2]-g[1]))>45)return;
  const a=Math.min(g[0],e[0],l[0]),b=Math.max(g[0],e[0],l[0]),half=W/2/(H*.95),d=clamp((b-a)/2/half*1.2+9,19,48),z=Math.min(g[1],e[2],l[2])-d;s.ap={x:(a+b)/2,z,h:4+d*.1,g:Math.max(gv(...g),gv(e[0],e[2]))}}
function swoop(b,gx,gz,cy){const s=shot,A=s.ap,u=clamp((ft/s.land-.42)/.52,0,1),a=s.az=u*u*(3-2*u),x=gx+(A.x-gx)*a;let z=gz+(A.z-gz)*a;if(ft<s.land)z=Math.min(z,b[2]-13,b[2]-(b[1]-(CY+CH))*3.3);
  let y=cy+(A.g+A.h-CH-cy)*a;const gb=gv(b[0],b[2]);for(let i=0;i<9;i++){const t=i/10,g=gv(x+(b[0]-x)*t,z+(b[2]-z)*t);y=Math.max(y,i?(g+.9-Math.max(gb,b[1])*t)/(1-t)-CH:g+2.4-CH)}return[x,z,y]}
// the range ends at the water: a low grassy shore far behind the flags, with lobster boats working the bay
let shore=null;
function bayR(px,hy){
  const p=P(0,0,362);if(!p)return;const h=p[1]-hy,k=p[2];if(h<3)return;
  if(!shore||shore.k!=key){const c=shore=mk(SW*1.5,60);c.k=key;const g=c.getContext('2d');let l=g.createLinearGradient(0,0,0,60);l.addColorStop(0,'#dfc292');l.addColorStop(.45,'#b3ad8e');l.addColorStop(1,'#7fa09a');g.fillStyle=l;g.beginPath();g.moveTo(0,0);for(let x=0;x<=c.width+6;x+=6)g.lineTo(x,50+5*Math.sin(x*.011+1)+3*Math.sin(x*.031)+rnd(x)*1.5);g.lineTo(c.width,0);g.fill();for(let i=0;i<150;i++){g.fillStyle=i%3?'#fff2cc55':'#5f8a8a44';g.fillRect(rnd(i)*c.width,4+rnd(i+200)*40,6+rnd(i+400)*22,1.5)}}
  if(nite()&&!shore.n)shore.n=NV(shore,'#14233f');X.drawImage(nite()?shore.n:shore,px,hy-.5,SW,h*1.2);
}
function boatsR(px,hy){const p=P(0,0,362);if(!p)return;const h=p[1]-hy,k=p[2];if(h<3)return;
  // [picture, how far down the bay, size, speed in m a second, where it starts]; far ones first
  const now=calm?0:last;for(const[b,v,s,m,o]of[[1,.36,.80,3.3,.98],[3,.47,.89,3.3,.10],[0,.57,.96,3.3,1.42],[4,.67,1.02,3.3,.54],[2,.77,1.08,3.3,1.20],[3,.87,1.14,3.3,1.76]]){const[a,sx]=steam(220,m,o,now),w=27*s*Math.max(1,k/1.56)*Math.max(1,H/780),x=P(a-110,0,362)[0],y=hy+h*v+Math.sin(now*.0012+o*9)*.35;if(x<-w*2||x>W+w*2)continue;churn(X,x,y-w*.015,w,sx);X.save();X.translate(x,y);X.scale(sx,1);X.drawImage(boatPic(b,1,w*D),-w/2,-w*.5,w,w*.5556);X.restore()}}
// ---------- the lobster fleet: high flared bow, wheelhouse forward, long low working deck with traps stacked at the stern
const FLEET=[['#f7f1e4','#b3202f','#8f2a22','#cfc5b4'],['#f4efe2','#1f4f86','#7d2a24','#cfc5b4'],['#2f6b58','#f3ead6','#8f2a22','#1f4a3d'],['#7a1a2c','#f3ead6','#2a2226','#4f0f1d'],['#7b2358','#f3ead6','#2b2130','#50153a']],fleet=[];
function boatPic(n,far,px){const step=Math.max(8,Math.round(Math.pow(1.07,Math.round(Math.log(px)/Math.log(1.07))))),nn=far&&nite(),id=(nn?n+20:far?n+9:n)+'/'+step;if(fleet[id])return fleet[id];const[hull,trim,foot,low]=FLEET[n];const l=mk(540,300),q=l.getContext('2d');const poly=(f,...p)=>{q.fillStyle=f;q.beginPath();p.forEach(a=>a.length>2?q.quadraticCurveTo(...a):q.lineTo(...a));q.fill()},box=(f,x,y,w,h)=>{q.fillStyle=f;q.fillRect(x,y,w,h)};
    // traps on deck, stacked unevenly
    for(let r=0;r<3;r++)for(let k=0;k<4-r;k++){const x=58+k*38+r*16,y=176-r*21;box('#6b4a2e',x,y,35,19);box(['#c9a15c','#b88d4a','#d6b373'][(k+r)%3],x+2,y+2,31,15);q.strokeStyle='#5d4127';q.lineWidth=1.6;for(let m=1;m<5;m++){q.beginPath();q.moveTo(x+2+m*6.2,y+2);q.lineTo(x+2+m*6.2,y+17);q.stroke()}q.beginPath();q.moveTo(x+2,y+9.500);q.lineTo(x+33,y+9.500);q.stroke()}
    // mast, boom and aerials
    q.strokeStyle='#4a4f52';q.lineCap='round';for(const[a,b,c,d,w]of[[318,96,318,18,5],[318,44,232,88,3.500],[352,96,360,22,2.200],[338,96,330,40,2]]){q.lineWidth=w;q.beginPath();q.moveTo(a,b);q.lineTo(c,d);q.stroke()}box('#e9e4d8',304,34,28,7);
    // wheelhouse, its roof running back over the deck
    let m=q.createLinearGradient(260,0,400,0);m.addColorStop(0,'#cfc6b8');m.addColorStop(1,'#fffaf0');poly(m,[272,206],[272,104],[384,104],[402,206]);poly('#f3ecdf',[236,104],[238,92],[388,92],[398,104]);box(trim,236,102,160,4);box('#b9b0a2',242,104,5,92);
    box('#2b3b43',282,118,92,28);poly('#23343c',[378,118],[386,118],[392,148],[380,148]);box('#8d8577',284,158,24,46);
    // hull, sheer sweeping up to the bow
    m=q.createLinearGradient(0,170,0,270);m.addColorStop(0,hull);m.addColorStop(1,low);poly(m,[34,196],[270,200,392,186],[470,172,520,138],[508,200,470,262],[48,262]);
    q.strokeStyle=trim;q.lineWidth=8;q.beginPath();q.moveTo(35,203);q.quadraticCurveTo(270,207,392,193);q.quadraticCurveTo(466,180,514,150);q.stroke();poly(foot,[46,246],[479,246],[468,266],[48,266]);box('#00000022',36,212,440,4);
    // buoys over the rail, and the waterline
    ['#ff7a2c','#ffd23f','#ff7a2c','#f4f4ee'].forEach((f,k)=>{q.fillStyle=f;q.beginPath();q.ellipse(250-k*13,212+(k&1)*4,5.500,9,0,0,7);q.fill()});
    q.fillStyle='#fff6e2b0';for(const[x,w]of[[22,70],[120,40],[230,60],[360,44],[440,62]]){q.beginPath();q.ellipse(x+w/2,268,w/2,3.500,0,0,7);q.fill()}

  // shrink in halves to the size it is shown at, so fine detail never shimmers as it moves
  let c=l;while(c.width>step*2.01){const m=mk(c.width/2,c.height/2);m.getContext('2d').drawImage(c,0,0,m.width,m.height);c=m}
  const s=mk(step,step/1.8),h=s.getContext('2d');h.imageSmoothingQuality='high';h.drawImage(c,0,0,s.width,s.height);if(far){h.globalCompositeOperation='source-atop';h.fillStyle=nn?'#0c1736c0':'#f2b98a42';h.fillRect(0,0,s.width,s.height);if(nn){h.globalCompositeOperation='source-over';const k=step/540;h.fillStyle='#ffd88a';h.fillRect(282*k,116*k,96*k,34*k);for(const[x,y,c]of[[318,30,'#fff6dc'],[500,160,'#7dffa0'],[60,186,'#ffb45a']]){oval(h,x*k,y*k,22*k,22*k,c+'50');oval(h,x*k,y*k,Math.max(.7,9*k),Math.max(.7,9*k),c)}}}return fleet[id]=s}
// steaming up and down a stretch of water, coming about at each end: [how far along, which way it points]
function steam(span,spd,ph,now){const T=span/spd,t=(now/1000/T+ph)%2,f=t%1,dir=t<1?1:-1;return[(t<1?t:2-t)*span,dir*clamp(Math.min(f,1-f)*T/1.3,.14,1)]}
const churn=(g,x,y,w,sx)=>{if(calm)return;const d=sx<0?-1:1;g.fillStyle=nite()?'#3d527e':'#fff6e2';for(let i=0;i<5;i++){g.globalAlpha=(.5-i*.085)*Math.abs(sx);g.beginPath();g.ellipse(x-d*w*(.44+i*.13),y,w*(.06+i*.012),w*.011,0,0,7);g.fill()}g.globalAlpha=1};
// on the nine holes: hills and trees nearer than a boat hide it
let hull=null;
function boatsC(now,late){if(!K.fleet)return;for(const b of K.fleet){const[a,sx]=steam(b.w,b.v,b.p,calm?0:now),x=b.x+a,v=toV(x,b.z),d=v[1]-cam.z;if(d<60)continue;const p=P(v[0],-hole.y0,v[1]);if(!p)continue;const h=b.h*p[2],w=h*1.8;if(h<3||p[0]<-w||p[0]>W+w)continue;
    const q=Math.min(D,2),cw=Math.ceil(w*2.4*q)+4,ch=Math.ceil(h*1.3*q)+4;if(!hull||hull.width<cw||hull.height<ch)hull=mk(Math.max(cw,hull?hull.width:0),Math.max(ch,hull?hull.height:0));const g=hull.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,hull.width,hull.height);g.setTransform(q,0,0,q,0,0);
    const ox=p[0]-w*1.2,oy=p[1]-h*1.15,y=p[1]+Math.sin(now*.0012+b.p*9)*h*.012*(calm?0:1),turn=(fr.c<0?-1:1);churn(g,p[0]-ox,y-oy-h*.1,w,sx*turn);g.save();g.translate(p[0]-ox,y-oy);g.scale(sx*turn,1);g.drawImage(boatPic(b.b,0,w*q),-w/2,-h,w,h);g.restore();
    g.globalCompositeOperation='source-atop';g.globalAlpha=(1-Math.exp(-Math.pow(Math.max(d-60,0)/520,1.15)))*.62;g.fillStyle='#e6b080';g.fillRect(0,0,cw,ch);if(late){const u=(p[1]-h*.3-H*.36)/(H*.64);g.globalAlpha=u<.07?.69-u*4.9:Math.max(.05,.345-(u-.07)*1.2);g.fillStyle='#ffc97d';g.fillRect(0,0,cw,ch)}g.globalAlpha=1;g.globalCompositeOperation='destination-out';
    for(const t of HT){if(t.z>=v[1])continue;const e=P(t.x,t.y-.12,t.z);if(!e)continue;const th=t.h*e[2],tw=th*.8;if(Math.abs(e[0]-p[0])>(tw+w*2)/2||e[1]<oy||e[1]-th>p[1]+2)continue;const im=spr[t.s];if(im)g.drawImage(im[0],e[0]-tw/2-ox,e[1]-th*.988-oy,tw,th)}
    const rk=[Math.round(a),cam.x.toFixed(1),cam.z.toFixed(1),(CH+CY).toFixed(1),fr.x,fr.z].join();if(b.rk!=rk){b.rk=rk;b.rv=[];for(let s=-2.2;s<=2.21;s+=.4){const vx=v[0]+s*b.h*.9,q=P(vx,-hole.y0,v[1]),r=ridgeAt(vx,v[1]);if(q)b.rv.push([q[0],Math.min(H,r<p[1]-1.5?r:p[1]+3)])}}const R=b.rv;X.save();X.beginPath();if(R.length>1){const e=R.length-1,l=Math.min(R[0][0],ox)-4,rt=Math.max(R[e][0],ox+cw/q)+4;X.moveTo(l,-20);X.lineTo(l,R[0][1]);for(const[a,c]of R)X.lineTo(a,c);X.lineTo(rt,R[e][1]);X.lineTo(rt,-20);X.closePath()}else X.rect(0,-20,W,p[1]+23);X.clip();X.drawImage(hull,0,0,cw,ch,ox,oy,cw/q,ch/q);X.restore()}}
// ---------- Light graphics: the scene is painted once and kept while the camera is still, so lining up and swinging cost almost nothing
const still={c:null,k:'',n:0,b:null};let cap=false,GP=0,half=false,tickN=0,slowN=0;
// 0 the view is moving, 1 just settled so paint and keep it, 2 reuse it
function stillOn(){if(map||trans>0||shake>.05&&st=='fly')return still.k='',0;const k=[cam.x.toFixed(3),cam.z.toFixed(3),CY.toFixed(3),CH,CB,key,hole?hole.co?'c'+hole.i:hole.pr?'p':'h':'r',hole?hole.x+','+hole.z+','+hole.y0+','+hole.strokes+','+(hole.marks?hole.marks.length:0):target+','+landed.length,fr.x,fr.z,fr.s,st=='down'?1:st=='fly'?2:0,!!grid,nite(),HT.length,C3.hole||'',G3.key||''].join();
  if(k!=still.k){still.k=k;still.n=0;return 0}return ++still.n<2?0:still.n==2||!still.ok?(still.n=2,1):2}
const copyTo=(o,w,h,sy=0)=>{const c=o&&o.width==w&&o.height==h?o:mk(w,h),g=c.getContext('2d');g.clearRect(0,0,w,h);g.drawImage(cv,0,sy,w,h,0,0,w,h);return c};
// the strip where boats pass: what stands in front of them (trees, signs) is found by comparing before and after it was drawn
const strip=()=>{const p=P(0,0,362),hy=H*.36,y=Math.max(0,Math.floor((hy-22)*D)),e=p?Math.ceil((p[1]+8)*D):y;return[y,Math.max(2,e-y)]};
function stripA(){const[y,h]=strip();still.a=copyTo(still.a,cv.width,h,y);still.y=y}
function keepStill(){still.c=copyTo(still.c,cv.width,cv.height);still.ok=true;still.b=null;
  if(!hole&&still.a){const h=still.a.height,c=mk(cv.width,h),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(still.a,0,0);const A=g.getImageData(0,0,c.width,h).data;g.clearRect(0,0,c.width,h);g.drawImage(still.c,0,still.y,c.width,h,0,0,c.width,h);const I=g.getImageData(0,0,c.width,h),B=I.data;for(let i=0;i<B.length;i+=4){const d=Math.abs(A[i]-B[i])+Math.abs(A[i+1]-B[i+1])+Math.abs(A[i+2]-B[i+2]);B[i+3]=d<9?0:Math.min(255,d*9)}g.putImageData(I,0,0);still.b=c}}
// what moves on top of the kept scene
function liveR(now,px,hy){if(!hole){beamR(px,hy,now);boatsR(px,hy);if(still.b)X.drawImage(still.b,0,still.y/D,W,still.b.height/D);for(const i of[4,3,2])flagR(i,now);mower(now);flagR(1,now);flagR(0,now);return}
  if(hole.co)boatsC(now,1);if(grid&&cl=='putter'||grid&&CB<20){GP=2;drawGrid(now);GP=0;if(hole.pr)for(const q of PP)cup(...toV(q.x,q.z));else{const v=pinV();cup(v[0],v[1])}}
  if(hole.pr)PP.map(q=>[toV(q.x,q.z)[1],q]).sort((a,b)=>b[0]-a[0]).forEach(q=>holePin(now,q[1]));else holePin(now)}
// keep the ball flight smooth: sharpness of the ground while moving is traded for speed, and a phone that still can't keep up gets a steady 30 a second
function pace(raw,rest){if(raw>180||raw<=0||rest||half)return;slow=slow?slow*.94+raw*.06:raw;if(st!='fly'||ft<.3){return}if(slow>21&&++slowN>12){slowN=0;const q=mem.lq||.7;if(hole&&hole.co&&q>.46)mem.lq=Math.round((q-.08)*100)/100;else if(slow>27)half=true;slow=0}else if(slow<=21)slowN=Math.max(0,slowN-1)}
function flagR(i,now){const f=flags[i],p=P(f.x*YD,RG*TS,f.y*YD);if(!p||p[3]<9)return;const on=i==target,h=Math.max(on?32:20,5*p[2]),w=Math.max(1.6,h*.035);
    X.strokeStyle='#12302a55';X.lineWidth=w;X.beginPath();X.moveTo(p[0],p[1]);X.lineTo(p[0]-h*.5,p[1]+h*.16);X.stroke();
    for(let k=0;k<5;k++){X.fillStyle=k&1?'#e8331a':'#fffaf0';X.fillRect(p[0]-w/2,p[1]-h*(k+1)/5,w,h/5+.5)}el(p[0],p[1]-h,w,w,'#ffd98a');
    if(!gust){limp(p[0],p[1]-h*.99,h*1.36,on,h>110?f.y:'',now,i+1);return}
    blown(p[0],p[1]-h*.99,h*1.36,on,h>110?f.y:'',now,i+1,wind[0]/gust)}
function mower(now){const t=now/1000*2.6,q=t%104,x=q<52?-26+q:78-q,dir=q<52?1:-1,p=P(x,0,182);if(!p)return;const k=p[2];X.save();X.translate(p[0],p[1]);X.scale(dir*k,k);el(-.4,0,3.6,.4,'#12302a55');X.fillStyle='#2b3432';X.fillRect(-4.6,-.9,2.4,.8);X.strokeStyle='#2b3432';X.lineWidth=.16;X.beginPath();X.moveTo(-2.4,-.6);X.lineTo(-1,-.6);X.stroke();X.fillStyle='#e8a52c';X.fillRect(-1.4,-1.5,3.6,1.1);X.fillStyle='#fff3d0';X.fillRect(-1.2,-2.9,1.9,1.5);X.fillStyle='#4b6a70';X.fillRect(-.9,-2.7,1.3,1.1);X.fillStyle='#b5761b';X.fillRect(-1.5,-3.1,2.4,.3);el(-.8,-.4,.55,.55,'#1b2322');el(1.5,-.4,.5,.5,'#1b2322');X.restore();}
// ---------- at the cup
// small wooden and metal sounds round the hole: [pitch, length, loudness, delay]
function tick(L,v=1){if(!ac||!mem.snd||ac.state!='running')return;for(const[f,d,g,at]of L){const t=ac.currentTime+at,o=ac.createOscillator(),a=ac.createGain(),j=.97+Math.random()*.06;o.type='triangle';o.frequency.setValueAtTime(f*j,t);o.frequency.exponentialRampToValueAtTime(f*j*.82,t+d);a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(g*v,t+.002);a.gain.exponentialRampToValueAtTime(.0004,t+d);o.connect(a).connect(ac.destination);o.start(t);o.stop(t+d+.02)}}
const LIPS=[[1250,.035,.30,0],[620,.05,.22,.004]],POLE=[[2150,.05,.34,0],[1320,.09,.26,.001],[430,.07,.30,0],[2150,.04,.08,.055]],DROP=[[760,.05,.34,0],[300,.09,.40,.004],[690,.045,.26,.085],[270,.07,.26,.088],[640,.04,.17,.15],[600,.035,.10,.20],[560,.03,.06,.235]];
// close in on the cup as the ball gets there, whatever is about to happen to it
function creep(b,gx,gz){const s=shot,g=pinV(),e=Math.hypot(b[0]-g[0],b[2]-g[1]),u=clamp(1-(e-.5)/2.6,0,1);s.cz=Math.max(s.cz||0,u*u*(3-2*u));if(!s.cz)return[gx,gz,null];
  const flat=!hole.co,h=flat?CH:1.25,d=Math.max(flat?CH*2.2:3,Math.min(8,2.5+e*1.35)),a=s.cz,x=gx+((b[0]*.55+g[0]*.45)-gx)*a,z=gz+(Math.min(b[2],g[1])-d-gz)*a,base=rideC(b,cam.x,cam.z);
  return[x,z,flat?null:Math.max(gv(x,z)+.85-CH,base+(gv(b[0],b[2])+h-CH-base)*a)]}
// ---------- Hole of the Day: the date picks the hole, the flag and the wind, the same for everyone. The first try counts
const today=()=>window.__day?new Date(window.__day):new Date(),dayKey=(d=today())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const rd=()=>wkOn&&wkS()?wkS().co:day?day.co:mem[coKey()],firm=()=>!!(day&&day.sun);
function dayPlan(k){const[y,m,d]=k.split('-').map(Number),n=Math.round(Date.UTC(y,m-1,d)/864e5),h=q=>{let v=(n*2654435761+q*40503)>>>0;v=Math.imul(v^v>>>15,2246822519)>>>0;v=Math.imul(v^v>>>13,3266489917)>>>0;return((v^v>>>16)>>>0)/4294967296},sun=new Date(Date.UTC(y,m-1,d)).getUTCDay()==0;
  // every hole comes round once in nine days, in a new order each time
  const c=Math.floor(n/9),o=[0,1,2,3,4,5,6,7,8],r=q=>{let v=(c*2654435761+q*7919)>>>0;v=Math.imul(v^v>>>15,2246822519)>>>0;return((v^v>>>13)>>>0)/4294967296};for(let i=8;i>0;i--){const j=Math.floor(r(i)*(i+1));[o[i],o[j]]=[o[j],o[i]]}
  return{k,i:o[n%9],pin:Math.floor(h(1)*4),v:sun?6.2+h(2)*2.3:1+h(2)*4.6,a:h(3)*6.283,sun}}
function enterDay(){setCourse('sea');initC();if(!C3.ok)return enterCourse('sea');const k=dayKey(),p=dayPlan(k);test=null;$('call').hidden=true;$('mode').setAttribute('aria-pressed',false);if(!mem.dy||mem.dy.k!=k)mem.dy={k,n:0,at:null};
  if(p.sun){const K0=K,b=buildHole(p.i);let w=[-1,p.pin];b.pins.forEach((q,j)=>{let m=99;for(const z of b.bk)m=Math.min(m,Math.hypot(q.x-z.at[0],q.z-z.at[1]));const s=-sdGr(q.x,q.z);const t=20-Math.min(20,Math.min(m,s*2.4));if(t>w[0])w=[t,j]});p.pin=w[1]}
  day={...p,free:!!mem.dy.n};day.co={i:p.i,sc:[],st:[],pin:NINE.map(()=>p.pin),at:day.free?null:mem.dy.at};save();goHole(p.i)}
function dayWind(){const v=day.v,a=day.a;wind=[v*Math.sin(a),v*Math.cos(a)];hw=wind;gust=v;$('wind').hidden=false;$('kmh').textContent=Math.round(v*3.6)+' km/h';if(hole)windView()}
// the hole is over: the first try goes in the book, the rest are for fun
function dayDone(n){if(day.free){day.last=n;return}mem.dy.n=n;mem.dy.at=null;mem.dh=(mem.dh||[]).filter(q=>q.k!=day.k).concat([{k:day.k,i:day.i,n}]).slice(-60);day.last=n;day.first=1;save()}
const DAYN=k=>{const[y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d)};
function dayCard(){const c=day,par=NINE[c.i].par,n=mem.dy&&mem.dy.k==c.k?mem.dy.n:0,H=(mem.dh||[]).slice(-7),name=DAYN(c.k).toLocaleDateString('en-CA',{weekday:'long',month:'long',day:'numeric'}),cell=q=>{const d=q.n-NINE[q.i].par;return`<td><b class="${d<-1?'e':d<0?'b':d>1?'d':d>0?'o':''}">${q.n}</b></td>`},w=s=>String(s).replace(/!$/,'');
  const over=hole&&hole.done;
  $('sc9').innerHTML=`<h3>Hole of the Day</h3><h2>${n?w(sName(n,par)):'Hole '+(c.i+1)}<span>${n?n+' ('+toPar(n-par)+')':'Par '+par}</span></h2><p>${name}. Hole ${c.i+1}, ${NINE[c.i].n}.${c.sun?' Sunday setup.':''}${n?(c.free||!c.first)&&c.last?` This try ${c.last} (${toPar(c.last-par)}).`:'':' Your first try is the one that counts.'}</p>${H.length?`<table class="days"><tr><th>Day</th>${H.map(q=>`<th>${DAYN(q.k).toLocaleDateString('en-CA',{weekday:'short'})}</th>`).join('')}</tr><tr><td>Hole</td>${H.map(q=>`<td>${q.i+1}</td>`).join('')}</tr><tr class="you"><td>You</td>${H.map(cell).join('')}</tr></table>`:''}<div style="margin-top:12px"><button data-a="range">Driving range</button><button data-a="day">${over?'Play it again':'Back to the hole'}</button></div>`;$('sc9').hidden=false}
function dayClick(a){$('sc9').hidden=true;if(a=='range')return leaveHole();if(hole.done){day.free=true;day.first=0;day.co.at=null;day.co.sc=[];day.co.st=[];goHole(day.i)}}
// ---------- practice swing: everything moves as normal, but the ball stays put and nothing is counted
let prac=false,pf=null,pwas=null; // pf: the practice swing being shown; pwas: what the screen said before
const pracCtx=()=>[hole,test,hole&&hole.co?rd().i:0];
function pracUI(){const b=$('prac');b.setAttribute('aria-pressed',prac);b.setAttribute('aria-label',prac?'Practice swing is on. Tap to hit the ball':'Take a practice swing');b.innerHTML='Practice<span>'+(prac?'on':'swing')+'</span>'}
function pracSet(on,quiet){prac=on;pf=trail=null;if(!swing)club={x:0,y:0};
  if(on){pwas={t:['big','side'].map(k=>$(k).innerHTML),tip:$('tip').textContent,ctx:pracCtx(),c:cc()};$('big').textContent='Practice';$('side').textContent='';$('panel').classList.add('off')}
  else if(!quiet){$('gs').innerHTML=$('card').innerHTML='';$('tip').textContent=pwas.tip;$('panel').classList.add('off');
    if(hole){$('big').innerHTML=pwas.t[0];$('side').innerHTML=pwas.t[1]}else{$('big').textContent=NAME[cl].replace(' wedge','');$('side').textContent='This one counts. Flag at '+flags[target].y+' yd'}}
  pracUI()}
$('prac').onclick=()=>{if(st=='fly'||swing||map||!$('sc9').hidden||test&&test.done||hole&&hole.done)return;audio();if(st=='down'){next();cam={x:0,z:-CB}}shut();$('set').hidden=true;$('opt').setAttribute('aria-expanded',false);pracSet(!prac)};
pracUI();
// once a frame: leave practice when the hole, spot or game changes, run the follow-through, show or hide the button
const viewOk=()=>!!(hole&&hole.co)&&st!='fly'&&!swing&&$('sc9').hidden&&!hole.done;
$('vg').onclick=()=>{if(!(hole&&hole.co)||!map)return;audio();playC()};
$('vm').onclick=()=>{if(map||!viewOk())return;audio();openHoleMap()};
let viewK='';function viewTick(){const c=!!(hole&&hole.co),m=!!map,o=c&&(st=='fly'||!!swing||!$('sc9').hidden||!!hole.done),k=[c,m,o].join();if(k==viewK)return;viewK=k;$('view').hidden=!c;$('flag').style.display=c?'none':'';$('view').classList.toggle('off',o);$('vg').classList.toggle('on',!m);$('vm').classList.toggle('on',m);$('vg').setAttribute('aria-pressed',!m);$('vm').setAttribute('aria-pressed',m)}
function pracTick(dt){viewTick();if(prac){const c=pracCtx();if(map||st!='ready'||c.some((v,i)=>v!==pwas.ctx[i]))pracSet(false,1)}
  if(pf&&(pf.t+=dt)>.42&&!pf.k){pf.k=1;if(!swing)club={x:0,y:0}}
  $('prac').classList.toggle('off',st=='fly'||!!swing||!!map||!$('sc9').hidden||!!(hole&&hole.done||test&&test.done))}
// a club moving through air, and a brush of the grass
function whoosh(p,pt){if(!ac||!mem.snd||ac.state!='running')return;const sr=ac.sampleRate,t=ac.currentTime,d=pt?.2:.36,b=ac.createBuffer(1,Math.ceil(sr*d),sr),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
  const n=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),f1=pt?420:650+1100*p,v=(pt?.05:.1+.26*p);n.buffer=b;f.type='bandpass';f.Q.value=.9;f.frequency.setValueAtTime(f1*.6,t);f.frequency.exponentialRampToValueAtTime(f1,t+.05);f.frequency.exponentialRampToValueAtTime(f1*.3,t+d);
  g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(v,t+.045);g.gain.exponentialRampToValueAtTime(.001,t+d);n.connect(f).connect(g).connect(ac.destination);n.start(t)}
function pracHit(len,ang,ms,off){const pt=hole&&cl=='putter',s={...(pt?puttS(len,ang,ms,off):onSlope(impact(len,ang,ms,off,mem.diff,mem.hand,CL[cc()]))),len,ang,ms,off,bend:0,prac:1};
  pf={t:0,len,k:0};trail=swing.p.slice();swing=null;whoosh(Math.min(1,len),pt);if(!pt&&!calm)burst(0,.1,0,5,3,['#8fc47a','#5d9a5f','#b9d77c']);
  const row=(n,v,t,c='')=>`<div class="g"><span>${n}</span><i${c}><b style="left:${clamp(50+v*12,3,97)}%"></b></i><span>${t}</span></div>`,hl=Math.abs(s.heel)<.02?'centre':s.heel>0?'heel':'toe',deg=v=>Math.abs(v)<.3?'straight':Math.abs(v).toFixed(1)+'° '+(v>0?'right':'left');
  $('big').innerHTML=pt?Math.max(1,Math.round(reach(len)))+'<small> ft pace</small>':Math.round(len*100)+'<small>% power</small>';
  $('side').textContent=pt?'Practice stroke':'Practice swing. Ball flight: '+shape0(s).toLowerCase();
  $('tip').textContent=pt?(s.pace>1.04?'Quick stroke. A real putt would run out past your pull.':s.pace<.96?'Slow stroke. A real putt would come up short of your pull.':Math.abs(s.path)>.7?'That stroke went '+(s.path>0?'right':'left')+' of your aim.':'Good stroke. Do the same for real.'):onBeat(s)&&s.flush?'Perfect. Do the same for real.':tip(s);
  $('card').innerHTML='';$('gs').innerHTML=pt?row('Path',s.path/.6,deg(s.path))+timing(s)+row('Strike',s.heel*mem.hand/.06,hl):tmGs(s);$('panel').classList.remove('off')}
// ---------- reading the swing: the same swing gives the same numbers, at any length and on any screen
// P: finger samples {x,y,t}, the last one just over the ball line; tx: the moment it crossed; F: a full pull.
// The swing starts at the last turn before the ball, so you can pull too far and ease back. The clock starts once the
// finger is 4% of this pull on its way, worked out between samples.
function readSwing(P,tx,F){const n=P.length-1,sp=i=>{let h=i;while(h>0&&P[i].t-P[h].t<24)h--;return(P[h].y-P[i].y)/Math.max(1,P[i].t-P[h].t)};
  let pk=0;for(let i=n-1;i>0&&P[i].t>tx-600;i--)pk=Math.max(pk,sp(i));
  let b=0,hi=0;for(let i=n-1;i>=0;i--){if(P[i].y>hi){hi=P[i].y;b=i}if(hi-P[i].y>F*.03)break}
  let i=b+1;while(i<n-1&&sp(i)<pk*.35)i++;while(i>b&&sp(i)>pk*.15)i--;
  let y=0,top=i;for(let g=0;g<n;g++)if(P[g].t>=P[i].t-50&&P[g].t<=P[i].t+1&&P[g].y>=y){y=P[g].y;top=g}
  const l=y-Math.max(2,y*.04);let e=n-1;while(e>0&&P[e].y<l)e--;const u=P[e],w=P[e+1],k=u.y>w.y?clamp((u.y-l)/(u.y-w.y),0,1):0;
  return{y,top,pk,ms:Math.max(20,1.08*(tx-u.t-(w.t-u.t)*k))}}
// power on the meter: follows the finger up and back down, and holds once the club is really swinging
function livePull(s,F){const P=s.p,a=P.at(-1);let h=P.length-1;while(h>0&&a.t-P[h].t<32)h--;const v=(P[h].y-a.y)/Math.max(8,a.t-P[h].t);if(v<F*.0024*clamp(s.pw/F,.35,1))s.pw=Math.max(0,a.y)}
const pullNow=now=>{const a=swing.p.at(-1);if(now-a.t>60)swing.pw=Math.max(0,a.y);return swing.pw};
// a finger held still sends nothing, so note that it was still there just before it moves again
function wake(P,t,F){const n=P.length-1,a=P[n];if(t-a.t<30)return;let h=n;while(h>0&&a.t-P[h].t<24)h--;if(n&&Math.abs(P[h].y-a.y)/Math.max(8,a.t-P[h].t)>F*.002)return;P.push({x:a.x,y:a.y,t:t-12})}
// how far from pure it sounds, 0 to 1: heel and toe as before, and now timing too
const offPure=s=>{const t=s.ms==null?0:(s.ch?.3:.6)*(1-Math.exp(-((offBeat(s)/35)**2)));return Math.max(clamp(Math.abs(s.heel)/.2,0,1)*(s.shank?1:.8),t)};
// ---------- recorded sounds: driver, woods and irons, best strike first, and a club rattle from the bag
const CLIP={"dr": [""+__A[14]+"", ""+__A[15]+"", ""+__A[16]+""], "wd": [""+__A[17]+"", ""+__A[18]+"", ""+__A[19]+""], "ir": [""+__A[20]+"", ""+__A[21]+""], "rt": [""+__A[22]+"", ""+__A[23]+"", ""+__A[24]+""]},CBUF={},CGAIN={dr:[.95,.7,.8],wd:[.95,.92,.95],ir:[.95,.82]},CSET={dr:['dr',1],w5:['wd',.985],hy:['wd',1.035],i3:['ir',.955],i5:['ir',.975],iron:['ir',1],i9:['ir',1.02],w50:['ir',1.035],w54:['ir',1.045],wedge:['ir',1.055]};
// unpacked once, on the first touch, so nothing has to be decoded at the moment of the strike
function loadClips(){if(CBUF.dr||!ac)return;for(const k in CLIP){CBUF[k]=CLIP[k].map(t=>{const r=atob(t),n=r.length>>1,b=ac.createBuffer(1,n,44100),d=b.getChannelData(0);for(let i=0;i<n;i++){const v=r.charCodeAt(2*i)|r.charCodeAt(2*i+1)<<8;d[i]=(v>32767?v-65536:v)/32768}return b});CLIP[k]=null}}
// off is how far from pure, 0 to 1. It picks the clip, then dulls it a little more the worse the strike
function strikePlan(c,off,p,lie){const[k,r0]=CSET[c],t=k=='ir'?off<.25?0:1:off<.12?0:off<.42?1:2,lo=k=='ir'?[0,.25][t]:[0,.12,.42][t],hi=k=='ir'?[.25,1][t]:[.12,.42,1][t],u=clamp((off-lo)/(hi-lo),0,1),j=(Math.random()-.5)*(t?.036:.012);
  let f=t==0?20000-(k=='ir'?9000:5000)*u*u:t==1&&k!='ir'?15000-6000*u:10000-5000*u,g=CGAIN[k][t]*(.2+.8*Math.pow(p,.85))*(1-.2*off);if(lie=='rough'||lie=='fescue'){f=Math.min(f,5200);g*=.78}else if(lie=='first'){f=Math.min(f,12500);g*=.92}
  return{k,t,rate:r0+j,f,g}}
function playClip(b,rate,g,f){const n=ac.createBufferSource(),G=ac.createGain();n.buffer=b;n.playbackRate.value=rate;G.gain.value=g;if(f<19500){const F=ac.createBiquadFilter();F.type='lowpass';F.frequency.value=Math.min(f,ac.sampleRate*.45);F.Q.value=.4;n.connect(F);F.connect(G)}else n.connect(G);G.connect(ac.destination);n.start();return[n,G]}
// full shots off grass use the recordings. Chips, flops and sand keep their own soft sounds
const clipFor=(c,y,lie)=>CBUF.dr&&CSET[c]&&y!='_c'&&y!='_f'&&lie!='sand';
let rat=null,ratN=0;function rattle(){if(!mem.snd)return;audio();if(!ac)return;const go=()=>{loadClips();if(rat)try{rat[1].gain.setTargetAtTime(0,ac.currentTime,.012);rat[0].stop(ac.currentTime+.08)}catch(e){}ratN=(ratN+1+(Math.random()<.4?1:0))%3;rat=playClip(CBUF.rt[ratN],.96+Math.random()*.09,.3,2e4)};if(ac.state=='running')go();else ac.resume().then(go).catch(()=>{})}
// ---------- changing clubs: flick the tab up for more club, down for less, or open the list
const ORDER=['dr','w5','hy','i3','i5','iron','i9','w50','w54','wedge','putter'],bagOf=()=>ORDER.filter(k=>k!='putter'||hole),easy=()=>mem.diff<.9;
function setCl(k){if(!k||k==cl||st!='ready')return;cl=k;rattle();trail=null;if(hole)setClub();else{rcl=cl;bagUI();$('big').textContent=NAME[cl].replace(' wedge','');$('side').textContent='Carries '+FULL[cc()]+' yd with a full swing'}}
// Easy only: how much swing club k needs to reach where you are aiming. The same sum as the red arrow on the meter
function swingFor(k){if(k=='putter')return null;const a=cl,b=ty;try{cl=k;if(!CL[cc()])ty='';if(!hole)return toFlag();if(hole.co||hole.pr&&G3.ok)return need();const g=goalD()/YD;return reach(1.1)<g?9:pull(g)}finally{cl=a;ty=b}}
const swingTxt=k=>{if(!easy())return'';const v=swingFor(k);return v==null?'':v>1.1?'Short':Math.max(1,Math.round(v*100))+'%'};
let tabK='';function tabTick(){const t=cl!='putter'&&easy()&&st!='fly'?swingTxt(cl):'';if(t==tabK&&$('need').textContent==t)return;tabK=t;$('need').textContent=t;$('need').className=t=='Short'?'sh':''}
{const b=$('bag');let f=null,ate=0;
 const step=(d,e)=>{const L=bagOf(),i=L.indexOf(cl)+d;if(i<0||i>=L.length)return;if(st=='down'){if(hole&&hole.done)return;next();cam={x:0,z:-CB}}if(st!='ready')return;shut();$('set').hidden=true;setCl(L[i]);if(!calm&&b.animate)b.firstElementChild.animate([{transform:`translateY(${d*12}px)`,opacity:.15},{transform:'none',opacity:1}],{duration:150,easing:'ease-out'})};
 b.addEventListener('pointerdown',e=>{f={id:e.pointerId,y:e.clientY,n:0};ate=0;try{b.setPointerCapture(e.pointerId)}catch(_){}});
 // the first club comes after a short flick, then one more for every 42 px you keep sliding
 b.addEventListener('pointermove',e=>{if(!f||e.pointerId!=f.id||st=='fly'||swing)return;const d=e.clientY-f.y,lim=f.n?42:20;if(Math.abs(d)>=lim){f.y=e.clientY;f.n++;ate=1;step(Math.sign(d))}});
 for(const n of['pointerup','pointercancel'])b.addEventListener(n,()=>{f=null});
 b.addEventListener('click',e=>{if(ate){ate=0;e.stopImmediatePropagation();e.preventDefault();return}
  // a tap on the arrows moves one club; anywhere else opens the list
  const r=b.getBoundingClientRect();if(e.detail&&e.clientX>r.right-34&&st!='fly'&&!swing){e.stopImmediatePropagation();e.preventDefault();step(e.clientY<r.top+r.height/2?-1:1)}},true);
 b.addEventListener('keydown',e=>{const d=e.key=='ArrowDown'?1:e.key=='ArrowUp'?-1:0;if(d){e.preventDefault();step(d)}})}
// the opening. The word is on screen while the game sets itself up; the shot only streaks through once it is running smoothly,
// so a slow phone sees the same opening as a quick one
{const r=document.documentElement,o=$('intro');let t=0,go=0,skip=0,n=0,last=0,t0=performance.now();
 const end=()=>{if(!go){skip=1;return}clearTimeout(t);r.classList.remove('intro');o.classList.add('out');setTimeout(()=>o.remove(),450);removeEventListener('pointerdown',end,true);removeEventListener('keydown',end,true)},
 start=()=>{go=1;r.classList.remove('load');if(window.PVfirst){removeEventListener('pointerdown',end,true);removeEventListener('keydown',end,true);r.classList.remove('intro');o.remove();return PVgo(1)}if(calm)o.classList.add('still');if(skip)return end();t=setTimeout(end,2000)},
 // two quick frames in a row means it has settled; never wait longer than four seconds
 wait=now=>{if(last&&now-last<70)n++;else n=0;last=now;if(n>=3||performance.now()-t0>4000)start();else requestAnimationFrame(wait)};
 if(document.hidden){r.classList.remove('load','intro');o.remove()}else{addEventListener('pointerdown',end,true);addEventListener('keydown',end,true);requestAnimationFrame(()=>requestAnimationFrame(wait))}}

// ---------- the Flush preview: plays once, the first time the game is opened, and again from Options.
// Black, then the logo, a tour of the screen with small pop-ups, then a robot plays the range (stock, draw, fade), a full
// hole and a hard bunker shot in The Lab with real swings, its finger path drawn on the glass. It ends by fading back
// into the game. Nothing it does is kept: saving is paused while it runs and everything is put back after.
{const P=document.documentElement,LOGO=($('intro')?$('intro').innerHTML:'').replace(/lm2/g,'lm3');
 let on=0,tok=0,snap=null,setI=null,q0=false,night=0,ov=null,cap,spot,fing,blk,hint,tip,path,pts=[],seg=0;
 const mk1=(id,h,t)=>{const e=document.createElementNS(t?'http://www.w3.org/2000/svg':'http://www.w3.org/1999/xhtml',t||'div');e.id=id;if(h)e.innerHTML=h;P.appendChild(e);return e};
 const sleep=ms=>new Promise((ok,no)=>{const k=tok;setTimeout(()=>k==tok&&on?ok():no('stop'),ms)});
 const until=(f,max)=>new Promise((ok,no)=>{const k=tok,t0=performance.now(),l=()=>{if(k!=tok||!on)return no('stop');if(f()||performance.now()-t0>max)return ok();setTimeout(l,50)};l()});
 // after a heavy load (a hole being built) wait for the frames to run smoothly again before carrying on
 const settle=()=>new Promise((ok,no)=>{const k=tok,t0=performance.now();let n=0,l=0;const f=now=>{if(k!=tok||!on)return no('stop');if(l&&now-l<50)n++;else n=0;l=now;n>=4||now-t0>5000?ok():requestAnimationFrame(f)};requestAnimationFrame(f)});
 // a finger on the glass: real touch events, so the game reads the swing exactly as it reads yours
 const pe=(type,x,y)=>cv.dispatchEvent(new PointerEvent(type,{pointerId:71,pointerType:'touch',isPrimary:true,clientX:x,clientY:y,bubbles:true,cancelable:true,buttons:type=='pointerup'||type=='pointercancel'?0:1,pressure:type=='pointerup'?0:.5}));
 const at=(x,y)=>{fing.style.transform=`translate(${x}px,${y}px)`;fing.lx=x;fing.ly=y;if(seg){pts[seg-1].push(x.toFixed(1)+','+y.toFixed(1));path.children[seg-1].setAttribute('points',pts[seg-1].join(' '))}};
 const glide=(dur,f)=>new Promise((ok,no)=>{const k=tok,t0=performance.now(),l=()=>{if(k!=tok||!on)return no('stop');const u=Math.min(1,(performance.now()-t0)/dur);f(u);u<1?setTimeout(l,7):ok()};l()});
 // the finger's path: the pull back in cream, the swipe through in gold, fading after the shot
 const trace=()=>{pts=[[],[]];seg=0;path.innerHTML='<polyline class="bk"/><polyline class="th"/>';path.classList.remove('fade')};
 const fadeTrace=()=>{seg=0;path.classList.add('fade')};
 // what the robot means to do: the swing it draws is real, and these pin the result so it shows the shot it promised
 const force=f=>{window.PVf=f};
 async function swingIt(pull,side,o){o=o||{};const[x0,y0]=ball(),F=full();trace();at(x0,y0);fing.className='on';await sleep(380);fing.className='on dn';$('side').textContent='';pe('pointerdown',x0,y0);await sleep(200);
  const T=y0+F*pull;seg=1;await glide(o.top||900,u=>{const k=u<.5?2*u*u:1-2*(1-u)*(1-u),y=y0+(T-y0)*k;at(x0,y);pe('pointermove',x0,y)});
  if(o.atTop)o.atTop();await sleep(o.hold||160);
  // through the ball: speeding up, so it reaches the ball line about IDEAL after the top
  const E=y0-F*.42,c=Math.pow((T-y0)/(T-E),1/1.7),D=(o.through||IDEAL/1.08+36)/c;seg=2;
  await glide(D,u=>{const k=Math.pow(u,1.7),y=T+(E-T)*k,x=x0+side*F*k*k;at(x,y);pe('pointermove',x,y)});
  pe('pointerup',fing.lx,fing.ly);seg=0;fing.className='';setTimeout(fadeTrace,900)}
 // a quick tap while the ball is in the air speeds it up
 async function hurry(after){await until(()=>st=='fly',1500);await sleep(after||1200);if(st!='fly'||quick)return;const[x,y]=[W*.5,H*.4];pe('pointerdown',x,y);await sleep(60);pe('pointerup',x,y)}
 const landed=()=>until(()=>st=='down'&&!swing&&$('side').textContent||hole&&hole.done,45000).then(()=>sleep(400));
 function say(t,s,below){cap.innerHTML=`<b>${t}</b><span>${s}</span>`;let y=136;if(H<560)y=62;if(below){const r=below.getBoundingClientRect?below.getBoundingClientRect():below;if(r.height)y=r.top+r.height+8}cap.style.top=Math.min(y,H-150)+'px';cap.classList.add('on')}
 const hush=()=>cap.classList.remove('on');
 function light(r,p){if(!r){spot.classList.remove('on');return}p=p==null?6:p;Object.assign(spot.style,{left:r.left-p+'px',top:r.top-p+'px',width:r.width+p*2+'px',height:r.height+p*2+'px'});spot.classList.add('on')}
 // a small pop-up that points at something: above it when it sits low on the screen, below it when it sits high
 function pop(r,txt,side){if(!r){tip.classList.remove('on');return}const up=side?side=='up':r.top+r.height/2>H*.5;tip.innerHTML=txt;tip.className=up?'up':'dn';
  const w=Math.min(230,W-24),cx=r.left+r.width/2,x=clamp(cx-w/2,12,W-12-w);tip.style.width=w+'px';tip.style.left=x+'px';tip.style.setProperty('--ax',clamp(cx-x,16,w-16)+'px');
  tip.style.top=(up?r.top-10:r.top+r.height+10)+'px';requestAnimationFrame(()=>tip.classList.add('on'))}
 const unpop=()=>tip.classList.remove('on');
 const box=id=>$(id).getBoundingClientRect();
 const pt=(x,y,s)=>({left:x-(s||8),top:y-(s||8),width:(s||8)*2,height:(s||8)*2});
 const meterBox=()=>{const[x,y]=ball(),F=full(),cx=x-(H<560?74:clamp(W/2-55,100,150));return{left:cx-19,top:y-26,width:38,height:F*1.1+34}};
 const menu=g=>{$('play').click();return sleep(500).then(()=>{$('go').querySelector(`[data-g=${g}]`).click()})};
 // the putt: the robot reads it the way a good player does, trying lines and paces until one drops
 const angFor=D=>{let a=-80,b=80;for(let i=0;i<40;i++){const m=(a+b)/2;(.22*mem.diff*soft(m,5)<D)?a=m:b=m}return(a+b)/2};
 async function readGreen(){const g=pinV();let best=null,hit=[];
  for(let D=-7;D<=7.01;D+=.35){for(let L=.03;L<1.12;L+=.025){const q=sim({putt:1,path:0,launch:0,tilt:0,spin:0,dir:D,speed:Math.sqrt(1.2*L*hole.full)});
     if(q.holed)hit.push([D,L]);else{const m=Math.hypot(q.x-g[0],q.z-g[1]);if(!best||m<best[2])best=[D,L,m]}}
   await sleep(0)}
  if(hit.length){const byD={};for(const[D,L]of hit)(byD[D]=byD[D]||[]).push(L);const D=+Object.keys(byD).sort((a,b)=>byD[b].length-byD[a].length)[0],Ls=byD[D].sort((a,b)=>a-b);return[D,Ls[Ls.length>>1]]}
  return best?[best[0],best[1]]:[0,.3]}
 async function puttIt(){say('Reading the putt','The robot tries a few lines and paces first. You do it by eye.');const[D,L]=await readGreen();await sleep(900);
  force({len:L,ang:angFor(D),ms:360,off:0});await swingIt(Math.min(1,L),0,{top:1100,hold:260,through:330})}
 // the next full shot of a hole: the club the game picked, and the power on its red arrow
 async function playOn(){let p=.9;try{p=clamp(need()/(1-(hole.pct||0)),.15,1.08)}catch(e){}force({len:p,ang:0});await swingIt(Math.min(1,p),0)}

 async function show(fresh){
  // 1. black, then the word
  if(!fresh){await sleep(40);ov.classList.remove('out');await sleep(900)}
  ov.classList.add('lg');await sleep(3000);
  if($('play').getAttribute('aria-expanded')=='true')$('play').click();
  ov.classList.add('out');P.classList.add('pvon');await sleep(1100);
  // 2. the screen, one piece at a time
  const tour=[
   [()=>box('read'),'Your shot at a glance','The club in your hands, and how far it carries with a full swing.',null,0],
   [()=>box('bag'),'Change clubs','Flick the tab up or down, or tap the little arrows.',async()=>{await sleep(900);setCl('i9');await sleep(900);setCl('iron');await sleep(900)}],
   [()=>box('type'),'Shot type','Normal, Chip, Knockdown and Mcflopper. Each one flies its own way.',async()=>{await sleep(900);$('type').click();await sleep(250);light(box('types'),6);pop(box('types'),'Knockdown flies low under the wind. The wedges add a Chip and the Mcflopper.');await sleep(2600);unpop();shut()}],
   [meterBox,'Power','Pull back further for more. Full is a full swing, and you can push a little past it.',async()=>{await sleep(500);pop(meterBox(),'The meter fills as you pull back.','up');await sleep(2300);unpop()}],
   [()=>box('prac'),'Practice swing','Swing as often as you like. The ball stays put, and you still see your tempo.'],
   [()=>box('moon'),'Night mode','Hit under the lights on the range and in The Lab.',async()=>{await sleep(700);$('moon').click();night^=1;await sleep(1900);$('moon').click();night^=1;await sleep(600)}],
   [()=>box('play'),'Ways to play','Every mode lives in this menu.',async()=>{await sleep(500);$('play').click();await sleep(200);light(box('go'),6);say('Ways to play',(P.classList.contains('nolb')?'The range, a 10-ball challenge, 9 holes and The Lab.':'The range, a 10-ball challenge, 9 holes, the weekly challenge, The Lab and the leaderboards.'),$('go'));await sleep(2800);$('play').click()}]];
  for(const[r,t,s,f]of tour){light(r());say(t,s);await sleep(250);await(f?f():sleep(2300))}
  light(null);hush();await sleep(400);
  // 3. the range: a stock 7-iron, then a draw and a fade
  const[bx,by]=ball(),F=full();
  say('The swing','Press the ball, pull straight back, then swipe straight up through it.');await sleep(1600);
  force({ang:0});await swingIt(.92,0,{atTop:()=>pop(pt(bx,by+F*.92,14),'The pull back sets the power.','up'),hold:700});
  unpop();say('Tempo is everything','A smooth, quick swipe flushes it. Rush it or drag it and the strike leaks.');
  await hurry(1800);await landed(9000);await sleep(300);
  P.classList.add('pvcard');say('The shot card','Carry, spin, curve and timing for every shot.',$('panel'));await sleep(600);
  pop(box('card'),'Timing says how close your swipe was to the ideal beat. Perfect is a flush.','dn');await sleep(3200);unpop();P.classList.remove('pvcard');hush();await sleep(500);
  say('Draw','Finish your swipe up and to the right, and the ball curves from right to left.');await sleep(1700);
  force({ang:11});await swingIt(.92,.3,{atTop:()=>pop(pt(bx+F*.2,by-F*.25,14),'Swipe up and right.','dn'),hold:600});unpop();
  await hurry(2200);await landed(9000);pop(box('read'),$('side').textContent||'A draw.','dn');await sleep(2200);unpop();
  say('Fade','Finish up and to the left, and it curves from left to right.');await sleep(1600);
  force({ang:-11});await swingIt(.92,-.3,{atTop:()=>pop(pt(bx-F*.2,by-F*.25,14),'Swipe up and left.','dn'),hold:600});unpop();
  await hurry(2200);await landed(9000);pop(box('read'),$('side').textContent||'A fade.','dn');await sleep(2200);unpop();hush();
  // 4. a hole: the map first, then play it out
  if(window.WebGLRenderingContext){await menu('nine');await settle();
   if(hole&&hole.co&&map){say('9 holes at Seaside, bi','Every hole starts in the aerial view, so you can plan it before you hit.');await sleep(800);
    pop(box('mapui'),'The hole, its par, and the yardage to your aim point.','up');await sleep(2600);
    pop(pt(W*.5,H*.42,30),'Tap anywhere on the aerial view to move your aim.','dn');await sleep(2600);
    light(box('mz'));pop(box('mz'),'Zoom in to read the slopes on the green.','dn');await sleep(1600);unpop();light(null);$('mz').click();await sleep(2400);$('mz').click();await sleep(900);
    $('here').click();await settle();setCl('dr');
    light(box('read'),4);say('Tee it up','Distance, par and how the hole plays. Downhill plays shorter.');await sleep(2800);light(null);
    pop(meterBox(),'The red arrow is the power that reaches your aim point.','up');await sleep(2800);unpop();
    say('Driver','Full pull, smooth swipe, with a little draw.');await sleep(900);
    force({len:1,ang:4});await swingIt(.98,.08);await hurry(1600);await landed(10000);await sleep(400);
    for(let n=0;n<4&&hole&&hole.co&&!hole.done;n++){pop(box('read'),$('side').textContent||'Landed.','dn');await sleep(2400);unpop();
     await until(()=>st=='down'||hole.done,20000);if(st=='down'&&!hole.done){next();cam={x:0,z:-CB};await until(()=>st=='ready',4000);await sleep(1000)}
     if(!hole||hole.done)break;
     if(cl=='putter'){say('On the green','Beads run downhill and turn yellow, then red, where it is steep. Squares are 3 ft.');await sleep(3200);await puttIt()}
     else{say('Approach',`${NAME[cl]}, picked for the distance. The red arrow shows the power.`);await sleep(2000);await playOn()}
     await hurry(1400);await landed(10000);await sleep(900)}
    if(hole&&hole.done){say(hole.strokes<4?'Birdie':'In the hole',`${hole.strokes} shots on a par ${hole.par}. Your scorecard keeps every hole.`);await sleep(1400);openCard();await sleep(3000);$('sc9').hidden=true}
    hush();await sleep(400)}
   // 5. The Lab: a hard one from the deep bunker
   await menu('short');await settle();
   if(hole&&hole.pr){say('The Lab','A practice green with every kind of shot around it. Pick any spot from the aerial view.');pop(pt(W*.5,H*.45,40),'Run-off, a back ledge, a grass hollow and two bunkers.','dn');await sleep(3400);unpop();
    closeMap();hole.pin=PP[0];hole.x=-23.5;hole.z=13;playSpot();ty='_f';bagUI();await settle();
    say('A tough one','Deep bunker, short-sided, with the flag just over the lip.');await sleep(2200);
    light(box('type'));pop(box('type'),'The Mcflopper: open the face, pop it high, land it soft.','dn');await sleep(2800);unpop();light(null);
    await playOn();await hurry(2400);await landed(9000);await sleep(500);
    say('Nice out',$('side').textContent||'Out and on.');await sleep(2600);
    light(box('mode'));say('Same spot','Hit it again from the same place until you have it.');await sleep(2600);light(null)}}
  hush();
  // 6. back into the game
  ov.classList.add('blank');ov.classList.remove('out');await sleep(1000)}

 // put the game back exactly as it was, then fade back into it
 function close(){const was=on;on=0;tok++;if(!was)return;window.PVon=0;window.PVf=null;
  try{if(swing)pe('pointercancel',fing.lx||0,fing.ly||0)}catch(e){}
  try{if(night){$('moon').click();night=0}}catch(e){}
  try{shut();$('sc9').hidden=true}catch(e){}
  try{if(hole||map)leaveHole();else ready()}catch(e){}
  for(const k of Object.keys(mem))delete mem[k];Object.assign(mem,JSON.parse(snap));Storage.prototype.setItem=setI;quick=q0;
  try{localStorage.setItem('flushPv','1')}catch(e){}
  try{cl=rcl;ty='';bagUI();$('big').textContent=NAME[cl].replace(' wedge','');if(window.rate)rate()}catch(e){}
  P.classList.remove('pvon','pvcard','pv');light(null);hush();unpop();fing.className='';fadeTrace();
  ov.classList.add('blank');ov.classList.remove('lg','out');blk.remove();hint.remove();
  setTimeout(()=>{ov.classList.add('out');
   // one last pointer: it's your turn
   const[x,y]=ball();pop(pt(x,y,16),'Your turn. Press the ball and swing.','up');const go=()=>{unpop();removeEventListener('pointerdown',go,true)};addEventListener('pointerdown',go,true);setTimeout(go,6000);
   setTimeout(()=>{for(const e of[ov,cap,spot,fing,path])e.remove()},1000);setTimeout(()=>tip.remove(),6600)},450)}

 window.PVgo=function(fresh){if(on)return;on=1;tok++;window.PVon=1;
  snap=JSON.stringify(mem);setI=Storage.prototype.setItem;q0=quick;night=0;
  // while it plays nothing reaches storage, so closing the tab half way leaves no trace
  Storage.prototype.setItem=function(k,v){if(k=='flush')return;return setI.call(this,k,v)};
  if(map&&!hole)map=null;
  ov=mk1('pv0',`<div>${LOGO}</div><p>Tap to play</p>`);if(!fresh)ov.className='out';cap=mk1('pvc');spot=mk1('pvs');path=mk1('pvl','',  'svg');fing=mk1('pvf');tip=mk1('pvt');blk=mk1('pvb');hint=mk1('pvk','Skip');hint.setAttribute('role','button');
  // only the small Skip in the corner ends it early, so a stray tap can't
  const eat=e=>{if(!e.isTrusted)return;e.preventDefault();e.stopPropagation();if(e.currentTarget==hint)close()};
  for(const e of[ov,blk,hint])e.addEventListener('pointerdown',eat);
  show(fresh).then(close,close)};
 // first visit only: the page marks it before anything is saved
 window.PVfirst=P.classList.contains('pv');
 $('pvo').onclick=()=>{$('set').hidden=true;$('opt').setAttribute('aria-expanded',false);if(st=='fly'||swing)return;PVgo(0)}}

// ---------- the weekly challenge and the leaderboards
// One nine-hole round a week: the same pins for everyone and, for now, no wind. Play it as often as you like and sign
// a card to post it. Cards go to the shared score database once it is set up (SB), and are always kept on this phone too.
const SB={url:'https://anhlshkydzczdbywuvnq.supabase.co',key:'sb_publishable_dmDuSfdYWWJqhlirlFamRg_g4LeGatA'};
const lbOn=()=>!!(SB.url&&SB.key);
// newer projects hand out a publishable key, older ones a token; only a token also goes in Authorization
const sbH=h=>Object.assign({apikey:SB.key},SB.key.startsWith('eyJ')?{Authorization:'Bearer '+SB.key}:{},h);
const DAYMS=864e5,HFX=4/24; // the week turns over at midnight on Sunday night, Halifax time
const wkNum=()=>Math.floor((Date.now()/DAYMS-HFX+3)/7);
const WEEK=()=>({wind:0}); // this week's setup; later weeks can change it here
const wkDay=(n,d)=>new Date((n*7-3+d)*DAYMS).toLocaleDateString('en-CA',{month:'short',day:'numeric',timeZone:'UTC'});
const wkRange=n=>{const a=wkDay(n,0),b=wkDay(n,6);return a.split(' ')[0]==b.split(' ')[0]?a+'–'+b.split(' ')[1]:a+' – '+b};
const wkLeft=n=>{const d=Math.ceil((n+1)*7-3-(Date.now()/DAYMS-HFX));return d<=1?'Last day':d+' days left'};
const esc=v=>String(v).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const parTxt=d=>d==0?'E':d>0?'+'+d:'−'+(-d);
function wkState(){const n=wkNum(),k=wkKey();if(!mem[k]||mem[k].n!=n){mem[k]={n,co:null,best:0,bsc:null,r:0};save()}return mem[k]}
function wkNew(){const w=wkState();w.co={i:0,sc:[],st:[],pin:NINE.map((_,i)=>(w.n*7+i*5+i*i+cSeed())%4),at:null};save()}
function enterWeekly(c){day=null;if(c)setCourse(c);initC();if(!C3.ok){$('big').textContent='No 3D';$('side').textContent='The nine holes need 3D graphics, and this browser has them switched off.';return}
  test=null;$('call').hidden=true;$('mode').setAttribute('aria-pressed',false);wkOn=true;const w=wkState();if(!w.co||w.co.i>8||w.co.end)wkNew();goHole(w.co.i)}
function wkDone(T,c){const w=wkS();w.r++;hole.best=!w.best||T<w.best;if(hole.best){w.best=T;w.bsc=c.sc.slice()}w.last={T,sc:c.sc.slice(),signed:0}}
// the scorecard, dressed for the weekly round
function wkCard(c,done,T){const w=wkS(),sc=$('sc9');sc.querySelector('h3').textContent='Weekly challenge · '+COURSE;
  const p=$('cp');if(p)p.innerHTML=`Week of ${wkDay(w.n,0)}. ${COURSES[CO].wk[0].toUpperCase()+COURSES[CO].wk.slice(1)}. ${wkLeft(w.n)}.`+(w.best?`<br>Your best this week ${w.best} (${parTxt(w.best-PAR)}), ${w.r} ${w.r==1?'round':'rounds'} played`:'');
  if(done&&!c.end&&w.last){const d=document.createElement('div');d.className='one';d.innerHTML=w.last.signed?'<button data-a="lb">See the leaderboard</button>':'<button data-a="sign">Sign your card</button>';sc.insertBefore(d,sc.lastElementChild)}}

// ---- the cards: one device id per phone; a phone passed around keeps each name apart
const dev=()=>{if(!mem.dev){mem.dev=Math.random().toString(36).slice(2,12);save()}return mem.dev};
let lbV={tab:'w',co:'sea',ten:0,from:null,rows:null,status:''};
async function lbPost(card){mem.lbl=(mem.lbl||[]).concat([card]).slice(-300);save();if(!lbOn())return false;
  try{const r=await fetch(SB.url+'/rest/v1/cards',{method:'POST',headers:sbH({'Content-Type':'application/json',Prefer:'return=minimal'}),body:JSON.stringify({board:card.b,name:card.n,score:card.s,sc:card.sc,diff:card.d,wind:card.w,dev:card.dev})});return r.ok}catch(e){return false}}
async function lbGet(b,low){let rows=[],shared=false;
  if(lbOn())try{const ac=new AbortController(),t=setTimeout(()=>ac.abort(),8000);
    const r=await fetch(`${SB.url}/rest/v1/cards?board=eq.${encodeURIComponent(b)}&select=name,score,sc,diff,wind,dev,created_at&order=score.${low?'asc':'desc'}&limit=1000`,{headers:sbH({}),signal:ac.signal});clearTimeout(t);
    if(r.ok){rows=(await r.json()).map(q=>({n:q.name,s:q.score,sc:q.sc,d:q.diff,w:q.wind,dev:q.dev,t:Date.parse(q.created_at)}));shared=true}}catch(e){}
  rows=rows.concat((mem.lbl||[]).filter(q=>q.b==b));
  // each player's best card: same phone and same name is the same player
  const best=new Map();for(const q of rows){if(typeof q.n!='string'||!isFinite(q.s))continue;const k=q.dev+'|'+q.n.trim().toLowerCase(),o=best.get(k);if(!o||(low?q.s<o.s:q.s>o.s)||q.s==o.s&&q.t<o.t)best.set(k,q)}
  return{rows:[...best.values()].sort((a,c)=>(low?a.s-c.s:c.s-a.s)||a.t-c.t),shared}}
const tags=q=>[q.d<.8?'Easy':q.d>1.2?'Tour':'',q.w?'Wind':''].filter(Boolean).join(' · ');
const boardOf=()=>lbV.tab=='w'?wkBoard(lbV.co,wkNum()):'t'+lbV.ten;

// ---- the leaderboard sheet
async function openLB(tab){shut();if(tab){lbV.tab=tab;if(tab=='w')lbV.co=COS().includes(CO)?CO:'sea'}const n=wkNum(),low=lbV.tab=='w',b=boardOf();lbV.rows=null;drawLB(n);
  const r=await lbGet(b,low);if(b!=boardOf()||$('sc9').hidden||!$('sc9').dataset.lb)return;lbV.rows=r.rows;lbV.status=r.shared?'':lbOn()?'The shared board did not answer, so these are the cards signed on this phone.':'Cards signed on this phone. The shared board for everyone is coming soon.';drawLB(n)}
function drawLB(n){const w=lbV.tab=='w',R=lbV.rows,me=dev();
  const list=R==null?'<p class="lbe">Loading the board…</p>':!R.length?`<p class="lbe">${w?'No signed cards yet this week. Be the first.':'No signed cards yet. Finish a challenge and sign it.'}</p>`:
   '<ol>'+R.map((q,i)=>{const d=w?q.s-parOf(lbV.co):0;return`<li data-a="pc-${i}" class="${q.dev==me?'me':''}"><em>${i&&R[i-1].s==q.s?'':i+1}</em><strong>${esc(q.n)}</strong><small>${tags(q)}</small><b class="${w&&d<0?'un':''}">${w?parTxt(d):q.s}</b><i>${w?q.s:''}</i></li>`}).join('')+'</ol>';
  const sc=$('sc9');sc.dataset.lb=1;
  sc.innerHTML=`<h3>Leaderboards</h3><nav class="cos">${COS().map(c=>`<button data-a="lb-c-${c}" aria-pressed="${w&&lbV.co==c}">${COURSES[c].s}</button>`).join('')}<button data-a="lb-t" aria-pressed="${!w}">10-ball</button></nav>`+
   (w?`<h2>Weekly challenge<span>${wkRange(n)}</span></h2><p class="lbs">${COURSES[lbV.co].n}: nine holes, ${COURSES[lbV.co].wk}. ${wkLeft(n)}.</p>`
     :`<h2>10-ball challenge<span>Best ever</span></h2><nav class="sub"><button data-a="lb-t0" aria-pressed="${!lbV.ten}">Closest to pin</button><button data-a="lb-t1" aria-pressed="${!!lbV.ten}">Called shots</button></nav>`)+
   list+(lbV.status&&R?`<p class="lbs">${lbV.status}</p>`:'')+
   `<div><button data-a="lb-x">Close</button><button data-a="lb-go">${w?'Play this week':'Take the challenge'}</button></div>`;sc.hidden=false}
// one player's card, hole by hole (or ball by ball)
function drawPC(i){const q=lbV.rows&&lbV.rows[i];if(!q)return;const w=lbV.tab=='w',sc=$('sc9'),s=Array.isArray(q.sc)?q.sc:[];let tb='';
  if(w){const cell=(v,k)=>{if(!isFinite(v))return'<td></td>';const d=v-COURSES[lbV.co].h[k].par;return`<td><b class="${d<-1?'e':d<0?'b':d>1?'d':d>0?'o':''}">${v}</b></td>`};
    tb=`<table><tr><th>Hole</th>${COURSES[lbV.co].h.map((_,k)=>`<th>${k+1}</th>`).join('')}<th>Out</th></tr><tr><td>Par</td>${COURSES[lbV.co].h.map(h=>`<td>${h.par}</td>`).join('')}<td>${parOf(lbV.co)}</td></tr><tr class="you"><td>Score</td>${COURSES[lbV.co].h.map((_,k)=>cell(+s[k],k)).join('')}<td><b>${q.s}</b></td></tr></table>`}
  else tb=`<table><tr><th>Ball</th>${s.slice(0,10).map((_,k)=>`<th>${k+1}</th>`).join('')}</tr><tr class="pts"><td>Pts</td>${s.slice(0,10).map(v=>`<td>${isFinite(+v)?+v:''}</td>`).join('')}</tr></table>`;
  const when=q.t?new Date(q.t).toLocaleDateString('en-CA',{weekday:'short',month:'short',day:'numeric'}):'';
  sc.innerHTML=`<h3>${w?'Weekly challenge · '+COURSES[lbV.co].n:'10-ball challenge · '+(lbV.ten?'Called shots':'Closest to pin')}</h3><h2 class="nm"><em></em><span>${w?`${q.s} (${parTxt(q.s-parOf(lbV.co))})`:q.s+' pts'}</span></h2>${tb}<p>${[when?'Signed '+when:'',tags(q)||'Normal forgiveness'].filter(Boolean).join(' · ')}</p><div><button data-a="lb-back">Back</button><button data-a="lb-x">Close</button></div>`;
  sc.querySelector('h2 em').textContent=q.n;sc.hidden=false}
// signing: the weekly card from the scorecard, the 10-ball card from the shot panel
function signSheet(k){const w=k=='w',q=w?wkS()&&wkS().last:lastTen;if(!q)return;const sc=$('sc9');sc.dataset.lb=1;sc.dataset.sg=k;
  sc.innerHTML=`<h3>Sign your card</h3><h2>${w?'Weekly challenge':'10-ball challenge'}<span>${w?`${q.T} (${parTxt(q.T-PAR)})`:q.s+' pts'}</span></h2><label for="sgi">Your name</label><input id="sgi" maxlength="16" autocomplete="nickname" enterkeyhint="done" spellcheck="false"><p class="lbs">It goes on the leaderboard next to this score.${lbOn()?'':' For now, cards are kept on this phone.'}</p><div><button data-a="sg-no">Back</button><button data-a="sg-ok">Sign</button></div>`;
  sc.hidden=false;const i=$('sgi');i.value=mem.nm||'';i.onkeydown=e=>{e.stopPropagation();if(e.key=='Enter')signIt()};setTimeout(()=>{try{i.focus()}catch(e){}},60)}
let lastTen=null,signing=0;
async function signIt(){if(signing)return;const sc=$('sc9'),k=sc.dataset.sg,w=k=='w',i=$('sgi'),name=(i&&i.value||'').replace(/\s+/g,' ').trim().slice(0,16);
  if(!name){i&&i.focus();return}const q=w?wkS().last:lastTen;if(!q)return;signing=1;mem.nm=name;
  const card=w?{b:wkBoard(CO,wkS().n),n:name,s:q.T,sc:q.sc.slice(0,9),d:mem.diff,w:0,dev:dev(),t:Date.now()}:{b:'t'+q.m,n:name,s:q.s,sc:q.pts.slice(0,10),d:mem.diff,w:mem.wind||0,dev:dev(),t:Date.now()};
  const ok=await lbPost(card);q.signed=1;save();signing=0;
  lbV.tab=w?'w':'t';if(w)lbV.co=CO;if(!w)lbV.ten=q.m;await openLB();if(!ok&&lbOn()&&$('sc9').dataset.lb){lbV.status='Saved on this phone. The shared board did not answer, so try signing again later.';drawLB(wkNum())}}
function lbClick(e,a){const sc=$('sc9');
  if(a=='sign'){signSheet('w');return 1}
  if(a=='lb'){lbV.tab='w';lbV.co=CO;openLB();return 1}
  if(!sc.dataset.lb)return 0;
  if(a=='sg-ok'){signIt();return 1}
  if(a=='sg-no'){delete sc.dataset.lb;if(sc.dataset.sg=='w'&&hole&&hole.co)openCard();else sc.hidden=true;return 1}
  if(a=='lb-x'){delete sc.dataset.lb;sc.hidden=true;return 1}
  if(a=='lb-t'){lbV.tab='t';openLB();return 1}if(a.startsWith('lb-c-')){lbV.tab='w';lbV.co=a.slice(5);openLB();return 1}
  if(a.startsWith('cp-')){const[,m,c]=a.split('-');delete sc.dataset.lb;sc.hidden=true;if(hole)leaveHole();m=='w'?enterWeekly(c):enterCourse(c);return 1}
  if(a=='lb-t0'||a=='lb-t1'){lbV.ten=+a[4];openLB();return 1}
  if(a=='lb-back'){drawLB(wkNum());return 1}
  if(a.startsWith('pc-')){drawPC(+a.slice(3));return 1}
  if(a=='lb-go'){delete sc.dataset.lb;sc.hidden=true;if(lbV.tab=='w'){if(!(wkOn&&hole&&CO==lbV.co)){if(hole)leaveHole();enterWeekly(lbV.co)}}else{mem.call=lbV.ten;save();if(hole)leaveHole();if(!test||test.done)$('mode').click()}return 1}
  return 0}
// anything else that opens the sheet is the ordinary scorecard
new MutationObserver(()=>{const sc=$('sc9');if(sc.hidden)delete sc.dataset.lb}).observe($('sc9'),{attributes:true,attributeFilter:['hidden']});
document.addEventListener('click',e=>{if(e.target.id=='sgn'&&lastTen&&!lastTen.signed)signSheet('t')});

// until the shared board is set up, the weekly round and the boards stay out of sight
if(!lbOn())document.documentElement.classList.add('nolb');
// on its own web page (not inside Claude) a phone treats a held finger as a long-press: it can cancel the touch half way
// through a swing, which drops the swing and brings the shot card straight back. Keep the browser's hands off the canvas.
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('touchstart',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
cv.addEventListener('touchmove',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
// the tips box can be put away: a small Hide on the box, and Options > Tips brings it back
{const P=document.documentElement,b=document.createElement('button');b.id='tipx';b.type='button';b.textContent='Hide';b.setAttribute('aria-label','Hide tips');$('panel').appendChild(b);
 const row=$('tips'),sync=()=>{P.classList.toggle('notips',!!mem.notip);for(const x of row.children)x.setAttribute('aria-pressed',+x.dataset.v==(mem.notip?0:1))};
 b.onclick=e=>{e.stopPropagation();mem.notip=1;save();sync()};b.addEventListener('pointerdown',e=>e.stopPropagation());
 row.onclick=e=>{const v=e.target.dataset.v;if(v==null)return;mem.notip=v=='0'?1:0;save();sync()};sync()}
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
  let want=-1;if(hole&&hole.co&&!day){if(hole.i<8)want=hole.i+1}else if(!hole||hole.pr){const c=wkOn&&wkS()&&wkS().co||mem[coKey()];want=c&&c.i<=8&&!c.end?c.i:0}
  if(want<0)return;
  // on the range or in The Lab, warm up the 3D side once you have been still for a moment, so the first hole opens straight away
  if(!hole||hole.pr){if(now-lastTouch<2500)return;if(!warmed){warmed=true;try{initC()}catch(e){}return}}
  if(!C3.ok)return;const e=prepEntry(want);if(C3.hole===e.k)return;prepWant=e;prepRun(e,5)}
requestAnimationFrame(prepTick);
// ---------- night on the range and in The Lab
const nite=()=>!!mem.night&&(!hole||!!hole.pr);
const NV=(c,a,paint)=>{const o=mk(c.width,c.height),g=o.getContext('2d');g.drawImage(c,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=a;g.fillRect(0,0,o.width,o.height);if(paint){g.globalCompositeOperation='source-over';paint(g)}return o};
// range: floodlight poles down both sides, [x, z]. The Lab: a few lamps round the edge, clear of the sand and the mown grass
const POLES=[];for(const z of[4,40,76,112,148,184,220,256])for(const l of[-1,1])POLES.push([l*42.5,z+(l>0?9:0)]);POLES.sort((a,b)=>b[1]-a[1]);
const PH=20,LAMPS=[[-21,58],[15,62],[-32,30],[33.5,43],[-24,-3],[25,3]],LH=6.4;
// how well lit a spot on the range is, 0 dark to 1 right under the lights
const lit=(x,z)=>{let s=0;for(const[a,b]of POLES){const u=(x-a*.45)/20,v=(z-b)/19,w=(x-a)/9,y=(z-b)/9;s+=.62*Math.exp(-(u*u+v*v))+.30*Math.exp(-(w*w+y*y))}return 1-Math.exp(-s*1.25)},litP=(x,z)=>{let s=0;for(const[a,b]of LAMPS)s+=1/(1+((x-a)**2+(z-b)**2)/150);return 1-Math.exp(-s*1.2)};
let nt=null,groundN=null,houseN=null,fesN=null,sprD=null,sprL=null,TGday=null;
// the ground, houses and trees by night. Made the first time they are wanted
function nightSet(){
  const c0=ground[0],w=c0.width,h=c0.height,q=3,lw=w/q,lh=h/q,L=mk(lw,lh),g=L.getContext('2d'),im=g.createImageData(lw,lh),d=im.data,S=GS/q;
  for(let j=0;j<lh;j++)for(let i=0;i<lw;i++){const v=lit((i+.5)/S-GX,GZ-(j+.5)/S),o=(j*lw+i)*4;d[o]=28+v*227;d[o+1]=40+v*208;d[o+2]=74+v*130;d[o+3]=255}g.putImageData(im,0,0);
  const c=mk(w,h),a=c.getContext('2d');a.drawImage(c0,0,0);a.globalCompositeOperation='multiply';a.imageSmoothingQuality='high';a.drawImage(L,0,0,w,h);
  a.globalCompositeOperation='lighter';for(const[x,z]of POLES){const u=(x*.55+GX)*GS,v=(GZ-z)*GS,r=17*GS,m=a.createRadialGradient(u,v,0,u,v,r);m.addColorStop(0,'#ffe9b01c');m.addColorStop(1,'#ffe9b000');a.fillStyle=m;a.fillRect(u-r,v-r,2*r,2*r)}
  // each pole throws a thin shadow away from its neighbours
  a.globalCompositeOperation='source-over';groundN=[c];for(let i=0;i<3;i++){const p=groundN[i],m=mk(p.width/2,p.height/2);m.getContext('2d').drawImage(p,0,0,m.width,m.height);groundN.push(m)}
  fesN=[NV(fes,'#0b1430c8'),NV(fes,'#2a2a1c50')];sprD=spr.map(s=>s.map(c=>NV(c,'#0a1330d4')));
  // trees by lamplight: warm and bright low down, lost in the dark at the top
  sprL=spr.map(s=>s.map(c=>NV(c,(()=>{const l=c.getContext('2d').createLinearGradient(0,0,0,c.height);l.addColorStop(0,'#0c1734d0');l.addColorStop(.45,'#141f3494');l.addColorStop(1,'#1c231c38');return l})())));
  houseN=NV(house,'#0d1736c4',g=>{for(const x of[52,76,120,146,172,206,232]){g.fillStyle='#ffd27a';g.fillRect(x,98,16,26);g.fillStyle='#fff0b8';g.fillRect(x+2,101,12,12);g.fillStyle='#6b4a3a';g.fillRect(x+7,98,2,26);const m=g.createRadialGradient(x+8,111,4,x+8,111,30);m.addColorStop(0,'#ffcf7050');m.addColorStop(1,'#ffcf7000');g.fillStyle=m;g.fillRect(x-22,81,60,58)}});
}
// sky, stars, moon, the far hills with a few lights on, and the tee under its own lamp
function paintN(){nt={k:key};const hy=Math.ceil(H*.36),q=Math.min(D,1.5),c=nt.sky=mk(SW*q,(hy+4)*q),g=c.getContext('2d');g.scale(q,q);let l=g.createLinearGradient(0,0,0,hy);for(const[a,k]of[[0,'#060b1f'],[.45,'#0e1a3c'],[.8,'#1e315c'],[1,'#39507b']])l.addColorStop(a,k);g.fillStyle=l;g.fillRect(0,0,SW,hy+4);
  const sx=130+W*.74,sy=hy-H*.085,r=H*.026;nt.stars=[];
  // a faint band of far stars
  g.save();g.translate(SW*.42,hy*.35);g.rotate(-.42);for(let i=0;i<46;i++){const x=(rnd(i+21)-.5)*SW,R=30+rnd(i+22)*50,m=g.createRadialGradient(x,0,0,x,0,R);m.addColorStop(0,'#a9b8e80e');m.addColorStop(1,'#a9b8e800');g.fillStyle=m;g.fillRect(x-R,-R,2*R,2*R)}g.restore();
  for(let i=0;i<SW*.42;i++){const x=rnd(i+31)*SW,y=Math.pow(rnd(i+32),1.25)*hy*.86,b=rnd(i+33);if(Math.hypot(x-sx,y-sy)<r*2.4)continue;g.globalAlpha=(.25+.75*b**3)*(1-y/hy*.7);const z=b>.93?1.7:b>.7?1.15:.8;oval(g,x,y,z*.62,z*.62,i%7?'#e8eeff':'#ffe9c8');if(b>.9)nt.stars.push([x,y,z,i])}g.globalAlpha=1;
  l=g.createRadialGradient(sx,sy,r*.8,sx,sy,H*.24);l.addColorStop(0,'#dfe8ff66');l.addColorStop(.18,'#b8c8f62e');l.addColorStop(1,'#b8c8f600');g.fillStyle=l;g.fillRect(0,0,SW,hy);
  l=g.createRadialGradient(sx-r*.3,sy-r*.3,r*.1,sx,sy,r);l.addColorStop(0,'#fffdf2');l.addColorStop(.75,'#f2edda');l.addColorStop(1,'#d5d3cf');oval(g,sx,sy,r,r,l);g.save();g.beginPath();g.arc(sx,sy,r,0,7);g.clip();for(const[a,b,s]of[[-.35,-.25,.3],[.1,-.45,.2],[.28,.08,.26],[-.2,.35,.2],[.4,.5,.15],[-.62,.15,.14]])oval(g,sx+a*r,sy+b*r,s*r,s*r*.85,'#b9b7bd5c',a);g.restore();
  const ridge=(y,a,k,k2,o,f)=>{const m=g.createLinearGradient(0,hy-y-a*1.5,0,hy);m.addColorStop(0,k);m.addColorStop(1,k2);g.fillStyle=m;g.beginPath();g.moveTo(0,hy+4);for(let i=0;i<=SW+3;i+=3){const t=i*f+o;g.lineTo(i,hy-y-a*(Math.sin(t)+.5*Math.sin(t*2.3+1)+.2*Math.sin(t*6.1))-rnd(i)*.8)}g.lineTo(SW,hy+4);g.fill()};
  ridge(H*.052,H*.013,'#22355f','#2c4069',.6,.0052);ridge(H*.036,H*.011,'#192a4f','#22345a',2.4,.0075);ridge(H*.023,H*.007,'#101d3b','#182845',4.4,.011);
  for(let i=0;i<26;i++){const x=(rnd(i+51)*.5+.04+(i%3?0:.4))*SW,y=hy-H*(.0155+rnd(i+52)*.008);oval(g,x,y,2.6,2.6,'#ffc76a26');oval(g,x,y,.8,.8,i%5?'#ffd894':'#fff3d8')}
  g.fillStyle='#14233f';g.fillRect(0,hy-H*.014,SW,H*.02); // the bay: one quiet dark blue, the same as the near water
  nt.clouds=mk(clouds.width,clouds.height);{const o=nt.clouds.getContext('2d');o.globalAlpha=.42;o.drawImage(clouds,0,0);o.globalAlpha=1;o.globalCompositeOperation='source-atop';o.fillStyle='#26365fd8';o.fillRect(0,0,nt.clouds.width,nt.clouds.height)}
  // the tee: a lamp over the stall, so the light falls round the ball
  nt.mat=mk(mat.width,mat.height);{const o=nt.mat.getContext('2d'),ms=mat.height/(matH-teeY);o.drawImage(mat,0,0);o.globalCompositeOperation='source-atop';o.scale(ms,ms);o.translate(teeW,-teeY);o.save();o.scale(1.15,1);const R=Math.max(matH*.98,230,W*.42),m=o.createRadialGradient(0,40,12,0,40,R);m.addColorStop(0,'#1a1c2012');m.addColorStop(.35,'#131b2a52');m.addColorStop(.7,'#0c153098');m.addColorStop(1,'#080f26c0');o.fillStyle=m;o.fillRect(-teeW*2,teeY,teeW*4,matH-teeY);const w=o.createRadialGradient(0,30,4,0,30,R*.55);w.addColorStop(0,'#ffe0982e');w.addColorStop(1,'#ffe09800');o.fillStyle=w;o.fillRect(-teeW*2,teeY,teeW*4,matH-teeY);o.restore()}}
const bagN=im=>{if(im.nt)return im.nt;const c=mk(im.naturalWidth,im.naturalHeight),g=c.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-atop';const l=g.createLinearGradient(0,0,c.width,0);l.addColorStop(.3,'#0b143066');l.addColorStop(1,'#0b1430a0');g.fillStyle=l;g.fillRect(0,0,c.width,c.height);return im.nt=c};
function skyN(px,hy,now){if(!nt||nt.k!=key)paintN();if(!groundN)nightSet();X.drawImage(nt.sky,px,-5,SW,hy+9);if(!calm&&!mem.lite){X.fillStyle='#fff';for(const[x,y,z,i]of nt.stars){const a=Math.sin(now/(520+i%9*70)+i);if(a<.2)continue;X.globalAlpha=(a-.2)*.8;X.beginPath();X.arc(px+x,y*(hy+9)/(hy+4)-5,z*.95,0,7);X.fill()}X.globalAlpha=1}}
// a light over the land: cool mist at the skyline
function hazeN(hy){const g=X.createLinearGradient(0,hy,0,H);g.addColorStop(0,'#14233f00');g.addColorStop(.07,'#1a2c5030');g.addColorStop(.25,'#1a2c5000');g.addColorStop(1,hole?'#060d2266':'#060d2200');X.fillStyle=g;X.fillRect(0,hy,W,H)}
// trees, grass and the clubhouse
function treeN(t,im,x,y,w,h,k){const L=hole?litP(t.x,t.z):Math.min(1,lit(Math.sign(t.x)*Math.min(Math.abs(t.x),46+(Math.abs(t.x)-46)*.75),t.z)*1.5),a=X.globalAlpha;if(t.f)X.drawImage(fesN[0],x,y,w,h);else X.drawImage(sprD[t.s][k],x,y,w,h);if(L>.04){X.globalAlpha=a*L;X.drawImage(t.f?fesN[1]:sprL[t.s][k],x,y,w,h);X.globalAlpha=a}}
// target greens keep their colour, a little quieter
function greenN(E,f){const L=lit(f.x*YD,f.y*YD);X.fillStyle=`rgba(10,20,48,${(.62-.46*L).toFixed(3)})`;X.beginPath();for(const n of[1,0]){E.forEach((e,k)=>k?X.lineTo(e[n][0],e[n][1]):X.moveTo(e[n][0],e[n][1]));X.closePath()}X.fill()}
// soft round glow, drawn once and stamped
const GLOW=mk(128,128);{const g=GLOW.getContext('2d'),l=g.createRadialGradient(64,64,0,64,64,64);for(const[a,c]of[[0,'#fffdf0ff'],[.07,'#fff3ccd0'],[.2,'#ffe2985c'],[.5,'#ffd27a1c'],[1,'#ffc86000']])l.addColorStop(a,c);g.fillStyle=l;g.fillRect(0,0,128,128)}
const glow=(x,y,r,a)=>{X.globalCompositeOperation='lighter';X.globalAlpha=a;X.drawImage(GLOW,x-r,y-r,2*r,2*r);X.globalAlpha=1;X.globalCompositeOperation='source-over'};
function poleN(x,z){const b=P(x,0,z);if(!b||b[3]<30)return;const k=b[2],h=PH*k,l=x<0?1:-1,y=b[1]-h,w=Math.max(1.5,k*.34),al=clamp((b[3]-30)/25,0,1);if(b[0]<-h||b[0]>W+h)return;X.globalAlpha=al;
  el(b[0]-l*k*.2,b[1],k*.9,k*.2,'#050b1c88');let g=X.createLinearGradient(b[0]-w/2,0,b[0]+w/2,0);g.addColorStop(l>0?1:0,'#aab3b8');g.addColorStop(.5,'#5d6874');g.addColorStop(l>0?0:1,'#27313f');X.fillStyle=g;X.beginPath();X.moveTo(b[0]-w*.62,b[1]);X.lineTo(b[0]-w*.36,y);X.lineTo(b[0]+w*.36,y);X.lineTo(b[0]+w*.62,b[1]);X.fill();
  // the light it throws, seen in the damp air
  X.globalCompositeOperation='lighter';const tx=b[0]+l*k*20,ty=b[1]+k*.4;g=X.createRadialGradient(b[0]+l*k,y,1,b[0]+l*k,y,h*1.35);g.addColorStop(0,'#ffeebc30');g.addColorStop(.4,'#ffe6a810');g.addColorStop(1,'#ffe6a800');X.fillStyle=g;X.beginPath();X.moveTo(b[0]+l*k*.4,y-k*.4);X.lineTo(tx+l*k*9,ty);X.lineTo(b[0]+l*k*3,ty);X.lineTo(b[0]+l*k*.2,y+k*.5);X.fill();X.globalCompositeOperation='source-over';
  // crossarms and two rows of lamps, turned in toward the grass
  const bw=k*2.9,bh=k*.62;X.fillStyle='#232c39';for(const o of[0,1.05])X.fillRect(b[0]-bw/2+l*k*.35,y+o*k-bh/2,bw,Math.max(1.4,bh));for(const o of[0,1.05])for(let i=0;i<4;i++)el(b[0]+l*k*.35+(i-1.5)*k*.7,y+o*k,Math.max(.8,k*.27),Math.max(.7,k*.24),'#fffbe8');X.globalAlpha=1;
  glow(b[0]+l*k*.35,y+k*.5,Math.max(16,k*7.5),al*.95);if(!mem.lite){X.globalCompositeOperation='lighter';X.globalAlpha=al*.35;X.drawImage(GLOW,b[0]+l*k*.35-k*13,y+k*.5-k*.5,k*26,k);X.globalAlpha=1;X.globalCompositeOperation='source-over'}}
function lampN([a,c]){const v=toV(a,c),y0=gv(...v),b=P(v[0],y0,v[1]);if(!b||b[3]<2.2)return;const k=b[2],al=clamp((b[3]-2.2)/2,0,1),y=b[1]-LH*k,w=Math.max(1.6,k*.13);if(b[0]<-k*9||b[0]>W+k*9)return;X.globalAlpha=al;el(b[0],b[1],k*.5,k*.14,'#050b1c77');
  let g=X.createLinearGradient(b[0]-w/2,0,b[0]+w/2,0);g.addColorStop(0,'#1d2730');g.addColorStop(.6,'#5a6670');g.addColorStop(1,'#222c36');X.fillStyle=g;X.fillRect(b[0]-w/2,y+k*.3,w,(LH-.3)*k);X.fillRect(b[0]-w,b[1]-k*.55,w*2,k*.55);X.fillRect(b[0]-w*1.1,y+k*.36,w*2.2,k*.12);
  // a lantern: warm glass under a small cap
  X.fillStyle='#ffe3a0';X.beginPath();X.moveTo(b[0]-k*.2,y-k*.36);X.lineTo(b[0]+k*.2,y-k*.36);X.lineTo(b[0]+k*.14,y+k*.34);X.lineTo(b[0]-k*.14,y+k*.34);X.fill();el(b[0],y-k*.02,k*.1,k*.22,'#fffdf0');X.strokeStyle='#202a34';X.lineWidth=Math.max(.7,k*.035);X.stroke();X.fillStyle='#202a34';X.beginPath();X.moveTo(b[0]-k*.3,y-k*.35);X.lineTo(b[0],y-k*.66);X.lineTo(b[0]+k*.3,y-k*.35);X.fill();X.globalAlpha=1;glow(b[0],y,Math.max(16,k*3.2),al*.9)}
// slip the lights into the far-to-near order everything else is drawn in
const lampsIn=line=>{if(!nite())return line;const L=line.concat(hole?LAMPS.map(q=>[toV(...q)[1],()=>lampN(q)]):POLES.map(q=>[q[1],()=>poleN(...q)]));return L.sort((a,b)=>b[0]-a[0])};
// The Lab from above: lamps as warm points
function mapN(q,s){for(const[a,c]of LAMPS){const p=q(a,c);glow(p[0],p[1],s*9,.55);el(p[0],p[1],3.2,3.2,'#202a34');el(p[0],p[1],2.1,2.1,'#fff3c8')}}
// the button: a moon by day, a sun by night
const MOON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.6 14.6A8.2 8.2 0 0 1 9.4 4.4a8.2 8.2 0 1 0 10.200 10.200z"/></svg>',SUNI='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.300"/><path d="M12 2.500v2.600M12 18.900v2.600M2.500 12h2.600M18.900 12h2.600M5.300 5.300l1.800 1.800M16.900 16.900l1.800 1.800M5.300 18.700l1.800-1.800M16.900 7.100l1.800-1.800"/></svg>';
let nui='';function nightTick(){const on=nite(),show=!hole||!!hole.pr,co=!!(hole&&hole.co),k=on+'|'+show+'|'+co+'|'+!!(st=='fly'||swing);if(k==nui)return;nui=k;const b=$('moon');b.hidden=!show;b.classList.toggle('off',st=='fly'||!!swing);document.documentElement.classList.toggle('nt',on);document.documentElement.classList.toggle('crs',co);b.innerHTML=on?SUNI:MOON;b.setAttribute('aria-label',on?'Switch to day':'Switch to night')}
$('moon').onclick=()=>{if(st=='fly'||swing)return;mem.night=mem.night?0:1;save();G3.key='';still.k='';if(!calm)trans=.9;nightTick()};
// ---------- the lighthouse across the water from the range: a white shingled tower with a red lantern, standing on the far shore past the water
const LH_=[null,null];
function lightPic(n){if(LH_[n])return LH_[n];const s=6,c=mk(150*s,62*s),g=c.getContext('2d');g.scale(s,s);const poly=(f,...p)=>{g.fillStyle=f;g.beginPath();for(let i=0;i<p.length;i+=2)i?g.lineTo(p[i],p[i+1]):g.moveTo(p[i],p[i+1]);g.fill()},grad=(x0,x1,...k)=>{const l=g.createLinearGradient(x0,0,x1,0);k.forEach((q,i)=>l.addColorStop(i/(k.length-1),q));return l},by=51;
  // the tower: eight sides, light from the right
  const tx=64,T=15,w0=6.4,w1=3.5;poly(grad(tx-w0,tx+w0,'#b3a9ad','#d9cfcc','#fffaf0','#fff6e6','#f3dfc6'),tx-w0,by,tx-w1,T,tx+w1,T,tx+w0,by);
  g.strokeStyle='#8f858a3c';g.lineWidth=.28;for(let y=T+2;y<by;y+=1.9){const w=w1+(w0-w1)*(y-T)/(by-T);g.beginPath();g.moveTo(tx-w,y);g.lineTo(tx+w,y);g.stroke()}for(const k of[-.42,.38]){g.beginPath();g.moveTo(tx+w0*k,by);g.lineTo(tx+w1*k,T);g.stroke()}
  for(const[y,r]of[[22,1],[32,1.15]]){g.fillStyle='#a8382f';g.fillRect(tx-r-.5,y-.9,2*r+1,1);g.fillStyle='#46586a';g.fillRect(tx-r,y,2*r,2.9)}g.fillStyle='#8e3a30';g.fillRect(tx-1.5,by-4.8,3,4.8);
  // gallery, rail, lantern, cap
  poly('#8e2f29',tx-w1-.4,T,tx-w1-1.9,T-1.5,tx+w1+1.9,T-1.5,tx+w1+.4,T);g.fillStyle='#c4402f';g.fillRect(tx-w1-2.1,T-2,2*w1+4.2,.9);g.strokeStyle='#8e2f29';g.lineWidth=.35;for(let i=0;i<=8;i++){const x=tx-w1-1.8+(2*w1+3.6)*i/8;g.beginPath();g.moveTo(x,T-2);g.lineTo(x,T-4.1);g.stroke()}g.beginPath();g.moveTo(tx-w1-1.9,T-4.1);g.lineTo(tx+w1+1.9,T-4.1);g.stroke();
  g.fillStyle='#ffe7ae';g.fillRect(tx-2.4,T-7.4,4.8,5.5);g.fillStyle='#b8392d';for(const x of[-2.6,-.9,.6,2.1])g.fillRect(tx+x,T-7.6,.5,5.8);g.fillRect(tx-2.6,T-3,5.2,1.2);poly(grad(tx-4,tx+4,'#8e2a26','#c8412f','#e0583f'),tx-3.6,T-7.3,tx-1.6,T-10,tx,T-11,tx+1.6,T-10,tx+3.6,T-7.3);oval(g,tx,T-11.4,.75,.75,'#c8412f');
  // evening haze by day, moonlit dusk by night with the windows lit
  g.globalCompositeOperation='source-atop';if(!n){const l=g.createLinearGradient(0,0,0,60);l.addColorStop(0,'#eab08c3a');l.addColorStop(1,'#c9918a96');g.fillStyle=l;g.fillRect(0,0,150,62)}else{g.fillStyle='#101d3fb4';g.fillRect(0,0,150,62);g.globalCompositeOperation='source-over';g.fillStyle='#ffd68a';g.fillRect(tx-1.15,32,2.3,2.9);g.fillStyle='#fff6d8';g.fillRect(tx-2.1,T-7.2,4.2,4.4)}
  // keep it crisp when it is drawn small
  let o=c;for(let w=Math.max(60,Math.ceil(150*LS()*D));o.width>w*2;){const d=mk(o.width/2,o.height/2),q=d.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(o,0,0,d.width,d.height);o=d}return LH_[n]=o}
const LS=()=>clamp(H/900,.62,1.05)*.62,LB=H_=>H_*.0185,LX=px=>px+130+W*(W>H?.335:.395);
let lkey='';function lightR(px,hy){const k=W+'x'+H+'x'+D;if(k!=lkey){lkey=k;LH_[0]=LH_[1]=null}const s=LS(),x=LX(px);if(x<-90||x>W+90)return;X.drawImage(lightPic(nite()?1:0),x-64*s,hy-LB(H)-51*s,150*s,62*s)}
// the lamp by night: it turns once every eight seconds, two faint beams sweeping the dark and a soft flash when it faces you
function beamR(px,hy,now){if(!nite())return;const s=LS(),x=LX(px),y=hy-LB(H)-40.9*s;if(x<-200||x>W+200)return;const a=calm?1.1:now/8000*6.2832,c=Math.cos(a),f=Math.pow(Math.max(0,Math.abs(Math.sin(a))),26);
  if(!calm&&!mem.lite){X.globalCompositeOperation='lighter';for(const d of[1,-1]){const L=d*c*Math.min(W,H)*.42;if(Math.abs(L)<6)continue;const g=X.createLinearGradient(x,0,x+L,0),al=.30*Math.min(1,Math.abs(c)*1.4);g.addColorStop(0,`rgba(255,240,200,${al})`);g.addColorStop(.35,`rgba(255,236,190,${al*.35})`);g.addColorStop(1,'rgba(255,236,190,0)');X.fillStyle=g;const w=Math.abs(L)*.045;X.beginPath();X.moveTo(x,y-.9);X.lineTo(x+L,y-w);X.lineTo(x+L,y+w);X.lineTo(x,y+.9);X.fill()}X.globalCompositeOperation='source-over'}
  glow(x,y,(9+20*f)*s,.55+.4*f)}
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
  for(const p of d.post||[])on(p[0]*Y,p[1]*Y,5.5,9);
  for(const P of k.obl||[]){for(let i=1;i<P.length;i++){const A=P[i-1],B=P[i],l=Math.hypot(B[0]-A[0],B[1]-A[1]);for(let s=0;s<l;s+=20){const t=s/l;on(A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,1.5,10)}}on(P[P.length-1][0],P[P.length-1][1],1.5,10)}
  for(const p of d.shed||[])on(p[0]*Y,p[1]*Y,6.5,11);
  for(const p of d.stone||[])on(p[0]*Y,p[1]*Y,p[2]||1.6,12);
  for(const p of d.mtn||[])T.push({x:p[0]*Y,z:p[1]*Y,y:0,h:p[2]||380,s:13,f:1})}
// ---------- club picker
const ARC={'':'M3 21Q16 -3 33 21',_c:'M3 21Q9 8 16 20Q19 17 22 20.500L33 21',_k:'M3 21Q18 9 33 21',_f:'M9 21Q17 -19 26 21'};
function bagUI(){if(!CL[cc()])ty='';const tb=$('type');tb.hidden=cl=='putter';tb.innerHTML=arc(ty)+TY[ty];$('traj').hidden=ty!='_c';if(ty=='_c')setTraj(mem.traj);tb.setAttribute('aria-label','Shot type: '+TY[ty]+'. Tap to change');$('bag').innerHTML='<b>'+NAME[cl]+'</b>'+(cl=='putter'?'<i id="need" hidden></i>':`<span>${FULL[cc()]} yd<i id="need"></i></span>`)+(L=>`<svg class="ar" viewBox="0 0 14 30" aria-hidden="true"><path d="M2 10l5-5 5 5"${L[0]==cl?' opacity=".25"':''}/><path d="M2 20l5 5 5-5"${L.at(-1)==cl?' opacity=".25"':''}/></svg>`)(bagOf());tabK='-';$('clubs').innerHTML=bagOf().map(k=>`<button data-c="${k}" aria-pressed="${k==cl}">${NAME[k]}<span>${k=='putter'?'green':FULL[k]}</span>${$('clubs').hidden||!easy()||k=='putter'?'':(t=>`<em${t=='Short'?' class="sh"':''}>${t}</em>`)(swingTxt(k))}</button>`).join('')}
const shut=()=>{$('types').hidden=true;$('type').setAttribute('aria-expanded',false);$('go').hidden=true;$('play').setAttribute('aria-expanded',false);$('clubs').hidden=true;$('bag').setAttribute('aria-expanded',false)};
$('bag').onclick=()=>{if(st=='fly'||swing)return;if(st=='down'){if(hole&&hole.done)return;next();cam={x:0,z:-CB}}const o=$('clubs').hidden;$('set').hidden=true;$('clubs').hidden=!o;bagUI();$('bag').setAttribute('aria-expanded',o);if(o)midClub()};
const midClub=()=>{const c=$('clubs'),b=c.querySelector('[aria-pressed=true]');if(b)c.scrollTop=b.offsetTop-(c.clientHeight-b.offsetHeight)/2;edgeClub()},edgeClub=()=>{const c=$('clubs');c.style.setProperty('--l',c.scrollTop>4?'22px':'0px');c.style.setProperty('--r_',c.scrollTop<c.scrollHeight-c.clientHeight-4?'22px':'0px')};
$('clubs').addEventListener('scroll',edgeClub,{passive:true});
$('clubs').onclick=e=>{const b=e.target.closest('button');if(!b||st!='ready')return;setCl(b.dataset.c);shut()};
const TYI={'':'Full flight',_c:'Short, with a trajectory slider',_k:'Low and piercing',_f:'Sky high, stops dead'};
$('type').onclick=()=>{if(st=='fly'||swing)return;if(st=='down'){if(hole&&hole.done)return;next();cam={x:0,z:-CB}}const b=$('types'),o=b.hidden;shut();$('set').hidden=true;b.hidden=!o;$('type').setAttribute('aria-expanded',o);
  b.innerHTML=['','_c','_k','_f'].filter(t=>CL[cl+t]).map(t=>`<button data-t="${t}" aria-pressed="${t==ty}">${arc(t)}<b>${TY[t]}</b><span>${FULL[cl+t]} yd</span><small>${TYI[t]}</small></button>`).join('')};
$('types').onclick=e=>{const b=e.target.closest('button');if(!b||st!='ready')return;ty=b.dataset.t;shut();bagUI();gk='';guide=null;if(ty=='_c')peek=performance.now()+1600;
  $('side').textContent=`${TY[ty]}${ty?'':' shot'}. Full swing ${FULL[cc()]} yd`};
const arc=t=>`<svg viewBox="0 0 36 24" width="32" height="22" aria-hidden="true"><path d="M1 22H35" stroke="currentColor" opacity=".35"/><path d="${ARC[t]}" fill="none" stroke="#ff7a52" stroke-width="2.6" stroke-linecap="round"/></svg>`;
// trajectory slider
let peek=0;
let KBs='';function knobBall(){const k=$('knob'),w=mem.lite?'l':'f';if(KBs==w)return;KBs=w;if(w=='l'){k.style.background=k.style.width=k.style.height=k.style.margin='';return}const b=dimBall(20,0,1);k.style.width=k.style.height='40px';k.style.margin='0 0 -20px -20px';k.style.background='url('+b.c.toDataURL()+') 50% 50%/'+b.s+'px '+b.s+'px no-repeat'}
const trajUI=()=>{knobBall();const t=mem.traj;$('knob').style.bottom=t*100+'%';$('tfill').style.height=t*100+'%';$('traj').setAttribute('aria-valuenow',Math.round(t*100));$('traj').setAttribute('aria-valuetext',t<.34?'Low, less spin, more roll':t>.66?'High, more spin, stops quickly':'Medium')};
const slide=t=>{setTraj(clamp(Math.round(t*50)/50,0,1));trajUI();gk='';guide=null;peek=performance.now()+1600};
{const T=$('traj'),at=e=>{const b=$('trk').getBoundingClientRect();slide((b.bottom-e.clientY)/b.height)};let id=null;
T.onpointerdown=e=>{if(st!='ready'||swing)return;id=e.pointerId;shut();audio();try{T.setPointerCapture(id)}catch(_){}at(e);e.preventDefault()};T.onpointermove=e=>{if(e.pointerId===id)at(e)};T.onpointerup=T.onpointercancel=e=>{if(e.pointerId===id){id=null;save();peek=performance.now()+1200}};
T.onkeydown=e=>{const d={ArrowUp:.1,ArrowRight:.1,ArrowDown:-.1,ArrowLeft:-.1}[e.key];if(d){slide(mem.traj+d);save();e.preventDefault()}}}
setTraj(clamp(+mem.traj||0,0,1),1);trajUI();
bagUI();
// ---------- effects
let bits=[],shake=0,landedFx=false;const birds=[0,1,2,3,4].map(i=>({o:i*23+rnd(i)*14,y:.1+rnd(i+5)*.1}));
function burst(x,y,z,n,s,cols,ring){const f=gv(x,z);y+=f;if(calm)n=Math.min(n,4);for(let i=0;i<n;i++)bits.push({f,x,y,z,u:(Math.random()-.5)*s,v:(.4+Math.random())*s*.75,w:(Math.random()-.3)*s,t:0,l:.5+Math.random()*.5,c:cols[i%cols.length],r:.05+Math.random()*.09});if(ring)bits.push({f,x,y:f,z,t:0,l:.7,ring})}
const BODY=new Path2D('M-29 -21 L-22 1 C-20 8 -17 11.6 -11 12.6 Q4 15.4 18 12.6 C25.4 10.8 28.6 4 27.6 -4 C26.8 -11.6 22.6 -15.8 17 -14.4 L-8 -5 C-12.5 -3.4 -14.6 -5 -16.2 -9 L-21.8 -23.6 Z'),
CAV=new Path2D('M-9.5 -1.6 L16.6 -11.3 C20.4 -12.3 23.2 -9.6 23.9 -5 C24.3 -1.6 23.6 .6 22 1.5 C14 .6 6 2.2 -2 4.4 C-6.6 5.6 -10.8 4.6 -11.6 2.4 C-12.1 .6 -11.4 -.9 -9.5 -1.6 Z'),
MUS=new Path2D('M-15.5 8.2 C-9 9.4 -2 6.8 5 4.9 C12 3.1 19 2.8 25.2 4.1 C24 8 21.6 10.6 17.6 11.5 Q4 14.1 -10.6 11.6 C-13 11 -14.6 9.8 -15.5 8.2 Z');
// The shaft dissolves into a short run of segments. They fill as you pull back, so it doubles as a power gauge.
function neck(x,y,a,now,p,q=1){X.save();X.translate(x,y);X.rotate(a);X.scale(q,q);X.translate(-1.2,0);X.lineCap='butt';
  let g=X.createLinearGradient(0,-3.6,0,3.6);g.addColorStop(0,'#0b1012');g.addColorStop(.4,'#5a686f');g.addColorStop(1,'#0f1517');X.fillStyle=g;X.beginPath();X.moveTo(0,-3.75);X.lineTo(6,-3);X.lineTo(6,3);X.lineTo(0,3.75);X.fill();X.fillStyle='#17191b';X.fillRect(-.6,-3.75,1.2,7.5);
  g=X.createLinearGradient(0,-2.6,0,2.6);g.addColorStop(0,'#2a3438');g.addColorStop(.4,'#d4dcdd');g.addColorStop(1,'#3d494e');X.fillStyle=g;X.beginPath();X.moveTo(6,-2.5);X.lineTo(13,-2.4);X.lineTo(11,2.4);X.lineTo(6,2.5);X.fill();
  const n=7;let d=13.6;for(let i=0;i<n;i++){const L=5.4-i*.42,w=2.35-i*.13,on=p>(i+.5)/n,over=p>1.005,sh=calm?0:Math.max(0,Math.sin(now/420-i*.75))*.28,al=on?1:(.95-i*.1)*(.8+sh);
    if(on){X.globalAlpha=A0*.3;X.fillStyle=over?'#ff5a36':'#ffd98a';X.beginPath();X.ellipse(d+L/2,0,L*1.05,w*2.5,0,0,7);X.fill()}
    X.globalAlpha=A0*al;X.fillStyle=on?(over?'#ff6a44':'#ffe6a6'):g;X.beginPath();X.moveTo(d+1.6,-w);X.lineTo(d+L+1.6,-w);X.lineTo(d+L-.2,w);X.lineTo(d-.2,w);X.fill();d+=L+1.5+i*.42}
  X.restore()}
let A0=1;
// Club heads: our own designs, modelled and lit in 3D, stored as pictures. Each entry is x, y, width, height, neck x, neck y, neck angle, neck radius, picture.
// prettier-ignore
const HEAD={dr:[-38.0,-42.86,69.31,50.14,-35.22,-40.96,-2.064,3.0,''+__A[25]+''],
w5:[-33.38,-35.78,60.63,41.93,-30.38,-33.93,-2.064,3.06,''+__A[26]+''],
hy:[-30.83,-33.38,54.97,37.68,-27.85,-31.44,-2.064,3.06,''+__A[27]+''],
i3:[-33.28,-32.31,58.75,33.19,-30.0,-30.46,-2.018,3.3,''+__A[28]+''],
i5:[-33.28,-32.31,58.33,33.19,-30.0,-30.46,-2.018,3.3,''+__A[29]+''],
iron:[-33.28,-32.31,58.33,33.33,-30.0,-30.46,-2.018,3.3,''+__A[30]+''],
i9:[-33.28,-32.31,58.33,33.33,-30.0,-30.46,-2.018,3.3,''+__A[31]+''],
w50:[-33.28,-32.31,59.31,33.19,-30.0,-30.46,-2.018,3.3,''+__A[32]+''],
w54:[-33.28,-32.31,59.31,33.19,-30.0,-30.46,-2.018,3.3,''+__A[33]+''],
wedge:[-33.28,-32.31,59.31,33.19,-30.0,-30.46,-2.018,3.3,''+__A[34]+''],
putter:[-22.65,-20.85,45.27,33.92,-20.27,-19.16,-1.962,2.06,''+__A[35]+'']};
const HI={};for(const k in HEAD){const i=new Image();i.src='data:image/webp;base64,'+HEAD[k][8];HI[k]=i}
const CK=.74;const spot=k=>k=='putter'?[2,5]:k=='dr'?[3.4,18]:k=='w5'?[3.4,15.5]:k=='hy'?[3.4,14]:[1.8,13];
function head(up,z,ghost,now=0,p=0){const k=cl=='putter'&&!hole?'iron':cl,H_=HEAD[k],[ax,ay]=spot(k),im=HI[k],big=STAMP[k];X.save();X.translate(ax*z,ay*z);if(ty=='_f')X.rotate(.1);X.scale(z,z*(ty=='_f'?.9:ty=='_k'?1.04:1));
  if(im.complete&&im.naturalWidth){const q=X.imageSmoothingQuality;X.imageSmoothingQuality='high';X.drawImage(headAt(k,im,z),H_[0],H_[1],H_[2],H_[3]);X.imageSmoothingQuality=q}
  if(!ghost){if(big){const w=TALLW[k];X.save();X.translate(w?-1.5:-9.6,w?-3.1:-4.4);X.rotate(w?-.1:.02);X.scale(mem.hand,1);X.textAlign='center';X.textBaseline='middle';X.font='700 5.6px "Barlow Condensed",sans-serif';X.fillStyle='#ffffff99';X.fillText(big,0,.45);X.fillStyle='#1c2326';X.fillText(big,0,0);X.restore()}
    neck(H_[4],H_[5],H_[6],now,p,H_[7]*1.04/3.75)}X.restore()}
const TALLW={w50:1,w54:1,wedge:1};
// each club picture is stepped down in halves to the size it is shown at, so the edges stay clean instead of grainy
const HBC={};function headAt(k,im,z){const need=HEAD[k][2]*z*D*1.15,key=k+'|'+Math.ceil(Math.log2(Math.max(1,im.naturalWidth/need)));if(HBC[key])return HBC[key];let c=im,w=im.naturalWidth,h=im.naturalHeight;while(w/2>=need){const d=document.createElement('canvas');d.width=Math.max(1,Math.round(w/2));d.height=Math.max(1,Math.round(h/2));const g=d.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(c,0,0,d.width,d.height);c=d;w=d.width;h=d.height}return HBC[key]=c}
// the neck's power lights move in rough fifths
const cells=p=>p<=.03?0:p>1.005?6:Math.min(5,Math.ceil((p-.03)/.194));
function meter(F,p,now){const m=-1,x=m*(H<560?74:clamp(W/2-55,100,150)),w=15,h=F*1.1,y=v=>F*Math.min(1.1,v),base=X.globalAlpha,box=(a,b,c,d,q)=>{X.beginPath();X.roundRect?X.roundRect(a,b,c,d,q):X.rect(a,b,c,d)};p=Math.min(1.1,p);
  X.save();box(x-w,-2,w*2,h+4,9);const lv=swing||st=='fly'?1:.62;X.globalAlpha=base*.17*lv;X.fillStyle='#071a17';X.fill();
  X.save();X.clip();X.globalAlpha=base*.34*lv;X.fillStyle='#ff4a1c';X.fillRect(x-w,F,w*2,h);
  if(p>.004){const g=X.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5fc98b');g.addColorStop(.45,'#b7dc6a');g.addColorStop(.72,'#ffd35a');g.addColorStop(.9,'#ff9a3d');g.addColorStop(1,'#ff3d1c');X.globalAlpha=base*.46;X.fillStyle=g;X.fillRect(x-w,-2,w*2,y(p)+2);X.globalAlpha=base*.8;X.fillStyle='#fff';X.fillRect(x-w,y(p)-1.5,w*2,2.5)}
  X.globalAlpha=base*.45*lv;X.fillStyle='#fff8ea';const pm=cl=='putter'&&hole;for(const k of pm?[1]:[.5,.75,1])X.fillRect(x-w,y(k)-.6,w*2,1.2);X.restore();
  X.globalAlpha=base*.34*lv;box(x-w,-2,w*2,h+4,9);X.strokeStyle='#fff8ea';X.lineWidth=1.5;X.stroke();
  X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';const more=p>1.004?Math.round(reach(p)-reach(1)):0;X.font='700 16px "Barlow Condensed",sans-serif';X.strokeStyle='#0d2a24';X.fillStyle='#fff8ea';for(const[k,t]of[[.5,'Half'],[.75,'3/4'],[1,'Full']]){if(pm&&k<1)continue;const yy=y(k)-9.5;X.globalAlpha=base*.5*lv;X.lineWidth=2.6;X.strokeText(t,x,yy,w*2-4);X.globalAlpha=base*(lv<1?.72:.95);X.fillText(t,x,yy,w*2-4)}
  if(more){const t='+'+more+(pm?' ft':' yd');X.font='700 22px "Barlow Condensed",sans-serif';X.globalAlpha=base;X.strokeStyle='#0d2a24cc';X.lineWidth=4;X.strokeText(t,x,-17);X.fillStyle='#ff8a5c';X.fillText(t,x,-17)}
  if(mem.diff<1.4){const goal=hole?goalD()/(cl=='putter'?FT:YD):0,hc=hole&&(hole.co||hole.pr&&G3.ok)&&cl!='putter',L0=hc?need():hole?0:toFlag(),far=hole&&!hc?reach(1.1)<goal:L0>1.1,a=far?h:y(hole&&!hc?pull(goal):L0),q=x-m*(w+2);X.globalAlpha=base*.9;X.lineJoin='round';X.beginPath();X.moveTo(q+m*2,a);X.lineTo(q-m*14,a-8.5);X.lineTo(q-m*14,a+8.5);X.closePath();X.fillStyle=far?'#12352f':'#e8331a';X.fill();X.strokeStyle=far?'#ff5a36':'#fff8ea';X.lineWidth=1.6;X.stroke()}
  X.restore()}
// our stand bag on its rack with its morning shadow, modelled and lit in 3D
// prettier-ignore
const KIT=new Image();KIT.src='data:image/webp;base64,'+__A[36]+'';const KITL=new Image();KITL.src='data:image/webp;base64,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'; // the lettering the right way round when the bag is flipped for left-handers
// steps quality down on slower phones
let slow=0,gs=gsOf(),bagOff=false;
function draw(now){
  {const hc=st=='fly'||st=='down';if(hc!==draw.hc){draw.hc=hc;document.documentElement.classList.toggle('hit',hc)}}
  const rest=resting();if(mem.lite&&now-last<(rest||half?30:14)&&now>=last){requestAnimationFrame(draw);return}
  const raw=now-last,dt=Math.min(.05,raw/1000||0);last=now;
  if(mem.lite)pace(raw,rest);else if(raw<200&&raw>0&&!rest){slow=slow*.97+raw*.03;if(slow>25&&gs<3){gs=3;slow=0}else if(slow>27&&D>1){D=Math.max(1,D-.5);cv.width=W*D;cv.height=H*D;slow=0}}
  pracTick(dt);nightTick();tabTick();if(key!=W+'x'+H+'x'+D)paint();const N=nite();
  if(map){map.co?drawMapC(now):drawMap(now);requestAnimationFrame(draw);return}
  {const h=st=='fly'||!!swing;if(h!=bagOff){bagOff=h;$('bag').classList.toggle('off',h);$('type').classList.toggle('off',h);}$('traj').classList.toggle('off',h||st=='down');$('lie').classList.toggle('off',h||st=='down')}
  const rush=st=='fly'&&ft>0&&(press||quick);spd+=((rush?4:1)-spd)*(1-Math.exp(-dt*11));if(rush)rushed=true;
  if(st=='fly'){if(ft==0){landedFx=false;quick=rushed=false;press=null;spd=1;shake=0}
    ft+=dt*(1.35-(shot.az||0)*.32-(shot.putt&&shot.cz||0)*.5)*spd;const i=Math.floor(ft*120);if(shot.ev)while(shot.en<shot.ev.length&&shot.ev[shot.en][0]<=i){const e=shot.ev[shot.en];landFx(e,shot.ev.slice(0,shot.en).filter(q=>q[1]!='tree').length,i-e[0]>60);shot.en++}
    if(hole&&!landedFx&&ft>=shot.land&&shot.wet){landedFx=true;const p=shot.pts.at(-1);burst(p[0],.1,p[2],30,7,['#dff3f0','#8fc4c6','#ffffff'],4);blip(300,70,.28,.5)}
    if(!landedFx&&!shot.ev&&ft>=shot.land){landedFx=true;thud('fairway',.5);const p=shot.pts[Math.min(shot.pts.length-1,Math.floor(shot.land*120))];if(hole)burst(p[0],.1,p[2],16,4.5,['#b9d77c','#6b9a48','#8a7347'],2.6)}
    if(i>=shot.pts.length-1){if(hole&&shot.holed){tick(DROP);const p=shot.pts.at(-1);burst(p[0],.2,p[2],24,CB>20?6:2.5,['#ffd98a','#fff8ea','#ff7a52'],CB>20?3:.8)}finish()}}
  if(st=='down')held+=dt;
  let bp=null;if(shot)bp=st=='fly'?shot.pts[Math.min(shot.pts.length-1,Math.floor(ft*120))]:shot.pts.at(-1);
  let gx=0,gz=-CB;if(shot&&!calm){if(CB<40){gx=bp[0]*.75;gz=-CB+Math.max(0,bp[2])*(shot.putt?.6:.8);gz=Math.min(gz,bp[2]-(bp[1]-CY-CH)*3.9)}else if(st=='down'||ft>.8){gx=bp[0]*.9;gz=Math.min(Math.max(-CB,bp[2]-(hole?52:66)),bp[2]-(bp[1]-CY-14)*3.9)}}
  let gy=null;const TV=shot&&bp&&tvCam(bp,dt);if(TV)[gx,gz,gy]=TV;else if(shot&&shot.ap)[gx,gz,gy]=swoop(bp,gx,gz,rideC(bp,cam.x,cam.z));
  if(shot&&shot.putt&&hole&&!calm)[gx,gz,gy]=creep(bp,gx,gz);
  if(shot&&!shot.putt&&!TV&&hole&&st=='down'&&!calm&&bp){draw.cn=(draw.cn||0)+1;if(draw.cn%20==1){const pn=$('panel');draw.ct=pn.classList.contains('off')?0:pn.getBoundingClientRect().top}if(draw.ct>H*.5){const lim=draw.ct-28,need=(CH+(gy!=null?gy:CY)-bp[1])*H*.95/(lim-H*.36);if(need>0)gz=Math.min(gz,bp[2]-need)}}
  const e=1-Math.exp(-dt*spd*(shot?shot.ap?2.6+2.2*shot.az:2.6:5));cam.x+=(gx-cam.x)*e;cam.z+=(gz-cam.z)*e;if(mem.lite){if(Math.abs(gx-cam.x)<.03)cam.x=gx;if(Math.abs(gz-cam.z)<.04)cam.z=gz}if(hole&&hole.co)CY+=((shot&&!calm&&(CB<40||st=='down'||ft>.8)?gy!=null?gy:rideC(bp,cam.x,cam.z):0)-CY)*(1-Math.exp(-dt*spd*3.4));shake*=Math.exp(-dt*14);
  X.setTransform(D,0,0,D,0,Math.sin(now*.09)*shake*D);const hy=H*.36;let g;
  const px=-130-clamp(cam.x*1.4,-120,120);const hit=mem.lite&&stillOn();if(hit==2)X.drawImage(still.c,0,0,W,H);else{cap=hit==1;if(N)skyN(px,hy,now);else X.drawImage(!hole||hole.co?skyC:sky,px,-5,SW,hy+9);
  const cw=SW,off=((calm||mem.lite?0:now*.0022)-cam.x*.8)%cw;for(const k of[-1,0,1]){const x=off+k*cw;if(x<W&&x+cw>0)X.drawImage(N?nt.clouds:clouds,x,0,cw,hy*.98)}
  if(!calm&&!mem.lite&&!N){X.strokeStyle='#3d4d55';X.lineWidth=1.5;X.lineCap='round';for(const b of birds){const t=(now*.012+b.o*9)%(W+300)-100,y=H*b.y+Math.sin(now/900+b.o)*5+H*.08,f=Math.sin(now/130+b.o)*3.2;X.beginPath();X.moveTo(t-7,y-f);X.quadraticCurveTo(t-3,y-2-f*.3,t,y);X.quadraticCurveTo(t+3,y-2-f*.3,t+7,y-f);X.stroke()}}
  if(!hole)lightR(px,hy);X.fillStyle=N?'#0c1830':hole?hole.co?'#dfc292':'#58843f':'#4d7439';X.fillRect(0,hy,W,H);if(hole&&hole.co){ballC(bp,N);drawC();if(!cap)boatsC(now,C3.bd)}else if(hole&&hole.pr&&G3.ok)draw3();else if(hole){lay(gs,base);if(fine)lay(gs,fine,1)}else{lay(mem.lite&&st=='fly'?4:gs,N?{...RT,m:groundN}:RT);bayR(px,hy)}
  if(N)hazeN(hy);else if(!(hole&&hole.co&&C3.bd)){g=X.createLinearGradient(0,hy,0,H);g.addColorStop(0,'#ffc27fb0');g.addColorStop(.07,'#ffcf7a58');g.addColorStop(.3,'#ffcf7a14');g.addColorStop(.6,'#ffcf7a00');g.addColorStop(1,'#0f2e2a40');X.fillStyle=g;X.fillRect(0,hy,W,H)}
  if(!hole){if(cap)stripA(hy);else{beamR(px,hy,now);boatsR(px,hy)}}
  // ring around the live target
  if(hole){marks();drawCourse(now)}
  const sg=z=>{ // signs and the ball picker, sorted in with the trees
    if(z===182){if(cap)return;mower(now);return}
    const p=P(-32,0,z*YD);if(!p||p[3]<14)return;const s=Math.max(13,p[2]*2.6),w=s*2.3,h=s*1.35,top=p[1]-s*1.95;el(p[0]-s*.5,p[1],s*1.1,s*.12,'#12302a50');X.fillStyle='#5f4632';X.fillRect(p[0]-w*.36,top+h*.5,s*.15,p[1]-top-h*.5);X.fillRect(p[0]+w*.3,top+h*.5,s*.15,p[1]-top-h*.5);
    X.fillStyle='#12352f';X.beginPath();X.roundRect?X.roundRect(p[0]-w/2,top,w,h,s*.14):X.rect(p[0]-w/2,top,w,h);X.fill();X.strokeStyle='#fff8ea';X.lineWidth=Math.max(1,s*.06);X.strokeRect(p[0]-w/2+s*.12,top+s*.12,w-s*.24,h-s*.24);X.fillStyle='#fff8ea';X.textAlign='center';X.textBaseline='middle';X.font=`700 ${s}px "Barlow Condensed",sans-serif`;X.fillText(z,p[0],top+h*.54)};
  const pin=i=>{tilted(i,now);if(!cap)flagR(i,now)};
  const pz=hole?pinV()[1]:0,line=lampsIn(hole?hole.pr?PP.map(q=>[toV(q.x,q.z)[1],()=>holePin(now,q)]).sort((a,b)=>b[0]-a[0]):[[pz,()=>holePin(now)]]:[[250*YD,()=>{sg(250);pin(4)}],[200*YD,()=>sg(200)],[182,()=>sg(182)],[190*YD,()=>pin(3)],[150*YD,()=>{sg(150);pin(2)}],[125*YD,()=>pin(1)],[100*YD,()=>sg(100)],[90*YD,()=>pin(0)],[50*YD,()=>sg(50)]]);let li=0;
  for(const t of hole?hole.co?[]:HT:trees){while(li<line.length&&line[li][0]>t.z)line[li++][1]();const p=P(t.x,hole&&hole.pr&&t.f?gv(t.x,t.z):0,t.z);const nr=CB*(t.f&&hole&&hole.pr?.3:.45);if(!p||p[3]<nr)continue;const k=p[2];
    if(t.house){X.drawImage(N?houseN:house,p[0]-13*k,p[1]-12.4*k,26*k,13*k);continue}
    const h=t.h*k,w=h*(t.f?1.5:.8);if(p[0]+w<0||p[0]-w>W||mem.lite&&t.f&&h<7)continue;const fade=clamp((p[3]-nr)/(nr*.6),0,1);if(fade<1)X.globalAlpha=fade;
    if(t.f){if(h>2)N?treeN(t,0,p[0]-w/2,p[1]-h,w,h):X.drawImage(fes,p[0]-w/2,p[1]-h,w,h)}else{if(hole&&hole.pr)el(p[0]-h*.3,p[1]+h*.02,h*.5,h*.055,'#12302a50');const lv=p[3]<90?0:p[3]<150?1:p[3]<210?2:p[3]<280?3:4;N?treeN(t,0,p[0]-w/2,p[1]-h*.99,w,h,lv):X.drawImage(spr[t.s][lv],p[0]-w/2,p[1]-h*.99,w,h)}X.globalAlpha=1}
  while(li<line.length)line[li++][1]();
  if(!hole)for(const q of landed){const h=rh(q[0],q[1]),p=tucked(q[0],h,q[1])?null:P(q[0],h,q[1]);if(p){const r=Math.max(1.8,p[2]*.1);el(p[0]-r*.8,p[1]+r*.3,r*1.3,r*.5,'#12302a66');el(p[0],p[1]-r*.6,r,r,'#fffaf0')}}
  if(cap){keepStill(hy);cap=false}}
  if(hit)liveR(now,px,hy);
  // mat, ball and club
  const o=P(0,0,0);
  if(o){const s=o[2]/(H*.95/CB);if(s<7){X.save();X.translate(o[0],o[1]);X.scale(s,s);const F=full();
    if(!hole){const a=clamp((3.4-s)/1.6,0,1),m=mem.hand;if(a>0){X.globalAlpha=a;X.drawImage(N?nt.mat:mat,-teeW,teeY,2*teeW,matH-teeY);
      const q=Math.max(.62,H/780);if(KIT.complete&&KIT.naturalWidth){X.save();X.scale(m,1);const kx=-240*q+clamp(W/2-181*q,-10,120),ky=-84*q+Math.max(0,H<560?0:Math.min(44,H*.5+56-(H*.66-72*q)));X.drawImage(N?bagN(KIT):KIT,kx,ky,570*q,362*q);if(m<0&&KITL.complete&&KITL.naturalWidth)X.drawImage(N?bagN(KITL):KITL,kx+384.0*q,ky+23.0*q,25.0*q,53.0*q);X.restore()}
      X.globalAlpha=1}}
    if(hole&&st=='ready'){X.strokeStyle='#0f2e2a66';X.lineWidth=6;X.lineCap='round';X.beginPath();X.moveTo(0,18);X.lineTo(0,F*1.1);X.stroke()}
    if(!hole||st=='ready'){X.strokeStyle=hole?'#fff8eac0':'#fff8ea77';X.lineWidth=2;X.beginPath();X.moveTo(0,18);X.lineTo(0,F*1.1);X.stroke()}
    const tr=swing?swing.p:trail;if(tr&&tr.length>1){X.lineJoin=X.lineCap='round';for(const[c,w]of[['#ffd98a30',9],['#ffe2a0d0',2.5]]){X.strokeStyle=c;X.lineWidth=w;X.beginPath();tr.forEach((p,i)=>i?X.lineTo(p.x,p.y):X.moveTo(p.x,p.y));X.stroke()}}
    if(st!='fly'&&st!='down'){X.save();const pt=hole&&cl=='putter';if(prac)X.globalAlpha=.38;X.translate(0,.9);X.scale(.76,.76);if(CB<20)X.scale(pt?.86:.85,pt?.86:.85);if(!pt)el(-8,7,13,4,'#0a241e77');if(!dimLocal(0,-1,9,1)){g=X.createRadialGradient(3.5,-4.5,1,0,-1,10);g.addColorStop(0,'#ffffff');g.addColorStop(.55,'#fbf3e2');g.addColorStop(1,'#b5ad9c');el(0,-1,9,9,g);X.fillStyle='#9a927f55';for(let i=0;i<19;i++){const a=i*2.4,r=1.85*Math.sqrt(i);X.beginPath();X.arc(Math.cos(a)*r,-1+Math.sin(a)*r,.75,0,7);X.fill()}}
X.restore()}
    const back=hole&&cl=='putter'?14:CB<20?21:23;let cx=club.x-(hole&&cl=='putter'?2:4)*mem.hand,cy=club.y;const fl=st=='fly'?ft:pf&&pf.t<.42?pf.t:-1;if(fl>=0){const u=Math.min(1,fl*5);cy=club.y-u*70;cx-=mem.hand*u*u*50}
    if(st!='down'&&fl<=.4){const A=fl>=0?clamp((.4-fl)*5,0,1):pf?clamp((pf.t-.42)*5,0,1):1,m=mem.hand,pt=hole&&cl=='putter',up=clamp(cy/F,0,1.2),z=(1+up*.5)*CK,ro=-up*(pt?.05:.3),y0=cy+back*CK;X.globalAlpha=A;
      const lift=pt?8:40;el(cx-12*up+(pt?0:2*m),y0+(pt?9:12)+lift*up,(pt?23:24)*z,6*z,`rgba(8,30,25,${.46-up*.2})`);
      if(fl>=0&&tr&&!calm)for(let i=1;i<7;i++){const f=tr[Math.max(0,tr.length-1-i*2)],v=clamp(f.y/F,0,1.2);X.save();X.globalAlpha=A*(.3-i*.04);X.translate(f.x-4*m,f.y+back*CK);X.scale(m,1);X.rotate(-v*(pt?.05:.3));head(0,(1+v*.5)*CK,1);X.restore()}
      X.save();X.translate(cx,y0);X.scale(m,1);X.rotate(ro);A0=A;head(up,z,0,now,swing?cells(swing.pw/F)/5:fl>=0?(st=='fly'?shot.len:pf.len)*clamp(1-fl*3,0,1):0);X.restore();X.globalAlpha=1}
    {const on=st=='ready'?1:st=='fly'?clamp((.8-ft)*3,0,1):0;if(on){X.globalAlpha=on;meter(F,swing?pullNow(now)/F:st=='fly'?shot.len:pf?pf.len:0,now);X.globalAlpha=1}}
    if(swing&&swing.max>F*.1&&(hole&&hole.pct||guide&&guide.n!='straight')){const t=guide&&guide.n!='straight'?guide.n[0].toUpperCase()+guide.n.slice(1):hole.lie=='sand'?'Sand':hole.lie=='first'?'First cut':'Rough';X.font='700 32px "Barlow Condensed",sans-serif';X.textAlign='center';X.textBaseline='middle';const w=X.measureText(t).width+26;X.fillStyle='#12352fe6';X.beginPath();X.roundRect?X.roundRect(-w/2,-122,w,40,8):X.rect(-w/2,-122,w,40);X.fill();X.fillStyle='#fff8ea';X.fillText(t,0,-101);if(hole&&hole.pct){const q='−'+Math.round(pctOf(cl)*100)+'%';X.font='700 24px "Barlow Condensed",sans-serif';const v=X.measureText(q).width+18;X.fillStyle='#e8401f';X.beginPath();X.roundRect?X.roundRect(w/2+6,-118,v,32,6):X.rect(w/2+6,-118,v,32);X.fill();X.fillStyle='#fff8ea';X.fillText(q,w/2+6+v/2,-101)}}
    X.restore()}}
  // where you're aimed, and the shape the club is set up to hit
  if(st=='ready'){const dots=(pts,c,w)=>{X.fillStyle=c;for(const q of pts){const p=P(q[0],q[1],q[2]);if(p){X.globalAlpha=q[3];const z=clamp(w*Math.sqrt(p[2]/15*CB/44),1.6,w*1.3);el(p[0],p[1],z,z*.75,c)}}X.globalAlpha=1};
    const al=[];const rg=hole?goalD():Math.max(150,flags[target].y*YD);const pu=hole&&cl=='putter',off=Math.abs(rg*Math.sin(look)),ds=pu?Math.max(.17,rg*.04):rg*.04;for(let d=pu?.35:rg*.09;d<(pu?rg-.22:rg);d+=ds)al.push([Math.sin(look)*d,gv(Math.sin(look)*d,Math.cos(look)*d),Math.cos(look)*d,swing?.28:.75]);dots(al,'#fff8ea',2.6);
    const e=P(Math.sin(look)*rg,gv(Math.sin(look)*rg,Math.cos(look)*rg),Math.cos(look)*rg);if(e&&!swing&&!(pu&&off<.16)){X.strokeStyle='#fff8ea';X.lineWidth=2;X.beginPath();X.moveTo(e[0]-7,e[1]);X.lineTo(e[0],e[1]-7);X.lineTo(e[0]+7,e[1]);X.stroke();if(hole&&hole.co&&hole.tgt){const t=Math.round(rg/YD)+'';X.font='700 19px "Barlow Condensed",sans-serif';X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';X.strokeStyle='#0d2a24cc';X.lineWidth=4;X.strokeText(t,e[0],e[1]-19);X.fillStyle='#ffd98a';X.fillText(t,e[0],e[1]-19)}}
    const pk=!swing&&ty=='_c'&&now<peek&&mem.diff<1.4;if(pk){if(gk!='p'+mem.traj+look){gk='p'+mem.traj+look;const L=clamp(pull(hole?goalD()/YD:flags[target].y),.25,1),s0=impact(L,0,IDEAL,0,1,1,CL[cc()]),f=fly({...s0,dir:look/R}),n=Math.floor(f.land*120);guide=[];for(let i=4;i<=n;i+=Math.max(2,Math.round(n/26)))guide.push([...f.pts[i],1])}}
    if(swing&&mem.diff<1.4&&swing.max>full()*.2&&!(hole&&cl=='putter')){const F=full(),q=Math.atan2(-club.x,Math.max(1,club.y))/R,k=Math.round(q*2)+','+Math.round(swing.pw/F*40)+','+look;
      if(club.y>F*.2&&k!=gk){gk=k;const s0=onSlope(impact(clamp(swing.pw/F,0,1.1),q,IDEAL,0,mem.diff,mem.hand,CL[cc()])),f=fly({...s0,dir:s0.dir+look/R});guide=[];const n=Math.floor(f.land*120);for(let i=Math.round(Math.min(60,n*.3));i<n*.84;i+=Math.max(4,Math.round(n/60)))guide.push([...f.pts[i],1-.8*Math.pow(i/(n*.84),3)]);guide.n=bendName(s0)}
      if(guide){dots(guide.map(q=>[q[0],q[1],q[2],q[3]*.5]),'#12352f',5.6);dots(guide,'#fff0b8',3.8)}}else if(!pk)guide=null;else if(guide){dots(guide.map(q=>[q[0],q[1],q[2],.5]),'#12352f',5);dots(guide,'#fff0b8',3.4)}}
  // tracer
  if(shot){const n=st=='fly'?Math.min(shot.pts.length,Math.floor(ft*120)+1):shot.pts.length;X.lineCap=X.lineJoin='round';
    const TB=hole&&hole.co&&C3.ob,run=(from,c,w)=>{X.strokeStyle=c;X.lineWidth=w;X.beginPath();let pen=0;for(let i=from;i<n;i+=3){const p=P(...shot.pts[i]);if(!p||p[2]>H*.1){pen=0;continue}if(TB&&Math.hypot(p[0]-TB.sx,p[1]-TB.sy)<TB.r+.5)continue;pen?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]);pen=1}X.stroke()};
    run(0,'#15203f38',3.6);run(0,'#fff8eae0',1.8);
    const s=P(bp[0],gv(bp[0],bp[2]),bp[2]),p=P(...bp);if(p&&!(hole&&st=='down'&&(shot.holed||shot.wet))){if(TB)ballTop(H*.36,N);else{if(!shot.putt)el(s[0],s[1],Math.max(clamp(2.5-(p[3]-30)*.008,1.2,2.5),p[2]*(.18-.1*(shot.az||0))),Math.max(.6,p[2]*(.06-.03*(shot.az||0))),'#12302a88');const r=shot.putt?clamp(p[2]*.05,2.3,5.9+4.5*(shot.cz||0)):CB<20?clamp(p[2]*.06,2.6,7):Math.max(1.3,6.84*(1-.80*Math.sqrt(clamp(Math.hypot(bp[0],bp[2])/Math.max(1,Math.hypot(shot.pts.at(-1)[0],shot.pts.at(-1)[2])),0,1))));if(mem.lite||r<3.2){el(p[0],p[1]-r*.6,r,r,'#cfc6b2');el(p[0]+r*.14,p[1]-r*.74,r*.82,r*.82,'#fffdf6')}else{const run=Math.hypot(bp[0],bp[2]);dimDraw(p[0],p[1]-r*.6,r,shot.putt||bp[1]-gv(bp[0],bp[2])<.05?run*7:run*.9)}}}
    if(st=='fly'&&ft>.15&&(!mem.lite||!(tickN=(tickN+1)%5)))$('big').innerHTML=shot.putt?Math.round(Math.hypot(bp[0],bp[2])/FT)+'<small> ft</small>':Math.round(Math.hypot(bp[0],bp[2])/YD)+'<small> yd</small>'}
  if(st=='fly'&&spd>1.15){X.globalAlpha=clamp((spd-1)/2,0,1)*.8;X.fillStyle='#fff8ea';X.shadowColor='#0d2a24aa';X.shadowBlur=8;for(const o of[-15,3]){X.beginPath();X.moveTo(W/2+o,H*.86-11);X.lineTo(W/2+o+15,H*.86);X.lineTo(W/2+o,H*.86+11);X.fill()}X.shadowBlur=0;X.globalAlpha=1}
  if(FEEL.f>0){FEEL.f-=dt;ft=1e-4}if(FEEL.i>0){FEEL.i-=dt;X.globalAlpha=clamp(FEEL.i/.2,0,1)*FEEL.a;X.fillStyle=FEEL.c;X.fillRect(0,-10,W,H+20);X.globalAlpha=1}if(trans>0){trans-=dt*2.6;X.globalAlpha=clamp(trans,0,1);X.fillStyle='#12352f';X.fillRect(0,-10,W,H+20);X.globalAlpha=1}
  bits=bits.filter(b=>(b.t+=dt)<b.l);for(const b of bits){const a=1-b.t/b.l;X.globalAlpha=a;if(b.ring){const p=P(b.x,b.f||0,b.z);if(p){const r=b.ring*(b.t/b.l)*p[2];X.strokeStyle='#fff8ea';X.lineWidth=2;X.beginPath();X.ellipse(p[0],p[1],r+1,(r+1)*Math.max(.1,CH/p[3]),0,0,7);X.stroke()}}else{b.v-=9.8*dt;b.x+=b.u*dt;b.y=Math.max(b.f||0,b.y+b.v*dt);b.z+=b.w*dt;const p=P(b.x,b.y,b.z);if(p){const q=CB<20?Math.min(3.4,b.r*p[2]*.5):b.r*p[2]*1.2;el(p[0],p[1],Math.max(1.3,q*1.2),Math.max(1.1,q),b.c)}}}X.globalAlpha=1;
  requestAnimationFrame(draw)}
// Flush UI, Canvas side: font, plate colours, power meter, and the small unit after the wind.
// The game calls lookChanged() after it switches the look; the observer covers any other way of switching.
{const root=document.documentElement,k=$('kmh');let on=root.classList.contains('ui2');
// canvas text: swap the old condensed face for ours (looked up once per font string)
const P_=CanvasRenderingContext2D.prototype,fd=Object.getOwnPropertyDescriptor(P_,'font'),seen=new Map;
Object.defineProperty(X,'font',{configurable:true,get(){return fd.get.call(this)},set(v){let o=v;if(on&&(o=seen.get(v))===undefined){o=v.includes('"Barlow Condensed"')?'condensed '+v.replace('"Barlow Condensed"','Flush'):v;if(seen.size>300)seen.clear();seen.set(v,o)}fd.set.call(this,o)}});
// the small tags on the map and over the ball are part of the UI, so they wear navy (signs out on the range do not)
if(X.roundRect){const rr=P_.roundRect;X.roundRect=function(x,y,w,h,r){rr.call(this,x,y,w,h,on&&(r===6||r===8)?4:r);if(on&&(r===6||r===8)){const f=this.fillStyle;if(f=='#12352f'||f.startsWith&&f.startsWith('rgba(18, 53, 47'))this.fillStyle='#15203feb';else if(f=='#e8401f')this.fillStyle='#b3202f'}}}
// wind: number big, unit small; plain text again in the classic look
const unit=()=>{if(!on){if(k.firstElementChild)k.textContent=k.textContent;return}const m=!k.firstElementChild&&/^(\S+)( .+)$/.exec(k.textContent);if(m)k.innerHTML=m[1]+'<small>'+m[2]+'</small>'};
new MutationObserver(unit).observe(k,{childList:true});
window.lookChanged=()=>{on=root.classList.contains('ui2');unit()};new MutationObserver(window.lookChanged).observe(root,{attributes:true,attributeFilter:['class']});unit();
// power meter: same place, size, colours-by-power and faintness, drawn as a ruled scale
const old=meter,tick=[.1,.2,.3,.4,.6,.7,.8,.9];
meter=function(F,p,now){if(!on)return old(F,p,now);
  const x=-(H<560?74:clamp(W/2-55,100,150)),w=15,h=F*1.1,y=v=>F*Math.min(1.1,v),base=X.globalAlpha,lv=swing||st=='fly'?1:.66,pm=cl=='putter'&&hole,box=r=>{X.beginPath();X.roundRect?X.roundRect(x-w,-2,w*2,h+4,r):X.rect(x-w,-2,w*2,h+4)};p=Math.min(1.1,p);
  X.save();box(5);X.globalAlpha=base*.2*lv;X.fillStyle='#0c142b';X.fill();
  X.save();X.clip();X.globalAlpha=base*.38*lv;X.fillStyle='#f4513a';X.fillRect(x-w,F,w*2,h);
  if(p>.004){const g=X.createLinearGradient(0,0,0,h);g.addColorStop(0,'#83c169');g.addColorStop(.5,'#c9d36b');g.addColorStop(.76,'#ffcf7d');g.addColorStop(.9,'#ff9a4d');g.addColorStop(1,'#f4513a');X.globalAlpha=base*.5;X.fillStyle=g;X.fillRect(x-w,-2,w*2,y(p)+2);X.globalAlpha=base*.92;X.fillStyle='#fff';X.fillRect(x-w,y(p)-1.5,w*2,3)}
  X.restore();
  // ruling: short ticks on the edge that faces the ball, full rules at the named marks
  X.globalAlpha=base*.5*lv;X.fillStyle='#fff4e0';X.beginPath();for(const k of tick)X.rect(x+w-7,y(k)-.5,6,1);for(const k of pm?[1]:[.5,.75,1])X.rect(x-w+1,y(k)-.6,w*2-2,1.2);X.fill();
  X.globalAlpha=base*.4*lv;box(5);X.strokeStyle='#fff4e0';X.lineWidth=1.2;X.stroke();
  X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';X.font='700 16px "Barlow Condensed",sans-serif';X.strokeStyle='#0a1a14';X.fillStyle='#fff4e0';
  for(const[k,t]of[[.5,'Half'],[.75,'3/4'],[1,'Full']]){if(pm&&k<1)continue;const yy=y(k)-9.5;X.globalAlpha=base*.55*lv;X.lineWidth=2.6;X.strokeText(t,x,yy,w*2-4);X.globalAlpha=base*(lv<1?.8:.97);X.fillText(t,x,yy,w*2-4)}
  const more=p>1.004?Math.round(reach(p)-reach(1)):0;if(more){const t='+'+more+(pm?' ft':' yd');X.font='700 22px "Barlow Condensed",sans-serif';X.globalAlpha=base;X.strokeStyle='#0a1a14cc';X.lineWidth=4;X.strokeText(t,x,-17);X.fillStyle='#ff9a80';X.fillText(t,x,-17)}
  if(mem.diff<1.4){const goal=hole?goalD()/(cl=='putter'?FT:YD):0,hc=hole&&hole.co&&cl!='putter',L0=hc?need():hole?0:toFlag(),far=hole&&!hc?reach(1.1)<goal:L0>1.1,a=far?h:y(hole&&!hc?pull(goal):L0),q=x+w+2;
    X.globalAlpha=base*.94;X.beginPath();X.moveTo(q-2,a);X.lineTo(q+14,a-8.5);X.lineTo(q+14,a+8.5);X.closePath();X.fillStyle=far?'#15203f':'#e8331a';X.fill();X.strokeStyle=far?'#f4513a':'#fff4e0';X.lineWidth=1.6;X.stroke()}
  X.restore()};
}

requestAnimationFrame(draw);
}
