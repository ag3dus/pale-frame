// ===== THE TERN: the giant of the Drydock. The half of the ship you did not walk through. It stands on its props, its anchors are its fists, and its bow opens =====
const TN={low:34,cast:.9,stuck:1.7,sweep:1.15,wind:.75,pull:46,gape:1.5,bite:42,cargo:5,ram:215,snag:1.9,home:[[-70,8],[70,8],[-50,-16],[50,-16]]}; // low = how far it can sink, seconds and pixels of its moves, home = where its four feet belong
const tnLegs=G=>G.on.reduce((a,b)=>a+b,0),tnHawse=(G,i)=>[G.x+(i?92:-92),G.y-88+G.low*TN.low],tnRest=(G,i)=>{const h=tnHawse(G,i);return[h[0]+(i?10:-10),h[1]+36]};
giant('tern',{foe:{name:'The Tern',hp:2300,dmg:13,xp:430,line:'It has waited for its other half. It will take yours.'},radio:'That ship was cut in two, Nine. I never asked where they put the front.',
 sections:{tleg:{name:'Leg',aim:4,sect:{hp:.12,take:.62,bust:.035,plate:.85}},tanchor:{name:'Anchor',aim:6,r:12,sect:{hp:.13,take:.7,bust:.04}},tmaw:{name:'Beak',aim:5,r:18,sect:{hp:9,take:.8,open:1.9,tag:'Mouth'}},tcab:{name:'Brow',aim:3,r:14,sect:{hp:9,take:.7}}},
 drop:{slot:'module',name:'Passenger List',uniq:'refund',text:'Every kill returns 12 energy.'},
 art:`
........................
......222222222222......
.....21111111111112.....
.....21111111111112.....
.....21133331133112.....
.....21111111111112.....
.....21133111333112.....
.....21111111111112.....
.....21133333311112.....
.....21111111111112.....
.....21133113331112.....
.....21111111111112.....
.....21133331111112.....
.....21111111111112.....
.....21111111441112.....
.....21111114444112.....
.....21111111441112.....
.....21111111111112.....
......222222222222......
........................`,
 rules:{tall:150,rest:'walk',foot:[66,24],says:['Something in its hold comes loose','It is taking on water that is not there'],
  make(G){const f=TN.home.map(([x,y])=>[G.x+x,G.y+y,0,0,0,0]);Object.assign(G,{far:1.22,h:270,at:0,low:0,gape:0,tilt:0,on:[1,1,1,1],an:[1,1],F:f,A:[[0,0,0],[0,0,0]],last:''});for(let i=0;i<4;i++)section(G,'tleg',i);for(const i of[0,1]){section(G,'tanchor',i);G.A[i]=[...tnRest(G,i),0]}section(G,'tmaw',0);section(G,'tcab',0);this.place(G)},
  vec:G=>[G.x,G.y,G.h,G.low,G.gape,G.tilt,...G.F.flatMap(f=>[f[0],f[1],f[2]]),...G.A.flat()],
  place(G){const L=G.low*TN.low-G.h;for(const e of partsOf(G)){if(e.k==='tleg'){const f=G.F[e.part];e.x=f[0];e.y=f[1];e.z=10+G.h;e.hi=G.h>20?1:0;e.box=[14,-54-G.h,5-G.h]}
    else if(e.k==='tanchor'){const a=G.A[e.part],down=G.held===e.part&&a[2]<8;e.stuck=down?1:0;if(down){e.x=a[0];e.y=a[1];e.z=8;e.hi=0;e.box=[15,-34,8]}else{e.x=a[0];e.y=G.y+16;const b=a[1]-a[2]-e.y;e.z=max(20,-b);e.hi=1;e.box=[13,b-20-G.h,b+18-G.h]}}
    else if(e.k==='tmaw'){e.x=G.x;e.y=G.y+12;e.hi=G.low<.6||G.h>20?1:0;e.z=e.hi?70-L:16;e.box=[25,-136+L,-28+L]}else{e.x=G.x;e.y=G.y+6;e.hi=1;e.z=150-L;e.box=[36,-180+L,-138+L]}}},
  solid:G=>G.h>20?[]:tnLegs(G)&&G.low<.6?G.F.flatMap((f,i)=>G.on[i]?[[f[0],f[1],13,9]]:[]):[[G.x,G.y-4,38,18]],
  frame(G){return[clamp((G.x-eye.x)*.4,70-VW/2,VW/2-70),clamp((G.y-90-eye.y)*.66,46-VH/2,VH/2-64)]},
  uses(G,e){return e?.k!=='tanchor'||G.held===e.part},
  // feet stay where they stand until the ship has moved on, then one of them steps
  always(G,dt){const lame=4-tnLegs(G),busy=G.F.some((f,i)=>G.on[i]&&f[3]>0);G.F.forEach((f,i)=>{const hx=G.x+TN.home[i][0],hy=G.y+TN.home[i][1];if(!G.on[i]||G.h>1){f[0]=hx;f[1]=hy;f[2]=0;f[3]=0;return}
    if(f[3]>0){f[3]-=dt/(G.st==='ram'?.16:.34);const u=1-max(0,f[3]);f[0]=mix(f[4],hx,u);f[1]=mix(f[5],hy,u);f[2]=sin(u*PI)*13;if(f[3]<=0){f[2]=0;f[3]=0;fx.dust(f[0],f[1]+3,6);fx.shake(1.6);snd('stomp')}}else if((!busy||G.st==='ram')&&hypot(f[0]-hx,f[1]-hy)>15&&!G.F.some(q=>q[3]>.4)){f[3]=1;f[4]=f[0];f[5]=f[1]}});
   if(!['bite','ram','open','daze'].includes(G.st))this.sink(G,lame>3?1:lame*.17,dt);if(G.st!=='bite'&&G.st!=='open'&&G.st!=='daze')G.gape=max(G.st==='roar'?.7:0,G.gape-dt*3);if(G.st!=='cargo')G.tilt*=1-min(1,dt*5);
   for(const i of[0,1])if(G.an[i]&&G.held!==i){const r=tnRest(G,i),a=G.A[i],k=min(1,dt*5);a[0]=mix(a[0],r[0]+sin(clock*1.7+i*2)*2,k);a[1]=mix(a[1],r[1],k);a[2]=mix(a[2],0,k)}},
  sink(G,t,dt){G.low+=clamp(t-G.low,-dt*1.5,dt*1.9)},
  enter(G,dt){if(!G.dn){G.h=max(0,270*(1-(G.at/1.25)**2));if(G.at>1.25){G.dn=1;G.low=.8;this.pound(G,G.x,G.y+10,0,{s:13,r:30});for(const f of G.F)fx.dust(f[0],f[1],12)}}else this.sink(G,G.at>2?0:.8,dt);if(G.at>2.1&&!G.met){reveal(G);G.gape=.8}if(G.at>3.5){G.dn=0;this.calm(G,.6)}},
  walk(G,dt,pw,{p,sp,dx,dy,d}){const n=tnLegs(G),v=(10+n*6)*sp,ty=p.y-46,ex=p.x-G.x,ey=ty-G.y,q=hypot(ex,ey);if(q>26){G.x+=ex/q*v*dt;G.y+=ey/q*v*dt}this.keep(G);if(this.turnUp(G)||G.wait>0||p.over)return;
   const L=[],near=abs(dx)<90&&dy>-10&&dy<110,arms=[0,1].filter(i=>G.an[i]);if(arms.length){L.push('cast','cast');if(near&&dy>10)L.push('sweep')}if(near)L.push('bite','bite');if(G.ph>0)L.push('cargo');if(n>1&&d>95)L.push('ram');if(!L.length)L.push(d>120?'cargo':'bite');
   let s=pick(L.filter(x=>x!==G.last).concat(L.length<2?L:[]).concat(new Set(L).size<2?L:[]));G.last=s;const arm=arms.length>1?(dx<0?0:1):arms[0];this.goto(G,s,s==='cast'?TN.cast:s==='sweep'?TN.wind:s==='bite'?.8:s==='ram'?.85:.6,{arm,tx:p.x,ty:p.y});if(s==='cast'||s==='sweep')G.held=arm;if(s==='bite'||s==='ram')snd('servo');if(s==='cargo')snd('creak')},
  keep(G){G.x=clamp(G.x,(AR.x+5.5)*T,(AR.x+AR.w-5.5)*T);G.y=clamp(G.y,(AR.y+5)*T,(AR.y+AR.h-4.5)*T)},
  // an anchor goes up on its chain and comes down where you stand
  cast(G,dt,pw,{p,sp}){const a=G.A[G.arm];if(!G.an[G.arm]){G.held=undefined;return this.calm(G)}const h=tnHawse(G,G.arm);
   if(G.n===0){const u=1-clamp(G.tm/TN.cast,0,1);if(u<.62){G.tx=mix(G.tx,p.x,min(1,dt*6));G.ty=mix(G.ty,p.y,min(1,dt*6))}a[0]=mix(a[0],mix(h[0],G.tx,u),min(1,dt*9));a[1]=mix(a[1],mix(G.y+20,G.ty,u),min(1,dt*9));a[2]=mix(a[2],150,min(1,dt*7));if(!G.hot&&G.tm<.36){G.hot=1;this.warnAt(G,G.tx,G.ty-20,20,1)}if(G.tm<=0){G.n=1;G.tm=.13;G.az=a[2];G.ax=a[0];G.ay=a[1]}}
   else if(G.n===1){const u=1-clamp(G.tm/.13,0,1);a[0]=mix(G.ax,G.tx,u);a[1]=mix(G.ay,G.ty,u);a[2]=G.az*(1-u*u);if(G.tm<=0){a[2]=0;const near=hypot(p.x-G.tx,(p.y-G.ty)*1.15)<34;if(near&&parryOpen()&&facingIt(G.tx,G.ty)){G.held=undefined;return this.parried(G)}G.n=2;G.tm=TN.stuck;this.pound(G,G.tx,G.ty,pw,{hit:30,R:G.ph>0?92:0,q:pw*.45})}}
   else if(G.n===2){if(G.tm<=0){G.n=3;G.tm=.4;snd('chain')}}else if(G.tm<=0){G.held=undefined;this.calm(G)}},
  // an anchor dragged across the floor in front of it
  sweep(G,dt,pw,{p}){const a=G.A[G.arm],m=G.arm?1:-1,at=u=>{const f=mix(-.25,PI+.25,m>0?u:1-u);return[G.x+cos(f)*98,G.y+14+sin(f)*68]};if(!G.an[G.arm]){G.held=undefined;return this.calm(G)}
   if(G.n===0){const q=at(0),k=min(1,dt*7);a[0]=mix(a[0],q[0],k);a[1]=mix(a[1],q[1],k);a[2]=mix(a[2],G.tm<.2?0:26,k);if(!G.hot&&G.tm<.3){G.hot=1;this.warnAt(G,q[0],q[1],10,0);snd('chain')}if(G.tm<=0){G.n=1;G.tm=TN.sweep;G.hit=0}}
   else{const u=ease(1-G.tm/TN.sweep,0,1),q=at(u);a[0]=q[0];a[1]=q[1];a[2]=0;if(random()<dt*50)fx.dust(q[0],q[1]+5,2);circleTiles(q[0],q[1],10,99);if(!G.hit&&!p.over&&!(p.jump>0)&&!(p.dash>0)&&hypot(p.x-q[0],p.y-q[1])<21){G.hit=1;this.fling(G.x,G.y,210);hurtHero(pw*.9,q[0],q[1],0,null,1)}if(G.tm<=0){G.n=0;G.held=undefined;this.calm(G)}}},
  // it kneels, opens its bow and breathes in. Then it shuts
  bite(G,dt,pw,{p,sp}){const mx=G.x,my=G.y+20;if(G.n===0){this.sink(G,1,dt);G.gape=min(1,G.gape+dt*1.6);if(G.tm<=0){G.n=1;G.tm=TN.gape;G.open=TN.gape+TN.snag;snd('reel')}}
   else if(G.n===1){G.gape=1;const x=mx-p.x,y=my-p.y,d=hypot(x,y)||1;if(d<150&&!p.over&&!(p.dash>0)){move(p,x/d*TN.pull*dt*min(1.2,.5+G.ph*.25+.25),y/d*TN.pull*dt*min(1.2,.5+G.ph*.25+.25),4.5)}if(random()<dt*40){const f=rr(.2,PI-.2),r=rr(40,120);fx.dust(mx+cos(f)*r,my+sin(f)*r*.7,1)}if(!G.hot&&G.tm<.42){G.hot=1;this.warnAt(G,mx,my-26,20,0)}if(G.tm<=0){G.n=2;G.tm=.1}}
   else if(G.n===2){G.gape=max(.18,G.gape-dt*11);if(G.tm<=0){G.n=3;G.tm=TN.snag;fx.shake(9);snd('clank');snd('slam');fx.sparks(mx,my-8,PI/2,14);if(!p.over&&!(p.dash>0)&&abs(p.x-mx)<30&&p.y>my-16&&p.y-my<TN.bite-10){this.fling(mx,my-20,300);hurtHero(pw*1.35,mx,my,0,null,1)}}}
   else{G.gape=mix(G.gape,.55,min(1,dt*3));if(G.tm<=0){G.open=0;this.calm(G)}}},
  // it leans over and what is on its deck comes down
  cargo(G,dt,pw,{p}){if(G.n===0){G.tilt=mix(G.tilt,G.tx<G.x?-1:1,min(1,dt*5));if(G.tm<=0){G.n=1;G.tm=.9;const L=G.low*TN.low;for(let i=0;i<TN.cargo+G.ph;i++){const a=random()*6.3,r=i?rr(24,78):0;mark(clamp(p.x+cos(a)*r,(AR.x+2)*T,(AR.x+AR.w-2)*T),clamp(p.y+sin(a)*r*.8,(AR.y+2)*T,(AR.y+AR.h-2)*T),15,.95+i*.13,pw*.6,{arc:1,sx:G.x+rr(-40,40),sy:G.y-150+L})}}}else if(G.tm<=0)this.calm(G)},
  // straight at you, bow first. It needs a moment to pull itself out again
  ram(G,dt,pw,{p}){if(G.n===0){this.sink(G,.55,dt);if(G.tm>.3){G.tx=p.x;G.ty=p.y}if(!G.hot&&G.tm<.42){G.hot=1;this.warnAt(G,G.x,G.y-20,20,0)}const a=atan2(G.ty-G.y,G.tx-G.x);G.ra=a;G.x-=cos(a)*14*dt;G.y-=sin(a)*14*dt;if(G.tm<=0){G.n=1;G.tm=.8;G.hit=0;snd('growl')}}
   else if(G.n===1){const x0=G.x,y0=G.y;G.x+=cos(G.ra)*TN.ram*dt;G.y+=sin(G.ra)*TN.ram*.85*dt;this.keep(G);circleTiles(G.x,G.y+4,40,99);if(random()<dt*60)fx.dust(G.x+rr(-40,40),G.y+14,2);if(!G.hit&&!p.over&&!(p.dash>0)&&abs(p.x-G.x)<44&&abs(p.y-G.y-6)<28){G.hit=1;this.fling(G.x,G.y,320);hurtHero(pw*1.1,G.x,G.y,0,null,1)}if(G.tm<=0||hypot(G.x-x0,G.y-y0)<20*dt){G.n=2;G.tm=1.3;G.open=1.3;this.pound(G,G.x+cos(G.ra)*30,G.y+16,0,{s:10})}}
   else{this.sink(G,.9,dt);G.gape=mix(G.gape,.5,min(1,dt*6));if(G.tm<=0)this.calm(G)}},
  still(G,dt){if(G.st==='open'||G.st==='daze'){this.sink(G,1,dt);G.gape=min(G.st==='open'?1:.75,G.gape+dt*3)}G.held=undefined},
  bust(G,e){fx.stop(.08);fx.shake(8);snd('smash');if(e.k==='tleg'){G.on[e.part]=0;const f=G.F[e.part];fx.blast(f[0],f[1]-20,14);fx.blood(f[0],f[1]-30,random()*6,26,30);fx.bits(f[0],f[1]-20,GUNM,20);if(G.st==='walk'||G.st==='ram'){this.goto(G,'daze',1.5);G.open=1.5}if(!tnLegs(G))toast('It has nothing left to stand on','boss')}
   else{G.an[e.part]=0;if(G.held===e.part)G.held=undefined;const a=G.A[e.part];fx.blast(a[0],a[1]-a[2]-8,16);fx.bits(a[0],a[1],GUNM,26);if(['cast','sweep'].includes(G.st)&&G.arm===e.part)this.calm(G,1.2)}},
  secs(G){const E=partsOf(G),s=(k,i)=>{const e=E.find(e=>e.k===k&&e.part===i);return!e?'x':S.time-(e.hc??-9)<.16?'h':''+(e.crk||0)};return'Legs '+[0,1,2,3].map(i=>s('tleg',i)).join('')+'|Anchors '+s('tanchor',0)+s('tanchor',1)},
  metal:cB,
  layers(G){const P=this.look(G),v=P.v,X=v[0],Y=v[1]-v[2],low=v[3]*TN.low,gp=clamp(v[4],0,1),tl=v[5],F=i=>v.slice(6+i*3,9+i*3),A=i=>v.slice(18+i*3,21+i*3),E={},L=[],p=S.p;for(const e of partsOf(G))E[e.k+e.part]=e;
   const put=sleekOn('tern'),yb=Y+low+(still?0:sin(clock*1.6)*1.2),at_=(x,y)=>[round(X+tl*(-y-30)*.12),round(yb+tl*x*.1)],z0=v[1];let top=z0+6;
   for(let i=0;i<4;i++){const m=i&1?1:-1,b=i>1,H=b?[34,-96]:[44,-112],[x_,b_]=at_(m*H[0],H[1]),K=cKit(x_,b_,1),k=m>0?K.R:K.L,e=E['tleg'+i];let z;
    if(!G.on[i]){z=b?z0-15:z0+5;L.push([z,()=>put('stump'+i,null,x_+m*(H[0]+9),b_+H[1]+14,32,34,38,()=>eStump(k,H,[H[0]+13,H[1]+15],b?7:9,28,30+i))])}
    else{const f=F(i),A_=[round(m*(f[0]-x_)),round(f[1]-v[2]-f[2]-10-b_)],N=eKnee(H,A_,b?34:40,b?44:81),x0=min(H[0],N[0],A_[0])-28,x1=max(H[0],N[0],A_[0])+28,y0=b_+min(H[1],N[1],A_[1])-20,y1=b_+max(A_[1]+(b?20:28),N[1]+18,H[1]+16),q=e?.crk||0;z=b?min(f[1],z0-14):max(f[1],z0+6);
     L.push([z,()=>put('leg'+i,e,round(x_+m*(x0+x1)/2),y1-38,(x1-x0)/2+2,min(149,y1-38-y0),39,()=>(b?tnLegB:tnLegF)(k,H,N,A_,q),[...N,...A_])])}
    if(!b){L.push([z+.01,()=>put('pad'+i,e,x_+m*72,b_-100,22,28,22,()=>tnPad(k))]);top=max(top,z+.02)}}
   for(const m of[-1,1]){const[x,y]=at_(m*72,-120),K=cKit(x,y,1);L.push([z0-10,()=>put('wing'+m,null,x+m*72,y-84,44,116,38,()=>tnWing(m>0?K.R:K.L))])}
   {const[x,y]=at_(0,-170);L.push([z0-19,()=>put('frames',E.tcab0,x,y-150,58,50,12,()=>tnFrames(x,y))])}{const[x,y]=at_(0,-105);L.push([z0+1,()=>put('body',null,x,y-86,50,78,38,()=>tnBody(x,y,G.ph||0))])}
   {const[x,y]=at_(0,-90),q=round(gp*20)/20;L.push([top,()=>put('head',E.tmaw0,x,y-56,40+q*24,100,38,()=>tnHead(x,y,q,E.tmaw0?.crk||0),[q*40])])}
   const an=i=>{const[x,y,z]=A(i),m=i?1:-1,o=at_(m*92,-88),h=[o[0]+m*92,o[1]-88],held=G.held===i,yy=y-z-(held?22:0)-(held?0:v[2]),r_=round((held&&z>40&&G.n>0?clock*14%6.283:held?atan2(h[0]-x,-(h[1]-yy)):sin(clock*1.7+i*2)*.06)*16)/16,r=[x+sin(r_)*30,yy-20-cos(r_)*30];if(held&&z>4){g.globalAlpha=.4;oval(x,y+3,8+14*(1-min(1,z/160)),4+6*(1-min(1,z/160)),INK,1);g.globalAlpha=1}dkChain(h[0],h[1],r[0],r[1],held?7:2);const X_=round(x),Y_=round(yy),e=E['tanchor'+i];put('anchor'+i,e,X_,Y_-10,48,50,38,()=>tnAnchor(X_,Y_,r_,e?.crk||0),[r_*30])};
   for(const i of[0,1])if(G.an[i]){const held=G.held===i;L.push([held?max(z0+5,A(i)[1]+4):z0+4,()=>an(i)])}
   if(!p.over&&abs(p.x-X)<64&&p.y<v[1]+2&&p.y-40>Y-150+low)seeMe(L,top+1);return L}}});

