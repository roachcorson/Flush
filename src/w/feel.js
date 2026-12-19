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
const lieTip=()=>{const p=hole.pct?`This lie takes about ${Math.round(hole.pct*100)}% off. The red arrow ignores that and the wind.`:'',l=hole.lean;return l?(hole.pct?`This lie takes about ${Math.round(hole.pct*100)}% off. `:'')+l.t:p};
function lieUI(){const L=$('lie'),le=hole?hole.lean=lean():null;L.hidden=!(hole&&(hole.pct||hole.lie=='first'||le));if(L.hidden)return;const p=hole.pct*100,sand=hole.lie=='sand',k=Math.max(-.45,(p-10)/10);let g='';
  if(hole.lie!='first'&&!p)g='<path d="M-20 33H68V70H-20Z" fill="#6fae4b"/><path d="M-20 33H68V35.500H-20Z" fill="#8fc766"/>';else if(!p)g='<path d="M-20 34H68V70H-20Z" fill="#6fae4b"/>';else if(sand){const y=30-k*9;g=`<path d="M0 ${y+1} Q9 ${y-3} 15 ${y+3} Q24 ${y+9} 33 ${y+3} Q39 ${y-3} 48 ${y+1} V44 H0Z" fill="#f0dcae"/><path d="M5 ${y+9} q8 -3 16 0 M27 ${y+12} q8 -3 16 0" stroke="#c9a978" fill="none"/>`}
  else{if(le)g='<path d="M-20 41H68V72H-20Z" fill="#4f8a3a"/>';for(let i=le?-6:0;i<(le?23:17);i++){const x=1+i*2.9,h=11+k*13+rnd(i+5)*6,b=(rnd(i+40)-.5)*7;g+=`<path d="M${x} 44 Q${x+b*.3} ${44-h*.6} ${x+b} ${44-h}" stroke="${['#8fc766','#5f9a44','#b9d77c'][((i%3)+3)%3]}" stroke-width="2.4" stroke-linecap="round" fill="none"/>`}}
  // the picture leans with the ground: side on for left and right, toward a little flag for up and down
  const turn=le?-Math.sign(le.v)*Math.min(24,9+Math.abs(le.v)*2.6):0,fl=le&&le.f?`<path d="M40 35v-15" stroke="#fffaf0" stroke-width="1.6"/><path d="M40 20l-9 3.500 9 3.500z" fill="#e8331a"/>`:'';
  const ball='<circle cx="24" cy="23" r="11" fill="#fffdf6"/><path d="M15 29a11 11 0 0 0 19-2 13 13 0 0 1-19 2z" fill="#cfc7b4"/>',small='<circle cx="20" cy="27" r="6.500" fill="#fffdf6"/><path d="M14.500 30.500a6.500 6.500 0 0 0 11.500-1 8 8 0 0 1-11.500 1z" fill="#cfc7b4"/>';
  const name=hole.co&&sand&&!bkC(hole.x,hole.z)?'Beach':(hole.pr||hole.co)&&sand?(p>=15?'Deep':'Shallow'):sand?'Sand':hole.lie=='first'?'First cut':hole.lie=='fringe'?'Fringe':'Rough';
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
  else if(k=='rough'||k=='first'){low(112,58,.12,k=='first'?.34:.22);low(250,130,.07,k=='first'?.2:.12);air('lowpass',k=='first'?1100:700,.5,.16,.34,.006)}
  else{low(142,62,.12,.38);low(300,140,.08,.28);air('lowpass',1300,.6,.07,.32)}}
const DUST={green:['#a9d873','#6fa64a','#c9e58f'],fairway:['#b9d77c','#6b9a48','#8a7347'],first:['#9cc364','#5f9444','#b9d77c'],rough:['#8fb35a','#4d7d38','#c5b56a'],sand:['#f3e2b8','#dfc389','#fff4d6','#cda86c'],tree:['#4b8248','#2a5c3c','#8aa852']};
// one touch of the ground (or a tree): [point in flight, surface, speed into it, speed along it]
function landFx(e,n,late){if(e[1]=='lip'||e[1]=='pin'){if(!late)tick(e[1]=='lip'?LIPS:POLE,clamp(.35+e[2]/(e[1]=='lip'?3:12),.3,1));return}const[i,k,vn,vh]=e,p=shot.pts[Math.min(i,shot.pts.length-1)],hard=clamp(vn/17,0,1);
  if((k=='green'||k=='fringe')&&vn>4&&hole){const w=toW(p[0],p[2]);(hole.marks=hole.marks||[]).push([w[0],w[1],.55+.45*hard,Math.atan2(p[0],p[2])]);if(hole.marks.length>14)hole.marks.shift()}
  if(late)return;thud(k,k=='tree'?.8:clamp(.16+.84*hard,.1,1)*(n?.6:1));
  const y=p[1]-gv(p[0],p[2]),big=n?.45:1;burst(p[0],k=='tree'?y:.06,p[2],Math.round((k=='sand'?34:k=='green'||k=='fringe'?8:k=='tree'?22:15)*big*(.5+.5*hard)),(k=='sand'?6:k=='green'?2.6:k=='tree'?3:4)*(.6+.5*hard),DUST[k=='fringe'?'green':k]||DUST.fairway,n||k=='tree'?0:k=='sand'?1.5:1.1)}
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
