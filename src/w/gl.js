// --- drawing the course: ground, sea and trees in 3D, so hills really hide what is behind them
const C3={ok:false,key:''},SPR=[]; // SPR: where each picture sits on the sheet, and its width for a height of 1
function sheet(){SPR.length=0;const c=mk(1024,1024),g=c.getContext('2d'),add=(im,x,y,w,h,r)=>{g.drawImage(im,x,y,w,h);SPR.push([(x+.5)/1024,(y+.5)/1024,(w-1)/1024,(h-1)/1024,r])};
  for(let i=0;i<6;i++)add(spr[i][0],4+(i%4)*254,4+(i>>2)*310,240,300,.8);{const f=mk(90,60),q=f.getContext('2d');q.drawImage(fes,0,0);q.globalCompositeOperation='source-atop';q.fillStyle='#5a5a2c66';q.fillRect(0,0,90,60);add(f,520,320,180,120,1.5)}
  // a lighthouse
  {const l=mk(120,300),q=l.getContext('2d');let m=q.createLinearGradient(34,0,86,0);m.addColorStop(0,'#b9aca0');m.addColorStop(.55,'#fff6e6');m.addColorStop(1,'#ffe2b4');const w=y=>15+(y-70)/230*13;const band=(a,b,f)=>{q.beginPath();q.moveTo(60-w(a),a);q.lineTo(60+w(a),a);q.lineTo(60+w(b),b);q.lineTo(60-w(b),b);q.fillStyle=f;q.fill()};band(70,296,m);m=q.createLinearGradient(34,0,86,0);m.addColorStop(0,'#8c2415');m.addColorStop(.6,'#e0432a');m.addColorStop(1,'#ff7a52');band(104,146,m);band(196,238,m);
    q.fillStyle='#2b3432';q.fillRect(38,62,44,9);q.fillRect(46,36,28,27);q.fillStyle='#ffe7a0';q.fillRect(49,40,22,20);q.fillStyle='#fffbe6';q.fillRect(55,42,10,16);q.fillStyle='#8c2415';q.beginPath();q.moveTo(42,37);q.quadraticCurveTo(60,8,78,37);q.fill();q.fillStyle='#2b3432';q.fillRect(58.500,6,3,12);for(let x=38;x<83;x+=6)q.fillRect(x,54,1.500,10);q.fillRect(37,53,46,1.500);q.fillStyle='#5f4a3c';q.fillRect(54,268,12,28);for(const y of[120,168,214]){q.fillStyle='#4b5a5c';q.fillRect(57,y,7,11)}add(l,708,320,120,300,.4)}
  add(house,4,640,300,150,2);
  // links pictures. They are only painted on the sheet while a links course is being played, so Seaside, bi's trees, house and
  // lighthouse sample exactly the same texels (mipmaps included) as before; their places on the sheet are kept either way.
  const addL=(im,x,y,w,h,r)=>{if(typeof CO!='undefined'&&CO!='sea'||window.__lkSheet)g.drawImage(im,x,y,w,h);SPR.push([(x+.5)/1024,(y+.5)/1024,(w-1)/1024,(h-1)/1024,r])};
  // 9: a marker post for blind shots, 10: a white out-of-bounds stake, 11: a long railway shed,
  // 12: a marker stone, 13: hills far across the water
  {const c=mk(16,160),q=c.getContext('2d'),m=q.createLinearGradient(4,0,12,0);m.addColorStop(0,'#cdc6b9');m.addColorStop(.45,'#fffdf6');m.addColorStop(1,'#e2dbcd');q.fillStyle=m;q.fillRect(4,6,8,154);
    q.fillStyle='#e8331a';q.fillRect(4,26,8,22);q.fillStyle='#1d2522';q.fillRect(4,6,8,20);q.fillStyle='#00000026';q.fillRect(10,6,2,154);addL(c,880,352,16,160,.1)}
  {const c=mk(12,60),q=c.getContext('2d');q.fillStyle='#fffdf6';q.fillRect(3,3,6,57);q.fillStyle='#d9d1c3';q.fillRect(7,3,2,57);q.fillStyle='#bfb6a6';q.fillRect(3,3,6,2);addL(c,944,352,12,60,.2)}
  {const c=mk(300,122),q=c.getContext('2d');q.fillStyle='#262d2a';q.beginPath();q.moveTo(2,44);q.lineTo(22,16);q.lineTo(278,16);q.lineTo(298,44);q.fill();
    q.fillStyle='#3b4541';q.fillRect(22,16,256,4);for(let x=26;x<278;x+=9){q.fillStyle='#ffffff10';q.fillRect(x,20,2,22)}
    let m=q.createLinearGradient(0,44,0,121);m.addColorStop(0,'#2b4433');m.addColorStop(1,'#233a2b');q.fillStyle=m;q.fillRect(6,44,288,77);
    for(let x=8;x<292;x+=6){q.fillStyle=x%12?'#ffffff0d':'#00000022';q.fillRect(x,44,1.5,77)}q.fillStyle='#00000040';q.fillRect(6,44,288,5);
    for(const x of[30,92,168,232]){q.fillStyle='#17221c';q.fillRect(x,64,26,20);q.fillStyle='#9aa89c';q.fillRect(x+12,64,2,20);q.fillRect(x,73,26,2)}
    for(const x of[126,262]){q.fillStyle='#1a2a20';q.fillRect(x,70,22,51);q.fillStyle='#ffffff14';q.fillRect(x+10,70,2,51)}
    q.fillStyle='#00000030';q.fillRect(6,116,288,5);addL(c,352,656,300,122,2.46)}
  {const c=mk(120,80),q=c.getContext('2d'),m=q.createRadialGradient(46,30,6,60,48,62);m.addColorStop(0,'#fbf8ef');m.addColorStop(.6,'#ddd8cc');m.addColorStop(1,'#a9a397');q.fillStyle=m;
    q.beginPath();q.moveTo(8,78);q.bezierCurveTo(4,40,30,8,62,8);q.bezierCurveTo(96,8,116,44,112,78);q.fill();q.strokeStyle='#8f897c88';q.lineWidth=1.4;q.beginPath();q.moveTo(40,30);q.lineTo(52,46);q.lineTo(48,62);q.moveTo(78,24);q.lineTo(86,40);q.stroke();
    q.fillStyle='#4e5a3a66';q.fillRect(6,72,108,8);addL(c,880,560,120,80,1.5)}
  {const c=mk(1000,180),q=c.getContext('2d'),ridge=(b,a,f,p)=>{const y=x=>b-a*(.55*Math.exp(-(((x-p[0])/p[1])**2))+.75*Math.exp(-(((x-p[2])/p[3])**2))+.45*Math.exp(-(((x-p[4])/p[5])**2)))-a*.08*Math.sin(x*.031+b)-a*.05*Math.sin(x*.083);q.fillStyle=f;q.beginPath();q.moveTo(0,180);for(let x=0;x<=1000;x+=4)q.lineTo(x,y(x));q.lineTo(1000,180);q.fill()};
    ridge(150,120,'#a7b3bd',[240,150,560,120,830,140]);ridge(165,92,'#8a9aa6',[120,110,430,150,700,110]);ridge(176,52,'#76878f',[330,170,620,200,900,150]);
    const m=q.createLinearGradient(0,60,0,180);m.addColorStop(0,'#ffffff00');m.addColorStop(1,'#d8cfc0aa');q.globalCompositeOperation='source-atop';q.fillStyle=m;q.fillRect(0,0,1000,180);addL(c,4,832,1000,180,5.56)}
  return c}
