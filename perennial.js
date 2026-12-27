// ===== THE PERENNIAL: the giant of The Garden. A stag that stood in one place for too long, and grew. Its antlers sweep, it charges and gets them stuck in the wall, and its roots come up wherever you stand. Cut the legs and it kneels =====
const PE={low:34,duck:66,wind:.8,gore:.62,ram:235,snag:2.8,rear:.95,gap:.42,rise:.62,up:.95,seeds:5,home:[[-76,6],[76,6],[-48,-16],[48,-16]]}; // low = how far it can sink, duck = how far the head comes down, seconds and pixels of its moves, home = where its feet belong
const peLegs=G=>G.on.reduce((a,b)=>a+b,0),peHead=(v,G)=>[v[5]*46,(v[4]>0?v[4]*PE.duck:v[4]*22)+v[3]*PE.low*.55]; // where the head is, measured from where it belongs
giant('perennial',{foe:{name:'The Perennial',hp:2000,dmg:15,xp:520,line:'They cut it back every autumn. There was always an autumn.'},radio:'They planted one for every name, Nine. That one is for whoever was left over.',
 sections:{pleg:{name:'Leg',aim:4,r:16,sect:{hp:.12,take:.62,bust:.035,plate:.95}},pant:{name:'Antler',aim:6,r:16,sect:{hp:.12,take:.62,bust:.03}},pchest:{name:'Chest',aim:5,r:18,sect:{hp:9,take:.6,open:1.7,tag:'Chest'}},pskull:{name:'Skull',aim:3,r:14,sect:{hp:9,take:.7}}},
 drop:{slot:'module',name:'Deep Root',uniq:'root',text:'You take 30 percent less harm while you stand still.'},
 art:`
........................
...........22...........
..........2112..........
.........211112.........
........21133112........
........21133112........
.........211112.........
..........2112..........
...........33...........
..........3333..........
.........33..33.........
........33.33.33........
.......33..33..33.......
......33...33...33......
.....33...3333...33.....
....33...33..33...33....
...33...33....33...33...
..33...33..33..33...33..
..3...33..3333..33...3..
......3..33..33..3......
.........3....3.........
........................
........................
........................`,
 rules:{tall:140,rest:'walk',foot:[70,26],says:['Something in its chest comes into leaf','It has started to fruit'],
  make(G){Object.assign(G,{far:1.5,at:0,h:0,low:1,hd:1,hx:0,on:[1,1,1,1],an:[1,1],F:PE.home.map(([x,y])=>[G.x+x,G.y+y,0,0,0,0]),R:[],last:''});for(let i=0;i<4;i++)section(G,'pleg',i);section(G,'pant',0);section(G,'pant',1);section(G,'pchest',0);section(G,'pskull',0);this.place(G)},
  vec:G=>[G.x,G.y,G.h,G.low,G.hd,G.hx,...G.F.flatMap(f=>[f[0],f[1],f[2]])],
  place(G){const L=G.low*PE.low-G.h,[hx,hy]=peHead([0,0,0,G.low,G.hd,G.hx]),down=G.hd>.55&&G.h<14;for(const e of partsOf(G)){if(e.k==='pleg'){const f=G.F[e.part];e.x=f[0];e.y=f[1];e.z=10+f[2];e.hi=f[2]>24?1:0;e.box=[17,-60-f[2],6-f[2]]}
    else if(e.k==='pant'){const m=e.part?1:-1;e.x=G.x+hx+m*62;e.y=G.y+(down?22:10);const b=G.y-G.h-e.y;e.hi=down?0:1;e.z=down?26:150-hy;e.box=[36,b-226+hy,b-(down?128:150)+hy];e.stuck=G.st==='charge'&&G.n===3?1:0}
    else if(e.k==='pchest'){e.x=G.x;e.y=G.y+14;e.hi=G.low<.6?1:0;e.z=e.hi?70:16;e.box=[24,-134+L,-62+L]}else{e.x=G.x+hx;e.y=G.y+16;e.hi=down?0:1;e.z=down?22:110-hy;e.box=[17,-184+hy-G.h,-(down?80:112)+hy-G.h]}}},
  solid:G=>G.low<.6?G.F.flatMap((f,i)=>G.on[i]?[[f[0],f[1],14,9]]:[]):[[G.x,G.y-4,50,20]],
  frame(G){return[clamp((G.x-eye.x)*.4,70-VW/2,VW/2-70),clamp((G.y-112-eye.y)*.8,40-VH/2,VH/2-46)]},
  uses:(G,e)=>e?.k==='pant'?G.st==='gore'||G.st==='charge':e?.k==='pleg'?G.st==='rear'&&e.part<2:true,
  sink(G,t,dt){G.low+=clamp(t-G.low,-dt*1.3,dt*1.9)},
  nod(G,t,x,dt,k=6){G.hd=mix(G.hd,t,min(1,dt*k));G.hx=mix(G.hx,x,min(1,dt*k))},
  // feet stay where they stand until the body has moved on, then one of them steps
  always(G,dt){const lame=4-peLegs(G),busy=G.F.some((f,i)=>G.on[i]&&f[3]>0),run=G.st==='charge'&&G.n===1;G.F.forEach((f,i)=>{const hx=G.x+PE.home[i][0],hy=G.y+PE.home[i][1];if(!G.on[i]){f[0]=hx;f[1]=hy;f[2]=0;f[3]=0;return}if(G.st==='rear'&&i<2&&G.n<2)return;
    if(f[3]>0){f[3]-=dt/(run?.15:.36);const u=1-max(0,f[3]);f[0]=mix(f[4],hx,u);f[1]=mix(f[5],hy,u);f[2]=sin(u*PI)*15;if(f[3]<=0){f[2]=0;f[3]=0;fx.dust(f[0],f[1]+3,5);fx.shake(1.5);snd('stomp')}}else if((!busy||run)&&hypot(f[0]-hx,f[1]-hy)>15&&!G.F.some(q=>q[3]>.4)){f[3]=1;f[4]=f[0];f[5]=f[1]}});
   if(!['open','daze','enter'].includes(G.st)&&!(G.st==='charge'&&G.n>1))this.sink(G,lame>3?1:lame*.17,dt);if(['walk','roots','seeds','roar'].includes(G.st))this.nod(G,G.st==='roar'?-1:G.st==='roots'?.75:sin(clock*.9)*.06,sin(clock*.6)*.12,dt,4);
   const p=S.p;for(const r of G.R){r.t+=dt;if(!r.up&&r.t>=PE.rise){r.up=1;fx.dust(r.x,r.y+3,7);fx.bits(r.x,r.y,ZONES[S.zone].rock,5);fx.shake(2.4);snd('smash');circleTiles(r.x,r.y,8,99);if(!p.over&&!(p.jump>0)&&!(p.dash>0)&&hypot(p.x-r.x,(p.y-r.y)*1.2)<17)hurtHero(r.d,r.x,r.y+4,0,null,1)}else if(!r.up&&random()<dt*14)fx.dust(r.x+rr(-9,9),r.y+rr(-4,4),1)}G.R=G.R.filter(r=>r.t<PE.rise+PE.up)},
  root(G,x,y,pw,t=0){G.R.push({x:clamp(x,(AR.x+1.5)*T,(AR.x+AR.w-1.5)*T),y:clamp(y,(AR.y+1.5)*T,(AR.y+AR.h-1.5)*T),t:-t,d:pw*.46,s:floor(random()*99),up:0})},
  enter(G,dt){if(!G.dn){G.dn=1;snd('creak')}if(G.at>1)this.sink(G,0,dt*.75);if(G.at>1.1)this.nod(G,G.at>2.2?-1:.2,0,dt,3);if(G.at>1.2&&random()<dt*18)fx.dust(G.x+rr(-80,80),G.y+rr(-10,14),2);if(G.at>2.3&&!G.met){reveal(G);snd('growl');fx.shake(8);gust(G.x,G.y+20,80)}if(G.at>3.6){G.dn=0;this.calm(G,.6)}},
  walk(G,dt,pw,{p,sp,dx,dy,d}){const n=peLegs(G),v=(10+n*6)*sp,ex=p.x-G.x,ey=p.y-52-G.y,q=hypot(ex,ey);if(q>26){G.x+=ex/q*v*dt;G.y+=ey/q*v*dt}this.keep(G);if(this.turnUp(G)||G.wait>0||p.over)return;
   const L=[],near=abs(dx)<100&&dy>-8&&dy<104,a=G.an[0]+G.an[1];if(near&&a)L.push('gore','gore');if(near&&(G.on[0]||G.on[1]))L.push('rear');if(n>1&&d>78)L.push('charge','charge','charge');L.push('roots');if(G.ph>0)L.push('seeds');
   const s=pick(new Set(L).size>2?L.filter(x=>x!==G.last):L);G.last=s;this.goto(G,s,s==='gore'?PE.wind:s==='charge'?.95:s==='rear'?PE.rear:s==='roots'?.7:.6,{tx:p.x,ty:p.y,hit:0,rep:0,dir:dx<0?-1:1});snd(s==='roots'||s==='seeds'?'creak':'servo')},
  keep(G){G.x=clamp(G.x,(AR.x+6)*T,(AR.x+AR.w-6)*T);G.y=clamp(G.y,(AR.y+4.5)*T,(AR.y+AR.h-4.5)*T)},
  // head down, and round: from one side to the other. With one antler gone, only half of it is sharp
  gore(G,dt,pw,{p}){const m=G.rep?-G.dir:G.dir;if(G.n===0){this.nod(G,.85,-m*1.1,dt,5);if(!G.hot&&G.tm<.4){G.hot=1;this.warnAt(G,G.x-m*50,G.y-24,24,1)}if(G.tm<=0){G.n=1;G.tm=PE.gore;G.hit=0;snd('blade')}}
   else if(G.n===1){const u=ease(1-G.tm/PE.gore,0,1);G.hd=.85+sin(u*PI)*.25;G.hx=mix(-m*1.1,m*1.1,u);const c=G.x+G.hx*46;if(random()<dt*40)fx.dust(c+rr(-90,90),G.y+rr(20,44),2);circleTiles(c+m*60,G.y+30,10,99);
     const x=p.x-c,side=x<0?0:1;if(!G.hit&&u>.12&&u<.92&&!p.over&&!(p.dash>0)&&!(p.jump>0)&&abs(x)<112&&p.y>G.y+2&&p.y<G.y+58&&(G.an[side]||abs(x)<24)){if(parryOpen()&&facingIt(G.x,G.y))return this.parried(G);G.hit=1;this.fling(G.x,G.y-20,260);hurtHero(pw,c,G.y,0,null,1)}
     if(G.tm<=0){if(G.ph>0&&!G.rep){G.rep=1;G.n=0;G.tm=.34;G.hot=0}else{G.n=2;G.tm=.9;G.open=.9}}}
   else if(G.tm<=0)this.calm(G)},
  // straight at you with its head down. If there is a wall behind you, the antlers stay in it for a while
  charge(G,dt,pw,{p}){if(G.n===0){this.nod(G,.9,0,dt,5);if(G.tm>.3){G.tx=p.x;G.ty=p.y}if(!G.hot&&G.tm<.45){G.hot=1;this.warnAt(G,G.x,G.y-10,20,0)}const a=G.ra=atan2(G.ty-G.y-20,G.tx-G.x);G.x-=cos(a)*13*dt;G.y-=sin(a)*13*dt;if(random()<dt*16){const f=G.F[floor(random()*2)];fx.dust(f[0],f[1]+4,3)}if(G.tm<=0){G.n=1;G.tm=1.25;G.hit=0;snd('growl')}}
   else if(G.n===1){const x0=G.x,y0=G.y;G.x+=cos(G.ra)*PE.ram*dt;G.y+=sin(G.ra)*PE.ram*.85*dt;this.keep(G);circleTiles(G.x,G.y+16,44,99);if(random()<dt*60)fx.dust(G.x+rr(-60,60),G.y+14,2);if(!G.hit&&!p.over&&!(p.dash>0)&&abs(p.x-G.x)<62&&p.y>G.y-18&&p.y<G.y+44){G.hit=1;this.fling(G.x,G.y,320);hurtHero(pw*1.1,G.x,G.y,0,null,1)}
     const wall=hypot(G.x-x0,G.y-y0)<PE.ram*.5*dt;if(wall||G.tm<=0){const stuck=wall&&(G.an[0]||G.an[1]);G.n=stuck?3:2;G.tm=stuck?PE.snag:.9;G.open=G.tm;fx.shake(stuck?13:5);if(stuck){fx.stop(.06);snd('slam');snd('clank');fx.bits(G.x+cos(G.ra)*50,G.y-30,ZONES[S.zone].rock,24);fx.dust(G.x+cos(G.ra)*50,G.y,18);toast('It is stuck','up')}}}
   else{this.sink(G,G.n===3?.75:.3,dt);if(G.n===3){G.hd=.95+sin(clock*23)*.03;G.hx=cos(G.ra)*.5+sin(clock*17)*.05}else this.nod(G,.2,0,dt,3);if(G.tm<=0){if(G.n===3)fx.shake(5);this.calm(G)}}},
  // it stands up on its hind legs and comes down
  rear(G,dt,pw,{p}){const F=[0,1].filter(i=>G.on[i]);if(!F.length)return this.calm(G);
   if(G.n===0){const u=ease(1-G.tm/PE.rear,0,.8);G.h=u*16;this.nod(G,-1,0,dt,5);for(const i of F){const f=G.F[i];f[0]=mix(f[0],G.x+PE.home[i][0]*.72,min(1,dt*7));f[1]=mix(f[1],G.y+24,min(1,dt*7));f[2]=u*46;f[3]=0}if(!G.hot&&G.tm<.4){G.hot=1;this.warnAt(G,G.x,G.y,26,1)}if(G.tm<=0){G.n=1;G.tm=.12}}
   else if(G.n===1){const u=1-clamp(G.tm/.12,0,1);G.h=16*(1-u);for(const i of F)G.F[i][2]=46*(1-u*u);if(G.tm<=0){G.h=0;for(const i of F)G.F[i][2]=0;if(abs(p.x-G.x)<76&&abs(p.y-G.y-26)<30&&parryOpen()&&facingIt(G.x,G.y)){G.n=2;return this.parried(G)}G.n=2;G.tm=1.1;for(const i of F)this.pound(G,G.F[i][0],G.F[i][1],pw,{hit:27,s:7});quake(G.x,G.y+24,150,G.ph>0?130:100,pw*.5);for(let k=0;k<2+G.ph*2;k++)this.root(G,G.x+rr(-110,110),G.y+rr(40,100),pw,.2+k*.12)}}
   else{this.nod(G,.5,0,dt,5);if(G.tm<=0)this.calm(G)}},
  // its feet are roots. They come up under you, one after the other, and you can see the ground move first
  roots(G,dt,pw,{p}){const N=peLegs(G)?4+G.ph*2:4;if(G.n===0){if(!G.hot){G.hot=1;this.warnAt(G,G.x,G.y-20,20,0)}if(G.tm<=0){G.n=1;G.tm=0}}else if(G.tm<=0){if(G.rep<N){G.rep++;G.tm=PE.gap;this.root(G,p.x+p.vx*.25,p.y+p.vy*.25,pw);if(G.ph>1)this.root(G,p.x+rr(-46,46),p.y+rr(-34,34),pw,.1)}else if(G.rep<99){G.rep=99;G.tm=peLegs(G)?.9:2;G.open=G.tm}else this.calm(G)}},
  // what grows on its back is ripe
  seeds(G,dt,pw,{p}){if(G.n===0){this.nod(G,-.6,0,dt);if(G.tm<=0){G.n=1;G.tm=.8;snd('flesh');for(let i=0;i<PE.seeds+G.ph*2;i++){const a=random()*6.3,r=i?rr(26,90):0;mark(clamp(p.x+cos(a)*r,(AR.x+2)*T,(AR.x+AR.w-2)*T),clamp(p.y+sin(a)*r*.8,(AR.y+2)*T,(AR.y+AR.h-2)*T),15,.95+i*.12,pw*.55,{arc:1,sx:G.x+(i&1?44:-44),sy:G.y-140})}}}else if(G.tm<=0)this.calm(G)},
  still(G,dt){G.h=max(0,G.h-dt*60);if(G.st==='open'||G.st==='daze'){this.sink(G,1,dt);this.nod(G,G.st==='open'?-1:-.7,G.st==='open'?.35:0,dt,4)}},
  bust(G,e){fx.stop(.08);fx.shake(8);snd('smash');if(e.k==='pleg'){G.on[e.part]=0;const f=G.F[e.part];fx.blast(f[0],f[1]-20,14);fx.blood(f[0],f[1]-30,random()*6,26,30);fx.bits(f[0],f[1]-20,BRK,20);if(G.st==='walk'||G.st==='charge'||G.st==='rear'){this.goto(G,'daze',1.5);G.open=1.5}if(!peLegs(G))toast('It is on its knees','boss')}
   else{G.an[e.part]=0;fx.blast(e.x,e.y-e.z,14);fx.bits(e.x,e.y,BRK,30);if(G.st==='gore')this.calm(G,1.1);if(G.st==='charge'&&G.n===3&&!G.an[0]&&!G.an[1])G.tm=min(G.tm,.6)}},
  secs(G){const E=partsOf(G),s=(k,i)=>{const e=E.find(e=>e.k===k&&e.part===i);return!e?'x':S.time-(e.hc??-9)<.16?'h':''+(e.crk||0)};return'Legs '+[0,1,2,3].map(i=>s('pleg',i)).join('')+'|Antlers '+s('pant',0)+s('pant',1)},
  metal:PALE,
  layers(G){const P=this.look(G),v=P.v,X=v[0],low=v[3]*PE.low,Y=v[1]-v[2]+low-(still?0:sin(clock*1.3)*1.2),[hx,hy]=peHead(v,G),E={},L=[],p=S.p;for(const e of partsOf(G))E[e.k+e.part]=e;
   const jit=e=>!still&&e?.fl>0?floor(clock*40)&1?1:-1:0,put=(e,x,y,draw,R,U,D_)=>{const j=jit(e);lit(x+j,y,()=>{if(j)g.translate(j,0);draw()},0,min(114,ceil(R)),min(149,ceil(U)),null,min(39,ceil(D_)));if(e?.fl>0&&!bare){g.save();g.globalCompositeOperation='lighter';g.globalAlpha*=.4;g.drawImage(lay,round(x+j)-LX,round(y)-LY);g.restore()}};
   for(const r of G.R)L.push([r.y,()=>peRoot(r)]);
   for(let i=0;i<4;i++){const m=i&1?1:-1,b=i>1?1:0,H=[X+m*(b?34:62),Y-(b?92:104)];if(!G.on[i]){L.push([v[1]+(b?-20:5),()=>put(null,H[0]+m*8,H[1]+20,()=>peStump(H,m),34,40,20)]);continue}
    const f=v.slice(6+i*3,9+i*3),e=E['pleg'+i],Q=[f[0],f[1]-f[2]],K=[(H[0]+Q[0])/2+m*(b?17:19)+m*v[3]*12,(H[1]+Q[1])/2-(b?12:18)-f[2]*.3],xs=[H[0],K[0],Q[0]],x=(min(...xs)+max(...xs))/2,bt=max(Q[1],H[1])+12,t=min(H[1],K[1]-26)-12,y=max(bt-38,min(bt-14,t+148));
    L.push([b?min(f[1],v[1]-18):max(f[1],v[1]+6),()=>put(e,x,y,()=>perLeg(H,K,Q,m,b,i+30,e?.crk||0),max(...xs)-x+30,y-t+4,bt-y+2)])}
   const hide=!p.over&&abs(p.x-X)<74&&p.y<v[1]+2&&p.y-40>Y-150;
   L.push([v[1]-1,()=>{if(hide)g.globalAlpha=.5;put(E.pchest0,X,Y-36,()=>perBody(X,Y),114,149,39);g.globalAlpha=1}]);
   L.push([v[1]+(v[4]>.5?20:7),()=>{if(hide&&v[4]<.5)g.globalAlpha=.55;const q=[E.pant0,E.pant1,E.pskull0].find(e=>e?.fl>0);put(q||null,X+hx,Y+hy-low-100,()=>perHead(X+hx,Y+hy-low,G.an,E),114,149,39);g.globalAlpha=1}]);return L}}});

