// ===== THE TWINS: the giant of The Long Gallery. Two fencers, one right-handed, one left-handed, one health bar. They salute before every pass. When one goes down the other takes its sword and never salutes again =====
const TW={len:132,wind:.8,chain:.44,go:.2,cross:1,sweep:.76,arc:.4,air:1.05,fall:.15,stuck:1.7,
 salute:[0,0,22,-118,0,-131],kneel:[4,62,26,-104,8,70],home:[[-25,-4],[21,-4]]}; // seconds of the moves, and poses: body aside, body down, hand x and y, tip of the blade measured from the hand
const twUp=G=>G.T.filter(t=>t.up),twHand=(t,k=0)=>[t.x+t.m*t.q[0]+(k?-1:1)*t.s*t.q[k?6:2],t.y-t.h+t.q[1]+t.q[k?7:3]];
giant('twins',{foe:{name:'The Twins',hp:6400,dmg:16,xp:560,line:'One of them was the original. They settled that a long time ago.'},radio:'Two of them, Nine. They were one appointment.',
 sections:{twbody:{name:'Fencer',aim:4,r:18,sect:{hp:.5,take:.8,open:1.6,tag:'Chest',bust:0}},twarm:{name:'Sword arm',aim:6,r:14,sect:{hp:.12,take:.6,bust:.03}}},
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
  make(G){Object.assign(G,{far:1.5,at:0,a:0,rep:0,bz:[],last:'',T:[0,1].map(i=>({m:i?-1:1,s:i?-1:1,x:G.x+(i?62:-62),y:G.y+16,h:320,up:1,arm:1,two:0,sw:1,wk:0,vx:0,vy:0,stk:0,q:[...TW.salute,20,-90,10,90]}))});for(const i of[0,1]){section(G,'twbody',i);section(G,'twarm',i)}this.place(G)},
  vec:G=>[G.x,G.y,0,...G.T.flatMap(t=>[t.x,t.y,t.h,...t.q])],
  place(G){for(const e of partsOf(G)){const t=G.T[e.part];if(e.k==='twbody'){e.x=t.x+t.m*t.q[0];e.y=t.y+10;e.hi=t.h>20?1:0;e.z=16+t.h;e.box=[21,-172+t.q[1]-t.h,-8-t.h]}else{const[x,y]=twHand(t);e.x=x;e.y=t.y+15;e.stuck=t.stk;e.hi=t.stk?0:1;e.z=t.stk?18:max(20,e.y-y);e.box=[15,y-e.y-24,y-e.y+24]}}},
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
  always(G,dt){const U=twUp(G);if(G.st!=='enter'&&G.st!=='open'){if(U.length>1&&G.hp<G.mx*.46&&G.st!=='mourn')this.fell(G);if(!['mourn','daze'].includes(G.st))G.T.forEach((t,i)=>{if(t.up&&!G.bz.includes(i))this.idle(G,t,dt)})}
   for(const t of G.T)if(!t.up){this.to(t,[7,60,30,-88,14,52],dt,5);t.h=0;t.wk=0;t.stk=0;if(random()<dt*2)fx.blood(t.x+rr(-8,8),t.y-10,PI/2,1,14)}
   const V=twUp(G),k=min(1,dt*(G.st==='open'?99:4));if(V.length){G.x=mix(G.x,V.reduce((a,t)=>a+t.x,0)/V.length,k);G.y=mix(G.y,V.reduce((a,t)=>a+t.y,0)/V.length,k)}},
  calm(G,t){G.st='walk';G.wait=t??(twUp(G).length>1?rr(.9,1.4):rr(.45,.85));G.n=0;G.tm=0;G.hot=0;G.bz=[]},
  // they come down one after the other, and salute
  enter(G,dt){G.T.forEach((t,i)=>{const w=.75+i*.55;t.wk=0;if(G.at<w)t.h=320;else if(t.h>0){t.h=max(0,t.h-dt*1500);this.to(t,[0,30,40,-90,t.s*50,60],dt,30);if(!t.h)this.pound(G,t.x,t.y+4,0,{s:8,r:16})}else this.to(t,G.at>2?TW.salute:[0,30,40,-90,t.s*50,60],dt,G.at>2?8:10)});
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
  fell(G,i){const U=twUp(G);if(U.length<2)return;const E=partsOf(G),hp=k=>E.find(e=>e.k==='twbody'&&e.part===k)?.hp||0;i??=hp(0)<=hp(1)?0:1;const t=G.T[i];t.up=0;for(const e of E)if(e.part===i)e.dead=1;else if(e.k==='twbody'){e.mx=e.hp=1e9;e.crk=0}G.hp=min(G.hp,round(G.mx*.5));fx.stop(.16);fx.slow(.5);fx.shake(9);fx.blood(t.x,t.y,PI/2,40,60);snd('smash');scream(.5,1,1);S.marks=[];if(G.st!=='open')this.goto(G,'mourn',1.5,{bz:[0,1],a:1-i,open:1.2})},
  // the other one stops. Then it goes over, takes the second sword and does not salute
  mourn(G,dt){const t=G.T[G.a],o=G.T[1-G.a];t.h=max(0,t.h-dt*900);t.stk=0;if(G.n===0){this.to(t,[0,0,40,-84,t.s*20,78],dt,4);t.wk=0;if(G.tm<=0){G.n=1;G.tm=1.6}}
   else if(G.n===1){const x=o.x+(t.x<o.x?-46:46),dx=x-t.x,dy=o.y+4-t.y;this.step_(t,dx,dy,150,dt);if(hypot(dx,dy)<8||G.tm<=0){G.n=2;G.tm=1;o.sw=0;t.two=t.arm;t.wk=0;snd('clank');snd('blade');fx.sparks(o.x,o.y-30,-PI/2,14)}}
   else{this.to(t,[0,4,30,-112,t.s*66,-70,30,-112,t.s*-66,-70],dt,9);if(!G.hot&&G.tm<.6){G.hot=1;toast('It has stopped saluting','boss');scream(.4,1,2);fx.shake(7);gust(t.x,t.y+10,60)}if(G.tm<=0)this.calm(G,.3)}},
  opens(G){G.dn=0;if(twUp(G).length>1)this.fell(G);G.bz=[]},
  still(G,dt){for(const t of twUp(G)){t.h=max(0,t.h-dt*900);t.wk=0;t.stk=0;this.to(t,G.st==='open'?[...TW.kneel,30,-60,t.s*-20,50]:G.st==='roar'?[0,12,44,-100,t.s*60,60,44,-100,t.s*-60,60]:[-6,34,34,-80,t.s*20,60,36,-70,t.s*-30,50],dt,8)}},
  daze(G,dt){this.still(G,dt);if(G.tm<=0)this.calm(G,.5)},
  bust(G,e){if(e.k==='twbody')return this.fell(G,e.part);const t=G.T[e.part];fx.stop(.1);fx.shake(8);snd('smash');const[x,y]=twHand(t);fx.blast(x,y,12);fx.blood(x,t.y,random()*6,26,t.y-y);fx.bits(x,t.y,z8BLK,20);t.arm=0;t.two=0;t.s=-t.s;t.stk=0;t.q.splice(2,4,...t.q.slice(6,10));if(!['open','mourn'].includes(G.st)){this.goto(G,'daze',1.6);G.open=1.6;G.bz=[]}toast('It changes hands','up')},
  secs(G){const E=partsOf(G),s=(k,i)=>{const e=E.find(e=>e.k===k&&e.part===i);return!e?'x':S.time-(e.hc??-9)<.16?'h':''+(e.crk||0)};return'Fencers '+s('twbody',0)+s('twbody',1)+'|Arms '+s('twarm',0)+s('twarm',1)},
  metal:['#565a5f','#33363b','#212327','#141518'],
  floor(G){const P=this.look(G);G.T.forEach((t,i)=>{const[x,y,h]=P.v.slice(3+i*13),k=clamp(1-h/420,.25,1);g.globalAlpha=G.st==='leap'&&G.a===i&&h>20?.55:.34;oval(x,y+4,34*k,12*k,INK,1)});g.globalAlpha=1},
  layers(G){const P=this.look(G),L=[],E={},p=S.p;let hid=0;for(const e of partsOf(G))E[e.k+e.part]=e;
   G.T.forEach((t,i)=>{const v=P.v.slice(3+i*13,16+i*13),x=v[0],y=v[1],Y=y-v[2],q=v.slice(3),X=x+t.m*q[0],br=still||!t.up?0:sin(clock*1.9+i*2)*1.1;q[1]+=br;if(v[2]>300)return;
    const e=[E['twbody'+i],E['twarm'+i]].find(e=>e?.fl>0),j=!still&&e?floor(clock*40)&1?1:-1:0,put=(cx,cy,R,U,D_,draw)=>{lit(cx+j,cy,()=>{if(j)g.translate(j,0);draw()},0,min(114,ceil(R)),min(149,ceil(U)),null,min(39,ceil(D_)));if(e&&!bare){g.save();g.globalCompositeOperation='lighter';g.globalAlpha*=.4;g.drawImage(lay,round(cx+j)-LX,round(cy)-LY);g.restore()}};
    const A={dead:!t.up,free:t.arm?(t.two?0:1):-1,wk:t.wk,vx:t.vx*t.m,vy:t.vy,q,sw:clamp(-t.vx*t.m*(t.wk?9:0),-9,9)};
    L.push([y-1,()=>put(X,Y-26,82,132,39,()=>twLow(x,Y,t.m,A))],[y,()=>put(X,Y-56+q[1]*.5,74,149,39,()=>twTop(X,Y+q[1],t.m,t.s,A))]);
    for(const k of t.two?[1,0]:[0]){const s=k?-t.s:t.s,H=[X+s*q[k?6:2],Y+q[1]+q[k?7:3]],B=[q[k?8:4],q[k?9:5]],tip=[H[0]+B[0],H[1]+B[1]],by=max(H[1],tip[1])-34;
     L.push([y+1+(1-k)*2+max(0,B[1])*.12,()=>{put(X+s*26,Y-66+q[1]*.6,96,134,39,()=>twArm(X,Y+q[1],s,[q[k?6:2],q[k?7:3]]));if(t.sw)put((H[0]+tip[0])/2,by,abs(B[0])/2+20,by-min(H[1],tip[1])+18,39,()=>twBlade(H,B))}])}
    if(!p.over&&abs(p.x-X)<30&&p.y<y&&p.y-34>Y-190+q[1])hid=1});
   if(hid)seeMe(L,1e6);return L}}});

