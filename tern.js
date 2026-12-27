// ===== THE TERN: the giant of the Drydock. The half of the ship you did not walk through. It stands on its props, its anchors are its fists, and its bow opens =====
const TN={low:34,cast:.9,stuck:1.7,sweep:1.15,wind:.75,pull:46,gape:1.5,bite:42,cargo:5,ram:215,snag:1.9,home:[[-62,14],[62,14],[-50,-14],[50,-14]]}; // low = how far it can sink, seconds and pixels of its moves, home = where its four feet belong
const TN_RED=['#9a5644','#754033','#532c26','#36201d'];
const tnLegs=G=>G.on.reduce((a,b)=>a+b,0),tnHawse=(G,i)=>[G.x+(i?50:-50),G.y-98+G.low*TN.low],tnRest=(G,i)=>{const h=tnHawse(G,i);return[h[0]+(i?10:-10),h[1]+36]};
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
  place(G){const L=G.low*TN.low-G.h;for(const e of partsOf(G)){if(e.k==='tleg'){const f=G.F[e.part];e.x=f[0];e.y=f[1];e.z=10+G.h;e.hi=G.h>20?1:0;e.box=[11,-46-G.h,5-G.h]}
    else if(e.k==='tanchor'){const a=G.A[e.part],down=G.held===e.part&&a[2]<8;e.stuck=down?1:0;if(down){e.x=a[0];e.y=a[1];e.z=8;e.hi=0;e.box=[15,-34,8]}else{e.x=a[0];e.y=G.y+16;const b=a[1]-a[2]-e.y;e.z=max(20,-b);e.hi=1;e.box=[13,b-20-G.h,b+18-G.h]}}
    else if(e.k==='tmaw'){e.x=G.x;e.y=G.y+12;e.hi=G.low<.6||G.h>20?1:0;e.z=e.hi?70-L:16;e.box=[24,-118+L,-34+L]}else{e.x=G.x;e.y=G.y+6;e.hi=1;e.z=136-L;e.box=[34,-156+L,-120+L]}}},
  solid:G=>G.h>20?[]:tnLegs(G)&&G.low<.6?G.F.flatMap((f,i)=>G.on[i]?[[f[0],f[1],13,9]]:[]):[[G.x,G.y-4,38,18]],
  frame(G){return[clamp((G.x-eye.x)*.4,70-VW/2,VW/2-70),clamp((G.y-78-eye.y)*.6,46-VH/2,VH/2-64)]},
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
  cargo(G,dt,pw,{p}){if(G.n===0){G.tilt=mix(G.tilt,G.tx<G.x?-1:1,min(1,dt*5));if(G.tm<=0){G.n=1;G.tm=.9;const L=G.low*TN.low;for(let i=0;i<TN.cargo+G.ph;i++){const a=random()*6.3,r=i?rr(24,78):0;mark(clamp(p.x+cos(a)*r,(AR.x+2)*T,(AR.x+AR.w-2)*T),clamp(p.y+sin(a)*r*.8,(AR.y+2)*T,(AR.y+AR.h-2)*T),15,.95+i*.13,pw*.6,{arc:1,sx:G.x+rr(-40,40),sy:G.y-122+L})}}}else if(G.tm<=0)this.calm(G)},
  // straight at you, bow first. It needs a moment to pull itself out again
  ram(G,dt,pw,{p}){if(G.n===0){this.sink(G,.55,dt);if(G.tm>.3){G.tx=p.x;G.ty=p.y}if(!G.hot&&G.tm<.42){G.hot=1;this.warnAt(G,G.x,G.y-20,20,0)}const a=atan2(G.ty-G.y,G.tx-G.x);G.ra=a;G.x-=cos(a)*14*dt;G.y-=sin(a)*14*dt;if(G.tm<=0){G.n=1;G.tm=.8;G.hit=0;snd('growl')}}
   else if(G.n===1){const x0=G.x,y0=G.y;G.x+=cos(G.ra)*TN.ram*dt;G.y+=sin(G.ra)*TN.ram*.85*dt;this.keep(G);circleTiles(G.x,G.y+4,40,99);if(random()<dt*60)fx.dust(G.x+rr(-40,40),G.y+14,2);if(!G.hit&&!p.over&&!(p.dash>0)&&abs(p.x-G.x)<44&&abs(p.y-G.y-6)<28){G.hit=1;this.fling(G.x,G.y,320);hurtHero(pw*1.1,G.x,G.y,0,null,1)}if(G.tm<=0||hypot(G.x-x0,G.y-y0)<20*dt){G.n=2;G.tm=1.3;G.open=1.3;this.pound(G,G.x+cos(G.ra)*30,G.y+16,0,{s:10})}}
   else{this.sink(G,.9,dt);G.gape=mix(G.gape,.5,min(1,dt*6));if(G.tm<=0)this.calm(G)}},
  still(G,dt){if(G.st==='open'||G.st==='daze'){this.sink(G,1,dt);G.gape=min(G.st==='open'?1:.75,G.gape+dt*3)}G.held=undefined},
  bust(G,e){fx.stop(.08);fx.shake(8);snd('smash');if(e.k==='tleg'){G.on[e.part]=0;const f=G.F[e.part];fx.blast(f[0],f[1]-20,14);fx.blood(f[0],f[1]-30,random()*6,26,30);fx.bits(f[0],f[1]-20,GUNM,20);if(G.st==='walk'||G.st==='ram'){this.goto(G,'daze',1.5);G.open=1.5}if(!tnLegs(G))toast('It has nothing left to stand on','boss')}
   else{G.an[e.part]=0;if(G.held===e.part)G.held=undefined;const a=G.A[e.part];fx.blast(a[0],a[1]-a[2]-8,16);fx.bits(a[0],a[1],GUNM,26);if(['cast','sweep'].includes(G.st)&&G.arm===e.part)this.calm(G,1.2)}},
  secs(G){const E=partsOf(G),s=(k,i)=>{const e=E.find(e=>e.k===k&&e.part===i);return!e?'x':S.time-(e.hc??-9)<.16?'h':''+(e.crk||0)};return'Legs '+[0,1,2,3].map(i=>s('tleg',i)).join('')+'|Anchors '+s('tanchor',0)+s('tanchor',1)},
  metal:GUNM,
  layers(G){const P=this.look(G),v=P.v,X=v[0],Y=v[1]-v[2],low=v[3]*TN.low,gp=clamp(v[4],0,1),tl=v[5],F=i=>v.slice(6+i*3,9+i*3),A=i=>v.slice(18+i*3,21+i*3),E={},L=[],p=S.p;for(const e of partsOf(G))E[e.k+e.part]=e;
   const jit=e=>!still&&e?.fl>0?floor(clock*40)&1?1:-1:0,put=(e,x,y,draw,R,U,D_)=>{const j=jit(e);lit(x+j,y,()=>{if(j)g.translate(j,0);draw()},0,min(114,ceil(R)),min(149,ceil(U)),null,min(39,ceil(D_)));if(e?.fl>0&&!bare){g.save();g.globalCompositeOperation='lighter';g.globalAlpha*=.4;g.drawImage(lay,round(x+j)-LX,round(y)-LY);g.restore()}};
   const breath=still?0:sin(clock*1.6)*1.2,at_=(x,y,k=1)=>[X+x+tl*(-y-30)*.12,Y+y+low+tl*x*.1+breath*k];
   for(let i=0;i<4;i++){const m=i&1?1:-1,b=i>1,H=at_(m*(b?26:34),b?-92:-84);if(!G.on[i]){L.push([b?v[1]-15:v[1]+5,()=>put(null,H[0],H[1]+20,()=>tnStump(H,m),34,50,18)]);continue}
    const f=F(i),e=E['tleg'+i],Q=[f[0],f[1]-v[2]-f[2]],K=[(H[0]+Q[0])/2+m*(b?28:25)+m*v[3]*10,min(H[1]-(b?26:14),Q[1]-62)+v[3]*8],x=(min(H[0],K[0],Q[0])+max(H[0],K[0],Q[0]))/2,bt=max(Q[1],H[1])+9,t=min(H[1],K[1]-34),y=max(bt-38,min(bt-14,t+148)),R=max(abs(H[0]-x),abs(K[0]-x),abs(Q[0]-x))+30;
    L.push([b?min(f[1],v[1]-14):max(f[1],v[1]+6),()=>put(e,x,y,()=>tnLeg(H,K,Q,m,[1,.5,.2][e?.crk||0],b,i),R,y-t+4,bt-y+2)])}
   const hide=!p.over&&abs(p.x-X)<64&&p.y<v[1]+2&&p.y-40>Y-150+low;
   L.push([v[1]+1,()=>{if(hide)g.globalAlpha=.55;put(E.tcab0,X,Y-32+low,()=>tnHull(at_,gp,G,E),114,149,30);g.globalAlpha=1}]);
   L.push([v[1]+3,()=>{if(hide)g.globalAlpha=.6;put(E.tmaw0,X,Y-24+low,()=>tnBeak(at_,gp,G,E),62,138,30);g.globalAlpha=1}]);
   const an=i=>{const[x,y,z]=A(i),h=at_(i?50:-50,-98),held=G.held===i,yy=y-z-(held?22:0)-(held?0:v[2]),r_=held&&z>40&&G.n>0?clock*14%6.283:held?atan2(h[0]-x,-(h[1]-yy)):sin(clock*1.7+i*2)*.06,r=dkRingAt(x,yy,r_);if(held&&z>4){g.globalAlpha=.4;oval(x,y+3,8+14*(1-min(1,z/160)),4+6*(1-min(1,z/160)),INK,1);g.globalAlpha=1}dkChain(h[0],h[1],r[0],r[1],held?7:2);put(E['tanchor'+i],x,yy+20,()=>dkAnchor(x,yy,r_),44,66,24)};
   for(const i of[0,1])if(G.an[i]){const held=G.held===i;L.push([held?max(v[1]+5,A(i)[1]+4):v[1]+4,()=>an(i)])}
   return L}}});

