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
    else if(e.k==='pchest'){e.x=G.x;e.y=G.y+14;e.hi=G.low<.6?1:0;e.z=e.hi?70:16;e.box=[24,-134+L,-62+L]}else{e.x=G.x+hx;e.y=G.y+16;e.hi=down?0:1;e.z=down?22:110-hy;e.box=[17,-166+hy-G.h,-(down?62:106)+hy-G.h]}}},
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
  still(G,dt){G.h=max(0,G.h-dt*60);if(G.st==='open'||G.st==='daze'){this.sink(G,1,dt);this.nod(G,G.st==='open'?-1:-.7,G.st==='open'?.7:0,dt,4)}},
  bust(G,e){fx.stop(.08);fx.shake(8);snd('smash');if(e.k==='pleg'){G.on[e.part]=0;const f=G.F[e.part];fx.blast(f[0],f[1]-20,14);fx.blood(f[0],f[1]-30,random()*6,26,30);fx.bits(f[0],f[1]-20,vB,20);if(G.st==='walk'||G.st==='charge'||G.st==='rear'){this.goto(G,'daze',1.5);G.open=1.5}if(!peLegs(G))toast('It is on its knees','boss')}
   else{G.an[e.part]=0;fx.blast(e.x,e.y-e.z,14);fx.bits(e.x,e.y,vB,30);if(G.st==='gore')this.calm(G,1.1);if(G.st==='charge'&&G.n===3&&!G.an[0]&&!G.an[1])G.tm=min(G.tm,.6)}},
  secs(G){const E=partsOf(G),s=(k,i)=>{const e=E.find(e=>e.k===k&&e.part===i);return!e?'x':S.time-(e.hc??-9)<.16?'h':''+(e.crk||0)};return'Legs '+[0,1,2,3].map(i=>s('pleg',i)).join('')+'|Antlers '+s('pant',0)+s('pant',1)},
  metal:cW,
  layers(G){const P=this.look(G),v=P.v,X=v[0],low=v[3]*PE.low,Y=v[1]-v[2]+low-(still?0:sin(clock*1.3)*1.2),[hx,hy]=peHead(v,G),E={},L=[],p=S.p;for(const e of partsOf(G))E[e.k+e.part]=e;
   const put=sleekOn('perennial'),x_=round(X),b_=round(Y),K=cKit(x_,b_,1),hx_=round(hx),hy_=round(hy-low),knee=(H,A,t1,t2)=>{const dx=A[0]-H[0],dy=A[1]-H[1],D_=hypot(dx,dy)||1,t=max(1,D_/(t1+t2-2)),a_=t1*t,b=t2*t,l=max(D_,abs(a_-b)+1),a=(a_*a_+l*l-b*b)/(2*l),q=sqrt(max(0,a_*a_-a*a)),e1=[H[0]+dx/D_*a+dy/D_*q,H[1]+dy/D_*a-dx/D_*q],e2=[H[0]+dx/D_*a-dy/D_*q,H[1]+dy/D_*a+dx/D_*q];return(e1[0]>e2[0]?e1:e2).map(round)};let top=v[1]+(v[4]>.5?20:7);
   for(const r of G.R)L.push([r.y,()=>peRoot(r)]);
   for(let i=0;i<4;i++){const m=i&1?1:-1,b=i>1,k=m>0?K.R:K.L,e=E['pleg'+i],H=b?[34,-96]:[46,-122];let z;
    if(!G.on[i]){z=v[1]+(b?-20:5);L.push([z,()=>put('stump'+i,null,x_+m*(H[0]+10),b_+H[1]+14,34,34,39,()=>peStump(k,b))])}
    else{const f=v.slice(6+i*3,9+i*3),A=[round(m*(f[0]-x_)),round(f[1]-f[2]-10-b_)],N=knee(H,A,b?36:47,b?52:82),x0=min(H[0],N[0],A[0])-26,x1=max(H[0],N[0],A[0])+26,y0=b_+min(H[1],N[1],A[1])-20,y1=b_+max(A[1]+28,N[1]+18,H[1]+16),q=e?.crk||0;z=b?min(f[1],v[1]-18):max(f[1],v[1]+6);
     L.push([z,()=>put('leg'+i,e,round(x_+m*(x0+x1)/2),y1-38,(x1-x0)/2+2,min(149,y1-38-y0),39,()=>b?(peLegB(k,H,N,A,q),peFoot(k,...A)):peLegF(k,H,N,A,q),[...N,...A])])}
    if(!b){L.push([z+.01,()=>put('pad'+i,e,x_+m*68,b_-146,48,46,39,()=>pePad(k))]);top=max(top,z+.02)}}
   L.push([v[1]-19,()=>put('back',null,x_,b_-146,58,64,39,()=>peBack(x_,b_))],[v[1]-1,()=>put('body',E.pchest0,x_,b_-66,42,82,39,()=>peBody(x_,b_))]);
   {const X_=x_+hx_,Y_=b_+hy_,H_=cKit(X_,Y_,1);L.push([top,()=>{put('neck',null,round(x_+hx_/2),b_-90+max(0,hy_),abs(hx_)/2+22,66+max(0,hy_)-min(0,hy_),39,()=>peNeck(x_,b_,hx_,hy_),[hx_,hy_]);for(const i of[0,1]){const m=i?1:-1,e=E['pant'+i];put('ant'+i,e,X_+m*62,Y_-190,54,54,39,()=>peAnt(m>0?H_.R:H_.L,G.an[i],e?.crk||0),[],0,G.an[i]+'')}put('head',E.pskull0,X_,Y_-97,34,68,39+0,()=>peHead_(X_,Y_))}])}
   if(!p.over&&abs(p.x-X)<74&&p.y<v[1]+2&&p.y-40>Y-150)seeMe(L,top+1);return L}}});