// ---- how they look: black plate over red muscle, one closed face of old bone ----
const z8WHT=['#a39c88','#756f60','#4b473e','#2c2a25'],z8BLK=['#565a5f','#33363b','#212327','#141518'],z8NVY=['#444b58','#2b303b','#1c2028','#111318'],z8WIN=['#7d2b28','#531d1d','#351415','#1f0c0d'],z8ICE=['#8aa0a9','#5b717b','#3d4f58','#263239'],z8FUR=['#7f8482','#565c5b','#3a3f40','#232728'],z8HOLE=['#4a1c1a','#2e1110','#190b0a','#0d0605'],z8IRN=['#4f5354','#34383a','#222526','#151717'],z8STL=['#b9bcb8','#7d827f','#4f5452','#2f3331'];
const z8VOID=['#121314','#121314','#121314','#121314'];
// what breaks up a big plate. P = where a point lands on the screen. seam: a cut with a lit lower lip. vent: a row of slats. bolt: one square head
const z8Cut=P=>{const line=(Q,dy,c)=>{for(let i=1;i<Q.length;i++){const a=P(...Q[i-1]),b=P(...Q[i]);strokeOf(a[0],a[1]+dy,b[0],b[1]+dy,c,1)}};return{
 seam(r,...Q){line(Q,1,r[0]);line(Q,0,r[3])},
 vent(x,y,w,n,r,sl=0,st=4){for(let i=0;i<n;i++){const a=P(x,y+i*st),b=P(x+w,y+i*st+sl);strokeOf(...a,...b,'#0b0c0d',2);strokeOf(a[0],a[1]+2,b[0],b[1]+2,r[0],1)}},
 bolt(x,y,r){const[a,b]=P(x,y);box('#0b0c0d',round(a)-2,round(b)-2,4,4);box(r[0],round(a)-1,round(b)-1,2,2)}}};
