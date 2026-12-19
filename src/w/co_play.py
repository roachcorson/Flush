# Play a whole course through the real game (enterCourse + goHole on the course's own nine holes), with a perfect bot and a
# human-ish bot, and measure each hole's mesh and draw time in Full and Light. With --pics, a tee and an aerial picture per hole.
# usage: python3 co_play.py sc|ir [--bots N] [--pics DIR]
import sys,json,os,random
sys.path.insert(0,'/home/claude/w')
from rig import page,run
a=sys.argv[1:];C=a[0];bots=int(a[a.index('--bots')+1]) if '--bots' in a else 6;pics=a[a.index('--pics')+1] if '--pics' in a else None
build=a[a.index('--build')+1] if '--build' in a else '/home/claude/w/index.html'
url=page(build,'/tmp/co_play_%s.html'%C)
STEP=r"""(function(err){setShotC(0);const o={lie:hole.lie,cl:cl+ty,togo:Math.round(toGo()/YD)};if(hole.lie=='green'||cl=='putter')return{...o,putt:1};
 const bk=hole.lie=='sand'&&bkC(hole.x,hole.z);if(bk&&bk.pot&&hole.potO===0){const p=goalP(),a0=Math.atan2(p.x-hole.x,p.z-hole.z);let best=null;for(const da of[30,-30,60,-60,90,-90,120,-120,150,-150,180])for(const[c,t]of[['wedge','_f'],['wedge','']])for(const L of[.6,.85,1]){if(best)break;const s=__lk.shot(c,t,L,{look:da*R});const w=[s.x*YD,s.z*YD];if(bkC(w[0],w[1])!==bk&&s.ends!='water'&&s.ends!='out')best={s,da,c:c+t,L}}hole.tgt=null;if(!best){o.out='TRAPPED';hole.strokes++;return o}o.ends=best.s.ends;o.out='side '+best.da+' '+best.c+' '+best.L;hole.x=best.s.x*YD;hole.z=best.s.z*YD;hole.strokes++;return o}
 let L=Math.min(1.05,need());const e=err||[0,0];L*=1+e[0];const s=__lk.shot(cl,ty,L,{look:e[1]*.017,w:[...wind]});o.ends=s.ends;o.carry=Math.round(s.carry);o.total=Math.round(s.total);
 if(s.ends=='water'||s.ends=='out'){hole.strokes++;o.pen=1}else{hole.x=s.x*YD;hole.z=s.z*YD}hole.strokes++;return o})"""
def f(g,er):
  E=g.evaluate;X=lambda js:E("js=>__c.xx(js)",js)
  print("course",X(f"(enterCourse('{C}'),[CO,COURSE,PAR,YDS.join(' ')])"))
  def play(i,err=None):
    X(f"(()=>{{mem.wind=0;goHole({i});playC();hole.strokes=0;hole.x=0;hole.z=0;hole.tgt=null;wind=[0,0];hw=[0,0]}})()")
    log=[]
    for n in range(12):
      r=X(STEP+"(%s)"%json.dumps(err() if err else None));log.append(r)
      if r.get('putt'):
        d=X("toGo()/FT");return X("hole.strokes")+(1 if d<4 else 2 if d<40 else 3),log
    return 99,log
  rnd=random.Random(11);tot=0;totb=[0]*bots
  for i in range(9):
    s,log=play(i);tot+=s
    hb=[]
    for _ in range(bots):
      sc_,lg=play(i,lambda:[rnd.gauss(0,.06),rnd.gauss(0,3.5)]);hb.append(sc_)
      if sc_>=99:print('   STUCK on hole',i+1,' > '.join(f"{r['lie']}/{r['cl']}:{r.get('ends','putt')}{'('+r['out']+')' if r.get('out') else ''}@{r['togo']}" for r in lg))
    for k,v in enumerate(hb):totb[k]+=v
    par=X(f"NINE[{i}].par");print(f"hole {i+1} {X(f'NINE[{i}].n')} par {par} {X(f'YDS[{i}]')} yd | perfect {s} | human {hb} avg {sum(hb)/len(hb):.2f} | "+' > '.join(f"{r['cl']}:{r.get('ends','putt')}" for r in log))
  print('PERFECT total',tot,'| HUMAN totals',totb,'par',X("PAR"))
  for lite in (0,1):
    E("v=>__c.gfx(v)",lite);r=[]
    for i in range(9):
      X(f"goHole({i});playC()");b=E("__c.bench(3)");r.append((i+1,X("C3.verts"),b['ground']))
    print('Light' if lite else 'Full ',' | '.join('%d: %dk verts %.0fms'%(h,v/1000,m) for h,v,m in r))
  if pics:
    os.makedirs(pics,exist_ok=True);X("document.documentElement.classList.add('notips')");E("v=>__c.gfx(v)",0)
    for i in range(9):
      X(f"(mem.wind=0,goHole({i}),playC())");g.wait_for_timeout(2400);g.screenshot(path=f'{pics}/h{i+1}_tee.png')
      X("openHoleMap()");g.wait_for_timeout(2000);g.screenshot(path=f'{pics}/h{i+1}_map.png')
    print('pictures in',pics)
  print('errors',er)
run(f,url,390,780,2)