// ---- how it looks. A sea bird made out of a bow: the prow is its beak, the two sides of the hull are its shoulders, the frames of the ship stand up behind it ----
// one leg: H, K, F = hip, knee, foot on the screen, m = side, q = how whole, b = the far pair
function tnLeg(H,K,F,m,q,b,s){const d_=r=>b?deep(r):r,r=d_(GUNM),dk=d_(RAMP.soot),pl=d_(PALE),rd=d_(TN_RED),A=[F[0],F[1]-9],T_=alongOf(H,K),N=alongOf(K,A);
 plateOn(T_,m,[[0,-5],[1,-4],[1,4],[0,5]],dk);sinew(T_,m,.02,.4,5);cord(...T_.at(2,7*m),...T_.at(T_.L-2,6*m),5,SINW,3);cord(...T_.at(2,-6*m),...T_.at(T_.L*.7,-6*m),-3,dk,2);
 plateOn(T_,m,[[.28,-7],[.62,-12],[1.02,-9],[1.02,5],[.7,8],[.34,6]],r,{s:s+90,cut:.66,run:.3});
 plateOn(N,1,[[0,-4],[1,-3],[1,3],[0,4]],dk);sinew(N,m,.04,q>.34?.3:.8,5);cord(...N.at(4,-6*m),...N.at(N.L*.6,-5*m),3,SINW,2);
 // the shin is one blade, wide under the knee and thin at the floor
 if(q>.34)plateOn(N,m,[[.1,-6],[.2,-13],[.46,-15],[.7,-8],[.66,6],[.4,10],[.14,7]],r,{s:s+93,cut:.7,run:.35});
 if(q>.67){plateOn(N,m,[[.12,-9],[.3,-24],[.5,-21],[.66,-9],[.4,-12]],rd,{s:s+97,cut:.6,run:.2});strokeOf(...N.at(N.L*.2,-3*m),...N.at(N.L*.6,-2*m),r[3]);strokeOf(...N.at(N.L*.44,-13*m),...N.at(N.L*.42,8*m),r[3])}
 plateOn(N,m,[[.52,-3],[.64,-10],[1,-6],[1,6],[.66,9]],pl,{s:s+95,cut:.72,run:.3});strokeOf(...N.at(N.L*.62,0),...N.at(N.L*.96,0),pl[2]);
 // the knee stands up in a point
 plateOn(alongOf(K,[K[0]+m*11,K[1]-34]),m,[[-.24,-8],[.3,-8],[1,-1],[1,1],[.3,7],[-.24,9]],r,{s:s+99,cut:.6,run:.3});hub(...K,6,dk,0);cube(K[0],K[1],3,d_(MUST));
 // three long toes
 {const[x,y]=F;for(const k of[-1,1])slabOf([[x+k*2,y-11],[x+k*7,y-11],[x+k*17,y+2],[x+k*20,y+8],[x+k*12,y+3],[x+k*3,y-3]],pl,{m:k,cut:.6,run:.1});slabOf([[x-7,y-15],[x+7,y-15],[x+8,y-8],[x+3,y-4],[x-3,y-4],[x-8,y-8]],r,{s:s+91,cut:.66,run:.2});slabOf([[x-3.5,y-8],[x+3.5,y-8],[x+3,y+2],[x+.8,y+10],[x-.8,y+10],[x-3,y+2]],pl,{cut:.6,run:.2})}}
