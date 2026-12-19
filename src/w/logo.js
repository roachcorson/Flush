// the opening. The word is on screen while the game sets itself up; the shot only streaks through once it is running smoothly,
// so a slow phone sees the same opening as a quick one
{const r=document.documentElement,o=$('intro');let t=0,go=0,skip=0,n=0,last=0,t0=performance.now();
 const end=()=>{if(!go){skip=1;return}clearTimeout(t);r.classList.remove('intro');o.classList.add('out');setTimeout(()=>o.remove(),450);removeEventListener('pointerdown',end,true);removeEventListener('keydown',end,true)},
 start=()=>{go=1;r.classList.remove('load');if(window.PVfirst){removeEventListener('pointerdown',end,true);removeEventListener('keydown',end,true);r.classList.remove('intro');o.remove();return PVgo(1)}if(calm)o.classList.add('still');if(skip)return end();t=setTimeout(end,2000)},
 // two quick frames in a row means it has settled; never wait longer than four seconds
 wait=now=>{if(last&&now-last<70)n++;else n=0;last=now;if(n>=3||performance.now()-t0>4000)start();else requestAnimationFrame(wait)};
 if(document.hidden){r.classList.remove('load','intro');o.remove()}else{addEventListener('pointerdown',end,true);addEventListener('keydown',end,true);requestAnimationFrame(()=>requestAnimationFrame(wait))}}
