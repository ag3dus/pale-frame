// ===== SLEEK: how every giant is painted: plates in six dull tones with a panel let into them, seams that mirror each other, limbs built out of layers =====
const cW=['#a8a18d','#7d7667','#514d43','#2f2d28'],cB=['#5b5f61','#363a3c','#232627','#151718'],cG=['#6f7371','#4a4e4d','#303433','#1d2020'],cN=['#484c4d','#2c3031','#1c1f20','#111213'],cY=['#8f7a3e','#625127','#3e3319','#221c0e'],cE=['#6f8478','#48594f','#2f3b35','#1c2420'];
// a plate the way the smaller machines are painted: six dull tones in clusters, a rim, a panel let into it, seams that follow the shape, slots, worn corners
// Every plate is worked out once for each shape it has (to half a pixel) and laid down from memory after that
const plKeep=new Map,plInk=new WeakMap;let plN=0;
function plateC(P,r,o={}){if(o.flat||o.bare)return slabOf(P,r,o);let id=plInk.get(r);if(!id)plInk.set(r,id=++plN);const ox=round(P[0][0]),oy=round(P[0][1]);let key=id+(o.m<0?'<':'>')+(o.sd??'')+(o.sym?'s':'')+(o.nb?'n':'')+(o.plain?'p':'');for(const p of P)key+=','+round((p[0]-ox)*2)+' '+round((p[1]-oy)*2);
 let q=plKeep.get(key);if(!q){const L=[],ink=[LINE,RUST[0]],to={fillStyle:LINE,fillRect(x,y,w,h){let c=ink.indexOf(this.fillStyle);if(c<0)c=ink.push(this.fillStyle)-1;L.push(x,y,w,h,c)}};plateRun(to,P.map(p=>[round((p[0]-ox)*2)/2,round((p[1]-oy)*2)/2]),r,o);if(plKeep.size>2400){let n=600;for(const k of plKeep.keys()){plKeep.delete(k);if(!--n)break}}plKeep.set(key,q={L:Int16Array.from(L),ink})}
 const{L,ink}=q;let c=-1;for(let i=0;i<L.length;i+=5){if(L[i+4]!==c)g.fillStyle=ink[c=L[i+4]];g.fillRect(L[i]+ox,L[i+1]+oy,L[i+2],L[i+3])}}