// ---- how it looks: bark and moss worn as plate, antlers like folded booms, a closed bone mask ----
const vG=['#626a48','#444a33','#2e3223','#1a1d14'],vB=['#6b5a45','#4c3f31','#332a21','#1d1813'];
// a root that has come up: three thorns of it. Before that only the ground moves
function peRoot(r){const t=r.t-PE.rise,x=r.x,y=r.y;if(r.t<0)return;if(t<0){const u=r.t/PE.rise,q=still?0:sin(clock*38+r.s)*u;for(let i=0;i<6;i++){const a=i*1.05+r.s,l=(6+u*11)*(.7+rnd(i,r.s,3)*.5),X=x+cos(a)*l,Y=y+sin(a)*l*.55;strokeOf(x,y,X,Y,LINE,2);box(vB[0],X-2+q,Y-2,4,3);box(vB[1],X-2+q,Y,4,1)}oval(x,y,6+u*6,3+u*3.4,vB[1],1);oval(x,y,3+u*5,1+u*2.4,LINE,1);if(u>.45)for(const i of[-1,0,1])box(cW[1],x+i*5-1+q,y-1-(u-.45)*9*(i?.7:1),2,2+(u-.45)*9);return}
 const u=t<.07?t/.07:t>PE.up-.25?max(0,(PE.up-t)/.25):1,K=cKit(round(x),round(y),1).R;oval(x,y+1,12,5,'#1d1813',1);for(const[a,h,w]of[[-9,24,3],[8,28,3.4],[-1,42,4.6]]){const X=a+(rnd(a+20,r.s,1)-.5)*5,H=h*u,k=[a*.5+(X)*.4,-H*.55],e=[X+a*.5,-H];K.lim([a*.5,2],k,w,w*.8,vB,{dry:1});K.lim(k,e,w*.8,.5,H>12?cW:vB,{dry:1})}}
// a foot of roots under an ankle at x
function peFoot(k,x,y){const S_=(Q,r)=>k.S_(Q.map(([a,b])=>[a+x,b+y+10]),r,{sd:sdOf_(Q)});for(const[a,b,c]of[[-11,-20,10],[0,-1,14],[11,20,9]]){S_([[a*.4-5,-10],[a*.4+5,-10],[a+5,0],[a-4,1]],vB);S_([[a-3.6,-1],[a+4,-2],[b+1,c],[b-1,c]],cW)}}
function peLegF(k,H,N,A,q){cLeg(k,H,N,A,13,vB,cB,{f:1.1});const C=cBone(N,A);cPl(k,C,cW,[[.4,-8],[.34,4],[.5,11],[.86,8],[.92,-6],[.6,-9]]);cPl(k,C,cM,[[.48,-4],[.46,4],[.76,4],[.8,-3]]);peFoot(k,...A);if(q>0)k.ln('#0b0c0d',2,C(.42,-7),C(.54,2),C(.62,-3),C(.8,6));if(q>1){k.ln('#0b0c0d',2,C(.1,-7),C(.2,1),C(.34,8));k.ln(SINW[0],2,C(.3,-4),C(.5,6))}}
const peLegB=(k,H,N,A,q)=>{cLeg(k,H,N,A,10,cB,vG);const C=cBone(N,A);if(q>0)k.ln('#0b0c0d',2,C(.2,-6),C(.4,2),C(.5,-3),C(.7,5));if(q>1)k.ln(SINW[0],2,C(.3,-4),C(.6,5))};
const peStump=(k,b)=>b?eStump(k,[34,-96],[45,-79],9,30,13):eStump(k,[46,-122],[60,-98],12,36,18);
function peBack(X,Y){const K=cKit(X,Y,1);K.two(k=>{k.S_([[2,-168],[30,-172],[52,-150],[48,-118],[4,-112]],cB);k.S_([[8,-176],[20,-198],[30,-170],[24,-160]],vB);k.S_([[24,-172],[40,-188],[46,-160],[38,-150]],vB);k.S_([[10,-162],[28,-164],[42,-148],[38,-128],[12,-126]],vG)});K.S_([[-5,-180],[0,-204],[5,-180],[5,-150],[-5,-150]],vB)}
function peBody(X,Y){const K=cKit(X,Y,1);K.S_([[-30,-140],[30,-140],[34,-108],[18,-70],[-18,-70],[-34,-108]],z8HOLE);K.two(k=>{eMeat(k,[[8,-138],[14,-108],[7,-76]],[[6,14],[8,16],[5,10]],k.m>0?81:82,{n:6,w:3});for(let i=0;i<4;i++)k.S_([[5,-126+i*13],[30-i*4,-134+i*13],[34-i*4,-128+i*13],[28-i*4,-122+i*13],[5,-120+i*13]],cW,{plain:1});
   // roots hang out of it, thin and straight
   for(const[a,b,l]of[[6,8,-38],[13,18,-30],[21,29,-44]]){k.lim([a,-76],[(a+b)/2-2,(l-76)/2],2,1.5,vB,{dry:1});k.lim([(a+b)/2-2,(l-76)/2],[b,l],1.4,.5,vB,{dry:1})}});K.S_([[-6,-112],[0,-119],[6,-112],[6,-100],[0,-92],[-6,-100]],cB);K.S_([[-3,-109],[3,-109],[3,-103],[-3,-103]],eAm,{flat:1})}
