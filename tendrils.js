// ===== TENDRILS: a stage boss with both arms torn off no longer hops about. It walks, limps or drags itself at you, kicks if it has legs and shoves if it has none,
// and near the end of the fight flesh grows out of its shoulders: two tendrils like the city's, which lash down where you stand.
// A tendril that has struck stays in the floor for a moment: get to its tip and press use to tear it off. It grows back =====
const TD={hp:.35,           // the share of its health left when they grow
 wind:.62,strike:.12,stuck:1.05,back:.35, // seconds: curling back (the mark on the floor shows where), the lash, stuck in the floor, drawing back
 reach:150,r:15,regrow:5.5,grow:1.2,   // how far a tendril reaches, how wide its blow, seconds before a torn one grows back, seconds it takes to grow
 tear:26};                             // how near its tip you have to be to tear it
const tdRoot=(e,s,leg)=>{try{const A=stump(e,leg?'l':'L'),B=stump(e,leg?'r':'R'),lo=A[0]<=B[0]?A:B,hi=lo===A?B:A;return s<0?lo:hi}catch(x){const b=bodyBox(e);return leg?[e.x+s*b[0]*.5,e.y+2]:[e.x+s*b[0]*.75,e.y+b[1]*.7]}};const tdR=(e,q)=>tdRoot(e,q.s,q.leg);
const TDL={reach:78,r:19,step:15,stepT:.16}; // the leg tendrils: a shorter, wider stamp, and how far the body goes before a foot steps
const tdOn=e=>FOES[e.k]?.boss&&!FOES[e.k].giant&&armless(e)&&legsOf(e)===0; // only once every limb is gone
function tdGrow(e){if(e.td)return;e.td=[-1,1].map(s=>({s,st:'grow',tm:TD.grow,tx:0,ty:0})).concat([-1,1].map(s=>({s,leg:1,st:'grow',tm:TD.grow*1.3,tx:0,ty:0})));fx.blood(e.x,e.y-20,-PI/2,40,30);fx.shake(8);snd('growl');snd('creak');toast(FOES[e.k].name+' grows something new out of its shoulders','boss')}
// one tendril, one tick
function tdStep(e,q,dt,pw,sp){q.tm-=dt*sp;const p=S.p;
 if(q.st==='gone'){if(q.tm<=0){q.st='grow';q.tm=TD.grow;fx.blood(...tdR(e,q),-PI/2,14,0);snd('creak')}return}
 if(q.st==='grow'){if(q.tm<=0){q.st='idle';q.tm=0}return}
 if(q.st==='wind'&&q.tm<=0){q.st='strike';q.tm=TD.strike;snd('swing');return}
 if(q.st==='strike'&&q.tm<=0){q.st='stuck';q.tm=TD.stuck;fx.crater(q.tx,q.ty,10);fx.dust(q.tx,q.ty,10);fx.shake(5);snd('slam');return}
 if(q.st==='stuck'&&q.tm<=0){q.st='back';q.tm=TD.back;return}
 if(q.st==='back'&&q.tm<=0){q.st='idle';q.tm=0}}
// one lash: the tendril aims where you are now, and the floor there is marked until it lands
function tdLash(e,q,pw,sp){const p=S.p,[rx,ry]=tdR(e,q),a=atan2(p.y-ry,p.x-rx),d=min(q.leg?TDL.reach:TD.reach,hypot(p.x-rx,p.y-ry));q.tx=rx+cos(a)*d;q.ty=ry+sin(a)*d+6;q.st='wind';q.tm=TD.wind/sp;mark(q.tx,q.ty,q.leg?TDL.r:TD.r,(TD.wind+TD.strike)/sp,pw*(q.leg?1.25:1.1),{b:1});snd('servo')}
// the whole boss while it has no arms: false = not one of these, carry on as before
{const ms=maimStep;maimStep=function(e,dt,d,to,pw,sp,mad,go,rest){if(!FOES[e.k].boss||FOES[e.k].giant)return ms.apply(this,arguments);
 const n=legsOf(e),f=FOES[e.k];if(tdOn(e))tdGrow(e);if(e.td)for(const q of e.td)tdStep(e,q,dt,pw,sp);
 if(e.st==='rest'){e.up=0;e.dir=to;const lg=(e.td||[]).filter(q=>q.leg&&q.st!=='gone'&&q.st!=='grow').length,v=f.spd*(n===2?1.2:n===1?.6:lg===2?.9:lg===1?.6:.35)*sp;if(d>(e.td?60:26))go(to,v);
  if(e.tm<0){const free=(e.td||[]).filter(q=>q.st==='idle');let m;
   const near_=free.filter(q=>q.leg),far_=free.filter(q=>!q.leg),use_=d<TDL.reach&&near_.length&&(random()<.6||!far_.length)?near_:far_.length?far_:[];if(use_.length&&(d>40||random()<.6)){tdLash(e,pick(use_),pw,sp);rest(e.td.length&&mad?.7:1)}
   else if(n===2&&d<74){e.st='stalk';e.tm=1.1;e.n=0}
   else if(d<60){windUp(e,.75/sp,to,'shove');mark(e.x+cos(to)*14,e.y+sin(to)*14,30,.75/sp,pw,{b:2,p:1})}
   else rest(.5)}
  return true}
 if(e.st==='drop'||e.st==='bounce'){e.up=0;rest(.4);return true} // no more jumping about
 return ms.apply(this,arguments)}}