function plateRun(g,P,r,o){let y0=1e9,y1=-1e9;for(const p of P){y0=min(y0,p[1]);y1=max(y1,p[1])}y0=round(y0);y1=max(y0+1,round(y1));const R=[],T_={},B_={};
 for(let y=y0;y<y1;y++){let a=1e9,b=-1e9;const Y=y+.5;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];if((p[1]<=Y)===(q[1]<=Y))continue;const x=p[0]+(Y-p[1])/(q[1]-p[1])*(q[0]-p[0]);a=min(a,x);b=max(b,x)}if(b>=a)R.push([round(a),max(1,round(b)-round(a)),y])}
 const n=R.length;if(!n)return;let X0=1e9,X1=-1e9,A=0;g.fillStyle=LINE;for(const[x,w,y]of R){g.fillRect(x-1,y,w+2,1);g.fillRect(x,y-1,w,3);X0=min(X0,x);X1=max(X1,x+w);A+=w;for(let i=x;i<x+w;i++){T_[i]??=y;B_[i]=y}}
 const W=X1-X0,far=o.m<0,wide=A/n,C=[r[0],midHex(r[0],r[1]),r[1],midHex(r[1],r[2]),r[2],r[3]],sd=o.sd??round(wide*3+n*7),H_=o.sym?W/2:W,big=!o.nb&&wide>13&&n>15,mid_=wide>6&&n>12,cuts=n>90?[.2,.42,.62,.84]:n>60?[.24,.5,.77]:n>40?[.33,.68]:n>22?[.56]:[],slot=big&&!o.plain&&n>26?.5+rnd(sd,1,3)*.2:0;
 for(const[x,w,y]of R){let c0=null,x0=x;for(let i=x;i<=x+w;i++){let c=null;if(i<x+w){const e=far?X1-1-i:i-X0,u=e/W,h=o.sym?abs(i+.5-(X0+X1)/2):e,v=(y-y0)/n,dl=far?x+w-1-i:i-x,dr=far?i-x:x+w-1-i,du=y-T_[i],dd=B_[i]-y,d=min(dl,dr,du,dd),q=u+.22*(v-.5);
   let t=q<.18?1:q<.44?2:q<.74?3:4;if(v>.86)t++;
   if(rnd(h>>2,(y-y0)>>1,sd)<.04)t++;else if(rnd(h>>1,(y-y0)>>2,sd+1)<.03)t--;
   if(w>3){if(big){if(d===4&&min(dl,dr)<w)t=5;else if(d===5&&(dl===5||du===5))t=max(1,t-1);else if(d<4&&d>0)t=max(1,t-(dl<4||du<4?1:0))}
    if(mid_&&!o.plain)for(let k=0;k<cuts.length;k++){const st=max(2,min(7,round(W*.2))),up=(k+(sd&1))&1?-1:1,a0=H_*.34,q_=h<a0?0:h<a0+st?floor(h-a0):st,sy=y0+round(n*cuts[k])+up*(q_-(st>>1)),z=y-sy;if(z===0)t=5;else if(z===1)t=max(1,t-1);else if(k%2===0&&abs(h-H_*.8)<.6&&z<0&&z>-round(n*.12))t=5}
    if(slot&&d>6){const z=y-y0-round(n*slot);if(z>=5&&z<13&&z%3===2&&(o.sym?h<W*.18:dl<w*.55))t=5}
    if(!dl||!du)t=rnd(e>>1,(y-y0)>>1,sd+4)<.16?0:1;else if(!dr||!dd)t=5}
   else t=!dl||!du?1:t+1;
   c=C[max(0,min(5,t))];if(d<3&&rnd(e,y-y0,sd+6)<.012)c=RUST[0]}
  if(c!==c0){if(c0){g.fillStyle=c0;g.fillRect(x0,y,i-x0,1)}c0=c;x0=i}}}}
const cKit=(X,Y,s)=>{const mk_=m=>{const P=(x,y)=>[X+m*x*s,Y+y*s],sdOf=Q=>{let a=0;for(const[x,y]of Q)a+=abs(x)*3+abs(y);return round(a)},S_=(Q,r,o={})=>plateC(Q.map(([x,y])=>P(x,y)),r,{sd:sdOf(Q),sym:Q.every(([x,y])=>Q.some(([a,b])=>abs(a+x)<.01&&b===y)),...o,m}),ln=(c,w,...Q)=>{for(let i=1;i<Q.length;i++)strokeOf(...P(...Q[i-1]),...P(...Q[i]),c,w)},
 lim=(a,b,w0,w1,r,o={})=>{const F=alongOf(P(...a),P(...b));plateC([F.at(0,-w0*s),F.at(F.L,-w1*s),F.at(F.L,w1*s),F.at(0,w0*s)],r,{sd:round(w0*31+w1*17),...o,m});if(r===cN&&!o.dry){const f=(u,v)=>F.at(F.L*u,v*s);for(const v of[-w0*.45,w0*.35]){const a=f(.12,v),b=f(.88,v);strokeOf(...a,...b,SINW[1],1)}}},
 dia=(x,y,r,c,hole)=>{S_([[x,y-r*1.3],[x+r,y],[x,y+r*1.3],[x-r,y]],[c,c,c,c],{flat:1});if(hole){const[a,b]=P(x,y);box('#0b0c0e',round(a)-1,round(b)-1,2,2)}};return{P,S_,ln,lim,dia,m}};const R=mk_(1),L=mk_(-1);return{...R,R,L,two:f=>{f(L);f(R)}}};