// the brushes for one body. m = -1 turns it round
const twKit=(X,Y,m)=>{const P=(x,y)=>[X+m*x,Y+y],S_=(Q,r,o={})=>slabOf(Q.map(([x,y])=>P(x,y)),r,{...o,m}),cd=(a,b,c,d,s,r,w)=>cord(...P(a,b),...P(c,d),s,r,w),ln=(a,b,c,d,k,w)=>strokeOf(...P(a,b),...P(c,d),k,w),J=(x,y,r=3)=>{const[a,b]=P(x,y);hub(a,b,r+1,RAMP.soot,0);cube(a,b,2,MUST)},B=z8BLK,W=z8WHT,cut=z8Cut(P);
 const bar=(a,c,w0,w1,r,o={})=>{const F_=alongOf(P(...a),P(...c));slabOf([F_.at(0,-w0),F_.at(F_.L*.3,-w0-1.4),F_.at(F_.L,-w1),F_.at(F_.L,w1),F_.at(F_.L*.35,w0+1.4),F_.at(0,w0)],r,{...o,m})},on=(a,c,u,v)=>[[mix(a[0],c[0],u),mix(a[1],c[1],u)],[mix(a[0],c[0],v),mix(a[1],c[1],v)]];return{P,S_,cd,ln,J,B,W,bar,on,...cut}};
