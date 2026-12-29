// ===== THE TWINS: the giant of The Long Gallery. Two fencers, one right-handed, one left-handed, one health bar. They salute before every pass, and each carries a tower shield that has to be broken before anything gets through from the front. When one goes down the other takes its sword and never salutes again =====
const TW={foot:13,len:150,wind:.8,chain:.44,go:.2,cross:1,sweep:.76,arc:.4,air:1.05,fall:.15,stuck:1.7,
 salute:[0,0,47,-152,0,150],kneel:[4,62,34,-124,8,96]}; // seconds of the moves, and poses: body aside, body down, hand x and y, tip of the blade measured from the hand
const twUp=G=>G.T.filter(t=>t.up),twHand=(t,k=0)=>[t.x+t.m*t.q[0]+(k?-1:1)*t.s*t.q[k?6:2],t.y-t.h+t.q[1]+t.q[k?7:3]];
giant('twins',{foe:{name:'The Twins',hp:6400,dmg:16,xp:560,line:'One of them was the original. They settled that a long time ago.'},radio:'Two of them, Nine. They were one appointment.',
 sections:{twbody:{name:'Fencer',aim:4,r:18,sect:{hp:.5,take:.8,open:1.6,tag:'Chest',bust:0}},twarm:{name:'Sword arm',aim:6,r:14,sect:{hp:.12,take:.6,bust:.03}},twshield:{name:'Shield',aim:5,r:18,sect:{hp:.11,take:.4,bust:.02}}},
 drop:{slot:'module',name:'Return Salute',uniq:'salute',text:'After a parry, your next hit does 60 percent more.'},
 art:`
........................
...33..............33...
...313............313...
....313..........313....
....3113........3113....
.....3113......3113.....
......3113....3113......
.......3113..3113.......
........31133113........
.........311113.........
..........3113..........
.........311113.........
........31133113........
.......3113..3113.......
......3113....3113......
..33.3113......3113.33..
..3233113......3113323..
...32313........31323...
....323..........323....
...33233........33233...
..333..33......33..333..
..33................33..
........................
........................`,
 rules:{tall:150,rest:'walk',says:['They have stopped being polite','It is fighting for both of them now'],hand:30,
  make(G){Object.assign(G,{far:1.5,at:0,a:0,rep:0,bz:[],last:'',T:[0,1].map(i=>({m:i?-1:1,s:i?-1:1,x:G.x+(i?77:-77),y:G.y+16,h:320,up:1,arm:1,sh:1,gd:0,two:0,sw:1,wk:0,vx:0,vy:0,stk:0,q:[...TW.salute,20,-90,10,90]}))});for(const i of[0,1]){section(G,'twbody',i);section(G,'twarm',i);section(G,'twshield',i)}this.place(G)},
  vec:G=>[G.x,G.y,0,...G.T.flatMap(t=>[t.x,t.y,t.h,...t.q,t.gd||0])],
  place(G){for(const e of partsOf(G)){const t=G.T[e.part];if(e.k==='twbody'){e.x=t.x+t.m*t.q[0];e.y=t.y+10;e.hi=t.h>20?1:0;e.z=16+t.h;e.box=[21,-206+t.q[1]-t.h,-8-t.h]}else if(e.k==='twshield'){e.x=t.x+t.m*t.q[0]*.8+twGuard(t);e.y=t.y+13;e.hi=t.h>20?1:0;e.z=16+t.h;e.box=[25,-150+min(6,t.q[1]*.3)-t.h,-6-t.h]}else{const[x,y]=twHand(t);e.x=x;e.y=t.y+15;e.stuck=t.stk;e.hi=t.stk?0:1;e.z=t.stk?18:max(20,e.y-y);e.box=[15,y-e.y-24,y-e.y+24]}}},
  solid:G=>G.T.filter(t=>t.h<20).map(t=>[t.x,t.y-2,21,10]),
  uses:(G,e)=>!e||G.bz.includes(e.part),
  frame(G){return[clamp((G.x-eye.x)*.4,70-VW/2,VW/2-70),clamp((G.y-104-eye.y)*.72,40-VH/2,VH/2-50)]},
  gaze:G=>[G.x,G.y-96],lamp:G=>[G.x,G.y-130],
  // pull a body towards a pose. Q is any part of [aside, down, hand x, hand y, tip x, tip y, and the same for the second sword]
  to(t,Q,dt,k=9){const u=min(1,dt*k);Q.forEach((v,i)=>{if(v!==null)t.q[i]=mix(t.q[i],v,u)})},
  // blade from the hand to a spot on the floor, no longer than it is
  reach(t,x,y,k=0){const[a,b]=twHand(t,k),dx=x-a,dy=y-10-b,n=min(1,TW.len/hypot(dx,dy));return[dx*n,dy*n]},
  step_(t,dx,dy,v,dt){const n=hypot(dx,dy);if(n<4){t.wk=0;t.vx=t.vy=0;return}const w=t.wk,q=min(1,v*dt/n);t.x+=dx*q;t.y+=dy*q;t.vx=dx/n;t.vy=dy/n;t.wk+=v*dt*.085;if(floor(w/PI)!==floor(t.wk/PI)){snd('stomp',.35);fx.dust(t.x,t.y+3,3);circleTiles(t.x,t.y,12,99)}this.keep(t)},
  keep(t){t.x=clamp(t.x,(AR.x+2.5)*T,(AR.x+AR.w-2.5)*T);t.y=clamp(t.y,(AR.y+3)*T,(AR.y+AR.h-2)*T)},
  // where each of them wants to stand: one on either side of you, a little behind
  idle(G,t,dt,sp=1){const p=S.p,U=twUp(G),alone=U.length<2,left=alone?(t.x<p.x?1:0):t===U.reduce((a,b)=>a.x<b.x?a:b),x=p.x+(left?-1:1)*(alone?74:96),y=p.y-46;t.stk=0;t.h=max(0,t.h-dt*500);this.step_(t,x-t.x,y-t.y,(alone?74:58)*sp*(hypot(x-t.x,y-t.y)>130?1.5:1),dt);
   if(!alone&&G.st==='walk'&&G.wait>.35)this.to(t,TW.salute,dt,7);else this.to(t,[0,7,44,-100,clamp((p.x-t.x)*.5,-54,54),92,40,-96,t.s*-46,80],dt,7)},
  always(G,dt){const U=twUp(G);G.T.forEach((t,i)=>{if(t.sh)t.gd=mix(t.gd||0,twWard(G,t)&&G.st!=='enter'&&(!G.bz.includes(i)||G.st==='daze')?1:0,min(1,dt*7))});if(G.st!=='enter'&&G.st!=='open'){if(U.length>1&&G.hp<G.mx*.46&&G.st!=='mourn')this.fell(G);if(!['mourn','daze'].includes(G.st))G.T.forEach((t,i)=>{if(t.up&&!G.bz.includes(i))this.idle(G,t,dt)})}
   for(const t of G.T)if(!t.up){this.to(t,[7,60,34,-100,16,96],dt,5);t.h=0;t.wk=0;t.stk=0;if(random()<dt*2)fx.blood(t.x+rr(-8,8),t.y-10,PI/2,1,14)}
   const V=twUp(G),k=min(1,dt*(G.st==='open'?99:4));if(V.length){G.x=mix(G.x,V.reduce((a,t)=>a+t.x,0)/V.length,k);G.y=mix(G.y,V.reduce((a,t)=>a+t.y,0)/V.length,k)}},
  calm(G,t){G.st='walk';G.wait=t??(twUp(G).length>1?rr(.9,1.4):rr(.45,.85));G.n=0;G.tm=0;G.hot=0;G.bz=[]},
  // they come down one after the other, and salute
  enter(G,dt){G.T.forEach((t,i)=>{const w=.75+i*.55;t.wk=0;if(G.at<w)t.h=320;else if(t.h>0){t.h=max(0,t.h-dt*1500);this.to(t,[0,30,44,-110,t.s*40,96],dt,30);if(!t.h)this.pound(G,t.x,t.y+4,0,{s:8,r:16})}else this.to(t,G.at>2?TW.salute:[0,30,44,-110,t.s*40,96],dt,G.at>2?8:10)});
   if(G.at>2.35&&!G.met){reveal(G);snd('blade');snd('growl');fx.shake(5)}if(G.at>3.7)this.calm(G,.7)},
  walk(G,dt,pw,{p}){if(this.turnUp(G)||G.wait>0||p.over)return;const U=twUp(G),duo=U.length>1,D_=t=>hypot(t.x-p.x,t.y-p.y),near=U.reduce((a,b)=>D_(a)<D_(b)?a:b),L=['lunge','lunge','leap'];if(duo)L.push('cross','cross');if(D_(near)<118)L.push('sweep','sweep');if(!duo)L.push('sweep');
   const s=pick(new Set(L).size>1?L.filter(x=>x!==G.last):L);G.last=s;const i=G.T.indexOf(s==='sweep'?near:pick(U));this.goto(G,s,s==='lunge'?TW.wind:s==='cross'?TW.cross:s==='sweep'?TW.sweep:.5,{a:i,bz:s==='cross'?[0,1]:[i],hit:0,rep:s==='lunge'?(duo?(G.ph>0?1:0):2):s==='sweep'?(duo?0:1):0,tx:p.x,ty:p.y});snd('servo')},
  // does a blade go through you: the line on the floor from its feet to where the tip is
  cuts(G,t,pw,r=15){const p=S.p;if(G.hit||p.over||p.dash>0||p.jump>0||t.h>20)return false;for(const k of t.two?[0,1]:[0]){const[a,b]=twHand(t,k),x=a+t.q[k?8:4]-t.x,y=b+t.q[k?9:5]+10-t.y,n=x*x+y*y||1,u=clamp(((p.x-t.x)*x+(p.y-t.y)*y)/n,.12,1);if(hypot(p.x-t.x-x*u,(p.y-t.y-y*u)*1.1)>r)continue;
     if(parryOpen()&&facingIt(t.x,t.y)){fx.sparks(p.x,p.y-20,PI/2,10);this.parried(G);return true}G.hit=1;this.fling(t.x,t.y,230);hurtHero(pw,t.x,t.y,0,null,1);return true}return false},
  // one of them goes straight at you behind its point. With two left the other follows, alone it goes again and again
  lunge(G,dt,pw,{p}){const t=G.T[G.a];if(!t.up)return this.calm(G);
   if(G.n===0){if(G.tm>.2){G.tx=p.x;G.ty=p.y}const dx=G.tx-t.x,dy=G.ty-t.y,q=hypot(dx,dy)||1;t.stk=0;if(q>150)this.step_(t,dx,dy-20,120,dt);else t.wk=0;const b=this.reach(t,G.tx,G.ty);this.to(t,[-dx/q*t.m*9,18,15,-108,b[0]*.8,b[1]*.8,34,-104,dx/q*-60,60],dt,12);if(!G.hot&&G.tm<.36){G.hot=1;const[x,y]=twHand(t);this.warnAt(G,x,t.y,t.y-y,1)}
     if(G.tm<=0){G.n=1;G.tm=TW.go;G.hit=0;G.x0=t.x;G.y0=t.y;G.x1=G.tx-dx/q*66;G.y1=G.ty-dy/q*34-14;snd('blade');fx.dust(t.x,t.y+3,8)}}
   else if(G.n===1){const u=ease(1-max(0,G.tm)/TW.go,0,1);t.x=mix(G.x0,G.x1,u);t.y=mix(G.y0,G.y1,u);this.keep(t);circleTiles(t.x,t.y,14,99);const dx=G.tx-G.x0,q=hypot(dx,G.ty-G.y0)||1,b=this.reach(t,G.tx+dx/q*46,G.ty+(G.ty-G.y0)/q*30+4);this.to(t,[dx/q*t.m*13,27,20+dx/q*t.s*40,-88,...b],dt,40);if(random()<dt*50)fx.dust(t.x,t.y+3,2);if(this.cuts(G,t,pw))return;const[a,c]=twHand(t);circleTiles(a+t.q[4],c+t.q[5]+10,8,99);
     if(G.tm<=0){G.n=2;t.stk=1;const o=G.T[1-G.a];if(G.rep>0){G.rep--;G.tm=.3;G.nx=1}else{G.nx=0;G.tm=.95;G.open=.95}}}
   else{t.stk=1;t.q[1]=mix(t.q[1],24+sin(clock*9),.2);if(G.tm<=0){if(!G.nx)return this.calm(G);const o=1-G.a;if(G.T[o].up)G.a=o;t.stk=0;G.bz=[G.a];G.n=0;G.hot=0;G.tm=TW.chain;G.tx=p.x;G.ty=p.y}}},
  // from both sides at once, through the spot where you stand, and out on the other side
  cross(G,dt,pw,{p}){const U=twUp(G);if(U.length<2)return this.calm(G);
   if(G.n===0){if(G.tm>.3){G.tx=p.x;G.ty=p.y}const l=U[0].x<U[1].x?0:1;U.forEach((t,i)=>{const w=i===l?-1:1,b=this.reach(t,G.tx,G.ty);this.step_(t,G.tx+w*104-t.x,G.ty-12-t.y,190,dt);this.to(t,[w*t.m*8,18,16,-106,b[0]*.8,b[1]*.8],dt,10)});if(!G.hot&&G.tm<.42){G.hot=1;this.warnAt(G,G.tx,G.ty-20,60,1)}
     if(G.tm<=0){G.n=1;G.tm=.26;G.hit=0;snd('blade');snd('blade');for(const t of U){t.x0=t.x;t.y0=t.y;t.w=t.x<G.tx?1:-1;fx.dust(t.x,t.y+3,8)}}}
   else if(G.n===1){const u=ease(1-max(0,G.tm)/.26,0,1);for(const t of U){t.x=mix(t.x0,G.tx+t.w*62,u);t.y=mix(t.y0,G.ty-12+(t===U[0]?-9:7),u);this.keep(t);circleTiles(t.x,t.y,14,99);const b=this.reach(t,t.x+t.w*120,t.y+14);this.to(t,[t.w*t.m*13,27,20+t.w*t.s*36,-86,...b],dt,40);if(random()<dt*50)fx.dust(t.x,t.y+3,2);if(this.cuts(G,t,pw,14))return}
     if(G.tm<=0){G.n=2;G.tm=1.15;G.open=1.15;for(const t of U)t.stk=1}}
   else if(G.tm<=0)this.calm(G)},
  // the whole blade, low, from one side to the other
  sweep(G,dt,pw,{p}){const t=G.T[G.a];if(!t.up)return this.calm(G);const w=t.s*(G.dirn||1),at_=f=>{const c=cos(f),x=t.x+c*128,y=t.y+12+sin(f)*62;return[...[0,20,24+c*t.s*26,-84],...this.reach(t,x,y)]},two=f=>{if(!t.two)return[];const c=cos(f);return[24-c*t.s*26,-84,...this.reach(t,t.x+c*128,t.y+12+sin(f)*62,1)]},ang=u=>w>0?mix(-.25,PI+.25,u):mix(PI+.25,-.25,u);
   if(G.n===0){t.stk=0;const dx=p.x-t.x,dy=p.y-26-t.y;if(G.tm>.3)this.step_(t,dx,dy,hypot(dx,dy)>46?90:0,dt);else t.wk=0;const f=ang(0);this.to(t,[...at_(f),...two(PI-f)],dt,11);if(!G.hot&&G.tm<.38){G.hot=1;const[x,y]=twHand(t);this.warnAt(G,x+t.q[4]*.6,t.y,t.y-y-t.q[5]*.6,1)}if(G.tm<=0){G.n=1;G.tm=TW.arc;G.hit=0;snd('blade')}}
   else if(G.n===1){const f=ang(ease(1-max(0,G.tm)/TW.arc,0,1));this.to(t,[...at_(f),...two(PI-f)],dt,60);const[a,b]=twHand(t),x=a+t.q[4],y=b+t.q[5]+10;circleTiles(x,y,9,99);if(random()<dt*70)fx.dust(x,y,2);if(this.cuts(G,t,pw,16))return;if(G.tm<=0){if(G.rep>0){G.rep--;G.dirn=-(G.dirn||1);G.n=0;G.hot=0;G.tm=.46}else{G.dirn=1;G.n=2;G.tm=.9;G.open=.9;t.stk=1}}}
   else if(G.tm<=0)this.calm(G)},
  // up out of sight, and down on you point first. Its shadow shows where. Then the sword is stuck
  leap(G,dt,pw,{p}){const t=G.T[G.a];if(!t.up)return this.calm(G);
   if(G.n===0){this.to(t,[0,40,30,-96,t.s*30,70],dt,10);t.wk=0;if(G.tm<=0){G.n=1;G.tm=TW.air;snd('blade');fx.dust(t.x,t.y+3,16);fx.shake(3)}}
   else if(G.n===1){t.h=min(330,t.h+dt*1300);const k=min(1,dt*(G.tm>.24?4.4:0));t.x=mix(t.x,p.x,k);t.y=mix(t.y,p.y-10,k);this.keep(t);this.to(t,[0,6,10,-92,t.s*-6,96],dt,12);if(!G.hot&&G.tm<.4){G.hot=1;this.warnAt(G,t.x,t.y+8,30,0)}if(G.tm<=0){G.n=2;G.tm=TW.fall}}
   else if(G.n===2){t.h=330*max(0,G.tm)/TW.fall;if(G.tm<=0){t.h=0;G.n=3;G.tm=TW.stuck;G.open=TW.stuck;t.stk=1;this.pound(G,t.x,t.y+10,pw*1.15,{hit:28,s:9,R:G.ph>0?120:0,q:pw*.5})}}
   else{t.stk=1;this.to(t,[sin(clock*13)*2,30,12,-82,t.s*-5,60],dt,14);if(G.tm<=0)this.calm(G)}},
  // one of them is down
  fell(G,i){const U=twUp(G);if(U.length<2)return;const E=partsOf(G),hp=k=>E.find(e=>e.k==='twbody'&&e.part===k)?.hp||0;i??=hp(0)<=hp(1)?0:1;const t=G.T[i];t.up=0;t.sh=0;for(const e of E)if(e.part===i)e.dead=1;else if(e.k==='twbody'){e.mx=e.hp=1e9;e.crk=0}G.hp=min(G.hp,round(G.mx*.5));fx.stop(.16);fx.slow(.5);fx.shake(9);fx.blood(t.x,t.y,PI/2,40,60);snd('smash');scream(.5,1,1);S.marks=[];if(G.st!=='open')this.goto(G,'mourn',1.5,{bz:[0,1],a:1-i,open:1.2})},
  // the other one stops. Then it goes over, takes the second sword and does not salute
  mourn(G,dt){const t=G.T[G.a],o=G.T[1-G.a];t.h=max(0,t.h-dt*900);t.stk=0;if(G.n===0){this.to(t,[0,0,40,-84,t.s*20,78],dt,4);t.wk=0;if(G.tm<=0){G.n=1;G.tm=1.6}}
   else if(G.n===1){const x=o.x+(t.x<o.x?-46:46),dx=x-t.x,dy=o.y+4-t.y;this.step_(t,dx,dy,150,dt);if(hypot(dx,dy)<8||G.tm<=0){G.n=2;G.tm=1;o.sw=0;t.two=t.arm;this.shed(G,1-G.T.indexOf(o),1);t.wk=0;snd('clank');snd('blade');fx.sparks(o.x,o.y-30,-PI/2,14)}}
   else{this.to(t,[0,4,30,-112,t.s*66,-70,30,-112,t.s*-66,-70],dt,9);if(!G.hot&&G.tm<.6){G.hot=1;toast('It has stopped saluting','boss');scream(.4,1,2);fx.shake(7);gust(t.x,t.y+10,60)}if(G.tm<=0)this.calm(G,.3)}},
  opens(G){G.dn=0;if(twUp(G).length>1)this.fell(G);G.bz=[]},
  still(G,dt){for(const t of twUp(G)){t.h=max(0,t.h-dt*900);t.wk=0;t.stk=0;this.to(t,G.st==='open'?[...TW.kneel,30,-60,t.s*-20,50]:G.st==='roar'?[0,12,44,-100,t.s*60,60,44,-100,t.s*-60,60]:[-6,34,34,-80,t.s*20,60,36,-70,t.s*-30,50],dt,8)}},
  daze(G,dt){this.still(G,dt);if(G.tm<=0)this.calm(G,.5)},
  // the shield falls out of its hand, or breaks in it
  shed(G,i,q){const t=G.T[i];if(!t.sh)return;t.sh=0;for(const e of partsOf(G))if(e.k==='twshield'&&e.part===i)e.dead=1;const x=t.x+twGuard(t);snd(q?'clank':'smash');fx.shake(q?4:9);fx.dust(x,t.y+12,16);fx.bits(x,t.y+10,tK,24);fx.bits(x,t.y+10,tG,14);if(!q){fx.stop(.1);fx.blast(x,t.y-50,12)}circleTiles(x,t.y+10,16,99)},
  bust(G,e){if(e.k==='twbody')return this.fell(G,e.part);if(e.k==='twshield'){this.shed(G,e.part);if(!['open','mourn'].includes(G.st)){this.goto(G,'daze',1.7);G.open=1.7;G.bz=[]}toast('Its shield is gone','up');return}const t=G.T[e.part];this.shed(G,e.part,1);fx.stop(.1);fx.shake(8);snd('smash');const[x,y]=twHand(t);fx.blast(x,y,12);fx.blood(x,t.y,random()*6,26,t.y-y);fx.bits(x,t.y,tK,20);t.arm=0;t.two=0;t.s=-t.s;t.stk=0;t.q.splice(2,4,...t.q.slice(6,10));if(!['open','mourn'].includes(G.st)){this.goto(G,'daze',1.6);G.open=1.6;G.bz=[]}toast('It changes hands','up')},
  secs(G){const E=partsOf(G),s=(k,i)=>{const e=E.find(e=>e.k===k&&e.part===i);return!e?'x':S.time-(e.hc??-9)<.16?'h':''+(e.crk||0)};return'Fencers '+s('twbody',0)+s('twbody',1)+'|Arms '+s('twarm',0)+s('twarm',1)+'|Shields '+s('twshield',0)+s('twshield',1)},
  metal:['#625f59','#35322f','#1f1d1b','#100f0e'],
  floor(G){const P=this.look(G);G.T.forEach((t,i)=>{const[x,y,h]=P.v.slice(3+i*14),k=clamp(1-h/420,.25,1);g.globalAlpha=G.st==='leap'&&G.a===i&&h>20?.55:.34;oval(x,y+4,34*k,12*k,INK,1)});g.globalAlpha=1},
  layers(G){const P=this.look(G),L=[],E={},p=S.p,put=sleekOn('twins',G.ph);let hid=0;for(const e of partsOf(G))E[e.k+e.part]=e;
   G.T.forEach((t,i)=>{const v=P.v.slice(3+i*14,17+i*14),x=v[0],y=v[1],Y=y-v[2],q=v.slice(3,13),X=x+t.m*q[0],br=still||!t.up?0:sin(clock*1.9+i*2)*1.1;q[1]+=br;if(v[2]>300)return;
    const bob=t.wk&&t.up?-round(abs(sin(t.wk))*3):0;q[1]+=bob;const b=E['twbody'+i],a=E['twarm'+i],K=cKit(round(X),round(Y+q[1]),1),k=t.s>0?K.R:K.L,o=t.s>0?K.L:K.R,sw=clamp(-t.vx*(t.wk?9:0)+(t.wk?sin(t.wk*2)*3:0),-12,12),ux=round(t.m*q[0]),A={q:[ux,round((q[1]-br)/2)*2],wk:t.wk?round(t.wk/PI*12)*PI/12||.01:0,vx:round(t.vx*2)/2,vy:round(t.vy*2)/2,sw:round(sw/3)*3,dead:!t.up,mad:G.ph>0||!t.up};
    L.push([y-1,()=>put('low'+i,b,x,Y-26,72,82,39,()=>twLow(round(x),round(Y),A),[...A.q,round(A.wk%(PI*2)*12/PI),A.vx*4,A.vy*4,A.sw],0,t.up)]);
    L.push([y,()=>put('top'+i,b,X,Y+q[1]-104,72,110,39,()=>{if(!t.sh&&!t.two)t.arm?twFree(o):twStump(o);twTop(round(X),round(Y+q[1]),t.s,A);if(t.arm||t.sh)twPad(o)},[],0,[t.s,t.sh,t.two,t.arm,t.up,A.mad].join())]);
    if(t.sh){const gx=x+t.m*q[0]*.8+twGuard({...t,gd:v[13]}),gy=Y-67+min(6,q[1]*.3);L.push([y+1,()=>put('sh'+i,E['twshield'+i],gx,gy,28,76,39+0,()=>twShield(round(gx),round(gy),E['twshield'+i]?.crk),[],0,'u')]);L.push([y+1.01,()=>put('sl'+i,E['twshield'+i],gx,gy+60,28,22,20,()=>twShield(round(gx),round(gy),E['twshield'+i]?.crk),[],0,'d')])}
    for(const n of t.two?[1,0]:[0]){const s=n?-t.s:t.s,kk=s>0?K.R:K.L,h=[q[n?6:2],q[n?7:3]],H=[X+s*h[0],Y+q[1]+h[1]],B=[q[n?8:4],q[n?9:5]],z=hypot(...B)/TW.len,e=[H[0]-B[0]/TW.len*90,H[1]-B[1]/TW.len*90],w=[H[0]+B[0]*1.1,H[1]+B[1]*1.1],cx=(e[0]+w[0])/2,T0=min(e[1],w[1])-16,B0=max(e[1],w[1])+16,zz=y+2+(1-n)*2+max(0,B[1])*.12;
     L.push([zz,()=>{put('arm'+i+n,a,X+s*30,Y+q[1]-120,60,80,39,()=>{twArm(kk,h);twPad(kk)},h);
      // too long for one picture: two halves that meet at one row
      if(t.sw){const V=[...B,'xy'.length];if(B0-T0<=186)put('bl'+i+n,a,cx,B0-39,abs(e[0]-w[0])/2+20,B0-39-T0,39,()=>twBlade(H,B,s),B);else{const m=round((T0+B0)/2);put('ba'+i+n,a,cx,m-20,abs(e[0]-w[0])/2+20,m-20-T0,20,()=>twBlade(H,B,s),B);put('bb'+i+n,a,cx,B0-39,abs(e[0]-w[0])/2+20,B0-39-m,39,()=>twBlade(H,B,s),B)}}}])}
    if(!p.over&&abs(p.x-X)<30&&p.y<y&&p.y-34>Y-206+q[1])hid=1});
   if(hid)seeMe(L,1e6);return L}}});