function pePad(k){k.S_([[30,-146],[56,-172],[86,-176],[104,-152],[98,-124],[72,-112],[46,-118]],cB);k.S_([[44,-144],[60,-160],[82,-164],[94,-148],[88,-130],[68,-122]],vG);k.S_([[56,-142],[66,-152],[80,-152],[84,-142],[74,-132]],cB);k.S_([[80,-172],[106,-186],[112,-156],[100,-134]],vB);k.S_([[24,-146],[40,-156],[52,-150],[46,-126],[30,-122]],vB);k.ln(vG[0],1,[50,-164],[82,-170],[100,-150])}
// the neck: from the chest to wherever the head is, dx and dy away from its place
function peNeck(X,Y,dx,dy){const k=cKit(X,Y,1).R,a=[0,-128],b=[dx,-132+dy];if(abs(dx)+abs(dy)<9)return;k.lim(a,b,13,11,cN);const F=cBone(a,b),n=max(1,round(hypot(b[0]-a[0],b[1]-a[1])/15));for(let i=0;i<n;i++)cPl(k,F,i&1?vB:cB,[[(i+.08)/n,-13],[(i+.92)/n,-12],[(i+.92)/n,12],[(i+.08)/n,13]],{plain:1})}
// antlers like folded booms: straight arms, hard bends
function peAnt(k,on,q){const bm=(a,b,w,v)=>{const F=cBone(a,b);cPl(k,F,cB,[[0,-w],[1,-v],[1,v],[0,w]]);cPl(k,F,vB,[[.1,-w*.4],[.86,-v*.4],[.86,v*.4],[.1,w*.4]],{plain:1})},tn=(a,b)=>cPl(k,cBone(a,b),cW,[[0,-3],[1,-.6],[1,.6],[0,3]],{plain:1});
 if(!on){bm([14,-156],[25,-168],5,4.6);k.S_([[21,-170],[28,-176],[31,-166],[26,-161]],cW,{plain:1});k.ln(SINW[0],2,[25,-169],[27,-167]);return}
 tn([62,-196],[56,-226]);tn([84,-200],[84,-232]);tn([100,-216],[112,-236]);tn([40,-182],[28,-206]);bm([14,-156],[40,-184],5,4.4);bm([40,-184],[84,-198],4.4,3.6);bm([84,-198],[102,-222],3.6,2.4);k.S_([[36,-190],[45,-188],[46,-178],[37,-176]],vG);k.S_([[80,-203],[89,-203],[90,-194],[81,-192]],vG);if(q>0)k.ln('#0b0c0d',2,[54,-193],[60,-188],[66,-195]);if(q>1){k.ln('#0b0c0d',2,[24,-172],[30,-172],[32,-179]);k.ln('#0b0c0d',2,[90,-210],[97,-211])}}
function peHead_(X,Y){const K=cKit(X,Y,1);K.two(k=>{for(const x of[5,12])k.ln(SINW[1],3,[x,-144],[x,-118]);k.S_([[12,-152],[24,-160],[28,-136],[20,-106],[14,-124]],vB);k.S_([[6,-160],[17,-156],[22,-136],[16,-104],[9,-70],[8,-120]],cB);k.S_([[14,-140],[20,-132],[15,-106],[11,-100]],vG)});
  K.S_([[-9,-158],[9,-158],[13,-138],[10,-108],[6,-72],[0,-58],[-6,-72],[-10,-108],[-13,-138]],cW,{plain:1,nb:1});K.two(k=>{k.ln(cW[3],1,[4,-156],[4,-146],[8,-142],[12,-142]);k.ln(cW[3],1,[3,-112],[8,-117],[11,-117]);k.ln(cW[3],1,[7,-116],[7,-96],[4,-82]);k.ln(cW[3],1,[1,-74],[5,-78])});K.S_([[-1.7,-146],[1.7,-146],[1.4,-118],[-1.4,-118]],['#a8a45a','#827e3e','#827e3e','#4a4722'],{flat:1})}
