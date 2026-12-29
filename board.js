// ===== THE BOARD: the giant of The Table. Chairs four to eight, grown into one: the triangle for a head, the shoulder blocks, two barrel arms that come down like gavels, two claw arms that sweep the floor. Break the arms and it has to sit =====
const BDS=.6; // the Board is drawn and built at this size, the size of the chairs it is made of
const BD={low:30*BDS,home:[[-82,2,54],[82,2,54],[-44,8,61],[44,8,61]].map(q=>q.map(v=>v*BDS)),raise:.8,drop:.11,stuck:1.1,both:1.05,lie:2,sweep:.8,go:.42,bs:.94,cs:.9}; // low = how far it can sink, home = where each hand hangs (x, y, height): two barrels, two claws; seconds of its moves; size of the barrel and claw arms
const bdOn=(G,a)=>a.filter(i=>G.on[i]),bdBar=G=>bdOn(G,[0,1]),bdClw=G=>bdOn(G,[2,3]);
// four parts of the council drawings (tools/t9/c10_art.js) that sleek.js does not carry: the triangle of chair four, the shoulder block of six, the barrel of seven, the claws of eight
const cPyr=(K,y)=>{K.S_([[0,y-31],[23,y+3],[-23,y+3]],cG,{plain:1});K.S_([[0,y-31],[23,y+3],[26,y+1],[2,y-30]],cN,{plain:1});for(let i=1;i<6;i++){const yy=y+3-i*5.6,w=23*(1-i*5.6/34);K.ln(cN[3],1,[-w,yy],[w,yy]);K.ln(cG[0],1,[-w+1.2,yy-1],[w-.6,yy-1])}K.ln(cG[0],1,[0,y-31],[-23,y+3]);K.S_([[0,y-31],[3.4,y-26],[-3.4,y-26]],cY,{plain:1})}; // a stepped pyramid: a lit front face cut in courses, a shadowed side face, a gold capstone
const cBlock=(k,x,y,s)=>{const p=Q=>Q.map(([a,b])=>[x+a*s,y+b*s]);k.S_(p([[2,-6],[-1,-52],[8,-60],[14,-34],[14,-8]]),cN);k.S_(p([[0,-4],[4,-56],[15,-46],[26,-40],[20,-10],[10,8]]),cB);k.S_(p([[14,-48],[36,-37],[31,-18],[20,-10]]),cN);k.S_(p([[9,-42],[17,-36],[17,-18],[10,-6],[7,-12]]),cG);k.S_(p([[28,-39],[37,-36],[35,-26],[29,-29]]),cPink);k.S_(p([[6,0],[19,-9],[25,-2],[14,14]]),cN);k.ln(cS,1,...p([[7,-30],[13,-24],[13,-16],[24,-24]]))};
const cBarrel=(k,x,y,s)=>{const p=Q=>Q.map(([a,b])=>[x+a*s,y+b*s]);k.S_(p([[-9,-2],[-11,-20],[-5,-27],[6,-29],[11,-20],[9,-2]]),cW);k.S_(p([[5,-31],[12,-27],[15,-6],[13,16],[8,20]]),cM);k.S_(p([[-9,-6],[9,-6],[11,8],[8,30],[-7,30],[-10,8]]),cW);k.S_(p([[-5,-2],[4,-2],[5,14],[0,20],[-5,14]]),cM);k.ln(cO,1,...p([[-8,24],[8,24]]));k.lim(...p([[0,30],[0,43]]),3.4*s,3.4*s,cN);k.S_(p([[7,34],[16,46],[14,70],[8,78]]),cM);k.S_(p([[-8,40],[7,39],[11,54],[7,84],[-4,84],[-9,60]]),cW);k.S_(p([[-4,46],[4,46],[5,62],[0,70],[-4,60]]),cM);k.S_(p([[-6,78],[8,77],[8,86],[-5,87]]),cM);k.ln(cO,2,...p([[-4,75],[7,74]]));k.lim(...p([[1,87],[1,94]]),3.6*s,3.6*s,cN);cClaw(k,x+1*s,y+93*s,cN,[[-5*s,-5*s,20*s],[0,1*s,24*s],[5*s,7*s,19*s]])};
const cClawArm=(k,x,y,s)=>{const p=Q=>Q.map(([a,b])=>[x+a*s,y+b*s]);k.S_(p([[8,-6],[14,-14],[24,16],[24,44],[17,58],[18,24]]),cN);k.S_(p([[-4,2],[8,-5],[19,24],[16,54],[4,62],[-3,36]]),cB);k.S_(p([[2,8],[8,6],[13,26],[11,46],[5,40]]),cN);k.S_(p([[-4,46],[6,42],[18,48],[15,62],[3,66]]),cG);k.ln(cT,1,...p([[11,0],[18,22],[16,44]]));for(const[a,b,c]of[[0,-12,98],[7,7,108],[13,26,96]]){const m=[a+(b-a)*.75+(b-a)*.22,62+(c-62)*.5];k.S_(p([[a-2.6,60],[a+2.8,58],[m[0]+3,m[1]],[m[0]-2.4,m[1]+3]]),cB);k.S_(p([[m[0]-3,m[1]-3],[m[0]+3.6,m[1]-3],[b+.6,c],[b-.6,c]]),cG);k.ln('#7a2c34',1,...p([[b,c-2],[b*.95+m[0]*.05,c-9]]))}};
giant('board',{foe:{name:'The Board',hp:7400,dmg:17,xp:680,line:'It has never once voted alone.'},radio:'',
 sections:{bdbarrel:{name:'Barrel Arm',aim:5,r:18,sect:{hp:.14,take:.62,bust:.04,plate:.9}},bdclaw:{name:'Claw Arm',aim:5,r:16,sect:{hp:.12,take:.7,bust:.04}},bdhead:{name:'Head',aim:6,r:16,sect:{hp:9,take:.95,open:1.65,tag:'Head'}},bdchest:{name:'Chest',aim:4,r:20,sect:{hp:9,take:.6,open:1.6,tag:'Chest'}}},
 rules:{tall:round(270*BDS),rest:'walk',foot:[round(80*BDS),22],says:['It calls the question','The motion stands'],hand:30,
  make(G){Object.assign(G,{at:0,h:340,low:.3,hx:0,hy:0,stk:[0,0,0,0],on:[1,1,1,1],F:BD.home.map(([x,y,z])=>[G.x+x,G.y+y,340+z,0,0,0]),R:[],last:''});for(const i of[0,1])section(G,'bdbarrel',i);for(const i of[0,1])section(G,'bdclaw',i);section(G,'bdhead',0);section(G,'bdchest',0);this.place(G)},
  vec:G=>[G.x,G.y,G.h,G.low,G.hx,G.hy,...G.F.flatMap(f=>[f[0],f[1],f[2]])],
  place(G){const L=G.low*BD.low-G.h,down=G.low>.6&&G.h<14;for(const e of partsOf(G)){if(e.k==='bdbarrel'||e.k==='bdclaw'){const f=G.F[e.k==='bdclaw'?2+e.part:e.part];e.x=f[0];e.y=f[1]+5;e.z=40*BDS+f[2];e.hi=f[2]>40*BDS?1:0;e.stuck=G.stk[e.k==='bdclaw'?2+e.part:e.part];e.box=[round((e.k==='bdclaw'?22:20)*BDS)+3,-100*BDS-f[2],6*BDS-f[2]]}
    else if(e.k==='bdhead'){e.x=G.x+G.hx*20*BDS;e.y=G.y+16*BDS;e.hi=down?0:1;e.z=(down?30:200)*BDS-L;e.box=[round(22*BDS)+3,-270*BDS+L+G.hy*BDS,-175*BDS+L+G.hy*BDS]}else{e.x=G.x;e.y=G.y+14*BDS;e.hi=down?0:1;e.z=(down?20:150)*BDS-L;e.box=[round(36*BDS)+3,-190*BDS+L,-120*BDS+L]}}},
  solid:G=>G.h>20?[]:[[G.x,G.y-6,round(46*BDS),12]],
  frame(G){return[clamp((G.x-eye.x)*.4,80-VW/2,VW/2-80),clamp((G.y-130*BDS-eye.y)*.78,40-VH/2,VH/2-46)]},
  uses:(G,e)=>e?.k==='bdbarrel'?['hammer','gavel'].includes(G.st)&&(G.st==='gavel'||G.a===e.part):e?.k==='bdclaw'?G.st==='claws'&&G.a===2+e.part:true,
  sink(G,t,dt,k=2){G.low+=clamp(t-G.low,-dt*k,dt*k*1.4)},nod(G,x,y,dt,k=6){G.hx=mix(G.hx,x,min(1,dt*k));G.hy=mix(G.hy,y,min(1,dt*k))},
  keep(G){G.x=clamp(G.x,(AR.x+7)*T,(AR.x+AR.w-7)*T);G.y=clamp(G.y,(AR.y+4)*T,(AR.y+AR.h-5)*T)},
  handTo(G,i,x,y,z,dt,k){const f=G.F[i],u=min(1,dt*k);f[0]=mix(f[0],x,u);f[1]=mix(f[1],y,u);f[2]=mix(f[2],z,u)},
  calm(G,t){G.st='walk';G.wait=t??rr(.8,1.35);G.n=0;G.tm=0;G.hot=0;G.rep=0;G.stk=[0,0,0,0]},
  // hands that are not working hang where they belong; pieces of the vote come down where their shadow is
  always(G,dt){const busy=G.st==='gavel'?[0,1]:['hammer','claws'].includes(G.st)?[G.a]:[];if(G.st!=='enter'){G.F.forEach((f,i)=>{const[hx,hy,hz]=BD.home[i];if(busy.includes(i))return;const L=G.low*BD.low;this.handTo(G,i,G.x+hx,G.y+hy,G.on[i]?hz-L*.8:0,dt,G.on[i]?5:20)});
    if(!bdBar(G).length&&!bdClw(G).length&&!['open','daze','slump'].includes(G.st))this.sink(G,.92,dt);if(G.st==='walk')this.nod(G,clamp((S.p.x-G.x)/90,-1,1)*.12,sin(clock*1.2)*1.5,dt,4)}
   const p=S.p;G.R=G.R.filter(r=>{r.t+=dt;if(r.t<r.T)return true;fx.crater(r.x,r.y,12);fx.dust(r.x,r.y+3,10);fx.bits(r.x,r.y-6,TB_MB,16);fx.shake(4);snd('smash');circleTiles(r.x,r.y,16,99);if(!p.over&&!(p.jump>0)&&!(p.dash>0)&&hypot(p.x-r.x,(p.y-r.y)*1.15)<r.r+5){this.fling(r.x,r.y,150);hurtHero(r.d,r.x,r.y+4,0,null,1)}return false})},
  shard(G,x,y,T_,d,r=15){G.R.push({x:clamp(x,(AR.x+2)*T,(AR.x+AR.w-2)*T),y:clamp(y,(AR.y+2)*T,(AR.y+AR.h-2)*T),t:0,T:T_,d,r,s:floor(random()*99)})},
  // it comes down out of the dark, the arms after it
  enter(G,dt){if(G.at>.6&&G.h>0){G.h=max(0,G.h-dt*1500);G.F.forEach((f,i)=>f[2]=G.h+BD.home[i][2]);if(!G.h){this.pound(G,G.x,G.y,0,{s:14,r:30});gust(G.x,G.y+14,90);G.low=1}}
   if(G.at>1.4){this.sink(G,0,dt,1.1);this.nod(G,0,G.at<2.4?-8:0,dt)}if(G.at>2.1&&!G.met){reveal(G);snd('growl');scream(.4,1,1);fx.shake(9)}if(G.at>3.4)this.calm(G,.6)},
  walk(G,dt,pw,{p,sp,dx,dy,d}){const B=bdBar(G),C=bdClw(G),v=(12+(B.length+C.length)*4)*sp,ex=p.x-G.x,ey=p.y-70*BDS-G.y,q=hypot(ex,ey);if(q>26){G.x+=ex/q*v*dt;G.y+=ey/q*v*dt}this.keep(G);if(B.length||C.length)this.sink(G,.05+sin(clock*1.2)*.03,dt,1);if(this.turnUp(G)||G.wait>0||p.over)return;
   const L=[],near=abs(dx)<130&&dy>-10&&dy<130;if(B.length&&d<240)L.push('hammer','hammer');if(B.length>1&&near)L.push('gavel');if(C.length&&abs(dx)<170&&dy>-20&&dy<120)L.push('claws','claws');if(G.ph>0||!B.length&&!C.length)L.push('vote');if(!B.length&&!C.length)L.push('slump','slump');
   const s=pick(new Set(L).size>1?L.filter(x=>x!==G.last):L.length?L:['vote']);G.last=s;const side=dx<0?0:1,a=s==='hammer'?(B.includes(side)?side:B[0]):s==='claws'?(C.includes(2+side)?2+side:C[0]):0;
   this.goto(G,s,{hammer:BD.raise,gavel:BD.both,claws:BD.sweep,vote:.9,slump:.7}[s],{a,hit:0,rep:s==='hammer'&&G.ph>0&&B.length>1?1:0,tx:p.x,ty:p.y});snd(s==='vote'?'creak':'servo')},
  // one barrel goes up, follows you, and comes down like a gavel
  hammer(G,dt,pw,{p}){const i=G.a,f=G.F[i];if(!G.on[i])return this.calm(G);
   if(G.n===0){this.sink(G,.12,dt);if(G.tm>.2){G.tx=clamp(p.x,G.x-150,G.x+150);G.ty=clamp(p.y,G.y+6,G.y+104)}this.handTo(G,i,mix(G.tx,G.x+(i?82:-82)*BDS,.35),G.ty,G.ty-G.y+150*BDS,dt,9);this.nod(G,clamp((G.tx-G.x)/80,-1,1)*.18,-3,dt);if(!G.hot&&G.tm<.4){G.hot=1;this.warnAt(G,f[0],f[1],f[2]+30,0)}if(G.tm<=0){G.n=1;G.tm=BD.drop;G.z0=f[2];G.x0=f[0]}}
   else if(G.n===1){this.sink(G,.5,dt,6);f[2]=G.z0*max(0,G.tm/BD.drop)**.7;f[0]=mix(G.tx,G.x0,max(0,G.tm/BD.drop));if(G.tm<=0){f[2]=0;this.pound(G,f[0],f[1],pw,{hit:30,s:10,R:G.ph>0?100:0,q:pw*.45});G.n=2;G.tm=G.rep>0?.32:BD.stuck;G.stk[i]=1;if(!G.rep)G.open=.6}}
   else{this.sink(G,.45,dt);if(G.tm<=0){if(G.rep>0&&G.on[1-i]){G.stk=[0,0,0,0];this.goto(G,'hammer',.5,{a:1-i,rep:0,tx:p.x,ty:p.y})}else this.calm(G)}}},
  // both barrels in front of it: the motion is carried, and it leans down after them
  gavel(G,dt,pw){const F=[G.F[0],G.F[1]];if(bdBar(G).length<2)return this.calm(G);
   if(G.n===0){this.sink(G,-.2,dt);this.nod(G,0,-9,dt);F.forEach((f,i)=>this.handTo(G,i,G.x+(i?34:-34)*BDS,G.y+46*BDS,200*BDS,dt,8));if(!G.hot&&G.tm<.45){G.hot=1;this.warnAt(G,G.x,G.y+46*BDS,150*BDS,0)}if(G.tm<=0){G.n=1;G.tm=.13;G.z0=F[0][2]}}
   else if(G.n===1){this.sink(G,.9,dt,9);for(const f of F)f[2]=G.z0*max(0,G.tm/.13)**.7;if(G.tm<=0){for(const f of F)f[2]=0;this.pound(G,G.x,G.y+48*BDS,pw*1.1,{hit:44,s:14,r:30,R:G.ph>0?160:135,q:pw*.55});G.n=2;G.tm=BD.lie;G.open=BD.lie;G.stk[0]=G.stk[1]=1}}
   else{this.sink(G,1,dt);this.nod(G,sin(clock*2)*.2,10,dt);if(G.tm<=0)this.calm(G)}},
  // a claw arm goes round in front of it along the floor. It can be parried
  claws(G,dt,pw,{p}){const i=G.a,m=i===3?1:-1,f=G.F[i];if(!G.on[i])return this.calm(G);
   if(G.n===0){this.sink(G,.3,dt);this.nod(G,m*.8,0,dt);this.handTo(G,i,G.x+m*140*BDS,G.y+12*BDS,6,dt,8);if(!G.hot&&G.tm<.4){G.hot=1;this.warnAt(G,f[0],f[1],24,1)}if(G.tm<=0){G.n=1;G.tm=BD.go;G.hit=0;snd('blade')}}
   else if(G.n===1){this.sink(G,.6,dt,6);const u=ease(1-max(0,G.tm)/BD.go,0,1),c=mix(0,2.35,u);f[0]=G.x+m*cos(c)*140*BDS;f[1]=G.y+(14+sin(c)*64)*BDS;f[2]=4;G.hx=mix(m*.8,-m*.6,u);circleTiles(f[0],f[1],20,99);if(random()<dt*70)fx.dust(f[0],f[1]+4,3);
     if(!G.hit&&!p.over&&!(p.dash>0)&&!(p.jump>0)&&hypot(p.x-f[0],(p.y-f[1])*1.1)<32){if(parryOpen()&&facingIt(f[0],f[1]))return this.parried(G);G.hit=1;this.fling(G.x,G.y,280);hurtHero(pw*.9,f[0],f[1],0,null,1)}if(G.tm<=0){G.n=2;G.tm=.9;G.open=.9;G.stk[i]=1}}
   else{this.sink(G,.7,dt);if(G.tm<=0)this.calm(G)}},
  // the vote: it raises its head, and pieces of the hall come down round you, one for every chair that agrees
  vote(G,dt,pw,{p}){if(G.n===0){this.sink(G,.2,dt);this.nod(G,0,-12,dt);if(!G.hot){G.hot=1;scream(.35,1,1)}if(G.tm<=0){G.n=1;G.tm=1.4;const N=5+G.ph*2;for(let k=0;k<N;k++){const a=random()*6.3,r=k?rr(30,105):0;this.shard(G,p.x+p.vx*.3+cos(a)*r,p.y+p.vy*.3+sin(a)*r*.75,.85+k*.15,pw*.7,15)}}}else if(G.tm<=0)this.calm(G)},
  // nothing left to reach with: it lets itself fall forward
  slump(G,dt,pw,{p}){if(G.n===0){this.sink(G,.6,dt);this.nod(G,0,-10,dt);if(!G.hot&&G.tm<.45){G.hot=1;this.warnAt(G,G.x,G.y+30*BDS,60,0)}if(G.tm<=0){G.n=1;G.tm=.2}}
   else if(G.n===1){this.sink(G,1.15,dt,9);if(G.tm<=0){this.pound(G,G.x,G.y+30*BDS,pw,{hit:52,s:13,r:32,R:150,q:pw*.5});G.n=2;G.tm=1.6;G.open=1.6}}else{this.sink(G,1,dt);if(G.tm<=0)this.calm(G)}},
  still(G,dt){G.h=max(0,G.h-dt*600);G.stk=[0,0,0,0];this.sink(G,G.st==='roar'?-.1:1,dt);this.nod(G,G.st==='open'?.5:0,G.st==='roar'?-12:14,dt,5)},
  bust(G,e){fx.stop(.1);fx.shake(10);snd('smash');const i=e.k==='bdclaw'?2+e.part:e.part,f=G.F[i];G.on[i]=0;fx.blast(f[0],f[1]-30,18);fx.blood(f[0],f[1],random()*6,30,50);fx.bits(f[0],f[1]-20,cB,24);if(G.st!=='open'){this.goto(G,'daze',1.7);G.open=1.7}if(!bdBar(G).length&&!bdClw(G).length)toast('It has no hands left to raise','boss')},
  secs(G){const E=partsOf(G),s=(k,i)=>{const e=E.find(e=>e.k===k&&e.part===i);return!e?'x':S.time-(e.hc??-9)<.16?'h':''+(e.crk||0)};return'Barrels '+s('bdbarrel',0)+s('bdbarrel',1)+'|Claws '+s('bdclaw',0)+s('bdclaw',1)},
  metal:['#5d616b','#363942','#24262c','#15161a'],
  floor(G){const P=this.look(G),k=clamp(1-P.h/400,.2,1);g.globalAlpha=.34;oval(P.x,P.y+4,82*BDS*k,22*BDS*k,INK,1);for(let i=0;i<4;i++)if(G.on[i])oval(P.v[6+i*3],P.v[7+i*3]+6,18*BDS*clamp(1-P.v[8+i*3]/300,.3,1),7,INK,1);for(const r of G.R){const u=clamp(r.t/r.T,0,1);g.globalAlpha=.2+.4*u;oval(r.x,r.y+2,r.r*(.45+.65*u),r.r*.5*(.45+.65*u),INK,1)}g.globalAlpha=1},
  layers(G){const P=this.look(G),v=P.v,X=v[0],Y=v[1],Yf=Y-v[2],L=v[3]*BD.low,E={},Ly=[],p=S.p;for(const e of partsOf(G))E[e.k+e.part]=e;
   const put=sleekOn('board'),x_=round(X),f_=round(Yf),b_=round(Yf+L-(still?0:sin(clock*1.2)*1.2)),Lr=round(L);
   for(const r of G.R)Ly.push([r.y+2,()=>{const u=clamp(r.t/r.T,0,1),y=mix(r.y-320,r.y,u);lit(r.x,y-6,()=>bdShard(r.x,y-8,r.r,r.s,u),0,r.r+8,r.r+12,null,r.r+8)}]);
   const Q=n=>round(n*BDS);Ly.push([Y-20,()=>put('legs',null,x_,f_+4,Q(52)+2,Q(138)+4,12,()=>bdLegs(x_,f_,Lr/BDS),[Lr])],[Y-10,()=>put('coat',null,x_,b_,Q(94)+2,Q(140)+4,8,()=>bdCoat(x_,b_))],[Y-1,()=>put('chest',E.bdchest0,x_,b_-Q(120),Q(82)+2,Q(132)+4,8,()=>bdChest(x_,b_))]);
   {const x=x_+round(v[4]*20*BDS),y=b_+round(v[5]*BDS);Ly.push([Y+10.5,()=>put('head',E.bdhead0,x,y-Q(200),Q(22)+2,Q(72)+4,30,()=>bdHead(x,y))])}
   for(let i=0;i<4;i++){const m=i%2?1:-1,cl=i>1,e=E[(cl?'bdclaw':'bdbarrel')+(i%2)],f=v.slice(6+i*3,9+i*3);if(!G.on[i]){Ly.push([Y+2,()=>put('stub'+i,null,x_+m*Q(cl?40:70),b_-Q(150),Q(24)+2,Q(40)+2,10,()=>bdStub(x_,b_,m,cl))]);continue}
    const fx_=round(f[0]),fy=round(f[1]-f[2]),s=cl?BD.cs:BD.bs,top=cl?[fx_+m*4*s*BDS,fy-Q(108*s+8)]:[fx_,fy-Q(117*s+28)],sh=cl?[x_+m*Q(40),b_-Q(160)]:[x_+m*Q(70),b_-Q(182)],z=f[2]>60&&f[1]<Y+20?Y+6:max(f[1]+2,Y+6);
    Ly.push([z-.01,()=>bdLink(put,'link'+i,x_,b_,m,sh,top)],[z,()=>put((cl?'claw':'bar')+i,e,fx_+m*Q(cl?8:2),fy+4,Q(cl?32:24)+2,Q(cl?118:146)+4,8,()=>{const k=cKit(x_,b_,BDS)[m>0?'R':'L'],xr=m*(fx_-x_)/BDS,yr=(fy-b_)/BDS;if(cl){cClawArm(k,xr-14*s,yr-round(108*s),s);bdTines(k,xr-14*s,yr-round(108*s),s)}else cBarrel(k,xr,yr-round(117*s),s)},[fx_-x_,fy-b_])])}
   if(!p.over&&abs(p.x-X)<88&&p.y<Y+4&&p.y-34>b_-Q(260))seeMe(Ly,1e6);return Ly}}});