// tearing one off: near its tip while it is stuck in the floor
const tdNear=()=>{const p=S.p;for(const e of S.E){if(e.dead||!e.td)continue;for(const q of e.td)if(q.st==='stuck'&&hypot(q.tx-p.x,q.ty-p.y)<TD.tear)return[e,q]}return null};
{const us=use;use=function(){const t=!S.p.over&&!rip&&tdNear();if(t){const[e,q]=t;q.st='gone';q.tm=TD.regrow;fx.blood(q.tx,q.ty,random()*6,30,4);fx.blood(...tdR(e,q),-PI/2,24,0);fx.shake(7);fx.stop(.05);snd('smash');snd('growl');if(once('tdtear'))toast('Torn off. It will grow another','up');return}return us.apply(this,arguments)}}
// drawn with the boss: a fat root on the shoulder thinning to the tip, lumps along it, wet light on top
function tdDraw(e,legs){const R=RAMP.meat;for(const q of e.td){if(q.st==='gone'||!!q.leg!==!!legs)continue;const[rx,ry]=tdR(e,q),gr=q.st==='grow'?1-max(0,q.tm)/TD.grow:1;
  let tx,ty,lift;const sw=sin(clock*2.1+q.s)*10;let idle=[rx+q.s*(26+sw*.4),ry+18+sw*.6];
  // a leg tendril stands on the floor and steps after the body when it goes too far from its foot
  if(q.leg){const home=[e.x+q.s*34,e.y+17];if(q.fx==null){q.fx=home[0];q.fy=home[1]}
   if(q.go){q.go-=1/60/TDL.stepT;const u=1-max(0,q.go);q.fx=mix(q.ax,q.bx,u);q.fy=mix(q.ay,q.by,u);q.lf=sin(u*PI)*7;if(q.go<=0){q.go=0;q.lf=0;fx.dust(q.fx,q.fy,2)}}
   else if(hypot(home[0]-q.fx,home[1]-q.fy)>TDL.step&&!e.td.some(o=>o!==q&&o.leg&&o.go>0)){q.go=1;q.ax=q.fx;q.ay=q.fy;q.bx=home[0]+cos(e.dir||0)*8;q.by=home[1]+sin(e.dir||0)*4}
   idle=[q.fx,q.fy-(q.lf||0)]}
  if(q.st==='wind'){const u=1-max(0,q.tm)/(TD.wind);tx=mix(idle[0],rx+q.s*18,u);ty=mix(idle[1],ry-30,u);lift=24*u}
  else if(q.st==='strike'){const u=1-max(0,q.tm)/TD.strike;tx=mix(rx+q.s*18,q.tx,u);ty=mix(ry-30,q.ty,u);lift=24*(1-u)}
  else if(q.st==='stuck'){tx=q.tx+sin(clock*30)*.6;ty=q.ty;lift=0}
  else if(q.st==='back'){const u=1-max(0,q.tm)/TD.back;tx=mix(q.tx,idle[0],u);ty=mix(q.ty,idle[1],u);lift=8*u}
  else{tx=idle[0];ty=idle[1];lift=q.leg?2:6}
  tx=mix(rx,tx,gr);ty=mix(ry,ty,gr);const cx=q.leg?rx+(tx-rx)*.7:(rx+tx)/2+q.s*16,cy=q.leg?ry-6-lift:min(ry,ty)-lift-14,bz=t=>{const a=(1-t)*(1-t),b=2*(1-t)*t,c=t*t;return[a*rx+b*cx+c*tx,a*ry+b*cy+c*ty]};
  // torn meat like the City's machines: a bundle of strands with dark sides and wet edges, fat at the shoulder and thin at the tip
  const g=(.45+gr*.55)*(q.leg?1.15:1),Q=[0,.3,.62,1].map(bz),W=[[6*g,7*g],[5*g,5.5*g],[3.4*g,3.8*g],q.leg?[2.4,2.6]:[1.4,1.6]],K=cKit(0,0,1).R;
  eMeat(K,Q,W,(e.id||7)*13+(q.s>0?5:0)+(q.leg?2:0),{n:6,w:3,m:12});
  // the shoulder end: torn strands where it bursts out; the tip: a ragged hook
  eRag(K,round(rx),round(ry-2),8,5*g,(e.id||7)+(q.s>0?3:1)+(q.leg?6:0));if(q.leg&&q.st==='idle')box(LINE,round(tx-3),round(ty),6,2);
  if(q.st==='stuck'){box(BLOOD[1],round(tx-3),round(ty),6,2);box(BLOOD[2],round(tx-2),round(ty+1),4,1)}}}
{const df=drawFoe;drawFoe=function(e){if(e.td&&!e.dead)try{tdDraw(e,1)}catch(x){}const r=df.apply(this,arguments);if(e.td&&!e.dead)try{tdDraw(e,0)}catch(x){}return r}} // the legs behind the body, the arms over it
// a fresh fight, a fresh body
{const bz=buildZone;buildZone=function(){const r=bz.apply(this,arguments);for(const e of S.E)delete e.td;return r}}
