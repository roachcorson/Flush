// Flush UI, Canvas side: font, plate colours, power meter, and the small unit after the wind.
// The game calls lookChanged() after it switches the look; the observer covers any other way of switching.
{const root=document.documentElement,k=$('kmh');let on=root.classList.contains('ui2');
// canvas text: swap the old condensed face for ours (looked up once per font string)
const P_=CanvasRenderingContext2D.prototype,fd=Object.getOwnPropertyDescriptor(P_,'font'),seen=new Map;
Object.defineProperty(X,'font',{configurable:true,get(){return fd.get.call(this)},set(v){let o=v;if(on&&(o=seen.get(v))===undefined){o=v.includes('"Barlow Condensed"')?'condensed '+v.replace('"Barlow Condensed"','Flush'):v;if(seen.size>300)seen.clear();seen.set(v,o)}fd.set.call(this,o)}});
// the small tags on the map and over the ball are part of the UI, so they wear navy (signs out on the range do not)
if(X.roundRect){const rr=P_.roundRect;X.roundRect=function(x,y,w,h,r){rr.call(this,x,y,w,h,on&&(r===6||r===8)?4:r);if(on&&(r===6||r===8)){const f=this.fillStyle;if(f=='#12352f'||f.startsWith&&f.startsWith('rgba(18, 53, 47'))this.fillStyle='#15203feb';else if(f=='#e8401f')this.fillStyle='#b3202f'}}}
// wind: number big, unit small; plain text again in the classic look
const unit=()=>{if(!on){if(k.firstElementChild)k.textContent=k.textContent;return}const m=!k.firstElementChild&&/^(\S+)( .+)$/.exec(k.textContent);if(m)k.innerHTML=m[1]+'<small>'+m[2]+'</small>'};
new MutationObserver(unit).observe(k,{childList:true});
window.lookChanged=()=>{on=root.classList.contains('ui2');unit()};new MutationObserver(window.lookChanged).observe(root,{attributes:true,attributeFilter:['class']});unit();
// power meter: same place, size, colours-by-power and faintness, drawn as a ruled scale
const old=meter,tick=[.1,.2,.3,.4,.6,.7,.8,.9];
meter=function(F,p,now){if(!on)return old(F,p,now);
  const x=-(H<560?74:clamp(W/2-55,100,150)),w=15,h=F*1.1,y=v=>F*Math.min(1.1,v),base=X.globalAlpha,lv=swing||st=='fly'?1:.66,pm=cl=='putter'&&hole,box=r=>{X.beginPath();X.roundRect?X.roundRect(x-w,-2,w*2,h+4,r):X.rect(x-w,-2,w*2,h+4)};p=Math.min(1.1,p);
  X.save();box(5);X.globalAlpha=base*.2*lv;X.fillStyle='#0c142b';X.fill();
  X.save();X.clip();X.globalAlpha=base*.38*lv;X.fillStyle='#f4513a';X.fillRect(x-w,F,w*2,h);
  if(p>.004){const g=X.createLinearGradient(0,0,0,h);g.addColorStop(0,'#83c169');g.addColorStop(.5,'#c9d36b');g.addColorStop(.76,'#ffcf7d');g.addColorStop(.9,'#ff9a4d');g.addColorStop(1,'#f4513a');X.globalAlpha=base*.5;X.fillStyle=g;X.fillRect(x-w,-2,w*2,y(p)+2);X.globalAlpha=base*.92;X.fillStyle='#fff';X.fillRect(x-w,y(p)-1.5,w*2,3)}
  X.restore();
  // ruling: short ticks on the edge that faces the ball, full rules at the named marks
  X.globalAlpha=base*.5*lv;X.fillStyle='#fff4e0';X.beginPath();for(const k of tick)X.rect(x+w-7,y(k)-.5,6,1);for(const k of pm?[1]:[.5,.75,1])X.rect(x-w+1,y(k)-.6,w*2-2,1.2);X.fill();
  X.globalAlpha=base*.4*lv;box(5);X.strokeStyle='#fff4e0';X.lineWidth=1.2;X.stroke();
  X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';X.font='700 16px "Barlow Condensed",sans-serif';X.strokeStyle='#0a1a14';X.fillStyle='#fff4e0';
  for(const[k,t]of[[.5,'Half'],[.75,'3/4'],[1,'Full']]){if(pm&&k<1)continue;const yy=y(k)-9.5;X.globalAlpha=base*.55*lv;X.lineWidth=2.6;X.strokeText(t,x,yy,w*2-4);X.globalAlpha=base*(lv<1?.8:.97);X.fillText(t,x,yy,w*2-4)}
  const more=p>1.004?Math.round(reach(p)-reach(1)):0;if(more){const t='+'+more+(pm?' ft':' yd');X.font='700 22px "Barlow Condensed",sans-serif';X.globalAlpha=base;X.strokeStyle='#0a1a14cc';X.lineWidth=4;X.strokeText(t,x,-17);X.fillStyle='#ff9a80';X.fillText(t,x,-17)}
  if(mem.diff<1.4){const goal=hole?goalD()/(cl=='putter'?FT:YD):0,hc=hole&&hole.co&&cl!='putter',L0=hc?need():hole?0:toFlag(),far=hole&&!hc?reach(1.1)<goal:L0>1.1,a=far?h:y(hole&&!hc?pull(goal):L0),q=x+w+2;
    X.globalAlpha=base*.94;X.beginPath();X.moveTo(q-2,a);X.lineTo(q+14,a-8.5);X.lineTo(q+14,a+8.5);X.closePath();X.fillStyle=far?'#15203f':'#e8331a';X.fill();X.strokeStyle=far?'#f4513a':'#fff4e0';X.lineWidth=1.6;X.stroke()}
  X.restore()};
}
