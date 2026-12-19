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