// a number that belongs to a shape, so its wear stays where it is while the limb moves
const sdOf_=Q=>{let a=7;for(const[x,y]of Q)a+=abs(x)*97+abs(y)*31;return round(a)};
const cM=['#8c8573','#665f51','#433f36','#292721'];
// a bone from a to b: t runs along it, v away from the middle of the body
const cBone=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=hypot(dx,dy)||1;return(t,v)=>[a[0]+dx*t+dy/L*v,a[1]+dy*t-dx/L*v]},cPl=(k,B,r,Q,o)=>k.S_(Q.map(q=>B(...q)),r,{sd:sdOf_(Q),...o});
// a leg out of layers: flare behind, thigh, strip, calf flare, shin, ankle guard, knee, two-part foot
function cLeg(k,H,N,A,w,r,r2,o={}){const T=cBone(H,N),C=cBone(N,A),f=o.f||1;k.lim(H,N,w*.5,w*.42,cN);cPl(k,T,r2,[[.02,w*.6],[.28,w*1.5*f],[.42,w*1.42*f],[.78,w*1.12],[1.02,w*.62],[.6,w*.2]]);
 cPl(k,T,r,[[-.08,-w*.55],[-.1,w*.45],[.16,w*1.02],[.52,w*.88],[.84,w*.5],[.9,-w*.1],[.56,-w*.78]]);cPl(k,T,r2,[[.1,-w*.1],[.16,w*.5],[.5,w*.42],[.66,w*.05],[.46,-w*.2]]);if(o.c)k.ln(o.c,1,T(.2,w*.76),T(.5,w*.66),T(.62,w*.42));
 k.lim(N,A,w*.42,w*.34,cN);cPl(k,C,r2,[[.06,w*.5],[.2,w*1.35*f],[.36,w*1.4*f],[.62,w*.92],[.86,w*.3],[.4,w*.1]]);cPl(k,C,r,[[.06,-w*.6],[.04,w*.5],[.26,w*.92],[.6,w*.62],[.92,w*.42],[.97,-w*.34],[.44,-w*.78]]);cPl(k,C,r2,[[.24,-w*.22],[.2,w*.2],[.5,w*.34],[.82,w*.06],[.6,-w*.26]]);
 cPl(k,C,r2,[[.76,-w*.62],[.86,w*.02],[.74,w*.66],[.94,w*.72],[1.02,w*.1],[.95,-w*.6]]);cPl(k,C,r,[[-.26,w*.08],[-.06,w*.7],[.08,w*.6],[.22,w*.02],[.08,-w*.54],[-.06,-w*.6]]);k.ln(o.c||r2[3],1,C(-.12,w*.06),C(.12,w*.03));
 const[x,y]=A;k.S_([[x+3,y-3],[x+w*.9,y-5],[x+w*1.5,y+5],[x+w*.6,y+4]],r2,{sd:round(w*7)});k.S_([[x-w*.5,y-4],[x+w*.45,y-5],[x+w*.72,y+5],[x+w*.24,y+12],[x-w*.34,y+7]],r,{sd:round(w*9)})}
// an arm out of layers. The elbow has a spur, the forearm a second shell
function cArm(k,S,E,W,w,r,r2,o={}){const U=cBone(S,E),F=cBone(E,W);k.lim(S,E,w*.55,w*.5,cN,o);cPl(k,U,r,[[.1,-w*.6],[.06,w*.6],[.3,w*.95],[.66,w*.66],[.8,-w*.2],[.6,-w*.75]]);cPl(k,U,r2,[[.52,-w*.55],[.58,w*.8],[.84,w*.6],[.9,-w*.4]]);
 cPl(k,F,r2,[[-.22,w*1.5],[.06,w*.5],[.5,w*1.0],[.86,w*1.5],[.5,w*1.75],[.08,w*1.45]]);k.lim(E,W,w*.45,w*.4,cN,o);cPl(k,F,r,[[.04,-w*.6],[0,w*.55],[.24,w*1.08],[.62,w*.9],[.95,w*.6],[.98,-w*.5],[.4,-w*.85]]);cPl(k,F,r2,[[.2,-w*.25],[.18,w*.35],[.56,w*.46],[.72,w*.08],[.52,-w*.32]]);cPl(k,F,r2,[[.82,-w*.68],[.8,w*.72],[1,w*.8],[1.03,-w*.62]]);if(o.c)k.ln(o.c,1,F(.26,w*.8),F(.6,w*.68),F(.74,w*.4))}
