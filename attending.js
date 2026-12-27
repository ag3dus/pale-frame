// ===== THE ATTENDING: the giant of Intake. It hangs from the ceiling by its own spine and has more hands than it needs. Every arm you take off brings it lower, until its open chest is in reach =====
const AT={lift:28,grab:.9,stuck:1.6,slice:1.1,wind:.75,stab:.5,clap:.95,tray:6,swing:235,L:70, // lift = how high it hangs, L = half of an arm; seconds and pixels of its moves
 tool:['hand','saw','pin','pin','claw','claw'],len:[43,58,62,62,44,44],
 S:[[-66,-154],[66,-154],[-34,-128],[34,-128],[-56,-172],[56,-172]],                             // where each arm starts
 rest:[[-92,12,14],[98,10,12],[-50,-2,20],[52,-2,20],[-124,-6,98],[124,-6,98]]};                 // where the end of each tool belongs: x, y, height
const atArms=G=>G.on.reduce((a,b)=>a+b,0),atBusy=(G,i)=>({grab:[0],slice:[1],stitch:[2,3],clap:[4,5]})[G.st]?.includes(i)||false;
giant('attending',{foe:{name:'The Attending',hp:2400,dmg:14,xp:480,line:'It is ready for you now. It was always ready for you.'},radio:'That one seated me, Nine. It was very gentle about it.',
 sections:{aarm:{name:'Arm',aim:5,r:12,sect:{hp:.105,take:.66,bust:.032,plate:.85}},achest:{name:'Chest',aim:4,r:18,sect:{hp:9,take:.8,open:1.9,tag:'Chest'}},aface:{name:'Mask',aim:3,r:14,sect:{hp:9,take:.7}}},
 drop:{slot:'module',name:'Visiting Hours',uniq:'visit',text:'If nothing has touched you for three seconds, you heal 1 percent a second.'},
 art:`
........................
......333333333333......
....3322222222222233....
...322222111111222223...
..32221111111111112223..
..32211111133111111223..
.3221111111331111111223.
.3221111111331111111223.
.3211111111331111111123.
.3211111111331111111123.
.3211111111331111111123.
.3211111111334411111123.
.3211111111113344111123.
.3211111111111133411123.
.3221111111111111111223.
.3221111111111111111223.
..32211111111111111223..
..32221111111111112223..
...322222111111222223...
....3322222222222233....
......333333333333......
........................
........................
........................`,
 rules:{tall:170,rest:'walk',foot:[52,18],says:['It has washed its hands again','It stops being gentle'],
  make(G){Object.assign(G,{far:1.42,h:270,at:0,low:0,sw:0,px:G.x,on:[1,1,1,1,1,1],A:AT.rest.map(([x,y,z])=>[G.x+x*.4,G.y+y,z+30,PI/2]),last:''});for(let i=0;i<6;i++)section(G,'aarm',i);section(G,'achest',0);section(G,'aface',0);this.place(G)},
  vec:G=>[G.x,G.y,G.h,G.low,G.sw,...G.A.flat()],
  place(G){const up=(1-G.low)*AT.lift+G.h;for(const e of partsOf(G)){if(e.k==='aarm'){const a=G.A[e.part],down=atBusy(G,e.part)&&a[2]<8;e.stuck=down?1:0;e.x=a[0];if(down){e.y=a[1];e.z=10;e.hi=0;e.box=[15,-46,8]}else{e.y=G.y+14;const b=a[1]-a[2]-G.h-e.y;e.z=max(16,18-b);e.hi=a[2]+G.h>36?1:0;e.box=[14,b-50,b+4]}}
    else if(e.k==='achest'){e.x=G.x;e.y=G.y+12;e.hi=G.low<.6||G.h>20?1:0;e.z=e.hi?100+up:18;e.box=[28,-150-up-12,-62-up-12]}else{e.x=G.x;e.y=G.y+6;e.hi=1;e.z=180+up;e.box=[20,-212-up-6,-152-up-6]}}},
  solid:G=>G.h<20&&G.low>.6?[[G.x,G.y-2,34,14]]:[], // while it hangs high you can walk under it
  frame(G){return[clamp((G.x-eye.x)*.4,70-VW/2,VW/2-70),clamp((G.y-104-eye.y)*.78,40-VH/2,VH/2-64)]},
  uses:(G,e)=>e?.k!=='aarm'||atBusy(G,e.part),
  sink(G,t,dt){G.low+=clamp(t-G.low,-dt*1.2,dt*1.6)},
  always(G,dt){const lost=6-atArms(G);if(!['swing','open','daze'].includes(G.st))this.sink(G,lost>4?1:lost*.13,dt);
   G.sw=mix(G.sw,clamp((G.px-G.x)/max(dt,.001)*.16,-34,34),min(1,dt*4));G.px=G.x;
   for(let i=0;i<6;i++)if(G.on[i]&&!atBusy(G,i)){const r=AT.rest[i],a=G.A[i],k=min(1,dt*5),limp=G.st==='open'||G.st==='daze';a[0]=mix(a[0],G.x+r[0]*(limp?.8:1)+sin(clock*1.3+i*2)*3+G.sw*.8,k);a[1]=mix(a[1],G.y+r[1],k);a[2]=mix(a[2],limp?4:r[2]-(i>3?G.low*30:0)+sin(clock*1.7+i)*3,k);a[3]=mix(a[3],PI/2+(i&1?.12:-.12)*(i>3?-1.6:1),k)}},
  enter(G,dt){G.h=max(0,270*(1-ease(G.at,0,1.9)));if(!G.dn&&G.at>.05){G.dn=1;snd('chain');snd('reel')}if(G.at>2.1&&!G.met)reveal(G);if(G.at>3.4){G.dn=0;this.calm(G,.6)}},
  walk(G,dt,pw,{p,sp,dx,dy,d}){const n=atArms(G),v=(34+(6-n)*3)*sp,ex=p.x-G.x,ey=p.y-46-G.y,q=hypot(ex,ey);if(q>22){G.x+=ex/q*v*dt;G.y+=ey/q*v*dt}this.keep(G);if(this.turnUp(G)||G.wait>0||p.over)return;
   const L=[],near=abs(dx)<100&&dy>-6&&dy<112;if(G.on[0])L.push('grab','grab');if(G.on[1]&&near)L.push('slice','slice');if(G.on[2]||G.on[3])L.push('stitch');if((G.on[4]||G.on[5])&&(G.ph>0||n<5))L.push('clap');if(G.ph>0||n<2)L.push('tray');if(d>90||n<4)L.push('swing');if(!L.length)L.push('tray');
   const s=pick(new Set(L).size>1?L.filter(x=>x!==G.last):L);G.last=s;this.goto(G,s,s==='grab'?AT.grab:s==='slice'?AT.wind:s==='stitch'?AT.stab+.25:s==='clap'?AT.clap:s==='tray'?.6:.95,{tx:p.x,ty:p.y,hit:0});snd(s==='slice'?'reel':'servo')},
  keep(G){G.x=clamp(G.x,(AR.x+5.5)*T,(AR.x+AR.w-5.5)*T);G.y=clamp(G.y,(AR.y+4)*T,(AR.y+AR.h-5)*T)},
  // the body slides along so that a hand can get there
  follow(G,dt,k=90){const x=clamp(G.x,G.tx-60,G.tx+60),y=clamp(G.y,G.ty-84,G.ty-20);G.x+=clamp(x-G.x,-k*dt,k*dt);G.y+=clamp(y-G.y,-k*dt,k*dt);this.keep(G)},
  // the hand comes down flat on where you stand, and lies there for a moment
  grab(G,dt,pw,{p}){const a=G.A[0];if(!G.on[0])return this.calm(G);
   if(G.n===0){const u=1-clamp(G.tm/AT.grab,0,1),k=min(1,dt*9);if(u<.62){G.tx=mix(G.tx,p.x,min(1,dt*6));G.ty=mix(G.ty,p.y,min(1,dt*6))}this.follow(G,dt);a[0]=mix(a[0],G.tx,k);a[1]=mix(a[1],G.ty,k);a[2]=mix(a[2],78,k);a[3]=mix(a[3],PI/2,k);if(!G.hot&&G.tm<.38){G.hot=1;this.warnAt(G,G.tx,G.ty-20,20,1)}if(G.tm<=0){G.n=1;G.tm=.12;G.az=a[2];G.ax=a[0];G.ay=a[1]}}
   else if(G.n===1){const u=1-clamp(G.tm/.12,0,1);a[0]=mix(G.ax,G.tx,u);a[1]=mix(G.ay,G.ty,u);a[2]=G.az*(1-u*u);if(G.tm<=0){a[2]=0;if(hypot(p.x-G.tx,(p.y-G.ty)*1.15)<34&&parryOpen()&&facingIt(G.tx,G.ty))return this.parried(G);G.n=2;G.tm=AT.stuck;this.pound(G,G.tx,G.ty,pw,{hit:30,R:G.ph>1?86:0,q:pw*.45})}}
   else if(G.tm<=0)this.calm(G)},
  // the saw goes round in front of it, a hand above the floor
  slice(G,dt,pw,{p}){const a=G.A[1],at=u=>{const f=mix(-.2,PI+.2,u);return[G.x+cos(f)*104,G.y+16+sin(f)*70,f]};if(!G.on[1])return this.calm(G);
   if(G.n===0){const q=at(0),k=min(1,dt*7);a[0]=mix(a[0],q[0],k);a[1]=mix(a[1],q[1],k);a[2]=mix(a[2],G.tm<.2?4:30,k);a[3]=mix(a[3],q[2],k);if(!G.hot&&G.tm<.36){G.hot=1;this.warnAt(G,q[0],q[1],10,0)}if(random()<dt*20)fx.sparks(a[0],a[1]-a[2],-PI/2,1);if(G.tm<=0){G.n=1;G.tm=AT.slice;G.hit=0;snd('blade')}}
   else{const q=at(ease(1-G.tm/AT.slice,0,1));a[0]=q[0];a[1]=q[1];a[2]=4;a[3]=q[2];if(random()<dt*50)fx.sparks(q[0],q[1]-2,q[2]-PI/2,1);circleTiles(q[0],q[1],9,99);const f=q[2],r=clamp((p.x-G.x)*cos(f)+(p.y-G.y-16)*sin(f),30,108),X=G.x+cos(f)*r,Y=G.y+16+sin(f)*min(r,72);if(!G.hit&&!p.over&&!(p.jump>0)&&!(p.dash>0)&&hypot(p.x-X,p.y-Y)<15&&r>48){G.hit=1;this.fling(G.x,G.y,200);hurtHero(pw*.9,X,Y,0,null,1)}if(G.tm<=0)this.calm(G)}},
  // the two needles, one after the other, wherever you go. The last one sticks
  stitch(G,dt,pw,{p}){const L=[2,3].filter(i=>G.on[i]),N=4+G.ph*2;if(!L.length)return this.calm(G);if(G.n>=N){if(G.tm<=0)this.calm(G);return}
   const i=L[G.n%L.length],a=G.A[i],k=min(1,dt*13),o=G.A[L[(G.n+1)%L.length]];if(o!==a&&G.tm<AT.stab*.6)o[2]=mix(o[2],44,min(1,dt*8));
   if(G.tm>.15){G.tx=mix(G.tx,p.x,min(1,dt*11));G.ty=mix(G.ty,p.y,min(1,dt*11));a[2]=mix(a[2],46,k)}else a[2]=max(0,G.tm/.15*46);this.follow(G,dt,120);a[0]=mix(a[0],G.tx,k);a[1]=mix(a[1],G.ty,k);a[3]=mix(a[3],PI/2,k);if(!G.hot&&G.tm<.3){G.hot=1;this.warnAt(G,G.tx,G.ty-16,16,1)}
   if(G.tm<=0){a[0]=G.tx;a[1]=G.ty;a[2]=0;G.hot=0;G.n++;fx.crater(G.tx,G.ty,7);fx.dust(G.tx,G.ty+2,4);fx.shake(3);snd('clank');circleTiles(G.tx,G.ty,7,99);if(!p.over&&!(p.jump>0)&&!(p.dash>0)&&hypot(p.x-G.tx,p.y-G.ty)<15){if(parryOpen()&&facingIt(G.tx,G.ty))return this.parried(G);hurtHero(pw*.5,G.tx,G.ty,0,null,1)}G.tm=G.n>=N?1.2:AT.stab}},
  // the two claws come down on both sides of you and the floor jumps
  clap(G,dt,pw,{p}){const L=[4,5].filter(i=>G.on[i]);if(!L.length)return this.calm(G);const X=i=>G.tx+(i===4?-46:46);
   if(G.n===0){const k=min(1,dt*8);if(G.tm>.4){G.tx=mix(G.tx,p.x,min(1,dt*6));G.ty=mix(G.ty,p.y,min(1,dt*6))}this.follow(G,dt);for(const i of L){const a=G.A[i];a[0]=mix(a[0],X(i),k);a[1]=mix(a[1],G.ty,k);a[2]=mix(a[2],104,k);a[3]=mix(a[3],PI/2,k)}if(!G.hot&&G.tm<.42){G.hot=1;this.warnAt(G,G.tx,G.ty-26,26,0)}if(G.tm<=0){G.n=1;G.tm=.13}}
   else if(G.n===1){const u=1-clamp(G.tm/.13,0,1);for(const i of L){const a=G.A[i];a[0]=X(i);a[1]=G.ty;a[2]=104*(1-u*u)}if(G.tm<=0){G.n=2;G.tm=AT.stuck;for(const i of L){G.A[i][2]=0;this.pound(G,X(i),G.ty,pw*.8,{hit:26,R:78,q:pw*.45})}}}
   else if(G.tm<=0)this.calm(G)},
  // trays of instruments, from wherever it keeps them up there
  tray(G,dt,pw,{p}){if(G.n===0){if(G.tm<=0){G.n=1;G.tm=.9;snd('clank');for(let i=0;i<AT.tray+G.ph;i++){const a=random()*6.3,r=i?rr(24,84):0;mark(clamp(p.x+cos(a)*r,(AR.x+2)*T,(AR.x+AR.w-2)*T),clamp(p.y+sin(a)*r*.8,(AR.y+2)*T,(AR.y+AR.h-2)*T),14,.9+i*.13,pw*.55,{arc:1,sx:G.x+rr(-60,60),sy:G.y-190})}}}else if(G.tm<=0)this.calm(G)},
  // it lets itself hang down and swings through the room, coat first. Then it has to stop swinging
  swing(G,dt,pw,{p}){if(G.n===0){this.sink(G,.7,dt);if(G.tm>.3){G.tx=p.x;G.ty=p.y}if(!G.hot&&G.tm<.42){G.hot=1;this.warnAt(G,G.x,G.y-20,20,0)}const a=G.ra=atan2(G.ty-G.y,G.tx-G.x);G.x-=cos(a)*34*dt;G.y-=sin(a)*24*dt;this.keep(G);if(G.tm<=0){G.n=1;G.tm=.85;G.hit=0;snd('growl')}}
   else if(G.n===1){const x0=G.x,y0=G.y;this.sink(G,.7,dt);G.x+=cos(G.ra)*AT.swing*dt;G.y+=sin(G.ra)*AT.swing*.8*dt;this.keep(G);if(random()<dt*50)fx.dust(G.x+rr(-30,30),G.y+6,2);circleTiles(G.x,G.y+2,26,99);if(!G.hit&&!p.over&&!(p.dash>0)&&abs(p.x-G.x)<36&&abs(p.y-G.y-4)<24){G.hit=1;this.fling(G.x,G.y,300);hurtHero(pw*1.1,G.x,G.y,0,null,1)}if(G.tm<=0||hypot(G.x-x0,G.y-y0)<20*dt){G.n=2;G.tm=1.7;G.open=1.7;fx.shake(6);snd('chain')}}
   else{this.sink(G,1,dt);G.x+=sin(G.tm*7)*G.tm*22*dt;if(G.tm<=0)this.calm(G)}},
  still(G,dt){if(G.st==='open'||G.st==='daze')this.sink(G,1,dt)},
  bust(G,e){fx.stop(.08);fx.shake(8);snd('smash');const i=e.part,a=G.A[i],was=atBusy(G,i);G.on[i]=0;fx.blast(a[0],a[1]-a[2]-20,14);fx.blood(a[0],a[1]-a[2]-30,random()*6,28,30);fx.bits(a[0],a[1],WHT,24);if(was||G.st==='walk'){this.goto(G,'daze',1.4);G.open=1.4}if(!atArms(G))toast('It has no hands left','boss')},
  secs(G){const E=partsOf(G);return'Arms '+[0,1,2,3,4,5].map(i=>{const e=E.find(e=>e.k==='aarm'&&e.part===i);return!e?'x':S.time-(e.hc??-9)<.16?'h':''+(e.crk||0)}).join('')},
  metal:PALE,
  layers(G){const P=this.look(G),v=P.v,X=v[0],up=(1-v[3])*AT.lift+v[2]-(still?0:sin(clock*1.6)*1.4),Y=v[1]-up,E={},L=[],p=S.p;for(const e of partsOf(G))E[e.k+e.part]=e;atSway=v[4];
   const jit=e=>!still&&e?.fl>0?floor(clock*40)&1?1:-1:0,put=(e,x,y,draw,R,U,D_)=>{const j=jit(e);lit(x+j,y,()=>{if(j)g.translate(j,0);draw()},0,min(114,ceil(R)),min(149,ceil(U)),null,min(39,ceil(D_)));if(e?.fl>0&&!bare){g.save();g.globalCompositeOperation='lighter';g.globalAlpha*=.4;g.drawImage(lay,round(x+j)-LX,round(y)-LY);g.restore()}},
    span=(e,Q,m,draw)=>{const xs=Q.map(q=>q[0]),ys=Q.map(q=>q[1]),x=(min(...xs)+max(...xs))/2,b=max(...ys)+m,t=min(...ys)-m,y=max(b-38,min(b-14,t+148));put(e,x,y,draw,max(...xs)-x+m,y-t,b-y+2)};
   const hide=!p.over&&abs(p.x-X)<50&&p.y<v[1]+2&&p.y-40>Y-200;
   for(let i=0;i<6;i++){const m=i&1?1:-1,b=i>1?1:0,[sx,sy]=AT.S[i],q=[X+sx+atSway*(sy+290)/290,Y+sy];if(!G.on[i]){L.push([v[1]+(b?-9:5),()=>span(null,[q,[q[0]+m*20,q[1]+30]],10,()=>atStump(q,m))]);continue}
    const a=v.slice(5+i*4,9+i*4),e=E['aarm'+i],busy=atBusy(G,i),c=cos(a[3]),s=sin(a[3]),n=AT.len[i],tip=[a[0],a[1]-a[2]-v[2]],w=[tip[0]-c*n,tip[1]-s*n],dx=w[0]-q[0],dy=w[1]-q[1],d=hypot(dx,dy)||1,h=sqrt(max(80,AT.L*AT.L-d*d/4)),k=i>3?-.9:-.2,el=[(q[0]+w[0])/2+m*h*(i>3?.55:.9),(q[1]+w[1])/2+h*k],z=busy?max(v[1]+5,a[1]+4):v[1]+(b?-9:5);
    if(busy&&a[2]>4){const f=min(1,a[2]/150);L.push([v[1]-60,()=>{g.globalAlpha=.4;oval(a[0],a[1]+3,8+14*(1-f),4+6*(1-f),INK,1);g.globalAlpha=1}])}
    L.push([min(z,v[1]+(b?-9:5)),()=>span(e,[q,el],13,()=>atUpper(q,el,m,b,i*7,e?.crk||0))]);L.push([z+.1,()=>span(e,[el,w,tip,[el[0]+m*9,el[1]-20]],15,()=>atFore(el,w,m,AT.tool[i],b,i*7,a[3],e?.crk||0))])}
   L.push([v[1]-1,()=>{put(null,X,Y-180,()=>attSpine(X,Y),24,116,8);put(E.achest0,X+atSway*.6,Y-28,()=>attBody(X,Y),66,146,39);put(null,X+atSway*.3,Y-140,()=>attTop(X,Y),114,68,14);g.globalAlpha=1}]);
   L.push([v[1],()=>{put(E.aface0,X+atSway*.35,Y-120,()=>attHead(X,Y),42,125,10);g.globalAlpha=1}]);if(hide)seeMe(L,v[1]+1);return L}}});