// ---- how it looks: bark and moss over plate, a deer's skull for a face ----
const BRK=['#8a7460','#64513f','#43352b','#2a211c'],MOS=['#8f9266','#656a47','#454a34','#2c3024'];
// a root that has come up: three thorns of it. Before that only the ground moves
function peRoot(r){const t=r.t-PE.rise,x=r.x,y=r.y;if(r.t<0)return;if(t<0){const u=r.t/PE.rise,q=still?0:sin(clock*38+r.s)*u;for(let i=0;i<6;i++){const a=i*1.05+r.s,l=(6+u*11)*(.7+rnd(i,r.s,3)*.5),X=x+cos(a)*l,Y=y+sin(a)*l*.55;strokeOf(x,y,X,Y,LINE,2);box(BRK[0],X-2+q,Y-2,4,3);box(BRK[1],X-2+q,Y,4,1)}oval(x,y,6+u*6,3+u*3.4,BRK[1],1);oval(x,y,3+u*5,1+u*2.4,LINE,1);if(u>.45)for(const i of[-1,0,1])box(PALE[1],x+i*5-1+q,y-1-(u-.45)*9*(i?.7:1),2,2+(u-.45)*9);return}
 const u=t<.07?t/.07:t>PE.up-.25?max(0,(PE.up-t)/.25):1;oval(x,y+1,12,5,'#2a211c',1);for(const[a,h,w]of[[-9,24,3],[8,28,3.4],[-1,42,4.6]]){const X=x+a+(rnd(a+20,r.s,1)-.5)*5,H=h*u,k=[x+a*.5+(X-x)*.4,y-H*.55],e=[X+a*.5,y-H];gBar([x+a*.5,y+2],k,w,w*.8,BRK,{cut:.5});gBar(k,e,w*.8,.4,H>12?PALE:BRK,{cut:.5})}}
