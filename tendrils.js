// ===== TENDRILS: a stage boss with both arms torn off no longer hops about. It walks, limps or drags itself at you, kicks if it has legs and shoves if it has none,
// and near the end of the fight flesh grows out of its shoulders: two tendrils like the city's, which lash down where you stand.
// A tendril that has struck stays in the floor for a moment: get to its tip and press use to tear it off. It grows back =====
const TD={hp:.35,           // the share of its health left when they grow
 wind:.62,strike:.12,stuck:1.05,back:.35, // seconds: curling back (the mark on the floor shows where), the lash, stuck in the floor, drawing back
 reach:150,r:15,regrow:5.5,grow:1.2,   // how far a tendril reaches, how wide its blow, seconds before a torn one grows back, seconds it takes to grow
 tear:26};                             // how near its tip you have to be to tear it
const tdRoot=(e,s)=>{const b=bodyBox(e);return[e.x+s*b[0]*.75,e.y+b[1]*.7]};
const tdOn=e=>FOES[e.k]?.boss&&!FOES[e.k].giant&&armless(e)&&e.hp<e.mx*TD.hp;
function tdGrow(e){if(e.td)return;e.td=[-1,1].map(s=>({s,st:'grow',tm:TD.grow,tx:0,ty:0}));fx.blood(e.x,e.y-20,-PI/2,40,30);fx.shake(8);snd('growl');snd('creak');toast(FOES[e.k].name+' grows something new out of its shoulders','boss')}
// one tendril, one tick
function tdStep(e,q,dt,pw,sp){q.tm-=dt*sp;const p=S.p;
 if(q.st==='gone'){if(q.tm<=0){q.st='grow';q.tm=TD.grow;fx.blood(...tdRoot(e,q.s),-PI/2,14,0);snd('creak')}return}
 if(q.st==='grow'){if(q.tm<=0){q.st='idle';q.tm=0}return}
 if(q.st==='wind'&&q.tm<=0){q.st='strike';q.tm=TD.strike;snd('swing');return}
 if(q.st==='strike'&&q.tm<=0){q.st='stuck';q.tm=TD.stuck;fx.crater(q.tx,q.ty,10);fx.dust(q.tx,q.ty,10);fx.shake(5);snd('slam');return}
 if(q.st==='stuck'&&q.tm<=0){q.st='back';q.tm=TD.back;return}
 if(q.st==='back'&&q.tm<=0){q.st='idle';q.tm=0}}
// one lash: the tendril aims where you are now, and the floor there is marked until it lands
function tdLash(e,q,pw,sp){const p=S.p,[rx,ry]=tdRoot(e,q.s),a=atan2(p.y-ry,p.x-rx),d=min(TD.reach,hypot(p.x-rx,p.y-ry));q.tx=rx+cos(a)*d;q.ty=ry+sin(a)*d+6;q.st='wind';q.tm=TD.wind/sp;mark(q.tx,q.ty,TD.r,(TD.wind+TD.strike)/sp,pw*1.1,{b:1});snd('servo')}
// the whole boss while it has no arms: false = not one of these, carry on as before
{const ms=maimStep;maimStep=function(e,dt,d,to,pw,sp,mad,go,rest){if(!FOES[e.k].boss||FOES[e.k].giant)return ms.apply(this,arguments);
 const n=legsOf(e),f=FOES[e.k];if(tdOn(e))tdGrow(e);if(e.td)for(const q of e.td)tdStep(e,q,dt,pw,sp);
 if(e.st==='rest'){e.up=0;e.dir=to;const v=f.spd*(n===2?1.2:n===1?.6:.35)*sp;if(d>(e.td?60:26))go(to,v);
  if(e.tm<0){const free=(e.td||[]).filter(q=>q.st==='idle');let m;
   if(free.length&&(d>40||random()<.6)){tdLash(e,pick(free),pw,sp);rest(e.td.length&&mad?.7:1)}
   else if(n===2&&d<74){e.st='stalk';e.tm=1.1;e.n=0}
   else if(d<60){windUp(e,.75/sp,to,'shove');mark(e.x+cos(to)*14,e.y+sin(to)*14,30,.75/sp,pw,{b:2,p:1})}
   else rest(.5)}
  return true}
 if(e.st==='drop'||e.st==='bounce'){e.up=0;rest(.4);return true} // no more jumping about
 return ms.apply(this,arguments)}}