// the cape and the legs. The feet stay on the floor, the hips go where the body goes
function twLow(X,Y,m,A){const{P,S_,cd,ln,J,B,W,bar,on,seam,vent,bolt}=twKit(X,Y,m);const[ux,uy]=A.q,sw=(x,y)=>{const u=clamp((y+150)/140,0,1);return[x+ux*(1-u*.6)+A.sw*u*u,mix(y+uy,min(y+uy*.45,-3),u)]};
 {const S_=(Q,r,o)=>slabOf(Q.map(([x,y])=>P(...sw(x,y))),r,{...o,m}),ln=(a,b,c,d,k,w)=>strokeOf(...P(...sw(a,b)),...P(...sw(c,d)),k,w);
  S_([[4,-150],[-20,-150],[-40,-112],[-50,-64],[-64,-14],[-49,-36],[-46,-4],[-36,-40],[-28,-14],[-22,-52],[-12,-30],[-4,-80]],z8WIN,{s:2,cut:.5});for(const[a,b]of[[-28,-30],[-40,-34],[-50,-36],[-16,-50]])ln(-14,-134,a,b,'#160809',1);ln(-24,-132,-52,-46,z8WIN[0],1);ln(-20,-100,-34,-36,z8WIN[1],1);for(const[a,b]of[[-61,-20],[-55,-31],[-50,-42]])ln(a,b,a+9,b-4,z8WIN[0],1);S_([[-41,-66],[-37,-72],[-36,-58],[-39,-52]],z8VOID,{flat:1});S_([[-30,-48],[-27,-52],[-27,-42]],z8VOID,{flat:1});}
 // every plate lies along its own bone. x = how far to the outside
 const leg=(H,K,A,d,b)=>{const q=r=>b?deep(r):r,v=(o,L)=>L.map(([x,y])=>[o[0]+d*x,o[1]+y]),f=alongOf(H,K),n=alongOf(K,A),h=(u,x)=>f.at(u*f.L,-d*x),l=(u,x)=>n.at(u*n.L,-d*x);
  bar(H,K,4,3,q(RAMP.soot));cd(...h(.2,-4),...h(.95,-3),d*2,q(SINW),3);
  S_([h(.04,-4),h(-.1,7),h(.45,9.5),h(.94,5),h(.96,-4),h(.6,-4.5)],q(B),{s:b?3:5,cut:.58});S_([h(.2,2),h(.14,7),h(.5,8.5),h(.72,6),h(.66,2)],q(z8NVY),{cut:.5});seam(q(B),h(.36,-4),h(.42,2));seam(q(B),h(.62,-4),h(.68,2),h(.74,5));
  bar(K,A,3.4,2.4,q(RAMP.soot));cd(...l(.1,-4),...l(.8,-2),-d*2,q(SINW),2);
  S_([l(.08,-5),l(.06,5),l(.36,8),l(.94,4),l(.94,-4),l(.38,-6)],q(B),{s:b?7:9,cut:.55});S_([l(.3,-2),l(.24,2),l(.5,3),l(.86,1),l(.8,-1.5)],q(W),{cut:.5});seam(q(B),l(.42,-3.6),l(.47,-1));seam(q(B),l(.6,-3.2),l(.64,-1));seam(q(B),l(.36,3),l(.4,5.5));S_([l(.8,-4.4),l(.8,4.4),l(.92,4),l(.92,-4)],q(z8NVY),{cut:.5});
  S_(v(A,[[-4,-4],[4,-4],[7,3],[10,10],[2,9],[-5,5]]),q(W),{cut:.55});seam(q(W),...v(A,[[-4,0],[5,-1]]));seam(q(W),...v(A,[[-4,4],[7,3]]));
  S_(v(K,[[-6,1],[-5,-6],[1,-13],[7,-6],[6,2],[1,8]]),q(W),{s:b?21:23,cut:.52})};
 // two bones of 41 each, the knee turned out
 for(const i of[0,1]){const d=i?1:-1,H=[d*9+ux,-84+uy],f=A.wk?A.wk+(i?0:PI):0,c=A.wk?cos(f):0,F_=[TW.home[i][0]+A.vx*c*11,TW.home[i][1]+A.vy*c*6-(A.wk?max(0,sin(f))*9:0)],x=F_[0]-H[0],y=F_[1]-H[1],l=hypot(x,y)||1,k=clamp(sqrt(max(0,1681-l*l/4)),3,24);leg(H,[(H[0]+F_[0])/2+d*k*abs(y)/l*(l<40?1.15:1),(H[1]+F_[1])/2-(d*x>0?1:-1)*k*abs(x)/l*.6-(l<40?8:0)],F_,d,i?0:1)}}
