// ===== SIGNATURE MOVES: one move per giant that no other giant has, chosen now and then once it is hurt (phase 1 and up). Loaded after cine.js =====
// sig(k, odds, when, start, state): wraps that giant's choose(): with the odds, when when(G,p) holds and it did not just do it, the giant starts its move instead
function sig(k,odds,when,start,name,state){const D=GIANTS[k];if(!D)return;D[name]=state;D[name+"Go"]=start;const ch=D.choose;
 D.choose=function(G,p,l){if(G.last!==name&&(G.ph||0)>0&&random()<odds&&when.call(this,G,p)){G.last=name;start.call(this,G,p);return}return ch.apply(this,arguments)}}
// a small impact frame on a big landing, for the moments that end a signature move
function sigHit(G,x,y,a=.3){if(still)return;impact={x,y,a,e:G,t:0,im:null};fx.stop(.08);setTimeout(()=>fx.slow(.28),90)}

// ---- THE GANTRY: the wrecking ball. It stands tall, lets the hook down on its full chain and swings it round twice, the circle opening out, tearing the floor
// and dragging you in; then it lifts the hook over you and drops it ----
const SG_GAN={wind:.9,spin:2.5,w0:1.6,w1:5.4,r0:36,r1:112,hit:19,cool:.5,pull:46,lift:.55,fall:.12,slam:36,rest:1.1};
sig('gantry',.3,function(G,p){return this.legs(G)>2},function(G,p){this.goto(G,'wreck',SG_GAN.wind,{wa:atan2(p.y-G.y,p.x-G.x),wr:SG_GAN.r0,wc:0});snd('servo');snd('chain');warn(G,0)},'wreck',
function(G,dt,pw,{p,sp}){const K=SG_GAN;this.pose(G,dt,GAN.stand+(G.n<2?18:6),this.hang(G,p),G.n===1?.6:0);
 if(G.n===0){const u=1-max(0,G.tm)/K.wind,[x,y]=this.hookAt(G,G.wa,K.r0*u);G.hk=[x-G.x,y-G.y,mix(-6,10-G.h,u)];G.lean+=(sin(G.at*9)*3-G.lean)*dt*6;if(random()<dt*20)fx.sparks(x,y,-PI/2,1);
  if(G.tm<=0){G.n=1;G.tm=K.spin;snd('whoosh')}return}
 if(G.n===1){const u=1-max(0,G.tm)/K.spin,w=mix(K.w0,K.w1,ease(min(1,u*1.6),0,1));G.wa+=w*dt*sp;G.wr=mix(K.r0,K.r1,ease(u,0,1));const[x,y]=this.hookAt(G,G.wa,G.wr);G.hk=[x-G.x,y-G.y,10-G.h];
  G.lean=cos(G.wa)*6;G.roll=(G.roll||0)+(sin(G.wa)*.06-(G.roll||0))*dt*4;if(random()<dt*70)fx.sparks(x,y+4,G.wa+PI/2,1);if(random()<dt*16){circleTiles(x,y,10,60);fx.dust(x,y+4,2)}if(random()<dt*9)fx.shake(1.5);
  // you are dragged towards the middle while it spins, a little more the faster it goes
  if(!p.over&&!(p.jump>0)){const a=atan2(G.y-p.y,G.x-p.x),q=K.pull*w/K.w1*dt;move(p,cos(a)*q,sin(a)*q,4.5)}
  G.wc-=dt;if(G.wc<=0&&!p.over&&!(p.jump>0)&&hypot(p.x-x,(p.y-y)*1.15)<K.hit){G.wc=K.cool;hurtHero(pw*1.05,x,y,0,null,1);const a=atan2(p.y-y,p.x-x);p.vx+=cos(a)*240;p.vy+=sin(a)*240;fx.blast(x,y,12);snd('clank')}
  if(G.tm<=0){G.n=2;G.tm=K.lift;G.tx=p.x+(p.ux||0)*.3;G.ty=p.y+(p.uy||0)*.3;mark(G.tx,G.ty,K.slam,K.lift+K.fall,pw*1.4,{b:4,p:1});snd('chain')}return}
 if(G.n===2){const u=1-max(0,G.tm)/K.lift,hx=mix(G.x+G.hk[0],G.tx,ease(u,0,1)),hy=mix(G.y+G.hk[1],G.ty,ease(u,0,1));G.hk=[hx-G.x,hy-G.y,mix(10-G.h,60,ease(u,0,1))];G.lean+=((G.tx-G.x)*.05-G.lean)*dt*6;
  if(G.tm<=0){G.n=3;G.tm=K.fall}return}
 if(G.n===3){G.hk[2]=mix(10-G.h,G.hk[2],max(0,G.tm)/K.fall);if(G.tm<=0){G.n=4;G.tm=K.rest;circleTiles(G.tx,G.ty,K.slam*.8,99);quake(G.tx,G.ty,170,90+G.ph*16,pw*.7);fx.blast(G.tx,G.ty,26);fx.crater(G.tx,G.ty,12);fx.dust(G.tx,G.ty,24);fx.shake(11);snd('slam');snd('boom');sigHit(G,G.tx,G.ty-10,-.4)}return}
 G.hk=G.hk.map((v,i)=>v+([0,10,0][i]-v)*min(1,dt*3));G.roll*=.9;if(G.tm<=0){G.hk=[0,10,0];this.calm(G)}});