const GLN=`uniform vec4 fr,cam,m;uniform vec3 v;`,GLV=`vec4 put(vec2 p,float y,vec2 o){vec2 a=p-fr.xy;float x=a.x*fr.z-a.y*fr.w,z=a.x*fr.w+a.y*fr.z,d=z-cam.y;y-=cam.w;y=mix(y,min(y,0.),smoothstep(-.25,-1.4,z));vq=vec2(x-cam.x,d);return vec4((x+o.x-cam.x)*1.9*v.y/v.x,.28*d-1.9*(cam.z-y-o.y),1.0004*d-1.6003,d);}`;
function initC(){if(C3.c)return;const c=C3.c=mk(4,4),g=c.getContext('webgl2',{alpha:true,antialias:!mem.lite,preserveDrawingBuffer:true,powerPreference:'high-performance'});if(!g)return;
  try{const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,'#version 300 es\n'+(mem.lite?'#define LITE\n':'')+s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o},prog=(a,b,at,un)=>{const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,a));g.attachShader(p,sh(g.FRAGMENT_SHADER,b));at.forEach((n,i)=>g.bindAttribLocation(p,i,n));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));const U={};for(const n of un.split(' '))U[n]=g.getUniformLocation(p,n);return{p,U}};
    C3.land=prog(`in vec3 p;out vec2 w;out float ht;out vec2 vq;${GLN}${GLV}
void main(){w=p.xz;ht=p.y;if(m.w>0.){vq=vec2(0.,200.);gl_Position=vec4((p.x-m.x)*m.z*2./v.x,1.-2.*(v.z-(p.z-m.y)*m.z)/v.y,-p.y*.005,1.);return;}gl_Position=put(p.xz,p.y,vec2(0.));}`,`precision highp float;in vec2 w;in float ht;in vec2 vq;uniform sampler2D S,F,M,N,Q;uniform float map,sun;uniform vec4 fr,box,far,sh,cp,ps,cam;uniform vec2 sw,pnw;out vec4 o;
uniform vec2 bnd;
vec3 band(vec3 c,float al,float d){if(bnd.x<1.)return c;float t=((bnd.x-gl_FragCoord.y)/bnd.x-.36)/.64;if(t<0.)return c;float ha=t<.07?mix(.69,.345,t/.07):t<.3?mix(.345,.078,(t-.07)/.23):t<.6?mix(.078,0.,(t-.3)/.3):0.;c=mix(c,vec3(1.,.80,.49)*al,ha*smoothstep(60.,170.,d));if(t>.6){float k=(t-.6)/.4;c=mix(c,mix(vec3(1.,.81,.48),vec3(.06,.18,.165),k)*al,k*.25);}return c;}
float e(float x){float f=max(fwidth(x)*.8,.012);return smoothstep(-f,f,x);}
float stripe(float p){return mix(.5,smoothstep(-.5,.5,sin(p)),1.-smoothstep(.7,2.2,fwidth(p)));}
#ifdef LITE
void main(){vec2 uv=(w-box.xy)/box.zw;vec4 s=texture(S,uv),t=texture(F,uv),k4=texture(M,uv);float ou=0.;if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.){ou=1.;s=vec4(20.,9.,0.,20.);t=vec4(20.,texture(Q,(w-far.xy)/far.zw).r,0.,0.);k4=vec4(0.,1.,0.,0.);}
vec2 gr=t.ba;float sea=t.g,dd=vq.y;vec2 q=w-fr.xy,vw=map>.5?w:vec2(q.x*fr.z-q.y*fr.w,q.x*fr.w+q.y*fr.z);
vec4 A=texture(N,w*.0037)-.5,C=texture(N,vw*vec2(.185,.048)+.37)-.5;float rb=C.r*1.3;
vec3 c=vec3(.272,.432,.198)+A.r*vec3(.10,.09,.05)+A.g*vec3(.06,.07,.02);c*=1.+rb*.55;vec3 fe=vec3(.540,.490,.265)*(1.+rb*.6)+A.r*.10;c=mix(c,fe,k4.g*smoothstep(-.05,.22,A.b+A.r*.4+C.b*.16)*.72);
vec3 fi=vec3(.358,.564,.244)*(1.+rb*.16);c=mix(fi,c,smoothstep(-.3,.3,t.r+C.b*.5));
float a1=stripe(dot(w,vec2(.87,.5))*.62),a2=stripe(dot(w,vec2(-.5,.87))*.62);vec3 ap=mix(vec3(.405,.628,.275),vec3(.480,.700,.322),a1*.55+a2*.45)*(1.+C.g*.14);c=mix(ap,c,smoothstep(-.28,.28,s.a+C.a*.16));
float te=max(abs(w.x)-5.,abs(w.y)-6.);c=mix(vec3(.495,.715,.332)*(1.+C.g*.12),c,e(te));c=mix(vec3(.452,.684,.300)*(1.+C.b*.12),c,smoothstep(-.16,.16,s.r-1.3));
float on=1.-e(s.r),sd=1.-e(s.g);vec3 gn=mix(vec3(.548,.752,.352),vec3(.592,.790,.392),stripe(dot(w,vec2(.94,.34))*1.95))*(1.+C.a*.10);c*=1.-.17*smoothstep(.14,.0,s.r)*(1.-on);c=mix(c,gn,on);
float be=smoothstep(1.9,1.6,ht+C.a*.5)*smoothstep(17.,14.,sea)*step(.0,sea)*(1.-ou);c=mix(c,vec3(.865,.765,.590)*mix(.70,1.,smoothstep(.2,3.5,sea)),be);
c*=1.-.38*smoothstep(.45,.0,s.g)*(1.-sd);vec3 sa=vec3(.925,.835,.655)*(1.+C.g*.10)*mix(1.,.80,smoothstep(.45,1.2,s.b));c=mix(c,sa,sd);
float sl=length(gr),rk=smoothstep(.62,1.05,sl+A.r*.3)*(1.-sd)*(1.-on);rk=max(rk,step(sea,-.05)*smoothstep(.3,.8,ht));rk=mix(rk,smoothstep(6.5,4.5,sea)*smoothstep(.3,1.2,ht),ou);float hx=(w.x-w.y)*.7+(w.x+w.y)*.35;vec4 R1=texture(N,vec2(hx*.0052,ht*.0023))-.5;vec3 ro=mix(vec3(.455,.335,.270),vec3(.850,.675,.510),clamp(.5+.34*sin(ht*1.75+R1.g*2.6+hx*.028)+R1.r*.55,0.,1.));ro=mix(ro,vec3(.215,.195,.180),smoothstep(1.9,.3,ht));c=mix(c,ro,rk);
float kk=mix(1.15,3.4,on*(1.-sd));vec3 nr=normalize(vec3(-gr.x*kk,1.,-gr.y*kk)),L=normalize(vec3(.66,.60,.45));float l=clamp(dot(nr,L)/L.y,.36,1.46);l=mix(l,max(l,.66),sd);l=mix(l,mix(clamp(l*.75+.38,.70,1.4),.86,ou),rk);c*=mix(vec3(.80,.90,1.06),vec3(1.06,1.02,.92),smoothstep(.6,1.3,l))*mix(1.,l,.92);c*=mix(vec3(1.),vec3(.50,.58,.66),k4.r*.85);
if(map>.5){float hh=ht/2.,f=abs(fract(hh-.5)-.5)/max(fwidth(hh),1e-4);c=mix(c,vec3(.07,.20,.14),(1.-smoothstep(.4,1.2,f))*(1.-on)*(1.-sd)*(1.-rk)*step(.5,sea)*.22);}
float wt=(1.-e(sea))*(1.-smoothstep(.25,.8,ht));if(wt>.0){vec4 W1=texture(N,vw*vec2(.0105,.041))-.5;vec3 a=mix(vec3(.085,.290,.335),vec3(.270,.440,.450),smoothstep(60.,700.,dd));a=mix(a,vec3(.185,.470,.455),smoothstep(-17.,-1.,sea+W1.g*9.));a*=1.+W1.r*.55;a=mix(a,vec3(.960,.780,.580),map>.5?0.:smoothstep(150.,1700.,dd)*.80);if(map<.5){float an=vq.x/max(dd,1.)-sun;a+=vec3(1.,.78,.46)*exp(-an*an*34.)*(.16+smoothstep(.12,.42,W1.b+W1.a*.5)*.8)*smoothstep(14.,160.,dd);}a=mix(a,vec3(.965,.950,.900),smoothstep(-2.6,-.1,sea+W1.a*2.4)*.75);c=mix(c,a,wt);}
if(map<.5)c=mix(c,vec3(.930,.745,.570),(1.-exp(-pow(max(dd-120.,0.)/900.,1.25)))*.75);c=band(c,1.,dd);o=vec4(clamp(c,0.,1.),1.);}
#else
void main(){vec2 uv=(w-box.xy)/box.zw;vec4 s=texture(S,uv),t=texture(F,uv),k4=texture(M,uv);float ou=0.;if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.){s=vec4(20.,9.,0.,20.);t=vec4(20.,texture(Q,(w-far.xy)/far.zw).r,0.,0.);ou=1.;k4=vec4(0.,1.,0.,0.);vec3 a=dFdx(vec3(w.x,ht,w.y)),b=dFdy(vec3(w.x,ht,w.y)),c0=cross(a,b);c0/=max(abs(c0.y),1e-6)*sign(c0.y);t.ba=clamp(-c0.xz,-4.,4.);}
vec2 gr=t.ba;float fc=t.r,sea=t.g,dd=vq.y;vec2 q=w-fr.xy,vw=map>.5?w:vec2(q.x*fr.z-q.y*fr.w,q.x*fr.w+q.y*fr.z);
vec4 A=texture(N,w*.0037)-.5,B=texture(N,vw*vec2(.42,.115))-.5,C=texture(N,vw*vec2(.185,.048)+.37)-.5,E=texture(N,vw*vec2(.080,.018)+.71)-.5,G=texture(N,w*.0011+.2)-.5;
float n=C.a,n1=E.a,n2=A.r,n3=A.g,rb=C.r*.85+E.r*.85+B.r*.45;
vec3 c=vec3(.272,.432,.198)+n2*vec3(.10,.09,.05)+n3*vec3(.06,.07,.02)+n1*.07+G.r*vec3(.10,.07,.03);c*=1.+rb*.62;c=mix(c,vec3(.62,.68,.33),smoothstep(.30,.85,rb)*.38);
vec3 fe=vec3(.600,.520,.285)+n2*vec3(.12,.10,.05)+n1*.10+E.g*.08;fe*=1.+rb*.70;fe=mix(fe,vec3(.36,.42,.20),.35+.3*G.g);c=mix(c,fe,k4.g*smoothstep(-.10,.20,G.b*1.3+n2*.55+n3*.35+C.b*.16-.03)*.78);
float ab=B.g*.65+C.g*.5,a1=stripe(dot(w,vec2(.87,.5))*.62),a2=stripe(dot(w,vec2(-.5,.87))*.62);
vec3 ap=mix(vec3(.405,.628,.275),vec3(.480,.700,.322),a1*.55+a2*.45)+n1*.05+n3*vec3(.04,.04,.01);ap*=1.+ab*.30;
float ed=n*.10+C.b*.09,f1=stripe(dot(w,vec2(.64,-.77))*1.75);vec3 fi=mix(vec3(.338,.540,.232),vec3(.378,.588,.256),f1)+n1*.055+n2*vec3(.05,.045,.02)+n3*vec3(.05,.05,.015);fi*=1.+rb*.17+ab*.12;
c*=1.-.20*smoothstep(1.1,.0,fc)*step(.0,fc+.3);c=mix(fi,c,smoothstep(-.20,.20,fc+ed*2.2+rb*.25));
c=mix(ap,c,smoothstep(-.28,.28,s.a+ed*1.6));
float te=max(abs(w.x)-5.,abs(w.y)-6.);vec3 tc=mix(vec3(.470,.690,.315),vec3(.520,.740,.350),stripe(w.x*1.57))+n1*.04;tc*=1.+ab*.22;c*=1.-.22*smoothstep(.9,.0,te)*step(.0,te);c=mix(tc,c,e(te+ed));
float fb=B.b*.75+C.b*.4;vec3 fr2=vec3(.452,.684,.300)+n1*.04+n3*vec3(.03,.03,.0);fr2*=1.+fb*.24;c=mix(fr2,c,smoothstep(-.16,.16,s.r-1.3+ed));
vec2 md=vec2(dot(w,vec2(.94,.34)),dot(w,vec2(-.34,.94)));float gf=B.a*.75+B.r*.35+C.r*.3,b1=stripe(md.x*1.95),b2=stripe(md.y*1.95);
vec3 gn=mix(vec3(.548,.752,.352),vec3(.592,.790,.392),b1*.7+b2*.3)+n2*vec3(.05,.035,.0)+n3*vec3(.045,.02,-.01)+n1*.018;gn*=1.+gf*.15;
float g0=s.r+n*.035+B.g*.03,on=1.-e(g0),sd=1.-e(s.g);c*=1.-.17*smoothstep(.14,.0,g0)*(1.-on);gn*=1.+.05*smoothstep(-.30,.0,g0);c=mix(c,gn,on);
// close-up grass: blades stretched along the line of play, clumps and tufts. Mipmaps fade it to nothing with distance so it never shimmers.
// The rough gets shaggy light tips and dark gaps, the fairway and fringe a fine mown grain, the green only a whisper.
{vec4 D1=texture(N,vw*vec2(1.10,.30)+.13)-.5,D2=texture(N,vw*vec2(.42,.105)+.57)-.5,D3=texture(N,vw*vec2(.16,.042)+.29)-.5;
float mfi=1.-smoothstep(-.20,.20,fc+ed*2.2+rb*.25),mfa=1.-smoothstep(-.28,.28,s.a+ed*1.6),mte=1.-e(te+ed),mfr=1.-smoothstep(-.16,.16,s.r-1.3+ed);
float cut=clamp(mfi+mfa+mte+mfr,0.,1.),ru=(1.-cut)*(1.-on),st=mix(mix(.12,.40+.14*k4.g,ru),.05,on);
float bl=D1.r*.75+D2.g*.60+D3.b*.45;c*=1.+bl*st;c+=vec3(.040,.045,.004)*smoothstep(.12,.40,D1.g+D2.r*.6)*st*2.2;
c*=1.-ru*(.20*smoothstep(.10,.42,D2.a+D3.a*.7)+.10*smoothstep(.15,.45,D1.a));c=mix(c,c*vec3(1.06,1.02,.86),ru*smoothstep(.0,.35,D3.r)*.6);}
// beach, where low ground meets the water
float be=smoothstep(2.05,1.55,ht+n*.5)*smoothstep(17.,14.,sea)*step(.0,sea)*(1.-ou);vec3 bs=vec3(.865,.765,.590)+n1*.07;bs*=1.+(B.g*.6+C.g*.4)*.12;bs*=mix(vec3(.66,.60,.55),vec3(1.),smoothstep(.2,3.5,sea+n*1.2));c=mix(c,bs,be);
c*=1.-.38*smoothstep(.45,.0,s.g)*(1.-sd);
vec3 sa=vec3(.925,.835,.655)+n1*.06;sa*=1.+(B.g*.6+C.g*.4)*.17;sa*=.965+.045*sin(s.g*19.+n*1.2)*smoothstep(.0,.8,-s.g);sa*=1.-.26*smoothstep(-.30,.0,s.g);sa*=mix(vec3(1.),vec3(.80,.73,.66),smoothstep(.45,1.2,s.b));c=mix(c,sa,sd);
// bare rock on the cliffs, in layers
float sl=length(gr),rk=smoothstep(.62,1.05,sl+n2*.35+C.a*.25)*(1.-sd)*(1.-on)*step(s.g,8.9)+smoothstep(.62,1.05,sl)*step(8.9,s.g);rk=max(clamp(rk,0.,1.),step(sea,-.05)*smoothstep(.3,.8,ht));rk=mix(rk,smoothstep(6.5,4.5,sea+n2*2.)*smoothstep(.3,1.2,ht),ou);float hx=(w.x-w.y)*.7+(w.x+w.y)*.35;vec4 R1=texture(N,vec2(hx*.0052,ht*.0023))-.5,R2=texture(N,vec2(hx*.0016,ht*.0105)+.4)-.5;float ly=.5+.34*sin(ht*1.75+R1.g*2.6+hx*.028)+R2.r*1.15,cr=smoothstep(.02,.34,R1.r+R2.b*.45);vec3 ro=mix(vec3(.455,.335,.270),vec3(.870,.690,.520),clamp(ly,0.,1.));ro*=1.-cr*.40;ro=mix(ro,vec3(.215,.195,.180),smoothstep(1.9,.3,ht+R1.a*1.4));ro=mix(ro,vec3(.420,.520,.250),smoothstep(.16,.36,R1.a+R2.a*.5)*smoothstep(3.,7.,ht)*.55);c=mix(c,ro,rk);
float kk=mix(1.15,3.4,on*(1.-sd));vec3 nr=normalize(vec3(-gr.x*kk,1.,-gr.y*kk)),L=normalize(vec3(.66,.60,.45));float l=clamp(dot(nr,L)/L.y,.36,1.46);l=mix(l,max(l,.66),sd);l=mix(l,mix(clamp(l*.75+.38,.70,1.4),.86,ou),rk);c*=mix(mix(vec3(.80,.90,1.06),vec3(1.02,.94,.88),sd),vec3(1.06,1.02,.92),smoothstep(.6,1.3,l))*mix(1.,l,.92);
c*=mix(vec3(1.),vec3(.50,.58,.66),k4.r*.85);
if(map>.5){float hh=ht/.1,f=abs(fract(hh-.5)-.5)/max(fwidth(hh),1e-4);c=mix(c,vec3(.09,.28,.17),(1.-smoothstep(.5,1.4,f))*on*(1.-sd)*.30);hh=ht/2.;f=abs(fract(hh-.5)-.5)/max(fwidth(hh),1e-4);c=mix(c,vec3(.07,.20,.14),(1.-smoothstep(.4,1.2,f))*(1.-on)*(1.-sd)*(1.-rk)*step(.5,sea)*.22);}
// the sea: deep away from shore, clear and foamy at the rocks, with the low sun laid across it
float wt=(1.-e(sea))*(1.-smoothstep(.25,.8,ht));
if(wt>.0){vec4 W1=texture(N,vw*vec2(.0105,.041))-.5,W2=texture(N,vw*vec2(.031,.125)+.31)-.5,W3=texture(N,vw*vec2(.0021,.0085)+.6)-.5;float wv=W1.r*.8+W2.r*.55+W3.r*.9;
vec3 a=mix(vec3(.085,.290,.335),vec3(.270,.440,.450),smoothstep(60.,700.,dd));a=mix(a,vec3(.185,.470,.455),smoothstep(-17.,-1.,sea+W1.g*9.));a*=1.+wv*.50;a=mix(a,vec3(.960,.780,.580),map>.5?0.:smoothstep(150.,1700.,dd)*.80);
if(map<.5){float an=vq.x/max(dd,1.)-sun,st=exp(-an*an*34.);a+=vec3(1.,.78,.46)*st*(.16+smoothstep(.10,.42,W2.g*.7+W1.b*.7+W2.b*.3)*1.15)*smoothstep(14.,160.,dd);}
float fo=smoothstep(-4.2,-.1,sea+W2.a*2.6)*smoothstep(-.12,.34,W2.b+W1.a*.7+B.r*.25)+smoothstep(-.95,-.1,sea+W2.g*1.1)*.8;a=mix(a,vec3(.965,.950,.900),clamp(fo,0.,1.)*.86);c=mix(c,a,wt);}
// the flagstick's shadow, cast the same way as the trees', lying on the land
if(pnw.y>0.){vec2 pa=vq-ps.xy;float hh=clamp(dot(pa,ps.zw)/dot(ps.zw,ps.zw),0.,1.),dw=length(pa-ps.zw*hh),gw=max(length(vec2(dFdx(dw),dFdy(dw))),1e-5),hp=max(pnw.x/gw,.75);c=mix(c,vec3(.070,.190,.160),pnw.y*(1.-smoothstep(hp-.55,hp+.55,dw/gw))*(1.-.45*hh));}
// the hole: a real cup sunk into the green. Each sight line is followed down to the liner wall or the floor, so you see more of the inside the higher you stand
if(cp.w>0.){vec2 q=(vq-cp.xy)*cp.z;float k=length(q);if(k<3.){float gk=max(length(vec2(dFdx(k),dFdy(k))),1e-4),dp=(k-1.)/gk,rw=max(.11/gk,1.25);
c*=1.-.13*(1.-smoothstep(rw,rw+.4/gk,dp));c=mix(vec3(1.,.995,.955),c,smoothstep(rw-.55,rw+.55,dp));
if(dp<.6){vec3 rd=normalize(vec3(vq.x,-max(cam.z-(ht-cam.w),.3),vq.y));vec2 dq=rd.xz*cp.z;float A=max(dot(dq,dq),1e-6),Bq=dot(q,dq),t=(-Bq+sqrt(max(Bq*Bq-A*(dot(q,q)-1.),0.)))/A,dep=-rd.y*t;vec2 wn=q+dq*t;
float li=.60+.40*dot(-wn,vec2(-.80,.60)),D0=.20;vec3 hc=dep>D0?vec3(.030,.045,.038):dep<.034?vec3(.150,.125,.075)*(.65+.35*li):vec3(.955,.945,.885)*li*(1.-.62*dep/D0);
hc=mix(hc,vec3(.060,.110,.090),cp.w-1.);c=mix(hc,c,smoothstep(-.55,.55,dp));}}}
// the ball's shadow lies on the land itself, so it bends over slopes and hides behind ridges with the ground it falls on
if(sw.x>0.){vec2 q=(vq-sh.xy)*sh.zw;float kq=dot(q,q);if(kq<1.)c=mix(c,vec3(.070,.190,.160),sw.x*(1.-smoothstep(sw.y,1.,kq)));}
if(map<.5)c=mix(c,vec3(.930,.745,.570),(1.-exp(-pow(max(dd-120.,0.)/900.,1.25)))*.75);
c=band(c,1.,dd);o=vec4(clamp(c,0.,1.),1.);}
#endif`,['p'],'fr cam m v S F M N Q map sun box far sh sw cp ps pnw bnd');
    C3.tree=prog(`in vec2 c;in vec4 a;in vec2 b;uniform vec4 R[16];uniform float nr;out vec2 uv;out vec2 vq;out float fd;out float hz;${GLN}${GLV}
void main(){vec4 r=R[int(b.x)];float h=a.w;gl_Position=put(a.xz,a.y,vec2(c.x*h*b.y,(c.y-.012)*h));uv=vec2(r.x+(c.x+.5)*r.z,r.y+(1.-c.y)*r.w);fd=clamp((vq.y-nr)/(nr*.6),0.,1.);hz=m.w>0.?-1.:gl_Position.y/gl_Position.w-.28;}`,`precision mediump float;in vec2 uv;in vec2 vq;in float fd;in float hz;uniform sampler2D T;out vec4 o;uniform vec2 bnd;
vec3 band(vec3 c,float al,float d){if(bnd.x<1.)return c;float t=((bnd.x-gl_FragCoord.y)/bnd.x-.36)/.64;if(t<0.)return c;float ha=t<.07?mix(.69,.345,t/.07):t<.3?mix(.345,.078,(t-.07)/.23):t<.6?mix(.078,0.,(t-.3)/.3):0.;c=mix(c,vec3(1.,.80,.49)*al,ha*smoothstep(60.,170.,d));if(t>.6){float k=(t-.6)/.4;c=mix(c,mix(vec3(1.,.81,.48),vec3(.06,.18,.165),k)*al,k*.25);}return c;}
void main(){vec4 t=texture(T,uv);float h=(1.-exp(-pow(max(vq.y-60.,0.)/520.,1.15)))*.62;t.rgb=mix(t.rgb,vec3(.900,.690,.500)*t.a,h);if(hz>0.)t.rgb=mix(t.rgb,vec3(1.,.76,.50)*t.a,.69*exp(-hz*11.)*smoothstep(60.,170.,vq.y));if(hz>-.5)t.rgb=band(t.rgb,t.a,vq.y);o=t*fd;if(o.a<.02)discard;}`,['c','a','b'],'fr cam m v R nr T bnd');
    // the ball: a lit sphere drawn in the scene and depth-tested against the land, so dunes and ridges hide it
    C3.ball=prog(`in vec2 c;uniform vec4 b,e;out vec2 uv;${GLN}
void main(){float d=b.z-cam.y,r=b.w,pd=(r+1.)/r;vec2 q=vec2((b.x-cam.x)*1.9*v.y/v.x,.28*d-1.9*(cam.z-b.y))/d;q.y+=r*.85*2./v.y;vec2 k=vec2(c.x*2.,c.y*2.-1.);uv=k*pd;q+=k*(r+1.)*2./v.xy;gl_Position=vec4(q,1.0004-1.6003/max(d-e.x,.82),1.);}`,
`precision highp float;in vec2 uv;uniform vec4 b,e,hz;uniform vec3 v;out vec4 o;
void main(){float r2=dot(uv,uv),px=b.w*e.w,a=clamp((1.-sqrt(r2))*px+.5,0.,1.);if(a<=0.)discard;
vec3 n=vec3(uv,sqrt(max(1.-r2,0.))),L=normalize(vec3(.40,.62,.67));float big=smoothstep(1.6,4.5,b.w),lit=mix(.9,smoothstep(-.45,.70,dot(n,L)),big);
vec3 col=mix(vec3(.70,.675,.61),vec3(1.,.992,.965),lit);
col=mix(col,col*vec3(.80,.93,.70),smoothstep(.15,-.95,n.y)*.5*hz.w*big);
float dm=smoothstep(3.2,6.5,b.w);if(dm>0.){float cs=cos(e.y),sn=sin(e.y);vec3 q=vec3(n.x,n.y*cs-n.z*sn,n.y*sn+n.z*cs)*3.4,f=fract(q)-.5;col*=1.-.085*dm*smoothstep(.36,.18,length(f))*smoothstep(.0,.5,n.z);}
col+=pow(max(dot(reflect(-L,n),vec3(0.,0.,1.)),0.),28.)*.30*dm;col*=1.-.10*smoothstep(.72,1.,r2)*big;
// the warm evening haze is laid over the whole picture afterwards; lift the ball so it still reads white through it
if(e.z<.5){float t=((v.y-gl_FragCoord.y/e.w)-.36*v.y)/(.64*v.y),ha=t<0.?0.:t<.07?mix(.69,.345,t/.07):t<.3?mix(.345,.078,(t-.07)/.23):t<.6?mix(.078,0.,(t-.3)/.3):0.,hb=smoothstep(.6,1.,t)*.25;
col=(col-vec3(1.,.80,.49)*ha)/(1.-ha);col=(col-vec3(.06,.18,.165)*hb)/(1.-hb);}
o=vec4(clamp(col,0.,1.)*a,a);}`,['c'],'fr cam m v b e hz');
    const tex=(u,im,fill)=>{const t=g.createTexture();g.activeTexture(g.TEXTURE0+u);g.bindTexture(g.TEXTURE_2D,t);fill();return t};
    tex(3,0,()=>{const d=new Uint8Array(262144);for(let i=0;i<262144;i++)d[i]=Math.random()*256;g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,256,256,0,g.RGBA,g.UNSIGNED_BYTE,d);g.generateMipmap(g.TEXTURE_2D);const x=g.getExtension('EXT_texture_filter_anisotropic');if(x)g.texParameterf(g.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(3,g.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR)});
    tex(5,0,()=>{g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,sheet());g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAX_LEVEL,4);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR)});
    C3.vl=g.createVertexArray();C3.bl=g.createBuffer();C3.il=g.createBuffer();C3.vt=g.createVertexArray();C3.bq=g.createBuffer();C3.bt=g.createBuffer();
    g.bindVertexArray(C3.vl);g.bindBuffer(g.ARRAY_BUFFER,C3.bl);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,3,g.FLOAT,false,0,0);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,C3.il);
    g.bindVertexArray(C3.vt);g.bindBuffer(g.ARRAY_BUFFER,C3.bq);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-.5,0,.5,0,-.5,1,.5,1]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);g.bindBuffer(g.ARRAY_BUFFER,C3.bt);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,4,g.FLOAT,false,24,0);g.vertexAttribDivisor(1,1);g.enableVertexAttribArray(2);g.vertexAttribPointer(2,2,g.FLOAT,false,24,16);g.vertexAttribDivisor(2,1);g.bindVertexArray(null);
    g.enable(g.DEPTH_TEST);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);c.addEventListener('webglcontextlost',()=>{if(C3.c!=c)return;C3.ok=false;C3.c=null;C3.key='';C3.hole=null});Object.assign(C3,{g,tex,T:{},ok:true,hole:null})}catch(e){C3.ok=false;C3.err=String(e)}}