function peStump(H,m){const e=[H[0]+m*16,H[1]+6],T_=alongOf(H,e),fl=RAMP.flesh;plateOn(T_,m,[[0,-7],[1,-5],[1,5],[0,7]],BRK);sinew(T_,m,.2,1,6);cord(...e,e[0]+m*6,e[1]+18,3,fl,3);cord(e[0]-m*3,e[1]+2,e[0],e[1]+22,2,BRK,3);for(let i=0;i<5;i++)box(fl[i%3],e[0]+m*(i%3)*2-1,e[1]-3+i,3,2)}
// a bar between two points, w0 thick at one end and w1 at the other
const gBar=(a,b,w0,w1,r,o)=>{const F=alongOf(a,b);slabOf([F.at(0,-w0),F.at(F.L*.5,-(w0+w1)/2-.6),F.at(F.L,-w1),F.at(F.L,w1),F.at(F.L*.5,(w0+w1)/2+.6),F.at(0,w0)],r,o)};
function perLeg(H,K,F,m,b,s,q){const d=r=>b?deep(r):r,bk=d(BRK),gm=d(MOS),dk=d(RAMP.soot),pl=d(PALE),T_=alongOf(H,K),A=[F[0],F[1]-10],N=alongOf(K,A);
 plateOn(T_,m,[[0,-7],[1,-5],[1,5],[0,7]],dk);sinew(T_,m,.02,.4,7);cord(...T_.at(2,9*m),...T_.at(T_.L,6*m),6,d(SINW),3);plateOn(T_,m,[[.14,-10],[.5,-17],[1.04,-9],[1.02,6],[.6,10],[.24,9]],gm,{s:s+1,cut:.62,run:.35});plateOn(T_,m,[[.3,-15],[.5,-22],[.92,-13],[.7,-9]],bk,{s:s+2});
 plateOn(N,m,[[0,-4],[1,-3],[1,3],[0,4]],dk);sinew(N,m,.05,.36,5);for(const k of[-1,0,1])cord(...N.at(2,k*5),...N.at(N.L*.95,k*4+(k?0:2)),k*3,k?bk:d(SINW),3);plateOn(N,m,[[.2,-7],[.36,-11],[.7,-7],[.62,5],[.34,8]],bk,{s:s+3,cut:.6,run:.3});plateOn(N,m,[[.62,-5],[.74,-8],[1,-7],[1,7],[.76,8]],pl,{s:s+4,cut:.6});
 plateOn(alongOf(K,[K[0]+m*8,K[1]-24]),m,[[-.25,-8],[.3,-7],[1,0],[.3,7],[-.25,8]],bk,{s:s+5,cut:.6});cube(...K,3,d(MUST));
 if(q>0)strokeOf(...N.at(N.L*.25,-7*m),...N.at(N.L*.5,5*m),LINE,2);if(q>1)strokeOf(...T_.at(T_.L*.5,-10*m),...T_.at(T_.L*.75,7*m),LINE,2);
 const[x,y]=F;for(const k of[-1,1])slabOf([[x+k*1,y-13],[x+k*9,y-12],[x+k*13,y+3],[x+k*9,y+8],[x+k*1,y+5]],pl,{m:k,cut:.6,run:.1});for(const k of[-1,1])cord(x+k*8,y+2,x+k*24,y+8,-3,bk,3)}