// ---- THE CHOIR: the organ. Its doors open, every pipe sounds, and burning notes come down across the hall in runs, key by key, left to right and back,
// then one last chord all round you ----
const SG_CHO={wind:.85,gap:.13,runs:3,keys:8,space:34,r:16,fall:.72,chord:5,rest:1.2};
sig('choir',.32,function(G,p){return G.on.some(o=>o)},function(G,p){const L=[],x0=(AR.x+3)*T,x1=(AR.x+AR.w-3)*T,K=SG_CHO,runs=K.runs+(G.ph>1?1:0);
  for(let r=0;r<runs;r++){const y=clamp(p.y+(r-1)*42+rr(-8,8),(AR.y+3)*T,(AR.y+AR.h-3)*T),L2=[];for(let k=0;k<K.keys;k++){const u=k/(K.keys-1);L2.push([mix(x0,x1,u)+rr(-6,6),y])}if(r&1)L2.reverse();L.push(...L2)}
  this.goto(G,'organ',K.wind,{notes:L,ni:0,chord:0});voices('rise');warn(G,0)},'organ',
function(G,dt,pw,{p}){const K=SG_CHO;for(const i of[0,1])this.grip(G,dt,i);G.open=.12;
 if(G.n===0){this.pose(G,dt,{h:-34,lean:0,hd:[0,6,CHR.neck-26],jaw:.5,doors:1,blow:.6,eye:1.6},5);if(random()<dt*30)fx.dust(G.x+rr(-90,90),G.y+rr(26,32),1);if(G.tm<=0){G.n=1;G.tm=0}return}
 if(G.n===1){this.pose(G,dt,{h:-34+sin(G.at*30)*1.5,lean:sin(G.at*7)*4,hd:[sin(G.at*3)*6,6,CHR.neck-26],jaw:1,doors:1,blow:1,eye:1.7},10);
  if(G.tm<=0&&G.ni<G.notes.length){const[x,y]=G.notes[G.ni++];mark(x,y,K.r,K.fall,pw*.62,{b:2});fx.sparks(G.x+rr(-70,70),G.y-G.h-110,-PI/2,3);snd('cue');G.tm=K.gap/(G.ph>1?1.15:1)}
  else if(G.ni>=G.notes.length&&!G.chord&&G.tm<=0){G.chord=1;for(let i=0;i<K.chord;i++){const a=i/K.chord*PI*2+G.at,r=34;mark(p.x+cos(a)*r,p.y+sin(a)*r*.8,K.r+4,K.fall+.15,pw*.8,{b:3,p:1})}mark(p.x,p.y,K.r,K.fall+.3,pw*.8,{b:3,p:1});voices('ring');fx.shake(6);G.tm=K.fall+.4}
  else if(G.chord&&G.tm<=0){G.n=2;G.tm=K.rest;fx.shake(9);sigHit(G,p.x,p.y-12,.2)}return}
 this.pose(G,dt,{h:CHR.sink,lean:0,hd:this.hang(G,p),jaw:.1,doors:0,blow:.1,eye:1});if(G.tm<=0)this.calm(G)});