// ---- how it looks: a surgeon made of folded plate. Everything hangs from the ceiling, so it swings from the top: atSway = how far its feet are behind ----
const WHT=['#8c8b7e','#5e5f57','#3d3f3b','#252725'],TEA=['#456361','#2a4443','#1a2d2d','#0f1b1c'],DRY=['#7a2420','#571a18','#3a1211','#230b0b'],HOLE=['#4a1c1a','#2e1110','#190b0a','#0d0605'];
let atSway=0;
// a set of brushes around one point: single plates, mirrored pairs, lines, cables
const gKit=(X,Y,lean=0)=>{const at_=(x,y)=>[X+x+lean*(y+290)/290,Y+y],T_=Q=>Q.map(([x,y])=>at_(x,y)),S_=(Q,r,o)=>slabOf(T_(Q),r,o),pr=(Q,r,o={})=>{S_(Q,r,{...o,m:-1});S_(mirP(Q),r,{...o,m:1,s:o.s===undefined?undefined:o.s+7})},ln=(x0,y0,x1,y1,c,w)=>{for(const m of[-1,1])strokeOf(...at_(m*x0,y0),...at_(m*x1,y1),c,w)},cd=(x0,y0,x1,y1,s,r,w)=>{for(const m of[-1,1])cord(...at_(m*x0,y0),...at_(m*x1,y1),s,r,w)};return{at_,S_,pr,ln,cd}};
// one arm, in two pieces: S, El, W = shoulder, elbow, wrist on the screen, m = side, b = one of the far ones, q = how damaged
function atUpper(S,El,m,b,s,q){const d=r=>b?deep(r):r,wh=d(WHT),dk=d(RAMP.soot),gm=d(GUNM),te=d(TEA),U=alongOf(S,El);
 plateOn(U,m,[[0,-4],[1,-3],[1,3],[0,4]],dk);sinew(U,m,.02,.35,4);cord(...U.at(2,6*m),...U.at(U.L-2,5*m),4,d(SINW),2);plateOn(U,m,[[.25,-6],[.55,-9],[1,-6],[1,4],[.6,6],[.3,5]],wh,{s:s+1,cut:.62,run:.3});if(q>0)strokeOf(...U.at(U.L*.5,-8*m),...U.at(U.L*.7,4*m),LINE,2)}