// where the shield is: at its side, or round in front of it (gd = 1)
const twGuard=t=>-t.s*mix(44,20,t.gd||0),twWard=(G,t)=>t.up&&t.sh&&!t.stk&&t.h<20&&!(G.open>0),twBlocks=(G,t,p)=>twWard(G,t)&&p.y>t.y-12&&(p.x-t.x)*t.s<30;
// a blow at a fencer from the front ends on the shield. From behind, from the side of the glaive, or while the glaive is stuck, it goes through
const twHurtFoe=hurtFoe;hurtFoe=function(e,d,o={}){if((e.k==='twbody'||e.k==='twshield')&&!e.dead&&!o.env){const G=ownerOf(e),t=G?.T?.[e.part];if(t){if(e.k==='twbody'&&twBlocks(G,t,o.from?.x!==undefined?o.from:S.p)){const s=partsOf(G).find(q=>q.k==='twshield'&&q.part===e.part);if(s){if(o.z===undefined&&s.lb===mine)return 0;s.lb=mine;if(!(S.time-(s.ck||-9)<.12)){s.ck=S.time;snd('clank');fx.sparks(s.x,s.y-60,PI/2,6)}return twHurtFoe(s,d,o)}}else if(e.k==='twshield'){if(o.z===undefined&&e.lb===mine)return 0;e.lb=mine}}}return twHurtFoe(e,d,o)};