// ---- THE ROW: the cave-in. It tears round the edge of the hall at full speed, slamming the walls, and the roof comes down in pieces all over the floor;
// then it turns in and runs at you ----
const SG_ROW={wind:.6,run:3.2,v:250,rock:.11,r:15,fall:.85,rest:.3};
sig('row',.3,function(G,p){return G.ch?.[0]&&G.ch[0].ids?.length>3},function(G,p){const c=G.ch[0];this.goto(G,'cavein',SG_ROW.wind,{th:atan2((c.y-HY.cy)/((HY.y1-HY.y0)/2),(c.x-(HY.x0+HY.x1)/2)/((HY.x1-HY.x0)/2)),rk:0});snd('growl');warn(G,0)},'cavein',
function(G,dt,pw,{p,c,sp}){const K=SG_ROW,cx=(HY.x0+HY.x1)/2,cy=HY.cy,rx=(HY.x1-HY.x0)/2-8,ry=(HY.y1-HY.y0)/2-8;
 if(G.n===0){this.face(G,dt,.8,1.6,6);const tx=cx+cos(G.th)*rx,ty=cy+sin(G.th)*ry;this.turn(c,dt,tx,ty,LR.turn*1.4);this.go(G,c,dt,LR.v*.6,this.lift(c,dt,0));if(random()<dt*20)fx.dust(c.x,c.y+6,2);if(G.tm<=0){G.n=1;G.tm=K.run}return}
 if(G.n===1){this.face(G,dt,1,1.8,14);G.th+=K.v*sp*dt/max(60,(rx+ry)/2);const tx=cx+cos(G.th+.35)*rx,ty=cy+sin(G.th+.35)*ry;this.turn(c,dt,tx,ty,LR.turn*2.4);this.go(G,c,dt,K.v*sp,this.lift(c,dt,0));
  if(random()<dt*14){fx.shake(3);fx.dust(c.x,c.y+8,4);snd('thump')}G.rk-=dt;if(G.rk<=0){G.rk=K.rock/(G.ph>1?1.3:1);const x=rr(HY.x0+10,HY.x1-10),y=rr(HY.y0+10,HY.y1-10);if(hypot(x-c.x,y-c.y)>40){mark(x,y,K.r,K.fall,pw*.6,{b:2});if(random()<.3)fx.dust(x,y-60,2)}}
  if(random()<dt*2)mark(p.x+rr(-10,10),p.y+rr(-8,8),K.r,K.fall,pw*.6,{b:2});
  if(G.tm<=0){G.n=2;G.tm=K.rest;fx.shake(8);snd('slam');sigHit(G,c.x,c.y-20,.5)}return}
 this.face(G,dt,1,1.8,6);this.go(G,c,dt,LR.v*.4,this.lift(c,dt,0));if(G.tm<=0)this.goto(G,'charge',LR.charge.wind,{left:0,abt:0})});

// ---- THE MAJOR: the drum. It walks at you beating the floor, one fist and then the other, each blow a step nearer and cracking the floor;
// then both fists go up together and come down on you ----
const SG_MAJ={beats:6,up:.26,fall:.08,hit:.14,z:46,step:30,r:24,big:{up:.6,z:110,fall:.1,r:40},rest:1.2};
sig('major',.3,function(G,p){return G.on[0]&&G.on[1]},function(G,p){this.goto(G,'drum',SG_MAJ.up,{bi:0,bn:0,bx:G.x,by:G.y+40});snd('growl');warn(G,0)},'drum',
function(G,dt,pw,{p,sp}){const K=SG_MAJ,n=K.beats+(G.ph>1?2:0);this.ease_(G,dt,p);if(!G.on[0]||!G.on[1]){this.calm(G);return}
 if(G.n===0){const i=G.bi,W=G.W[i],u=1-max(0,G.tm)/K.up,a=atan2(p.y-G.by,p.x-G.bx),tx=G.bx+cos(a)*K.step+(i?24:-24)*cos(a+PI/2),ty=G.by+sin(a)*K.step*.8;
  this.pose(G,dt,{h:48,bow:.3,lean:i?8:-8,hd:[i?6:-6,-8],jaw:.6,op:0},10);this.glide(G,dt,p.x,p.y-60,MJ.v*1.6*sp);this.gait(G,dt,pw,0,0,0);
  W[0]+=(tx-W[0])*min(1,dt*10);W[1]+=(ty-W[1])*min(1,dt*10);W[2]+=(K.z-W[2])*min(1,dt*14);G.C[i]=mix(G.C[i],1,min(1,dt*10));this.leash(G,W);
  if(G.tm<=0){G.n=1;G.tm=K.fall;snd('whoosh')}return}
 if(G.n===1){const i=G.bi,W=G.W[i];W[2]=max(0,K.z*max(0,G.tm)/K.fall);if(G.tm<=0){W[2]=0;this.pound(G,W[0],W[1],pw*.7,{rx:K.r,ry:K.r*.7,R:60+G.ph*10});circleTiles(W[0],W[1],14,40);fx.shake(5);snd('thump');
   G.bx=W[0];G.by=W[1];G.bn++;G.n=G.bn>=n?2:3;G.tm=G.bn>=n?K.big.up:K.hit;if(G.n===2){G.tx=p.x;G.ty=p.y;mark(G.tx,G.ty,K.big.r,K.big.up+K.big.fall,pw*1.5,{b:4,p:1});scream(.4,1,1);snd('servo')}}return}
 if(G.n===3){this.pose(G,dt,{h:40,bow:.6},12);if(G.tm<=0){G.bi=1-G.bi;G.n=0;G.tm=K.up/(G.ph>1?1.2:1)}return}
 if(G.n===2){const u=1-max(0,G.tm)/K.big.up;this.pose(G,dt,{h:66,bow:-.2,lean:0,hd:[0,-18],jaw:1,op:0},8);for(const i of[0,1]){const W=G.W[i];W[0]+=(G.tx+(i?18:-18)-W[0])*min(1,dt*7);W[1]+=(G.ty-6-W[1])*min(1,dt*7);W[2]+=(K.big.z-W[2])*min(1,dt*8);this.leash(G,W)}
  if(G.tm<=0){G.n=4;G.tm=K.big.fall}return}
 if(G.n===4){for(const i of[0,1])G.W[i][2]=max(0,K.big.z*max(0,G.tm)/K.big.fall);if(G.tm<=0){for(const i of[0,1])G.W[i][2]=0;this.pound(G,G.tx,G.ty,pw,{rx:K.big.r,ry:K.big.r*.7,R:130+G.ph*20});circleTiles(G.tx,G.ty,26,99);fx.crater(G.tx,G.ty,14);fx.shake(12);snd('slam');snd('boom');G.vh-=80;sigHit(G,G.tx,G.ty-14,-.4);G.n=5;G.tm=K.rest}return}
 this.pose(G,dt,{h:34,bow:.75,lean:0,hd:[0,-16],jaw:0});if(G.tm<=0)this.calm(G)});