function atFore(El,W,m,tool,b,s,rot,q){const d=r=>b?deep(r):r,wh=d(WHT),dk=d(RAMP.soot),gm=d(GUNM),te=d(TEA),N=alongOf(El,W);
 plateOn(N,m,[[0,-3],[1,-2],[1,2],[0,3]],dk);sinew(N,m,.06,.34,4);plateOn(N,m,[[.22,-5],[.36,-9],[.9,-4],[.98,3],[.4,6]],wh,{s:s+2,cut:.6,run:.3});plateOn(N,m,[[.3,-9],[.36,-15],[.7,-8],[.6,-5]],te,{s:s+3});strokeOf(...N.at(N.L*.44,-2*m),...N.at(N.L*.9,0),wh[2]);
 plateOn(alongOf(El,[El[0]+m*9,El[1]-22]),m,[[-.25,-6],[.3,-6],[1,0],[.3,6],[-.25,7]],gm,{s:s+4,cut:.6});hub(...El,5,dk,0);cube(...El,2,d(MUST));
 if(q>0)strokeOf(...N.at(N.L*.3,-7*m),...N.at(N.L*.55,4*m),LINE,2);
 const c=cos(rot),n=sin(rot),P=(u,v)=>[W[0]+c*u-n*v,W[1]+n*u+c*v],Q=(l,r,o)=>slabOf(l.map(([u,v])=>P(u,v)),r,o);
 if(tool==='hand'){for(const[v,l,a]of[[-11,34,-7],[-4,43,-3],[4,42,2],[11,32,6]]){Q([[4,v-2.5],[16,v+a*.3-2.5],[16,v+a*.3+2.5],[4,v+2.5]],gm);Q([[15,v+a*.4-3],[l*.6,v+a*.8-3.4],[l,v+a*1.3],[l*.6,v+a*.8+2],[15,v+a*.4+3]],wh,{cut:.5,run:.1})}Q([[-6,-7],[6,-14],[12,-11],[12,11],[6,14],[-6,7]],wh,{s:s+5,cut:.55});box(te[1],...P(2,-5),5,3)}
 if(tool==='saw'){Q([[-5,-5],[10,-6],[10,6],[-5,5]],gm);Q([[8,-5],[14,-12],[52,-9],[60,0],[52,3],[14,6]],PALE,{cut:.5,run:.1});for(let i=0;i<8;i++)Q([[15+i*5,5.6-i*.3],[19+i*5,5.3-i*.3],[16+i*5,10-i*.3]],wh,{flat:1});Q([[20,-7],[46,-5],[46,-3],[20,-4]],dk,{flat:1})}
 if(tool==='pin'){Q([[-5,-6],[8,-8],[24,-7],[24,7],[8,8],[-5,6]],gm,{s});Q([[10,-4],[22,-4],[22,4],[10,4]],SINW,{cut:.5});Q([[24,-3],[32,-1.4],[62,0],[32,1.4],[24,3]],PALE,{cut:.5})}
 if(tool==='claw'){Q([[-5,-6],[8,-8],[12,0],[8,8],[-5,6]],gm,{s});for(const k of[-1,1])Q([[6,k*5],[22,k*15],[44,k*6],[24,k*9],[10,k*1]],wh,{cut:.5})}
}
function atStump(H,m){const e=[H[0]+m*17,H[1]+5],T_=alongOf(H,e),fl=RAMP.flesh;plateOn(T_,m,[[0,-5],[1,-4],[1,4],[0,5]],RAMP.soot);sinew(T_,m,.2,1,5);cord(...e,e[0]+m*6,e[1]+18,3,fl,3);cord(e[0]-m*3,e[1]+2,e[0],e[1]+22,2,RAMP.soot,2);for(let i=0;i<5;i++)box(fl[i%3],e[0]+m*(i%3)*2-1,e[1]-3+i,3,2)}
// the body in three pieces, each lit on its own: the spine, the coat with the open chest, the shoulders
function attSpine(X,Y){const{at_,S_,cd}=gKit(X,Y,atSway),dk=RAMP.soot;
 // the spine it hangs by
 cd(8,-290,14,-178,6,dk,3);cd(3,-290,5,-178,2,SINW,3);for(let i=0;i<11;i++){const y=-286+i*11;S_([[-7,y],[7,y],[4,y+9],[-4,y+9]],WHT,{s:i,cut:.55});for(const m of[-1,1])S_([[m*5,y+1],[m*15,y-3],[m*6,y+6]],GUNM,{flat:1})}}