// hand one hole to the graphics chip
function loadC(){const g=C3.g;if(C3.hole==K)return;C3.hole=K;C3.key='';const li=mem.lite,pd=li?24:80,k=Object.create(K);k.x0-=pd;k.x1+=pd;k.z0-=pd;k.z1+=pd;C3.bx=[k.x0,k.z0,k.x1-k.x0,k.z1-k.z0];const s=li?1:2,w=(k.x1-k.x0)*s,h=(k.z1-k.z0)*s,A=new Float32Array(w*h*4),B=new Float32Array(w*h*4),HT_=new Float32Array((w+2)*(h+2));
  for(let j=0;j<h+2;j++)for(let i=0;i<w+2;i++)HT_[j*(w+2)+i]=HK(k.x0+(i-.5)/s,k.z0+(j-.5)/s);
  for(let j=0;j<h;j++){const z=k.z0+(j+.5)/s;for(let i=0;i<w;i++){const x=k.x0+(i+.5)/s,o=(j*w+i)*4,a=x-k.g.x,b=z-k.g.z,r=a*a+b*b,q=(j+1)*(w+2)+i+1;let sb=9,dp=0;for(const c of k.bk){const u=x-c.at[0],v=z-c.at[1];if(u>c.r||u<-c.r||v>c.r||v<-c.r)continue;const t=sdBk(c,x,z);if(t<sb)sb=t;if(t<0)dp=-dig(c,x,z,t)}
    const f=fairS(x,z),gs=r<1936?sdGr(x,z):Math.sqrt(r)-13,ct=(f<gs-1.3?f:gs-1.3)-(6.6+1.9*Math.sin(x*.052+z*.071+k.i)+1.2*Math.sin(z*.13-x*.04));A[o]=Math.min(20,gs);A[o+1]=sb;A[o+2]=dp;A[o+3]=Math.min(20,f);B[o]=Math.min(20,ct);B[o+1]=clamp(seaS(x,z),-40,40);B[o+2]=(HT_[q+1]-HT_[q-1])*s/2;B[o+3]=(HT_[q+w+2]-HT_[q-w-2])*s/2}}
  // shadows of the trees, and where the long grass grows
  const mw=k.x1-k.x0,mh=k.z1-k.z0,M=new Uint8Array(mw*mh*4);for(let j=0;j<mh;j++)for(let i=0;i<mw;i++){const x=k.x0+i+.5,z=k.z0+j+.5,c=B[((j*s*w)+i*s)*4],o=(j*mw+i)*4;M[o+1]=255*clamp((c-2)/9,0,1);M[o+3]=255}
  for(const t of k.tr){if(t.f)continue;const L=t.h*1.25,dx=-.826,dz=-.563,wd=t.h*(t.s<3?.30:.20);for(let j=-18;j<=18;j++)for(let i=-18;i<=18;i++){const X0=Math.floor(t.x-k.x0+dx*L*.5)+i,Z0=Math.floor(t.z-k.z0+dz*L*.5)+j;if(X0<0||Z0<0||X0>=mw||Z0>=mh)continue;const a=X0+.5+k.x0-t.x,b=Z0+.5+k.z0-t.z,u=(a*dx+b*dz)/L,v=(a*dz-b*dx)/wd;if(u<-.08||u>1.1)continue;const q=((u-.5)/.6)**2+(v/(1.05-.35*u))**2;if(q<1){const o=(Z0*mw+X0)*4;M[o]=Math.max(M[o],255*Math.min(1,(1-q)*1.8)*(1-.35*u))}}}
  const up=(n,u,f)=>{g.activeTexture(g.TEXTURE0+u);if(C3.T[n])g.deleteTexture(C3.T[n]);const t=C3.T[n]=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);f();for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b)};g.pixelStorei(g.UNPACK_ALIGNMENT,1);
  up('S',0,()=>g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,w,h,0,g.RGBA,g.FLOAT,A));up('F',1,()=>g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,w,h,0,g.RGBA,g.FLOAT,B));up('M',2,()=>g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,mw,mh,0,g.RGBA,g.UNSIGNED_BYTE,M));up('Q',4,()=>g.texImage2D(g.TEXTURE_2D,0,g.R16F,k.Q.nx,k.Q.nz,0,g.RED,g.FLOAT,k.Q.a));
  // the mesh is finest where the ground has the most going on
  const axis=(a,b,hot,ext)=>{const r=[];let v=a;while(v<b){r.push(v);let st=li?4.5:2.4;for(const[c,q]of hot)if(v>c-q-1&&v<c+q)st=li?1.5:.75;v+=st}r.push(b);const lo=[],hi=[];for(let d=5,t=0;t<ext;d*=1.32){t+=d;lo.unshift(a-t);hi.push(b+t)}return[...lo,...r,...hi]};
  const hot=n=>[[n?k.g.z:k.g.x,21],[0,9],...k.bk.map(b=>[b.at[n],b.r-3])],xs=axis(k.x0,k.x1,hot(0),2200),zs=axis(k.z0,k.z1,hot(1),3200),nx=xs.length,nz=zs.length,V=new Float32Array(nx*nz*3),I=new Uint32Array((nx-1)*(nz-1)*6);let q=0;
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const o=(j*nx+i)*3;V[o]=xs[i];V[o+1]=HK(xs[i],zs[j]);V[o+2]=zs[j]}
  for(let j=0;j<nz-1;j++)for(let i=0;i<nx-1;i++){const a=j*nx+i;I[q++]=a;I[q++]=a+1;I[q++]=a+nx;I[q++]=a+1;I[q++]=a+nx+1;I[q++]=a+nx}
  g.bindVertexArray(C3.vl);g.bindBuffer(g.ARRAY_BUFFER,C3.bl);g.bufferData(g.ARRAY_BUFFER,V,g.STATIC_DRAW);g.bufferData(g.ELEMENT_ARRAY_BUFFER,I,g.STATIC_DRAW);g.bindVertexArray(null);C3.n=q;C3.verts=nx*nz}