// kit.js giants pick their moves inside walk and start them with goto. sigKit wraps goto the same way sig wraps choose
function sigKit(k,odds,when,start,name,state){const D=GIANTS[k];if(!D)return;D[name]=state;D[name+'Go']=start;const go=D.goto;
 D.goto=function(G,s,t,o){if(s!==name&&G.st==='walk'&&!['roar','daze','down','open'].includes(s)&&G.last!==name&&(G.ph||0)>0&&random()<odds&&when.call(this,G,S.p)){G.last=name;start.call(this,G,S.p);return}return go.apply(this,arguments)}}

// ---- THE TERN: the maelstrom. It sinks and the floor turns round it: two arms of wreckage sweep round like a wheel while the current carries you
// round and in; then it surges up under you ----
const SG_TRN={wind:.8,spin:3.4,w:1.35,arm:4,space:32,r:13,life:.45,pull:30,swirl:70,surge:.55,rest:1};
sigKit('tern',.3,function(G,p){return true},function(G,p){this.goto(G,'maelstrom',SG_TRN.wind,{wa:atan2(p.y-G.y,p.x-G.x),wt:0});snd('reel');snd('creak');warn(G,0)},'maelstrom',
function(G,dt,pw,{p,sp}){const K=SG_TRN,cx=G.x,cy=G.y+16;
 if(G.n===0){this.sink(G,1,dt);G.gape=min(.7,G.gape+dt);if(random()<dt*40){const a=random()*6.3,r=rr(30,130);fx.dust(cx+cos(a)*r,cy+sin(a)*r*.7,1)}if(G.tm<=0){G.n=1;G.tm=K.spin}return}
 if(G.n===1){this.sink(G,1,dt);G.gape=.5+.2*sin(G.at*6);const w=K.w*(G.ph>1?1.25:1)*sp;G.wa+=w*dt;G.wt-=dt;
  // two arms of marks, laid down a step at a time as the wheel turns
  if(G.wt<=0){G.wt=.16;for(const s of[0,PI])for(let j=1;j<=K.arm;j++){const a=G.wa+s-j*.12,r=j*K.space+10;mark(cx+cos(a)*r,cy+sin(a)*r*.74,K.r,K.life,pw*.35,{b:1})}}
  if(random()<dt*50){const a=random()*6.3,r=rr(20,150);fx.dust(cx+cos(a)*r,cy+sin(a)*r*.7,1)}
  if(!p.over&&!(p.jump>0)){const a=atan2(p.y-cy,p.x-cx),d=hypot(p.x-cx,p.y-cy);if(d<200){const t=a+PI/2;move(p,(cos(t)*K.swirl-cos(a)*K.pull)*dt,(sin(t)*K.swirl-sin(a)*K.pull)*dt*.8,4.5)}}
  if(G.tm<=0){G.n=2;G.tm=K.surge;G.tx=p.x;G.ty=p.y-30;mark(p.x,p.y,30,K.surge,pw*1.3,{b:4,p:1});snd('reel')}return}
 if(G.n===2){const u=1-max(0,G.tm)/K.surge;G.x+=(G.tx-G.x)*min(1,dt*6);G.y+=(G.ty-G.y)*min(1,dt*6);this.keep(G);G.gape=1;if(G.tm<=0){this.sink(G,0,1);this.pound(G,G.x,G.y+20,pw*.9,{s:14,r:34});fx.shake(11);snd('slam');sigHit(G,G.x,G.y-10,.3);G.n=3;G.tm=K.rest}return}
 this.sink(G,0,dt);G.gape=mix(G.gape,.4,min(1,dt*3));if(G.tm<=0)this.calm(G)});

