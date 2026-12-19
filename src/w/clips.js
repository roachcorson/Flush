// ---------- recorded sounds: driver, woods and irons, best strike first, and a club rattle from the bag
const CLIP=/*CLIPS*/,CBUF={},CGAIN={dr:[.95,.7,.8],wd:[.95,.92,.95],ir:[.95,.82]},CSET={dr:['dr',1],w5:['wd',.985],hy:['wd',1.035],i3:['ir',.955],i5:['ir',.975],iron:['ir',1],i9:['ir',1.02],w50:['ir',1.035],w54:['ir',1.045],wedge:['ir',1.055]};
// unpacked once, on the first touch, so nothing has to be decoded at the moment of the strike
function loadClips(){if(CBUF.dr||!ac)return;for(const k in CLIP){CBUF[k]=CLIP[k].map(t=>{const r=atob(t),n=r.length>>1,b=ac.createBuffer(1,n,44100),d=b.getChannelData(0);for(let i=0;i<n;i++){const v=r.charCodeAt(2*i)|r.charCodeAt(2*i+1)<<8;d[i]=(v>32767?v-65536:v)/32768}return b});CLIP[k]=null}}
// off is how far from pure, 0 to 1. It picks the clip, then dulls it a little more the worse the strike
function strikePlan(c,off,p,lie){const[k,r0]=CSET[c],t=k=='ir'?off<.25?0:1:off<.12?0:off<.42?1:2,lo=k=='ir'?[0,.25][t]:[0,.12,.42][t],hi=k=='ir'?[.25,1][t]:[.12,.42,1][t],u=clamp((off-lo)/(hi-lo),0,1),j=(Math.random()-.5)*(t?.036:.012);
  let f=t==0?20000-(k=='ir'?9000:5000)*u*u:t==1&&k!='ir'?15000-6000*u:10000-5000*u,g=CGAIN[k][t]*(.2+.8*Math.pow(p,.85))*(1-.2*off);if(lie=='rough'){f=Math.min(f,5200);g*=.78}else if(lie=='first'){f=Math.min(f,12500);g*=.92}
  return{k,t,rate:r0+j,f,g}}
function playClip(b,rate,g,f){const n=ac.createBufferSource(),G=ac.createGain();n.buffer=b;n.playbackRate.value=rate;G.gain.value=g;if(f<19500){const F=ac.createBiquadFilter();F.type='lowpass';F.frequency.value=Math.min(f,ac.sampleRate*.45);F.Q.value=.4;n.connect(F);F.connect(G)}else n.connect(G);G.connect(ac.destination);n.start();return[n,G]}
// full shots off grass use the recordings. Chips, flops and sand keep their own soft sounds
const clipFor=(c,y,lie)=>CBUF.dr&&CSET[c]&&y!='_c'&&y!='_f'&&lie!='sand';
let rat=null,ratN=0;function rattle(){if(!mem.snd)return;audio();if(!ac)return;const go=()=>{loadClips();if(rat)try{rat[1].gain.setTargetAtTime(0,ac.currentTime,.012);rat[0].stop(ac.currentTime+.08)}catch(e){}ratN=(ratN+1+(Math.random()<.4?1:0))%3;rat=playClip(CBUF.rt[ratN],.96+Math.random()*.09,.3,2e4)};if(ac.state=='running')go();else ac.resume().then(go).catch(()=>{})}
