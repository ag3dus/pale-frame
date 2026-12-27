// ===== THE ATTENDING: the giant of Intake. It hangs from the ceiling by its own spine and has more hands than it needs. Every arm you take off brings it lower, until its open chest is in reach =====
const AT={lift:28,grab:.9,stuck:1.6,slice:1.1,wind:.75,stab:.5,clap:.95,tray:6,swing:235, // lift = how high it hangs; seconds and pixels of its moves
 tool:['hand','saw','pin','pin','claw','claw'],len:[43,66,62,62,30,30],
S:[[38,-196],[38,-196],[34,-184],[34,-184],[34,-206],[34,-206]],B:[[88,78],[88,78],[74,68],[74,68],[70,66],[70,66]],D:16, // where each arm starts, how long its two halves are, how far down the body is drawn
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
    else if(e.k==='achest'){e.x=G.x;e.y=G.y+12;e.hi=G.low<.6||G.h>20?1:0;e.z=e.hi?120+up:18;e.box=[28,-178-up-12,-66-up-12]}else{e.x=G.x;e.y=G.y+6;e.hi=1;e.z=200+up;e.box=[20,-240-up-6,-180-up-6]}}},
  solid:G=>G.h<20&&G.low>.6?[[G.x,G.y-2,34,14]]:[], // while it hangs high you can walk under it
  frame(G){return[clamp((G.x-eye.x)*.4,70-VW/2,VW/2-70),clamp((G.y-114-eye.y)*.78,40-VH/2,VH/2-64)]},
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
  tray(G,dt,pw,{p}){if(G.n===0){if(G.tm<=0){G.n=1;G.tm=.9;snd('clank');for(let i=0;i<AT.tray+G.ph;i++){const a=random()*6.3,r=i?rr(24,84):0;mark(clamp(p.x+cos(a)*r,(AR.x+2)*T,(AR.x+AR.w-2)*T),clamp(p.y+sin(a)*r*.8,(AR.y+2)*T,(AR.y+AR.h-2)*T),14,.9+i*.13,pw*.55,{arc:1,sx:G.x+rr(-60,60),sy:G.y-210})}}}else if(G.tm<=0)this.calm(G)},
  // it lets itself hang down and swings through the room, coat first. Then it has to stop swinging
  swing(G,dt,pw,{p}){if(G.n===0){this.sink(G,.7,dt);if(G.tm>.3){G.tx=p.x;G.ty=p.y}if(!G.hot&&G.tm<.42){G.hot=1;this.warnAt(G,G.x,G.y-20,20,0)}const a=G.ra=atan2(G.ty-G.y,G.tx-G.x);G.x-=cos(a)*34*dt;G.y-=sin(a)*24*dt;this.keep(G);if(G.tm<=0){G.n=1;G.tm=.85;G.hit=0;snd('growl')}}
   else if(G.n===1){const x0=G.x,y0=G.y;this.sink(G,.7,dt);G.x+=cos(G.ra)*AT.swing*dt;G.y+=sin(G.ra)*AT.swing*.8*dt;this.keep(G);if(random()<dt*50)fx.dust(G.x+rr(-30,30),G.y+6,2);circleTiles(G.x,G.y+2,26,99);if(!G.hit&&!p.over&&!(p.dash>0)&&abs(p.x-G.x)<36&&abs(p.y-G.y-4)<24){G.hit=1;this.fling(G.x,G.y,300);hurtHero(pw*1.1,G.x,G.y,0,null,1)}if(G.tm<=0||hypot(G.x-x0,G.y-y0)<20*dt){G.n=2;G.tm=1.7;G.open=1.7;fx.shake(6);snd('chain')}}
   else{this.sink(G,1,dt);G.x+=sin(G.tm*7)*G.tm*22*dt;if(G.tm<=0)this.calm(G)}},
  still(G,dt){if(G.st==='open'||G.st==='daze')this.sink(G,1,dt)},
  bust(G,e){fx.stop(.08);fx.shake(8);snd('smash');const i=e.part,a=G.A[i],was=atBusy(G,i);G.on[i]=0;fx.blast(a[0],a[1]-a[2]-20,14);fx.blood(a[0],a[1]-a[2]-30,random()*6,28,30);fx.bits(a[0],a[1],cW,24);if(was||G.st==='walk'){this.goto(G,'daze',1.4);G.open=1.4}if(!atArms(G))toast('It has no hands left','boss')},
  secs(G){const E=partsOf(G);return'Arms '+[0,1,2,3,4,5].map(i=>{const e=E.find(e=>e.k==='aarm'&&e.part===i);return!e?'x':S.time-(e.hc??-9)<.16?'h':''+(e.crk||0)}).join('')},
  metal:cW,
  layers(G){const P=this.look(G),v=P.v,X=v[0],up=(1-v[3])*AT.lift+v[2]-(still?0:sin(clock*1.6)*1.4),Y=v[1]-up,E={},L=[],p=S.p;for(const e of partsOf(G))E[e.k+e.part]=e;
   // it swings from the ceiling, so the lower a piece hangs, the further behind it is
   const put=sleekOn('attending'),b_=round(Y)+AT.D,at_=y=>round(X+v[4]*clamp((y+290)/290,0,1)),z0=v[1];
   L.push([z0-1,()=>put('rail',null,at_(-240),b_-200,18,132,8,()=>atRail(at_(-240),b_))],[z0-.9,()=>{const x=at_(-90);put('coat',null,x,b_-68,66,122,39,()=>atCoat(x,b_))}],[z0-.8,()=>{const x=at_(-140);put('gown',E.achest0,x,b_-50,28,82,39,()=>atBody(x,b_));put('chest',E.achest0,x,b_-133,42,70,0,()=>atBody(x,b_))}]);
   {const x=at_(-200),K=cKit(x,b_,1);for(const m of[-1,1])L.push([z0+.1,()=>put('pad'+m,null,x+m*42,b_-200,32,32,24,()=>atPad(m>0?K.R:K.L))])}
   for(let i=0;i<6;i++){const m=i&1?1:-1,S=AT.S[i],x=at_(S[1]),K=cKit(x,b_,1),k=m>0?K.R:K.L,z=z0+(i>3?-9:i>1?.2:5);
    if(!G.on[i]){L.push([z,()=>put('stump'+i,null,x+m*(S[0]+8),b_+S[1]+14,30,34,34,()=>eStump(k,S,[S[0]+12,S[1]+14],i>1?6:8,28,20+i))]);continue}
    const a=v.slice(5+i*4,9+i*4),e=E['aarm'+i],busy=atBusy(G,i),n=AT.len[i],turn=AT.tool[i]==='saw',d=turn?[m*cos(a[3]),sin(a[3])]:[0,1],tip=[m*(a[0]-x),a[1]-a[2]-v[2]-b_],W=[round(tip[0]-d[0]*n),round(tip[1]-d[1]*n)],[l1,l2]=AT.B[i],dx=W[0]-S[0],dy=W[1]-S[1],D_=hypot(dx,dy)||1,t=max(1,D_/(l1+l2-3)),A=l1*t,B=l2*t,l=max(D_,abs(A-B)+1),q=(A*A+l*l-B*B)/(2*l),h=sqrt(max(0,A*A-q*q)),e1=[S[0]+dx/D_*q+dy/D_*h,S[1]+dy/D_*q-dx/D_*h],e2=[S[0]+dx/D_*q-dy/D_*h,S[1]+dy/D_*q+dx/D_*h],N=((i>3?e1[1]<e2[1]:e1[0]>e2[0])?e1:e2).map(round);
    if(busy&&a[2]>4){const f=min(1,a[2]/150);L.push([z0-60,()=>{g.globalAlpha=.4;oval(a[0],a[1]+3,8+14*(1-f),4+6*(1-f),INK,1);g.globalAlpha=1}])}
    const end=[W[0]+d[0]*n,W[1]+d[1]*n],x0=min(S[0],N[0],W[0],end[0])-20,x1=max(S[0],N[0],W[0],end[0])+20,y0=b_+min(S[1],N[1],W[1],end[1])-16,y1=b_+max(S[1],N[1],W[1],end[1])+(turn?12:4),cx=round(x+m*(x0+x1)/2),R=(x1-x0)/2+1,sig=[N[0]-S[0],N[1],W[0],W[1],d[0]*50,d[1]*50],go=(id,p,q)=>put(id+i,e,cx,q-38,R,q-38-p,39,()=>atArm(k,S,N,W,AT.tool[i],d,e?.crk||0),sig);
    L.push([busy?max(z,a[1]+4):z,()=>{if(y1-y0>184){const h=round((y0+y1)/2);go('au',y0,h);go('al',h,y1)}else go('arm',y0,y1)}])}
   {const x=at_(-215);L.push([z0+5.1,()=>put('head',E.aface0,x,b_-214,30,46,38,()=>atHead(x,b_))])}
   if(!p.over&&abs(p.x-X)<50&&p.y<v[1]+2&&p.y-40>Y-200)seeMe(L,v[1]+6);return L}}});