// ---- THE ATTENDING: the incision. It marks you out like a patient: every arm it still has stabs down along a box drawn round you, one after the
// other, then two cuts cross where you stand ----
const SG_ATT={wind:.7,gap:.075,w:72,h:46,space:24,r:12,life:.55,rest:1.1};
sigKit('attending',.32,function(G,p){return atArms(G)>=2},function(G,p){const K=SG_ATT,L=[],x=p.x,y=p.y,c=[[x-K.w,y-K.h],[x+K.w,y-K.h],[x+K.w,y+K.h],[x-K.w,y+K.h],[x-K.w,y-K.h]];
  for(let s=0;s<4;s++){const[a,b]=[c[s],c[s+1]],n=max(1,round(hypot(b[0]-a[0],b[1]-a[1])/K.space));for(let j=0;j<n;j++)L.push([mix(a[0],b[0],j/n),mix(a[1],b[1],j/n),0])}
  for(const s of[-1,1])for(let j=-3;j<=3;j++)L.push([x+j*20,y+s*j*13,1]);
  this.goto(G,'incise',K.wind,{cuts:L,ci:0});snd('blade');warn(G,0)},'incise',
function(G,dt,pw,{p}){const K=SG_ATT,arms=[0,1,2,3,4,5].filter(i=>G.on[i]);if(!arms.length)return this.calm(G);
 if(G.n===0){this.sink(G,1,dt);for(const i of arms){const a=G.A[i],f=i/6*PI*2+G.at*2;a[0]=mix(a[0],p.x+cos(f)*90,min(1,dt*4));a[1]=mix(a[1],p.y+sin(f)*55,min(1,dt*4));a[2]=mix(a[2],44,min(1,dt*4))}if(G.tm<=0){G.n=1;G.tm=0}return}
 if(G.n===1){this.sink(G,1,dt);for(const i of arms){const a=G.A[i];a[2]=mix(a[2],36,min(1,dt*6))}
  if(G.tm<=0&&G.ci<G.cuts.length){const[x,y,big]=G.cuts[G.ci],i=arms[G.ci%arms.length],a=G.A[i];a[0]=x;a[1]=y;a[2]=4;a[3]=atan2(y-G.y,x-G.x);G.ci++;mark(x,y,K.r+(big?3:0),K.life,pw*(big?.6:.45),{b:big?2:1});fx.sparks(x,y-4,-PI/2,2);snd('blade');G.tm=K.gap/(G.ph>1?1.2:1)}
  else if(G.ci>=G.cuts.length&&G.tm<=0){G.n=2;G.tm=K.rest;fx.shake(9);sigHit(G,p.x,p.y-12,.6)}return}
 this.sink(G,0,dt);if(G.tm<=0)this.calm(G)});

// ---- THE PERENNIAL: the bloom. It plants itself and vines run out over the floor from its feet, forking as they grow, and when they stop
// every fork and every tip opens at once ----
const SG_PER={wind:.7,arms:4,steps:8,len:24,gap:.09,fork:[4],r:11,life:.5,big:20,blow:.75,rest:1.2};
sigKit('perennial',.32,function(G,p){return true},function(G,p){const K=SG_PER,V=[],N=[],a0=atan2(p.y-G.y,p.x-G.x),x0=(AR.x+2)*T,x1=(AR.x+AR.w-2)*T,y0=(AR.y+2)*T,y1=(AR.y+AR.h-2)*T;
  const grow=(x,y,a,k,s)=>{for(let j=s;j<K.steps;j++){a+=rr(-.25,.25);x=clamp(x+cos(a)*K.len,x0,x1);y=clamp(y+sin(a)*K.len*.8,y0,y1);V.push([x,y,j]);if(K.fork.includes(j)&&k<1){N.push([x,y]);grow(x,y,a+.6,k+1,j+1);a-=.6}}N.push([x,y])};
  for(let i=0;i<K.arms+(G.ph>1?1:0);i++)grow(G.x,G.y+10,a0+(i-(K.arms-1)/2)*.9,0,0);V.sort((a,b)=>a[2]-b[2]);
  this.goto(G,'bloom',K.wind,{vine:V,vi:0,buds:N,vt:0});snd('flesh');warn(G,0)},'bloom',
function(G,dt,pw,{p}){const K=SG_PER;
 if(G.n===0){this.sink(G,.7,dt);this.nod(G,-.5,0,dt);if(random()<dt*30)fx.dust(G.x+rr(-60,60),G.y+rr(0,20),1);if(G.tm<=0){G.n=1;G.tm=0;snd('creak')}return}
 if(G.n===1){this.sink(G,.7,dt);this.nod(G,-.3+sin(G.at*5)*.1,0,dt);G.vt-=dt;if(G.vt<=0){G.vt=K.gap/(G.ph>1?1.2:1);const j=G.vine[G.vi]?.[2];while(G.vi<G.vine.length&&G.vine[G.vi][2]===j){const[x,y]=G.vine[G.vi++];mark(x,y,K.r,K.life,pw*.35,{b:1});if(random()<.4)fx.dust(x,y,1)}snd('flesh')}
  if(G.vi>=G.vine.length){G.n=2;G.tm=K.blow;for(const[x,y]of G.buds)mark(x,y,K.big,K.blow,pw*.75,{b:3,p:1});this.nod(G,.4,0,1);scream(.3,1,1)}return}
 if(G.n===2){this.nod(G,.5,0,dt);if(G.tm<=0){G.n=3;G.tm=K.rest;fx.shake(10);snd('boom');sigHit(G,p.x,p.y-10,.4);for(const[x,y]of G.buds)fx.dust(x,y,4)}return}
 this.sink(G,0,dt);this.nod(G,0,0,dt);if(G.tm<=0)this.calm(G)});

