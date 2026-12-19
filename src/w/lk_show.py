# pictures for the check-back: the links test hole in Full and Light
import sys
sys.path.insert(0,'/home/claude/w')
from rig import page,run
url=page('/home/claude/w/index.html','/tmp/lk_t.html')
LITE=int(sys.argv[1])
def f(g,er):
  E=g.evaluate;X=lambda js:E("js=>__c.xx(js)",js)
  E("v=>__c.gfx(v)",LITE);X("mem.wind=2")
  E("__lk.go('lab',1)");X("document.documentElement.classList.add('notips')")
  def shot(n,wait=2200):
    g.wait_for_timeout(wait);g.screenshot(path=f'/tmp/show_{n}_l{LITE}.png')
  shot('1_tee')
  X("(()=>{const b=K.bk[0];hole.x=b.at[0]-1;hole.z=b.at[1]-9*YD;hole.strokes=1;hole.tgt=null;setShotC(1)})()");shot('2_short_of_pot')
  X("(()=>{const b=K.bk[0];hole.x=b.at[0]-.3;hole.z=b.at[1]+b.ps*2.9-1.3;hole.strokes=2;hole.tgt=null;setShotC(1)})()");X("document.documentElement.classList.remove('notips');$('panel').classList.remove('off')");shot('3_under_the_face')
  E("__lk.at(-40,180,[0,300])");X("$('panel').classList.remove('off')");shot('4_fescue')
  X("document.documentElement.classList.add('notips')");X("openHoleMap()");shot('5_aerial')
run(f,url,390,780,2)
