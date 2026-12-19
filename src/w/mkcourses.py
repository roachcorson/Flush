# writes links_courses.js (SCOT and IRISH) from the hole files in /home/claude/links (sc1..9.json, ir1..9.json).
# --only sc   include just these courses (--only none for neither); --dev fills a missing Scottish course with test holes.
import json,os,sys
L='/home/claude/links/';dev='--dev' in sys.argv
ONLY=sys.argv[sys.argv.index('--only')+1].split(',') if '--only' in sys.argv else ['sc','ir']
def course(p):
  if p not in ONLY:return[],False
  f=[L+'%s%d.json'%(p,i) for i in range(1,10)]
  if all(os.path.exists(x) for x in f):return[json.load(open(x)) for x in f],True
  if dev and p=='sc':return[dict(json.load(open(L+'_lab.json')),n='Test %d'%i) for i in range(1,10)],False
  return[],False
out=['// ================= The links courses: the Scottish nine and the Irish nine (hole data, same format as NINE) =================']
for p,name in (('sc','SCOT'),('ir','IRISH')):
  h,ok=course(p);out.append('const %s=%s;'%(name,json.dumps(h,separators=(',',':'))))
  print(name,len(h),'holes','(real)' if ok else '(test or none)')
open('/home/claude/w/links_courses.js','w').write('\n'.join(out)+'\n')
