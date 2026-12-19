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
