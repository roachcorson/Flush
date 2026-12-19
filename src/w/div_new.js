  // bay dividers: low tiered wooden boards lying on the grass either side, a long base plank, a shorter plank on top
  // and an arched cap board with a small badge. Each sits flush, with a soft contact shadow to the left (sun on the right)
  for(let q=-4;q<5;q++){if(!(q&1))continue;const sg=q<0?-1:1,L=(matH+30-H*.147),k=.60*q,y1=-L*.30,y0=L*.32,m=y=>k*(y+vy),t=y=>.115*(y+vy)/1.65;if(Math.abs(m(y1))>teeW+20)continue;
    const P=(o,h,y)=>[m(y)+sg*o*t(y),y-h*t(y)],A=(ox,y)=>[m(y)+ox*t(y),y],poly=(c,p)=>{g.fillStyle=c;g.beginPath();for(const v of p)g.lineTo(...v);g.closePath();g.fill()},N=14,ys=(a,b)=>Array.from({length:N+1},(_,i)=>a+(b-a)*i/N);
    for(let j=0;j<5;j++){const e=.05+j*.09;poly(`rgba(17,38,26,${(.15-.022*j).toFixed(3)})`,[A(-.58,y1),A(-.58-e-.16,y1+t(y1)*.1),A(-.58-e-.16,y0+t(y0)*.12),A(-.58,y0+t(y0)*.08),A(.58,y0+t(y0)*.05),A(.58,y0)])}
    const box=(w,h0,hf,ya,yb,cT,cS,cE)=>{const Y=ys(ya,yb);poly(cS,[...Y.map(y=>P(-w/2,h0,y)),...Y.slice().reverse().map(y=>P(-w/2,hf(y),y))]);
      poly(cT,[...Y.map(y=>P(-w/2,hf(y),y)),...Y.slice().reverse().map(y=>P(w/2,hf(y),y))]);poly(cE,[P(-w/2,h0,yb),P(w/2,h0,yb),P(w/2,hf(yb),yb),P(-w/2,hf(yb),yb)]);
      g.strokeStyle='#f3cf9a55';g.lineWidth=Math.max(.6,t(yb)*.04);g.beginPath();for(const y of Y)g.lineTo(...P(-w/2,hf(y),y));g.stroke();
      g.strokeStyle='#3b1f0f40';g.beginPath();for(const y of Y)g.lineTo(...P(-w/2,h0,y));g.stroke();
      for(let i=0;i<10;i++){const o=rr(-.45,.45)*w,a=rr(ya,yb),b=Math.min(yb,a+rr(.15,.4)*(yb-ya));g.strokeStyle=i&1?'#5a321a38':'#f0c48a30';g.lineWidth=.6*near(a);g.beginPath();g.moveTo(...P(o,hf(a),a));g.lineTo(...P(o,hf(b),b));g.stroke()}};
    const D=y0-y1,u=y=>(y-y1)/D;
    box(1.15,0,()=>.22,y1,y0,'#b47843','#7a4a29','#94603a');
    box(.84,.22,()=>.40,y1+D*.05,y0-D*.05,'#c18550','#86542f','#a36a3d');
    const ta=y1+D*.13,tb=y0-D*.13,hT=y=>.40+.07+.26*Math.sin(Math.PI*(y-ta)/(tb-ta));box(.50,.40,hT,ta,tb,'#cd9259','#905c34','#b07443');
    {const ym=(ta+tb)/2,d=t(ym)*.32,h=hT(ym);poly('#1d3160',[P(-.17,h,ym-d),P(.17,h,ym-d),P(.17,h,ym+d),P(-.17,h,ym+d)]);poly('#e6e0cf',[P(-.06,h,ym-d*.35),P(.06,h,ym-d*.35),P(.06,h,ym+d*.35),P(-.06,h,ym+d*.35)])}
    for(let i=0;i<170;i++){const y=rr(y1,y0),n=near(y),[x,b]=P(rr(-.70,-.52),0,y);g.strokeStyle=['#9db95777','#40702a77','#c2cf7460','#5c8c3666'][i&3];g.lineWidth=.8*n;g.beginPath();g.moveTo(x,b+rr(0,1.2)*n);g.lineTo(x+rr(-1,1)*n,b-rr(1.5,3.6)*n);g.stroke()}
}