// ---- how they look: black lacquer with thin gold inlay, a swept helmet, a wasp waist, a coat of long panels over red, a tower shield and a glaive ----
const tK=['#625f59','#35322f','#1f1d1b','#100f0e'],tN=['#423f3b','#252320','#161513','#0b0a0a'],tG=['#b8924e','#86673a','#574124','#2e2212'],tR=['#7a1f22','#561518','#380d10','#1e0709'],tS=['#8d8f94','#55575e','#2f3036','#17181b'];
const tF={plain:1,nb:1},tOct=(x,y,r)=>[[-.42,-1],[.42,-1],[1,-.42],[1,.42],[.42,1],[-.42,1],[-1,.42],[-1,-.42]].map(([a,b])=>[x+a*r,y+b*r]),tRing=(k,x,y,r)=>{k.S_(tOct(x,y,r),tG,tF);k.S_(tOct(x,y,r*.55),tN,{flat:1})},tGl=(k,...p)=>{for(let i=1;i<p.length;i++)k.ln(tG[i&1?0:1],1,p[i-1],p[i])};
// coat and legs. The feet stay on the floor, the hips go where the body goes. A: q = body aside and down, sw = how far the coat swings
function twLow(X,Y,A){const K=cKit(X,Y,1),[ux,uy]=A.q,T_=k=>([x,y])=>{const u=clamp((y+104)/100,0,1);return[x+k.m*(ux*(1-u*.6)+A.sw*u*u),mix(y+uy,min(y+uy*.5,7),u)]},on=k=>{const f=T_(k);return{S_:(Q,r,o)=>k.S_(Q.map(f),r,{sd:sdOf_(Q),...o}),ln:(c,w,...Q)=>k.ln(c,w,...Q.map(f)),m:k.m}},C=on(K);
 C.S_([[-22,-100],[22,-100],[31,-22],[14,-14],[-14,-14],[-31,-22]],tR,{sym:0});for(const k of[on(K.L),on(K.R)]){k.ln(tR[3],1,[8,-96],[12,-16]);k.S_([[15,-104],[27,-98],[42,-40],[41,-10],[30,-34]],tN);tGl(k,[39,-52],[40,-14],[32,-36])}
 // two bones a leg, the knee turned out
 for(const i of[0,1]){const k=i?K.R:K.L,d=k.m,u=A.wk?((A.wk+(i?0:PI))/(PI*2)%1+1)%1:0,sv=u<.5?(u*2):(u-.5)*2,c=!A.wk?0:u<.5?1-2*sv:-1+2*sv*sv*(3-2*sv),lift=A.wk&&u>=.5?sin(sv*PI)*16:0,H=[7+d*ux,-100+uy],a=[TW.foot+d*A.vx*c*9,-14+A.vy*c*7-lift],x=a[0]-H[0],y=a[1]-H[1],l=hypot(x,y)||1,b=clamp(sqrt(max(0,1936-l*l/4)),2,30),N=[(H[0]+a[0])/2+b*abs(y)/l,(H[1]+a[1])/2-(x>0?1:-1)*b*abs(x)/l*.6];
  cLeg(k,H,N,a,5.2,tK,tN);const p=(o,Q)=>Q.map(([x,y])=>[o[0]+x,o[1]+y]),sd={sd:i+3,...tF};k.S_(p(N,[[-5,-6],[0,-13],[5,-6],[4,5],[0,10],[-4,5]]),tK,sd);tGl(k,...p(N,[[-4,-5],[0,-9],[4,-5]]));
  k.S_(p(a,[[-3,-4],[3,-4],[5,8],[2,22],[-1,22],[-4,8]]),tK,sd);k.S_(p(a,[[-1,17],[2,17],[1,27],[0,27]]),tG,sd);k.S_(p(a,[[3,-2],[8,-11],[6,7]]),tN,sd);k.ln(tS[0],1,...p(a,[[-2,-1],[-2,11]]))}
 // the long panels, gold where they end, and one down the middle
 for(const k of[on(K.L),on(K.R)]){k.S_([[14,-104],[26,-101],[36,-52],[35,-10],[25,-34],[19,-70]],tK);k.S_([[18,-96],[24,-95],[31,-58],[25,-54]],tN);k.S_([[25,-42],[35,-46],[35,-8],[30,-20]],tG,tF);k.S_([[28,-40],[33,-42],[32,-26]],tN,tF);tGl(k,[16,-100],[22,-68],[26,-44])}
 C.S_([[-7,-102],[7,-102],[8,-56],[0,-40],[-8,-56]],tK);for(const k of[on(K.L),on(K.R)]){k.S_([[1,-86],[5,-90],[6,-80],[2,-72]],tG,tF);k.S_([[1,-71],[4,-75],[4,-64],[1,-58]],tG,tF);tGl(k,[6,-98],[6,-60],[1,-47])}}
