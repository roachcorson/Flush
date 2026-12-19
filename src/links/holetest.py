# Test one links hole drawn in a JSON file, loaded into the test rig as hole 10 (Seaside is never touched).
# usage: python3 holetest.py HOLE.json [--pics] [--lite] [--bot N] [--out DIR]
#   always: builds the hole, reports errors, yardage, mesh size, draw time, the lie along the line of play,
#           and plays it with a "perfect" bot (auto club, exact power) shot by shot.
#   --bot N: also plays it N times with a human-ish bot (power and line errors) and reports the scores.
#   --pics:  phone-size pictures (390x780 at 2x): tee, each aim point, 40 yd short of the green, on the green, aerial.
#   --lite:  pictures in Light graphics as well as Full.
import sys,json,os,math,random
sys.path.insert(0,'/home/claude/w')
from rig import page,run
a=sys.argv[1:];fn=a[0];pics='--pics' in a;lite='--lite' in a
bots=int(a[a.index('--bot')+1]) if '--bot' in a else 0
out=a[a.index('--out')+1] if '--out' in a else '/home/claude/links/pics/'+os.path.splitext(os.path.basename(fn))[0]
os.makedirs(out,exist_ok=True)
D=json.load(open(fn))
url=page('/home/claude/w/index.html','/tmp/ht_%d.html'%os.getpid()) if '--dev' in a else page('/home/claude/links/stable.html','/tmp/ht_%d.html'%os.getpid(),'/home/claude/links/stable_bot.js')
# play one shot the way the game would set it up: auto target, auto club, the power that lands it at the aim point
STEP=r"""(function(err){const o={};setShotC(0);o.lie=hole.lie;o.pct=hole.pct;o.cl=cl+ty;o.tgt=hole.tgt?[+(hole.tgt.x/YD).toFixed(1),+(hole.tgt.z/YD).toFixed(1)]:'flag';
 o.from=[+(hole.x/YD).toFixed(1),+(hole.z/YD).toFixed(1)];o.togo=Math.round(toGo()/YD);
 if(hole.lie=='green'){o.putt=1;return o}
 let L=cl=='putter'?.6:Math.min(1.05,need());if(L>1.04&&cl!='dr'&&cl!='w5')L=1.05;
 const e=err||[0,0];L*=1+e[0];const s=__lk.shot(cl,ty,L,{look:e[1]*.017,w:[...wind]});
 o.L=+L.toFixed(2);o.carry=s.carry;o.total=s.total;o.lands=s.lands;o.ends=s.ends;o.ev=s.ev;o.at=[s.x,s.z];
 // move the ball there the way endShotC does (penalty drop included)
 if(s.ends=='water'||s.ends=='out'){o.pen=1;const sh=__lk.last;hole.strokes++;}
 else{hole.x=s.x*YD;hole.z=s.z*YD}
 hole.strokes++;return o})"""
def play(E,X,err=None,maxn=12):
  E("__lk.go('T',1)");X("hole.strokes=0;hole.x=0;hole.z=0;hole.tgt=null;wind=[0,0];hw=[0,0];mem.wind=0")
  log=[];n=0
  while n<maxn:
    r=X(STEP+"(%s)"%json.dumps(err() if err else None))
    log.append(r)
    if r.get('putt'):
      d=X("toGo()/FT");return log,X("hole.strokes")+(1 if d<4 else 2 if d<40 else 3),d
    n+=1
  return log,99,0
def f(g,er):
  E=g.evaluate;X=lambda js:E("js=>__c.xx(js)",js)
  E("d=>{__lk.holes.T=d}",D)
  # the rig's shot() only reports where it ended; keep a handle for penalties
  v=E("__lk.go('T',1)");print('load: verts',v,'| C3.err',X("String(C3.err||'none')"))
  print('par',D['par'],'| yards',X("YDS[9]"),'| x %.0f..%.0f z %.0f..%.0f (m)'%tuple(X("[K.x0,K.x1,K.z0,K.z1]")),'| pins',X("JSON.stringify(K.pins.map(p=>[+(p.x/YD).toFixed(1),+(p.z/YD).toFixed(1),p.n]))"))
  b=E("__c.bench(4)");print('draw ms (Full)',b)
  print('bunkers',X("JSON.stringify(K.bk.map(b=>[+(b.at[0]/YD).toFixed(1),+(b.at[1]/YD).toFixed(1),b.pot?'pot':'bk',b.d]))"))
  # the lie along the line of play, every 10 yd
  print('line of play (every 10 yd):',X(r"""(()=>{const L=[[0,0],...K.d.rt,[K.d.g.x,K.d.g.z]].map(p=>[p[0]*YD,p[1]*YD]);const o=[];const ab={tee:'T',fairway:'F',first:'1',rough:'r',fescue:'f',sand:'S',green:'G',fringe:'g',water:'W',road:'R'};
    for(let i=1;i<L.length;i++){const A=L[i-1],B=L[i],l=Math.hypot(B[0]-A[0],B[1]-A[1])/YD;for(let d=0;d<l;d+=10){const t=d/l,x=A[0]+(B[0]-A[0])*t,z=A[1]+(B[1]-A[1])*t;o.push(ab[surfC(x,z)]||'?')}o.push('|')}return o.join('')})()"""))
  print('heights: tee %.1f, green %.1f, aim points %s'%(X("HK(0,0)"),X("HK(K.g.x,K.g.z)"),X("JSON.stringify(K.rt.map(p=>+HK(p.x,p.z).toFixed(1)))")))
  log,sc,d=play(E,X)
  print('PERFECT BOT score',sc,'(par %d)'%D['par'])
  for r in log:print('  ',json.dumps(r))
  if bots:
    rnd=random.Random(7);res=[]
    for k in range(bots):
      lg,s,_=play(E,X,lambda:[rnd.gauss(0,.06),rnd.gauss(0,3.5)])
      res.append(s)
    print('HUMAN-ISH BOT scores',res,'avg %.2f'%(sum(res)/len(res)))
  if pics:
    X("document.documentElement.classList.add('notips')")
    for li in ([0,1] if lite else [0]):
      E("v=>__c.gfx(v)",li);E("__lk.go('T',1)");X("mem.wind=0;blow()")
      def snap(n):
        g.wait_for_timeout(2300);g.screenshot(path=f'{out}/{n}_l{li}.png')
      snap('1_tee')
      for j,p in enumerate(D['rt']):
        E(f"__lk.at({p[0]},{p[1]})");snap(f'2_aim{j+1}')
      gx,gz=D['g']['x'],D['g']['z']
      X(f"(()=>{{const dx={gx}-{D['rt'][-1][0] if D['rt'] else 0},dz={gz}-{D['rt'][-1][1] if D['rt'] else 0},l=Math.hypot(dx,dz);hole.x=({gx}-dx/l*40)*YD;hole.z=({gz}-dz/l*40)*YD;hole.strokes=1;hole.tgt=null;setShotC(1)}})()");snap('3_short40')
      X("openHoleMap()");snap('4_aerial')
    print('pictures in',out)
run(f,url,390,780,2)
