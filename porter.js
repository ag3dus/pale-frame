// ===== THE PORTER: the giant of The Stair. It walks on its knuckles and carries everything it was ever handed, frozen into one load. Fists, tusks, and the load itself, a block at a time. Take the arms off and it goes on with its head =====
const PO={low:52,home:[[-97,8],[97,8],[-40,-12],[40,-12]],raise:.78,drop:.11,stuck:1.05,both:1,lie:2.1,sweep:.8,go:.44,butt:.62,up:72,fore:64}; // low = how far it can sink, home = where fists and feet belong, seconds of its moves, length of the arm bones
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
    else if(e.k==='poload'){e.x=G.x;e.y=G.y+12;e.hi=1;e.z=140-L;e.box=[56,-262+L,-160+L]}
    else if(e.k==='pohead'){e.x=G.x+G.hx*22;e.y=G.y+20;e.hi=down?0:1;e.z=down?24:90-L;e.box=[24,-188+L+G.hy,-108+L+G.hy]}else{e.x=G.x;e.y=G.y+15;e.hi=down?0:1;e.z=down?18:66-L;e.box=[30,-122+L,-50+L]}}},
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
   const p=S.p;G.R=G.R.filter(r=>{r.t+=dt;if(r.t<r.T)return true;fx.crater(r.x,r.y,13);fx.dust(r.x,r.y+3,12);fx.bits(r.x,r.y-6,vI,18);fx.shake(5);snd('smash');snd('slam',.6);circleTiles(r.x,r.y,18,99);if(!p.over&&!(p.jump>0)&&!(p.dash>0)&&hypot(p.x-r.x,(p.y-r.y)*1.15)<r.r+5){this.fling(r.x,r.y,160);p.cold=SR.cold;hurtHero(r.d,r.x,r.y+4,0,null,1)}return false})},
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
  bust(G,e){fx.stop(.1);fx.shake(10);snd('smash');if(e.k==='poarm'){const i=e.part,f=G.F[i];G.on[i]=0;fx.blast(f[0],f[1]-30,18);fx.blood(f[0],f[1],random()*6,34,60);fx.bits(f[0],f[1]-20,cB,26);if(!['open'].includes(G.st)){this.goto(G,'daze',1.7);G.open=1.7}if(!poArms(G).length)toast('It has nothing left to carry with','boss')}
   else{G.load=0;const x=G.x,y=G.y+34;fx.bits(G.x,G.y-60,vI,60);fx.blast(G.x,G.y-120,18);for(let k=0;k<4;k++)fx.dust(x+rr(-50,50),y+rr(-10,10),6);if(!['open'].includes(G.st)){this.goto(G,'daze',2);G.open=2}toast('There was one of its own in the ice','boss')}},
  secs(G){const E=partsOf(G),s=(k,i)=>{const e=E.find(e=>e.k===k&&e.part===i);return!e?'x':S.time-(e.hc??-9)<.16?'h':''+(e.crk||0)};return'Arms '+s('poarm',0)+s('poarm',1)+'|Load '+s('poload',0)},
  metal:['#4f5354','#34383a','#222526','#151717'],
  floor(G){const P=this.look(G),k=clamp(1-P.h/400,.2,1);g.globalAlpha=.34;oval(P.x,P.y+4,86*k,24*k,INK,1);for(let i=0;i<2;i++)if(G.on[i])oval(P.v[6+i*3],P.v[7+i*3]+6,27*clamp(1-P.v[8+i*3]/300,.3,1),10,INK,1);for(const r of G.R){const u=clamp(r.t/r.T,0,1);g.globalAlpha=.2+.4*u;oval(r.x,r.y+2,r.r*(.45+.65*u),r.r*.5*(.45+.65*u),INK,1)}g.globalAlpha=1},
  layers(G){const P=this.look(G),v=P.v,X=v[0],Y=v[1],B_=Y-v[2]+v[3]*PO.low-(still?0:sin(clock*1.4)*1.3),E={},L=[],p=S.p;for(const e of partsOf(G))E[e.k+e.part]=e;
   const put=sleekOn('porter'),x_=round(X),b_=round(B_),K=cKit(x_,b_,1),y_=round(Y);
   for(const r of G.R)L.push([r.y+2,()=>{const u=clamp(r.t/r.T,0,1),x=mix(r.sx,r.x,u),y=mix(r.sy,r.y,u)-(r.sx===r.x?0:sin(u*PI)*70);lit(x,y-6,()=>poBlock(x,y-8,r.r,r.s,u),0,r.r+8,r.r+12,null,r.r+8)}]);
   for(const i of[2,3]){const f=v.slice(6+i*3,9+i*3),m=i>2?1:-1,H=[22,-90],A=[max(20,round(m*(f[0]-x_))),round(f[1]-f[2]-8-b_)];L.push([Y-20,()=>put('leg'+i,null,x_+m*36,b_-56,50,62,39+0,()=>poLeg(m>0?K.R:K.L,H,A),A)],[Y-19.9,()=>{if(A[1]+16>-17)put('foot'+i,null,x_+m*36,b_-17+38,50,38,39,()=>poLeg(m>0?K.R:K.L,H,A),A)}])}
   L.push([Y-15,()=>put('load',E.poload0,x_,b_-165,66,104,39,()=>poLoad(x_,b_,G.load,E.poload0?.crk||0),[],0,G.load+'')],[Y-1,()=>put('body',E.pochest0,x_,b_-84,60,72,39,()=>poBody(x_,b_))]);{const x=x_+round(v[4]*22),y=b_+round(v[5]);L.push([Y+10.5,()=>put('head',E.pohead0,x,y-130,40,64,39,()=>poHead(x,y))])}
   for(const i of[0,1]){const m=i?1:-1,k=m>0?K.R:K.L,pad=z=>L.push([z,()=>put('pad'+i,E['poarm'+i],x_+m*68,b_-140,62,64,38,()=>poPad(k))]);if(!G.on[i]){L.push([Y+3,()=>put('stump'+i,null,x_+m*70,b_-120,40,44,39,()=>poStump(x_,b_,m))]);pad(Y+3.1);continue}
    const f=v.slice(6+i*3,9+i*3),S=[58,-150],W=[m*(f[0]-x_)-9,f[1]-f[2]-b_-36],dx=W[0]-S[0],dy=W[1]-S[1],D_=hypot(dx,dy)||1,t=max(1,D_/134),A=PO.up*t,B=PO.fore*t,l=min(D_,A+B-2),a=(A*A+l*l-B*B)/(2*l),q=sqrt(max(0,A*A-a*a)),e1=[S[0]+dx/D_*a+dy/D_*q,S[1]+dy/D_*a-dx/D_*q],e2=[S[0]+dx/D_*a-dy/D_*q,S[1]+dy/D_*a+dx/D_*q],E_=e1[0]>e2[0]?e1:e2,Q=[S,E_.map(round),W.map(round)];
    const y0=b_+min(S[1]-16,Q[1][1]-20,Q[2][1]-14),y1=b_+max(S[1]+16,Q[1][1]+20,Q[2][1]+48),lo=min(40,Q[1][0]-22,Q[2][0]-34),hi=max(76,Q[1][0]+34,Q[2][0]+30),cx=round(x_+m*(lo+hi)/2),R=(hi-lo)/2+2,z=f[2]>60&&f[1]<Y+20?Y+6:max(f[1]+2,Y+6),sig=[...Q[1],...Q[2]],go=(n,a,b)=>put(n+i,E['poarm'+i],cx,b-38,R,b-38-a,39,()=>poArm(k,...Q,E['poarm'+i]?.crk||0),sig);
    L.push([z,()=>{if(y1-y0>184){const h=round((y0+y1)/2);go('au',y0,h);go('al',h+1,y1)}else go('arm',y0,y1)}]);pad(W[1]<S[1]+20?z-.01:z+.01)}
   if(!p.over&&abs(p.x-X)<88&&p.y<Y+4&&p.y-34>B_-200)seeMe(L,1e6);return L}}});