// hips, chest, the arm without a sword and the head. s = which side the sword is on
function twTop(X,Y,m,s,A){const{P,S_,cd,ln,J,B,W,bar,on,seam,vent,bolt}=twKit(X,Y,m);
  // nothing at the waist but the spine and what holds it
  for(const k of[-4,4])cd(k,-114,k*1.3,-84,k>0?2:-2,SINW,3);for(let i=0;i<5;i++)S_([[-3,-112+i*6],[3,-112+i*6],[2,-108+i*6],[-2,-108+i*6]],W,{cut:.5});
  S_([[-8,-90],[8,-90],[14,-84],[5,-72],[0,-58],[-5,-72],[-14,-84]],B,{s:11,cut:.56});S_([[-10,-90],[-19,-92],[-24,-76],[-12,-78]],W,{cut:.5});S_([[10,-90],[19,-92],[24,-76],[12,-78]],W,{cut:.5});
  seam(B,[-11,-84],[0,-79],[11,-84]);seam(B,[-6,-74],[0,-70],[6,-74]);for(const k of[-1,1]){seam(W,[k*13,-86],[k*21,-87]);seam(W,[k*13,-82],[k*23,-81]);cd(k*9,-112,k*15,-91,k*3,z8IRN,2)}cube(...P(0,-86),2);
  // a narrow closed breastplate in two dark leaves. Where they meet you see what is under it
  S_([[-15,-150],[15,-150],[19,-138],[10,-114],[0,-104],[-10,-114],[-19,-138]],z8HOLE,{s:13,cut:.6});cd(-1,-146,0,-108,0,SINW,3);
  for(const k of[-1,1]){S_([[k*3,-150],[k*15,-151],[k*20,-138],[k*12,-116],[k*2,-103],[k*3,-120],[k*5,-134]],B,{s:14+k,cut:.54,run:.25});S_([[k*8,-149],[k*15,-150],[k*18,-141],[k*9,-136]],z8NVY,{cut:.5});vent(k*10,-146,k*5,2,z8NVY,0,3);seam(B,[k*4,-116],[k*13,-121]);seam(B,[k*3,-110],[k*10,-114]);S_([[k*4,-131],[k*19,-139],[k*15,-127],[k*3,-117]],W,{cut:.5});seam(W,[k*5,-126],[k*16,-132]);bolt(k*7,-129,W)}
 if(A.free>0)twFree(X,Y,s);else if(A.free<0)twStump(X,Y,-s);
  // the neck comes forward, and the head hangs in front of the shoulders
  for(const k of[-4,0,4])cd(k,-158,k*1.4,-142,0,k?SINW:B,3);S_([[-14,-154],[-4,-146],[0,-142],[4,-146],[14,-154],[9,-141],[0,-134],[-9,-141]],z8NVY,{cut:.55});
  for(const k of[-1,1])seam(z8NVY,[k*11,-149],[k*4,-141],[k*1,-138]);
  // a torn plume, laid back low behind the helmet
  S_([[-4,-182],[-14,-190],[-30,-188],[-46,-176],[-33,-179],[-42,-164],[-27,-172],[-30,-158],[-16,-168],[-9,-172]],z8WIN,{s:17,cut:.55});ln(-11,-184,-33,-184,z8WIN[0],1);ln(-12,-179,-38,-170,z8WIN[3],1);ln(-12,-175,-27,-164,z8WIN[3],1);ln(-13,-181,-40,-177,z8WIN[0],1);
  // a fencer's mask: one closed face of old bone, long and narrow, ending in a point. Nothing on it but the eyes
  S_([[0,-186],[-8,-182],[-11,-170],[-9,-156],[-5,-144],[0,-135],[5,-144],[9,-156],[11,-170],[8,-182]],W,{s:19,cut:.5,run:.1});ln(0,-160,0,-139,W[2],1);
  for(const k of[-1,1]){S_([[k*11,-171],[k*13,-160],[k*9,-147],[k*5,-141],[k*8,-154]],B,{cut:.5});for(let i=0;i<3;i++)ln(k*3,-153+i*4,k*(6-i),-155+i*4,W[3],1)}
  // the helmet over it: flat planes and hard corners, a low flat top, a narrow comb from the brow to the back
  for(const k of[-1,1]){S_([[k*1,-199],[k*3,-198],[k*16,-186],[k*16,-168],[k*7,-169],[k*1,-160]],B,{cut:.5,run:.1});S_([[k*9,-192],[k*16,-186],[k*16,-168],[k*11,-169],[k*9,-182]],z8NVY,{bare:1,cut:.5});seam(B,[k*3,-181],[k*9,-183],[k*15,-181]);seam(B,[k*9,-182],[k*11,-170]);bolt(k*6,-187,B);S_([[k*13,-174],[k*18,-172],[k*17,-160],[k*12,-150],[k*11,-162]],B,{cut:.5})}
  S_([[-2,-203],[2,-203],[3.5,-178],[0,-159],[-3.5,-178]],W,{cut:.5,run:0});
  for(const k of[-1,1]){S_([[k*1.5,-160],[k*4,-167],[k*11,-170],[k*10,-164],[k*4,-160]],z8VOID,{flat:1});ln(k*4,-163,k*9,-167,A.dead?'#3a1512':'#c8261a',2);if(!A.dead)ln(k*6,-164,k*8,-166,'#ff8a5a',1)}}
