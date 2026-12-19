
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
   if(hole&&hole.co&&map){say('9 holes at Seaside, bi','Every hole starts on the map, so you can plan it before you hit.');await sleep(800);
    pop(box('mapui'),'The hole, its par, and the yardage to your aim point.','up');await sleep(2600);
    pop(pt(W*.5,H*.42,30),'Tap anywhere on the map to move your aim.','dn');await sleep(2600);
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
   if(hole&&hole.pr){say('The Lab','A practice green with every kind of shot around it. Pick any spot on the map.');pop(pt(W*.5,H*.45,40),'Run-off, a back ledge, a grass hollow and two bunkers.','dn');await sleep(3400);unpop();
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