const z8HOLE=['#4a1c1a','#2e1110','#190b0a','#0d0605'];
// ---- how it looks: black iron and ice, its load tied down on its back ----
const vI=['#8498a0','#5a6d75','#3d4c53','#253036'];
function poBlock(x,y,r,s,u){const P=[],n=7,a0=s+u*2.2;for(let i=0;i<n;i++){const a=a0+i/n*6.283,q=r*(.78+rnd(i,s,4)*.32);P.push([x+cos(a)*q,y+sin(a)*q*.86])}plateC(P,vI,{sd:s});strokeOf(x-r*.4,y-r*.2,x+r*.1,y+r*.3,'#a9bcc4');strokeOf(x+r*.1,y+r*.3,x+r*.5,y-r*.1,vI[3])}
function poStump(X,Y,m){const k=cKit(X,Y,1)[m>0?'R':'L'];k.lim([56,-150],[76,-126],12,9,cN);eRag(k,74,-128,18,30,5);eTend(k,[64,-138],[84,-118],10,3);k.ln('#8498a0',2,[70,-132],[74,-104])}
function poLeg(k,H,A){const x=A[0]-H[0],y=A[1]-H[1],l=hypot(x,y)||1,b=clamp(sqrt(max(0,1764-l*l/4)),3,26),N=[(H[0]+A[0])/2+b*abs(y)/l,(H[1]+A[1])/2-b*x/l*.6];cLeg(k,H,N,A,13,cB,cN,{f:.95})}
// the load: blocks of ice strapped into one. n = how many it still has to throw, q = how cracked
function poLoad(X,Y,n,q){const K=cKit(X,Y,1);if(n>0){K.S_([[-40,n>1?-230:-196],[40,n>1?-230:-196],[52,-196],[46,-150],[-46,-150],[-52,-196]],cN);K.two(k=>{if(n>2){k.S_([[2,-250],[14,-262],[26,-250],[24,-226],[2,-224]],vI);k.S_([[22,-244],[34,-252],[44,-234],[38,-222],[24,-224]],vI)}if(n>1)k.S_([[2,-228],[40,-226],[50,-206],[46,-190],[2,-190]],vI);
  k.S_([[2,-188],[30,-188],[34,-154],[2,-152]],vI);k.S_([[30,-190],[52,-196],[58,-172],[50,-152],[36,-154]],vI);
  // something dark inside, about the size of a machine
  k.S_([[0,-183],[7,-181],[9,-170],[6,-157],[0,-156]],['#2c3a41','#243037','#1c262c','#141b1f'],{plain:1,nb:1});
  for(const y of n>1?[-208,-172]:[-172]){k.S_([[0,y-3],[52,y-3],[53,y+3],[0,y+3]],cB,{plain:1});k.S_([[14,y-5],[22,y-5],[22,y+5],[14,y+5]],cM)}k.S_([[44,-150],[50,-150],[47,-134]],vI);k.S_([[34,-150],[39,-150],[37,-138]],vI)});if(q>0)K.ln('#101619',2,[-46,-192],[-34,-178],[-38,-164],[-24,-154]);if(q>1){K.ln('#101619',2,[36,-190],[22,-176],[28,-164],[12,-154]);K.ln('#101619',1,[22,-176],[8,-184])}}
 else K.two(k=>{k.S_([[0,-160],[40,-166],[44,-150],[0,-146]],cN);k.ln(cM[1],3,[12,-164],[20,-140],[30,-134]);k.ln(cB[1],2,[34,-164],[50,-146],[48,-128])})}