// hips, corset, chest, shoulders and head: one stiff piece. s = the side of the glaive, pads = [glaive side, shield side] still there
function twTop(X,Y,s,A){const K=cKit(X,Y,1),{S_,two,ln}=K;
 S_([[-6,-134],[6,-134],[5,-112],[-5,-112]],tN,tF);for(const y of[-128,-122,-116])ln(tK[0],1,[-4,y],[4,y]);two(k=>{k.S_([[0,-114],[7,-117],[18,-108],[20,-96],[10,-98],[0,-104]],tK);k.S_([[4,-134],[9,-130],[6,-113],[4,-112]],tK,tF);tRing(k,18,-101,5.6)});
 two(k=>{k.S_([[0,-160],[13,-163],[21,-150],[17,-136],[7,-126],[0,-128]],tK);k.S_([[4,-156],[12,-157],[16,-148],[12,-138],[4,-134]],tN);tGl(k,[2,-158],[2,-147],[7,-142],[7,-134],[3,-130]);tGl(k,[7,-142],[14,-149],[14,-156]);k.S_([[4,-166],[14,-168],[20,-158],[8,-160]],tK,tF)});S_([[-3,-150],[0,-154],[3,-150],[3,-143],[0,-139],[-3,-143]],tG,tF);
 for(const x of[-2.5,2.5])ln(SINW[2],2,[x,-172],[x,-158]);S_([[-3,-174],[3,-174],[4,-160],[-4,-160]],tN,tF);
 // a small closed face under the helmet, one level slot
 S_([[-8,-190],[8,-190],[8,-178],[4,-168],[-4,-168],[-8,-178]],tK,tF);two(k=>{k.S_([[6,-190],[11,-188],[10,-176],[6,-170]],tN,tF);tGl(k,[2,-176],[5,-180],[7,-180])});S_([[-6.5,-187],[6.5,-187],[6.5,-183],[-6.5,-183]],['#050506','#050506','#050506','#050506'],{flat:1});if(!A.dead)ln(A.mad?'#e0b45c':tG[0],1,[-5,-185],[5,-185]);
 two(k=>{k.S_([[8,-199],[15,-198],[23,-190],[15,-187],[8,-187]],tN,tF);k.ln(tK[0],1,[13,-198],[22,-190])});S_([[-7,-207],[7,-207],[13,-198],[12,-191],[0,-184],[-12,-191],[-13,-198]],tK,{plain:1});two(k=>{tGl(k,[1,-187],[5,-192],[11,-193]);tGl(k,[2,-205],[5,-199],[11,-197]);tRing(k,13,-193,3.6)});S_([[-1.5,-212],[1.5,-212],[2.4,-198],[0,-189],[-2.4,-198]],tG,tF)}