// ---- how it looks: a tall coat of cold plate over a cage of ribs, a helmet with one wide slot. All of it hangs from a rail in the ceiling ----
const hT=['#5c6668','#383f42','#24292b','#15181a'],hR=['#7d4236','#5b2e28','#3e1f1c','#241211'],hS=['#5f6b69','#3a4544','#262e2e','#161b1b'];
function atRail(X,Y){const K=cKit(X,Y,1);K.S_([[-5,-330],[5,-330],[5,-196],[-5,-196]],cG);for(let i=0;i<6;i++)K.S_([[-8,-322+i*20],[8,-322+i*20],[6,-314+i*20],[-6,-314+i*20]],cB,{plain:1,nb:1});K.two(k=>{k.S_([[5,-320],[10,-312],[12,-206],[6,-200]],cN);k.ln(SINW[1],2,[9,-310],[14,-204])})}
function atCoat(X,Y){const K=cKit(X,Y,1);K.two(k=>{k.S_([[20,-186],[40,-180],[56,-120],[62,-60],[48,-84],[32,-120]],hS);k.S_([[14,-160],[32,-150],[42,-92],[38,-34],[26,-70],[14,-110]],cN);k.S_([[42,-150],[50,-134],[55,-92],[47,-104]],cB);k.ln(cS,1,[36,-172],[51,-120],[57,-76]);k.ln(cS,1,[29,-144],[38,-92],[36,-50])})}
function atBody(X,Y){const K=cKit(X,Y,1),{S_,two}=K;two(k=>{k.S_([[6,-128],[18,-130],[22,-88],[14,-44],[5,-60]],cM);k.S_([[14,-122],[22,-112],[24,-84],[18,-62]],hS)});S_([[-11,-130],[11,-130],[13,-82],[7,-38],[0,-14],[-7,-38],[-13,-82]],cW);S_([[-4.6,-122],[4.6,-122],[6,-84],[0,-56],[-6,-84]],cM);
 S_([[-20,-190],[20,-190],[23,-160],[12,-132],[-12,-132],[-23,-160]],z8HOLE);two(k=>{eMeat(k,[[6,-188],[11,-160],[5,-136]],[[5,9],[7,8],[4,6]],k.m>0?91:92,{n:5,w:3});for(let i=0;i<4;i++)k.S_([[5,-178+i*11],[20-i*2,-184+i*11],[22-i*2,-179+i*11],[17-i*2,-174+i*11],[5,-173+i*11]],cW,{plain:1})});S_([[-6,-168],[0,-174],[6,-168],[6,-158],[0,-151],[-6,-158]],cB);S_([[-3,-165],[3,-165],[3,-160],[-3,-160]],eAm,{flat:1});
 two(k=>{k.S_([[14,-196],[32,-200],[38,-176],[28,-146],[17,-136],[22,-166]],hS);k.S_([[20,-190],[30,-192],[33,-176],[26,-158]],cB);k.S_([[12,-134],[22,-142],[19,-126],[11,-122]],cW)})}