function poBody(X,Y){const K=cKit(X,Y,1);K.S_([[-36,-148],[36,-148],[40,-112],[22,-72],[-22,-72],[-40,-112]],z8HOLE);K.two(k=>{eMeat(k,[[8,-148],[16,-114],[7,-78]],[[7,18],[10,20],[6,12]],k.m>0?71:72,{n:7,w:4});for(let i=0;i<4;i++)k.S_([[5,-124+i*13],[32-i*4,-133+i*13],[36-i*4,-126+i*13],[29-i*4,-120+i*13],[5,-117+i*13]],cW,{plain:1})});K.S_([[-8,-104],[0,-112],[8,-104],[8,-92],[0,-84],[-8,-92]],cB);K.S_([[-3.6,-101],[3.6,-101],[3.6,-95],[-3.6,-95]],eAm,{flat:1});cHips(K,-82,14,cB,cN)}
// shoulders like the ends of a yoke, ice on top of them
function poPad(k){k.S_([[22,-150],[44,-176],[76,-188],[104,-170],[106,-140],[84,-122],[54,-122],[32,-130]],cB);k.S_([[38,-150],[52,-166],[76,-174],[94,-162],[92,-142],[76,-132],[54,-132]],cG);k.S_([[52,-150],[60,-160],[76,-163],[84,-154],[78,-142],[62,-141]],cB);k.S_([[40,-176],[60,-198],[84,-196],[78,-184],[56,-178]],vI);k.S_([[78,-194],[104,-190],[116,-162],[108,-146],[100,-172]],vI);k.S_([[18,-150],[34,-164],[46,-158],[42,-134],[26,-128]],cW);k.S_([[24,-149],[34,-156],[39,-152],[36,-138],[28,-136]],cM);for(const[x,l]of[[60,-108],[72,-104],[84,-110]])k.S_([[x-3,-124],[x+3,-124],[x,l]],vI)}
// an arm: S, E, W = shoulder, elbow, wrist in the arm's own mirrored coordinates. It walks on its knuckles
function poArm(k,S,E,W,q){k.lim(S,E,13,11,cN);cArm(k,S,E,W,16,cB,cG);const F=cBone(E,W);cPl(k,F,vI,[[-.2,14],[-.38,30],[.1,31],[.5,26],[.3,17]]);cPl(k,F,cW,[[.36,-13],[.3,0],[.44,13],[.7,12],[.76,-11]]);cPl(k,F,cM,[[.42,-8],[.4,4],[.62,5],[.66,-7]]);
 const p=Q=>Q.map(([x,y])=>[x-88+W[0],y+34+W[1]]),S_=(Q,r,o)=>k.S_(p(Q),r,{sd:sdOf_(Q),...o});S_([[72,-34],[104,-36],[112,-16],[108,-2],[68,0],[66,-16]],cB);S_([[78,-30],[99,-31],[104,-17],[96,-10],[76,-10],[73,-18]],cG);for(let i=0;i<4;i++){const x=66+i*12;S_([[x,-9],[x+10,-10],[x+12,2],[x+8,10],[x+1,10],[x-1,1]],cW);S_([[x+3,-5],[x+8,-5],[x+8,2],[x+3,3]],cM,{plain:1})}S_([[60,-20],[68,-24],[68,-4],[60,4],[56,-6]],cB);
 if(q>0)k.ln('#0b0c0d',2,F(.1,-9),F(.3,2),F(.42,-4),F(.6,8));if(q>1){k.ln('#0b0c0d',2,F(.8,-10),F(.66,0),F(.86,9));k.ln(SINW[0],2,F(.2,-6),F(.36,6))}}
function poHead(X,Y){const K=cKit(X,Y,1);K.two(k=>{for(const x of[6,14])k.ln(SINW[1],4,[x,-160],[x,-138]);k.S_([[14,-168],[26,-158],[28,-134],[18,-112],[14,-136]],cN);k.S_([[2,-182],[16,-178],[25,-162],[22,-150],[2,-152]],cB);k.S_([[6,-188],[18,-186],[24,-172],[16,-176],[4,-178]],vI)});K.S_([[-15,-160],[15,-160],[18,-144],[12,-122],[6,-112],[-6,-112],[-12,-122],[-18,-144]],cG,{plain:1,nb:1});K.S_([[-14,-154],[14,-154],[12,-147],[-12,-147]],cN,{flat:1});K.ln(eA,1,[-9,-151],[9,-151]);K.two(k=>{k.ln(cG[3],1,[3,-140],[9,-144],[15,-144]);k.ln(cG[3],1,[3,-142],[3,-116]);k.S_([[8,-138],[18,-142],[22,-126],[18,-104],[13,-92],[12,-114]],cW);k.S_([[12,-132],[17,-134],[18,-122],[15,-110]],cM)})}