// ---- how it looks: the council's paint, chairs four to eight in one body ----
// the vote falls as slabs of the hall itself, black with a gold edge
function bdShard(x,y,r,s,u){const P=[],n=5,a0=s+u*2.6;for(let i=0;i<n;i++){const a=a0+i/n*6.283,q=r*(.72+rnd(i,s,4)*.34);P.push([x+cos(a)*q,y+sin(a)*q*.8])}plateC(P,RAMP.onyx,{sd:s});strokeOf(P[0][0],P[0][1],P[1][0],P[1][1],TB_AU[0]);strokeOf(P[1][0],P[1][1],P[2][0],P[2][1],TB_AU[1])}
// legs: the hip comes down by L when it sinks, the feet stay where they stand
function bdLegs(X,Y,L){const K=cKit(X,Y,BDS);K.two(k=>{cLeg(k,[15,-112+L],[30+L*.4,-60+L*.5],[27,-4],13,cB,cN,{f:1.1});k.S_([[31,-108+L],[36,-100+L],[35,-80+L],[30,-74+L]],cPink)})}
// the long coat behind the legs, the column in front of them, the hips
function bdCoat(X,Y){const K=cKit(X,Y,BDS),{S_,ln,two}=K;two(k=>{k.S_([[18,-128],[34,-116],[60,-66],[90,-14],[78,2],[48,-46]],cN);k.S_([[14,-130],[28,-122],[48,-78],[66,-26],[56,-8],[32,-54]],cB);k.S_([[56,-56],[72,-36],[82,-12],[74,-10],[60,-34]],cG);k.ln(cS,1,[26,-116],[45,-74],[61,-26])});
 S_([[-10,-124],[10,-124],[14,-60],[10,-38],[0,-14],[-10,-38],[-14,-60]],cB);S_([[-5,-114],[5,-114],[8,-66],[0,-46],[-8,-66]],cN);ln(cD,1,[-8,-118],[-11,-60],[-8,-40],[0,-22],[8,-40],[11,-60],[8,-118]);cHips(K,-126,12,cB,cE)}