function attBody(X,Y){const{at_,S_,pr,ln,cd}=gKit(X,Y,atSway),dk=RAMP.soot;
 // coat tails: long blades, the far ones dark
 pr([[-12,-84],[-28,-92],[-46,-52],[-50,-6],[-38,-26],[-20,-46]],deep(TEA),{s:20,cut:.6});pr([[-4,-74],[-17,-88],[-27,-52],[-26,4],[-15,-16],[-5,-38]],WHT,{s:22,cut:.58,run:.2});ln(12,-70,20,-14,WHT[2]);S_([[5,-74],[17,-86],[25,-56],[24,-30],[19,-44],[16,-22],[12,-46],[8,-40]],DRY,{s:23,cut:.55});S_([[-13,-60],[-24,-58],[-26,-20],[-21,-32],[-18,-14]],DRY,{s:25,cut:.55});
 // the open chest
 S_([[-36,-156],[36,-156],[34,-116],[18,-78],[0,-66],[-18,-78],[-34,-116]],HOLE,{cut:.7});for(let i=0;i<4;i++)cd(4+i*2,-152+i*3,8+i*3,-82,4-i,i%2?SINW:RAMP.flesh,3);
 for(let i=0;i<5;i++){const w=33-i*4,y=-140+i*13;pr([[-w,y-6],[-w-3,y+1],[-w*.6,y+8],[-6,y+5],[-w*.6,y+3]],PALE,{cut:.6})}
 {const[x,y]=at_(0,-112);hub(x,y,8,['#ffcf8a','#e07a30','#8f3a1c','#3a1610'],0);box('#ffe9bf',x-3,y-6,4,3);for(const m of[-1,1]){cord(x+m*8,y-2,...at_(m*26,-134),4,SINW,2);cord(x+m*7,y+4,...at_(m*18,-90),3,SINW,2)}}
 pr([[-14,-160],[-32,-170],[-42,-140],[-37,-104],[-22,-74],[-27,-110]],WHT,{s:26,cut:.6,run:.2});pr([[-37,-128],[-45,-134],[-41,-98],[-26,-74],[-34,-104]],TEA,{s:28});for(const m of[-1,1])cube(...at_(m*30,-92),2)}
