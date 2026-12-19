import sys,json
sys.path.insert(0,'/home/claude/w')
from rig import page,run
url=page('/home/claude/w/index.html','/tmp/lk_t.html')
WIND=r"""(function(w){mem.wind=w;const o=[];for(const lk of[0,1]){__lk.go('lab',lk);const b=hole.wb,base=Math.hypot(...hw);
  const rows=[];for(let n=0;n<10;n++){hole.strokes=n;hole.x=0;hole.z=0;setShotC(1);const v=Math.hypot(...hw),a=Math.atan2(hw[0],hw[1]);setShotC(1);const same=Math.hypot(...hw)==v;
   rows.push(Math.round(v*3.6)+(same?'':'!')+'@'+Math.round(((a-(b?b[1]:a))*180/Math.PI)))}
  o.push((lk?'links':'seaside')+` wind setting ${w}: hole wind ${b?Math.round(b[0]*3.6):Math.round(base*3.6)} km/h, widget ${$('wind').hidden?'hidden':$('kmh').textContent}; shots (km/h@degrees off): `+rows.join(' '))}
 return o.join('\n')})"""
FES=r"""(function(){const o=[];__lk.go('lab',1);__lk.at(-40,180,[0,300]);o.push('fescue lie: base '+hole.pct+', auto club '+cl+ty+', target '+(hole.tgt?Math.round(goalD()/YD)+' yd':'flag'));
 const r=[];for(const k of['wedge','w54','w50','i9','iron','i5','i3','hy','w5','dr']){cl=k;ty='';setClub();const p=pctOf(k);const s=__lk.shot(k,'',1);r.push(`${k} -${Math.round(p*100)}% carries ${Math.round(s.carry)} (full ${FULL[k]})`)}o.push(r.join(' | '));
 o.push('lie box text: '+$('lie').textContent.replace(/\s+/g,' '));
 // landing in it: shots from the fairway that come down in the fescue stop quickly
 __lk.at(0,120,[-36,260]);const L=[];for(const k of['iron','i9','w50']){const s=__lk.shot(k,'',1);L.push(`${k} lands ${s.lands}, ends ${s.ends}, roll ${s.roll}`)}o.push('into the fescue: '+L.join(' | '));
 __lk.at(0,120,[0,260]);const F=[];for(const k of['iron','i9','w50']){const s=__lk.shot(k,'',1);F.push(`${k} roll ${s.roll} ${s.ends}`)}o.push('same shots onto the fairway: '+F.join(' | '));
 // the rough between the first cut and the fescue
 let x=0;for(x=0;x>-60;x-=.5)if(surfC(x*YD,180*YD)=='rough')break;__lk.at(x-.5,180,[0,300]);o.push(`links rough at ${x-.5} yd: lie ${hole.lie} -${Math.round(hole.pct*100)}%`);
 let xf=x;for(;xf>-80;xf-=.5)if(surfC(xf*YD,180*YD)=='fescue')break;o.push(`rough is ${Math.abs(xf-x).toFixed(1)} yd wide there before the fescue starts`);
 return o.join('\n')})()"""
def f(g,er):
  E=g.evaluate;X=lambda js:E("js=>__c.xx(js)",js)
  for w in (0,1,2):print(X(WIND+'(%d)'%w))
  print(X(FES))
  # the real flow: a shot that finishes in the fescue, and one in a pot bunker, through the game's own swing and messages
  E("__lk.go('lab',1)");X("mem.wind=0;blow()")
  E("__lk.at(0,120,[-36,260])");X("cl='iron';ty='';setClub()");E("__c.hit(1,0,180,0)");g.wait_for_timeout(300);E("__c.skip()");g.wait_for_timeout(1500)
  for k in range(30):
    if E("__c.st()")=='down':break
    g.wait_for_timeout(300)
  print('after the shot:',X("JSON.stringify([$('big').textContent,$('side').textContent,$('tip').textContent])"))
  X("next()");g.wait_for_timeout(600);print('next shot:',X("JSON.stringify([hole.lie,cl,ty,$('side').textContent,$('tip').textContent])"))
  X("(()=>{const b=K.bk[0];hole.x=b.at[0]-.3;hole.z=b.at[1]+1.1;hole.strokes=2;hole.tgt=null;setShotC(1)})()");print('in a pot:',X("JSON.stringify([hole.lie,cl,ty,$('side').textContent,$('tip').textContent,$('panel').classList.contains('off')])"))
run(f,url)
