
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
function wkState(){const n=wkNum();if(!mem.wk||mem.wk.n!=n){mem.wk={n,co:null,best:0,bsc:null,r:0};save()}return mem.wk}
function wkNew(){const w=wkState();w.co={i:0,sc:[],st:[],pin:NINE.map((_,i)=>(w.n*7+i*5+i*i)%4),at:null};save()}
function enterWeekly(){day=null;initC();if(!C3.ok){$('big').textContent='No 3D';$('side').textContent='The nine holes need 3D graphics, and this browser has them switched off.';return}
  test=null;$('call').hidden=true;$('mode').setAttribute('aria-pressed',false);wkOn=true;const w=wkState();if(!w.co||w.co.i>8||w.co.end)wkNew();goHole(w.co.i)}
function wkDone(T,c){const w=mem.wk;w.r++;hole.best=!w.best||T<w.best;if(hole.best){w.best=T;w.bsc=c.sc.slice()}w.last={T,sc:c.sc.slice(),signed:0}}
// the scorecard, dressed for the weekly round
function wkCard(c,done,T){const w=mem.wk,sc=$('sc9');sc.querySelector('h3').textContent='Weekly challenge · '+COURSE;
  const p=$('cp');if(p)p.innerHTML=`Week of ${wkDay(w.n,0)}. Same pins for everyone, no wind. ${wkLeft(w.n)}.`+(w.best?`<br>Your best this week ${w.best} (${parTxt(w.best-PAR)}), ${w.r} ${w.r==1?'round':'rounds'} played`:'');
  if(done&&!c.end&&w.last){const d=document.createElement('div');d.className='one';d.innerHTML=w.last.signed?'<button data-a="lb">See the leaderboard</button>':'<button data-a="sign">Sign your card</button>';sc.insertBefore(d,sc.lastElementChild)}}

// ---- the cards: one device id per phone; a phone passed around keeps each name apart
const dev=()=>{if(!mem.dev){mem.dev=Math.random().toString(36).slice(2,12);save()}return mem.dev};
let lbV={tab:'w',ten:0,from:null,rows:null,status:''};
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
const boardOf=()=>lbV.tab=='w'?'w'+wkNum():'t'+lbV.ten;

// ---- the leaderboard sheet
async function openLB(tab){shut();if(tab)lbV.tab=tab;const n=wkNum(),low=lbV.tab=='w',b=boardOf();lbV.rows=null;drawLB(n);
  const r=await lbGet(b,low);if(b!=boardOf()||$('sc9').hidden||!$('sc9').dataset.lb)return;lbV.rows=r.rows;lbV.status=r.shared?'':lbOn()?'The shared board did not answer, so these are the cards signed on this phone.':'Cards signed on this phone. The shared board for everyone is coming soon.';drawLB(n)}
function drawLB(n){const w=lbV.tab=='w',R=lbV.rows,me=dev();
  const list=R==null?'<p class="lbe">Loading the board…</p>':!R.length?`<p class="lbe">${w?'No signed cards yet this week. Be the first.':'No signed cards yet. Finish a challenge and sign it.'}</p>`:
   '<ol>'+R.map((q,i)=>{const d=w?q.s-PAR:0;return`<li data-a="pc-${i}" class="${q.dev==me?'me':''}"><em>${i&&R[i-1].s==q.s?'':i+1}</em><strong>${esc(q.n)}</strong><small>${tags(q)}</small><b class="${w&&d<0?'un':''}">${w?parTxt(d):q.s}</b><i>${w?q.s:''}</i></li>`}).join('')+'</ol>';
  const sc=$('sc9');sc.dataset.lb=1;
  sc.innerHTML=`<h3>Leaderboards</h3><nav><button data-a="lb-w" aria-pressed="${w}">${COURSE}</button><button data-a="lb-t" aria-pressed="${!w}">10-ball challenge</button></nav>`+
   (w?`<h2>Weekly challenge<span>${wkRange(n)}</span></h2><p class="lbs">Nine holes, same pins for everyone, no wind. ${wkLeft(n)}.</p>`
     :`<h2>10-ball challenge<span>Best ever</span></h2><nav class="sub"><button data-a="lb-t0" aria-pressed="${!lbV.ten}">Closest to pin</button><button data-a="lb-t1" aria-pressed="${!!lbV.ten}">Called shots</button></nav>`)+
   list+(lbV.status&&R?`<p class="lbs">${lbV.status}</p>`:'')+
   `<div><button data-a="lb-x">Close</button><button data-a="lb-go">${w?'Play this week':'Take the challenge'}</button></div>`;sc.hidden=false}