function attTop(X,Y){const{at_,pr,ln,cd}=gKit(X,Y,atSway),dk=RAMP.soot;
 pr([[-20,-164],[-42,-186],[-78,-198],[-112,-186],[-90,-172],[-76,-146],[-52,-136],[-34,-146]],WHT,{s:30,cut:.54,run:.36});pr([[-40,-186],[-76,-197],[-100,-201],[-112,-190],[-99,-189],[-111,-172],[-93,-181],[-74,-187],[-46,-178]],TEA,{s:32,cut:.6});pr([[-50,-188],[-59,-206],[-65,-192]],WHT,{cut:.5});pr([[-73,-195],[-85,-207],[-88,-198]],WHT,{cut:.5});ln(44,-172,82,-178,WHT[2]);
 cd(20,-150,58,-146,8,SINW,3);cd(18,-144,50,-138,8,dk,2);for(const m of[-1,1]){const[x,y]=at_(m*40,-160);box('#1b1a16',x-4,y-4,8,8);box(MUST[1],x-3,y-3,6,6);box(MUST[0],x-3,y-3,6,2);box(MUST[2],x-3,y+2,6,1)} // no pure black round it: on a plate this big that would cut the light into squares
}
function attHead(X,Y){const{at_,S_,pr,ln}=gKit(X,Y,atSway),dk=RAMP.soot,B_=['#0c0d0c','#0c0d0c','#0c0d0c','#0c0d0c'];
 for(let i=-2;i<3;i++)cord(...at_(i*3,-176),...at_(i*6,-150),0,i&1?SINW:dk,3);
 // a hood of the coat's cloth, its ends in points
 pr([[-4,-218],[-16,-208],[-25,-190],[-31,-160],[-24,-168],[-22,-148],[-15,-164],[-13,-190]],deep(TEA),{s:45,cut:.55});
 // a long skull, all brow and jaw
 pr([[0,-210],[-9,-206],[-16,-194],[-14,-178],[-10,-162],[-6,-146],[0,-138]],WHT,{s:40,cut:.55,run:.15});
 S_([[-17,-196],[-13,-207],[0,-216],[13,-207],[17,-196],[7,-193],[0,-182],[-7,-193]],TEA,{s:42,cut:.52,run:.05});
 // two pairs of eyes, the lower ones smaller
 for(const m of[-1,1]){S_([[m*2,-183],[m*4,-189],[m*15,-195],[m*14,-187],[m*7,-181]],B_,{flat:1});strokeOf(...at_(m*5,-185),...at_(m*12,-190),'#b8261c',2);strokeOf(...at_(m*7,-186),...at_(m*11,-189),'#ff9a6a',1);S_([[m*3,-178],[m*10,-182],[m*9,-176],[m*4,-174]],B_,{flat:1});strokeOf(...at_(m*5,-177),...at_(m*8,-179),'#d8402c',1)}
 // the mask was tied over its mouth. The mouth came through
 pr([[-3,-174],[-12,-177],[-15,-168],[-10,-152],[-5,-144],[-7,-158]],TEA,{s:44,cut:.55,run:.1});S_([[-6,-170],[6,-170],[7,-156],[3,-143],[0,-139],[-3,-143],[-7,-156]],HOLE,{flat:1});
 pr([[-7,-171],[-3.5,-171],[-4.5,-155]],PALE,{flat:1});S_([[-2.5,-171],[2.5,-171],[0,-161]],PALE,{flat:1});pr([[-5.5,-143],[-2,-140],[-3,-151]],PALE,{flat:1});
 S_([[-5,-146],[5,-146],[3,-132],[1,-140],[-1,-126],[-3,-138]],DRY,{flat:1});ln(12,-176,17,-184,dk[1],1)}