// tearing one off: near its tip while it is stuck in the floor
const tdNear=()=>{const p=S.p;for(const e of S.E){if(e.dead||!e.td)continue;for(const q of e.td)if(q.st==='stuck'&&hypot(q.tx-p.x,q.ty-p.y)<TD.tear)return[e,q]}return null};
{const us=use;use=function(){const t=!S.p.over&&!rip&&tdNear();if(t){const[e,q]=t;q.st='gone';q.tm=TD.regrow;fx.blood(q.tx,q.ty,random()*6,30,4);fx.blood(...tdRoot(e,q.s),-PI/2,24,0);fx.shake(7);fx.stop(.05);snd('smash');snd('growl');if(once('tdtear'))toast('Torn off. It will grow another','up');return}return us.apply(this,arguments)}}
// drawn with the boss: a fat root on the shoulder thinning to the tip, lumps along it, wet light on top
function tdDraw(e){const R=RAMP.meat;for(const q of e.td){if(q.st==='gone')continue;const[rx,ry]=tdRoot(e,q.s),gr=q.st==='grow'?1-max(0,q.tm)/TD.grow:1;
  let tx,ty,lift;const sw=sin(clock*2.1+q.s)*10,idle=[rx+q.s*(26+sw*.4),ry+18+sw*.6];
  if(q.st==='wind'){const u=1-max(0,q.tm)/(TD.wind);tx=mix(idle[0],rx+q.s*18,u);ty=mix(idle[1],ry-30,u);lift=24*u}
  else if(q.st==='strike'){const u=1-max(0,q.tm)/TD.strike;tx=mix(rx+q.s*18,q.tx,u);ty=mix(ry-30,q.ty,u);lift=24*(1-u)}
  else if(q.st==='stuck'){tx=q.tx+sin(clock*30)*.6;ty=q.ty;lift=0}
  else if(q.st==='back'){const u=1-max(0,q.tm)/TD.back;tx=mix(q.tx,idle[0],u);ty=mix(q.ty,idle[1],u);lift=8*u}
  else{tx=idle[0];ty=idle[1];lift=6}
  tx=mix(rx,tx,gr);ty=mix(ry,ty,gr);const cx=(rx+tx)/2+q.s*16,cy=min(ry,ty)-lift-14,L=hypot(tx-rx,ty-ry)+20,N=max(6,round(L/3)),P=[];
  for(let i=0;i<=N;i++){const t=i/N,a=(1-t)*(1-t),b=2*(1-t)*t,c=t*t;P.push([a*rx+b*cx+c*tx,a*ry+b*cy+c*ty,max(2,(7.5-5*t+(i%4===1?1.5:0))*(.5+gr*.5))])}
  for(const[x,y,w]of P)box(LINE,round(x-w/2-1),round(y-w/2-1),round(w+2),round(w+2));
  P.forEach(([x,y,w],i)=>{box(R[i%5===2?2:1],round(x-w/2),round(y-w/2),round(w),round(w));if(w>2.5)box(R[0],round(x-w/2),round(y-w/2),round(w*.6),1)});
  if(q.st==='stuck'){box(BLOOD[1],round(tx-2),round(ty),4,2)}}}
{const df=drawFoe;drawFoe=function(e){const r=df.apply(this,arguments);if(e.td&&!e.dead)try{tdDraw(e)}catch(x){}return r}}
// a fresh fight, a fresh body
{const bz=buildZone;buildZone=function(){const r=bz.apply(this,arguments);for(const e of S.E)delete e.td;return r}}