// the chest, the shoulder blocks that stand higher than the body, five marks on the collar
function bdChest(X,Y){const K=cKit(X,Y,BDS),{S_,ln,two}=K;two(k=>{k.S_([[16,-184],[28,-214],[46,-240],[48,-208],[36,-184]],cN);k.S_([[12,-180],[22,-206],[36,-228],[38,-198],[28,-178]],cB);k.ln(cS,1,[18,-184],[29,-210],[42,-232]);k.ln(cD,1,[14,-182],[24,-206],[34,-222])});two(k=>{k.lim([20,-178],[66,-186],4.4,4.4,cN);k.lim([16,-162],[40,-150],4,4,cN);k.S_([[34,-188],[50,-192],[52,-180],[36,-175]],cG)});cTrunk(K,-186,-126,29,8,cW,cM,{c:cG[2]});S_([[-20,-180],[20,-180],[16,-169],[6,-164],[-6,-164],[-16,-169]],cN);for(let i=-2;i<=2;i++){const[a,b]=K.P(i*7,-173);box(cO,round(a)-1,round(b)-1,2,2)}ln(cD,1,[0,-166],[0,-130]);ln(cY[0],1,[1,-164],[1,-132]);two(k=>{k.ln(cT,1,[10,-160],[16,-140],[12,-128])});two(k=>cBlock(k,29,-176,1.2))}
// a small blank face under one solid triangle
function bdHead(X,Y){const K=cKit(X,Y,BDS),{S_,ln,two}=K;two(k=>{k.S_([[9,-200],[22,-208],[38,-228],[28,-202],[13,-188]],cN);k.S_([[11,-198],[22,-205],[33,-220],[25,-201],[14,-191]],cB);k.ln(cT,1,[13,-197],[23,-204],[32,-217])});S_([[-9,-196],[9,-196],[13,-184],[7,-174],[0,-170],[-7,-174],[-13,-184]],cW,{plain:1});S_([[-15,-210],[15,-210],[16,-194],[-16,-194]],cN);ln(cPink[0],1,[-14,-209],[14,-209]);S_([[-11,-203],[11,-203],[11,-199],[-11,-199]],['#2a1a10','#1a100a','#120a06','#0a0604'],{flat:1});{const[a,b]=K.P(-2,-202.5);box('#f09a4a',round(a),round(b),round(4*BDS)||2,max(1,round(2*BDS)))}cPyr(K,-210);ln(cD,1,[0,-262],[0,-212]);ln(cY[0],1,[1,-258],[1,-214])}
// the pale tips of the claws, as the chairs carried them
function bdTines(k,x,y,s){const p=Q=>Q.map(([a,b])=>[x+a*s,y+b*s]);for(const[a,b,c]of[[0,-12,98],[7,7,108],[13,26,96]]){const m=[a+(b-a)*.97,62+(c-62)*.5];k.ln('#d8d2c0',1,...p([[m[0],m[1]+4],[b,c]]));k.ln('#8f8a7c',1,...p([[m[0]+1,m[1]+6],[b+.6,c-2]]))}}
// what is left at the shoulder when an arm is gone
function bdStub(X,Y,m,cl){const K=cKit(X,Y,BDS)[m>0?'R':'L'];if(cl)K.lim([36,-160],[46,-140],5,3,cN);else K.lim([64,-184],[76,-160],6,3.6,cN)}
// shoulder to arm: an upper arm and a forearm that bend at the elbow while the hand is near. When it reaches further than the two can, the forearm runs out on a telescoping piston: a sleeve, a narrower sleeve, a bright rod
function bdLink(put,id,X,Y,m,a,b){const dx=b[0]-a[0],dy=b[1]-a[1];if(hypot(dx,dy)<3)return;const cl=id.endsWith('2')||id.endsWith('3'),cx=round((a[0]+b[0])/2),cy=round(max(a[1],b[1])+8);
  put(id,null,cx,cy,round(abs(dx)/2)+16,round(abs(dy))+26,8,()=>{const k=cKit(X,Y,BDS)[m>0?'R':'L'],r=z=>[m*(z[0]-X)/BDS,(z[1]-Y)/BDS],S=r(a),Wt=r(b),U=cl?12:16,F=cl?12:15,w=cl?4.4:5.4,vx=Wt[0]-S[0],vy=Wt[1]-S[1],d=hypot(vx,vy)||1,ux=vx/d,uy=vy/d;
   let E,Wf;if(d<=U+F-1){const c=clamp((U*U+d*d-F*F)/(2*U*d),-1,1),q=Math.acos(c),side=1;E=[S[0]+U*(ux*cos(q)-uy*sin(q)*side),S[1]+U*(uy*cos(q)+ux*sin(q)*side)];if(E[0]<S[0])E=[S[0]+U*(ux*cos(q)+uy*sin(q)),S[1]+U*(uy*cos(q)-ux*sin(q))];Wf=Wt}
   else{E=[S[0]+ux*U+uy*3,S[1]+uy*U-ux*3];const ex=Wt[0]-E[0],ey=Wt[1]-E[1],el=hypot(ex,ey)||1;Wf=[E[0]+ex/el*F,E[1]+ey/el*F]}
   cArm(k,S,E,Wf,w,cB,cN);
   const run=hypot(Wt[0]-Wf[0],Wt[1]-Wf[1]);if(run>2){const px=(Wt[0]-Wf[0])/run,py=(Wt[1]-Wf[1])/run,P=t=>[Wf[0]+px*run*t,Wf[1]+py*run*t];k.lim(Wf,P(.45),w*.5,w*.46,cN,{dry:1});k.lim(P(.42),P(.8),w*.36,w*.34,cG,{dry:1});k.lim(P(.78),Wt,w*.24,w*.22,cW,{dry:1});
    for(const t of[.02,.43,.79]){const c0=P(t);k.S_([[c0[0]-py*w*.62,c0[1]+px*w*.62],[c0[0]+py*w*.62,c0[1]-px*w*.62],[c0[0]+py*w*.62+px*2,c0[1]-px*w*.62+py*2],[c0[0]-py*w*.62+px*2,c0[1]+px*w*.62+py*2]],cB)}}
   k.lim(S,S,w*.62,w*.62,cN,{dry:1})},[a[0]-X,a[1]-Y,b[0]-X,b[1]-Y])}