// ---- how it looks. A sea bird made out of a bow: two long plates that close on a keel, hull plate for wings, the frames of the ship standing up behind it ----
function tnFrames(X,Y){const K=cKit(X,Y,1);for(let i=0;i<4;i++)K.two(k=>{const a=8+i*13,t=-196+i*9;k.S_([[a-5,-146],[a-2,t+10],[a+4,t],[a+5,t+16],[a+7,-142]],cW);k.S_([[a+1,-146],[a+4,t+14],[a+7,-142]],cM)})}
function tnWing(k){k.S_([[62,-128],[110,-196],[112,-150],[98,-92],[84,-62],[72,-84]],cN);k.S_([[48,-130],[92,-190],[104,-168],[94,-112],[76,-74],[60,-90]],hT);k.S_([[34,-132],[70,-172],[88,-170],[80,-118],[62,-88],[42,-98]],cB);k.S_([[52,-134],[68,-154],[78,-154],[73,-122],[60,-102]],hT);k.S_([[78,-74],[90,-104],[94,-84],[86,-52]],hR);k.S_([[66,-88],[76,-98],[78,-72],[72,-48]],hR);k.ln(cS,1,[56,-138],[90,-182],[98,-168])}
function tnBody(X,Y,d){const K=cKit(X,Y,1);K.two(k=>{k.S_([[2,-154],[24,-158],[44,-140],[46,-110],[30,-88],[4,-92]],cB);k.S_([[10,-148],[24,-150],[37,-136],[37,-114],[24,-102],[12,-112]],hT);k.S_([[4,-96],[28,-92],[38,-74],[22,-52],[4,-58]],hR);k.ln(hR[3],1,[8,-82],[30,-80]);k.ln(hR[3],1,[6,-70],[27,-66]);k.ln(SINW[1],2,[34,-96],[46,-88])});K.S_([[-6,-160],[6,-160],[8,-120],[0,-100],[-8,-120]],cG);if(d>0)K.R.ln('#0b0c0d',2,[40,-138],[32,-126],[38,-114],[28,-104]);if(d>1)K.L.ln('#0b0c0d',2,[42,-130],[33,-122],[36,-108])}
const tnFlaw=(k,N,A,q)=>{const C=cBone(N,A);if(q>0)k.ln('#0b0c0d',2,C(.3,-6),C(.44,2),C(.54,-3),C(.72,6));if(q>1){k.ln('#0b0c0d',2,C(.08,-6),C(.18,1),C(.3,7));k.ln(SINW[0],2,C(.32,-3),C(.56,5))}};
const tnLegB=(k,H,N,A,q)=>{cLeg(k,H,N,A,9,cB,cN);tnFlaw(k,N,A,q)};
function tnLegF(k,H,N,A,q){cLeg(k,H,N,A,11,cW,cM,{f:1.1});tnFlaw(k,N,A,q);const S_=(Q,r)=>k.S_(Q.map(([x,y])=>[x-72+A[0],y+12+A[1]]),r,{sd:sdOf_(Q)});for(const[a,b,c]of[[58,47,8],[72,70,14],[86,96,8]]){S_([[mix(72,a,.5)-5,-12],[mix(72,a,.5)+5,-12],[a+4,-1],[a-4,0]],cM);S_([[a-4,-3],[a+4,-3],[b+1,c],[b-1,c]],cW)}S_([[62,-20],[82,-20],[84,-10],[72,-5],[60,-10]],cB)}
function tnPad(k){k.S_([[54,-118],[70,-124],[90,-104],[88,-82],[74,-86],[60,-100]],cB);k.S_([[64,-114],[72,-116],[82,-102],[80,-92],[72,-96]],hT)}
// the head: gp = how far its two halves have swung apart, c = how damaged
function tnHead(X,Y,gp,c){const K=cKit(X,Y,1),w=gp*.33,cs=cos(w),sn=sin(w),R_=([x,y])=>[x*cs+(y+142)*sn,-142+(y+142)*cs-x*sn];
 if(gp>.05){const g_=gp;K.S_([[-16,-126],[16,-126],[10+20*g_,-84],[5+17*g_,-50],[0,-38],[-5-17*g_,-50],[-10-20*g_,-84]],z8HOLE);K.two(k=>eMeat(k,[[5,-128],[5+13*g_,-92],[3+11*g_,-54]],[[4,9],[6*g_+2,8*g_+2],[3,6*g_+1]],k.m>0?101:102,{n:6,w:3}));if(gp>.35){K.S_([[-7,-88],[0,-98],[7,-88],[7,-76],[0,-66],[-7,-76]],cB);K.S_([[-3.6,-86],[3.6,-86],[3.6,-78],[-3.6,-78]],eAm,{flat:1})}}
 K.two(k=>{const S_=(Q,r,o)=>k.S_(Q.map(R_),r,{sd:sdOf_(Q),...o}),ln=(c,w,...p)=>k.ln(c,w,...p.map(R_));for(const x of[4,12])k.ln(SINW[1],3,[x,-140],[x*1.2,-118]);k.S_([[14,-140],[34,-152],[30,-122],[20,-88],[18,-112]],cN);S_([[3,-146],[18,-148],[27,-130],[24,-104],[12,-62],[3,-34],[2,-90]],cB);S_([[6,-140],[16,-141],[21,-128],[16,-116],[6,-124]],hT);S_([[10,-108],[21,-112],[17,-90],[8,-62],[6,-80]],hR);S_([[8,-118],[18,-118],[17,-113],[9,-113]],cN,{flat:1});ln(cS,1,[5,-104],[9,-82],[4,-48]);if(c>0&&k.m>0||c>1)ln('#0b0c0d',2,[22,-126],[13,-112],[18,-98],[9,-84]);
  if(gp>.05)S_([[0,-122],[5,-118],[3.4,-64],[0,-22]],cW,{plain:1})});
 if(gp>.05)K.S_([[-3.6,-150],[3.6,-150],[5,-128],[0,-112],[-5,-128]],cW,{plain:1});else{K.S_([[-3.6,-150],[3.6,-150],[5,-118],[3.4,-64],[0,-22],[-3.4,-64],[-5,-118]],cW,{plain:1});K.ln(cW[3],1,[0,-140],[0,-44])}}
