// ===== THE PORTER: the giant of The Stair. It walks on its knuckles and carries everything it was ever handed, frozen into one load. Fists, tusks, and the load itself, a block at a time. Take the arms off and it goes on with its head =====
const PO={low:52,home:[[-97,8],[97,8],[-40,-12],[40,-12]],raise:.78,drop:.11,stuck:1.05,both:1,lie:2.1,sweep:.8,go:.44,butt:.62,up:44,fore:74}; // low = how far it can sink, home = where fists and feet belong, seconds of its moves, length of the arm bones
const poArms=G=>[0,1].filter(i=>G.on[i]);
giant('porter',{foe:{name:'The Porter',hp:6800,dmg:17,xp:620,line:'Nobody ever told it that it could put them down.'},radio:'',
 sections:{poarm:{name:'Arm',aim:5,r:20,sect:{hp:.16,take:.62,bust:.04,plate:.9}},poload:{name:'Load',aim:3,r:26,sect:{hp:.14,take:.6,bust:.03}},pohead:{name:'Head',aim:6,r:16,sect:{hp:9,take:.95,open:1.65,tag:'Head'}},pochest:{name:'Chest',aim:4,r:20,sect:{hp:9,take:.6,open:1.6,tag:'Chest'}}},
 drop:{slot:'module',name:'Handle With Care',uniq:'care',text:'A dose heals you for a third more.'},
 art:`
........................
.......3333333333.......
......322222222223......
.....33..........33.....
.....32..........23.....
...333333333333333333...
...322222222222222223...
...321111112211111123...
...321111123321111123...
...321111123321111123...
...321112223322211123...
...321133333333331123...
...321133333333331123...
...321112223322211123...
...321111123321111123...
...321111123321111123...
...321111112211111123...
...322222222222222223...
...333333333333333333...
....33............33....
....33............33....
........................
........................
........................`,
 rules:{tall:150,rest:'walk',foot:[86,24],says:['It has started to run out of room','It will not set them down'],hand:30,
  make(G){Object.assign(G,{far:1.55,at:0,h:340,low:.3,hx:0,hy:0,a:0,rep:0,load:3,stk:[0,0],on:[1,1,1,1],F:PO.home.map(([x,y])=>[G.x+x,G.y+y,340,0,0,0]),R:[],last:''});for(const i of[0,1])section(G,'poarm',i);section(G,'poload',0);section(G,'pohead',0);section(G,'pochest',0);this.place(G)},
  vec:G=>[G.x,G.y,G.h,G.low,G.hx,G.hy,...G.F.flatMap(f=>[f[0],f[1],f[2]])],
  place(G){const L=G.low*PO.low-G.h,down=G.low>.6&&G.h<14;for(const e of partsOf(G)){if(e.k==='poarm'){const f=G.F[e.part];e.x=f[0];e.y=f[1]+5;e.z=10+f[2];e.hi=f[2]>26?1:0;e.stuck=G.stk[e.part];e.box=[23,-76-f[2],10-f[2]]}
    else if(e.k==='poload'){e.x=G.x;e.y=G.y+12;e.hi=1;e.z=140-L;e.box=[60,-236+L,-160+L]}
    else if(e.k==='pohead'){e.x=G.x+G.hx*22;e.y=G.y+20;e.hi=down?0:1;e.z=down?24:90-L;e.box=[23,-172+L+G.hy,-108+L+G.hy]}else{e.x=G.x;e.y=G.y+15;e.hi=down?0:1;e.z=down?18:66-L;e.box=[30,-122+L,-50+L]}}},
  solid:G=>G.h>20?[]:[...G.F.slice(0,2).flatMap((f,i)=>G.on[i]&&f[2]<14?[[f[0],f[1],25,12]]:[]),[G.x,G.y-6,46,17]],
  frame(G){return[clamp((G.x-eye.x)*.4,80-VW/2,VW/2-80),clamp((G.y-112-eye.y)*.78,40-VH/2,VH/2-46)]},
  uses:(G,e)=>e?.k==='poarm'?['slam','both','sweep','toss'].includes(G.st)&&(G.st==='both'||G.a===e.part):true,
  sink(G,t,dt,k=2){G.low+=clamp(t-G.low,-dt*k,dt*k*1.4)},nod(G,x,y,dt,k=6){G.hx=mix(G.hx,x,min(1,dt*k));G.hy=mix(G.hy,y,min(1,dt*k))},
  keep(G){G.x=clamp(G.x,(AR.x+7)*T,(AR.x+AR.w-7)*T);G.y=clamp(G.y,(AR.y+4)*T,(AR.y+AR.h-4)*T)},
  fist(G,i,x,y,z,dt,k){const f=G.F[i],u=min(1,dt*k);f[3]=0;f[0]=mix(f[0],x,u);f[1]=mix(f[1],y,u);f[2]=mix(f[2],z,u)},
  calm(G,t){G.st='walk';G.wait=t??rr(.8,1.35);G.n=0;G.tm=0;G.hot=0;G.rep=0;G.stk=[0,0]},
  // fists and feet stay where they stand until the body has gone on. Blocks of its load come down where their shadow is
  always(G,dt){const hands=['slam','both','sweep','toss'].includes(G.st)?(G.st==='both'?[0,1]:[G.a]):[];if(G.st!=='enter'){G.F.forEach((f,i)=>{const hx=G.x+PO.home[i][0],hy=G.y+PO.home[i][1];if(!G.on[i]){f[0]=hx;f[1]=hy;f[2]=0;f[3]=0;return}if(hands.includes(i))return;
    if(f[3]>0){f[3]-=dt/.4;const u=1-max(0,f[3]);f[0]=mix(f[4],hx,u);f[1]=mix(f[5],hy,u);f[2]=sin(u*PI)*(i<2?17:8);if(f[3]<=0){f[2]=0;f[3]=0;fx.dust(f[0],f[1]+4,i<2?9:4);fx.shake(i<2?2.6:1);snd('stomp',i<2?1:.5);circleTiles(f[0],f[1],i<2?16:9,99)}}
    else if(f[2]>1){f[2]=max(0,f[2]-dt*260)}else if(hypot(f[0]-hx,f[1]-hy)>(i<2?17:12)&&!G.F.some((q,j)=>q[3]>.45&&(j<2)===(i<2))){f[3]=1;f[4]=f[0];f[5]=f[1]}});
    if(!poArms(G).length&&!['open','daze','butt'].includes(G.st))this.sink(G,.92,dt);if(G.st==='walk')this.nod(G,clamp((S.p.x-G.x)/90,-1,1)*.4,sin(clock*1.4)*1.5,dt,4)}
   const p=S.p;G.R=G.R.filter(r=>{r.t+=dt;if(r.t<r.T)return true;fx.crater(r.x,r.y,13);fx.dust(r.x,r.y+3,12);fx.bits(r.x,r.y-6,z8ICE,18);fx.shake(5);snd('smash');snd('slam',.6);circleTiles(r.x,r.y,18,99);if(!p.over&&!(p.jump>0)&&!(p.dash>0)&&hypot(p.x-r.x,(p.y-r.y)*1.15)<r.r+5){this.fling(r.x,r.y,160);p.cold=SR.cold;hurtHero(r.d,r.x,r.y+4,0,null,1)}return false})},
  block(G,x,y,sx,sy,T_,d,r=17){G.R.push({x:clamp(x,(AR.x+2)*T,(AR.x+AR.w-2)*T),y:clamp(y,(AR.y+2)*T,(AR.y+AR.h-2)*T),sx,sy,t:0,T:T_,d,r,s:floor(random()*99)})},
  // fists first, then the rest of it
  enter(G,dt){const F=G.F;[.8,1.3].forEach((w,i)=>{const f=F[i];if(f[2]>0&&G.at>w){f[2]=max(0,f[2]-dt*1900);if(!f[2])this.pound(G,f[0],f[1],0,{s:9})}});if(G.at>1.9&&G.h>0){G.h=max(0,G.h-dt*1500);F[2][2]=F[3][2]=G.h;if(!G.h){this.pound(G,G.x,G.y,0,{s:14,r:30});gust(G.x,G.y+14,90);G.low=1}}
   if(G.at>2.5){this.sink(G,0,dt,1.1);this.nod(G,0,G.at<3.3?-8:0,dt)}if(G.at>2.95&&!G.met){reveal(G);snd('growl');scream(.4,1,1);fx.shake(9)}if(G.at>4.3)this.calm(G,.6)},
  walk(G,dt,pw,{p,sp,dx,dy,d}){const A=poArms(G),v=(12+A.length*10)*sp*(G.load?1:1.2),ex=p.x-G.x,ey=p.y-66-G.y,q=hypot(ex,ey);if(q>24){G.x+=ex/q*v*dt;G.y+=ey/q*v*dt}this.keep(G);if(A.length)this.sink(G,A.length<2?.35:.05+sin(clock*1.4)*.03,dt,1);if(this.turnUp(G)||G.wait>0||p.over)return;
   const L=[],near=abs(dx)<120&&dy>-10&&dy<120;if(A.length&&near)L.push('slam','slam','sweep');if(A.length&&d<230)L.push('slam');if(A.length>1&&near)L.push('both');if(A.length&&G.load&&d>90)L.push('toss','toss');if(abs(dx)<58&&dy>-6&&dy<96)L.push('butt');if(G.ph>0||!A.length)L.push('fall');if(!A.length)L.push('butt');
   const s=pick(new Set(L).size>1?L.filter(x=>x!==G.last):L.length?L:['slam']);G.last=s;const near_=A.length>1?(dx<0?0:1):A[0]??0;this.goto(G,s,{slam:PO.raise,both:PO.both,sweep:PO.sweep,toss:.7,butt:PO.butt,fall:.8}[s],{a:near_,hit:0,rep:s==='slam'&&G.ph>0&&A.length>1?1+(G.ph>1?1:0):0,tx:p.x,ty:p.y,stk:[0,0]});snd(s==='fall'?'creak':'servo')},
  // one fist goes up, follows you, and comes down
  slam(G,dt,pw,{p}){const i=G.a,f=G.F[i];if(!G.on[i])return this.calm(G);
   if(G.n===0){this.sink(G,.12,dt);if(G.tm>.2){G.tx=clamp(p.x,G.x-150,G.x+150);G.ty=clamp(p.y,G.y+6,G.y+104)}this.fist(G,i,mix(G.tx,G.x+(i?96:-96),.35),G.ty,G.ty-G.y+172,dt,9);this.nod(G,clamp((G.tx-G.x)/80,-1,1)*.6,-3,dt);if(!G.hot&&G.tm<.4){G.hot=1;this.warnAt(G,f[0],f[1],f[2]+30,0)}if(G.tm<=0){G.n=1;G.tm=PO.drop;G.z0=f[2];G.x0=f[0]}}
   else if(G.n===1){this.sink(G,.55,dt,6);f[2]=G.z0*max(0,G.tm/PO.drop)**.7;f[0]=mix(G.tx,G.x0,max(0,G.tm/PO.drop));if(G.tm<=0){f[2]=0;this.pound(G,f[0],f[1],pw,{hit:31,s:10,R:G.ph>0?105:0,q:pw*.45});G.n=2;G.tm=G.rep>0?.32:PO.stuck;G.stk[i]=1;if(!G.rep)G.open=.6}}
   else{this.sink(G,.5,dt);if(G.tm<=0){if(G.rep>0&&G.on[1-i]){const r=G.rep-1;G.stk=[0,0];this.goto(G,'slam',.5,{a:1-i,rep:r,tx:p.x,ty:p.y})}else this.calm(G)}}},
  // both fists, right in front of it. The shock runs a long way, and its head comes down with them
  both(G,dt,pw){const F=[G.F[0],G.F[1]];if(poArms(G).length<2)return this.calm(G);
   if(G.n===0){this.sink(G,-.2,dt);this.nod(G,0,-9,dt);F.forEach((f,i)=>this.fist(G,i,G.x+(G.tm<.2?1:1.9)*(i?34:-34),G.y+46,226,dt,8));if(!G.hot&&G.tm<.45){G.hot=1;this.warnAt(G,G.x,G.y+46,150,0)}if(G.tm<=0){G.n=1;G.tm=.13;G.z0=F[0][2]}}
   else if(G.n===1){this.sink(G,.9,dt,9);for(const f of F)f[2]=G.z0*max(0,G.tm/.13)**.7;if(G.tm<=0){for(const f of F)f[2]=0;this.pound(G,G.x,G.y+48,pw*1.1,{hit:46,s:14,r:30,R:G.ph>0?165:140,q:pw*.55});if(G.ph>1)for(let k=0;k<3;k++){const x=G.x+rr(-130,130),y=G.y+rr(30,120);this.block(G,x,y,x,y-300,.8+k*.15,pw*.6,15)}G.n=2;G.tm=PO.lie;G.open=PO.lie;G.stk=[1,1]}}
   else{this.sink(G,1,dt);this.nod(G,sin(clock*2)*.2,10,dt);if(G.tm<=0)this.calm(G)}},
  // an arm goes round in front of it, knuckles on the floor
  sweep(G,dt,pw,{p}){const i=G.a,m=i?1:-1,f=G.F[i];if(!G.on[i])return this.calm(G);
   if(G.n===0){this.sink(G,.3,dt);this.nod(G,m*.8,0,dt);this.fist(G,i,G.x+m*150,G.y+12,8,dt,8);if(!G.hot&&G.tm<.4){G.hot=1;this.warnAt(G,f[0],f[1],24,1)}if(G.tm<=0){G.n=1;G.tm=PO.go;G.hit=0;snd('blade')}}
   else if(G.n===1){this.sink(G,.62,dt,6);const u=ease(1-max(0,G.tm)/PO.go,0,1),c=mix(0,2.35,u);f[0]=G.x+m*cos(c)*150;f[1]=G.y+14+sin(c)*66;f[2]=3;G.hx=mix(m*.8,-m*.6,u);circleTiles(f[0],f[1],22,99);if(random()<dt*70)fx.dust(f[0],f[1]+4,3);
     if(!G.hit&&!p.over&&!(p.dash>0)&&!(p.jump>0)&&hypot(p.x-f[0],(p.y-f[1])*1.1)<33){if(parryOpen()&&facingIt(f[0],f[1]))return this.parried(G);G.hit=1;this.fling(G.x,G.y,300);hurtHero(pw,f[0],f[1],0,null,1)}if(G.tm<=0){G.n=2;G.tm=.95;G.open=.95;G.stk[i]=1}}
   else{this.sink(G,.75,dt);if(G.tm<=0)this.calm(G)}},
  // it takes a block off its own back
  toss(G,dt,pw,{p}){const i=G.a,m=i?1:-1;if(!G.on[i]||!G.load)return this.calm(G);
   if(G.n===0){this.sink(G,.1,dt);this.nod(G,m*.3,-4,dt);this.fist(G,i,G.x+m*62,G.y+4,186,dt,8);if(!G.hot&&G.tm<.32){G.hot=1;snd('creak');this.warnAt(G,G.x+m*52,G.y,190,0)}if(G.tm<=0){G.n=1;G.tm=.24;const N=1+G.ph;for(let k=0;k<N;k++)this.block(G,p.x+p.vx*.3+(k?rr(-54,54):0),p.y+p.vy*.3+(k?rr(-40,40):0),G.x+m*58,G.y-200+k*8,.8+k*.13,pw*.85,18);G.thr=(G.thr||0)+1;if(G.thr%2===0){G.load--;if(!G.load)for(const e of partsOf(G))if(e.k==='poload')e.dead=1}snd('blade')}}
   else if(G.n===1){this.sink(G,.45,dt,5);this.fist(G,i,p.x*.25+G.x*.75+m*70,G.y+40,70,dt,14);if(G.tm<=0){G.n=2;G.tm=.5}}else{this.fist(G,i,G.x+PO.home[i][0],G.y+PO.home[i][1],0,dt,9);if(G.tm<=0)this.calm(G)}},
  // tusks: head back, then forward with all its weight behind it
  butt(G,dt,pw,{p}){if(G.n===0){this.sink(G,poArms(G).length?.55:.9,dt);this.nod(G,clamp((p.x-G.x)/60,-1,1),-14,dt,8);if(G.tm>.15)G.tx=p.x;if(!G.hot&&G.tm<.36){G.hot=1;this.warnAt(G,G.x+G.hx*22,G.y+20,60,1)}if(G.tm<=0){G.n=1;G.tm=.24;G.hit=0;snd('growl')}}
   else if(G.n===1){this.sink(G,1,dt,7);this.nod(G,clamp((G.tx-G.x)/50,-1.3,1.3),22,dt,26);G.y+=190*dt;G.x+=clamp(G.tx-G.x,-1,1)*90*dt;this.keep(G);circleTiles(G.x,G.y+22,34,99);if(random()<dt*50)fx.dust(G.x+rr(-40,40),G.y+20,3);if(!G.hit&&!p.over&&!(p.dash>0)&&abs(p.x-G.x-G.hx*22)<44&&p.y>G.y-4&&p.y<G.y+58){if(parryOpen()&&facingIt(G.x,G.y))return this.parried(G);G.hit=1;this.fling(G.x,G.y,320);hurtHero(pw,G.x,G.y,0,null,1)}if(G.tm<=0){G.n=2;G.tm=1.2;G.open=1.2;fx.shake(6);snd('slam')}}
   else{this.sink(G,.95,dt);this.nod(G,0,12,dt);if(G.tm<=0)this.calm(G)}},
  // it shakes itself, and the mountain answers
  fall(G,dt,pw,{p}){if(G.n===0){this.sink(G,poArms(G).length?.3:.9,dt);G.hx=sin(clock*30)*.25;fx.shake(1.6);if(random()<dt*30)fx.dust(p.x+rr(-90,90),p.y+rr(-60,60),1);if(!G.hot){G.hot=1;scream(.4,1,1)}if(G.tm<=0){G.n=1;G.tm=1.5;const N=4+G.ph*2;for(let k=0;k<N;k++){const a=random()*6.3,r=k?rr(30,100):0,x=p.x+cos(a)*r,y=p.y+sin(a)*r*.75;this.block(G,x,y,x,y-320,.85+k*.17,pw*.7,16)}}}else if(G.tm<=0){if(poArms(G).length||G.n===2)return this.calm(G);G.n=2;G.tm=1.5;G.open=1.5}},
  still(G,dt){G.h=max(0,G.h-dt*600);G.stk=[0,0];this.sink(G,G.st==='roar'?-.1:1,dt);this.nod(G,G.st==='open'?.5:0,G.st==='roar'?-12:14,dt,5)},
  bust(G,e){fx.stop(.1);fx.shake(10);snd('smash');if(e.k==='poarm'){const i=e.part,f=G.F[i];G.on[i]=0;fx.blast(f[0],f[1]-30,18);fx.blood(f[0],f[1],random()*6,34,60);fx.bits(f[0],f[1]-20,z8IRN,26);if(!['open'].includes(G.st)){this.goto(G,'daze',1.7);G.open=1.7}if(!poArms(G).length)toast('It has nothing left to carry with','boss')}
   else{G.load=0;const x=G.x,y=G.y+34;fx.bits(G.x,G.y-60,z8ICE,60);fx.blast(G.x,G.y-120,18);for(let k=0;k<4;k++)fx.dust(x+rr(-50,50),y+rr(-10,10),6);if(!['open'].includes(G.st)){this.goto(G,'daze',2);G.open=2}toast('There was one of its own in the ice','boss')}},
  secs(G){const E=partsOf(G),s=(k,i)=>{const e=E.find(e=>e.k===k&&e.part===i);return!e?'x':S.time-(e.hc??-9)<.16?'h':''+(e.crk||0)};return'Arms '+s('poarm',0)+s('poarm',1)+'|Load '+s('poload',0)},
  metal:['#4f5354','#34383a','#222526','#151717'],
  floor(G){const P=this.look(G),k=clamp(1-P.h/400,.2,1);g.globalAlpha=.34;oval(P.x,P.y+4,86*k,24*k,INK,1);for(let i=0;i<2;i++)if(G.on[i])oval(P.v[6+i*3],P.v[7+i*3]+6,27*clamp(1-P.v[8+i*3]/300,.3,1),10,INK,1);for(const r of G.R){const u=clamp(r.t/r.T,0,1);g.globalAlpha=.2+.4*u;oval(r.x,r.y+2,r.r*(.45+.65*u),r.r*.5*(.45+.65*u),INK,1)}g.globalAlpha=1},
  layers(G){const P=this.look(G),v=P.v,X=v[0],Y=v[1],B_=Y-v[2]+v[3]*PO.low-(still?0:sin(clock*1.4)*1.3),E={},L=[],p=S.p;for(const e of partsOf(G))E[e.k+e.part]=e;
   const put=(e,x,y,R,U,D_,draw)=>{const j=!still&&e?.fl>0?floor(clock*40)&1?1:-1:0;lit(x+j,y,()=>{if(j)g.translate(j,0);draw()},0,min(114,ceil(R)),min(149,ceil(U)),null,min(39,ceil(D_)));if(e?.fl>0&&!bare){g.save();g.globalCompositeOperation='lighter';g.globalAlpha*=.4;g.drawImage(lay,round(x+j)-LX,round(y)-LY);g.restore()}};
   for(const r of G.R)L.push([r.y+2,()=>{const u=clamp(r.t/r.T,0,1),x=mix(r.sx,r.x,u),y=mix(r.sy,r.y,u)-(r.sx===r.x?0:sin(u*PI)*70);put(null,x,y-6,r.r+8,r.r+12,r.r+8,()=>poBlock(x,y-8,r.r,r.s,u))}]);
   for(const i of[2,3]){const f=v.slice(6+i*3,9+i*3),m=i>2?1:-1;L.push([Y-20,()=>put(null,f[0],f[1]-f[2]-24,34,56,39,()=>z8porLeg(f[0]-m*40,f[1]-f[2]+2,m))])}
   L.push([Y-15,()=>put(E.poload0,X,B_-140,82,96,39,()=>z8porBack(X,B_,G.load,E.poload0?.crk||0))],[Y-1,()=>put(E.pochest0,X,B_-70,114,114,39,()=>z8porBody(X,B_))],[Y+2,()=>put(E.pohead0,X+v[4]*22,B_-110+v[5],38,48,30,()=>z8porHead(X+v[4]*22,B_+v[5]))]);
   for(const i of[0,1]){const m=i?1:-1,H=[X+m*87,B_-108];if(!G.on[i]){L.push([Y+3,()=>put(null,H[0]+m*6,H[1]+20,36,44,30,()=>poStump(H,m))]);continue}const f=v.slice(6+i*3,9+i*3),W=[f[0],f[1]-f[2]-10],dx=W[0]-H[0],dy=W[1]-H[1],D_=hypot(dx,dy)||1,k=max(1,D_/114),a_=PO.up*k,b_=PO.fore*k,l=min(D_,a_+b_-2),a=(a_*a_+l*l-b_*b_)/(2*l),q=sqrt(max(0,a_*a_-a*a)),K=[H[0]+dx/D_*a+m*abs(dy)/D_*q,H[1]+dy/D_*a-m*dx/D_*q*Math.sign(dy||1)],y0=min(H[1],K[1],W[1])-24,bt=max(H[1],K[1],W[1])+30,x0=(min(H[0],K[0],W[0])+max(H[0],K[0],W[0]))/2,R=(max(H[0],K[0],W[0])-min(H[0],K[0],W[0]))/2+38,cy=max(bt-38,min(bt-14,y0+148));
    L.push([f[2]>60&&f[1]<Y+20?Y+6:max(f[1]+2,Y+6),()=>put(E['poarm'+i],x0,cy,R,cy-y0+4,bt-cy+2,()=>z8porArm(H,K,W,m,E['poarm'+i]?.crk||0))])}
   if(!p.over&&abs(p.x-X)<88&&p.y<Y+4&&p.y-34>B_-200)seeMe(L,1e6);return L}}});