// ---- THE TWINS: the crossing. They take places on either side of you and run through you, passing each other in the middle, again and again,
// the line turning a little each time; then both come down on you from above ----
const SG_TWN={set:1,pause:.3,pass:.36,R:118,turn:.95,passes:3,hit:17,air:.6,fall:.15,slam:32,rest:1.3};
sigKit('twins',.3,function(G,p){return twUp(G).length>0},function(G,p){this.goto(G,'crossing',SG_TWN.set,{xa:atan2(p.y-G.y,p.x-G.x)+PI/2,xn:0,cx:p.x,cy:p.y,hit:0,bz:[0,1]});snd('blade');warn(G,0)},'crossing',
function(G,dt,pw,{p}){const K=SG_TWN,U=twUp(G);if(!U.length)return this.calm(G);const spot=(t,a)=>{const s=G.T.indexOf(t)?1:-1;return[G.cx+cos(a)*K.R*s,G.cy+sin(a)*K.R*.75*s]};
 // take places, guard up, blades out
 if(G.n===0){for(const t of U){const[x,y]=spot(t,G.xa);this.step_(t,x-t.x,y-t.y,190,dt);t.h=0;this.to(t,[0,24,28,-90,t.s*40,40],dt,10)}if(G.tm<=0){G.n=1;G.tm=K.pause;G.cx=p.x;G.cy=p.y;for(const t of U){const[x,y]=spot(t,G.xa);t.fx=t.x;t.fy=t.y;t.gx=2*G.cx-x;t.gy=2*G.cy-y}if(U[0])this.warnAt(G,G.cx,G.cy,6,1)}return}
 // a beat to read the line, then the run through
 if(G.n===1){for(const t of U){const dx=t.gx-t.x,dy=t.gy-t.y,q=hypot(dx,dy)||1,b=this.reach(t,t.gx,t.gy);this.to(t,[-dx/q*t.m*9,18,15,-108,b[0]*.8,b[1]*.8],dt,12)}if(G.tm<=0){G.n=2;G.tm=K.pass/(G.ph>1?1.15:1);G.hit=0;snd('blade');snd('whoosh')}return}
 if(G.n===2){const u=1-max(0,G.tm)/K.pass;for(const t of U){const x0=t.x,y0=t.y,e=ease(min(1,u),0,1);t.x=mix(t.fx,t.gx,e);t.y=mix(t.fy,t.gy,e);this.keep(t);t.wk+=dt*9;
   if(random()<dt*60)fx.sparks(t.x,t.y-20,atan2(t.y-y0,t.x-x0)+PI,1);if(random()<dt*30)circleTiles(t.x,t.y,10,40);
   if(!G.hit&&!p.over&&!(p.dash>0)&&!(p.jump>0)){const vx=t.x-x0,vy=t.y-y0,n=vx*vx+vy*vy||1,k=clamp(((p.x-x0)*vx+(p.y-y0)*vy)/n,0,1);if(hypot(p.x-x0-vx*k,p.y-y0-vy*k)<K.hit){G.hit=1;hurtHero(pw*.95,t.x,t.y,0,null,1);this.fling(t.x,t.y,220)}}}
  if(G.tm<=0){G.xn++;fx.shake(4);if(G.xn<K.passes+(G.ph>1?1:0)){G.xa+=K.turn;G.n=0;G.tm=.28}else{G.n=3;G.tm=K.air;G.tx=p.x;G.ty=p.y;mark(G.tx,G.ty,K.slam,K.air+K.fall,pw*1.25,{b:4,p:1});snd('blade')}}return}
 // both go up and come down on the same spot
 if(G.n===3){for(const[j,t]of U.entries()){t.h=min(300,t.h+dt*1100);const k=min(1,dt*5);t.x=mix(t.x,G.tx+(j?24:-24),k);t.y=mix(t.y,G.ty-8,k);this.keep(t);this.to(t,[0,6,10,-92,t.s*-6,96],dt,12)}if(G.tm<=0){G.n=4;G.tm=K.fall}return}
 if(G.n===4){for(const t of U)t.h=300*max(0,G.tm)/K.fall;if(G.tm<=0){for(const t of U){t.h=0;t.stk=1}this.pound(G,G.tx,G.ty+6,pw*.9,{hit:30,s:11,R:120,q:pw*.4});fx.shake(12);snd('slam');sigHit(G,G.tx,G.ty-16,-.3);G.n=5;G.tm=K.rest;G.open=K.rest}return}
 for(const t of U){t.stk=1;this.to(t,[sin(clock*13)*2,30,12,-82,t.s*-5,60],dt,14)}if(G.tm<=0){for(const t of U)t.stk=0;this.calm(G)}});