// an anchor for a fist: x, y = the point it stands on, r = how it is turned
function tnAnchor(x,y,r,q){const k=cKit(x,y,1).R,c=cos(r),s=sin(r),R_=([u,v])=>[u*c-(v+20)*s,-20+u*s+(v+20)*c],S_=(Q,p,o)=>k.S_(Q.map(R_),p,{sd:sdOf_(Q),...o});S_([[-4,-44],[4,-44],[5,-4],[-5,-4]],cB);S_([[-15,-41],[15,-41],[17,-36],[13,-32],[-13,-32],[-17,-36]],cG);S_([[-5,-52],[5,-52],[7,-46],[4,-41],[-4,-41],[-7,-46]],cM);
 for(const m of[-1,1]){S_([[0,-10],[m*14,-14],[m*24,-26],[m*27,-10],[m*15,4],[0,8]],hT);S_([[m*17,-17],[m*30,-36],[m*31,-10],[m*24,-8]],cW,{plain:1});S_([[m*3,-6],[m*13,-9],[m*19,-10],[m*13,0],[m*3,4]],cB,{plain:1})}S_([[-5,-8],[5,-8],[4,6],[0,12],[-4,6]],cW,{plain:1});if(q>0)k.ln('#0b0c0d',2,...[[-4,-28],[3,-22],[-3,-16]].map(R_));if(q>1)k.ln('#0b0c0d',2,...[[10,-10],[17,-3],[22,-8]].map(R_))}