// ---- how it looks: iron and frozen hide, ice over everything that does not move ----
function poBlock(x,y,r,s,u){const P=[],n=7,a0=s+u*2.2;for(let i=0;i<n;i++){const a=a0+i/n*6.283,q=r*(.78+rnd(i,s,4)*.32);P.push([x+cos(a)*q,y+sin(a)*q*.86])}slabOf(P,z8ICE,{s,cut:.5});strokeOf(x-r*.4,y-r*.2,x+r*.1,y+r*.3,'#a9bcc4');strokeOf(x+r*.1,y+r*.3,x+r*.5,y-r*.1,z8ICE[3])}
function poStump(H,m){const e=[H[0]+m*13,H[1]+16],T_=alongOf(H,e),fl=RAMP.flesh;plateOn(T_,m,[[0,-9],[1,-7],[1,7],[0,9]],z8FUR);sinew(T_,m,.2,1,8);cord(...e,e[0]+m*4,e[1]+22,3,fl,4);cord(e[0]-m*5,e[1]+2,e[0]-m*2,e[1]+28,2,z8IRN,3);for(let i=0;i<6;i++)box(fl[i%3],e[0]+m*(i%3)*3-3,e[1]-4+i,4,2)}
const z8gKit=(X,Y)=>{const at_=(x,y)=>[X+x,Y+y],T_=Q=>Q.map(([x,y])=>at_(x,y)),S_=(Q,r,o)=>slabOf(T_(Q),r,o),pr=(Q,r,o={})=>{S_(Q,r,{...o,m:-1});S_(mirP(Q),r,{...o,m:1,s:o.s===undefined?undefined:o.s+7})},ln=(x0,y0,x1,y1,c,w)=>{for(const m of[-1,1])strokeOf(...at_(m*x0,y0),...at_(m*x1,y1),c,w)},cd=(x0,y0,x1,y1,s,r,w)=>{for(const m of[-1,1])cord(...at_(m*x0,y0),...at_(m*x1,y1),s,r,w)};return{at_,S_,pr,ln,cd}};
function z8porLeg(X,Y,m){const P=(x,y)=>[X+m*x,Y+y],{seam,vent,bolt}=z8Cut(P),S_=(Q,r,o={})=>slabOf(Q.map(([x,y])=>P(x,y)),r,{...o,m});S_([[22,-66],[50,-60],[56,-34],[44,-16],[26,-22],[18,-44]],deep(z8FUR),{s:31,cut:.6});S_([[28,-28],[48,-26],[50,-6],[60,2],[54,8],[26,8],[24,-4]],deep(z8IRN),{s:33,cut:.6});{const F=deep(z8FUR),I=deep(z8IRN);S_([[26,-58],[46,-55],[50,-40],[30,-38]],I,{cut:.55});seam(F,[20,-36],[34,-30],[52,-30]);seam(F,[24,-28],[44,-22]);vent(33,-52,11,3,I);S_([[26,-20],[49,-19],[50,-12],[25,-12]],F,{cut:.5});seam(I,[25,-7],[52,-7]);bolt(30,-16,F);bolt(45,-16,F)}for(const k of[30,40,50])S_([[k-3,2],[k+4,2],[k+2,12]],PALE,{flat:1})}
function z8porBack(X,Y,n=3,q=0){const{at_,S_,pr,ln,cd}=z8gKit(X,Y);
 // the load: blocks of ice and stone, tied down over the back
 if(n>0){S_([[-52,-150],[-60,-178],[-40,-204],[-8,-198],[-4,-160]],z8ICE,{s:35,cut:.5,run:.3});S_([[-10,-158],[-14,-204],[14,-222],[42,-206],[46,-170],[30,-152]],z8ICE,{s:37,cut:.52,run:.3});
  const I=z8ICE,D=deep(z8ICE),cr=l=>{for(const[a,b,c,d,k]of l)strokeOf(...at_(a,b),...at_(c,d),k?I[0]:'#a9bcc4')};if(n>1)S_([[36,-152],[44,-190],[64,-182],[72,-160],[60,-142]],D,{s:39,cut:.55});if(n>2)S_([[-26,-196],[-20,-222],[-6,-228],[2,-204],[-8,-190]],D,{s:41,cut:.5});
  S_([[-52,-158],[-50,-176],[-36,-184],[-24,-172],[-30,-156]],D,{bare:1,cut:.5});S_([[26,-160],[30,-186],[40,-196],[42,-172],[34,-158]],D,{bare:1,cut:.5});S_([[-8,-170],[-10,-196],[2,-206],[0,-182]],D,{bare:1,cut:.5});
  cr([[-50,-176,-34,-196],[-38,-160,-14,-186],[2,-206,26,-176],[14,-214,34,-194],[-56,-170,-46,-162,1],[-24,-172,-10,-160,1],[-36,-184,-30,-198,1],[30,-186,18,-206,1],[4,-160,2,-176,1]]);if(n>1)cr([[50,-180,60,-156],[56,-176,68,-162,1]]);
  // something dark in the biggest block, about the size of a machine
  S_([[8,-196],[14,-202],[20,-196],[24,-184],[20,-164],[10,-164],[5,-184]],['#26333a','#1f2a31','#192329','#131b20'],{bare:1,cut:.5});if(q>0){strokeOf(...at_(-44,-196),...at_(-30,-160),LINE);strokeOf(...at_(-30,-160),...at_(-16,-172),LINE)}if(q>1){strokeOf(...at_(4,-216),...at_(14,-186),LINE);strokeOf(...at_(14,-186),...at_(34,-168),LINE)}}
  // ropes both ways over it
  for(const[a,b,c,d,w]of[[-53,-166,53,-168,-7],[-46,-189,45,-190,-6]])cord(...at_(a,b),...at_(c,d),w,z8FUR,3)
 cd(58,-128,40,-206,-6,z8IRN,4);cd(40,-206,4,-216,3,z8IRN,4);for(let i=0;i<4;i++){const[x,y]=at_(-52+i*5,-150-i*15);cube(x,y,2);const[u,v]=at_(52-i*4,-150-i*15);cube(u,v,2)}
 // tags on a wire. It never found out whose
 for(const[a,b]of[[-34,-176],[-27,-175],[-19,-174],[30,-182],[37,-181]]){const[x,y]=at_(a,b);strokeOf(x,y-4,x,y,'#111315',1);box('#111315',x-3,y-1,6,9);box(z8WHT[1],x-2,y,4,7);box(z8WHT[3],x-1,y+3,2,1)}}
