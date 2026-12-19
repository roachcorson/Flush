# carry and roll on the flat test hole: Seaside turf (lk 0) next to links turf (lk 1), same shots
import sys
sys.path.insert(0,'/home/claude/w')
from rig import page,run
url=page('/home/claude/w/index.html','/tmp/lk_t.html')
SHOTS=[('dr','',1,0,0),('w5','',1,0,0),('i5','',1,0,40),('iron','',1,0,60),('i9','',1,0,80),('w50','',1,0,100),('wedge','',1,0,120),('iron','_k',1,0,60),('wedge','',.6,0,120)]
def f(g,er):
  E=g.evaluate;X=lambda js:E("js=>__c.xx(js)",js)
  out={}
  for lk in (0,1):
    E(f"__lk.go('flat',{lk})");rows=[]
    for (c,t,L,x,z) in SHOTS:
      E(f"__lk.at({x},{z},[0,{z}+300])");rows.append(E(f"__lk.shot('{c}','{t}',{L})"))
    for tr in (0,.5,1):
      for c in ('w50','wedge'):
        E("__lk.at(0,200,[0,500])");rows.append(E(f"__lk.shot('{c}','_c',.6,{{traj:{tr}}})"))
    # into the green from the fairway
    for (c,t,L,z) in [('iron','',1,560-158),('i9','',1,560-142),('w50','',1,560-128),('wedge','',1,560-104)]:
      E(f"__lk.at(0,{z})");rows.append(E(f"__lk.shot('{c}','{t}',{L})"))
    out[lk]=rows
  names=[c+t+('' if L==1 else ' %.1f'%L) for (c,t,L,x,z) in SHOTS]+[c+'_c'+str(tr) for tr in (0,.5,1) for c in ('w50','wedge')]+['to green '+c for c in ('7i','9i','50','58')]
  print('%-16s %26s %26s'%('shot','Seaside carry/total/roll','links carry/total/roll'))
  for n,a,b in zip(names,out[0],out[1]):
    print('%-16s %8.1f %7.1f %6.1f %-8s %8.1f %7.1f %6.1f %-8s x%.1f'%(n,a['carry'],a['total'],a['roll'],a['ends'],b['carry'],b['total'],b['roll'],b['ends'],(b['roll']/a['roll']) if a['roll']>0.3 else 0))
run(f,url)
