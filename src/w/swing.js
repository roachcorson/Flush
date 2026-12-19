// ---------- reading the swing: the same swing gives the same numbers, at any length and on any screen
// P: finger samples {x,y,t}, the last one just over the ball line; tx: the moment it crossed; F: a full pull.
// The swing starts at the last turn before the ball, so you can pull too far and ease back. The clock starts once the
// finger is 4% of this pull on its way, worked out between samples.
function readSwing(P,tx,F){const n=P.length-1,sp=i=>{let h=i;while(h>0&&P[i].t-P[h].t<24)h--;return(P[h].y-P[i].y)/Math.max(1,P[i].t-P[h].t)};
  let pk=0;for(let i=n-1;i>0&&P[i].t>tx-600;i--)pk=Math.max(pk,sp(i));
  let b=0,hi=0;for(let i=n-1;i>=0;i--){if(P[i].y>hi){hi=P[i].y;b=i}if(hi-P[i].y>F*.03)break}
  let i=b+1;while(i<n-1&&sp(i)<pk*.35)i++;while(i>b&&sp(i)>pk*.15)i--;
  let y=0,top=i;for(let g=0;g<n;g++)if(P[g].t>=P[i].t-50&&P[g].t<=P[i].t+1&&P[g].y>=y){y=P[g].y;top=g}
  const l=y-Math.max(2,y*.04);let e=n-1;while(e>0&&P[e].y<l)e--;const u=P[e],w=P[e+1],k=u.y>w.y?clamp((u.y-l)/(u.y-w.y),0,1):0;
  return{y,top,pk,ms:Math.max(20,1.08*(tx-u.t-(w.t-u.t)*k))}}
// power on the meter: follows the finger up and back down, and holds once the club is really swinging
function livePull(s,F){const P=s.p,a=P.at(-1);let h=P.length-1;while(h>0&&a.t-P[h].t<32)h--;const v=(P[h].y-a.y)/Math.max(8,a.t-P[h].t);if(v<F*.0024*clamp(s.pw/F,.35,1))s.pw=Math.max(0,a.y)}
const pullNow=now=>{const a=swing.p.at(-1);if(now-a.t>60)swing.pw=Math.max(0,a.y);return swing.pw};
// a finger held still sends nothing, so note that it was still there just before it moves again
function wake(P,t,F){const n=P.length-1,a=P[n];if(t-a.t<30)return;let h=n;while(h>0&&a.t-P[h].t<24)h--;if(n&&Math.abs(P[h].y-a.y)/Math.max(8,a.t-P[h].t)>F*.002)return;P.push({x:a.x,y:a.y,t:t-12})}
// how far from pure it sounds, 0 to 1: heel and toe as before, and now timing too
const offPure=s=>{const t=s.ms==null?0:(s.ch?.3:.6)*(1-Math.exp(-((offBeat(s)/35)**2)));return Math.max(clamp(Math.abs(s.heel)/.2,0,1)*(s.shank?1:.8),t)};