// ---- THE PORTER: the rockfall walls. It hurls blocks two-handed in whole rows across the hall, each row nearer than the one before, every row with
// one gap to get through; the last row lands on you ----
const SG_POR={wind:.8,rows:3,throw:.55,len:160,space:30,gap:40,r:16,fly:.85,rest:1.1};
sigKit('porter',.3,function(G,p){return poArms(G).length>0},function(G,p){const a=atan2(p.y-G.y-40,p.x-G.x),d=hypot(p.x-G.x,p.y-G.y-40);this.goto(G,'walls',SG_POR.wind,{wa:a,wd:d,wr:0,wi:poArms(G)[0]});snd('creak');warn(G,0)},'walls',
function(G,dt,pw,{p}){const K=SG_POR,A=poArms(G);if(!A.length)return this.calm(G);const rows=K.rows+(G.ph>1?1:0);
 if(G.n===0){this.sink(G,.1,dt);for(const i of A)this.fist(G,i,G.x+(i?40:-40),G.y-2,200,dt,7);this.nod(G,0,-6,dt);if(G.tm<=0){G.n=1;G.tm=0}return}
 if(G.n===1){this.sink(G,.3,dt);
  if(G.tm<=0&&G.wr<rows){const k=G.wr,i=A[k%A.length],m=i?1:-1,d=G.wd-K.gap*(rows-1-k),cx=G.x+cos(G.wa)*d,cy=G.y+40+sin(G.wa)*d,nx=-sin(G.wa),ny=cos(G.wa),n=floor(K.len*2/K.space),hole=floor(rr(1,n-1));
   for(let j=0;j<=n;j++){if(abs(j-hole)<1)continue;const s=-K.len+j*K.space;this.block(G,cx+nx*s,cy+ny*s*.8,G.x+m*58,G.y-200,K.fly+j*.015,pw*.7,K.r)}
   this.fist(G,i,G.x+m*70,G.y+30,60,1,1);fx.shake(4);snd('whoosh');G.wr++;G.tm=K.throw/(G.ph>1?1.15:1)}
  else if(G.wr>=rows&&G.tm<=0){G.n=2;G.tm=K.fly+.2}
  for(const i of A)if(G.tm>.2)this.fist(G,i,G.x+(i?40:-40),G.y-2,200,dt,5);return}
 if(G.n===2){if(G.tm<=0){G.n=3;G.tm=K.rest;fx.shake(9);sigHit(G,p.x,p.y-10,.2)}return}
 for(const i of A)this.fist(G,i,G.x+PO.home[i][0],G.y+PO.home[i][1],0,dt,6);this.sink(G,.05,dt);if(G.tm<=0)this.calm(G)});

