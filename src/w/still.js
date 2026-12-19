// ---------- Light graphics: the scene is painted once and kept while the camera is still, so lining up and swinging cost almost nothing
const still={c:null,k:'',n:0,b:null};let cap=false,GP=0,half=false,tickN=0,slowN=0;
// 0 the view is moving, 1 just settled so paint and keep it, 2 reuse it
function stillOn(){if(map||trans>0||shake>.05&&st=='fly')return still.k='',0;const k=[cam.x.toFixed(3),cam.z.toFixed(3),CY.toFixed(3),CH,CB,key,hole?hole.co?'c'+hole.i:hole.pr?'p':'h':'r',hole?hole.x+','+hole.z+','+hole.y0+','+hole.strokes+','+(hole.marks?hole.marks.length:0):target+','+landed.length,fr.x,fr.z,fr.s,st=='down'?1:st=='fly'?2:0,!!grid,nite(),HT.length,C3.hole||'',G3.key||''].join();
  if(k!=still.k){still.k=k;still.n=0;return 0}return ++still.n<2?0:still.n==2||!still.ok?(still.n=2,1):2}
const copyTo=(o,w,h,sy=0)=>{const c=o&&o.width==w&&o.height==h?o:mk(w,h),g=c.getContext('2d');g.clearRect(0,0,w,h);g.drawImage(cv,0,sy,w,h,0,0,w,h);return c};
// the strip where boats pass: what stands in front of them (trees, signs) is found by comparing before and after it was drawn
const strip=()=>{const p=P(0,0,362),hy=H*.36,y=Math.max(0,Math.floor((hy-22)*D)),e=p?Math.ceil((p[1]+8)*D):y;return[y,Math.max(2,e-y)]};
function stripA(){const[y,h]=strip();still.a=copyTo(still.a,cv.width,h,y);still.y=y}
function keepStill(){still.c=copyTo(still.c,cv.width,cv.height);still.ok=true;still.b=null;
  if(!hole&&still.a){const h=still.a.height,c=mk(cv.width,h),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(still.a,0,0);const A=g.getImageData(0,0,c.width,h).data;g.clearRect(0,0,c.width,h);g.drawImage(still.c,0,still.y,c.width,h,0,0,c.width,h);const I=g.getImageData(0,0,c.width,h),B=I.data;for(let i=0;i<B.length;i+=4){const d=Math.abs(A[i]-B[i])+Math.abs(A[i+1]-B[i+1])+Math.abs(A[i+2]-B[i+2]);B[i+3]=d<9?0:Math.min(255,d*9)}g.putImageData(I,0,0);still.b=c}}
// what moves on top of the kept scene
function liveR(now,px,hy){if(!hole){beamR(px,hy,now);boatsR(px,hy);if(still.b)X.drawImage(still.b,0,still.y/D,W,still.b.height/D);for(const i of[4,3,2])flagR(i,now);mower(now);flagR(1,now);flagR(0,now);return}
  if(hole.co)boatsC(now,1);if(grid&&cl=='putter'||grid&&CB<20){GP=2;drawGrid(now);GP=0;if(hole.pr)for(const q of PP)cup(...toV(q.x,q.z));else{const v=pinV();cup(v[0],v[1])}}
  if(hole.pr)PP.map(q=>[toV(q.x,q.z)[1],q]).sort((a,b)=>b[0]-a[0]).forEach(q=>holePin(now,q[1]));else holePin(now)}
// keep the ball flight smooth: sharpness of the ground while moving is traded for speed, and a phone that still can't keep up gets a steady 30 a second
function pace(raw,rest){if(raw>180||raw<=0||rest||half)return;slow=slow?slow*.94+raw*.06:raw;if(st!='fly'||ft<.3){return}if(slow>21&&++slowN>12){slowN=0;const q=mem.lq||.7;if(hole&&hole.co&&q>.46)mem.lq=Math.round((q-.08)*100)/100;else if(slow>27)half=true;slow=0}else if(slow<=21)slowN=Math.max(0,slowN-1)}