// the arm without a sword hangs too low, and its fingers are knives
function twFree(X,Y,m){const{P,S_,cd,ln,J,B,W,bar,on,seam,vent,bolt}=twKit(X,Y,m);
  S_([[-10,-150],[-24,-160],[-46,-172],[-34,-152],[-30,-136],[-18,-134]],B,{s:15,cut:.55});S_([[-24,-160],[-46,-172],[-36,-157]],W,{cut:.5});S_([[-13,-149],[-24,-156],[-33,-153],[-30,-146],[-18,-142]],z8NVY,{cut:.5});seam(B,[-15,-140],[-31,-144]);seam(W,[-31,-159],[-34,-166]);bolt(-23,-149,z8NVY);
  bar([-25,-142],[-37,-108],2.6,2,RAMP.soot);cd(-23,-140,-34,-110,-3,SINW,3);bar(...on([-25,-142],[-37,-108],.2,.95),4,2.6,B,{cut:.6});bar([-37,-108],[-31,-72],2,2,RAMP.soot);bar(...on([-37,-108],[-31,-72],.1,.95),4.4,2.6,B,{s:16,cut:.6});S_([[-39,-104],[-43,-114],[-54,-122],[-45,-104],[-38,-96]],W,{cut:.5});J(-37,-107,2);seam(B,[-32,-126],[-26,-128]);seam(B,[-34,-119],[-28,-121]);S_([[-37,-98],[-32,-98],[-30,-84],[-34,-82]],z8NVY,{cut:.5});seam(B,[-39,-92],[-36,-92]);S_([[-37,-80],[-27,-80],[-26,-73],[-36,-73]],W,{cut:.5});seam(W,[-36,-77],[-27,-77]);
  S_([[-35,-74],[-27,-74],[-25,-64],[-31,-60],[-37,-65]],B,{cut:.5});for(const[a,b,c]of[[-35,-39,-50],[-32,-33,-45],[-29,-28,-46],[-26,-22,-53]])S_([[a-1.6,-65],[a+1.6,-65],[(a+b)/2+2,(c-65)/2],[b,c],[(a+b)/2-1.6,(c-65)/2]],B,{cut:.5});}