// a chest: collar, breast plates, keel, ribs that step in, a bare waist
function cTrunk(K,t,b,W,w,r,r2,o={}){const h=b-t,at=u=>t+h*u;for(const x of[-3.4,0,3.4])K.ln(SINW[x?2:1],2,[x,at(.55)],[x*.9,at(1.02)]);
 K.two(k=>{k.S_([[1,at(.5)],[w*1.5,at(.46)],[w*1.7,at(.56)],[w*.9,at(.68)],[1,at(.64)]],r2);k.S_([[1,at(.65)],[w*1.05,at(.63)],[w*1.2,at(.73)],[w*.6,at(.82)],[1,at(.8)]],r2);
  k.S_([[2,at(0)],[W*.72,at(-.05)],[W,at(.08)],[W*.94,at(.28)],[W*.6,at(.5)],[W*.2,at(.42)],[2,at(.26)]],r);k.S_([[W*.36,at(.03)],[W*.8,at(.03)],[W*.84,at(.2)],[W*.56,at(.32)],[W*.3,at(.18)]],r2);k.S_([[W*.7,at(.24)],[W*1.02,at(.14)],[W*.84,at(.44)],[W*.5,at(.56)]],r2);if(o.c)k.ln(o.c,1,[W*.3,at(.38)],[W*.56,at(.44)],[W*.84,at(.26)])});
 K.S_([[-4,at(.02)],[4,at(.02)],[5.4,at(.26)],[3,at(.5)],[0,at(.6)],[-3,at(.5)],[-5.4,at(.26)]],r2)}
function cHips(K,y,w,r,r2){K.two(k=>{k.S_([[w*.4,y],[w*1.25,y-4],[w*1.7,y+7],[w*1.3,y+20],[w*.7,y+13]],r2);k.S_([[w*1.1,y-6],[w*1.5,y-10],[w*2,y+4],[w*1.75,y+16],[w*1.36,y+5]],r)});K.S_([[-w*.8,y-3],[w*.8,y-3],[w*.95,y+6],[w*.36,y+17],[0,y+27],[-w*.36,y+17],[-w*.95,y+6]],r);K.S_([[-w*.3,y+1],[w*.3,y+1],[w*.22,y+13],[0,y+20],[-w*.22,y+13]],r2)}
const cClaw=(k,x,y,r,L,l=1)=>{for(const[a,b,c]of L){const e=[x+(a+b)*.62,y+c*.46];k.S_([[x+a-1.8,y],[x+a+1.8,y],[e[0]+2.2,e[1]],[e[0]-1.6,e[1]+1]],r);k.S_([[e[0]-2.2,e[1]-1],[e[0]+2.6,e[1]-2],[x+b,y+c],[x+b-.6,y+c]],l?cG:r)}};
const cPink=['#8a4650','#6a2c38','#482029','#2a1418'],cT='#5f8f7c',cO='#94502c',cD='#a08a48',cS='#74787a',cI='#4a6a70';
// a whole hand, hanging, back of the hand to you: wrist, palm, knuckles, four fingers in two pieces, a thumb
const cPalm=(k,x,y,r,j,s=1)=>{const p=Q=>Q.map(([a,b])=>[x+a*s,y+b*s]);k.S_(p([[-4,-4],[4,-4],[5,7],[-5,7]]),cN);k.S_(p([[-7,9],[-3,8],[-6,19],[-13,30],[-13,20]]),r);k.S_(p([[-14,23],[-10,26],[-11,40],[-13,38]]),j);
 for(const[a,b,l]of[[-5,-7,27],[-1.6,-2,32],[2,3,30],[5.4,8,24]]){k.S_(p([[a-1.5,20],[a+1.5,20],[b+1.3,21+l*.5],[b-1.3,21+l*.5]]),j);k.S_(p([[b-1.5,20+l*.5],[b+1.5,20+l*.5],[b*.93+.5,21+l],[b*.93-.4,21+l]]),r)}
 k.S_(p([[-6,5],[6,5],[8,14],[7,22],[-6,22],[-7,14]]),r);k.S_(p([[-3,8],[4,8],[6,15],[1,19],[-5,15]]),j);k.ln(r[3],1,...p([[-6,20],[7,20]]))};
