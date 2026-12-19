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
