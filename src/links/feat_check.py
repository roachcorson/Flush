import sys,json
sys.path.insert(0,'/home/claude/w')
from rig import page,run
D=json.load(open('/home/claude/links/_feat.json'))
url=page('/home/claude/w/index.html','/tmp/feat.html')
def f(g,er):
  E=g.evaluate;X=lambda js:E("js=>__c.xx(js)",js)
  E("d=>{__lk.holes.T=d}",D);print('load',E("__lk.go('T',1)"),X("String(C3.err||'no err')"))
  Y=0.9144
  for (x,z) in [(-29,100),(-31,100),(-40,100),(0,199.5),(0,192),(0,206),(0,188),(22,380),(26,380),(30,250)]:
    print((x,z),X(f"[surfC({x}*YD,{z}*YD),obIn({x}*YD,{z}*YD),+HK({x}*YD,{z}*YD).toFixed(2),+seaS({x}*YD,{z}*YD).toFixed(2)]"))
  print('sprites',X("JSON.stringify(K.tr.filter(t=>t.s>=9).map(t=>t.s).reduce((a,s)=>(a[s]=(a[s]||0)+1,a),{}))"))
  # a drive hooked left must be out of bounds, one onto the road plays from the road
  E("__lk.at(0,0,[-60,240])");print('hook left:',json.dumps(E("__lk.shot('dr','',1)")))
  E("__lk.at(0,300,[24,385])");print('onto road:',json.dumps(E("__lk.shot('wedge','',.75)")))
  E("__lk.at(0,120,[0,200])");print('into burn:',json.dumps(E("__lk.shot('wedge','',.8)")))
  X("document.documentElement.classList.add('notips')")
  for li in (0,1):
    E("v=>__c.gfx(v)",li);E("__lk.go('T',1)")
    g.wait_for_timeout(2300);g.screenshot(path=f'/tmp/feat_tee_l{li}.png')
    E("__lk.at(-6,160,[0,300])");g.wait_for_timeout(2300);g.screenshot(path=f'/tmp/feat_burn_l{li}.png')
    E("__lk.at(-2,300,[20,390])");g.wait_for_timeout(2300);g.screenshot(path=f'/tmp/feat_road_l{li}.png')
    X("openHoleMap()");g.wait_for_timeout(2300);g.screenshot(path=f'/tmp/feat_map_l{li}.png')
run(f,url,390,780,2)