const eA='#a87a3c',eAm=['#e0b060','#a87a3c','#6e4c22','#352512'],eG='#7f9a4a',eHz=['#94783f','#6a552c','#41341d','#231d11'];
// ---- a piece of a giant, painted, lit and kept. It is lit again only when its shape has changed by most of a pixel (v = the numbers its shape hangs on), or every few frames for the lamps it passes. If it only moves, the kept picture moves ----
const slkShelf={};
function sleekOn(kind,mark=''){const Z=slkShelf[kind]||(slkShelf[kind]={N:0,M:{}});if(!bare)Z.N++;let nth=0;
 return(id,e,x,y,R,U,D_,draw,v=[],deep_=0,k2='')=>{const j=!still&&e?.fl>0?floor(clock*40)&1?1:-1:0,a0=g.globalAlpha,me=S.p,n=nth++,k=mark+k2+(e?.crk||0),K=Z.M[id]||(Z.M[id]={c:onChip(228,188),k:'',v:[]});x=round(x);y=round(y);R=min(114,ceil(R));U=min(149,ceil(U));D_=min(39,ceil(D_));
  if(deep_&&!me.over&&doing?.k!=='held'&&me.y<deep_&&abs(me.x-x)<R*.6+4&&me.y>y-U+8&&me.y-40<y+D_)covered=1;
  if(!bare&&!(e?.fl>0)&&K.k===k&&(Z.N+n)%5&&v.length===K.v.length&&!v.some((q,i)=>abs(q-K.v[i])>.7)){g.drawImage(K.c,x-114,y-149);towerPut(K.c,0,0,228,188,x-114,y-149)}
  else{lit(x+j,y,()=>{if(j)g.translate(j,0);draw()},0,R,U,null,D_);if(!bare){const q=K.c.getContext('2d');q.clearRect(0,0,228,188);q.drawImage(lay,LX-R,LY-U,R*2,U+D_,114-R,149-U,R*2,U+D_);K.k=e?.fl>0?'':k;K.v=v}}
  if(e?.fl>0&&!bare){g.save();g.globalCompositeOperation='lighter';g.globalAlpha*=.35;g.drawImage(lay,x+j-LX,y-LY);g.restore()}g.globalAlpha=a0}}
// torn meat: a bundle of strands along a bent path. W = [width to one side, to the other] at each point, so no two places are alike
const mR=['#a85a4e','#84403a','#642b29','#451c1c','#2a1011'],mT='#b89a80';
const hRnd=s=>{let a=s*7919%2147483647||7;return()=>(a=a*48271%2147483647)/2147483647};
const eMeat=(k,Q,W,sd,o={})=>{const rn=hRnd(sd),N=o.n||9,n=Q.length-1,at=u=>{const x=clamp(u,0,1)*n,i=min(n-1,floor(x)),f=x-i,g=f*f*(3-2*f),q=j=>Q[clamp(j,0,n)],a=q(i-1),b=q(i),c=q(i+1),d=q(i+2),h=j=>.5*(2*b[j]+(c[j]-a[j])*f+(2*a[j]-5*b[j]+4*c[j]-d[j])*f*f+(3*b[j]-a[j]-3*c[j]+d[j])*f*f*f);return[h(0),h(1),mix(W[i][0],W[i+1][0],g),mix(W[i][1],W[i+1][1],g)]},
  P=(u,v)=>{const[x,y,a,b]=at(u),[x0,y0]=at(u-.02),[x1,y1]=at(u+.02),l=Math.hypot(x1-x0,y1-y0)||1,w=v<0?a*v:b*v;return[x-(y1-y0)/l*w,y+(x1-x0)/l*w]},M=o.m||14,S=[];
 for(let i=0;i<N;i++){const v=(i/(N-1)*2-1)*.92,p=rn()*6,q=.05+rn()*.13,f=3+rn()*5,a=rn()*.1*(o.e??1),b=1-rn()*.12*(o.e??1),T=[];for(let j=0;j<=M;j++){const u=mix(a,b,j/M);T.push(P(u,v+sin(u*f+p)*q))}S.push([T,v,rn()])}
 const go=(T,c,w)=>{for(let j=1;j<T.length;j++)k.ln(c,w(j/T.length),T[j-1],T[j])},w=o.w||5;
 for(const[T]of S)go(T,LINE,()=>w+2);S.sort((a,b)=>a[2]-b[2]);
 // each strand has a dark side, a body and a wet edge
 for(const[T,v,r]of S){const c=clamp(round(1.5+abs(v)*1.3+(r-.5)*1.8),1,3);go(T,mR[4],()=>w+1);go(T,mR[c],()=>w-1);go(T.map(([x,y])=>[x-1,y-1]).filter((_,j)=>(j+round(r*9))%6<4),mR[c-1],()=>1);if(r>.72)go(T.slice(2,7).map(([x,y])=>[x+1,y]),mT,()=>1)}return P};