function tnStump(H,m){const e=[H[0]+m*17,H[1]-7],T_=alongOf(H,e),fl=RAMP.flesh;plateOn(T_,m,[[0,-5],[1,-4],[1,4],[0,5]],RAMP.soot);sinew(T_,m,.2,1,5);cord(...e,e[0]+m*8,e[1]+15,3,fl,3);cord(e[0]-m*3,e[1]+2,e[0],e[1]+19,2,RAMP.soot,2);for(let i=0;i<5;i++)box(fl[i%3],e[0]+m*(i%3)*2-1,e[1]-3+i,3,2)}
// everything behind the beak. at_ puts a point of the ship on the screen
function tnHull(at_,gp,G,E){const dk=RAMP.soot,d=G.ph||0,T_=Q=>Q.map(([x,y])=>at_(x,y)),S_=(Q,r,o)=>slabOf(T_(Q),r,o),pr=(Q,r,o={})=>{S_(Q,r,{...o,m:-1});S_(mirP(Q),r,{...o,m:1,s:o.s===undefined?undefined:o.s+7})},ln=(x0,y0,x1,y1,c,w)=>{for(const m of[-1,1])strokeOf(...at_(m*x0,y0),...at_(m*x1,y1),c,w)},cd=(x0,y0,x1,y1,s,r,w)=>{for(const m of[-1,1])cord(...at_(m*x0,y0),...at_(m*x1,y1),s,r,w)};
 // the frames of the ship: bare ribs that stand up behind it, the far ones first
 for(let i=3;i>=0;i--){const x=9+i*11,t=-176+i*i*3.4,w=6-i*.5,r=i&1?dk:GUNM;pr([[-x,-104],[-x-w,-106],[-x-w-3-i*3,-138+i*2],[-x-w+1-i*4,t+10],[-x+1-i*4,t],[-x+2-i*2,-140+i*2]],r,{s:110+i,cut:.62,run:.1});pr([[-x-w+1-i*4,t+10],[-x+1-i*4,t],[-x+1.5-i*3,t+20],[-x-w+.5-i*3.4,t+24]],PALE,{cut:.6})}
 cd(6,-128,40,-126,-14,dk,3);cd(8,-120,52,-118,-9,dk,2);
 // what it all hangs from, and the muscle in it
 S_([[-40,-120],[40,-120],[46,-98],[30,-72],[12,-58],[-12,-58],[-30,-72],[-46,-98]],dk);for(let i=0;i<4;i++)cd(8+i*6,-66-i*4,18+i*7,-108,3,i%2?dk:SINW,3);cd(6,-60,30,-84,6,SINW,3);
 // the sides of the hull: two plates each that sweep out and up into a point, red where they were under water
 pr([[-30,-84],[-44,-70],[-62,-78],[-80,-98],[-66,-94],[-46,-92]],TN_RED,{s:120,cut:.62,run:.3});pr([[-30,-86],[-46,-93],[-66,-95],[-82,-100],[-85,-105],[-64,-99],[-46,-97],[-30,-91]],PALE,{cut:.7});
 pr([[-20,-116],[-38,-130],[-64,-138],[-104,-162],[-96,-126],[-84,-104],[-64,-98],[-46,-96],[-28,-90]],GUNM,{s:122,cut:.55,run:.42});pr([[-34,-131],[-62,-140],[-106,-166],[-101,-150],[-66,-131],[-40,-123]],PALE,{s:124,cut:.6,run:.2});
 ln(40,-120,72,-126,GUNM[3]);ln(72,-126,96,-140,GUNM[3]);ln(56,-120,52,-98,GUNM[3]);ln(76,-126,74,-102,GUNM[3]);ln(34,-110,48,-107,GUNM[3]);
 if(d>0){ln(64,-134,58,-118,LINE,2);ln(58,-118,66,-106,LINE,2);cd(58,-120,64,-108,2,SINW,2)}if(d>1){ln(88,-144,82,-126,LINE,2);cd(44,-112,40,-98,3,SINW,3)}
 for(const m of[-1,1]){hub(...at_(m*50,-98),6,dk,0);const[x,y]=at_(m*50,-98);box('#0d0d0b',x-3,y-2,6,5);cube(...at_(m*24,-112),3);cube(...at_(m*34,-79),2)}
 // collar
 pr([[-8,-126],[-26,-122],[-32,-108],[-24,-90],[-14,-96]],GUNM,{s:126,cut:.6,run:.3})}
