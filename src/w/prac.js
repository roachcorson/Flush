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
function pracTick(dt){if(prac){const c=pracCtx();if(map||st!='ready'||c.some((v,i)=>v!==pwas.ctx[i]))pracSet(false,1)}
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
  $('card').innerHTML='';$('gs').innerHTML=row('Path',pt?s.path/.6:s.path/4,deg(s.path),pt?'':' class="n"')+timing(s)+row('Strike',s.heel*mem.hand/.06,hl);$('panel').classList.remove('off')}