function z8porBody(X,Y){const{at_,S_,pr,ln,cd}=z8gKit(X,Y),dk=RAMP.soot;
 S_([[-50,-140],[50,-140],[62,-104],[46,-58],[18,-38],[-18,-38],[-46,-58],[-62,-104]],dk);
 S_([[-24,-104],[24,-104],[22,-68],[8,-46],[-8,-46],[-22,-68]],z8HOLE,{cut:.7});for(let i=0;i<5;i++)cd(3+i*4,-106,2+i*4,-50+i*3,i-2,i%2?SINW:RAMP.flesh,3);{const[x,y]=at_(0,-72);hub(x,y,7,['#ffe39a','#e08a2e','#8a4418','#33200f'],0);box('#fff0c4',x-3,y-5,4,3)}for(let i=0;i<3;i++)pr([[-27,-96+i*14],[-29,-88+i*14],[-12+i*2,-80+i*12],[-4,-83+i*12],[-13,-87+i*13]],PALE,{cut:.6});
 pr([[-20,-120],[-44,-124],[-56,-98],[-46,-58],[-24,-40],[-16,-46],[-26,-70],[-24,-98]],z8IRN,{s:43,cut:.58,run:.2});cd(18,-112,46,-70,6,SINW,3);{for(const m of[-1,1]){const{seam,vent,bolt}=z8Cut((x,y)=>at_(m*x,y));S_([[m*30,-116],[m*44,-118],[m*52,-100],[m*36,-96]],z8FUR,{cut:.5});seam(z8IRN,[28,-90],[52,-90]);S_([[m*32,-84],[m*47,-84],[m*43,-64],[m*32,-60]],z8FUR,{cut:.55});vent(34,-79,9,4,z8FUR);seam(z8IRN,[22,-52],[40,-56]);bolt(47,-94,z8IRN)}}
 // shoulders as wide as a gate, white plate that hangs down in long points like a frozen pelt
 pr([[-14,-132],[-34,-158],[-66,-168],[-98,-152],[-108,-122],[-103,-94],[-96,-108],[-90,-82],[-80,-104],[-70,-76],[-62,-102],[-48,-86],[-40,-108],[-26,-104]],z8FUR,{s:45,cut:.55,run:.34});pr([[-38,-160],[-68,-176],[-102,-158],[-112,-128],[-96,-142],[-70,-154],[-50,-150]],z8ICE,{s:47,cut:.55});for(const m of[-1,1]){const P=(x,y)=>at_(m*x,y),{seam,vent,bolt}=z8Cut(P),T_=(Q,r,o)=>S_(Q.map(([x,y])=>[m*x,y]),r,o);
  // each row covers the head of the one below
  for(const[x,y,w,h]of[[88,-112,13,22],[75,-112,14,28],[61,-112,14,22],[48,-112,13,18]])T_([[x-w/2,y],[x+w/2,y],[x+w/2,y+h*.7],[x,y+h],[x-w/2,y+h*.7]],z8IRN,{cut:.55});
  for(const[x,y,w,h]of[[95,-134,13,20],[82,-137,15,25],[67,-139,15,26],[52,-138,15,24]])T_([[x-w/2,y],[x+w/2,y-1],[x+w/2,y+h*.65],[x,y+h],[x-w/2,y+h*.65]],z8FUR,{cut:.52});
  for(const x of[95,82,67,52])bolt(x,-128,z8FUR);
  seam(z8FUR,[24,-146],[30,-128],[28,-108]);vent(33,-124,8,4,z8FUR);
  T_([[38,-159],[68,-174],[74,-164],[52,-153]],z8ICE,{bare:1,cut:.5});seam(z8ICE,[72,-173],[78,-154]);seam(z8ICE,[90,-163],[92,-145]);strokeOf(...P(98,-155),...P(108,-136),'#a9bcc4');strokeOf(...P(60,-168),...P(66,-158),'#a9bcc4');
  for(const[x,y,h]of[[56,-151,8],[72,-153,11],[79,-150,7],[97,-141,10],[105,-135,7]])T_([[x-2.5,y],[x+2.5,y],[x,y+h]],z8ICE,{flat:1})}
 // the straps it carries with
 cd(26,-150,16,-108,-3,z8WIN,5);for(const m of[-1,1]){cube(...at_(m*22,-128),3);cube(...at_(m*50,-130),3)}}