// a shoulder: a wing with a lip
function twPad(k){k.S_([[22,-160],[46,-164],[46,-146],[36,-134],[25,-140]],tN);tGl(k,[27,-142],[35,-138],[43,-147]);k.S_([[14,-164],[26,-182],[42,-180],[66,-186],[54,-164],[44,-152],[24,-151]],tK,{plain:1});k.S_([[22,-164],[29,-175],[41,-174],[46,-164],[40,-157],[27,-156]],tN);tGl(k,[16,-163],[27,-180],[42,-178],[62,-183]);tGl(k,[25,-153],[43,-154],[53,-165]);tGl(k,[29,-158],[33,-166],[40,-166],[43,-171]);k.ln('#8f8b84',1,[28,-181],[42,-179])}
// an arm with nothing in it, fingers like knives, and what is left when it is gone
function twFree(k){cArm(k,[26,-156],[41,-118],[36,-80],5,tK,tN);tRing(k,41,-118,4);k.S_([[30,-84],[42,-84],[43,-70],[36,-64],[30,-71]],tK,tF);cClaw(k,36,-70,tK,[[-5,-9,26],[-1,-1,33],[3,6,31],[7,14,24]])}
function twStump(k){k.lim([22,-158],[36,-140],5,4,tN);for(let i=0;i<4;i++){k.ln(SINW[1+i%2],2,[30+i*2,-146],[33+i*3,-122+i*i*3%11])}k.S_([[12,-164],[24,-178],[34,-174],[30,-156],[20,-150]],tK);k.S_([[30,-172],[38,-168],[33,-158]],tN,tF)}
// the arm with the glaive, from the shoulder to wherever the hand is
function twArm(k,h){const A=[26,-156],dx=h[0]-A[0],dy=h[1]-A[1],D_=hypot(dx,dy)||1,l=min(D_,66),a=(1296+l*l-1024)/(2*l),b=sqrt(max(0,1296-a*a)),M=[A[0]+dx/D_*a,A[1]+dy/D_*a],P=[M[0]-dy/D_*b,M[1]+dx/D_*b],Q=[M[0]+dy/D_*b,M[1]-dx/D_*b],e=P[0]+P[1]*.5>Q[0]+Q[1]*.5?P:Q;cArm(k,A,e,h,5,tK,tN);tRing(k,...e,4)}
// the glaive. H = the hand, b = from there to the tip, s = which way its hook points. The shaft goes on behind the hand
function twBlade(H,b,s){const F=alongOf(H,[H[0]+b[0],H[1]+b[1]]),z=F.L/TW.len,S_=(Q,r,o={})=>plateC(Q.map(([x,y])=>F.at((y+152)*z,(47-x)*s)),r,{sd:sdOf_(Q),m:s,...o}),ln=(c,w,...Q)=>{for(let i=1;i<Q.length;i++)strokeOf(...F.at((Q[i-1][1]+152)*z,(47-Q[i-1][0])*s),...F.at((Q[i][1]+152)*z,(47-Q[i][0])*s),c,w)},k={S_,ln};
 S_([[44.6,-232],[47,-240],[49.4,-232],[49.4,-108],[44.6,-108]],tN,tF);ln(tK[0],1,[46,-230],[46,-112]);for(const y of[-218,-182,-124])S_([[43,y-3],[51,y-3],[51,y+3],[43,y+3]],y===-182?tG:tK,tF);
 S_([[42,-161],[53,-161],[54,-143],[43,-143]],tN,tF);for(let i=0;i<4;i++)S_([[39.5,-161+i*4.7],[53,-162+i*4.7],[53,-158+i*4.7],[40,-157+i*4.7]],i&1?tK:tS,tF);
 S_([[36,-110],[47,-116],[58,-110],[56,-98],[47,-92],[38,-98]],tK);S_([[43,-109],[51,-109],[50,-100],[44,-100]],tG,tF);
 S_([[40,-98],[54,-98],[57,-60],[56,-8],[38,-8],[37,-60]],tK,{plain:1});S_([[50,-96],[54,-98],[57,-60],[56,-8],[51,-8]],tS,tF);ln('#a9abb0',1,[55,-92],[56.4,-60],[55.4,-12]);S_([[42,-90],[47,-90],[46,-24],[41,-24]],tN,tF);tGl(k,[44,-86],[44,-52],[42,-46],[43,-28]);
 S_([[36,-14],[56,-14],[60,-2],[47,11],[38,4]],tK,tF);S_([[54,-13],[68,-26],[66,-6],[56,6],[47,11]],tS,tF);S_([[42,-15],[52,-15],[51,-7],[43,-7]],tG,tF)}
