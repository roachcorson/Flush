// ---------- captions: a line of banter after a shot that earned one. Shown in the big see-through text, never on a holed ball,
// at most one every few shots, and Options can turn them off
let QD0=0,qGap=9;
function quip(s,d1,d0){qGap++;if(mem.noquip||!s||s.putt||s.holed||s.shank||qGap<4)return;
  let t='';const L=Math.abs(s.side||0);
  if(cl=='dr'&&!s.ty&&s.flush&&!s.wet&&!s.ob&&!s.tree&&L<=6&&s.total>=FULL.dr*.95)t='P*SS MISSILE!';
  else if(s.ty=='_c'&&d0>0&&s.total>d0+3&&d1>=Math.max(5,d0*.3))t='Too much chilli on that chip!';
  else if(s.flush&&s.ty!='_c'&&s.ty!='_f'&&s.total>40&&L>=Math.max(12,s.total*.08)&&Math.random()<.5)t='Good connection, wrong direction!';
  if(!t)return;qGap=0;flash(t,350)}
{const row=$('qset'),sync=()=>{for(const x of row.children)x.setAttribute('aria-pressed',+x.dataset.v==(mem.noquip?0:1))};row.onclick=e=>{const v=e.target.dataset.v;if(v==null)return;mem.noquip=v=='0'?1:0;save();sync()};sync()}