// what is left of an arm
function twStump(X,Y,m){const{P,S_,cd,ln,J,B,W,bar,on,seam,vent,bolt}=twKit(X,Y,m);S_([[11,-150],[24,-162],[34,-156],[32,-138],[20,-134]],B,{s:21,cut:.55});bar([27,-144],[36,-130],4,3,RAMP.soot);cd(26,-142,37,-129,2,SINW,4);cd(35,-130,39,-112,3,RAMP.flesh,3);cd(33,-130,33,-108,-2,RAMP.soot,2);for(let i=0;i<5;i++){const[a,b]=P(34+(i%3)*2,-133+i);box(RAMP.flesh[i%3],a,b,3,2)}}
// the arm with the sword, from the shoulder to wherever the hand is
function twArm(X,Y,m,h){const{P,S_,cd,ln,J,B,W,bar,on,seam,vent,bolt}=twKit(X,Y,m);const A=[28,-142],dx=h[0]-A[0],dy=h[1]-A[1],D_=hypot(dx,dy)||1,l=min(D_,68),a=(1296+l*l-1024)/(2*l),k=sqrt(max(0,1296-a*a)),M=[A[0]+dx/D_*a,A[1]+dy/D_*a],E1=[M[0]-dy/D_*k,M[1]+dx/D_*k],E2=[M[0]+dy/D_*k,M[1]-dx/D_*k],e=E1[0]+E1[1]*.5>E2[0]+E2[1]*.5?E1:E2,H=h,F=alongOf(A,e),N=alongOf(e,H),at_=(f,u,v)=>f.at(u*f.L,v);
 bar(A,e,2.6,2,RAMP.soot);cd(A[0]-2,A[1]+2,e[0]-3,e[1],-3,SINW,3);bar(...on(A,e,.2,.95),4.4,2.8,B,{s:23,cut:.6});seam(B,at_(F,.42,-4),at_(F,.46,4));seam(B,at_(F,.62,-4),at_(F,.66,4));
 bar(e,H,2.4,2,RAMP.soot);bar(...on(e,H,.06,.9),4.8,3,B,{s:25,cut:.6});S_([at_(N,.2,-2),at_(N,.3,3),at_(N,.6,2),at_(N,.56,-2)],z8NVY,{cut:.5});S_([at_(N,.68,-4),at_(N,.68,4),at_(N,.9,4),at_(N,.9,-4)],W,{cut:.5});
 S_([[11,-150],[24,-162],[50,-178],[40,-156],[34,-138],[20,-134]],B,{s:21,cut:.55});S_([[24,-162],[50,-178],[39,-160]],W,{cut:.5});S_([[14,-149],[25,-157],[37,-157],[34,-148],[20,-142]],z8NVY,{cut:.5});seam(B,[18,-138],[36,-145]);seam(W,[34,-160],[37,-170]);bolt(27,-150,z8NVY);
 // the spike at the elbow points away from the hand
 {const q=alongOf([(A[0]+H[0])/2,(A[1]+H[1])/2],e);S_([q.at(q.L-2,-5),q.at(q.L+6,-7),q.at(q.L+19,0),q.at(q.L+5,5),q.at(q.L-3,5)],W,{cut:.5});J(...e,2)}}
// the sword: a guard like a closing claw and a long thin blade. H = the hand, b = from there to the tip
function twBlade(H,b){const F=alongOf(H,[H[0]+b[0],H[1]+b[1]]),k=F.L/TW.len,S_=(Q,r,o)=>slabOf(Q.map(([u,v])=>F.at(u,v)),r,o),l=(a,c,d,e,q)=>strokeOf(...F.at(a,c),...F.at(d,e),q,1);
 S_([[-11,-2.5],[9,-2.5],[9,2.5],[-11,2.5]],RAMP.soot);for(let i=0;i<4;i++)S_([[10-i*4,-5.5],[11-i*4,5.5],[8-i*4,5.5],[7-i*4,-5.5]],z8BLK,{cut:.5});for(const q of[-1,1])S_([[11,0],[13,q*9],[13+11*k,q*14],[12+4*k,q*6]],z8STL,{cut:.5});
 S_([[13,-2.5],[13,2.5],[42*k,3],[96*k,2.2],[F.L,.5],[96*k,-1.4],[42*k,-2.5]],z8STL,{cut:.42,run:0});l(18,-1,118*k,-.2,'#e3e4de')}