// one arm: H, K, W = shoulder, elbow, knuckles on the screen, m = side, q = how damaged. The plates were drawn for an arm that hangs straight down, and lie along the bones from there
function z8porArm(H,K,W,m,q){const laid=(a,b,x0,y0,L)=>{const F=alongOf(a,b),k=F.L/L;return(x,y)=>F.at((y-y0)*k,-(x-x0)*m)};
 {const P=laid(H,K,90,-112,40),{seam,vent,bolt}=z8Cut(P),S_=(Q,r,o={})=>slabOf(Q.map(([x,y])=>P(x,y)),r,{...o,m}),cd=(a,b,c,d,s,r,w)=>cord(...P(a,b),...P(c,d),s,r,w);S_([[82,-110],[96,-112],[104,-74],[88,-70]],RAMP.soot);cd(84,-104,90,-66,-5,SINW,5);cd(92,-104,97,-66,4,SINW,4);S_([[88,-104],[108,-112],[114,-84],[106,-66],[94,-72]],z8IRN,{s:51,cut:.6});seam(z8IRN,[90,-96],[110,-101]);seam(z8IRN,[92,-88],[112,-91]);}
 {const P=laid(K,W,96,-74,74),{seam,vent,bolt}=z8Cut(P),S_=(Q,r,o={})=>slabOf(Q.map(([x,y])=>P(x,y)),r,{...o,m}),cd=(a,b,c,d,s,r,w)=>cord(...P(a,b),...P(c,d),s,r,w);S_([[80,-74],[96,-82],[114,-70],[120,-38],[112,-14],[84,-14],[76,-42]],z8FUR,{s:53,cut:.56,run:.3});S_([[104,-78],[126,-88],[122,-58],[126,-34],[114,-46]],z8ICE,{s:55,cut:.55});S_([[84,-62],[98,-64],[101,-46],[82,-44]],z8IRN,{cut:.55});vent(86,-58,11,3,z8IRN);seam(z8FUR,[101,-74],[104,-44]);seam(z8FUR,[104,-58],[117,-56]);S_([[105,-54],[113,-55],[116,-44],[106,-43]],z8IRN,{cut:.5});cd(103,-72,106,-42,3,z8STL,2);seam(z8ICE,[108,-68],[121,-74]);seam(z8ICE,[112,-54],[122,-56]);strokeOf(...P(118,-82),...P(112,-62),'#a9bcc4');for(const y of[-40,-26])S_([[77,y],[118,y-2],[117,y+5],[78,y+6]],z8IRN,{cut:.6});cube(...P(97,-36),3);cube(...P(97,-22),2);{const[a,b]=P(94,-72);hub(a,b,6,RAMP.soot,0);cube(a,b,2,MUST)}
 // it walks on its knuckles
 S_([[78,-16],[116,-16],[122,2],[116,14],[80,14],[72,2]],z8IRN,{s:57,cut:.6});for(let i=0;i<4;i++)S_([[74+i*12,0],[84+i*12,0],[85+i*12,13],[80+i*12,18],[74+i*12,13]],i%2?GUNM:z8IRN,{cut:.5});S_([[82,-13],[112,-13],[115,-4],[80,-4]],z8FUR,{cut:.55});seam(z8IRN,[75,-3],[81,-8]);bolt(87,-9,z8FUR);bolt(106,-9,z8FUR);vent(93,-10,7,2,z8FUR,0,3);for(let i=0;i<4;i++)seam(z8IRN,[75+i*12,7],[84+i*12,7])
  if(q>0)strokeOf(...P(84,-66),...P(104,-46),LINE,2);if(q>1)strokeOf(...P(112,-50),...P(90,-24),LINE,2)}}
