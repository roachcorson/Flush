import sys
sys.path.insert(0,'/home/claude/w')
from rig import page,run
url=page('/home/claude/w/index.html','/tmp/lk_t.html')
def f(g,er):
  E=g.evaluate;X=lambda js:E("js=>__c.xx(js)",js)
  for lite in (0,1):
    E("v=>__c.gfx(v)",lite)
    r=[]
    for i in range(9):
      v=E(f"__c.go({i})");E("__c.play()");b=E("__c.bench(6)");r.append((i+1,v,b['ground'],len(X('K.tr'))))
    v=E("__lk.go('lab',1)");b=E("__c.bench(6)");r.append(('lab',v,b['ground'],len(X('K.tr'))))
    v=E("__lk.go('flat',1)");b=E("__c.bench(6)");r.append(('flat',v,b['ground'],len(X('K.tr'))))
    print('Light' if lite else 'Full', ' | '.join('%s: %s verts, %sms, %s sprites'%x for x in r))
run(f,url)