// the beak: two halves that swing apart from the top. gp = how far open
function tnBeak(at_,gp,G,E){const c=E.tmaw0?.crk||0,d=G.ph||0,T_=Q=>Q.map(([x,y])=>at_(x,y)),S_=(Q,r,o)=>slabOf(T_(Q),r,o),on=G.st==='enter'&&!G.met?0:G.st==='open'?(clock*9|0)%3?1:.3:1;
 const w=gp*.42,cs=cos(w),sn=sin(w),R_=(m,x,y)=>{const u=x,v=y+122;return[m*(u*cs+v*sn),-122+v*cs-u*sn]},half=(Q,r,o)=>{for(const m of[-1,1])S_(Q.map(([x,y])=>R_(m,x,y)),r,{...o,m,s:o?.s===undefined?undefined:o.s+m*3})};
 // the throat
 if(gp>.05){const k=gp;S_([[-12,-116],[12,-116],[10+22*k,-78],[4+17*k,-46],[-4-17*k,-46],[-10-22*k,-78]],['#5e2320','#3a1614','#1f0c0b','#0e0605'],{cut:.75,run:.1});
  for(let i=0;i<5;i++){const y=-104+i*11,x=(5+i*4.2)*k+4;for(const m of[-1,1]){cord(...at_(m*x,y-4),...at_(m*2,y+5),3,SINW,i%2?2:3)}}
  for(const m of[-1,0,1])cord(...at_(m*5,-112),...at_(m*3,-50+6*k),m*3,m?RAMP.flesh:SINW,m?3:5);
  const[x,y]=at_(0,-78),b=round(6*k+(still?0:sin(clock*6)*1));if(k>.35){hub(x,y,b,['#ffcf8a','#e07a30','#8f3a1c','#3a1610'],0);box('#ffe9bf',x-2,y-b+2,3,3);for(const m of[-1,1])cord(x+m*b,y,...at_(m*(14+8*k),-88),3,SINW,2)}}
 // teeth along the inner edge
 if(gp>.12)half([[0,-96],[-5,-92],[0,-89]],PALE,{flat:1}),half([[0,-84],[-7,-79],[0,-76]],PALE,{flat:1}),half([[0,-70],[-7,-65],[0,-62]],PALE,{flat:1}),half([[0,-56],[-5,-51],[0,-49]],PALE,{flat:1});
 // the halves: pale at the top, worn red below the water line, dark at the tip
 half([[0,-116],[13,-124],[24,-108],[22,-86],[17,-68],[0,-60]],PALE,{s:130,cut:.56,run:.2});half([[0,-66],[17.5,-71],[12,-50],[4,-32],[0,-27]],TN_RED,{s:133,cut:.55,run:.3});half([[0,-41],[7.6,-41],[4,-31],[0,-24]],RAMP.soot);
 half([[0,-112],[2.5,-112],[2,-40],[0,-34]],GUNM,{flat:1});for(const m of[-1,1]){const l=(a,b,c_,d_,col)=>strokeOf(...at_(...R_(m,a,b)),...at_(...R_(m,c_,d_)),col);l(8,-84,20,-88,PALE[2]);l(6,-76,18,-79,PALE[2]);for(let i=0;i<3;i++)l(6,-60+i*5,9,-61+i*5,PALE[1]);if(c>0||d>0){l(20,-104,12,-94,LINE);l(12,-94,16,-84,LINE)}if(c>1||d>1){l(5,-96,10,-82,LINE);l(10,-82,6,-72,LINE)}}
 // eyes: long slits that lean in, in a black cut
 for(const m of[-1,1]){const q=(x,y)=>at_(...R_(m,x,y));slabOf([q(6,-94),q(8,-104),q(20,-116),q(21,-108),q(12,-95)],['#15140f','#15140f','#15140f','#15140f'],{flat:1});const a=on?on>.5?['#f0a040','#ffdf9c']:['#8f5a20','#c07a30']:['#33291c','#33291c'];strokeOf(...q(9.5,-99),...q(18,-111),a[0],3);strokeOf(...q(10,-100),...q(16.5,-109),a[1],1)}
 // the brow over them, and the stem of the ship that runs up out of it
 S_([[-22,-120],[-14,-132],[0,-138],[14,-132],[22,-120],[12,-117],[4,-106],[0,-100],[-4,-106],[-12,-117]],GUNM,{s:136,cut:.52,run:0});S_([[-3.5,-128],[-2,-164],[0,-172],[2,-164],[3.5,-128],[0,-116]],PALE,{s:138,cut:.52,run:0});cube(...at_(0,-124),2)}
