import re
s=open('/home/claude/v46.html').read()
def sub(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
rd=lambda f:open('/home/claude/w/'+f).read()
# page: menu button, scorecard
sub('<button data-g="par3">Par 3</button>','<button data-g="nine">Nine holes</button><button data-g="par3">Par 3</button>')
sub('<div id="mapui" hidden>','<div id="sc9" hidden></div>\n<div id="mapui" hidden>')
sub("#set #rt{display:block;margin-bottom:12px}","""#sc9{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(520px,calc(100% - 16px));background:#12352ff5;border-radius:12px;padding:14px 12px 12px;z-index:5;font-variant-numeric:tabular-nums}#sc9[hidden]{display:none}#sc9 h2{margin:0 2px 10px;display:flex;justify-content:space-between;align-items:baseline;font:700 30px/1 "Barlow Condensed",Impact,sans-serif}#sc9 h2 span{color:#ffd98a}
#sc9 h3,#spot em{display:block;margin:0 2px 5px;font:700 20px/1 "Barlow Condensed",Impact,sans-serif;color:#ffd98a;letter-spacing:.02em}#spot em{margin:0 0 4px;font-size:18px}
#sc9 table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:14px;text-align:center}#sc9 th,#sc9 td{padding:5px 0;border-bottom:1px solid #ffffff1c;font-weight:500}#sc9 th{background:#ffffff14;font-weight:600}#sc9 tr>:first-child{width:46px;text-align:left;padding-left:5px}#sc9 tr>:last-child{font-weight:700}#sc9 .you td{padding:7px 0;border:0}#sc9 .you b{display:inline-grid;place-items:center;width:25px;height:25px;font:700 19px/1 "Barlow Condensed",sans-serif;border:1.5px solid transparent}#sc9 .b{border-color:#ff8a6a!important;border-radius:50%}#sc9 .e{border-color:#ffd98a!important;border-radius:50%;box-shadow:0 0 0 2px #12352f,0 0 0 3.500px #ffd98a}#sc9 .o{border-color:#fff8ea88!important}#sc9 .d{border-color:#fff8ea88!important;box-shadow:0 0 0 2px #12352f,0 0 0 3px #fff8ea88}#sc9 .now{background:#ffffff14}
#sc9 p{margin:10px 3px 12px;font-size:15px}#sc9 div{display:grid;grid-template-columns:1fr 1.3fr;gap:8px}#sc9 button{background:#ffffff1f}#sc9 button[data-a=go]{background:#e8401f}
@media(max-height:560px){#mapui.co{left:12px;transform:none;width:300px}}
@media(max-width:400px){#sc9 table{font-size:12.500px}#sc9 tr>:first-child{width:40px}#sc9 .you b{width:23px;height:23px;font-size:17px}}
#set #rt{display:block;margin-bottom:12px}""")
# shared code learns about the course
sub("let hole=null,cl='iron'","let hole=null,CY=0,cl='iron'")
sub("H*.36+(CH-y)*f,f,d]}","H*.36+(CH+CY-y)*f,f,d]}")
sub("const surf=(x,z)=>hole&&hole.pr?surfP(x,z):surf3(x,z),ht=(x,z)=>hole&&hole.pr?H3(x,z):ht3(x,z),slope=(x,z)=>hole&&hole.pr?grad(x,z):slope3(x,z);","const surf=(x,z)=>hole&&hole.co?surfC(x,z):hole&&hole.pr?surfP(x,z):surf3(x,z),ht=(x,z)=>hole&&hole.co?HK(x,z):hole&&hole.pr?H3(x,z):ht3(x,z),slope=(x,z)=>hole&&hole.co?slopeC(x,z):hole&&hole.pr?grad(x,z):slope3(x,z);")
sub("const gv=(x,z)=>{if(!hole)return rh(x,z);","const gv=(x,z)=>{if(!hole)return rh(x,z);if(hole.co){const w=toW(x,z),y=HK(w[0],w[1])-hole.y0;return z<-.25?y+(Math.min(y,0)-y)*sst(-.25,-1.4,z):y}")
# flight and roll
sub("pr=hole.pr,gh=pr?(a,b)=>{const w=toW(a,b);return H3(w[0],w[1])-hole.y0}:()=>0","co=hole.co,pr=hole.pr||co,gh=pr?(a,b)=>{const w=toW(a,b);return ht(w[0],w[1])-hole.y0}:()=>0")
sub("pins=hole.pr?PP.map(p=>toV(p.x,p.z)):[pinV()],co=","pins=hole.pr?PP.map(p=>toV(p.x,p.z)):[pinV()],co=")
sub("for(const b of T)if(y>b.h*.12&&y<b.h*.95&&Math.hypot(x-b.x,z-b.z)<b.h*(b.s<3?.27:.15)*(b.s<3?1:1.25-y/b.h))","for(const b of T)if(Math.abs(x-b.x)<5&&y-(b.y||0)>b.h*.12&&y-(b.y||0)<b.h*.95&&Math.hypot(x-b.x,z-b.z)<b.h*(b.s<3?.27:.15)*(b.s<3?1:1.25-(y-(b.y||0))/b.h))")
sub("if(k!='water'&&Math.abs(nx)<75)dry=[x,z];","const out=co&&(nx<K.x0-20||nx>K.x1+20||nz<K.z0-20||nz>K.z1+20);if(k!='water'&&(co?!out:Math.abs(nx)<75))dry=[x,z];")
sub("if(pr?Math.abs(nx)>52||nz<-32||nz>92:Math.abs(nx)>75||nz<-45||nz>195)","if(co?out&&k!='water'&&y<=gy+.01:pr?Math.abs(nx)>52||nz<-32||nz>92:Math.abs(nx)>75||nz<-45||nz>195)")
sub("if(pr){const g=grad(nx,nz),a=g[0]*fr.c","if(pr){const g=slope(nx,nz),a=g[0]*fr.c")
sub("if(k=='water'){wet=true;pts.push([x,0,z]);break}","if(k=='water'){wet=true;pts.push([x,co?gy:0,z]);break}")
sub("if(k=='water'){wet=true;pts.push([x,0,z]);break fly}","if(k=='water'){wet=true;pts.push([x,co?gy:0,z]);break fly}")
sub("if(pr&&!G3.ok)for(const p of pts)","if(hole.pr&&!G3.ok)for(const p of pts)")
sub("if(k=='sand'&&Math.hypot(...g)>.28)f=2.2;","if(k=='sand'&&Math.hypot(...g)>.28)f=2.2;if(co&&k=='rough'&&Math.hypot(...g)>.6)f=1.6;")
sub('content="A golf game prototype with a driving range, a playable par 3','content="A golf game with nine 3D seaside holes and a scorecard, a driving range, a playable par 3')
sub("return{pts,x,z,carry:carry/YD,total:Math.hypot(x,z)/YD,apex,land:","return{pts,x,z,carry:(carry||(wet||ob?Math.hypot(x,z):0))/YD,total:Math.hypot(x,z)/YD,apex,land:")
# clubs, camera, putting grid
sub("function pickClub(){const d=toGo()/YD,l=surf(hole.x,hole.z);","function pickClub(){if(hole.co){const d=goalD()/YD+riseTo(goalP()),l=hole.lie;cl=l=='green'||l=='fringe'&&d<14?'putter':['wedge','w54','w50','i9','iron','i5','i3','hy','w5','dr'].find(k=>(k!='dr'||l=='tee')&&FULL[k]*(1-hole.pct)>=d*1.03)||(l=='tee'?'dr':'w5');return}const d=toGo()/YD,l=surf(hole.x,hole.z);")
sub("CB=cl=='putter'?(d>13?11:7.5):d<42?16:44;CH=CB*14/44;","CB=cl=='putter'?(d>13?11:7.5):d<42?16:44;if(hole.co&&CB>40){const g=goalD();let u=0;for(let i=3;i<11;i++)u=Math.max(u,gv(0,g*i/10));CB=clamp((u+5)*44/14,44,64)}CH=CB*14/44;")
sub("fine=hole.pr?(G3.ok?null:","fine=hole.co?null:hole.pr?(G3.ok?null:")
sub("function setShot(){trail=null;","function setShot(){if(hole.co)return setShotC();trail=null;")
sub("on=pr?(x,z)=>sdG(x,z)<-.06:","co=hole.co,on=co?(x,z)=>sdGr(x,z)<-.06:pr?(x,z)=>sdG(x,z)<-.06:")
sub("const gx=pr?-2:GREEN.x,gz=pr?33:GREEN.z,r=pr?30:","const gx=co?K.g.x:pr?-2:GREEN.x,gz=co?K.g.z:pr?33:GREEN.z,r=co?27:pr?30:")
sub("<span>${hole.pr&&sand?(p>=15?'Deep':'Shallow'):","<span>${hole.co&&sand&&!bkC(hole.x,hole.z)?'Beach':(hole.pr||hole.co)&&sand?(p>=15?'Deep':'Shallow'):")
sub("function endShot(){st='down';","function endShot(){if(hole.co)return endShotC();st='down';")
# moving between places
sub("if(hole.done)return hole.pr?openMap():startHole();","if(hole.done)return hole.co?openCard():hole.pr?openMap():startHole();")
sub("function leaveHole(){hole=trail=null;","function leaveHole(){hole=trail=null;CY=0;$('mapui').classList.remove('co');$('sc9').hidden=true;$('dice').textContent='Random spot';$('here').textContent='Play from here';$('mapui').children[1].textContent='Tap anywhere to place your ball. Tap a flag to aim at it.';")
sub("hole.pr?'short':'par3'))","hole.co?'nine':hole.pr?'short':'par3'))")
sub("if(b.dataset.g=='par3')enterHole();","if(b.dataset.g=='par3')enterHole();if(b.dataset.g=='nine'){$('go').hidden=true;enterCourse()}")
sub("$('here').onclick=()=>{audio();playSpot()};$('dice').onclick=()=>{","$('here').onclick=()=>{audio();hole.co?playC():playSpot()};$('dice').onclick=()=>{if(hole.co){hole.tgt=autoTgt();return mapTextC()}")
sub("if(hole){if(hole.pr)openMap();return}","if(hole){if(hole.co){if(!$('sc9').hidden||hole.done)return;openHoleMap()}else if(hole.pr)openMap();return}")
sub("$('mode').onclick=()=>{if(st=='fly'||swing)return;","$('mode').onclick=()=>{if(st=='fly'||swing)return;if(hole&&hole.co){const s=$('sc9');return s.hidden?openCard():hole.done?0:s.hidden=true}")
sub("if(map){mapTap(e,1);","if(map){map.co?mapTapC(e,1):mapTap(e,1);")
sub("if(map){if(map.drag===e.pointerId)mapTap(e);return}","if(map){if(map.drag===e.pointerId)map.co?mapTapC(e):mapTap(e);return}")
sub("const turn=e=>{const rg=","const turn=e=>{if(hole&&hole.co)return turnC(e);const rg=")
sub("if(st=='down'&&rushed&&held<.6)return;","if(!$('sc9').hidden)return;if(st=='down'&&rushed&&held<.6)return;")
# drawing
sub("if(map){drawMap(now);","if(map){map.co?drawMapC(now):drawMap(now);")
sub("gz=Math.min(gz,bp[2]-(bp[1]-CH)*3.9)}","gz=Math.min(gz,bp[2]-(bp[1]-CY-CH)*3.9)}")
sub("gz=Math.min(Math.max(-44,bp[2]-(hole?52:66)),bp[2]-(bp[1]-14)*3.9)}}","gz=Math.min(Math.max(-CB,bp[2]-(hole?52:66)),bp[2]-(bp[1]-CY-14)*3.9)}}")
sub("cam.x+=(gx-cam.x)*e;cam.z+=(gz-cam.z)*e;","cam.x+=(gx-cam.x)*e;cam.z+=(gz-cam.z)*e;if(hole&&hole.co)CY+=((shot&&!calm&&(CB<40||st=='down'||ft>.8)?rideC(bp,cam.x,cam.z):0)-CY)*(1-Math.exp(-dt*spd*3.4));")
sub("X.fillStyle=hole?'#58843f':'#4d7439';X.fillRect(0,hy,W,H);if(hole&&hole.pr&&G3.ok)draw3();","X.fillStyle=hole?hole.co?'#b9a58a':'#58843f':'#4d7439';X.fillRect(0,hy,W,H);if(hole&&hole.co)drawC();else if(hole&&hole.pr&&G3.ok)draw3();")
sub("drawGrid(now);if(hole.pr){for(const q of PP)cup(...toV(q.x,q.z));return}","drawGrid(now);if(hole.pr){for(const q of PP)cup(...toV(q.x,q.z));return}if(hole.co)return cup(px0,pz0);")
sub("for(const t of hole?HT:trees){","for(const t of hole?hole.co?[]:HT:trees){")
sub("if(h>H||!see)return;X.globalAlpha=see;","if(h>H||!see)return;if(hole.co&&p[3]>30){const r=ridgeAt(...v);if(r<p[1]-1.5){if(r<p[1]-h*1.3)return;X.save();X.beginPath();X.rect(0,-20,W,r+20);X.clip();hole.hid=1}}X.globalAlpha=see;")
sub("if(!gust){limp(p[0],p[1]-h,h,on,pn.k,now,pn.k||1);X.globalAlpha=1;return}\n  blown(p[0],p[1]-h,h,on,pn.k,now,pn.k||1,wind[0]/gust);X.globalAlpha=1}","if(!gust)limp(p[0],p[1]-h,h,on,pn.k,now,pn.k||1);else blown(p[0],p[1]-h,h,on,pn.k,now,pn.k||1,wind[0]/gust);X.globalAlpha=1;if(hole.hid){hole.hid=0;X.restore()}}")
sub("const goal=hole?toGo()/(cl=='putter'?FT:YD):0","const goal=hole?goalD()/(cl=='putter'?FT:YD):0")
sub("const rg=hole?toGo():Math.max(150,flags[target].y*YD);const pu=","const rg=hole?goalD():Math.max(150,flags[target].y*YD);const pu=")
sub("pull(hole?toGo()/YD:flags[target].y)","pull(hole?goalD()/YD:flags[target].y)")
sub("X.lineTo(e[0],e[1]-7);X.lineTo(e[0]+7,e[1]);X.stroke()}","X.lineTo(e[0],e[1]-7);X.lineTo(e[0]+7,e[1]);X.stroke();if(hole&&hole.co&&hole.tgt){const t=Math.round(rg/YD)+'';X.font='700 19px \"Barlow Condensed\",sans-serif';X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';X.strokeStyle='#0d2a24cc';X.lineWidth=4;X.strokeText(t,e[0],e[1]-19);X.fillStyle='#ffd98a';X.fillText(t,e[0],e[1]-19)}}")
sub("L0=hole?0:toFlag(),far=hole?reach(1.1)<goal:L0>1.1,a=far?h:y(hole?pull(goal):L0)","hc=hole&&hole.co&&cl!='putter',L0=hc?need():hole?0:toFlag(),far=hole&&!hc?reach(1.1)<goal:L0>1.1,a=far?h:y(hole&&!hc?pull(goal):L0)")
sub("if(hole.co)return cup(px0,pz0);","if(hole.co){if(!calm&&C3.sp&&st!='fly'){X.fillStyle='#fff3cf';C3.sp.forEach((v,i)=>{const p=P(...v);if(!p||p[3]<40||p[0]<-9||p[0]>W+9)return;const al=Math.max(0,Math.sin(now/430+i*2.3))**2*.8;if(al<.05)return;if(v[3]!==cam.z+CY){v[3]=cam.z+CY;v[4]=ridgeAt(v[0],v[2])<p[1]-1}if(v[4])return;X.globalAlpha=al;X.fillRect(p[0],p[1],Math.max(1.6,p[2]*.5),Math.max(1,p[2]*.07))});X.globalAlpha=1}if(st!='fly'||ft<.5)for(const x of[-3.4,3.4]){const v=toV(x,1.2),p=P(v[0],gv(...v),v[1]);if(p&&p[3]>CB*.5&&p[3]<130){const r=Math.max(1.6,p[2]*.13);el(p[0]-r*.7,p[1]+r*.2,r*1.4,r*.5,'#12302a66');el(p[0],p[1]-r*.7,r,r,'#b02a14');el(p[0]+r*.25,p[1]-r*.95,r*.55,r*.5,'#ff7a52')}}return cup(px0,pz0)}")
# the shot stats stay up until you tap
sub("if(st=='down'){held+=dt;if(held>(hole?2.6:2.3)&&!(test&&test.done)&&!(hole&&hole.done)){next()}}","if(st=='down')held+=dt;")
sub("if(st=='down'){next();cam={x:0,z:-CB};if(hole)return;if(hit>=0){pick(hit);$('panel').classList.add('off');return}if(test||gust){$('panel').classList.add('off');return}}","if(st=='down'){const p=$('panel').getBoundingClientRect(),on=e.clientY<p.bottom&&e.clientY>p.top&&e.clientX>p.left&&e.clientX<p.right;next();cam={x:0,z:-CB};if(hole)return;$('panel').classList.add('off');if(on)return;if(hit>=0)return pick(hit);if(test||gust||e.clientY<H*.585)return}")
# power meter always on the left
sub("function meter(F,p,now){const m=mem.hand,","function meter(F,p,now){const m=-1,")
sub("const m=-1,x=m*70,","const m=-1,x=m*(H<560?70:clamp(W/2-95,68,108)),")
_m="    {const on=st=='ready'?1:st=='fly'?clamp((.8-ft)*3,0,1):0;if(on){X.globalAlpha=on;meter(F,swing?swing.max/F:st=='fly'?shot.len:0,now);X.globalAlpha=1}}\n"
sub(_m,"")
sub("    if(swing&&swing.max>F*.1&&(hole&&hole.pct",_m+"    if(swing&&swing.max>F*.1&&(hole&&hole.pct")
sub("X.save();X.translate(-m*bx,by);X.scale(1.3*q,1.3*q);bucket(","X.save();X.translate(88*Math.min(1.1,q),by);X.scale(1.3*q,1.3*q);bucket(")
sub("bucket(0,0,test?Math.max(0,10-test.n):11);","")
sub("X.globalAlpha=base*.5;X.fillStyle='#0d2a24';X.fillText(t,x+m*15+1,yy+1);X.globalAlpha=base*.85;","X.globalAlpha=base*.6;X.lineJoin='round';X.strokeStyle='#0d2a24';X.lineWidth=3.5;X.strokeText(t,x+m*15,yy);X.globalAlpha=base*.95;")
# quicker natural tempo for full shots; old timing dots move with it
sub("const IDEAL=240;","const IDEAL=180;")
sub("const save=()=>{try{localStorage.setItem('flush',JSON.stringify(mem))}catch(e){}};","const save=()=>{try{localStorage.setItem('flush',JSON.stringify(mem))}catch(e){}};if(!mem.tmp){mem.tmp=180;mem.tl=(mem.tl||[]).map(v=>v+60);save()}")
# calmer slope beads, and only Full on the putting meter
sub("run(B,[0,3.6,5.6,8.5],.28);run(B,[1.15,1.7,2.6,3.7],.95,'#ffffff')","run(B,[0,2,3,4.4],.2);run(B,[.75,1.05,1.5,2.1],.85,'#ffffff')")
sub("for(const k of[.5,.75,1])X.fillRect(x-w,y(k)-.6,w*2,1.2)","const pm=cl=='putter'&&hole;for(const k of pm?[1]:[.5,.75,1])X.fillRect(x-w,y(k)-.6,w*2,1.2)")
sub("for(const[k,t]of[[.5,'Half'],[.75,'3/4'],[1,'Full']]){","for(const[k,t]of[[.5,'Half'],[.75,'3/4'],[1,'Full']]){if(pm&&k<1)continue;")
# putting: smaller ball with no shadow, a slightly bigger hole that also catches a bit more, a taller flagstick
sub("if(CB<20)X.scale(cl=='putter'?.62:.85,cl=='putter'?.62:.85);el(-8,7,13,4,'#0a241e77');","const pt=hole&&cl=='putter';if(CB<20)X.scale(pt?.54:.85,pt?.54:.85);if(!pt)el(-8,7,13,4,'#0a241e77');")
sub("el(s[0],s[1],Math.max(2.5,p[2]*.18),Math.max(1,p[2]*.06),'#12302a88');const r=CB<20?clamp(p[2]*.06,2.6,7)","if(!shot.putt)el(s[0],s[1],Math.max(2.5,p[2]*.18),Math.max(1,p[2]*.06),'#12302a88');const r=shot.putt?clamp(p[2]*.05,2.3,5.9):CB<20?clamp(p[2]*.06,2.6,7)")
sub("const rx=Math.max(2.2,c[2]*.1),","const rx=Math.max(2.5,c[2]*.118),")
sub("const r=rx*.44;","const r=rx*.39;")
sub("if(d<.085){const lim=(s.putt?1.75:2.8)*(1-.45*(d/.085)**2);","if(d<.1){const lim=(s.putt?1.75:2.8)*(1-.45*(d/.1)**2);")
sub("(CB>40?4:2.2)*p[2])","(CB>40?4:2.6)*p[2])")
# labels live inside the meter, so it can sit well away from the swing
sub("x=m*(H<560?70:clamp(W/2-95,68,108)),w=9,","x=m*(H<560?74:clamp(W/2-55,100,150)),w=15,")
i=s.index("X.textAlign=m>0?'left':'right';X.textBaseline='middle';X.font='700 18px");j=s.index("if(mem.diff<1.4){const goal=",i)
s=s[:i]+"""X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';const more=p>1.004?Math.round(reach(p)-reach(1)):0;X.font='700 16px "Barlow Condensed",sans-serif';X.strokeStyle='#0d2a24';X.fillStyle='#fff8ea';for(const[k,t]of[[.5,'Half'],[.75,'3/4'],[1,'Full']]){if(pm&&k<1)continue;const yy=y(k)-9.5;X.globalAlpha=base*.75;X.lineWidth=3.2;X.strokeText(t,x,yy,w*2-4);X.globalAlpha=base;X.fillText(t,x,yy,w*2-4)}
  if(more){const t='+'+more+(pm?' ft':' yd');X.font='700 22px "Barlow Condensed",sans-serif';X.globalAlpha=base;X.strokeStyle='#0d2a24cc';X.lineWidth=4;X.strokeText(t,x,-17);X.fillStyle='#ff8a5c';X.fillText(t,x,-17)}
  """+s[j:]
# a quiet, see-through meter: faint at rest, clearer once you pull back
sub("X.globalAlpha=base*.3;X.fillStyle='#071a17';X.fill();","const lv=swing||st=='fly'?1:.62;X.globalAlpha=base*.17*lv;X.fillStyle='#071a17';X.fill();")
sub("X.globalAlpha=base*.55;X.fillStyle='#ff4a1c';X.fillRect(x-w,F,w*2,h);","X.globalAlpha=base*.34*lv;X.fillStyle='#ff4a1c';X.fillRect(x-w,F,w*2,h);")
sub("X.globalAlpha=base*.62;X.fillStyle=g;","X.globalAlpha=base*.46;X.fillStyle=g;")
sub("X.globalAlpha=base*.6;X.fillStyle='#fff8ea';const pm","X.globalAlpha=base*.45*lv;X.fillStyle='#fff8ea';const pm")
sub("X.globalAlpha=base*.55;box(x-w,-2,w*2,h+4,9);","X.globalAlpha=base*.34*lv;box(x-w,-2,w*2,h+4,9);")
sub("X.globalAlpha=base*.75;X.lineWidth=3.2;X.strokeText(t,x,yy,w*2-4);X.globalAlpha=base;","X.globalAlpha=base*.5*lv;X.lineWidth=2.6;X.strokeText(t,x,yy,w*2-4);X.globalAlpha=base*(lv<1?.72:.95);")
# higher flight for normal shots, same carry (solved by hi.js)
import json
for k,v in json.load(open('/home/claude/w/newcl_128.json')).items():
    m=re.findall(r"(?<=[{,])"+k+r":\{[^}]*\}",s[s.index("const CL={"):s.index("// _k is the knockdown")]);assert len(m)==1,(k,m);sub(m[0],k+":{"+",".join(f"{a}:{b}" for a,b in v.items())+"}")
# graphics setting
sub("let mem={traj:.5,","let mem={lite:0,traj:.5,")
sub("function size(){D=Math.min(2,devicePixelRatio||1);","function size(){D=Math.min(mem.lite?1.25:2,devicePixelRatio||1);")
sub('<p>Sound</p><div id="snd">','<p>Graphics</p><div id="lite"><button data-v="0">Full</button><button data-v="1">Light</button></div>\n<p>Sound</p><div id="snd">')
sub("for(const k of['diff','hand','snd','wset','cset'])","for(const k of['diff','hand','snd','lite','wset','cset'])")
sub("else mem[k]=+e.target.dataset.v;save();u();","else mem[k]=+e.target.dataset.v;save();u();if(k=='lite')setGfx();")
sub("let slow=0,gs=1.5,bagOff=false;","let slow=0,gs=gsOf(),bagOff=false;")
sub("function draw(now){\n  const raw=now-last,","function draw(now){\n  const rest=resting();if(mem.lite&&now-last<(rest?31:14)&&now>=last){requestAnimationFrame(draw);return}\n  const raw=now-last,")
sub("if(raw<200&&raw>0){slow=","if(raw<200&&raw>0&&!rest){slow=")
sub("if(!calm){X.strokeStyle='#3d4d55';","if(!calm&&!mem.lite){X.strokeStyle='#3d4d55';")
sub("<small>Called shots asks","<small>Light graphics look simpler but run much smoother on older phones. Called shots asks")
# headcover lettering: cabot
def rdb(p):return open('/home/claude/bag/'+p).read().strip()
sub(rdb('cab3/bag.b64'),rdb('bag.b64'))
sub(rdb('cab3/patch.b64'),rdb('patch.b64'))
_x,_y,_w,_h=rdb('patch.txt').split(',')
sub("X.drawImage(KITL,kx+374.0*q,ky+25.0*q,43.0*q,48.0*q)",f"X.drawImage(KITL,kx+{_x}*q,ky+{_y}*q,{_w}*q,{_h}*q)")
# practice swing
sub('<div id="types" hidden></div>','<button id="prac" aria-pressed="false"></button>\n<div id="types" hidden></div>')
sub("#traj{position:fixed;","#prac{position:fixed;left:calc(50% + 18px);bottom:max(12px,env(safe-area-inset-bottom));padding:5px 12px;font:700 18px/1 'Barlow Condensed',Impact,sans-serif;text-align:center;transition:opacity .15s;background:#071a172b;box-shadow:inset 0 0 0 1.5px #fff8ea57;border-radius:9px;text-shadow:0 0 3px #0d2a24,0 1px 4px #0d2a24cc}#prac[aria-pressed=true]{background:#fff8ea3d;color:var(--ink);box-shadow:inset 0 0 0 2px #fff8eae0}#prac span{display:block;font:600 14px/1 Barlow,sans-serif;margin-top:3px;opacity:.95}#prac.off{opacity:0;pointer-events:none}\n#traj{position:fixed;")
sub("#types,#clubs{right:214px;","#prac{left:auto;right:214px;bottom:10px}#types,#clubs{right:214px;")
sub("function strike(len,ang,ms,off){\n","function strike(len,ang,ms,off){\n  if(prac)return pracHit(len,ang,ms,off);\n")
sub("swing={id:e.pointerId,x:e.clientX,","if(pf){pf=null;club={x:0,y:0}}swing={id:e.pointerId,x:e.clientX,")
sub("key=s.putt?'tp':'tl',old=","key=(s.prac?'x':'')+(s.putt?'tp':'tl'),old=")
i=s.index("{const late=soft(ms-360,60)");j=s.index("  else{s=impact(len,ang,ms,off,hard",i);body=s[i:j].rstrip();assert body.endswith('}') and body.count('s={putt:1')==1
s=s[:i]+"s=puttS(len,ang,ms,off);\n"+s[j:]
sub("function holeShot(len,ang,ms,off){","function puttS(len,ang,ms,off)"+body.replace("s={putt:1","return{putt:1")+"\nfunction holeShot(len,ang,ms,off){")
sub("if(st=='fly'){const u=Math.min(1,ft*5);","const fl=st=='fly'?ft:pf&&pf.t<.42?pf.t:-1;if(fl>=0){const u=Math.min(1,fl*5);")
sub("if(st!='down'&&!(st=='fly'&&ft>.4)){const A=st=='fly'?clamp((.4-ft)*5,0,1):1,","if(st!='down'&&fl<=.4){const A=fl>=0?clamp((.4-fl)*5,0,1):pf?clamp((pf.t-.42)*5,0,1):1,")
sub("if(st=='fly'&&tr&&!calm)for(let i=1;i<7;i++)","if(fl>=0&&tr&&!calm)for(let i=1;i<7;i++)")
sub("st=='fly'?shot.len*clamp(1-ft*3,0,1):0);X.restore()","fl>=0?(st=='fly'?shot.len:pf.len)*clamp(1-fl*3,0,1):0);X.restore()")
sub("meter(F,swing?swing.max/F:st=='fly'?shot.len:0,now)","meter(F,swing?swing.max/F:st=='fly'?shot.len:pf?pf.len:0,now)")
sub("if(st!='fly'&&st!='down'){X.save();const pt=hole&&cl=='putter';","if(st!='fly'&&st!='down'){X.save();const pt=hole&&cl=='putter';if(prac)X.globalAlpha=.38;")
sub("if(key!=W+'x'+H+'x'+D)paint();","pracTick(dt);if(key!=W+'x'+H+'x'+D)paint();")
# timbers: a soft evening shadow instead of one flat patch
sub("g.fillStyle='#16301f3c';g.beginPath();g.moveTo(m(y1),y1);g.lineTo(m(y0),y0);g.lineTo(m(y0)-t(y0)*2.6,y0+t(y0)*.2);g.lineTo(m(y1)-t(y1)*2.6,y1+t(y1)*.2);g.fill();",
"""logShade(g,m,t,y1,y0);""")
sub("  // timbers on the ground either side\n","""  // the sun is low on the right, so each shadow leans left and toward you: dark where wood meets grass, thin and frayed at its edge
  const logShade=(g,m,t,y1,y0)=>{for(let j=0;j<13;j++){const e=.22+j*.17,y2=y1+t(y1)*(.10+.36*e);g.fillStyle=`rgba(17,38,26,${(.062-.0021*j).toFixed(4)})`;g.beginPath();g.moveTo(m(y1)+t(y1)*.2,y1-t(y1)*.1);g.quadraticCurveTo(m(y1)-t(y1)*(.35+.75*e),y1-t(y1)*.06,m(y2)-t(y2)*e,y2+t(y1)*.35);for(let y=y2+30;y<y0+30;y+=26)g.lineTo(m(y)-t(y)*(e+.06*Math.sin(y*.09+j)+.05*Math.sin(y*.21+j*2)),y);g.lineTo(m(y0),y0+30);g.fill()}
    for(let j=0;j<4;j++){const e=.50+j*.10;g.fillStyle='rgba(14,30,20,.12)';g.beginPath();g.moveTo(m(y1),y1-t(y1)*.04);g.lineTo(m(y1)-t(y1)*e,y1+t(y1)*.12);g.lineTo(m(y0)-t(y0)*e,y0+20);g.lineTo(m(y0),y0+20);g.fill()}
    // blades standing up through the shadow
    for(let i=0;i<420;i++){const y=y1+Math.pow(rr(),.9)*(y0-y1),n=near(y),x=m(y)-t(y)*rr(.35,2.7);g.strokeStyle=['#9db95766','#40702a66','#c2cf7450','#5c8c3655'][i&3];g.lineWidth=.8*n;g.beginPath();g.moveTo(x,y);g.lineTo(x+rr(-1,1)*n,y-rr(1.6,3.8)*n);g.stroke()}};
  // timbers on the ground either side
""")
# shot card: no shot score
sub('<div class="sc hot"><b>${c.sc}</b><span>Shot score</span></div>','')
sub("<em>Personal best</em>","<em>Closest yet with this club</em>")
# range: no "Aim at the red flag"
sub('<div id="side">Aim at the red flag</div>','<div id="side"></div>')
sub("$('side').textContent='Aim at the red flag'","$('side').textContent=''")
# the navy look
UI='/home/claude/ui/final/'
sub('<html lang="en">','<html lang="en" class="ui2">')
m=re.findall(r'<link rel="stylesheet" href="https://fonts.googleapis.com[^>]*>\n?',s);assert len(m)==1;s=s.replace(m[0],'') # the font is built in now
sub('</style><meta name="claude:search"','</style><style>'+open(UI+'ui.css').read()+'</style><meta name="claude:search"')
# slopes underfoot and living landings
i=s.index("const lieTip=()=>hole.pct?");j=s.index("function readPutt(",i);s=s[:i]+s[j:]
sub("hop=0,dry=[0,0];","hop=0,dry=[0,0],zp=s.zip,ev=[];")
sub("{tree=true;v=[v[0]*-.08","{tree=true;ev.push([pts.length,'tree',9,0]);v=[v[0]*-.08")
sub("      if(k=='water'){wet=true;pts.push([x,co?gy:0,z]);break}\n","      if(k=='water'){wet=true;pts.push([x,co?gy:0,z]);break}\n      if(hop<4)ev.push([pts.length,k,-vn,Math.hypot(v[0],v[2])]);if(!hop&&zp)zp=.95+1.0*clamp((w-560)/380,0,1);\n")
# a flushed full wedge from a clean lie: one hop, then the spin grabs
sub("if(up<.7){v[1]=0;air=false}}\n    if(!air||y-gy<.05)for(const pin of pins)","if(up<.7){v[1]=0;air=false}if(zp&&k=='green'&&(hop==2||!air)){const c=Math.hypot(x,z)||1;v[0]=-x/c*zp;v[2]=-z/c*zp;zp=0}}\n    if(!air||y-gy<.05)for(const pin of pins)")
sub("return{pts,x,z,carry:(carry||(wet||ob?Math.hypot(x,z):0))/YD","return{ev,pts,x,z,carry:(carry||(wet||ob?Math.hypot(x,z):0))/YD")
sub("s.grip=GRIP[l]||1}","s.grip=GRIP[l]||1;onSlope(s);s.zip=(cl=='wedge'||cl=='w54'||cl=='w50')&&!ty&&s.flush&&len>.82&&!hole.pct&&(l=='fairway'||l=='tee'||l=='first'||l=='fringe')}")
sub("shot.bend=s.putt?0:shot.carry*Math.sin(b);hole.strokes++}","shot.bend=s.putt?0:shot.carry*Math.sin(b);shot.en=0;approach();hole.strokes++}")
sub("ft+=dt*1.35*spd;const i=Math.floor(ft*120);","ft+=dt*(1.35-(shot.az||0)*.32)*spd;const i=Math.floor(ft*120);if(shot.ev)while(shot.en<shot.ev.length&&shot.ev[shot.en][0]<=i){const e=shot.ev[shot.en];landFx(e,shot.ev.slice(0,shot.en).filter(q=>q[1]!='tree').length,i-e[0]>60);shot.en++}")
sub("if(!landedFx&&ft>=shot.land){landedFx=true;const p=","if(!landedFx&&!shot.ev&&ft>=shot.land){landedFx=true;thud('fairway',.5);const p=")
sub("  const e=1-Math.exp(-dt*spd*(shot?2.6:5));cam.x+=","  let gy=null;if(shot&&shot.ap)[gx,gz,gy]=swoop(bp,gx,gz,rideC(bp,cam.x,cam.z));\n  const e=1-Math.exp(-dt*spd*(shot?shot.ap?2.6+2.2*shot.az:2.6:5));cam.x+=")
sub("(CB<40||st=='down'||ft>.8)?rideC(bp,cam.x,cam.z):0)-CY)","(CB<40||st=='down'||ft>.8)?gy!=null?gy:rideC(bp,cam.x,cam.z):0)-CY)")
sub("if(hole)drawCourse(now);","if(hole){marks();drawCourse(now)}")
sub("(CB>40?4:2.6)*p[2])","(CB>40?4-1.4*(shot&&shot.az||0):2.6)*p[2])")
sub("clamp(p[2]*.06,2.6,7):clamp(p[2]*.45,3.4,9);","clamp(p[2]*.06,2.6,7):clamp(p[2]*.45,3.4,9-4.2*(shot.az||0));")
sub("Math.max(2.5,p[2]*.18),Math.max(1,p[2]*.06)","Math.max(2.5,p[2]*(.18-.1*(shot.az||0))),Math.max(1,p[2]*(.06-.03*(shot.az||0)))")
# the shape line while you pull back, and a practice swing, feel the slope too
sub("const s0=impact(clamp(swing.max/F,0,1.1),q,IDEAL,0,mem.diff,mem.hand,CL[cc()]),","const s0=onSlope(impact(clamp(swing.max/F,0,1.1),q,IDEAL,0,mem.diff,mem.hand,CL[cc()])),")
sub("trajUI=","trajUI=") if 0 else None
sub("cam={x:0,z:-CB};guide=null;gk='';bagUI();mkGrid()}","cam={x:0,z:-CB};guide=null;gk='';bagUI();lieUI();mkGrid()}")
# no far shore of trees across the bay on the nine holes
sub("  ridge(H*.002,H*.0035,'#4c6a5e'","  skyC=mk(sky.width,sky.height);{const c=skyC.getContext('2d');c.drawImage(sky,0,0);c.scale(q,q);l=c.createLinearGradient(0,hy-H*.0145,0,hy);l.addColorStop(0,'#d8ab90');l.addColorStop(.45,'#ecba8c');l.addColorStop(1,'#f5c185');c.fillStyle=l;c.fillRect(0,hy-H*.0145,SW,H*.03);l=c.createRadialGradient(sx,hy,2,sx,hy,W*.42);l.addColorStop(0,'#ffe9b8b0');l.addColorStop(1,'#ffe9b800');c.fillStyle=l;c.fillRect(0,hy-H*.0145,SW,H*.0145);sd=5;for(let i=0;i<46;i++){const s=(rr()+rr()+rr()-1.5)*W*.2;c.fillStyle='#fffbe480';c.fillRect(sx+s,hy-rr(H*.012),rr(3,12),1)}}\n  ridge(H*.002,H*.0035,'#4c6a5e'")
sub("let key='',sky,clouds","let key='',sky,skyC,clouds")
sub("hole.co?'#b9a58a':","hole.co?'#dfc292':")
sub("X.drawImage(sky,px,","X.drawImage(!hole||hole.co?skyC:sky,px,")
sub("}else lay(gs,RT);","}else{lay(gs,RT);bayR(px,hy)}")

# open the far row of spruces so the bay shows through
sub("for(let i=0;i<74;i++)trees.push({x:-165+i*4.5+rnd(i+700)*3,","for(let i=0;i<74;i++)if((q=>Math.abs(q)>66||q>-7&&q<8||Math.abs(q)>54&&i%2)(-163+i*4.5))trees.push({x:-165+i*4.5+rnd(i+700)*3,")
sub("  // ring around the live target","  if(!hole)boatsR(px,hy);\n  // ring around the live target")
# putting drama and the flagstick
sub("function drawGrid(now){if(!grid||st=='down'||st=='fly'&&!shot.putt)return;","function drawGrid(now){const GF=st=='fly'?1-ft/.75:1;if(!grid||st=='down'||st=='fly'&&!shot.putt||GF<=0)return;")
sub("X.globalAlpha=al*(Math.floor(k/10)%10)/4*","X.globalAlpha=GF*al*(Math.floor(k/10)%10)/4*")
sub("zp=s.zip,ev=[];","zp=s.zip,ev=[],pole=0,lip=0;")
sub("    if(!air||y-gy<.05)for(const pin of pins){","""    // the flagstick: a ball that meets it dead centre loses nearly all its pace and can drop, off centre it glances away. No luck in it
    if(!s.putt&&!pole&&y-gy<2.3)for(const pin of pins){const dx=x-ox,dz=z-oz,l2=dx*dx+dz*dz||1e-9,u=clamp(((pin[0]-ox)*dx+(pin[1]-oz)*dz)/l2,0,1),qx=ox+dx*u,qz=oz+dz*u,d=Math.hypot(qx-pin[0],qz-pin[1]),V=Math.hypot(v[0],v[2]);if(d>.042||V<.5)continue;
      const side=((pin[0]-ox)*dz-(pin[1]-oz)*dx)>0?1:-1,m=d/.042,ux=v[0]/V,uz=v[2]/V,bk=-(1-m*m)*.16,sd=m*Math.sqrt(1-m*m*.6)*.55*side;pole=1;ev.push([pts.length,'pin',V,0]);x=qx-ux*.05;z=qz-uz*.05;v=[(ux*bk-uz*sd)*V,v[1]*.35,(uz*bk+ux*sd)*V];w*=.3;if(m>=.45)pole=2;if(m<.45&&V<9&&y-gy<.12){holed=true;pts.push([pin[0],gh(pin[0],pin[1]),pin[1]]);x=pin[0];z=pin[1];break fly}break}
    if(!air||y-gy<.05)for(const pin of pins){""")
sub("        if(d>.04){const a=((pin[0]-x)*v[2]","        if(V<4&&(!lip||pts.length-lip>40)){lip=pts.length;ev.push([lip,'lip',V,0])}if(d>.04){const a=((pin[0]-x)*v[2]")
sub("blip(900,320,.09,.5);setTimeout(()=>blip(520,240,.1,.4),90);","tick(DROP);")
sub("  const e=1-Math.exp(-dt*spd*(shot?shot.ap?","  if(shot&&shot.putt&&hole&&!calm)[gx,gz,gy]=creep(bp,gx,gz);\n  const e=1-Math.exp(-dt*spd*(shot?shot.ap?")
sub("ft+=dt*(1.35-(shot.az||0)*.32)*spd;","ft+=dt*(1.35-(shot.az||0)*.32-(shot.putt&&shot.cz||0)*.5)*spd;")
sub("const r=shot.putt?clamp(p[2]*.05,2.3,5.9)","const r=shot.putt?clamp(p[2]*.05,2.3,5.9+4.5*(shot.cz||0))")
# firmer greens for the Sunday setup
sub("k=='green'?(V>1.6&&!s.putt?(s.ch?1.9:3):.6)","k=='green'?(V>1.6&&!s.putt?(s.ch?1.9:3)*(firm()?.72:1):firm()?.5:.6)")
sub("k=='green'?.24:.27)","k=='green'?firm()?.31:.24:.27)")
sub("      if(d<.1){const lim=","      if(pole==2&&d>.13)pole=1;if(d<.1&&pole<2){const lim=")
# Hole of the Day
sub("let hole=null,CY=0,","let hole=null,day=null,CY=0,")
sub("const blow=()=>{","const blow=()=>{if(day)return dayWind();")
sub("function leaveHole(){","function leaveHole(){day=null;")
sub('<button data-g="nine">Nine holes</button>','<button data-g="nine">Nine holes</button><button data-g="day">Hole of the Day</button>')
sub("if(b.dataset.g=='nine'){$('go').hidden=true;enterCourse()}","if(b.dataset.g=='nine'){$('go').hidden=true;enterCourse()}if(b.dataset.g=='day'){$('go').hidden=true;enterDay()}")
sub("(!hole?'range':hole.co?'nine'","(!hole?'range':hole.co?day?'day':'nine'")
# clubs: matte black accents instead of orange
import base64,io,numpy as np
from PIL import Image as _I,ImageFilter as _F
def _matte(m):
    im=_I.open(io.BytesIO(base64.b64decode(m.group(2)))).convert('RGBA');a=np.asarray(im).astype(float);r,g,b=a[...,0],a[...,1],a[...,2];mx=a[...,:3].max(2);mn=a[...,:3].min(2)
    w=np.clip(((mx-mn)/(mx+1)-.22)/.22,0,1)*(r>=g)*(g>=b*.8)*np.clip((r-30)/30,0,1)   # how orange each dot is
    lum=.3*r+.59*g+.11*b;d=19+lum*.12;soft=w*(1-np.clip(((mx-mn)/(mx+1)-.55)/.12,0,1)*np.clip((r-95)/45,0,1));st_=w-soft;nb=np.asarray(_I.fromarray((st_*255).astype(np.uint8)).filter(_F.MaxFilter(9)).filter(_F.GaussianBlur(1)))/255.;w=np.maximum(st_,np.clip(((mx-mn)/(mx+1)-.10)/.12,0,1)*(r>=g)*(nb>.35));soft=soft*(1-w);a=a.copy()
    for i,c in enumerate((1.06,1.,.93)):a[...,i]=a[...,i]*(1-soft*.6)+lum*c*soft*.6*.92   # sunset glow on the paint stays, just calmer
    o=a.copy()
    for i,c in enumerate((1.,1.02,1.05)):o[...,i]=a[...,i]*(1-w)+d*c*w
    f=io.BytesIO();_I.fromarray(o.clip(0,255).astype(np.uint8)).save(f,'WEBP',quality=94,alpha_quality=100,method=6);return m.group(1)+base64.b64encode(f.getvalue()).decode()+m.group(3)
# the woods, remodelled after current drivers: satin carbon crown, titanium sole wrap, sliding rear weight, adjustable sleeve
_nh=open('/home/claude/clubs/heads.js').read()
for _k in ('dr','w5','hy'):
    _m=re.search(r"\b"+_k+r":\[[^\]]*'\]",_nh).group(0);_i=s.index("const HEAD={");_j=s.index("const HI={};",_i);_b=s[_i:_j];_o=re.search(r"\b"+_k+r":\[[^\]]*'\]",_b).group(0);s=s[:_i]+_b.replace(_o,_m)+s[_j:]
i=s.index("const HEAD={");j=s.index("const HI={};",i);blk,n_=re.subn(r"(,')([A-Za-z0-9+/=]{300,})(')",_matte,s[i:j]);assert n_>=8,n_;s=s[:i]+blk+s[j:]
sub("X.fillStyle='#e2500a';X.fillRect(-.6,-3.75,1.2,7.5);","X.fillStyle='#17191b';X.fillRect(-.6,-3.75,1.2,7.5);")
sub("if(hole&&hole.co)drawC();else if","if(hole&&hole.co){drawC();boatsC(now)}else if")
# ---- Light on modest phones: paint the scene once, reuse it until the camera moves
sub("mem.lite?1.25:2,devicePixelRatio","mem.lite?1:2,devicePixelRatio")
sub("if(raw<200&&raw>0&&!rest){slow=","if(mem.lite)pace(raw,rest);else if(raw<200&&raw>0&&!rest){slow=")
sub("if(mem.lite&&now-last<(rest?31:14)&&now>=last)","if(mem.lite&&now-last<(rest||half?30:14)&&now>=last)")
i=s.index("const off=") if "const off=" in s else -1
sub("off=((calm?0:now*.0022)-cam.x*.8)%cw","off=((calm||mem.lite?0:now*.0022)-cam.x*.8)%cw")
a="X.drawImage(!hole||hole.co?skyC:sky,px,-5,SW,hy+9);";assert s.count(a)==1
s=s.replace(a,"const hit=mem.lite&&stillOn();if(hit==2)X.drawImage(still.c,0,0,W,H);else{cap=hit==1;"+a)
sub("cam.z+=(gz-cam.z)*e;","cam.z+=(gz-cam.z)*e;if(mem.lite){if(Math.abs(gx-cam.x)<.03)cam.x=gx;if(Math.abs(gz-cam.z)<.04)cam.z=gz}")
sub("{lay(gs,RT);bayR(px,hy)}","{lay(mem.lite&&st=='fly'?4:gs,RT);bayR(px,hy)}")
sub("if(p[0]+w<0||p[0]-w>W)continue;const fade=","if(p[0]+w<0||p[0]-w>W||mem.lite&&t.f&&h<7)continue;const fade=")
# boats, flags, the mower and the moving beads stay live
sub("drawC();boatsC(now)}else if","drawC();if(!cap)boatsC(now)}else if")
sub("  if(!hole)boatsR(px,hy);\n","  if(!hole){if(cap)stripA(hy);else boatsR(px,hy)}\n")
sub("if(z===182){","if(z===182){if(cap)return;")
sub("const pin=i=>{tilted(i,now);const f=flags[i]","const pin=i=>{tilted(i,now);if(!cap)flagR(i,now)},flagR0=0;const pinOld=i=>{const f=flags[i]")
b="  // mat, ball and club\n";assert s.count(b)==1
s=s.replace(b,"  if(cap){keepStill(hy);cap=false}}\n  if(hit)liveR(now,px,hy);\n"+b)
sub("function holePin(now,pn=hole.pin){","function holePin(now,pn=hole.pin){if(cap)return;")
sub("run(L,[1.6,2.6,3.6,4.6],live?.2:.1,'#0d3322');run(L,[.85,1.2,1.7,2.2],live?.8:.34);","if(GP<2){run(L,[1.6,2.6,3.6,4.6],live?.2:.1,'#0d3322');run(L,[.85,1.2,1.7,2.2],live?.8:.34)}")
sub("if(live){run(B,[0,2,3,4.4],.2);","if(live&&!cap){run(B,[0,2,3,4.4],.2);")
sub("if(st=='fly'&&ft>.15)$('big').innerHTML=","if(st=='fly'&&ft>.15&&(!mem.lite||!(tickN=(tickN+1)%5)))$('big').innerHTML=")
# lift the flag drawing out of the frame so both paths share it
i=s.index("const pinOld=i=>{");j=s.index("blown(p[0],p[1]-h*.99,h*1.36,on,h>110?f.y:'',now,i+1,wind[0]/gust)};",i)+len("blown(p[0],p[1]-h*.99,h*1.36,on,h>110?f.y:'',now,i+1,wind[0]/gust)};")
FLAGR=s[i:j];s=s[:i]+s[j:];s=s.replace(",flagR0=0;",";")
s=s.replace("// steps quality down on slower phones","function flagR(i,now){"+FLAGR[len("const pinOld=i=>{"):-1].rstrip(';')+"\n// steps quality down on slower phones",1) if 0 else s
FLAGFN="function flagR(i,now){"+FLAGR[len("const pinOld=i=>{"):].rstrip(';')+"\n"
i=s.index("if(z===182){if(cap)return;")+len("if(z===182){if(cap)return;");j=s.index("return}",i);MOWFN="function mower(now){"+s[i:j]+"}\n";s=s[:i]+"mower(now);"+s[j:]
# a slightly smaller ball at your feet, still sitting on the same spot
sub("if(prac)X.globalAlpha=.38;","if(prac)X.globalAlpha=.38;X.translate(0,.9);X.scale(.87,.87);")
# zooming the hole map
sub("if(map){map.co?mapTapC(e,1):mapTap(e,1);","if(map){map.co?mapDown(e):mapTap(e,1);")
sub("if(map){if(map.drag===e.pointerId)map.co?mapTapC(e):mapTap(e);return}","if(map){if(map.co)mapMove(e);else if(map.drag===e.pointerId)mapTap(e);return}")
sub("const drop=e=>{if(map){map.drag=null;return}","const drop=e=>{if(map){if(map.co&&map.pts)mapUp(e);map.drag=null;return}")
sub('<div id="sc9" hidden></div>','<button id="mz" class="gone">Zoom to green</button>\n<div id="sc9" hidden></div>')
sub("#prac{position:fixed;left:calc(50% + 18px);","#mz{position:fixed;right:8px;top:62px}@media(max-height:560px){#mz{top:66px}}\n#prac{position:fixed;left:calc(50% + 18px);")
# night
sub('<button id="mz" class="gone">','<button id="moon" hidden></button>\n<button id="mz" class="gone">')
sub("pracTick(dt);if(key!=W+'x'+H+'x'+D)paint();","pracTick(dt);nightTick();if(key!=W+'x'+H+'x'+D)paint();const N=nite();")
sub("X.drawImage(!hole||hole.co?skyC:sky,px,-5,SW,hy+9);","if(N)skyN(px,hy,now);else X.drawImage(!hole||hole.co?skyC:sky,px,-5,SW,hy+9);")
sub("X.drawImage(clouds,x,0,cw,hy*.98)","X.drawImage(N?nt.clouds:clouds,x,0,cw,hy*.98)")
sub("  if(!calm&&!mem.lite){X.strokeStyle='#3d4d55'","  if(!calm&&!mem.lite&&!N){X.strokeStyle='#3d4d55'")
sub("X.fillStyle=hole?hole.co?'#dfc292':'#58843f':'#4d7439';","X.fillStyle=N?'#0c1830':hole?hole.co?'#dfc292':'#58843f':'#4d7439';")
sub("{lay(mem.lite&&st=='fly'?4:gs,RT);","{lay(mem.lite&&st=='fly'?4:gs,N?{...RT,m:groundN}:RT);")
sub("  g=X.createLinearGradient(0,hy,0,H);g.addColorStop(0,'#ffc27fb0')","  if(N)hazeN(hy);else{g=X.createLinearGradient(0,hy,0,H);g.addColorStop(0,'#ffc27fb0')")
sub("g.addColorStop(1,'#0f2e2a40');X.fillStyle=g;X.fillRect(0,hy,W,H);","g.addColorStop(1,'#0f2e2a40');X.fillStyle=g;X.fillRect(0,hy,W,H)}")
sub("const pz=hole?pinV()[1]:0,line=hole?","const pz=hole?pinV()[1]:0,line=lampsIn(hole?")
sub("[50*YD,()=>sg(50)]];let li=0;","[50*YD,()=>sg(50)]]);let li=0;")
sub("X.drawImage(house,p[0]-13*k","X.drawImage(N?houseN:house,p[0]-13*k")
sub("if(h>2)X.drawImage(fes,p[0]-w/2,p[1]-h,w,h)","if(h>2)N?treeN(t,0,p[0]-w/2,p[1]-h,w,h):X.drawImage(fes,p[0]-w/2,p[1]-h,w,h)")
sub("X.drawImage(spr[t.s][p[3]<90?0:p[3]<150?1:p[3]<210?2:p[3]<280?3:4],p[0]-w/2,p[1]-h*.99,w,h)}","const lv=p[3]<90?0:p[3]<150?1:p[3]<210?2:p[3]<280?3:4;N?treeN(t,0,p[0]-w/2,p[1]-h*.99,w,h,lv):X.drawImage(spr[t.s][lv],p[0]-w/2,p[1]-h*.99,w,h)}")
sub("X.drawImage(mat,-teeW,teeY,2*teeW,matH-teeY)","X.drawImage(N?nt.mat:mat,-teeW,teeY,2*teeW,matH-teeY)")
sub("X.drawImage(KIT,kx","X.drawImage(N?bagN(KIT):KIT,kx");sub("X.drawImage(KITL,kx","X.drawImage(N?bagN(KITL):KITL,kx")
sub("  if(i==target){X.strokeStyle='#ff5a36';X.lineWidth=2.2;","  if(nite())greenN(E,f);\n  if(i==target){X.strokeStyle='#ff5a36';X.lineWidth=2.2;")
# The Lab's ground, lit by its lamps with the real slopes
sub("uniform sampler2D S,N,F;uniform float map;uniform vec4 fr;out vec4 o;\nfloat e(","uniform sampler2D S,N,F;uniform float map,nt;uniform vec2 lp[6];uniform vec4 fr;out vec4 o;\nfloat e(")
a="l=mix(l,max(l,.66),sd);c*=mix(mix(vec3(.80,.90,1.06),vec3(1.02,.94,.88),sd),vec3(1.06,1.02,.92),smoothstep(.6,1.3,l))*mix(1.,l,.92);\nfloat hh="
assert s.count(a)==1
s=s.replace(a,a.replace("c*=mix(mix(","if(nt>.5){vec3 li=vec3(.15,.20,.32)*mix(1.,l,.6);for(int i=0;i<6;i++){vec3 d=vec3(lp[i].x-w.x,6.4-ht,lp[i].y-w.y);float r=dot(d,d);li+=vec3(1.,.83,.56)*(.30+.95*max(dot(nr,d*inversesqrt(r)),0.))*(190./(r+190.)+18./(r+30.))*.72;}c*=1.62*li/(1.+li*.55);}else c*=mix(mix("))
sub("for(const n of['fr','cam','m','v','S','N','F','map'])U[n]=g.getUniformLocation(pr,n);","for(const n of['fr','cam','m','v','S','N','F','map','nt','lp'])U[n]=g.getUniformLocation(pr,n);g.uniform2fv(U.lp,LAMPS.flat());")
sub("cam.z.toFixed(3),CH,fr.x,fr.z,fr.s,hole.y0].join();\n  const mv","cam.z.toFixed(3),CH,fr.x,fr.z,fr.s,hole.y0,nite()].join();\n  const mv")
sub("g.uniform1f(U.map,M?1:0);g.uniform4f(U.fr,fr.x,fr.z,fr.c,fr.s);g.uniform4f(U.cam,cam.x,cam.z,CH,","g.uniform1f(U.map,M?1:0);g.uniform1f(U.nt,nite()?1:0);g.uniform4f(U.fr,fr.x,fr.z,fr.c,fr.s);g.uniform4f(U.cam,cam.x,cam.z,CH,")
a="  let g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0f2e2acc');g.addColorStop(.2,"
assert s.count(a)==1
s=s.replace(a,"  if(nite()){X.globalCompositeOperation='source-over';for(const t of ptrees){if(t.house||t.f)continue;const p=q(t.x,t.z),r=t.h*(t.s<3?.3:.2)*M.s;if(p[0]<-40||p[0]>W+40||p[1]<-40||p[1]>H+40)continue;el(p[0],p[1],r*1.02,r*1.02,`rgba(6,16,24,${(.86-.5*litP(t.x,t.z)).toFixed(2)})`)}mapN(q,M.s)}\n"+a)
sub("#prac{position:fixed;left:calc(50% + 18px);","#moon{position:fixed;left:64px;top:10px;width:44px;height:44px;padding:0;display:grid;place-items:center;border-radius:50%;background:#0c142b1f;box-shadow:inset 0 0 0 1px #fff4e059;transition:opacity .15s}#moon[hidden]{display:none}#moon svg{width:24px;height:24px;fill:none;stroke:#fff4e0;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;opacity:.92;filter:drop-shadow(0 0 2px #0a1a14aa)}#moon.off{opacity:0;pointer-events:none}\n#prac{position:fixed;left:calc(50% + 18px);")
# no spray on the range, and a plain shot line
sub("if(!shot.putt)burst(0,.2,0,","if(!shot.putt&&hole)burst(0,.2,0,")
sub("burst(p[0],.1,p[2],16,4.5,['#b9d77c','#6b9a48','#8a7347'],2.6)","if(hole)burst(p[0],.1,p[2],16,4.5,['#b9d77c','#6b9a48','#8a7347'],2.6)")
sub("if(!shot.putt)run(0,col[0],10);run(0,col[1],shot.putt?2.5:3.5);run(0,'#fff3d8aa',1.2);if(st=='fly')run(Math.max(0,n-50),'#fff8ea',2.4);","run(0,'#15203f38',3.6);run(0,'#fff8eae0',1.8);")
sub("    const col=shot.flush?['#ffc84a40','#ffc84a']:['#ff5a3640','#ff5a36'];\n","")
sub("if(st=='fly'&&!shot.putt)el(p[0],p[1]-r*.6,r*2.1,r*2.1,'#fff3c840');","")
# nothing flashes or sprays at impact
sub("FEEL.i=.2;FEEL.a=(calm?.4:1)*(s.flush?.42:q*.35);FEEL.c=s.flush?'#ffd98a':'#fff8ea'","FEEL.i=0")
sub("    if(st=='fly'&&shot&&sweet(shot))pulse(shot.putt?.7:1);\n","")
sub("if(!shot.putt&&hole)burst(0,.2,0,shot.ch?5:shot.flush?22:12,shot.flush?7:5,shot.flush?['#ffe9a8','#fff8ea','#ffb84a']:['#8fc47a','#5d9a5f','#d8d2bc']);","")
# a great strike is no longer celebrated: no word, no pause, no shake, no run counter
sub("FEEL.f=calm?0:s.flush?.11:q*.12;","FEEL.f=0;")
sub("shot.flush&&!shot.putt?'Flushed':''","''");sub("$('big').textContent=shot.flush?'Flushed':'';","$('big').textContent='';")
sub("(shot.flush&&ft<1.1)?'Flushed':shot.putt?","shot.putt?")
sub("shake=calm||shot.putt?0:(shot.flush?5:2.5)*(shot.ch?.25:1)}","shake=0}")
sub("  if(streak>1)l+='. '+streak+' flushed in a row';\n","")
import re
assert len(re.findall(r'\n<small>Light graphics look simpler.*?</small></div>',s))==1
s=re.sub(r'\n<small>Light graphics look simpler.*?</small></div>','</div>',s)
# a fairer swing reading, a truer strike sound, a finer timing edge
sub("p:[{x:0,y:0,t:e.timeStamp}],max:0}","p:[{x:0,y:0,t:e.timeStamp}],max:0,pw:0}")
sub("s.max=Math.max(s.max,y);club={x,y};","s.max=Math.max(s.max,y);club={x,y};livePull(s,F);")
a=s.index("  let top=0;s.p.forEach((p,i)=>{if(p.y>=s.max-F*.03)top=i});");b=s.index("  let j=s.p.length-2;",a)
s=s[:a]+"""  const q=readSwing(s.p,tx,F);let top=q.top;
  if(q.y<F*.06||q.pk<F*.00025){s.p=[s.p.at(-1)];s.max=s.pw=0;return} // eased all the way back to the ball: start again
  s.p.forEach((p,i)=>{if(i>top&&p.y>=q.y-F*.03)top=i});
"""+s[b:]
sub("strike(clamp(s.max/F,0,1.1),ang,Math.max(20,tx-s.p[top].t),cx/F)}","strike(clamp(q.y/F,0,1.1),ang,q.ms,cx/F)}")
sub("swing?cells(swing.max/F)/5","swing?cells(swing.pw/F)/5")
sub("meter(F,swing?swing.max/F:","meter(F,swing?pullNow(now)/F:")
sub("function add(x,y,t){const s=swing,a=s.p.at(-1),F=full();","function add(x,y,t){const s=swing,F=full();wake(s.p,t,F);const a=s.p.at(-1);")
sub("Math.round(swing.max/F*40)+','+look","Math.round(swing.pw/F*40)+','+look")
sub("impact(clamp(swing.max/F,0,1.1),q,IDEAL","impact(clamp(swing.pw/F,0,1.1),q,IDEAL")
sub("soft(ms-IDEAL,35)","soft(ms-IDEAL,27)");sub("clamp(late*.07*k,-14,14)","clamp(late*.062*k,-14,14)")
sub("3/(.07*k),w=s.putt?60:35","3/(.062*k),w=s.putt?60:27")
sub("const off=clamp(Math.abs(s.heel)/.2,0,1)*(s.shank?1:.8),o=strikeSound","const off=offPure(s),o=strikeSound")
sub(",.08,1),s.flush?0:off,",",.08,1),off,")
# the strike is heard first, then the flight is worked out
sub("  if(hole){holeShot(len,ang,ms,off);","  if(hole){if(cl=='putter')blip(420,180,.07,.35*clamp(puttS(len,ang,ms,off).speed/4,.3,1));else hit({...impact(len,ang,ms,off,mem.diff,mem.hand,CL[cc()]),len,ms});holeShot(len,ang,ms,off);")
sub("if(shot.putt)blip(420,180,.07,.35*clamp(shot.speed/4,.3,1));else hit(shot);$('big')","$('big')")
sub("  const s=impact(len,ang,ms,off,mem.diff,mem.hand,CL[cc()]);\n","  const s=impact(len,ang,ms,off,mem.diff,mem.hand,CL[cc()]);hit({...s,ms});\n")
sub("swing=null;st='fly';ft=0;hit(s);","swing=null;st='fly';ft=0;")
# clubs in one row, side to side, longest to shortest
sub("Object.keys(NAME).filter(k=>k!='putter'||hole).map(k=>`<button data-c","['dr','w5','hy','i3','i5','iron','i9','w50','w54','wedge','putter'].filter(k=>k!='putter'||hole).map(k=>`<button data-c")
sub("$('clubs').hidden=!o;$('bag').setAttribute('aria-expanded',o)};","$('clubs').hidden=!o;$('bag').setAttribute('aria-expanded',o);if(o)midClub()};\nconst midClub=()=>{const c=$('clubs'),b=c.querySelector('[aria-pressed=true]');if(b)c.scrollTop=b.offsetTop-(c.clientHeight-b.offsetHeight)/2;edgeClub()},edgeClub=()=>{const c=$('clubs');c.style.setProperty('--l',c.scrollTop>4?'22px':'0px');c.style.setProperty('--r_',c.scrollTop<c.scrollHeight-c.clientHeight-4?'22px':'0px')};\n$('clubs').addEventListener('scroll',edgeClub,{passive:true});")
# flick the club tab; swing needed on Easy
sub("$('bag').innerHTML=NAME[cl]+(cl=='putter'?'':`<span>${FULL[cc()]} yd</span>`);","$('bag').innerHTML='<b>'+NAME[cl]+'</b>'+(cl=='putter'?'<i id=\"need\" hidden></i>':`<span>${FULL[cc()]} yd<i id=\"need\"></i></span>`);tabK='-';")
sub("['dr','w5','hy','i3','i5','iron','i9','w50','w54','wedge','putter'].filter(k=>k!='putter'||hole).map(k=>","bagOf().map(k=>")
sub("<span>${k=='putter'?'green':FULL[k]}</span></button>`).join('')","<span>${k=='putter'?'green':FULL[k]}</span>${$('clubs').hidden||!easy()||k=='putter'?'':(t=>`<em${t=='Short'?' class=\"sh\"':''}>${t}</em>`)(swingTxt(k))}</button>`).join('')")
sub("const o=$('clubs').hidden;bagUI();$('set').hidden=true;$('clubs').hidden=!o;","const o=$('clubs').hidden;$('set').hidden=true;$('clubs').hidden=!o;bagUI();")
sub("cl=b.dataset.c;trail=null;if(hole)setClub();else{rcl=cl;bagUI();$('big').textContent=NAME[cl].replace(' wedge','');$('side').textContent='Carries '+FULL[cc()]+' yd with a full swing'}shut()};","setCl(b.dataset.c);shut()};")
sub("pracTick(dt);nightTick();","pracTick(dt);nightTick();tabTick();")
# Hole of the Day and the par 3 are gone from the game
sub('<button data-g="day">Hole of the Day</button><button data-g="par3">Par 3</button>','')
sub("if(b.dataset.g=='par3')enterHole();","")
sub("if(b.dataset.g=='day'){$('go').hidden=true;enterDay()}","")
sub("a driving range, a playable par 3 over water and The Lab","a driving range and The Lab")
sub("a 10-ball scoring test, a par 3 and a practice lab","a 10-ball scoring test, nine seaside holes and a practice lab")
# three ways to play
sub('<button data-g="range">Driving range</button><button data-g="nine">Nine holes</button><button data-g="short">The Lab</button>','<button data-g="range">10-ball challenge</button><button data-g="nine">9 holes</button><button data-g="short">The Lab</button>')
sub("if(hole||b.dataset.g=='range')leaveHole();","const on=test&&!test.done&&!hole;if(hole||b.dataset.g=='range'&&!on)leaveHole();if(b.dataset.g=='range'&&!on)$('mode').click();")
sub("k.dataset.g==(!hole?'range':","k.dataset.g==(!hole?test&&!test.done?'range':'':")
# the range is back in the menu, beside the challenge
sub('<button data-g="range">10-ball challenge</button>','<button data-g="range">Driving range</button><button data-g="ten">10-ball challenge</button>')
sub("const on=test&&!test.done&&!hole;if(hole||b.dataset.g=='range'&&!on)leaveHole();if(b.dataset.g=='range'&&!on)$('mode').click();","const G=b.dataset.g,on=test&&!test.done&&!hole;if(G=='range'&&on)$('mode').click();else if(hole||G=='range'||G=='ten'&&!on)leaveHole();if(G=='ten'&&!on){if(test)test=null;$('mode').click()}")
sub("(!hole?test&&!test.done?'range':'':","(!hole?test&&!test.done?'ten':'range':")
exec(open('lab_edit.py').read())
# the logo: leaning letters with a shot cutting through them
sub('<h1>Flush</h1>','<h1 aria-label="Flush">'+open('/home/claude/logo/h.svg').read()+'</h1>')
sub('<button id="moon" hidden></button>','<div id="intro" aria-hidden="true">'+open('/home/claude/logo/o.svg').read()+'</div>\n<button id="moon" hidden></button>')
# the loading screen is the logo itself
import re as _r
m_=_r.search(r'<html([^>]*)>',s);h_=m_.group(0);print(h_)
h2=h_.replace('class="','class="load intro ') if 'class="' in h_ else h_[:-1]+' class="load intro">'
s=s.replace(h_,h2,1)
m_=_r.search(r'<body[^>]*>',s);assert m_ or 1
b_='<script>try{if(JSON.parse(localStorage.getItem("flush")).night)document.documentElement.classList.add("nt")}catch(e){}</script>'
sub('<div id="intro" aria-hidden="true">',b_+'<div id="intro" aria-hidden="true">')
# The Lab's ground is worked out the first time it is opened, not at startup
i=s.index("field=new Float32Array(FW*FS*FH*FS*4),");j=s.index("];{const W1=FW*FS,H1=FH*FS;for(let j=0;j<H1;j++)",i);e=s.index("\nconst G3={ok:false",j)
blk=s[j+2:e];assert blk.startswith('{') and blk.rstrip().endswith('}'),blk[-40:]
head=s[i:j+1]
head=head.replace("field=new Float32Array(FW*FS*FH*FS*4),field2=new Float32Array(FW*FS*FH*FS*2),","")
s=s[:i]+head+";let field=null,field2=null;const labGround=()=>{if(field)return;field=new Float32Array(FW*FS*FH*FS*4);field2=new Float32Array(FW*FS*FH*FS*2);"+blk+"};"+s[e:]
sub("function init3(){if(G3.c)return;","function init3(){if(G3.c)return;labGround();")
sub("function flat(){if(flatC)return flatC;","function flat(){if(flatC)return flatC;labGround();")
# a lighthouse on the far shore
sub("X.fillStyle=N?'#0c1830':hole?hole.co?","if(!hole)lightR(px,hy);X.fillStyle=N?'#0c1830':hole?hole.co?")
sub("if(!hole){if(cap)stripA(hy);else boatsR(px,hy)}","if(!hole){if(cap)stripA(hy);else{beamR(px,hy,now);boatsR(px,hy)}}")
# recorded strikes and the bag rattle
sub("if(ac.state!='running')ac.resume().then(late).catch(()=>{})}catch(e){}};","if(ac.state!='running')ac.resume().then(late).catch(()=>{});loadClips()}catch(e){}};")
sub("play=b=>{const n=ac.createBufferSource()","play=b=>{if(typeof b=='function')return b();const n=ac.createBufferSource()")
sub("function hit(s){if(!ac||!mem.snd)return;try{const off=offPure(s),o=strikeSound(","function hit(s){if(!ac||!mem.snd)return;try{const off=offPure(s);if(clipFor(cl,ty,hole?hole.lie:'')){const q=strikePlan(cl,off,clamp(s.len||.9,.08,1),hole?hole.lie:''),go=()=>playClip(CBUF[q.k][q.t],q.rate,q.g,q.f);if(ac.state=='running')go();else{owed={b:go,t:performance.now()};ac.resume().then(late).catch(()=>{})}return}const o=strikeSound(")
sub("hit({...s,ms});","hit({...s,ms,len:ty=='_c'||ty=='_f'?0:len});")
# small arrows on the club tab
sub("`<span>${FULL[cc()]} yd<i id=\"need\"></i></span>`);tabK='-';","`<span>${FULL[cc()]} yd<i id=\"need\"></i></span>`)+(L=>`<svg class=\"ar\" viewBox=\"0 0 14 30\" aria-hidden=\"true\"><path d=\"M2 10l5-5 5 5\"${L[0]==cl?' opacity=\".25\"':''}/><path d=\"M2 20l5 5 5-5\"${L.at(-1)==cl?' opacity=\".25\"':''}/></svg>`)(bagOf());tabK='-';")
# the game is just called Flush
import re as _r2
s=_r2.sub(r'<title>[^<]*</title>','<title>Flush</title>',s,1)
sub('content="A browser golf driving range game where','content="Flush, a browser golf game where')
# Full draws at the screen's own sharpness, up to 3x; the club pictures are shrunk with proper smoothing
sub("function size(){D=Math.min(mem.lite?1:2,devicePixelRatio||1);","function size(){D=Math.min(mem.lite?1:3,devicePixelRatio||1);")
sub("  if(im.complete&&im.naturalWidth)X.drawImage(im,H_[0],H_[1],H_[2],H_[3]);","  if(im.complete&&im.naturalWidth){const q=X.imageSmoothingQuality;X.imageSmoothingQuality='high';X.drawImage(headAt(k,im,z),H_[0],H_[1],H_[2],H_[3]);X.imageSmoothingQuality=q}")
sub("const TALLW={w50:1,w54:1,wedge:1};","""const TALLW={w50:1,w54:1,wedge:1};
// each club picture is stepped down in halves to the size it is shown at, so the edges stay clean instead of grainy
const HBC={};function headAt(k,im,z){const need=HEAD[k][2]*z*D*1.15,key=k+'|'+Math.ceil(Math.log2(Math.max(1,im.naturalWidth/need)));if(HBC[key])return HBC[key];let c=im,w=im.naturalWidth,h=im.naturalHeight;while(w/2>=need){const d=document.createElement('canvas');d.width=Math.max(1,Math.round(w/2));d.height=Math.max(1,Math.round(h/2));const g=d.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(c,0,0,d.width,d.height);c=d;w=d.width;h=d.height}return HBC[key]=c}""")
# the first-visit preview: the page marks a first visit before the game saves anything
sub('<html lang="en" class="load intro ui2"><head><meta charset="utf-8">','<html lang="en" class="load intro ui2"><head><meta charset="utf-8">\n<script>try{if(!localStorage.getItem(\'flush\')&&!localStorage.getItem(\'flushPv\'))document.documentElement.classList.add(\'pv\')}catch(e){}</script>')
sub('<p>Sound</p><div id="snd"><button data-v="1">On</button><button data-v="0">Off</button></div></div>','<p>Sound</p><div id="snd"><button data-v="1">On</button><button data-v="0">Off</button></div>\n<p>Preview</p><div id="pvo"><button>Watch the preview</button></div></div>')
# the preview's robot always swings on the ideal beat, whatever the phone's timers do
sub("function strike(len,ang,ms,off){\n","function strike(len,ang,ms,off){if(window.PVon){const f=window.PVf||{};window.PVf=null;ms=f.ms!=null?f.ms:cl=='putter'?360:IDEAL+4;if(f.len!=null)len=f.len;if(f.ang!=null)ang=f.ang;if(f.off!=null)off=f.off}\n")
# the new code goes in just before the club picker
eng=rd('engine.js').replace("let K=null,CY=0; // the hole being played, and how far the camera has ridden up or down with the land","let K=null; // the hole being played")
sub("// ---------- club picker\n",rd('course.js')+eng+rd('gl.js')+rd('play.js')+rd('mapzoom.js')+rd('feel.js')+rd('still.js')+FLAGFN+MOWFN+rd('cupday.js')+rd('prac.js')+rd('swing.js')+rd('clips.js').replace('/*CLIPS*/',open('/home/claude/snd/clips.json').read())+rd('clubs.js')+rd('logo.js')+rd('demo.js')+rd('week.js')+rd('prep.js')+rd('night.js')+rd('light.js')+"// ---------- club picker\n")
for a,b in (("10-ball test","10-ball challenge"),("'New test'","'New challenge'"),("\"New test\"","\"New challenge\""),("'Stop test'","'Stop challenge'"),("Test over.","Challenge over."),("' of 8 tests'","' of 8 challenges'"),("+' tests')","+' challenges')")):
    print(a,s.count(a));assert s.count(a);s=s.replace(a,b)
s=s.replace("@media(max-width:350px){","@media(max-width:400px){header{gap:4px}header button{padding:0 7px;font-size:14.5px}}\n@media(max-width:350px){header button{padding:0 5px;font-size:13px}}@media(max-width:350px){",1)
i=s.index("const by=H*.185,b0=");j=s.index("X.restore();",i)+len("X.restore();");print("cut:",s[i:j]);s=s[:i]+s[j:]
i=s.index("// yellow wire basket");j=s.index("// steps quality down on slower phones");s=s[:i]+s[j:];assert "bucket(" not in s and "const PILE" not in s
i=s.rindex('requestAnimationFrame(draw);\n}');s=s[:i]+open(UI+'ui.js').read()+'\n'+s[i:]
# the weekly challenge and the leaderboards
sub("const save=()=>{try{localStorage.setItem('flush',JSON.stringify(mem))}catch(e){}};","const save=()=>{try{localStorage.setItem('flush',JSON.stringify(mem))}catch(e){}};let wkOn=false;")
sub('<button data-g="nine">9 holes</button><button data-g="short">The Lab</button>','<button data-g="nine">9 holes</button><button data-g="week">Weekly challenge</button><button data-g="short">The Lab</button><button data-g="lb">Leaderboards</button>')
sub("$('go').onclick=e=>{const b=e.target.closest('button');if(!b)return;shut();","$('go').onclick=e=>{const b=e.target.closest('button');if(!b)return;shut();if(b.dataset.g=='lb')return openLB('w');if(b.dataset.g=='week'){if(hole)leaveHole();return enterWeekly()}")
sub("const rd=()=>day?day.co:mem.co","const rd=()=>wkOn&&mem.wk?mem.wk.co:day?day.co:mem.co")
sub("const blow=()=>{if(day)return dayWind();const k=mem.wind,","const blow=()=>{if(day)return dayWind();const k=wkOn?WEEK().wind:mem.wind,")
sub("function leaveHole(){day=null;","function leaveHole(){day=null;wkOn=false;")
sub("function enterCourse(){day=null;","function enterCourse(){day=null;wkOn=false;")
sub("if(c.i>8){mem.cn=(mem.cn||0)+1;","if(c.i>8&&wkOn)wkDone(T,c);else if(c.i>8){mem.cn=(mem.cn||0)+1;")
sub("function openCard(){if(day)return dayCard();const c=mem.co,","function openCard(){if(day)return dayCard();const c=rd(),")
sub("<td>${YDS.reduce((a,b)=>a+b)}</td></tr><tr><td>Par</td>","<td>${YDS.reduce((a,b)=>a+b)}</td></tr><tr><td>Par</td>")
sub("$('sc9').hidden=false}\n// the hole from above","$('sc9').hidden=false;if(wkOn)wkCard(c,done,T)}\n// the hole from above")
sub("$('sc9').onclick=e=>{const a=e.target.dataset.a;if(!a)return;if(day)return dayClick(a);const c=mem.co,","$('sc9').onclick=e=>{const a=(e.target.closest('[data-a]')||{dataset:{}}).dataset.a;if(!a)return;if(lbClick(e,a))return;if(day)return dayClick(a);const c=rd(),")
sub("if(over){newRound();goHole(0)}","if(over){wkOn?wkNew():newRound();goHole(0)}")
sub("(hole.i?'':COURSE+'. ')","(hole.i?'':(wkOn?'Weekly challenge':COURSE)+'. ')")
sub("test.n++;test.sum+=p;","test.n++;test.sum+=p;(test.pts=test.pts||[]).push(p);")
sub("addRound(test.sum);","addRound(test.sum);lastTen={s:test.sum,pts:(test.pts||[]).slice(),m:mem.call?1:0,signed:0};")
sub("""'<div class="rt1">Flush rating <b>'+rating()+'</b></div>'""","""'<div class="rt1">Flush rating <b>'+rating()+'</b></div><button id="sgn" type="button">Sign for the leaderboard</button>'""")
# the tap that brings you back from a shot also starts a press: when it lifts, keep the old shot card away
sub("if(st=='down'){const p=$('panel').getBoundingClientRect()","const wd=st=='down';if(st=='down'){const p=$('panel').getBoundingClientRect()")
sub("swing={id:e.pointerId,x:e.clientX,y:e.clientY,p:[{x:0,y:0,t:e.timeStamp}],max:0,pw:0};","swing={id:e.pointerId,x:e.clientX,y:e.clientY,p:[{x:0,y:0,t:e.timeStamp}],max:0,pw:0,wd};")
sub("if(swing&&e.pointerId==swing.id){swing=null;club={x:0,y:0};if(!hole)$('panel').classList.remove('off')}","if(swing&&e.pointerId==swing.id){const w=swing.wd;swing=null;club={x:0,y:0};if(!hole&&!w)$('panel').classList.remove('off')}")
# Cabot-style tees on the course: rounded raised pad, first-cut collar, fescue wisps, sanded divots, wooden blocks and a post sign
TS="vec2 tq=abs(w-vec2(0.,.4))-vec2(4.2,5.6);float te=length(max(tq,0.))+min(max(tq.x,tq.y),0.)-1.6+.16*sin(w.x*.9+w.y*.6)+.12*sin(w.y*1.3-w.x*.4);"
sub("float te=max(abs(w.x)-5.,abs(w.y)-6.);vec3 tc=mix(vec3(.470,.690,.315),vec3(.520,.740,.350),stripe(w.x*1.57))+n1*.04;tc*=1.+ab*.22;c*=1.-.22*smoothstep(.9,.0,te)*step(.0,te);c=mix(tc,c,e(te+ed));",
 TS+"vec3 tc=mix(vec3(.418,.628,.282),vec3(.452,.664,.304),stripe(w.x*1.45))+n1*.035+n3*vec3(.02,.02,.0);tc*=1.+ab*.16;"
 "float tf=smoothstep(.8,1.6,te)*smoothstep(4.4,1.9,te)*smoothstep(-.12,.22,C.b+n2*.7+n3*.35)*smoothstep(-.2,.6,s.a)*smoothstep(-.2,.6,fc);c=mix(c,fe*(1.+n1*.25),tf*.62);"
 "c=mix(fi*.97,c,e(te-.7+ed*.5));"
 "vec2 dq=floor(w*vec2(3.1,4.4)),df=fract(w*vec2(3.1,4.4))-.5;float dh=texture(N,fract(dq*vec2(.01373,.01911)+.13)).r,dv=step(.80,dh)*smoothstep(.34,.20,max(abs(df.x),abs(df.y)*1.35))*smoothstep(-.6,-1.4,te)*mix(.3,1.,smoothstep(-2.5,1.5,w.y));tc=mix(tc,vec3(.700,.635,.450)+n1*.05,dv*.85);"
 "c=mix(tc,c,e(te+ed*.6));")
sub("float te=max(abs(w.x)-5.,abs(w.y)-6.);c=mix(vec3(.495,.715,.332)*(1.+C.g*.12),c,e(te));",
 "vec2 tq=abs(w-vec2(0.,.4))-vec2(4.2,5.6);float te=length(max(tq,0.))+min(max(tq.x,tq.y),0.)-1.6+.16*sin(w.x*.9+w.y*.6)+.12*sin(w.y*1.3-w.x*.4);c=mix(vec3(.405,.620,.270),c,e(te-.7));c=mix(vec3(.436,.650,.293)*(1.+C.g*.12),c,e(te));")
sub("if(st!='fly'||ft<.5)for(const x of[-3.4,3.4]){const v=toV(x,1.2),p=P(v[0],gv(...v),v[1]);if(p&&p[3]>CB*.5&&p[3]<130){const r=Math.max(1.6,p[2]*.13);el(p[0]-r*.7,p[1]+r*.2,r*1.4,r*.5,'#12302a66');el(p[0],p[1]-r*.7,r,r,'#b02a14');el(p[0]+r*.25,p[1]-r*.95,r*.55,r*.5,'#ff7a52')}}",
 "if(st!='fly'||ft<.5)teeKit();")
sub("function drawCourse(now){","""// the tee furniture: two plain wooden blocks, and a weathered post sign with the hole and par on it
function teeKit(){const pt=(x,z)=>{const v=toV(x,z);return P(v[0],gv(...v),v[1])};
  for(const x of[-3.1,3.1]){const p=pt(x,2.1);if(!p||p[3]<CB*.5||p[3]>130)continue;const m=Math.max(6,p[2]),w=m*.44,h=m*.22;el(p[0]+w*.08,p[1]+h*.12,w*.62,h*.42,'#0d221c55');X.fillStyle='#1f2224';X.fillRect(p[0]-w/2,p[1]-h,w,h);X.fillStyle='#3d4245';X.fillRect(p[0]-w/2,p[1]-h-h*.32,w,h*.32);X.fillStyle='#fff4e055';X.fillRect(p[0]-w/2,p[1]-h-h*.32,w,Math.max(.8,h*.07))}
  if(hole.strokes||hole.x||hole.z)return;const p=pt(-6.4,-.6);if(!p||p[3]<CB*.3||p[3]>140)return;const m=Math.max(14,p[2]*2.1),ph=m*.85,sw=m*.9,sh=m*.56,x=p[0],y=p[1];
  el(x+m*.05,y+m*.03,m*.36,m*.08,'#0d221c55');X.fillStyle='#5a4634';X.fillRect(x-m*.045,y-ph,m*.09,ph);X.fillStyle='#3e3024';X.fillRect(x+m*.01,y-ph,m*.035,ph);
  const top=y-ph-sh*.35;X.fillStyle='#7d6448';X.fillRect(x-sw/2,top,sw,sh);X.fillStyle='#8f7656';X.fillRect(x-sw/2,top,sw,sh*.18);X.strokeStyle='#4a3828';X.lineWidth=Math.max(.6,m*.012);X.strokeRect(x-sw/2,top,sw,sh);
  X.fillStyle='#f3e6cc';X.textAlign='center';X.textBaseline='alphabetic';X.font=`700 ${Math.round(sh*.7)}px Flush,"Barlow Condensed",sans-serif`;X.fillText(String(hole.i+1),x-sw*.24,top+sh*.78);
  X.font=`600 ${Math.max(6,Math.round(sh*.25))}px Flush,"Barlow Condensed",sans-serif`;X.fillText('PAR '+hole.par,x+sw*.2,top+sh*.42);X.fillText(YDS[hole.i]+' YD',x+sw*.2,top+sh*.76)}
function drawCourse(now){""")
# the walking path: its distance goes in the blue channel of the ground mask, and the long grass gives way along it
sub("M[o+1]=255*clamp((c-2)/9,0,1);M[o+3]=255}","{const pq=k.pd?k.pd(x,z):99;M[o+2]=255*clamp(1-pq/4,0,1);M[o+1]=255*clamp((c-2)/9,0,1)*clamp((pq-2.2)/2.4,0,1)}M[o+3]=255}")
sub("c=mix(c,fe,k4.g*smoothstep(-.10,.20,G.b*1.3+n2*.55+n3*.35+C.b*.16-.03)*.78);",
 "c=mix(c,fe,k4.g*smoothstep(-.10,.20,G.b*1.3+n2*.55+n3*.35+C.b*.16-.03)*.78);"
 "float pd=(1.-k4.b)*4.,pw=pd-1.22+n1*.035;c*=1.-.16*smoothstep(.45,.0,pw)*e(pw);vec3 pc=vec3(.355,.352,.350)+n2*vec3(.05)+n3*.035+B.g*.03+E.g*.025;pc*=1.+.06*smoothstep(.35,.0,abs(abs(pd-.0)-.55));pc=mix(pc,vec3(.54,.53,.50),smoothstep(-.22,-.05,pw)*.5);c=mix(pc,c,e(pw)*(1.-ou)+ou);")
sub("c=mix(c,fe,k4.g*smoothstep(-.05,.22,A.b+A.r*.4+C.b*.16)*.72);",
 "c=mix(c,fe,k4.g*smoothstep(-.05,.22,A.b+A.r*.4+C.b*.16)*.72);"
 "float pd=(1.-k4.b)*4.;c=mix(vec3(.355,.352,.350)+A.r*vec3(.05),c,e(pd-1.22)*(1.-ou)+ou);")
# clubs and ball closer to life size next to each other and the scene
sub("z=1+up*.5,ro=-up*(pt?.05:.3),y0=cy+back;","z=(1+up*.5)*CK,ro=-up*(pt?.05:.3),y0=cy+back*CK;")
sub("X.rotate(-v*(pt?.05:.3));head(0,1+v*.5,1);","X.rotate(-v*(pt?.05:.3));head(0,(1+v*.5)*CK,1);")
sub("X.translate(f.x-4*m,f.y+back);","X.translate(f.x-4*m,f.y+back*CK);")
sub("const spot=k=>k=='putter'?[2,5]","const CK=.74;const spot=k=>k=='putter'?[2,5]")
sub("X.translate(0,.9);X.scale(.87,.87);if(CB<20)","X.translate(0,.9);X.scale(.76,.76);if(CB<20)")
# the hole loader moves into prep.js: drop the old one
_i=s.index('function loadC(){const g=C3.g;if(C3.hole==K)return;C3.hole=K;');_j=s.index('\n// trees go back to front',_i);_l=s.rfind('\n',0,_i);s=s[:_l]+s[_j:]
# a Tips row in Options, to bring the tips box back after hiding it
sub('<p>Sound</p><div id="snd"><button data-v="1">On</button><button data-v="0">Off</button></div>','<p>Sound</p><div id="snd"><button data-v="1">On</button><button data-v="0">Off</button></div>\n<p>Tips</p><div id="tips"><button data-v="1">On</button><button data-v="0">Off</button></div>')
# the flying ball keeps shrinking with distance (its smallest size used to stay fixed), and so does its shadow
sub(":clamp(p[2]*.45,3.4,9-4.2*(shot.az||0))",":Math.max(1.3,6.84*(1-.80*Math.sqrt(clamp(Math.hypot(bp[0],bp[2])/Math.max(1,Math.hypot(shot.pts.at(-1)[0],shot.pts.at(-1)[2])),0,1))))")
sub("el(s[0],s[1],Math.max(2.5,p[2]*(.18-.1*(shot.az||0))),Math.max(1,p[2]*(.06-.03*(shot.az||0))),'#12302a88')","el(s[0],s[1],Math.max(clamp(2.5-(p[3]-30)*.008,1.2,2.5),p[2]*(.18-.1*(shot.az||0))),Math.max(.6,p[2]*(.06-.03*(shot.az||0))),'#12302a88')")
# the resting ball on the green is the same size as it is once the putt is rolling
sub("if(CB<20)X.scale(pt?.54:.85,pt?.54:.85);","if(CB<20)X.scale(pt?.86:.85,pt?.86:.85);")
# range stall dividers: the left pair drawn as mirror images of the clean right pair, slid forward so the ball sits halfway
# along them (same visible length as before), 15% wider, with the sawn end showing at the near end
sub("for(let q=-4;q<5;q++){if(!(q&1))continue;const k=.46*q,y1=H*.147,y0=matH+30,m=y=>k*(y+vy),t=y=>.115*(y+vy)/1.65;if(Math.abs(m(y1))>teeW+20)continue;",
 "for(let q=-4;q<5;q++){if(!(q&1))continue;const sg=q<0?-1:1,LL=(matH+30-H*.147)*1.45,k=.529*q,y1=-LL*.42,y0=LL*.58,m=y=>k*(y+vy),t=y=>.115*(y+vy)/1.65;if(Math.abs(m(y1))>teeW+20)continue;")
sub("up=o=>Math.sqrt(Math.max(0,.25-o*o))+.45,e=(o,y)=>[m(y)+o*t(y),y-up(o)*t(y)];","up=o=>Math.sqrt(Math.max(0,.25-o*o))+.45,e=(o,y)=>[m(y)+sg*o*t(y),y-up(o)*t(y)];")
sub("g.fillStyle='#4a2a20';g.beginPath();for(const[o,y]of[[-.5,y1],[-.5,y0]])g.lineTo(m(y)+o*t(y),y-.45*t(y));for(const y of[y0,y1])g.lineTo(m(y)-.4*t(y),y);g.fill();",
 "g.fillStyle='#4a2a20';g.beginPath();for(const[o,y]of[[-.5,y1],[-.5,y0]])g.lineTo(m(y)+sg*o*t(y),y-.45*t(y));for(const y of[y0,y1])g.lineTo(m(y)-sg*.4*t(y),y);g.fill();"
 "{const T=t(y0),c=[m(y0),y0-.45*T];g.fillStyle='#a8754f';g.beginPath();for(let a=0;a<=Math.PI;a+=.2)g.lineTo(c[0]-Math.cos(a)*.5*T,c[1]-Math.sin(a)*.5*T);g.lineTo(c[0]+.5*T,y0);g.lineTo(c[0]-.5*T,y0);g.fill();"
 "g.strokeStyle='#7a4f3388';g.lineWidth=Math.max(.6,T*.025);for(const r of[.14,.26,.38]){g.beginPath();g.ellipse(c[0],c[1]+T*.08,r*T,r*T*.85,0,Math.PI,2*Math.PI);g.stroke()}}")
# new tiered bay dividers replace the log timbers (loop body up to the end of the mat builder)
_i=s.index("  // timbers on the ground either side\n  for(let q=-4;q<5;q++)");_j=s.index("\n}\n  l=g.createRadialGradient(teeW*.7",_i)+3
s=s[:_i]+open('/home/claude/w/div_new.js').read()+s[_j:]
# launch-monitor readout: face/path and impact graphics, total tile, timing tile (replaces curve, timing and strike rows on full shots)
def _cut(s,a,b,new,n):
  c=0
  while True:
    i=s.find(a)
    if i<0:break
    j=s.index(b,i)+len(b);s=s[:i]+new+s[j:];c+=1
  assert c==n,(a,c);return s
s=_cut(s,"$('gs').innerHTML=row('Curve',shot.bend/10","row('Strike',shot.heel*mem.hand/.06,Math.abs(shot.heel)<.02?'centre':shot.heel>0?'heel':'toe');","$('gs').innerHTML=tmGs(shot);",1)
s=_cut(s,":row('Curve',s.bend/10","+row('Strike',s.heel*mem.hand/.06,hl);","+row('Strike',s.heel*mem.hand/.06,hl):tmGs(s));",2)
sub("$('card').innerHTML='';$('gs').innerHTML=row('Path',pt?s.path/.6:s.path/4,deg(s.path),pt?'':' class=\"n\"')+timing(s)+row('Strike',s.heel*mem.hand/.06,hl);","$('card').innerHTML='';$('gs').innerHTML=pt?row('Path',s.path/.6,deg(s.path))+timing(s)+row('Strike',s.heel*mem.hand/.06,hl):tmGs(s);")
sub("function timing(s){","function timing(s,v2){")
sub("mem[key]=[...old,d].slice(-5);save();return h}","mem[key]=[...old,d].slice(-5);save();return v2?tmT({d,ok,word,far,R_,old}):h}")
sub("return{carry:Math.round(s.carry||0),spin:","return{carry:Math.round(s.carry||0),total:Math.round(s.total||s.carry||0),spin:")
sub("<span>Carry</span></div><div class=\"sc\"><b>${c.spin","<span>Carry</span></div>${c.total!=null?`<div class=\"sc\"><b>${c.total}<i>yd</i></b><span>Total</span></div>`:''}<div class=\"sc\"><b>${c.spin")
sub("${c.spin.toLocaleString('en-US')}</b><span>Spin rpm</span>","${c.spin.toLocaleString('en-US')}<i>rpm</i></b><span>Spin</span>")
s=s.replace("function timing(s,v2){",open('/home/claude/w/views.js').read()+open('/home/claude/w/tmc.js').read()+"function timing(s,v2){",1)
# after the strike, club and shot-type buttons step aside until you address the next ball, and the card drops to the bottom
sub("function draw(now){\n","function draw(now){\n  {const hc=st=='fly'||st=='down';if(hc!==draw.hc){draw.hc=hc;document.documentElement.classList.toggle('hit',hc)}}\n")
# engine step 3, part 1: the ball and its shadow live in the 3D scene on the course
sub("function teeKit(){",open('/home/claude/w/obj.js').read()+"function teeKit(){")
sub("if(hole&&hole.co){drawC();if(!cap)boatsC(now)}","if(hole&&hole.co){ballC(bp,N);drawC();if(!cap)boatsC(now)}")
sub("const run=(from,c,w)=>{X.strokeStyle=c;X.lineWidth=w;X.beginPath();let pen=0;for(let i=from;i<n;i+=3){const p=P(...shot.pts[i]);if(!p||p[2]>H*.1){pen=0;continue}","const TB=hole&&hole.co&&C3.ob,run=(from,c,w)=>{X.strokeStyle=c;X.lineWidth=w;X.beginPath();let pen=0;for(let i=from;i<n;i+=3){const p=P(...shot.pts[i]);if(!p||p[2]>H*.1){pen=0;continue}if(TB&&Math.hypot(p[0]-TB.sx,p[1]-TB.sy)<TB.r+.5)continue;")
sub("if(p&&!(hole&&st=='down'&&(shot.holed||shot.wet))){if(!shot.putt)el(s[0],","if(p&&!(hole&&st=='down'&&(shot.holed||shot.wet))){if(TB)ballTop(H*.36,N);else{if(!shot.putt)el(s[0],")
sub("el(p[0]+r*.14,p[1]-r*.74,r*.82,r*.82,'#fffdf6')}","el(p[0]+r*.14,p[1]-r*.74,r*.82,r*.82,'#fffdf6')}}")
# engine step 3, part 2: the cup is a real hole in the land and the flagstick's shadow lies on it (full graphics, course)
sub("if(st!='fly'||ft<.5)teeKit();return cup(px0,pz0)}","if(st!='fly'||ft<.5)teeKit();return C3.cupOn&&!mem.lite?cupIn(px0,pz0):cup(px0,pz0)}")
sub("function cup(x,z){","// with the cup drawn in the land, only a holed ball is painted, sitting down inside it\nfunction cupIn(x,z){if(!(shot&&st=='down'&&shot.holed&&Math.hypot(shot.x-x,shot.z-z)<.2))return;const c=P(x,gv(x,z),z);if(!c)return;const rx=Math.max(2.5,c[2]*.118),ry=Math.max(1.1,rx*Math.min(.9,(CH+CY-gv(x,z))/c[3]*1.12)),[a,b]=c,r=rx*.39;X.save();X.beginPath();X.ellipse(a,b,rx*.97,ry*.97,0,0,7);X.clip();el(a+rx*.08,b+ry*.42,r*1.15,r*.95,'#00000066');const g=X.createRadialGradient(a+r*.3,b+ry*.2-r*.4,r*.1,a,b+ry*.25,r*1.1);g.addColorStop(0,'#fff');g.addColorStop(.6,'#efe8d8');g.addColorStop(1,'#9a927f');el(a,b+ry*.25,r,r,g);X.restore()}\nfunction cup(x,z){")
sub("X.strokeStyle='#12302a66';X.lineWidth=w;X.beginPath();X.moveTo(p[0],p[1]);X.lineTo(p[0]-h*.5,p[1]+h*.16);X.stroke();for(let k=0;k<5;k++)","if(!(hole.co&&on&&C3.psOn&&!mem.lite)){X.strokeStyle='#12302a66';X.lineWidth=w;X.beginPath();X.moveTo(p[0],p[1]);X.lineTo(p[0]-h*.5,p[1]+h*.16);X.stroke()}for(let k=0;k<5;k++)")
# engine step 3, part 3: TV-style coverage
sub("function teeKit(){",open('/home/claude/w/tv.js').read()+"function teeKit(){")
sub("let gy=null;if(shot&&shot.ap)[gx,gz,gy]=swoop(bp,gx,gz,rideC(bp,cam.x,cam.z));","let gy=null;const TV=shot&&bp&&tvCam(bp,dt);if(TV)[gx,gz,gy]=TV;else if(shot&&shot.ap)[gx,gz,gy]=swoop(bp,gx,gz,rideC(bp,cam.x,cam.z));")
# keep a resting ball (chips and short shots on the course) clear of the shot card at the bottom
sub("if(shot&&shot.putt&&hole&&!calm)[gx,gz,gy]=creep(bp,gx,gz);","if(shot&&shot.putt&&hole&&!calm)[gx,gz,gy]=creep(bp,gx,gz);\n  if(shot&&!shot.putt&&!TV&&hole&&st=='down'&&!calm&&bp){draw.cn=(draw.cn||0)+1;if(draw.cn%20==1){const pn=$('panel');draw.ct=pn.classList.contains('off')?0:pn.getBoundingClientRect().top}if(draw.ct>H*.5){const lim=draw.ct-28,need=(CH+(gy!=null?gy:CY)-bp[1])*H*.95/(lim-H*.36);if(need>0)gz=Math.min(gz,bp[2]-need)}}")
# a small flag for the browser tab, so browsers stop asking the site for one
sub("<title>","<link rel=\"icon\" href=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%2312352f'/%3E%3Cpath d='M11 6v21' stroke='%23fff8ea' stroke-width='2.4' stroke-linecap='round'/%3E%3Cpath d='M12 6l12 4.5-12 4.5z' fill='%23e8401f'/%3E%3Cellipse cx='16' cy='27' rx='8' ry='2' fill='%23fff8ea' opacity='.35'/%3E%3C/svg%3E\"><title>",1)
# evening haze: on the course it is laid in the 3D shaders by distance, so near trees are not cut at the skyline
sub("if(hole&&hole.co){ballC(bp,N);drawC();if(!cap)boatsC(now)}","if(hole&&hole.co){ballC(bp,N);drawC();if(!cap)boatsC(now,C3.bd)}")
sub("if(N)hazeN(hy);else{g=X.createLinearGradient(0,hy,0,H);","if(N)hazeN(hy);else if(!(hole&&hole.co&&C3.bd)){g=X.createLinearGradient(0,hy,0,H);")
# hanging flags: fit the hole number into the part of the cloth that is showing, upright on screen and never mirrored
sub("const cloths={};function cloth(on,label,flip){const key=on+'|'+label+'|'+flip;","const cloths={};function flagSpot(S,n){S.sp=S.sp||[];if(S.sp[n])return S.sp[n];const P=S.p,N=35*24,G=new Float32Array(N),J=new Float32Array(N*4),E=new Float32Array(N),W2=S.w*2,at=(x,y)=>{const q=((n*S.h+y)*W2+x)*4;return P[q+S.w*4]&&P[q]>=8?[(P[q]-12)/243*349,P[q+1]/255*239]:null};\n  for(let y=0;y<S.h-1;y++)for(let x=0;x<S.w-1;x++){const o=at(x,y);if(!o)continue;const c=Math.min(23,o[1]/10|0)*35+Math.min(34,Math.max(0,o[0])/10|0);G[c]++;const r=at(x+1,y),d=at(x,y+1);if(!r||!d)continue;const a=r[0]-o[0],cc=r[1]-o[1],b=d[0]-o[0],e=d[1]-o[1];if(Math.abs(a)+Math.abs(b)+Math.abs(cc)+Math.abs(e)>40)continue;J[c*4]+=a;J[c*4+1]+=b;J[c*4+2]+=cc;J[c*4+3]+=e;E[c]+=a*e-b*cc}\n  let sg=0;for(let c=0;c<N;c++)sg+=E[c];sg=sg<0?-1:1;const ok=c=>G[c]>0&&E[c]*sg>=0;const T=[0,0,0,0];for(let c=0;c<N;c++)if(ok(c))for(let k=0;k<4;k++)T[k]+=J[c*4+k];\n  const ux=-T[1],uy=-T[3],r=Math.atan2(ux,-uy),m=(Math.cos(r)*T[0]+Math.sin(r)*T[2])<0?1:0,cs=Math.cos(r),sn=Math.sin(r);let best=null;\n  for(let s=158;s>=72&&!best;s-=6){const hw=s*.30+8,hh=s*.38+8;let bd=1e9;for(let cy=5;cy<240;cy+=10)for(let cx=5;cx<350;cx+=10){let good=1;for(let ty=-hh;ty<=hh&&good;ty+=6)for(let tx=-hw;tx<=hw;tx+=6){const X0=(m?-tx:tx),px=cx+cs*X0-sn*ty,py=cy+sn*X0+cs*ty;if(px<0||py<0||px>=350||py>=240||!ok(Math.min(23,py/10|0)*35+Math.min(34,px/10|0))){good=0;break}}if(!good)continue;const d=Math.hypot(cx-172,cy-126);if(d<bd){bd=d;best={x:cx,y:cy,s,r:+r.toFixed(3),m}}}}\n  return S.sp[n]=best||{x:172,y:126,s:120,r:+r.toFixed(3),m}}\nfunction cloth(on,label,flip,sp){const key=on+'|'+label+'|'+flip+(sp?'|'+[sp.x,sp.y,sp.s,sp.r,sp.m]:'');")
sub("g.font='700 '+(String(label).length>1?120:158)+'px \"Barlow Condensed\",Impact,sans-serif';g.textAlign='center';g.textBaseline='middle';g.save();g.translate(172,126);if(flip)g.scale(-1,1);","g.font='700 '+(sp?Math.round(sp.s*(String(label).length>1?.76:1)):String(label).length>1?120:158)+'px \"Barlow Condensed\",Impact,sans-serif';g.textAlign='center';g.textBaseline='middle';g.save();if(sp){g.translate(sp.x,sp.y);g.rotate(sp.r);if(sp.m)g.scale(-1,1)}else{g.translate(172,126);if(flip)g.scale(-1,1)}")
sub("const T=cloth(on,label,flip),c=mk(FLW,FLH)","const sp=S==HUNG&&label?flagSpot(S,n):null,T=cloth(on,label,sp?0:flip,sp),c=mk(FLW,FLH)")
# no sand pad or grass tuft drawn under the ball at address
sub("      if(hole&&hole.pct){const k=Math.max(-.5,(hole.pct-.1)*10);if(hole.lie=='sand'){X.fillStyle='#e9d3a2';X.beginPath();X.moveTo(-17,10);X.quadraticCurveTo(-9,5-k*5,0,7-k*5);X.quadraticCurveTo(9,5-k*5,17,10);X.quadraticCurveTo(0,17,-17,10);X.fill();X.strokeStyle='#b8935f';X.lineWidth=1;X.beginPath();X.moveTo(-12,6.5-k*3);X.quadraticCurveTo(0,9-k*6,12,6.5-k*3);X.stroke()}\n        else{X.lineCap='round';for(let i=0;i<26;i++){const x=-17+i*1.36,h=7+k*8+rnd(i+300)*5,b=(rnd(i+330)-.5)*7;X.strokeStyle=['#3f7433','#6ba04a','#8fbf5f'][i%3];X.lineWidth=1.7;X.beginPath();X.moveTo(x,11);X.quadraticCurveTo(x+b*.3,11-h*.6,x+b,11-h);X.stroke()}}}","")
# view switch on the course: Shot / Map at the top of the club column
sub("<div id=\"ctl\"><div id=\"lie\" hidden role=\"img\" aria-label=\"Lie penalty\"></div>","<div id=\"ctl\"><div id=\"view\" hidden role=\"group\" aria-label=\"View\"><button id=\"vg\" class=\"on\" aria-pressed=\"true\" aria-label=\"Shot view\"><svg viewBox=\"0 0 26 20\" aria-hidden=\"true\"><path d=\"M9.2 9.6h7.6l5.2 9.6H4z\" fill=\"currentColor\" fill-opacity=\".34\"/><path d=\"M1 9.6h24M13 1.8v7.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\"/><path d=\"M13 1.8l5.6 2.1L13 6z\" fill=\"var(--flag)\"/></svg>Shot</button><button id=\"vm\" aria-pressed=\"false\" aria-label=\"Map view\"><svg viewBox=\"0 0 26 20\" aria-hidden=\"true\"><path d=\"M6.4 16.4C5.6 9.8 12 12.6 16.6 7\" fill=\"none\" stroke=\"currentColor\" stroke-opacity=\".34\" stroke-width=\"5.2\" stroke-linecap=\"round\"/><circle cx=\"19.4\" cy=\"7.4\" r=\"4.4\" fill=\"currentColor\"/><path d=\"M19.4 7.4V1.1\" fill=\"none\" stroke=\"var(--flag)\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M19.4 1.1l4.4 1.5-4.4 1.5z\" fill=\"var(--flag)\"/><rect x=\"2.6\" y=\"15.4\" width=\"6.2\" height=\"3.4\" rx=\".6\" fill=\"currentColor\"/></svg>Map</button></div><div id=\"lie\" hidden role=\"img\" aria-label=\"Lie penalty\"></div>")
sub("/* ---- chip slider ---- */","/* ---- view switch: shot or map, the current one filled ---- */\n.ui2 #view{display:flex;margin-bottom:6px;border-radius:var(--r);overflow:hidden;background:var(--plate);pointer-events:none;transition:opacity .15s}\n.ui2 #view[hidden]{display:none}\n.ui2 #view button{flex:1 1 0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-height:48px;padding:3px 4px 2px;border-radius:0;background:none;box-shadow:none;color:var(--cream);font-size:14px;font-stretch:76%;font-weight:640;letter-spacing:.02em;line-height:1}\n.ui2 #view button+button{box-shadow:inset 1px 0 0 var(--rule)}\n.ui2 #view svg{width:27px;height:21px;flex:none}\n.ui2 #view button.on{background:var(--cream);color:var(--navy);box-shadow:none}\n.ui2 #view button:active{background:#2b3c6c;transform:none}.ui2 #view button.on:active{background:#e8dcc4}\n\n/* ---- chip slider ---- */")
sub("function pracTick(dt){if(prac){","const viewOk=()=>!!(hole&&hole.co)&&st!='fly'&&!swing&&$('sc9').hidden&&!hole.done;\n$('vg').onclick=()=>{if(!(hole&&hole.co)||!map)return;audio();playC()};\n$('vm').onclick=()=>{if(map||!viewOk())return;audio();openHoleMap()};\nlet viewK='';function viewTick(){const c=!!(hole&&hole.co),m=!!map,o=c&&(st=='fly'||!!swing||!$('sc9').hidden||!!hole.done),k=[c,m,o].join();if(k==viewK)return;viewK=k;$('view').hidden=!c;$('flag').style.display=c?'none':'';$('view').classList.toggle('off',o);$('vg').classList.toggle('on',!m);$('vm').classList.toggle('on',m);$('vg').setAttribute('aria-pressed',!m);$('vm').setAttribute('aria-pressed',m)}\nfunction pracTick(dt){viewTick();if(prac){")
# rename the view switch: Swing / Aerial
sub("aria-label=\"Shot view\"","aria-label=\"Swing view\"")
sub("</svg>Shot</button>","</svg>Swing</button>")
sub("aria-label=\"Map view\"","aria-label=\"Aerial view\"")
sub("</svg>Map</button></div><div id=\"lie\"","</svg>Aerial</button></div><div id=\"lie\"")
sub("Drag on the grass to aim, or tap Map to pick a spot.","Drag on the grass to aim, or tap Aerial to pick a spot.")
sub("Well struck, wrong line. Tap Map to see the carry.","Well struck, wrong line. Tap Aerial to see the carry.")
sub("Every hole starts on the map, so you can plan it before you hit.","Every hole starts in the aerial view, so you can plan it before you hit.")
sub("Tap anywhere on the map to move your aim.","Tap anywhere on the aerial view to move your aim.")
sub("$('flag').hidden=false;$('flag').textContent='Map';$('mode').textContent='Card';","$('flag').hidden=false;$('flag').textContent='Aerial';$('mode').textContent='Card';")
# view switch pictures: a golfer holding the finish, and a drone from above
sub("<svg viewBox=\"0 0 26 20\" aria-hidden=\"true\"><path d=\"M9.2 9.6h7.6l5.2 9.6H4z\" fill=\"currentColor\" fill-opacity=\".34\"/><path d=\"M1 9.6h24M13 1.8v7.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\"/><path d=\"M13 1.8l5.6 2.1L13 6z\" fill=\"var(--flag)\"/></svg>","<svg viewBox=\"0 0 48 36\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M29.6 3.2 L8 12.4\" stroke-width=\"1.6\"/><path d=\"M25 22.6 L25.8 33.4\" stroke-width=\"4.8\"/><path d=\"M22.2 23 Q21.2 28.4 19.4 33.4\" stroke-width=\"4.2\"/><path d=\"M25.8 33.9 L28.2 34.3 M19.2 33.9 L17 34.3\" stroke-width=\"2.4\"/><path d=\"M23 12.6 Q28.2 10.4 28 4.4\" stroke-width=\"3.3\"/><path d=\"M19.6 11.4 Q22.8 6.6 27.4 4\" stroke-width=\"2.9\"/></g><path d=\"M17.2 11.8 C19.6 10.2 23.8 10.8 25.2 13 C27.2 16.4 27.8 19.6 27.4 23.4 C27.2 25.6 20.4 26 20.2 23.6 C20.6 19.4 18.8 15.6 17.2 11.8Z\" fill=\"currentColor\"/><circle cx=\"19.2\" cy=\"8.4\" r=\"3.1\" fill=\"currentColor\"/><circle cx=\"28\" cy=\"4\" r=\"1.9\" fill=\"currentColor\"/><ellipse cx=\"6.8\" cy=\"13.6\" rx=\"2.5\" ry=\"1.8\" transform=\"rotate(-28 6.8 13.6)\" fill=\"currentColor\"/></svg>")
sub("<svg viewBox=\"0 0 26 20\" aria-hidden=\"true\"><path d=\"M6.4 16.4C5.6 9.8 12 12.6 16.6 7\" fill=\"none\" stroke=\"currentColor\" stroke-opacity=\".34\" stroke-width=\"5.2\" stroke-linecap=\"round\"/><circle cx=\"19.4\" cy=\"7.4\" r=\"4.4\" fill=\"currentColor\"/><path d=\"M19.4 7.4V1.1\" fill=\"none\" stroke=\"var(--flag)\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M19.4 1.1l4.4 1.5-4.4 1.5z\" fill=\"var(--flag)\"/><rect x=\"2.6\" y=\"15.4\" width=\"6.2\" height=\"3.4\" rx=\".6\" fill=\"currentColor\"/></svg>","<svg viewBox=\"0 0 48 36\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-linecap=\"round\" fill=\"none\"><path d=\"M13 8.5 L35 27.5 M35 8.5 L13 27.5\" stroke-width=\"3.2\"/><g stroke-width=\"1.7\"><circle cx=\"11\" cy=\"7\" r=\"5.6\"/><circle cx=\"37\" cy=\"7\" r=\"5.6\"/><circle cx=\"11\" cy=\"29\" r=\"5.6\"/><circle cx=\"37\" cy=\"29\" r=\"5.6\"/></g><g stroke-width=\"1.5\" stroke-opacity=\".75\"><path d=\"M7.6 4.4 L14.4 9.6 M33.6 9.6 L40.4 4.4 M7.6 31.6 L14.4 26.4 M33.6 26.4 L40.4 31.6\"/></g></g><rect x=\"18\" y=\"12.4\" width=\"12\" height=\"11.2\" rx=\"3.6\" fill=\"currentColor\"/><circle cx=\"24\" cy=\"15.6\" r=\"2\" fill=\"var(--flag)\"/></svg>")
sub(".ui2 #view svg{width:27px;height:21px;flex:none}",".ui2 #view svg{width:30px;height:22.5px;flex:none}")
# The Lab says Aerial like the course
sub("$('flag').textContent='Map';$('mode')","$('flag').textContent='Aerial';$('mode')")
sub("Pick any spot on the map.');pop(pt(W*.5,H*.45,40)","Pick any spot from the aerial view.');pop(pt(W*.5,H*.45,40)")
# fine-dimple ball on the range and in The Lab (full graphics); the course gets the same dimples in its own 3D scene (gl.js)
sub("function ballC(bp,N){",rd('dimple.js')+"function ballC(bp,N){")
sub("el(p[0],p[1]-r*.6,r,r,'#cfc6b2');el(p[0]+r*.14,p[1]-r*.74,r*.82,r*.82,'#fffdf6')}}","if(mem.lite||r<3.2){el(p[0],p[1]-r*.6,r,r,'#cfc6b2');el(p[0]+r*.14,p[1]-r*.74,r*.82,r*.82,'#fffdf6')}else{const run=Math.hypot(bp[0],bp[2]);dimDraw(p[0],p[1]-r*.6,r,shot.putt||bp[1]-gv(bp[0],bp[2])<.05?run*7:run*.9)}}}")
# the dimpled ball also sits on the spin selector's slider (full graphics; Light keeps the plain one)
sub("const trajUI=()=>{const t=mem.traj;","let KBs='';function knobBall(){const k=$('knob'),w=mem.lite?'l':'f';if(KBs==w)return;KBs=w;if(w=='l'){k.style.background=k.style.width=k.style.height=k.style.margin='';return}const b=dimBall(20,0,1);k.style.width=k.style.height='40px';k.style.margin='0 0 -20px -20px';k.style.background='url('+b.c.toDataURL()+') 50% 50%/'+b.s+'px '+b.s+'px no-repeat'}\nconst trajUI=()=>{knobBall();const t=mem.traj;")
# the ball waiting on the tee (range, Lab and course): the dimpled ball in full graphics, the old painted one in Light
sub("g=X.createRadialGradient(3.5,-4.5,1,0,-1,10);g.addColorStop(0,'#ffffff');g.addColorStop(.55,'#fbf3e2');g.addColorStop(1,'#b5ad9c');el(0,-1,9,9,g);X.fillStyle='#9a927f55';for(let i=0;i<19;i++){const a=i*2.4,r=1.85*Math.sqrt(i);X.beginPath();X.arc(Math.cos(a)*r,-1+Math.sin(a)*r,.75,0,7);X.fill()}","if(!dimLocal(0,-1,9,1)){"+"g=X.createRadialGradient(3.5,-4.5,1,0,-1,10);g.addColorStop(0,'#ffffff');g.addColorStop(.55,'#fbf3e2');g.addColorStop(1,'#b5ad9c');el(0,-1,9,9,g);X.fillStyle='#9a927f55';for(let i=0;i<19;i++){const a=i*2.4,r=1.85*Math.sqrt(i);X.beginPath();X.arc(Math.cos(a)*r,-1+Math.sin(a)*r,.75,0,7);X.fill()}"+"}")
# The Lab's practice pins (Swing view): a shorter wooden pole with a dark cap, and a red flag with a white check panel. The course flags are unchanged.
sub("const key=FLOW.indexOf(S)+'/'+n+(on?'r':'w')+label+flip;","const key=FLOW.indexOf(S)+'/'+n+(on=='L'?'L':on?'r':'w')+label+flip;")
sub("g.setLineDash([6,5]);g.strokeRect(14,14,322,212);\n  if(label){","g.setLineDash([6,5]);g.strokeRect(14,14,322,212);g.setLineDash([]);\n  if(on=='L'){g.fillStyle='#fbf7ee';g.fillRect(96,26,232,170);g.fillStyle='#d42a1c';for(const y of[82,138])g.fillRect(96,y,232,14);for(const x of[172,250])g.fillRect(x,26,14,170);g.fillStyle='#3c4a7a99';for(const y of[110,166])g.fillRect(96,y,232,4);g.fillRect(212,26,4,170);g.fillRect(290,26,4,170);g.strokeStyle='#a81b0b';g.lineWidth=8;g.strokeRect(96,26,232,170)}\n  if(label){")
sub("X.lineTo(p[0]-h*.5,p[1]+h*.16);X.stroke()}for(let k=0;k<5;k++){X.fillStyle=k&1?'#e8331a':'#fffaf0';X.fillRect(p[0]-w/2,p[1]-h*(k+1)/5,w,h/5+.5)}","X.lineTo(p[0]-h*.5,p[1]+h*.16);X.stroke()}if(hole.pr){X.fillStyle='#4e321e';X.fillRect(p[0]-w/2,p[1]-h,w,h);X.fillStyle='#2f1e12';X.fillRect(p[0]+w*.12,p[1]-h,w*.38,h);X.fillStyle='#7a5536';X.fillRect(p[0]-w/2,p[1]-h,w*.22,h)}else for(let k=0;k<5;k++){X.fillStyle=k&1?'#e8331a':'#fffaf0';X.fillRect(p[0]-w/2,p[1]-h*(k+1)/5,w,h/5+.5)}")
sub("if(!gust)limp(p[0],p[1]-h,h,on,pn.k,now,pn.k||1);else blown(p[0],p[1]-h,h,on,pn.k,now,pn.k||1,wind[0]/gust);","{const fo=hole.pr?'L':on,lb=hole.pr?'':pn.k;if(!gust||hole.pr&&mem.lite)limp(p[0],p[1]-h,h,fo,lb,now,pn.k||1);else blown(p[0],p[1]-h,h,fo,lb,now,pn.k||1,wind[0]/gust)}if(hole.pr){X.fillStyle='#1f2626';X.beginPath();X.ellipse(p[0],p[1]-h,Math.max(1.3,w*.85),Math.max(1,w*.6),0,0,7);X.fill()}")
sub("const h=Math.max(on?34:22,(CB>40?4-1.4*(shot&&shot.az||0):2.6)*p[2]),w=Math.max(1.6,h*.022);","const h=Math.max(on?34:22,(CB>40?4-1.4*(shot&&shot.az||0):2.6)*p[2])*(hole.pr?.72:1),w=Math.max(1.6,h*(hole.pr?.028:.022));")
# ================= links ground (step 1 of the links courses). Every change is switched on only for holes drawn with lk:1
sub("// ---------- club picker\n",rd('links.js')+"// ---------- club picker\n")
sub("const dig=(b,x,z,s)=>{","const dig=(b,x,z,s)=>{if(b.pot)return potDig(b,x,z,s);")
# flight and roll: firm turf, and a ball that flies into a steep face stops at the face instead of passing through it
sub("co=hole.co,pr=hole.pr||co,","co=hole.co,lk=!!(co&&K.lk),pr=hole.pr||co,")
sub("let f=k=='green'?(V>1.6&&!s.putt?","let f=lk?lkDrag(k,V,s):k=='green'?(V>1.6&&!s.putt?")
sub("const ox=x,oz=z;x+=v[0]*dt;","const ox=x,oz=z,oy=y;x+=v[0]*dt;")
sub("const[nx,nz]=toW(x,z),k=surf(nx,nz);","let[nx,nz]=toW(x,z),k=surf(nx,nz);")
sub("const gy=gh(x,z);if(!air)y=gy;","let gy=gh(x,z);if(!air)y=gy;")
sub("if(air&&y<=gy){y=gy;let N=[0,1,0],vn=v[1];","if(air&&y<=gy){let fc=0;if(lk){const g0=gh(ox,oz);if(gy-g0>.15&&oy>g0){let a=0,b=1;for(let i=0;i<10;i++){const m=(a+b)/2;oy+(y-oy)*m<=gh(ox+(x-ox)*m,oz+(z-oz)*m)?b=m:a=m}x=ox+(x-ox)*b;z=oz+(z-oz)*b;[nx,nz]=toW(x,z);k=surf(nx,nz);gy=gh(x,z);fc=k=='sand'}}y=gy;let N=[0,1,0],vn=v[1];")
sub("const ff=(hop?.75:s.ch?","const ff=(hop?lk?.8:.75:s.ch?")
sub("*(k=='rough'?.55:k=='first'?.85:k=='sand'?.12:k=='green'?1:1.08);const up=-vn*(k=='sand'?.03:","*(lk?lkB(k,1):k=='rough'?.55:k=='first'?.85:k=='sand'?.12:k=='green'?1:1.08);const up=-vn*(lk?lkB(k,2):k=='sand'?.03:")
sub("if(hop<4)ev.push([pts.length,k,-vn,Math.hypot(v[0],v[2])]);","if(hop<4)ev.push([pts.length,fc&&N[1]<.5?'face':k,-vn,Math.hypot(v[0],v[2])]);")
# the lie: fescue grips the club, and its penalty depends on the club
sub("const GRIP={rough:.6,first:.82,sand:.8,fringe:.95};","const GRIP={rough:.6,first:.82,sand:.8,fringe:.95,fescue:.45};")
sub("if(hole.pct){const want=interp(TB[cc()],n,0,1)*(1-hole.pct),","if(hole.pct){const want=interp(TB[cc()],n,0,1)*(1-pctOf(cl)),")
sub("FULL[k]*(1-hole.pct)>=d*1.03)||(l=='tee'?'dr':'w5');return}","FULL[k]*(1-pctOf(k))>=d*1.03)||(hole.fes?fesBest():l=='tee'?'dr':'w5');return}")
sub("const p=hole.pct*100,sand=hole.lie=='sand'","const p=pctOf(cl)*100,sand=hole.lie=='sand'")
sub("k=Math.max(-.45,(p-10)/10);let g='';","k=Math.min(1.6,Math.max(-.45,(p-10)/10));let g='';")
sub("stroke=\"${['#8fc766','#5f9a44','#b9d77c'][((i%3)+3)%3]}\"","stroke=\"${(hole.lie=='fescue'?['#d8c47c','#a9a35a','#ecdca4']:['#8fc766','#5f9a44','#b9d77c'])[((i%3)+3)%3]}\"")
sub("const name=hole.co&&sand&&!bkC(hole.x,hole.z)?'Beach':","const name=hole.co&&sand&&bkC(hole.x,hole.z)?.pot?'Pot':hole.co&&sand&&!bkC(hole.x,hole.z)?'Beach':")
sub("hole.lie=='fringe'?'Fringe':'Rough';","hole.lie=='fringe'?'Fringe':hole.lie=='fescue'?'Fescue':'Rough';")
sub("const lieTip=()=>{","const lieTip=()=>{if(hole.fes)return fesTip();")
s=s.replace("const lieTip=()=>{if(hole.fes)return fesTip();const p=hole.pct?`This lie takes about ${Math.round(hole.pct*100)}% off.","const lieTip=()=>{if(hole.fes)return fesTip();const p=hole.pct?`This lie takes about ${Math.round(pctOf(cl)*100)}% off.",1)
sub("const q='−'+Math.round(hole.pct*100)+'%'","const q='−'+Math.round(pctOf(cl)*100)+'%'")
# fescue and the turf face of a pot bunker sound and look like rough
sub("else if(k=='rough'||k=='first'){low(112,58","else if(k=='rough'||k=='first'||k=='fescue'||k=='face'){low(112,58")
sub("DUST[k=='fringe'?'green':k]","DUST[k=='fringe'?'green':k=='fescue'||k=='face'?'rough':k]")
sub("const mute=lie=='sand'?.3:lie=='rough'?.6:","const mute=lie=='sand'?.3:lie=='rough'||lie=='fescue'?.6:")
sub("g=(sand?1:lie=='rough'?.62:","g=(sand?1:lie=='rough'||lie=='fescue'?.62:")
sub("if(lie=='rough'){f=Math.min(f,5200);g*=.78}","if(lie=='rough'||lie=='fescue'){f=Math.min(f,5200);g*=.78}")
# the wind on the links: stronger, with its own gust or lull for each shot (Off stays off)
sub("v=k?(k==1?rand(2,4.5):rand(5,8.5)):0","v=k?(onLinks()?lkWind(k):k==1?rand(2,4.5):rand(5,8.5)):0")
sub("$('kmh').textContent=Math.round(v*3.6)+' km/h';if(hole)windView()};","$('kmh').textContent=Math.round(v*3.6)+' km/h';if(onLinks()){hole.wb=[v,a,rand(0,999)];lkGust()}if(hole)windView()};")
# the ground picture: golden fescue, and pot bunker faces built of stacked turf (links holes only)
sub("uniform float map,sun;uniform vec4 fr,box,far,sh,cp,ps,cam;","uniform float map,sun,lk;uniform vec4 fr,box,far,sh,cp,ps,cam,PT[48];")
sub("'fr cam m v S F M N Q map sun box far sh sw cp ps pnw bnd'","'fr cam m v S F M N Q map sun box far sh sw cp ps pnw bnd lk PT'")
sub("g.uniform1f(U.map,M?1:0);g.uniform2f(U.bnd,M?0:h,0);","g.uniform1f(U.map,M?1:0);g.uniform1f(U.lk,K.lk?1:0);if(K.lk)g.uniform4fv(U.PT,K.potU||(K.potU=potU()));g.uniform2f(U.bnd,M?0:h,0);")
sub("c=mix(c,fe,k4.g*smoothstep(-.10,.20,G.b*1.3+n2*.55+n3*.35+C.b*.16-.03)*.78);",
    "c=mix(c,fe,k4.g*smoothstep(-.10,.20,G.b*1.3+n2*.55+n3*.35+C.b*.16-.03)*.78);"
    "if(lk>.5){vec3 fl=vec3(.66,.57,.31)+n2*vec3(.13,.10,.05)+E.g*.09+n1*.07;fl*=1.+rb*.45;fl=mix(fl,vec3(.42,.45,.23),.22+.22*G.g);c=mix(c,fl,k4.g*(.62+.32*smoothstep(-.3,.3,G.b*1.2+n2*.6+C.b*.3)));}")
sub("st=mix(mix(.12,.40+.14*k4.g,ru),.05,on);","st=mix(mix(.12,.40+(lk>.5?.34:.14)*k4.g,ru),.05,on);")
sub("c=mix(c,fe,k4.g*smoothstep(-.05,.22,A.b+A.r*.4+C.b*.16)*.72);",
    "c=mix(c,fe,k4.g*smoothstep(-.05,.22,A.b+A.r*.4+C.b*.16)*.72);"
    "if(lk>.5)c=mix(c,vec3(.64,.56,.31)*(1.+rb*.45)+A.r*.10,k4.g*(.62+.3*smoothstep(-.2,.3,A.b+C.b*.3)));")
# pot bunkers on the links: the ground texture's alpha marks the ground round each pot (below 215) and says which way it faces
# (40 at the back to 190 at the face). The turf runs right to the pot's edge, and the steep part of the face and sides is a wall of
# stacked turf, worked out from the bunker's own outline so its edges stay smooth whatever the mesh
POTS="vec3 fN=normalize(cross(dFdx(vec3(w.x,ht,w.y)),dFdy(vec3(w.x,ht,w.y))));float pa=k4.a*255.,pm=step(pa,215.)*(1.-ou),pf=clamp((pa-40.)/150.,0.,1.);vec4 pq=vec4(0.,0.,-99.,1.);if(pm>.5){float bd=1e9;vec2 pg=vec2(0.);for(int i=0;i<24;i++){vec2 e=w-PT[2*i].xy;float dd=dot(e,e);if(dd<bd){bd=dd;pq=PT[2*i];pg=PT[2*i+1].xy;}}pq.z+=dot(w-pq.xy,pg);sd*=smoothstep(pq.z-.03,pq.z-.15,ht);}\n"
sub("c=mix(c,bs,be);\nc*=1.-.38*smoothstep(.45,.0,s.g)*(1.-sd);\nvec3 sa=vec3(.925,.835,.655)+n1*.06;","c=mix(c,bs,be);\n"+POTS+"c*=1.-.38*smoothstep(.45,.0,s.g)*(1.-sd);\nvec3 sa=vec3(.925,.835,.655)+n1*.06;")
sub("c*=1.-.38*smoothstep(.45,.0,s.g)*(1.-sd);vec3 sa=vec3(.925,.835,.655)*(1.+C.g*.10)",POTS+"c*=1.-.38*smoothstep(.45,.0,s.g)*(1.-sd);vec3 sa=vec3(.925,.835,.655)*(1.+C.g*.10)")
POTW="if(pm>.5){float fl=pq.z-pq.w*(.7+.3*pf),rp=2.-1.7*pf,wl=smoothstep(fl+.05,fl+.15,ht)*smoothstep(pq.z-.02,pq.z-.12,ht)*smoothstep(.2,.42,pf)*max(1.-smoothstep(.0,.08,s.g),1.-smoothstep(.55,.85,abs(fN.y)))*(1.-smoothstep(rp+1.,rp+2.,-s.g));if(wl>0.){float cr=ht*6.2+%s,sr=fract(cr),ci=floor(cr),aa=clamp(1.3-fwidth(cr)*1.8,0.,1.),h1=fract(sin(ci*12.9898+floor(w.x*1.7+w.y*1.3)*4.1)*43758.5453);vec3 sod=mix(vec3(.20,.16,.10)*(.8+.4*h1),vec3(.31,.38,.17)*(.85+.3*h1),smoothstep(.45,.85,sr));sod*=1.-.45*smoothstep(.14,.0,sr);sod=mix(vec3(.25,.25,.14),sod,aa);c=mix(c,sod,wl);sd*=1.-wl;}}\n"
sub("smoothstep(3.,7.,ht)*.55);c=mix(c,ro,rk);\nfloat kk=mix(1.15,3.4,on*(1.-sd));","smoothstep(3.,7.,ht)*.55);c=mix(c,ro,rk);\n"+POTW%"n*.15"+"float kk=mix(1.15,3.4,on*(1.-sd));")
# Light's slope texture is coarse, so the sand floor of a pot is lit flat there instead of borrowing the face's slope
sub("smoothstep(1.9,.3,ht));c=mix(c,ro,rk);\nfloat kk=mix(1.15,3.4,on*(1.-sd));","smoothstep(1.9,.3,ht));c=mix(c,ro,rk);\n"+(POTW%"0.").replace("*(1.-smoothstep(rp+1.,rp+2.,-s.g));","*(1.-smoothstep(rp+1.,rp+2.,-s.g));gr*=max(wl,1.-sd);",1)+"float kk=mix(1.15,3.4,on*(1.-sd));")
# a ball never comes to rest on the steep sand of a pot bunker: it runs down to the floor
sub("if(V<.05&&Math.hypot(ax,az)<f||V<.012)break;","if(V<.05&&Math.hypot(ax,az)<f||V<.012&&!(lk&&k=='sand'&&Math.hypot(ax,az)>f))break;")
# no cliff rock on the steep turf round a pot
sub("rk=max(clamp(rk,0.,1.),step(sea,-.05)*smoothstep(.3,.8,ht));","rk=max(clamp(rk,0.,1.),step(sea,-.05)*smoothstep(.3,.8,ht));rk*=1.-pm;")
sub("rk=max(rk,step(sea,-.05)*smoothstep(.3,.8,ht));","rk=max(rk,step(sea,-.05)*smoothstep(.3,.8,ht));rk*=1.-pm;")
# ================= links course features (step 2): marker posts, out of bounds, the road, sheds, burns. Only holes that draw them use them
# the sprite table now has room for the links pictures
sub("g.uniform4fv(U.R,SPR.flatMap(r=>r.slice(0,4)).concat(Array(40).fill(0)).slice(0,40));","g.uniform4fv(U.R,SPR.flatMap(r=>r.slice(0,4)).concat(Array(64).fill(0)).slice(0,64));")
# a ball that comes to rest out of bounds (past a line of white stakes) is out
sub("  if(hole.pr&&!G3.ok)for(const p of pts)p[1]=Math.max(0,p[1]-gh(p[0],p[2]));","  if(lk&&K.obq&&!holed&&!wet&&!ob){const w=toW(x,z);if(obIn(w[0],w[1]))ob=true}\n  if(hole.pr&&!G3.ok)for(const p of pts)p[1]=Math.max(0,p[1]-gh(p[0],p[2]));")
# burns: the ground texture's alpha also marks the banks of a burn (200 to 230; pots keep 40 to 190), so steep burn banks are
# grass and earth rather than the sea cliffs' bare rock
s=s.replace("float pa=k4.a*255.,pm=step(pa,215.)*(1.-ou),pf=clamp((pa-40.)/150.,0.,1.);","float pa=k4.a*255.,pm=step(pa,195.)*(1.-ou),pf=clamp((pa-40.)/150.,0.,1.),bn=step(196.,pa)*step(pa,235.)*(1.-ou);")
assert s.count("bn=step(196.,pa)*step(pa,235.)*(1.-ou);")==2
sub("rk=max(clamp(rk,0.,1.),step(sea,-.05)*smoothstep(.3,.8,ht));rk*=1.-pm;","rk=max(clamp(rk,0.,1.),step(sea,-.05)*smoothstep(.3,.8,ht));rk*=(1.-pm)*(1.-bn);")
sub("rk=max(rk,step(sea,-.05)*smoothstep(.3,.8,ht));rk*=1.-pm;","rk=max(rk,step(sea,-.05)*smoothstep(.3,.8,ht));rk*=(1.-pm)*(1.-bn);")
# ================= three courses (steps 2 to 5): Seaside, bi and the two links courses, each with its own round, records,
# weekly challenge and leaderboard. Seaside, bi keeps its save keys and its board, so nothing changes for it
sub("house:[-14,536]}];","house:[-14,536]}];\n"+rd('links_courses.js')+rd('courses.js'))
sub("const YDS=NINE.map(h=>{const p=[[0,0],...h.rt,[h.g.x,h.g.z]];let d=0;for(let i=1;i<p.length;i++)d+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return Math.round(d)}),PAR=NINE.reduce((a,h)=>a+h.par,0);","const YDS=[];let PAR=0;yards();")
sub("const COURSE='Seaside, bi',riseTo=","let COURSE='Seaside, bi';const riseTo=")
sub("function newRound(){const r=mem.cn||0;mem.co={i:0,sc:[],st:[],pin:NINE.map((_,i)=>(r*3+i*5+i*i)%4),at:null};save()}","function newRound(){const r=recN()||0;mem[coKey()]={i:0,sc:[],st:[],pin:NINE.map((_,i)=>(r*3+i*5+i*i+cSeed())%4),at:null};save()}")
sub("function enterCourse(){day=null;wkOn=false;initC();","function enterCourse(c){day=null;wkOn=false;if(c)setCourse(c);initC();")
sub("if(!mem.co||mem.co.i>8||mem.co.end)newRound();goHole(mem.co.i)}","{const r=()=>mem[coKey()];if(!r()||r().i>8||r().end)newRound();goHole(r().i)}}")
sub("else if(c.i>8){mem.cn=(mem.cn||0)+1;hole.best=!mem.cb||T<mem.cb;if(hole.best)mem.cb=T;mem.cr=(mem.cr||[]).concat([T]).slice(-20)}","else if(c.i>8){recAdd(T)}")
sub("${mem.cb?`<br>Best round ${mem.cb} (${toPar(mem.cb-PAR)}), ${mem.cn} played`:''}","${recB()?`<br>Best round ${recB()} (${toPar(recB()-PAR)}), ${recN()} played`:''}")
sub(":end?'':'Nine holes by the sea. Fewest shots wins.'}",":end?'':COURSES[CO].blurb}")
sub("const rd=()=>wkOn&&mem.wk?mem.wk.co:day?day.co:mem.co","const rd=()=>wkOn&&wkS()?wkS().co:day?day.co:mem[coKey()]")
sub("function enterDay(){initC();if(!C3.ok)return enterCourse();","function enterDay(){setCourse('sea');initC();if(!C3.ok)return enterCourse('sea');")
sub("function wkState(){const n=wkNum();if(!mem.wk||mem.wk.n!=n){mem.wk={n,co:null,best:0,bsc:null,r:0};save()}return mem.wk}","function wkState(){const n=wkNum(),k=wkKey();if(!mem[k]||mem[k].n!=n){mem[k]={n,co:null,best:0,bsc:null,r:0};save()}return mem[k]}")
sub("pin:NINE.map((_,i)=>(w.n*7+i*5+i*i)%4)","pin:NINE.map((_,i)=>(w.n*7+i*5+i*i+cSeed())%4)")
sub("function enterWeekly(){day=null;initC();","function enterWeekly(c){day=null;if(c)setCourse(c);initC();")
sub("function wkDone(T,c){const w=mem.wk;","function wkDone(T,c){const w=wkS();")
sub("function wkCard(c,done,T){const w=mem.wk,sc=$('sc9');","function wkCard(c,done,T){const w=wkS(),sc=$('sc9');")
sub("Same pins for everyone, no wind. ${wkLeft(w.n)}.","${COURSES[CO].wk[0].toUpperCase()+COURSES[CO].wk.slice(1)}. ${wkLeft(w.n)}.")
sub("const blow=()=>{if(day)return dayWind();","const blow=()=>{if(day)return dayWind();if(wkOn&&onLinks())return wkWind();")
# the leaderboards: a tab for each course's weekly board, and the 10-ball challenge
sub("let lbV={tab:'w',ten:0,from:null,rows:null,status:''};","let lbV={tab:'w',co:'sea',ten:0,from:null,rows:null,status:''};")
sub("const boardOf=()=>lbV.tab=='w'?'w'+wkNum():'t'+lbV.ten;","const boardOf=()=>lbV.tab=='w'?wkBoard(lbV.co,wkNum()):'t'+lbV.ten;")
sub("async function openLB(tab){shut();if(tab)lbV.tab=tab;","async function openLB(tab){shut();if(tab){lbV.tab=tab;if(tab=='w')lbV.co=COS().includes(CO)?CO:'sea'}")
sub("const d=w?q.s-PAR:0;","const d=w?q.s-parOf(lbV.co):0;")
sub('<nav><button data-a="lb-w" aria-pressed="${w}">${COURSE}</button><button data-a="lb-t" aria-pressed="${!w}">10-ball challenge</button></nav>',
    '<nav class="cos">${COS().map(c=>`<button data-a="lb-c-${c}" aria-pressed="${w&&lbV.co==c}">${COURSES[c].s}</button>`).join(\'\')}<button data-a="lb-t" aria-pressed="${!w}">10-ball</button></nav>')
sub("Nine holes, same pins for everyone, no wind. ${wkLeft(n)}.","${COURSES[lbV.co].n}: nine holes, ${COURSES[lbV.co].wk}. ${wkLeft(n)}.")
sub("const d=v-NINE[k].par;","const d=v-COURSES[lbV.co].h[k].par;")
sub("<tr><th>Hole</th>${NINE.map((_,k)=>`<th>${k+1}</th>`).join('')}<th>Out</th></tr><tr><td>Par</td>${NINE.map(h=>`<td>${h.par}</td>`).join('')}<td>${PAR}</td></tr><tr class=\"you\"><td>Score</td>${NINE.map((_,k)=>cell(+s[k],k)).join('')}<td><b>${q.s}</b></td></tr></table>",
    "<tr><th>Hole</th>${COURSES[lbV.co].h.map((_,k)=>`<th>${k+1}</th>`).join('')}<th>Out</th></tr><tr><td>Par</td>${COURSES[lbV.co].h.map(h=>`<td>${h.par}</td>`).join('')}<td>${parOf(lbV.co)}</td></tr><tr class=\"you\"><td>Score</td>${COURSES[lbV.co].h.map((_,k)=>cell(+s[k],k)).join('')}<td><b>${q.s}</b></td></tr></table>")
sub("`<h3>${w?'Weekly challenge · '+COURSE:","`<h3>${w?'Weekly challenge · '+COURSES[lbV.co].n:")
sub("<span>${w?`${q.s} (${parTxt(q.s-PAR)})`:q.s+' pts'}</span>","<span>${w?`${q.s} (${parTxt(q.s-parOf(lbV.co))})`:q.s+' pts'}</span>")
sub("const w=k=='w',q=w?mem.wk&&mem.wk.last:lastTen;","const w=k=='w',q=w?wkS()&&wkS().last:lastTen;")
sub("const q=w?mem.wk.last:lastTen;","const q=w?wkS().last:lastTen;")
sub("b:'w'+mem.wk.n,","b:wkBoard(CO,wkS().n),")
sub("lbV.tab=w?'w':'t';","lbV.tab=w?'w':'t';if(w)lbV.co=CO;")
sub("if(a=='lb'){lbV.tab='w';openLB();return 1}","if(a=='lb'){lbV.tab='w';lbV.co=CO;openLB();return 1}")
sub("if(a=='lb-w'||a=='lb-t'){lbV.tab=a.slice(3);openLB();return 1}","if(a=='lb-t'){lbV.tab='t';openLB();return 1}if(a.startsWith('lb-c-')){lbV.tab='w';lbV.co=a.slice(5);openLB();return 1}\n  if(a.startsWith('cp-')){const[,m,c]=a.split('-');delete sc.dataset.lb;sc.hidden=true;if(hole)leaveHole();m=='w'?enterWeekly(c):enterCourse(c);return 1}")
sub("if(lbV.tab=='w'){if(!(wkOn&&hole))enterWeekly()}","if(lbV.tab=='w'){if(!(wkOn&&hole&&CO==lbV.co)){if(hole)leaveHole();enterWeekly(lbV.co)}}")
sub("const c=wkOn&&mem.wk&&mem.wk.co||mem.co;","const c=wkOn&&wkS()&&wkS().co||mem[coKey()];")
# the menu: 9 holes and Weekly challenge first ask which course
sub("if(b.dataset.g=='week'){if(hole)leaveHole();return enterWeekly()}","if(b.dataset.g=='week'||b.dataset.g=='nine')return pickCourse(b.dataset.g=='week'?'w':'n');")
sub("#sc9 nav.sub button{min-height:32px;font-size:14px}","#sc9 nav.sub button{min-height:32px;font-size:14px}\n#sc9 nav.cos{flex-wrap:wrap}#sc9 nav.cos button{flex:1 1 22%;padding:0 6px}\n#sc9 .cps{display:flex;flex-direction:column;gap:8px;margin:0 12px 6px}#sc9 .cp{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:3px;width:100%;min-height:58px;padding:8px 14px;text-align:left;border-radius:var(--r)}#sc9 .cp b{font:700 21px/1.05 Flush,sans-serif;font-stretch:74%}#sc9 .cp small{font-size:14px;font-stretch:88%;color:#15203fbf}")
# white rocks: a hole drawn with wr:1 has chalk-white cliffs and rocks (the White Rocks at Portrush); every other hole is unchanged
sub("uniform float map,sun,lk;","uniform float map,sun,lk,wr;")
sub("'fr cam m v S F M N Q map sun box far sh sw cp ps pnw bnd lk PT'","'fr cam m v S F M N Q map sun box far sh sw cp ps pnw bnd lk PT wr'")
sub("g.uniform1f(U.lk,K.lk?1:0);","g.uniform1f(U.lk,K.lk?1:0);g.uniform1f(U.wr,K.d.wr?1:0);")
sub("vec3 ro=mix(vec3(.455,.335,.270),vec3(.870,.690,.520),clamp(ly,0.,1.));","vec3 ro=mix(vec3(.455,.335,.270),vec3(.870,.690,.520),clamp(ly,0.,1.));ro=mix(ro,vec3(.93,.92,.88)*(.9+.2*R1.r),wr);")
sub("vec3 ro=mix(vec3(.455,.335,.270),vec3(.850,.675,.510),clamp(.5+.34*sin(ht*1.75+R1.g*2.6+hx*.028)+R1.r*.55,0.,1.));","vec3 ro=mix(vec3(.455,.335,.270),vec3(.850,.675,.510),clamp(.5+.34*sin(ht*1.75+R1.g*2.6+hx*.028)+R1.r*.55,0.,1.));ro=mix(ro,vec3(.93,.92,.88)*(.9+.2*R1.r),wr);")
open('/home/claude/w/index.html','w').write(s);print('ok',len(s))
