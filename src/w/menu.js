// ---------- main menu: every mode starts here, and the Menu button in the corner brings you back
{const P=document.documentElement,H=$('home'),S=$('sheet'),M=$('menu'),G=g=>{const b=$('go').querySelector('[data-g='+g+']');if(b)b.click()};
 for(const k of['play','opt'])$(k).classList.add('gone');
 // on the range the 10-ball button is a way to change mode, so it lives in the menu now; New challenge and the rest stay
 const mh=()=>{const m=$('mode'),f=$('flag');m.classList.toggle('mh',!hole&&m.textContent=='10-ball challenge');
   // with Play and Options gone, whichever button ends the row gets the round corner
   requestAnimationFrame(()=>{const sm=getComputedStyle(m).display!='none',sf=getComputedStyle(f).display!='none';m.classList.toggle('solo',sm&&!sf);f.classList.toggle('solo',sf&&!sm)})};
 for(const k of['mode','flag'])new MutationObserver(mh).observe($(k),{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['hidden','class']});addEventListener('pointerup',mh);mh();
 const live=()=>{const c=mem.co;return c&&!c.end&&c.i<=8&&(c.i>0||c.at)?c:null};
 const sheet=o=>{S.hidden=!o;M.setAttribute('aria-expanded',!!o)};
 window.openHome=()=>{if(st=='fly'||swing)return;shut();sheet(0);$('set').hidden=true;
   if(hole){if(hole.co)save();leaveHole()}else if(test&&!test.done)$('mode').click();
   const c=live(),b=H.querySelector('[data-h=cont]');b.hidden=!c;if(c)b.querySelector('small').textContent=`Hole ${c.i+1} of 9, ${COURSE}`;
   H.hidden=false;P.classList.add('home');mh()};
 const closeHome=window.closeHome=()=>{H.hidden=true;P.classList.remove('home');$('set').hidden=true};
 H.onclick=e=>{const b=e.target.closest('button');if(!b){$('set').hidden=true;return}const k=b.dataset.h;audio();
   if(k=='opt'){$('set').hidden=!$('set').hidden;return}
   if(k=='lb'){openLB('w');return}
   closeHome();G(k=='cont'?'nine':k)};
 M.onclick=e=>{e.stopPropagation();if(st=='fly'||swing)return;shut();if(!$('set').hidden){$('set').hidden=true;return}sheet(S.hidden)};
 S.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.s;sheet(0);
   if(k=='opt'){const o=$('set').hidden;$('set').hidden=!o;return}if(k=='home')openHome()};
 addEventListener('pointerdown',e=>{if(!S.hidden&&!S.contains(e.target)&&e.target!=M)sheet(0);
   // Options has no button of its own on the playing screen now, so a tap anywhere else closes it, and that tap does nothing more
   const t=$('set');if(!t.hidden&&H.hidden&&!t.contains(e.target)&&!M.contains(e.target)&&!S.contains(e.target)){t.hidden=true;e.stopPropagation();e.preventDefault()}},true);
 $('pvo').addEventListener('click',closeHome,true);
 // first visit plays the preview instead; everyone else opens on the menu
 if(!P.classList.contains('pv'))openHome()}