// the shield, round its own middle. crk = how far gone it is
function twShield(X,Y,crk=0){const K=cKit(X-44,Y+67,1),q=K;q.S_([[24,-132],[44,-140],[64,-132],[70,-102],[63,-2],[44,6],[25,-2],[18,-102]],tG,{plain:1});q.S_([[27,-129],[44,-136],[61,-129],[66,-102],[59.6,-5],[44,1.5],[28.4,-5],[22,-102]],tN,tF);
 for(const s of[-1,1]){const f=(x,y)=>[44+s*x,y];q.S_([f(2,-130),f(14,-125),f(18,-102),f(15,-88),f(2,-78)],tK,{sd:5});if(!(crk>1&&s>0))q.S_([f(2,-72),f(15,-83),f(17,-74),f(13,-10),f(2,-5)],tK,{sd:8});q.S_([f(5,-60),f(12,-66),f(10,-26),f(5,-20)],tN,{sd:9});tGl(q,f(2,-76),f(16,-87),f(20,-100));tGl(q,f(3,-10),f(8,-15),f(8,-34),f(14,-42));tGl(q,f(14,-72),f(9,-64));
  if(!(crk>0&&s<0)){q.S_([f(1,-118),f(6,-122),f(8,-113),f(3,-106)],tG,tF);q.S_([f(1,-104),f(6,-109),f(5,-97),f(1,-90)],tG,tF)}}
 q.S_([[42,-124],[46,-124],[46,-6],[42,-6]],tG,tF);q.S_([[44,-130],[48,-122],[44,-114],[40,-122]],tG,tF);tRing(q,44,-78,4.4);for(const[x,y]of[[28,-122],[60,-122],[31,-10],[57,-10]])q.ln(tG[0],2,[x,y],[x+.1,y]);
 const rift=(...Q)=>{q.ln('#060606',2,...Q);q.ln(tS[1],1,...Q.map(([x,y])=>[x+1,y+1]))};if(crk>0){rift([25,-116],[34,-104],[31,-94],[39,-84]);rift([34,-104],[42,-108])}if(crk>1){rift([64,-60],[54,-52],[57,-40],[47,-30],[50,-18]);rift([54,-52],[45,-58]);rift([28,-40],[36,-34],[33,-22])}}