// ---- THE BOARD: the session. Five seats open in a ring round you, one for each chair it was made from; each in turn sends its share in at you,
// a line of falling pieces walking inward, and the gavel comes down in the middle ----
const SG_BRD={wind:.9,seats:5,R:120,steps:4,gap:.32,step:.09,r:15,fly:.75,last:30,rest:1.2};
sigKit('board',.32,function(G,p){return true},function(G,p){this.goto(G,'session',SG_BRD.wind,{sa:random()*6.3,si:0,cx:p.x,cy:p.y});scream(.3,1,1);warn(G,0);
  for(let k=0;k<SG_BRD.seats;k++){const a=G.sa+k/SG_BRD.seats*PI*2;mark(p.x+cos(a)*SG_BRD.R,p.y+sin(a)*SG_BRD.R*.75,20,SG_BRD.wind,0,{b:1})}},'session',
function(G,dt,pw,{p}){const K=SG_BRD,seats=K.seats+(G.ph>1?2:0);
 if(G.n===0){this.sink(G,.2,dt);this.nod(G,0,-12,dt);if(G.tm<=0){G.n=1;G.tm=0;G.cx=p.x;G.cy=p.y}return}
 if(G.n===1){this.sink(G,.25,dt);this.nod(G,sin(G.at*3)*.2,-10,dt);
  if(G.tm<=0&&G.si<seats){const a=G.sa+G.si/seats*PI*2;for(let j=0;j<K.steps;j++){const r=K.R*(1-j/K.steps);this.shard(G,G.cx+cos(a)*r,G.cy+sin(a)*r*.75,K.fly+j*K.step,pw*.7,K.r)}G.si++;G.tm=K.gap/(G.ph>1?1.2:1);snd('servo')}
  else if(G.si>=seats&&G.tm<=0){G.n=2;G.tm=K.fly+.35;this.shard(G,G.cx,G.cy,K.fly+.3,pw*1.2,K.last);mark(G.cx,G.cy,K.last,K.fly+.3,0,{b:3,p:1});snd('creak')}return}
 if(G.n===2){this.nod(G,0,4,dt);if(G.tm<=0){G.n=3;G.tm=K.rest;fx.shake(11);snd('slam');sigHit(G,G.cx,G.cy-12,-.3)}return}
 this.sink(G,.05,dt);this.nod(G,0,0,dt);if(G.tm<=0)this.calm(G)});

// ---- THE FIRST CHAIR: the hour. A clock face is laid round you, the hours lit one after another; then its hands strike, the long one and the short,
// and the ninth hour falls where you stand ----
const SG_FST={wind:.8,R:104,tick:.1,r:12,fly:.6,hand:.07,rest:1.2};
sigKit('first',.32,function(G,p){return true},function(G,p){this.goto(G,'hour',SG_FST.wind,{hi:0,cx:p.x,cy:p.y,hn:0});scream(.3,1,1);warn(G,0)},'hour',
function(G,dt,pw,{p}){const K=SG_FST,at_=(h,r=K.R)=>{const a=-PI/2+h/12*PI*2;return[G.cx+cos(a)*r,G.cy+sin(a)*r*.78]},src=k=>this.ringAt(G,k%9);
 if(G.n===0){this.nod(G,0,-12,dt);if(G.tm<=0){G.n=1;G.tm=0;G.cx=p.x;G.cy=p.y;snd('servo')}return}
 // the twelve hours, round the face
 if(G.n===1){if(G.tm<=0&&G.hi<12){const[x,y]=at_(G.hi),[sx,sy]=src(G.hi);this.shard(G,x,y,sx,sy,K.fly,pw*.5,K.r);mark(x,y,K.r,K.fly,0,{b:1});G.hi++;G.tm=K.tick/(G.ph>1?1.2:1);snd('cue')}else if(G.hi>=12&&G.tm<=0){G.n=2;G.tm=.35;G.h1=round((atan2(p.y-G.cy,p.x-G.cx)+PI/2)/(PI*2)*12+12)%12}return}
 // the hands: the short one to the hour you are nearest, the long one from twelve, both from the middle out, then the middle
 if(G.n===2){if(G.tm<=0){const H=[[G.h1,.6],[0,1]],k=G.hn,j=k%6,h=H[floor(k/6)];if(h){const[x,y]=at_(h[0],K.R*h[1]*(j+1)/6),[sx,sy]=src(k);this.shard(G,x,y,sx,sy,K.fly,pw*.65,K.r+2);mark(x,y,K.r+2,K.fly,0,{b:1});G.hn++;G.tm=K.hand}else{G.n=3;G.tm=K.fly+.4;const[sx,sy]=src(4);this.shard(G,G.cx,G.cy,sx,sy,K.fly+.3,pw*1.2,26);mark(G.cx,G.cy,26,K.fly+.3,0,{b:3,p:1});scream(.4,1,1)}}return}
 if(G.n===3){this.nod(G,0,6,dt);if(G.tm<=0){G.n=4;G.tm=K.rest;fx.shake(11);snd('slam');sigHit(G,G.cx,G.cy-12,.6)}return}
 this.nod(G,0,0,dt);if(G.tm<=0)this.calm(G)});
