// ---------- the lighthouse across the water from the range: a white shingled tower with a red lantern, standing on the far shore past the water
const LH_=[null,null];
function lightPic(n){if(LH_[n])return LH_[n];const s=6,c=mk(150*s,62*s),g=c.getContext('2d');g.scale(s,s);const poly=(f,...p)=>{g.fillStyle=f;g.beginPath();for(let i=0;i<p.length;i+=2)i?g.lineTo(p[i],p[i+1]):g.moveTo(p[i],p[i+1]);g.fill()},grad=(x0,x1,...k)=>{const l=g.createLinearGradient(x0,0,x1,0);k.forEach((q,i)=>l.addColorStop(i/(k.length-1),q));return l},by=51;
  // the tower: eight sides, light from the right
  const tx=64,T=15,w0=6.4,w1=3.5;poly(grad(tx-w0,tx+w0,'#b3a9ad','#d9cfcc','#fffaf0','#fff6e6','#f3dfc6'),tx-w0,by,tx-w1,T,tx+w1,T,tx+w0,by);
  g.strokeStyle='#8f858a3c';g.lineWidth=.28;for(let y=T+2;y<by;y+=1.9){const w=w1+(w0-w1)*(y-T)/(by-T);g.beginPath();g.moveTo(tx-w,y);g.lineTo(tx+w,y);g.stroke()}for(const k of[-.42,.38]){g.beginPath();g.moveTo(tx+w0*k,by);g.lineTo(tx+w1*k,T);g.stroke()}
  for(const[y,r]of[[22,1],[32,1.15]]){g.fillStyle='#a8382f';g.fillRect(tx-r-.5,y-.9,2*r+1,1);g.fillStyle='#46586a';g.fillRect(tx-r,y,2*r,2.9)}g.fillStyle='#8e3a30';g.fillRect(tx-1.5,by-4.8,3,4.8);
  // gallery, rail, lantern, cap
  poly('#8e2f29',tx-w1-.4,T,tx-w1-1.9,T-1.5,tx+w1+1.9,T-1.5,tx+w1+.4,T);g.fillStyle='#c4402f';g.fillRect(tx-w1-2.1,T-2,2*w1+4.2,.9);g.strokeStyle='#8e2f29';g.lineWidth=.35;for(let i=0;i<=8;i++){const x=tx-w1-1.8+(2*w1+3.6)*i/8;g.beginPath();g.moveTo(x,T-2);g.lineTo(x,T-4.1);g.stroke()}g.beginPath();g.moveTo(tx-w1-1.9,T-4.1);g.lineTo(tx+w1+1.9,T-4.1);g.stroke();
  g.fillStyle='#ffe7ae';g.fillRect(tx-2.4,T-7.4,4.8,5.5);g.fillStyle='#b8392d';for(const x of[-2.6,-.9,.6,2.1])g.fillRect(tx+x,T-7.6,.5,5.8);g.fillRect(tx-2.6,T-3,5.2,1.2);poly(grad(tx-4,tx+4,'#8e2a26','#c8412f','#e0583f'),tx-3.6,T-7.3,tx-1.6,T-10,tx,T-11,tx+1.6,T-10,tx+3.6,T-7.3);oval(g,tx,T-11.4,.75,.75,'#c8412f');
  // evening haze by day, moonlit dusk by night with the windows lit
  g.globalCompositeOperation='source-atop';if(!n){const l=g.createLinearGradient(0,0,0,60);l.addColorStop(0,'#eab08c3a');l.addColorStop(1,'#c9918a96');g.fillStyle=l;g.fillRect(0,0,150,62)}else{g.fillStyle='#101d3fb4';g.fillRect(0,0,150,62);g.globalCompositeOperation='source-over';g.fillStyle='#ffd68a';g.fillRect(tx-1.15,32,2.3,2.9);g.fillStyle='#fff6d8';g.fillRect(tx-2.1,T-7.2,4.2,4.4)}
  // keep it crisp when it is drawn small
  let o=c;for(let w=Math.max(60,Math.ceil(150*LS()*D));o.width>w*2;){const d=mk(o.width/2,o.height/2),q=d.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(o,0,0,d.width,d.height);o=d}return LH_[n]=o}
const LS=()=>clamp(H/900,.62,1.05)*.62,LB=H_=>H_*.0185,LX=px=>px+130+W*(W>H?.335:.395);
let lkey='';function lightR(px,hy){const k=W+'x'+H+'x'+D;if(k!=lkey){lkey=k;LH_[0]=LH_[1]=null}const s=LS(),x=LX(px);if(x<-90||x>W+90)return;X.drawImage(lightPic(nite()?1:0),x-64*s,hy-LB(H)-51*s,150*s,62*s)}
// the lamp by night: it turns once every eight seconds, two faint beams sweeping the dark and a soft flash when it faces you
function beamR(px,hy,now){if(!nite())return;const s=LS(),x=LX(px),y=hy-LB(H)-40.9*s;if(x<-200||x>W+200)return;const a=calm?1.1:now/8000*6.2832,c=Math.cos(a),f=Math.pow(Math.max(0,Math.abs(Math.sin(a))),26);
  if(!calm&&!mem.lite){X.globalCompositeOperation='lighter';for(const d of[1,-1]){const L=d*c*Math.min(W,H)*.42;if(Math.abs(L)<6)continue;const g=X.createLinearGradient(x,0,x+L,0),al=.30*Math.min(1,Math.abs(c)*1.4);g.addColorStop(0,`rgba(255,240,200,${al})`);g.addColorStop(.35,`rgba(255,236,190,${al*.35})`);g.addColorStop(1,'rgba(255,236,190,0)');X.fillStyle=g;const w=Math.abs(L)*.045;X.beginPath();X.moveTo(x,y-.9);X.lineTo(x+L,y-w);X.lineTo(x+L,y+w);X.lineTo(x,y+.9);X.fill()}X.globalCompositeOperation='source-over'}
  glow(x,y,(9+20*f)*s,.55+.4*f)}
