// ===== THE TERN: the giant of the Drydock. The half of the ship you did not walk through. It stands on its props, its anchors are its fists, and its bow opens =====
const TN={low:34,cast:.9,stuck:1.7,sweep:1.15,wind:.75,pull:46,gape:1.5,bite:42,cargo:5,ram:215,snag:1.9,home:[[-62,14],[62,14],[-50,-14],[50,-14]]}; // low = how far it can sink, seconds and pixels of its moves, home = where its four feet belong
const TN_RED=['#9a5644','#754033','#532c26','#36201d'],TN_IN=['#5e2320','#3a1614','#1f0c0b','#0e0605'],TN_WOOD=['#a08458','#77603d','#4f3f29','#2e2519'];
const tnLegs=G=>G.on.reduce((a,b)=>a+b,0),tnHawse=(G,i)=>[G.x+(i?46:-46),G.y-98+G.low*TN.low],tnRest=(G,i)=>{const h=tnHawse(G,i);return[h[0]+(i?10:-10),h[1]+36]};
giant('tern',{foe:{name:'The Tern',hp:2300,dmg:13,xp:430,line:'It has waited for its other half. It will take yours.'},radio:'That ship was cut in two, Nine. I never asked where they put the front.',
 sections:{tleg:{name:'Prop',aim:4,sect:{hp:.12,take:.62,bust:.035,plate:.85}},tanchor:{name:'Anchor',aim:6,r:12,sect:{hp:.13,take:.7,bust:.04}},tmaw:{name:'Bow',aim:5,r:18,sect:{hp:9,take:.8,open:1.9,tag:'Mouth'}},tcab:{name:'Wheelhouse',aim:3,r:14,sect:{hp:9,take:.7}}},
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
  bust(G,e){fx.stop(.08);fx.shake(8);snd('smash');if(e.k==='tleg'){G.on[e.part]=0;const f=G.F[e.part];fx.blast(f[0],f[1]-20,14);fx.blood(f[0],f[1]-30,random()*6,26,30);fx.bits(f[0],f[1]-20,TN_WOOD,20);if(G.st==='walk'||G.st==='ram'){this.goto(G,'daze',1.5);G.open=1.5}if(!tnLegs(G))toast('It has nothing left to stand on','boss')}
   else{G.an[e.part]=0;if(G.held===e.part)G.held=undefined;const a=G.A[e.part];fx.blast(a[0],a[1]-a[2]-8,16);fx.bits(a[0],a[1],GUNM,26);if(['cast','sweep'].includes(G.st)&&G.arm===e.part)this.calm(G,1.2)}},
  secs(G){const E=partsOf(G),s=(k,i)=>{const e=E.find(e=>e.k===k&&e.part===i);return!e?'x':S.time-(e.hc??-9)<.16?'h':''+(e.crk||0)};return'Props '+[0,1,2,3].map(i=>s('tleg',i)).join('')+'|Anchors '+s('tanchor',0)+s('tanchor',1)},
  metal:TN_RED,
  layers(G){const P=this.look(G),v=P.v,X=v[0],Y=v[1]-v[2],L=v[3]*TN.low,gp=v[4],tl=v[5],F=i=>v.slice(6+i*3,9+i*3),A=i=>v.slice(18+i*3,21+i*3),sh=G.hc&&S.time-G.hc<.06?1:0;
   const crk=(k,i)=>partsOf(G).find(e=>e.k===k&&e.part===i)?.crk||0,leg=i=>{if(!G.on[i])return;const[fx_,fy,fz]=F(i),m=i&1?1:-1,b=i>1,sx=X+m*(b?34:40),sy=Y-(b?84:74)+L,ex=fx_,ey=fy-v[2]-fz,kx=(sx+ex)/2+m*(20+v[3]*12),ky=min(sy,ey-40)+4+(b?-2:6),R=b?GUNM.slice(1).concat('#1b1c1a'):GUNM,beam=(x0,y0,x1,y1,w0,w1,r,o)=>{const a=atan2(y1-y0,x1-x0)+PI/2,c=cos(a),s=sin(a);slabOf([[x0-c*w0,y0-s*w0],[x0+c*w0,y0+s*w0],[x1+c*w1,y1+s*w1],[x1-c*w1,y1-s*w1]],r,o)};
     cord(sx,sy,kx,ky,3,SINW,5);beam(sx,sy,kx,ky,7,6,R,{s:40+i,cut:.6});beam(kx,ky-4,ex,ey-8,6,5,b?TN_WOOD.slice(1).concat('#1d170f'):TN_WOOD,{s:44+i,cut:.6});slabOf([[kx-8,ky-8],[kx+8,ky-8],[kx+8,ky+7],[kx-8,ky+7]],R,{s:48+i});slabOf([[ex-6,ey-24],[ex+6,ey-24],[ex+6,ey-19],[ex-6,ey-19]],MUST);
     slabOf([[ex-9,ey-10],[ex+9,ey-10],[ex+13,ey+4],[ex-13,ey+4]],b?GUNM:PALE,{s:50+i});const c=crk('tleg',i);if(c){strokeOf(kx-3,ky+8,(kx+ex)/2+3,(ky+ey)/2,SINW[1],2);if(c>1)cord(kx,ky+6,ex,ey-14,5,SINW,3)}},
    tx=y=>tl*(L-y-30)*.09;
   const T_=(P_,dy=0)=>P_.map(([x,y])=>[X+x+tl*(-y-30)*.12,Y+y+L+dy+tl*x*.1]),S_=(Q,r,o,dy)=>slabOf(T_(Q,dy),r,o),pr=(Q,r,o={},dy)=>{S_(Q,r,{...o,m:-1},dy);S_(mirP(Q),r,{...o,m:1,s:o.s===undefined?undefined:o.s+7},dy)},ln=(x0,y0,x1,y1,c,w)=>{const[a,b]=T_([[x0,y0],[x1,y1]]);strokeOf(...a,...b,c,w)};
   const hull=()=>{
    // mast and funnel behind the house
    ln(0,-156,0,-190,LINE,5);ln(0,-156,0,-189,GUNM[1],3);ln(-16,-178,16,-178,LINE,4);ln(-15,-178,15,-178,GUNM[1],2);S_([[13,-176],[27,-176],[27,-150],[13,-150]],TN_RED,{s:4});S_([[13,-176],[27,-176],[27,-170],[13,-170]],GUNM);
    const lamp=G.st==='enter'&&!G.met?0:1;{const[q]=T_([[0,-192]]);box(LINE,q[0]-4,q[1]-4,8,8);box(lamp?'#f0a040':'#4a2e16',q[0]-3,q[1]-3,6,6);if(lamp)box('#ffe2b0',q[0]-2,q[1]-2,2,2)}
    // the wheelhouse: a brow over a row of windows
    S_([[-34,-150],[34,-150],[40,-120],[-40,-120]],PALE,{s:61,cut:.74});S_([[-30,-146],[30,-146],[33,-131],[-33,-131]],['#15140f','#15140f','#15140f','#15140f']);
    for(let i=0;i<5;i++){const x=-27+i*11.4,on=lamp&&(G.st!=='open'||(clock*7+i|0)%3>0)&&!(i===3);const[q]=T_([[x,-144]]);box(on?'#b8651f':'#241c14',q[0],q[1],8,11);if(on){box('#f0a040',q[0],q[1]+1,7,8);box('#ffdf9c',q[0]+1,q[1]+1,3,3)}}
    S_([[-40,-157],[40,-157],[43,-149],[-43,-149]],GUNM,{s:62});S_([[-40,-121],[40,-121],[44,-114],[-44,-114]],GUNM);
    // the mouth, behind the bow plate
    S_([[-34,-116],[34,-116],[25,-60],[9,-30],[-9,-30],[-25,-60]],TN_IN,{cut:.8});if(gp>.04){for(let i=0;i<5;i++){const y=-106+i*15,w=29-i*4.6;for(const m of[-1,1]){ln(m*w,y,m*(w-9),y+7,SINW[1],3);ln(m*w,y-1,m*(w-9),y+5,SINW[0],1)}}const b=sin(clock*5)*2,[q0,q1]=T_([[0,-100],[b,-46+gp*8]]);cord(q0[0],q0[1],q1[0],q1[1],4,SINW,9);
     for(let i=0;i<4;i++)for(const m of[-1,1]){const y=-88+i*13,w=26-i*4.6;S_([[m*w,y-5],[m*(w-9),y+1],[m*(w-1),y+4]],PALE,{flat:1})}{const[q]=T_([[0,-74]]);const r=6+sin(clock*6)*1;hub(q[0],q[1],r|0,['#ffcf8a','#e07a30','#8f3a1c','#3a1610'],0)}}
    // the two sides of the hull
    pr([[-70,-126],[-32,-119],[-25,-66],[-44,-70],[-58,-96]],GUNM,{s:63,cut:.66,run:.6});pr([[-44,-71],[-25,-67],[-9,-29],[-6,-20],[-17,-28],[-33,-48]],TN_RED,{s:64,cut:.62,run:.5});pr([[-46,-74],[-26,-70],[-25,-65],[-43,-69]],PALE);
    for(const m of[-1,1]){ln(m*62,-112,m*31,-104,GUNM[3]);ln(m*54,-94,m*29,-88,GUNM[3]);ln(m*30,-46,m*17,-42,TN_RED[3]);for(let i=0;i<3;i++)ln(m*(40+i*7),-108+i*2,m*(39+i*6),-92+i*6,RUST[1],1)}pr([[-72,-131],[-34,-124],[-33,-117],[-71,-125]],PALE,{s:66});
    // the hawse holes the chains come out of
    for(const i of[0,1]){const[q]=T_([[i?46:-46,-98]]);hub(q[0],q[1],7,GUNM,0);hub(q[0],q[1],3,['#0d0d0b','#0d0d0b','#0d0d0b','#0d0d0b'],0)}
    // the bow plate. It swings up on its hinges, so it gets shorter as it rises
    const k=1-gp*.55,up=gp*30,Q=(x,y)=>[x*(1+gp*.12),-120-up+(y+120)*k];S_([Q(-33,-120),Q(33,-120),Q(25,-68),Q(-25,-68)],GUNM,{s:67,cut:.52,run:.02});S_([Q(-25,-68),Q(25,-68),Q(8,-29),Q(-8,-29)],TN_RED,{s:68,cut:.52,run:.02});S_([Q(-26,-72),Q(26,-72),Q(25,-66),Q(-25,-66)],PALE);S_([Q(-4,-122),Q(4,-122),Q(3,-27),Q(-3,-27)],gp>.3?PALE:GUNM,{s:69,cut:.5,run:0});
    for(const m of[-1,1]){const a=Q(m*28,-104),b=Q(m*7,-100);ln(...a,...b,GUNM[3]);const c=Q(m*24,-84),d_=Q(m*6,-82);ln(...c,...d_,GUNM[3])}for(let i=0;i<4;i++){const a=Q(9,-62+i*8);ln(a[0],a[1],a[0]+4,a[1],PALE[1],2)}
    if(gp>.1)for(let i=-2;i<3;i++){const a=Q(i*3.6,-29);S_([[a[0]-2,a[1]-2],[a[0]+2,a[1]-2],[a[0],a[1]+6]],PALE,{flat:1})}
    const c=crk('tmaw',0);if(c||G.hp<G.mx*.5){ln(-14,-114,-4,-96,LINE,2);ln(-4,-96,-13,-80,LINE,2)}if(G.hp<G.mx*.25){ln(18,-112,8,-90,LINE,2);ln(8,-90,17,-74,LINE,2)}};
   const an=i=>{if(!G.an[i])return;const[x,y,z]=A(i),h=T_([[i?46:-46,-98]])[0],held=G.held===i,yy=y-z-(held?22:0)-(held?0:v[2]),turn_=held&&z>40&&G.n>0?clock*14%6.283:held?atan2(h[0]-x,-(h[1]-yy)):sin(clock*1.7+i*2)*.06,r=dkRingAt(x,yy,turn_);if(held&&z>4){g.globalAlpha=.4;oval(x,y+3,8+14*(1-min(1,z/160)),4+6*(1-min(1,z/160)),INK,1);g.globalAlpha=1}dkChain(h[0],h[1],r[0],r[1],held?7:2);dkAnchor(x,yy,turn_)};
   return[[v[1]-16,()=>{leg(2);leg(3)}],[v[1]+4,()=>{hull();for(const i of[0,1])if(G.held!==i)an(i)}],[max(F(0)[1],F(1)[1])+3,()=>{leg(0);leg(1)}],...[0,1].filter(i=>G.held===i&&G.an[i]).map(i=>[max(v[1]+5,A(i)[1]+4),()=>an(i)])]}}});
