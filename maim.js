// ===== MAIMED: what a boss does once its arms are off. It kicks, it jumps on you, and with nothing left to stand on it throws its whole body around the room =====
const MAIM={wind:.74,again:.5,crouch:.52,rise:.3,hang:.62,aim:.34,fall:.13,high:86,r:32,lie:1.9,hop:.44,hopV:158,hopUp:24,hops:6};
const TORN=[.8,.58,.38,.18]; // how much health is left each time it is torn open and you can get your hands in
// two limbs a stagger, no more: after that a boss or a named machine keeps what it has left until it has been up and fighting again
const GRIP={most:2,rest:4,gap:5,hull:.1}; // limbs per stagger, seconds a named machine must stay on its feet before the count starts over, seconds between two times a boss is torn open, and how much of a named machine's hull goes with a limb
const sturdy=e=>!!(FOES[e.k].boss||e.mini),clenched=e=>sturdy(e)&&(e.rp||0)>=GRIP.most;
function clench(e){if(S.time-(e.lkT??-9)<.9)return;e.lkT=S.time;fx.num(e.x,e.y-58,'Joints locked','#cfd6d0');fx.sparks(e.x,e.y-18,-PI/2,8);snd('clank')}
const clenchBy=()=>S.E.find(e=>clenched(e)&&!e.dead&&(FOES[e.k].boss?e.st==='daze':e.stun>0)&&hypot(e.x-S.p.x,e.y-S.p.y)<FOES[e.k].r+26);
const armless=e=>!!e.lost&&lost(e,'L')&&lost(e,'R'),legsOf=e=>mechOf(e).lw?2-legsLost(e):0;
// what can come off it next: arms, then legs, and its head only at the very end
function nextOff(e){const has=L=>L.filter(s=>!lost(e,s)),a=has(['R','L']);if(a.length)return a;const l=mechOf(e).lw?has(['r','l']):[];return l.length?l:e.hp<e.mx*.25?has(['H']):[]}
// a jump with all of its weight in it. Its shadow shows where it comes down
function dropStart(e,sp){e.st='drop';e.n=0;e.tm=e.tw=MAIM.crouch/sp;e.up=0;snd('servo')}
function slamDown(e,pw){const p=S.p,M=MAIM,y=e.y+FOES[e.k].r,d=hypot(p.x-e.x,p.y+5-(y-6));e.up=0;circleTiles(e.x,e.y,23,9);fx.crater(e.x,y-2,19);fx.dust(e.x,y,30);fx.bits(e.x,y,ZONES[S.zone].rock||['#6b675c','#4b483f'],22);fx.shake(11);fx.stop(.07);fx.punch(.03);snd('boom');snd('slam');
 if(p.over||p.jump>0)return;if(d<M.r)hurtHero(pw*1.35,e.x,e.y,0,null,1);else if(d<70){const a=atan2(p.y-e.y,p.x-e.x),k=(1-d/70)*220;p.vx+=cos(a)*k;p.vy+=sin(a)*k}}