// one player's card, hole by hole (or ball by ball)
function drawPC(i){const q=lbV.rows&&lbV.rows[i];if(!q)return;const w=lbV.tab=='w',sc=$('sc9'),s=Array.isArray(q.sc)?q.sc:[];let tb='';
  if(w){const cell=(v,k)=>{if(!isFinite(v))return'<td></td>';const d=v-NINE[k].par;return`<td><b class="${d<-1?'e':d<0?'b':d>1?'d':d>0?'o':''}">${v}</b></td>`};
    tb=`<table><tr><th>Hole</th>${NINE.map((_,k)=>`<th>${k+1}</th>`).join('')}<th>Out</th></tr><tr><td>Par</td>${NINE.map(h=>`<td>${h.par}</td>`).join('')}<td>${PAR}</td></tr><tr class="you"><td>Score</td>${NINE.map((_,k)=>cell(+s[k],k)).join('')}<td><b>${q.s}</b></td></tr></table>`}
  else tb=`<table><tr><th>Ball</th>${s.slice(0,10).map((_,k)=>`<th>${k+1}</th>`).join('')}</tr><tr class="pts"><td>Pts</td>${s.slice(0,10).map(v=>`<td>${isFinite(+v)?+v:''}</td>`).join('')}</tr></table>`;
  const when=q.t?new Date(q.t).toLocaleDateString('en-CA',{weekday:'short',month:'short',day:'numeric'}):'';
  sc.innerHTML=`<h3>${w?'Weekly challenge · '+COURSE:'10-ball challenge · '+(lbV.ten?'Called shots':'Closest to pin')}</h3><h2 class="nm"><em></em><span>${w?`${q.s} (${parTxt(q.s-PAR)})`:q.s+' pts'}</span></h2>${tb}<p>${[when?'Signed '+when:'',tags(q)||'Normal forgiveness'].filter(Boolean).join(' · ')}</p><div><button data-a="lb-back">Back</button><button data-a="lb-x">Close</button></div>`;
  sc.querySelector('h2 em').textContent=q.n;sc.hidden=false}
// signing: the weekly card from the scorecard, the 10-ball card from the shot panel
function signSheet(k){const w=k=='w',q=w?mem.wk&&mem.wk.last:lastTen;if(!q)return;const sc=$('sc9');sc.dataset.lb=1;sc.dataset.sg=k;
  sc.innerHTML=`<h3>Sign your card</h3><h2>${w?'Weekly challenge':'10-ball challenge'}<span>${w?`${q.T} (${parTxt(q.T-PAR)})`:q.s+' pts'}</span></h2><label for="sgi">Your name</label><input id="sgi" maxlength="16" autocomplete="nickname" enterkeyhint="done" spellcheck="false"><p class="lbs">It goes on the leaderboard next to this score.${lbOn()?'':' For now, cards are kept on this phone.'}</p><div><button data-a="sg-no">Back</button><button data-a="sg-ok">Sign</button></div>`;
  sc.hidden=false;const i=$('sgi');i.value=mem.nm||'';i.onkeydown=e=>{e.stopPropagation();if(e.key=='Enter')signIt()};setTimeout(()=>{try{i.focus()}catch(e){}},60)}
let lastTen=null,signing=0;
async function signIt(){if(signing)return;const sc=$('sc9'),k=sc.dataset.sg,w=k=='w',i=$('sgi'),name=(i&&i.value||'').replace(/\s+/g,' ').trim().slice(0,16);
  if(!name){i&&i.focus();return}const q=w?mem.wk.last:lastTen;if(!q)return;signing=1;mem.nm=name;
  const card=w?{b:'w'+mem.wk.n,n:name,s:q.T,sc:q.sc.slice(0,9),d:mem.diff,w:0,dev:dev(),t:Date.now()}:{b:'t'+q.m,n:name,s:q.s,sc:q.pts.slice(0,10),d:mem.diff,w:mem.wind||0,dev:dev(),t:Date.now()};
  const ok=await lbPost(card);q.signed=1;save();signing=0;
  lbV.tab=w?'w':'t';if(!w)lbV.ten=q.m;await openLB();if(!ok&&lbOn()&&$('sc9').dataset.lb){lbV.status='Saved on this phone. The shared board did not answer, so try signing again later.';drawLB(wkNum())}}
function lbClick(e,a){const sc=$('sc9');
  if(a=='sign'){signSheet('w');return 1}
  if(a=='lb'){lbV.tab='w';openLB();return 1}
  if(!sc.dataset.lb)return 0;
  if(a=='sg-ok'){signIt();return 1}
  if(a=='sg-no'){delete sc.dataset.lb;if(sc.dataset.sg=='w'&&hole&&hole.co)openCard();else sc.hidden=true;return 1}
  if(a=='lb-x'){delete sc.dataset.lb;sc.hidden=true;return 1}
  if(a=='lb-w'||a=='lb-t'){lbV.tab=a.slice(3);openLB();return 1}
  if(a=='lb-t0'||a=='lb-t1'){lbV.ten=+a[4];openLB();return 1}
  if(a=='lb-back'){drawLB(wkNum());return 1}
  if(a.startsWith('pc-')){drawPC(+a.slice(3));return 1}
  if(a=='lb-go'){delete sc.dataset.lb;sc.hidden=true;if(lbV.tab=='w'){if(!(wkOn&&hole))enterWeekly()}else{mem.call=lbV.ten;save();if(hole)leaveHole();if(!test||test.done)$('mode').click()}return 1}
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