function z8porHead(X,Y){const{at_,S_,pr,ln,cd}=z8gKit(X,Y);
 pr([[-6,-146],[-24,-140],[-30,-118],[-24,-96],[-18,-104],[-14,-88],[-8,-100],[-4,-112]],z8FUR,{s:61,cut:.58});
 // low, wide, the brow a slab of ice, two short tusks up
 pr([[0,-142],[-12,-140],[-19,-128],[-17,-110],[-9,-96],[0,-92]],z8IRN,{s:63,cut:.55,run:.15});S_([[-22,-128],[-20,-142],[-8,-152],[8,-152],[20,-142],[22,-128],[8,-131],[0,-124],[-8,-131]],z8ICE,{s:65,cut:.52,run:.05});ln(6,-149,12,-134,'#a9bcc4');for(const m of[-1,1]){const{seam,bolt}=z8Cut((x,y)=>at_(m*x,y));seam(z8ICE,[1,-138],[10,-142],[20,-139]);seam(z8IRN,[8,-112],[17,-114]);seam(z8FUR,[21,-132],[28,-120]);seam(z8FUR,[19,-112],[28,-112]);for(const[x,h]of[[12,6],[17,9],[20,6]])S_([[m*(x-2),-130],[m*(x+2),-129],[m*x,-130+h]],z8ICE,{flat:1})}
 for(const m of[-1,1]){S_([[m*2,-121],[m*6,-126],[m*16,-128],[m*15,-121],[m*6,-117]],z8VOID,{flat:1});strokeOf(...at_(m*6,-121),...at_(m*13,-125),'#ff9a3e',2);strokeOf(...at_(m*7,-121),...at_(m*12,-124),'#ffe9b0',1);S_([[m*6,-102],[m*13,-106],[m*17,-118],[m*21,-106],[m*14,-96],[m*8,-96]],PALE,{cut:.5})}
 for(const y of[-111,-106,-101])ln(1,y+2,6,y,z8IRN[3]);cd(9,-96,15,-74,3,z8IRN,2)}