// one tick of it. False = this isn't one of its moves, carry on as usual
function maimStep(e,dt,d,to,pw,sp,mad,go,rest){const p=S.p,M=MAIM,n=legsOf(e),f=FOES[e.k];
 if(e.st==='rest'){
  if(n===2){e.dir=to;if(d>27)go(to,f.spd*(f.fly?1.6:1.25)*sp)}
  else if(n===1){e.dir=to;const v=f.spd*1.3*sp;e.up=abs(sin(e.wk*.62))*7;if(d>24)go(to,v);else e.wk+=dt*4}
  else e.up=0;
  if(e.tm<0){e.up=0;const L=n===2?d<74?['kick','kick','drop',e.k==='foreman'?'aim':'kick']:['drop','drop',e.k==='foreman'?'aim':'kick']:n===1?['drop']:['bounce'];let m;do m=pick(L);while(m===e.last&&L.some(q=>q!==m));e.last=m;
   if(m==='drop')dropStart(e,sp);else if(m==='bounce'){e.st='bounce';e.n=0;e.tm=e.tw=.6/sp;e.ba=to;snd('servo');snd('growl')}else if(m==='kick'){e.st='stalk';e.tm=1.1;e.n=0}else{e.st=m;e.n=0}}
  return true}
 if(e.st==='stalk'){e.dir=to;if(d>29&&e.tm>0)go(to,f.spd*2.5*sp);else{e.n++;windUp(e,(e.n>1?M.again:M.wind)/sp,to,'wind');e.kn=e.n}return true}
 if(e.st==='wind'){if(e.tm>.2)e.dir=turn(e,to);if(e.tm<0){letFly(e,pw*1.15);fx.dust(e.x+cos(e.dir)*8,e.y+f.r,5);snd('swing');e.st='kicked';e.tm=.55}return true}
 if(e.st==='kicked'){blowStep(e,dt,d);if(e.stun>0||e.dead||e.st!=='kicked')return true;e.x+=0;if(e.tm<0){if(mad&&(e.kn||1)<2){e.st='stalk';e.tm=.6;e.n=e.kn}else rest(1.15)}return true}
 if(e.st==='drop'){
  if(e.n===0){e.dir=to;if(e.tm<0){e.n=1;e.tm=e.tw=M.rise;fx.crater(e.x,e.y+f.r,11);fx.dust(e.x,e.y+f.r,14);fx.shake(5);snd('boom')}}
  else if(e.n===1){e.up=M.high*ease(1-e.tm/e.tw,0,1);if(e.tm<0){e.n=2;e.tm=M.hang/sp;warn(e,false)}}
  else if(e.n===2){e.up=M.high+sin(clock*9)*1.2;if(e.tm>0){const v=min(d,mad?175*dt:140*dt);move(e,cos(to)*v,sin(to)*v,f.r,1)}else{e.n=3;e.tm=e.tw=M.aim}}
  else if(e.n===3){e.up=M.high+(1-max(0,e.tm)/e.tw)*7;if(e.tm<0){e.n=4;e.tm=e.tw=M.fall}}
  else{e.up=max(.1,M.high*pow2(max(0,e.tm)/e.tw));if(e.tm<0){slamDown(e,pw);e.st='daze';e.flat=1;e.tm=M.lie/(mad?1.2:1);e.n=0}}
  return true}
 if(e.st==='bounce'){
  if(e.n===0){e.dir=to;e.ba=to;if(e.tm<0){e.n=1;e.hp_=0;e.hop=0;e.left=M.hops+(mad?2:0);warn(e,false);snd('thump');fx.dust(e.x,e.y+f.r,8)}return true}
  e.hop+=dt/M.hop*sp;e.up=max(.1,sin(min(1,e.hop)*PI)*M.hopUp);const v=M.hopV*sp*dt,cx=cos(e.ba),cy=sin(e.ba);e.wk+=dt*6;
  if(blocked(e.x+cx*(v+2),e.y,f.r)){e.ba=PI-e.ba;fx.sparks(e.x+cx*12,e.y-8,PI-e.ba,6);snd('clank')}else e.x+=cx*v;if(blocked(e.x,e.y+cy*(v+2),f.r)){e.ba=-e.ba;fx.sparks(e.x,e.y+cy*12,-e.ba,6);snd('clank')}else e.y+=cy*v;e.dir=e.ba;
  if(e.up<17&&d<21&&!(e.bt>S.time)){e.bt=S.time+.5;if(meet(p,pw,e)==='p'){e.up=0;return true}e.ba=to+PI+rr(-.6,.6)}
  if(e.hop>=1){e.hop=0;e.left--;const y=e.y+f.r;fx.dust(e.x,y,9);fx.blood(e.x,e.y,random()*6,5,4);fx.shake(3.5);snd('thump');circleTiles(e.x,e.y,13,5);e.ba+=clamp(angDiff(to,e.ba),-.75,.75);if(e.left<=0){e.up=0;dropStart(e,sp*1.3)}}
  return true}
 return false}
const pow2=u=>1-(1-u)*(1-u);
// where something heavy is about to come down: a shadow that closes in, and a ring once the spot is settled
function fallShade(e,x,y,up){const drop=e.st==='drop'&&e.n>1,u=!drop?.3:e.n===2?.34:e.n===3?.34+.66*(1-max(0,e.tm)/(e.tw||1)):1,r=drop?MAIM.r:16-min(8,up*.2);g.globalAlpha=drop?.24+.3*u:.4;disk(x,y-6,max(5,r*(drop?u:1)),'#050604');if(drop&&e.n>2){g.globalAlpha=.9;circ(x,y-6,r,'#e0602f',1)}g.globalAlpha=1}