// trees go back to front for the shot in hand
function sortC(){const g=C3.g,L=K.tr.filter(t=>!mem.lite||t.s!=6).map(t=>[t,toV(t.x,t.z)[1]]).sort((a,b)=>b[1]-a[1]),D_=new Float32Array(L.length*6);L.forEach(([t],i)=>D_.set([t.x,t.y-(t.f?0:.12),t.z,t.h,t.s,SPR[t.s][4]*((t.x*7|0)&1&&t.s<7?-1:1)],i*6));g.bindBuffer(g.ARRAY_BUFFER,C3.bt);g.bufferData(g.ARRAY_BUFFER,D_,g.DYNAMIC_DRAW);C3.nt=L.length;C3.key='';
  // spots of open water in view, for the sun to sparkle on
  C3.sp=[];if(!mem.lite)for(let i=0,n=0;i<260&&n<70;i++){const z=30+rnd(i+.5)**1.6*520,x=(rnd(i+71.3)-.36)*(z+50)*.9*W/H*1.3,w=toW(x,z);if(seaS(w[0],w[1])<-2.5&&stoneAt(w[0],w[1])[0]<0){C3.sp.push([x,-hole.y0,z]);n++}}}
function drawC(){C3.bd=0;if(!C3.ok){initC();if(!C3.ok)return;loadC();sortC()}const M=map&&mapViewC(),g=C3.g,ky=[W,H,D,M?1:0,M?[M.s.toFixed(3),M.x.toFixed(2),M.y.toFixed(1)]:0,cam.x.toFixed(2),cam.z.toFixed(2),(CH+CY).toFixed(2),fr.x,fr.z,fr.s,hole.y0,!M&&C3.ob?C3.ob.k:0].join(),B=!M&&C3.ob;
  const mv=ky!=C3.key&&!M;if(ky!=C3.key||C3.soft){const q=mem.lite?mv&&C3.key?mem.lq||.7:1:mv&&C3.key?Math.min(D,Math.max(1,D*.7)):D,w=Math.round(W*q),h=Math.round(H*q);C3.soft=mv&&q<D;if(C3.c.width!=w||C3.c.height!=h){C3.c.width=w;C3.c.height=h}C3.key=ky;g.viewport(0,0,w,h);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
    const set=U=>{g.uniform4f(U.fr,fr.x,fr.z,fr.c,fr.s);g.uniform4f(U.cam,cam.x,cam.z,CH+CY,hole.y0||0);if(M){g.uniform4f(U.m,M.x,M.z,M.s,1);g.uniform3f(U.v,W,H,M.y)}else{g.uniform4f(U.m,0,0,0,0);g.uniform3f(U.v,W,H,0)}};
    let{p,U}=C3.land;g.useProgram(p);set(U);['S','F','M','N','Q'].forEach((n,i)=>g.uniform1i(U[n],i));for(const[n,u]of[['S',0],['F',1],['M',2],['Q',4]]){g.activeTexture(g.TEXTURE0+u);g.bindTexture(g.TEXTURE_2D,C3.T[n])}g.uniform1f(U.map,M?1:0);g.uniform2f(U.bnd,M?0:h,0);g.uniform1f(U.sun,(W*.74-W/2-clamp(cam.x*1.4,-120,120))/(H*.95));g.uniform4f(U.box,...C3.bx);g.uniform4f(U.far,K.Q.x0-4,K.Q.z0-4,K.Q.nx*8,K.Q.nz*8);if(B&&B.sA>0){g.uniform4f(U.sh,B.x-cam.x,B.z-cam.z,1/B.srx,1/B.srz);g.uniform2f(U.sw,B.sA,B.sS)}else g.uniform2f(U.sw,0,0);
    // the cup and the flagstick's shadow are part of the land in full graphics
    {C3.cupOn=C3.psOn=0;g.uniform4f(U.cp,0,0,1,0);g.uniform2f(U.pnw,1,0);if(!M&&!mem.lite&&hole&&hole.pin){const v=pinV(),pp=P(v[0],gv(v[0],v[1]),v[1]);if(pp){if(pp[3]<=70){const cr=Math.max(.118,2.5/pp[2]),ryp=cr*pp[2]*Math.max(.05,(CH+CY-gv(v[0],v[1]))/pp[3]);g.uniform4f(U.cp,v[0]-cam.x,v[1]-cam.z,1/cr,1+clamp((3.2-ryp)/2,0,1));C3.cupOn=1}
      const ph=Math.max(34,(CB>40?4-1.4*(shot&&shot.az||0):2.6)*pp[2]);if(pp[3]>=2.5&&ph<=H&&!cap){const L=1.25*ph/pp[2],dx=-.826*L,dz=-.563*L;g.uniform4f(U.ps,v[0]-cam.x,v[1]-cam.z,dx*fr.c-dz*fr.s,dx*fr.s+dz*fr.c);g.uniform2f(U.pnw,Math.max(1.6,ph*.022)/2/pp[2],.40);C3.psOn=1}}}}
    g.disable(g.BLEND);g.depthMask(true);g.bindVertexArray(C3.vl);g.drawElements(g.TRIANGLES,C3.n,g.UNSIGNED_INT,0);
    if(!M&&C3.nt){({p,U}=C3.tree);g.useProgram(p);set(U);g.uniform1i(U.T,5);g.uniform1f(U.nr,CB*(CB<30?.5:.42));g.uniform2f(U.bnd,h,0);g.uniform4fv(U.R,SPR.flatMap(r=>r.slice(0,4)).concat(Array(40).fill(0)).slice(0,40));g.enable(g.BLEND);g.depthMask(false);g.bindVertexArray(C3.vt);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,C3.nt);g.depthMask(true)}
    if(B){({p,U}=C3.ball);g.useProgram(p);set(U);g.uniform4f(U.b,B.x,B.y,B.z,B.r);g.uniform4f(U.e,B.bias,B.rot,1,h/H);g.uniform4f(U.hz,0,0,0,B.lo);g.enable(g.BLEND);g.depthMask(false);g.bindVertexArray(C3.vt);g.drawArrays(g.TRIANGLE_STRIP,0,4);g.depthMask(true)}g.bindVertexArray(null)}
  X.drawImage(C3.c,0,0,W,H);C3.bd=1}
// does the land hide this spot? returns the screen height it peeks over
function ridgeAt(x,z){const d=z-cam.z;let y=1e9;for(let i=1;i<40;i++){const t=i/40,b=d*t;if(b<CB*.4)continue;const q=P(cam.x+(x-cam.x)*t,gv(cam.x+(x-cam.x)*t,cam.z+b),cam.z+b);if(q&&q[1]<y)y=q[1]}return y}