function atPad(k){k.S_([[16,-200],[38,-220],[60,-216],[54,-196],[36,-184],[20,-186]],hS);k.S_([[24,-200],[39,-212],[50,-209],[45,-197],[33,-190]],cB);k.S_([[44,-222],[68,-228],[62,-206],[50,-198]],cN);k.ln(cS,1,[24,-206],[40,-218],[57,-215])}
// one arm: S, E, W = shoulder, elbow, wrist in the arm's own mirrored coordinates; d = where the tool points (along, across), q = how damaged
function atArm(k,S,E,W,tool,d,q){const t=Q=>Q.map(([x,y])=>[W[0]+d[0]*y+d[1]*x,W[1]+d[1]*y-d[0]*x]),S_=(Q,r,o)=>k.S_(t(Q),r,{sd:sdOf_(Q),...o});
 if(tool==='hand'){cArm(k,S,E,W,7,cW,hS);cPalm(k,W[0],W[1],cW,cB,1.2)}
 if(tool==='saw'){cArm(k,S,E,W,7,cW,hS);S_([[-9,-5],[9,-7],[10,8],[-8,10]],cB);S_([[-7,8],[7,6],[12,48],[5,68],[-4,54]],cG);for(let i=0;i<6;i++)S_([[8.4+i*.6,12+i*7],[14.6+i*.6,15+i*7],[9.6+i*.6,18+i*7]],cW,{plain:1});S_([[-2,14],[4,13],[6,42],[1,48]],cM)}
 if(tool==='pin'){cArm(k,S,E,W,5.4,cW,hS);S_([[-6,-5],[6,-6],[7,22],[-5,24]],hS);S_([[-3,2],[3,1],[3.6,17],[-2.4,18]],hR);S_([[-1.8,22],[2.2,22],[1,62],[0,62]],cW)}
 if(tool==='claw'){cArm(k,S,E,W,5.4,cB,hS);cClaw(k,W[0],W[1]+2,cW,[[-5,-10,22],[0,1,28],[5,11,22]])}
 const F=cBone(E,W);if(q>0)k.ln('#0b0c0d',2,F(.2,-6),F(.36,2),F(.46,-3),F(.62,5));if(q>1){k.ln('#0b0c0d',2,F(.7,-6),F(.78,5));k.ln(SINW[0],2,F(.26,-3),F(.5,4))}}
function atHead(X,Y){const K=cKit(X,Y,1),{S_,two,ln}=K;for(const x of[-4,0,4])ln(SINW[x?2:1],3,[x,-204],[x,-186]);two(k=>{k.S_([[6,-250],[15,-238],[21,-214],[16,-188],[11,-212]],hS);k.S_([[12,-240],[20,-222],[24,-200],[18,-180],[15,-206]],cN)});S_([[-9,-252],[9,-252],[12,-240],[-12,-240]],hS,{plain:1});S_([[-10,-241],[10,-241],[12,-226],[8,-206],[0,-190],[-8,-206],[-12,-226]],cW,{plain:1,nb:1});
 // a cloth of plate over the mouth, one wide slot to see through
 S_([[-9,-232],[9,-232],[9,-228],[-9,-228]],cN,{flat:1});ln(eA,1,[-6,-230],[6,-230]);S_([[-9,-221],[9,-221],[7,-205],[0,-191],[-7,-205]],hS,{plain:1});two(k=>{k.ln(hS[3],1,[0,-213],[7,-215]);k.ln(hS[3],1,[0,-206],[6,-208]);k.ln(cG[2],1,[9,-219],[14,-224])})}