const leafy=(x,y,n,R,s)=>{for(let i=0;i<n;i++){const a=rnd(i,s,3)*6.3,r=sqrt(rnd(i,s,5))*R,X=round(x+cos(a)*r*1.4),Y=round(y+sin(a)*r*.7),c=Y<y-R*.2?GD_LEAF[0]:Y<y+R*.2?GD_LEAF[1]:GD_LEAF[2];box('#22261a',X-3,Y-2,7,6);box(c,X-2,Y-1,5,3);box(GD_LEAF[0],X-2,Y-1,2,1)}};
function perBody(X,Y){const{at_,S_,pr,ln,cd}=gKit(X,Y),dk=RAMP.soot;
 // the back: dead boughs and moss that stand up behind the shoulders
 for(let i=2;i>=0;i--)pr([[-14-i*17,-126],[-26-i*17,-130+i*4],[-34-i*20,-172+i*13],[-28-i*18,-160+i*12]],i%2?BRK:MOS,{s:50+i,cut:.55});leafy(X-44,Y-136,26,20,4);leafy(X+44,Y-136,26,20,9);
 S_([[-48,-138],[48,-138],[58,-106],[40,-66],[12,-46],[-12,-46],[-40,-66],[-58,-106]],dk);
 // roots and muscle in the hollow chest
 S_([[-26,-116],[26,-116],[24,-80],[9,-54],[-9,-54],[-24,-80]],HOLE,{cut:.7});for(let i=0;i<5;i++)cd(3+i*4,-118,2+i*5,-56+i*3,i*2-3,i%2?SINW:BRK,3);
 {const[x,y]=at_(0,-82);hub(x,y,8,['#ffe39a','#d8902e','#7d4a18','#33200f'],0);box('#fff0c4',x-3,y-6,4,3)}for(let i=0;i<3;i++)pr([[-28,-106+i*15],[-30,-98+i*15],[-13+i*2,-90+i*13],[-5,-93+i*13],[-14,-97+i*14]],PALE,{cut:.6});
 // shoulders: bark over moss over plate
 pr([[-22,-124],[-40,-148],[-70,-150],[-92,-124],[-88,-92],[-66,-74],[-46,-82],[-30,-98]],MOS,{s:54,cut:.56,run:.36});pr([[-36,-146],[-70,-156],[-102,-136],[-98,-116],[-74,-130],[-50,-126]],BRK,{s:56,cut:.6});pr([[-26,-94],[-46,-80],[-62,-72],[-42,-54],[-20,-50],[-28,-72]],GUNM,{s:58,cut:.6});ln(50,-128,64,-84,MOS[3]);ln(74,-126,80,-94,MOS[3]);ln(46,-108,84,-112,MOS[3]);
 cd(20,-60,46,-78,8,SINW,3);cd(12,-52,34,-58,8,BRK,3);for(const m of[-1,1]){cube(...at_(m*34,-122),3);cube(...at_(m*52,-74),2);for(let i=0;i<4;i++){const[x,y]=at_(m*(60+i*9),-146+i*i*2);cord(x,y,x+m*2,y+16+i%2*8,0,MOS,2)}}
 for(const m of[-1,1])for(let i=0;i<3;i++)cord(...at_(m*(8+i*7),-50),...at_(m*(12+i*13),-22+i*5),5,BRK,2)}
