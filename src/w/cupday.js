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
const rd=()=>day?day.co:mem.co,firm=()=>!!(day&&day.sun);
function dayPlan(k){const[y,m,d]=k.split('-').map(Number),n=Math.round(Date.UTC(y,m-1,d)/864e5),h=q=>{let v=(n*2654435761+q*40503)>>>0;v=Math.imul(v^v>>>15,2246822519)>>>0;v=Math.imul(v^v>>>13,3266489917)>>>0;return((v^v>>>16)>>>0)/4294967296},sun=new Date(Date.UTC(y,m-1,d)).getUTCDay()==0;
  // every hole comes round once in nine days, in a new order each time
  const c=Math.floor(n/9),o=[0,1,2,3,4,5,6,7,8],r=q=>{let v=(c*2654435761+q*7919)>>>0;v=Math.imul(v^v>>>15,2246822519)>>>0;return((v^v>>>13)>>>0)/4294967296};for(let i=8;i>0;i--){const j=Math.floor(r(i)*(i+1));[o[i],o[j]]=[o[j],o[i]]}
  return{k,i:o[n%9],pin:Math.floor(h(1)*4),v:sun?6.2+h(2)*2.3:1+h(2)*4.6,a:h(3)*6.283,sun}}
function enterDay(){initC();if(!C3.ok)return enterCourse();const k=dayKey(),p=dayPlan(k);test=null;$('call').hidden=true;$('mode').setAttribute('aria-pressed',false);if(!mem.dy||mem.dy.k!=k)mem.dy={k,n:0,at:null};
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
