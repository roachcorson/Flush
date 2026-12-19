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