// a tendril: hangs between two places like a loose wire, thick where it is rooted
const eTend=(k,A,B,sag,w=3,c=1)=>{const T=[];for(let i=0;i<=8;i++){const u=i/8;T.push([mix(A[0],B[0],u)+sin(u*PI*2)*sag*.18,mix(A[1],B[1],u)+sin(u*PI)*sag])}for(const[d,q]of[[2,LINE],[0,mR[c+1]]])for(let i=1;i<9;i++){const r=abs(i-4.5)>2.6?w+1:w;k.ln(q,r+d,T[i-1],T[i])}for(let i=1;i<9;i++)if(i%4)k.ln(mR[c-1],1,[T[i-1][0],T[i-1][1]-1],[T[i][0],T[i][1]-1])};
// a torn end: strands of uneven length that hang free
const eRag=(k,x,y,w,l,sd)=>{const r=hRnd(sd);for(let i=0;i<4;i++){const a=x-w/2+w*i/3+r()*2,h=l*(.35+r()*.9),b=a+(r()-.5)*12,m=[mix(a,b,.3)+(r()-.5)*4,y+h*.55],e=[b,y+h];for(const[q,d]of[[LINE,2],[mR[2],0]]){k.ln(q,4+d,[a,y],m);k.ln(q,1.6+d,m,e)}k.ln(mR[1],1,[a-1,y],[m[0]-1,m[1]]);if(i%2)k.S_([[b-1.4,y+h-1],[b+1.4,y+h-1],[b+1,y+h+3],[b-1,y+h+3]],mR,{flat:1,bare:1})}};
// what is left of a torn-off limb: a cut sleeve, a tapering mass of strands, thin ends that hang. S to E = the piece of limb that stayed, w = half its width, l = how far the meat hangs
const eStump=(k,S,E,w,l,sd)=>{const r=hRnd(sd),F=cBone(S,E),x=E[0],y=E[1];k.lim(S,E,w,w*.9,cN);for(let i=0;i<5;i++){const a=x+(i/4-.5)*w*1.3,b=a+(r()-.5)*9,h=l*(.7+r()*.5),c=[a+(r()-.5)*5,y+h*.55],e=[b,y+h];for(const[q,d]of[[LINE,2],[mR[2+(i&1)],0]]){k.ln(q,2.4+d,[a,y],c);k.ln(q,1+d,c,e)}}
 eMeat(k,[[x-1,y-5],[x+1,y+l*.22],[x-1,y+l*.55]],[[w*.85,w*.8],[w*.7,w*.75],[w*.22,w*.3]],sd,{n:7,w:4,m:9});cPl(k,F,cB,[[.35,-w-2],[.7,-w-1],[1.02,-w*.7],[.82,-w*.2],[1.12,w*.15],[.9,w*.6],[1,w+1],[.4,w+2]])};
// where the knee of a two-part limb goes, out to the side (or up): H, A = hip and ankle, l1, l2 = its halves; it stretches when it has to
const eKnee=(H,A,l1,l2,up)=>{const dx=A[0]-H[0],dy=A[1]-H[1],d=hypot(dx,dy)||1,t=max(1,d/(l1+l2-2)),p=l1*t,q=l2*t,l=max(d,abs(p-q)+1),a=(p*p+l*l-q*q)/(2*l),h=sqrt(max(0,p*p-a*a)),e=[H[0]+dx/d*a+dy/d*h,H[1]+dy/d*a-dx/d*h],f=[H[0]+dx/d*a-dy/d*h,H[1]+dy/d*a+dx/d*h];return((up?e[1]<f[1]:e[0]>f[0])?e:f).map(round)};