function perHead(X,Y,an=[1,1],E={}){const{at_,S_,pr,ln,cd}=gKit(X,Y),dk=RAMP.soot;
 // neck
 cd(8,-122,16,-98,3,SINW,4);cd(2,-122,5,-92,2,BRK,4);pr([[-8,-140],[-20,-130],[-26,-104],[-12,-88],[-10,-112]],MOS,{s:60,cut:.6});
 // antlers: one long beam each, tines that point up, pale at the ends, a few buds
 for(const m of[-1,1]){if(!an[m<0?0:1]){const a=at_(m*9,-152),b=at_(m*24,-168);gBar(a,b,5.6,4.6,BRK);box(PALE[0],b[0]-2,b[1]-3,5,4);box(RAMP.flesh[1],b[0]-1,b[1]-2,3,2);continue}const B=[[9,-152],[26,-172],[56,-178],[86,-194],[106,-226]],Q=B.map(([x,y])=>at_(m*x,y)),tine=(x,y,u,v,w)=>{const a=at_(m*x,y),b=at_(m*u,v),k=[mix(a[0],b[0],.6),mix(a[1],b[1],.6)];gBar(a,k,w,w*.75,BRK,{s:x|0,m,cut:.5});gBar(k,b,w*.75,.4,PALE,{cut:.5})};
  tine(20,-166,14,-206,3.4);tine(42,-175,40,-220,3.4);tine(66,-182,70,-232,3.2);tine(52,-177,76,-158,2.6);tine(82,-191,112,-206,2.6);tine(97,-211,90,-240,2.2);
  for(let i=0;i<4;i++)gBar(Q[i],Q[i+1],5.6-i*1.1,4.5-i*1.1-(i>2?.8:0),i>2?PALE:BRK,{s:70+i,m,cut:.5});for(const[x,y]of[[30,-172],[60,-179],[84,-192],[40,-192]]){const[a,b]=at_(m*x,y);box(LINE,a-3,b-3,6,6);box('#7a2e26',a-2,b-2,4,4);box('#c0604a',a-2,b-2,2,2)}
  for(const[x,y,l]of[[38,-172,20],[62,-178,28],[78,-186,16]]){const[a,b]=at_(m*x,y);cord(a,b,a+m*2,b+l,0,MOS,2)}}
 // ears of bark, then the long skull
 pr([[-12,-146],[-36,-150],[-30,-140],[-14,-134]],BRK,{s:74});
 pr([[0,-160],[-13,-156],[-19,-140],[-15,-118],[-9,-94],[-7,-78],[0,-72]],PALE,{s:76,cut:.56,run:.2});pr([[0,-88],[-8.5,-92],[-9,-80],[-5,-70],[0,-68]],dk,{cut:.6});ln(3,-81,5,-76,'#0d0d0b',2);
 S_([[-14,-152],[-7,-166],[0,-172],[7,-166],[14,-152],[5,-142],[0,-118],[-5,-142]],BRK,{s:78,cut:.52,run:0});cube(...at_(0,-150),2);
 for(const m of[-1,1]){S_([[m*6,-126],[m*8,-136],[m*17,-145],[m*17.5,-136],[m*11,-126]],['#14150f','#14150f','#14150f','#14150f'],{flat:1});strokeOf(...at_(m*8.5,-130),...at_(m*15,-140),'#c8b53a',3);strokeOf(...at_(m*9,-131),...at_(m*14,-139),'#fff3a0',1)}
 ln(5,-112,11,-116,PALE[2]);ln(4,-104,9,-106,PALE[2]);ln(6,-122,5,-96,PALE[2])}
