# what the links wind does to a shot: 7-iron and driver, head, tail and cross, at the calmest and strongest gusts
import sys
sys.path.insert(0,'/home/claude/w')
from rig import page,run
url=page('/home/claude/w/index.html','/tmp/lk_t.html')
def f(g,er):
  E=g.evaluate
  E("__lk.go('flat',1)")
  print('wind m/s (km/h) | 7-iron head / tail / cross-left (carry, side yd) | driver head / tail')
  for v in (0,3.4,7,10.5,13.6):
    r=[]
    for c,z in (('iron',60),('dr',0)):
      E(f"__lk.at(0,{z},[0,{z}+300])")
      for w in ([0,-v],[0,v],[v,0]) if c=='iron' else ([0,-v],[0,v]):
        s=E(f"__lk.shot('{c}','',1,{{w:[{w[0]},{w[1]}]}})");r.append('%d/%d%s'%(round(s['carry']),round(s['total']),'' if w[0]==0 else ' side %.0f'%s['x']))
    print('%5.1f (%2d) | %s'%(v,round(v*3.6),' | '.join(r)))
run(f,url)
