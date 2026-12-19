# the three-course flow: picking courses, separate rounds and records, the links weekly round with its fixed wind,
# signing a links card and the leaderboard tabs. Uses the real game code, not the test rig.
import sys,json
sys.path.insert(0,'/home/claude/w')
from rig import page,run
url=page(sys.argv[1] if len(sys.argv)>1 else '/home/claude/w/index.html','/tmp/co_flow.html')
def f(g,er):
  E=g.evaluate;X=lambda js:E("js=>__c.xx(js)",js);ok=[]
  def chk(name,cond,info=''):ok.append(bool(cond));print(('PASS ' if cond else 'FAIL ')+name,info)
  chk('starts on Seaside',X("CO=='sea'&&NINE[0].n=='Lookout'&&PAR==36&&YDS.length==9"),X("[CO,PAR,YDS.join()]"))
  print('courses offered',X("COS().join()"),'| Scottish par',X("parOf('sc')"),'yd',X("ydsOf('sc')"))
  # an old Seaside round in progress stays put
  X("mem.co={i:3,sc:[4,3,5],st:[{f:1,g:1,p:2},{f:0,g:1,p:2},{f:1,g:0,p:2}],pin:[0,1,2,3,0,1,2,3,0],at:null};mem.cb=37;mem.cn=4;save()")
  X("pickCourse('n')");html=X("$('sc9').innerHTML")
  chk('picker lists the courses',('Seaside, bi' in html) and ('cp-n-sc' in html) and ('Through 3' in html),html[:300])
  X("document.querySelector('[data-a=\"cp-n-sc\"]').click()");g.wait_for_timeout(1500)
  chk('Scottish round starts',X("CO=='sc'&&K.lk&&hole.co&&hole.i==0&&!!mem.co_sc&&mem.co.i==3"),X("[CO,K&&K.lk,$('side').textContent,JSON.stringify(mem.co_sc&&mem.co_sc.pin)]"))
  chk('Seaside round untouched',X("mem.co.sc.join()=='4,3,5'"))
  # finish the Scottish round
  X("(()=>{const c=rd();c.sc=[4,4,3,5,4,4,3,5,4];c.st=c.sc.map(()=>({f:1,g:1,p:2}));c.i=9;recAdd(36);save();openCard()})()")
  card=X("$('sc9').innerHTML")
  chk('Scottish card and record',('Scottish Links' in card) and X("mem.rec.sc.b==36&&mem.rec.sc.n==1&&mem.cb==37&&mem.cn==4"),card[card.find('<p id'):card.find('<p id')+200])
  # back to Seaside
  X("$('sc9').hidden=true;pickCourse('n')");X("document.querySelector('[data-a=\"cp-n-sea\"]').click()");g.wait_for_timeout(1500)
  chk('Seaside resumes at hole 4',X("CO=='sea'&&!K.lk&&hole.i==3&&NINE[3].n=='Cape'"),X("[CO,hole.i,$('side').textContent]"))
  # the weekly challenge on the Scottish course: its own state, a fixed wind
  X("pickCourse('w')");wh=X("$('sc9').innerHTML");chk('weekly picker',('cp-w-sc' in wh) and ('weekly round and leaderboard' in wh))
  X("document.querySelector('[data-a=\"cp-w-sc\"]').click()");g.wait_for_timeout(1500)
  w1=X("[CO,wkOn,!!mem.wk_sc,mem.wk&&mem.wk.n,hw.map(v=>+v.toFixed(3)).join(),$('kmh').textContent,$('wind').hidden,JSON.stringify(hole.wb)]")
  chk('links weekly has a fixed wind',X("wkOn&&CO=='sc'&&Math.hypot(...hw)>3"),w1)
  X("leaveHole();enterWeekly('sc')");g.wait_for_timeout(1200)
  w2=X("[hw.map(v=>+v.toFixed(3)).join(),JSON.stringify(hole.wb)]")
  chk('same wind again',w1[4]==w2[0],str(w2))
  # finish and sign it: the card goes to the Scottish board for this week
  X("(()=>{const c=rd();c.sc=[5,4,3,5,4,4,3,5,4];c.i=9;wkDone(37,c);save()})()")
  X("signSheet('w')");X("$('sgi').value='Tester'")
  E("async()=>{await __c.xx('signIt()')}");g.wait_for_timeout(2500)
  last=X("JSON.stringify(mem.lbl&&mem.lbl.slice(-1)[0])")
  chk('card on the Scottish board',X("mem.lbl.slice(-1)[0].b=='wsc'+wkNum()&&mem.lbl.slice(-1)[0].s==37"),last)
  lb=X("$('sc9').innerHTML");chk('leaderboard shows course tabs',('lb-c-sea' in lb) and ('lb-c-sc' in lb) and ('Tester' in lb),lb[:400])
  X("document.querySelector('[data-a=\"lb-c-sea\"]').click()");g.wait_for_timeout(1500);lb2=X("$('sc9').innerHTML")
  chk('Seaside tab has no Scottish card',('Tester' not in lb2) and ('Weekly challenge' in lb2))
  # Hole of the Day always plays on Seaside
  X("$('sc9').hidden=true;leaveHole();setCourse('sc');enterDay()");g.wait_for_timeout(1500)
  chk('Hole of the Day on Seaside',X("CO=='sea'&&!!day&&!K.lk"),X("[CO,day&&day.i,K.d.n]"))
  print('errors so far',er)
  print('ALL PASS' if all(ok) else 'SOME FAILED')
run(f,url,390,780,1)
