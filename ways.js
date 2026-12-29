// ===== THE WAYS A SKILL CAN GO. From rank 2 on you pick one of two, and it changes what the skill does, not just its numbers =====
// line = what it says on the button, text = what the skill does once it goes that way, cost and cd take the place of the skill's own
const WAY_AT=2;
const flashSay=r=>`With ${btnOf('hit')} as well: Flashover, one strike from the sky, ${pc_(RULES.flash.dmg+RULES.flash.up*r)}.`;
const WAYS={
 arc:{rapid:{name:'Rapid Arcs',line:'Hold it and it spins up into a stream that jumps from one to the next.',text:r=>`Hold ${btnOf('shot')} and lightning runs out of your hands, faster and faster, up to nine bolts a second of ${pc_(RULES.rapid.dmg+RULES.rapid.up*r)}. The faster it runs, the more machines it jumps to. ${flashSay(r)}`},
  power:{name:'Power Arcs',line:'Hold to gather, let go, and it goes through everything in line.',text:r=>`Hold ${btnOf('shot')} to gather, let go to throw it. At full it does ${pc_(RULES.power.dmg[1]+RULES.power.up*r)} to everything in line, stuns, breaks blocks and shields, and leaves two charges. You can hold it through a dodge. ${flashSay(r)}`}},
 storm:{front:{name:'Storm Front',line:'It hunts by itself, for twice as long, in lighter strikes.',text:r=>`A storm that goes after machines by itself for 5 seconds. ${10+2*r} strikes of ${pc_(.5+.08*r)}, and each one leaves a charge.`},
  one:{name:'One Strike',line:'All of it at once, on one spot, a second later.',text:r=>`Mark a spot. A second later everything the storm had comes down on it at once: ${pc_(4.4+.9*r)}, and it sets off every charge in there.`}},
 vent:{cage:{name:'Cage',line:'No round gets in, and blows lose almost half.',text:r=>`Carry the field with you for ${(5+.5*r).toFixed(1)} seconds. No round gets through it, blows do 45% less, and it lashes whatever is nearest for ${pc_(RULES.field.dmg+RULES.field.up*r)} a second.`},
  blow:{name:'Blowout',cd:6,line:'All of it out at once. Sets off every charge around you.',text:r=>`Let everything out at once: ${pc_(1.7+.4*r)} to all machines in ${76+4*r} paces. It throws them back, breaks blocks and sets off every charge.`}},
 well:{press:{name:'Press',line:'Holds them twice as long and crushes them meanwhile.',text:r=>`Throw a core that drags machines into one heap and keeps them there for 4 seconds, crushed for ${pc_(.8+.2*r)} a second.`},
  flip:{name:'Flipped Poles',line:'Pulls them in, then flings them all at the walls.',text:r=>`Throw a core that drags machines in for a second, then flips. They fly apart for ${pc_(1.2+.3*r)} each, and more if they hit something that holds.`}},
 wire:{crew:{name:'Whole Crew',line:'Turns everything close by, for half as long.',text:r=>`Turn up to ${3+r} machines at once. They fight for you for ${4+r} seconds, then burn out and hit what stands next to them for ${pc_(1.2+.3*r)}.`},
  keep:{name:'Keeper',cd:20,line:'One machine, made whole, and it stays yours until it dies.',text:r=>`Turn one machine for good. It is repaired, hits ${50+10*r}% harder and stays with you until something scraps it. You can keep one at a time.`}},
 skip:{stone:{name:'Skipping Stone',line:'Every skip that cuts makes the next one free and harder.',text:r=>`A blink of a dash that cuts for ${pc_(1+.25*r)}. If it cuts something the next one is free and 25% harder, up to five in a row.`},
  after:{name:'Left Behind',line:'Half a second later, the same cut lands again.',text:r=>`A blink of a dash that cuts for ${pc_(1+.25*r)}. Half a second later what you left behind comes down the same line and cuts everything again.`}},
 pinball:{multi:{name:'Loose Ball',line:'Twice the hits, lighter, and each one shifts you up.',text:r=>`Go from machine to machine, ${(3+r)*2} hits of ${pc_((1.5+.25*r)*.62)}. Every hit builds Momentum.`},
  last:{name:'Last Stop',line:'All of it comes down on the last one.',text:r=>`${3+r} hits of ${pc_(1.5+.25*r)} from machine to machine. Then you come down on the last one, ${pc_(.9)} for every hit before it.`}},
 trail:{loop:{name:'Closed Circuit',line:'Draw a ring around them and all of it is struck.',text:r=>`For ${(5+.5*r).toFixed(1)} seconds you leave a live line behind you. Cross your own line and everything inside the ring is struck for ${pc_((.9+.25*r)*2.6)} and stunned.`},
  wake:{name:'Live Wake',line:'The line bites at everything that comes near it.',text:r=>`For ${(4+.5*r).toFixed(1)} seconds you leave a live line behind you. It throws arcs at machines next to it, ${pc_((.9+.25*r)*.4)} each, four times a second.`}},
 slip:{red:{name:'Redline',line:'Third gear all the way, and every kill buys more time.',text:r=>`${(3.5+.5*r).toFixed(1)} seconds of focus that costs no stamina, in third gear from start to end. Every machine you scrap adds a second.`},
  back:{name:'Take It Back',cd:22,line:'When it ends you are back where you began, as whole as you were.',text:r=>`${(3.5+.5*r).toFixed(1)} seconds of focus that costs no stamina. When it ends, or when something would scrap you, you are back where you began with the health you had. Press again to end it early.`}}};
const waysOf=k=>k==='arc'&&!isA('mage')?null:WAYS[k]||null,wayOf=k=>{const p=S.p,w=p.way?.[k];return w&&(p.sk[k]||0)>=WAY_AT&&waysOf(k)?.[w]?w:''},went=(k,w)=>wayOf(k)===w;
const undecided=k=>(S.p.sk[k]||0)>=WAY_AT&&!!waysOf(k)&&!wayOf(k),openWays=()=>Object.keys(S.p.sk).filter(undecided).length; // skills that wait for you to say which way
const costOf=k=>waysOf(k)?.[wayOf(k)]?.cost??SKILLS[k].cost,cdOf=k=>waysOf(k)?.[wayOf(k)]?.cd??SKILLS[k].cd;
const powNow=p=>D.dmg*D.skill*(p.pow||1);

// ---- a Conductor's right button, the two ways ----
// Rapid: the longer you hold it the faster it comes, off one hand and then the other, both held out and steady
function rapidStep(p,dt){const R=RULES.rapid;if(!sparking())return;p.spool=min(1,(p.spool||0)+dt/R.up_);if(p.zt>0)return;want.bolt=0;if(p.sw>=0&&D.w.kind!=='gun')armsDown();const n=p.bn=(p.bn||0)+1,a=p.face,h=boltHand(n%2),t=inLine(R.range),far=1+floor(p.spool*2.4)+rank('longarc');
 p.bq=.5;p.zt=mix(R.every[0],R.every[1],p.spool);hold(p,'boltS',.24);snd('zip');fx.kick(a+PI,.5);
 if(t.e){chain(h,t.e,powNow(p)*(R.dmg+R.up*(rk('arc')||1)),far,{part:t.part,kb:3,tick:1,nc:n%R.charge?1:0},.7);p.pr=min(D.pr,p.pr+R.gain);return}
 bolts.push({P:[h,{x:t.x+rr(-4,4),y:t.y+rr(-4,4),g:1}],t:.13,w:.7,f:1});if(t.i!==undefined)hurtTile(t.i,t.j,.45,1);if(n%2)fx.sparks(t.x,t.y-6,a+PI,2);wet(t.x,t.y)}
// Power: it gathers between your hands for as long as you hold it, and goes when you let go. gath = how much is in there
function powerStep(p,dt){const P=RULES.power;if(p.zt>0)return;const g_=p.gath||0;if(sparking()||g_>0&&g_<P.least){want.bolt=0;if(p.sw>=0&&D.w.kind!=='gun')armsDown();if(!g_)snd('gather');if(g_<1)p.gath=min(1,g_+dt/P.t);else if(p.pr>0&&g_<2){p.gath=min(2,g_+dt/P.over);p.pr=max(0,p.pr-P.drain*dt);if(random()<dt*30)fx.shake(.4+1.6*(g_-1))}p.bw=1;hold(p,'boltP',.2);if(p.gath>=1&&g_<1){snd('full');fx.shake(1.2)}if(p.gath>=2&&g_<2){snd('full');snd('buzz');fx.shake(3)}
  const f=freeHand(),a=palmAt[f===-1?0:1]||handSpot(f??0),b=palmAt[f===null?0:f===-1?0:1]||handSpot(f??-1),q=p.gath,qq=min(q,1),aw=sin(heroQ??p.face)<-.35;if(random()<dt*(8+20*qq+12*max(0,q-1))*(aw?.6:1)){const w=random()*6.3,m=f===null&&random()<.5;fx.arc(p.x+a[0],p.y+a[1],p.x+(m?b[0]:a[0]+cos(w)*(5+8*qq)),p.y+(m?b[1]:a[1]+sin(w)*(5+6*qq)),1)}return}
 if(!g_)return;p.gath=0;p.bw=0;p.zt=mix(.24,P.rest,g_);hold(p,'boltP',p.zt+.08);powerBolt(p,g_)}
// past full it overcharges (q up to 2): further, harder, and it tears up the walls it passes
function powerBolt(p,q0){const P=RULES.power,o=clamp(q0-1,0,1),q=min(1,q0),r=rk('arc')||1,full=q>=1,R=mix(110,P.range,q)+o*P.far,t=inLine(R),b=t.e?atan2(t.e.y-p.y,t.e.x-p.x):p.face,h=boltHand(2),d=powNow(p)*mix(P.dmg[0],P.dmg[1]+P.up*r,q**1.5)*(1+P.boost*o),c=cos(b),s=sin(b),up=t.e?.hi?t.e:null;let len=0,left=full?3+round(o*12):0,hit=null;
 if(!up)while(len<R){const i=floor((p.x+c*len)/T),j=floor((p.y+s*len)/T);if(solid(i,j)){const k=j*W+i;if(hit!==k){hit=k;hurtTile(i,j,full?6+o*20:1.5,1)}if(solid(i,j)||--left<0)break}len+=4}
 const l=up?[up]:S.E.filter(e=>{if(!mean(e))return false;const dx=e.x-p.x,dy=e.y-p.y,al=dx*c+dy*s;return al>0&&al<len+8&&abs(dy*c-dx*s)<FOES[e.k].r+(full?9:5)});if(t.e&&!l.includes(t.e))l.push(t.e);if(!full&&l.length>1){l.sort((x,y)=>gapTo(x,p)-gapTo(y,p));l.length=1+floor(q*2)}
 for(const e of l){hurtFoe(e,d*(e===t.e?1:.8),{from:p,sk:1,steam:1,heavy:q>.6?1:0,kb:mix(14,190,q)*(1+.6*o),stun:full?.9+.5*o:.35*q,tear:.5+.8*q,...(e===t.e?{part:t.part}:{})});if(full&&!e.dead)charge(e);if(onFloor(e))wet(e.x,e.y)}
 const end=up||{x:p.x+c*len,y:p.y+s*len,g:1};bolts.push({P:[h,end],t:.2+.14*q+.12*o,w:1+1.3*q+1.2*o,f:round(1+6*q+4*o)});if(o>0&&!up){for(let k=12;k<len;k+=14)circleTiles(p.x+c*k,p.y+s*k,5+o*11,4+o*16,1);circleTiles(end.x,end.y,12+o*22,10+o*30,1);fx.blast(end.x,end.y-6,round(10+o*14));fx.crater(end.x,end.y,round(8+o*14));if(o>=1){fx.stop(.08);snd('boom')}}if(full){bolts.push({P:[h,...l.slice(0,5),end],t:.24,w:.8,f:2});fx.stop(.06);fx.punch(.03);snd('strike')}
 if(!up)fx.sparks(end.x,end.y-6,b+PI,round(3+9*q));if(!up)wet(end.x,end.y);snd('bolt',q>.5?2:1);fx.shake(.6+4.6*q+5*o);fx.kick(b+PI,1+5*q+4*o);p.vx-=c*(mix(10,180,q)+120*o);p.vy-=s*(mix(10,180,q)+120*o)}
// it burns between your hands until you let it go
// the gathered charge sits between the hands, a little in front of them, and goes where they go. Past full it keeps growing, but not over your face. With your back turned it is drawn before you are, so it shows round you and never over your back
function gathArt(p,behind){const G=isA('mage')&&p.gath||0;if(G<.08||p.over)return;const f=freeHand(),A=palmAt[1]||[0,-14],B=palmAt[0]||A,q=f===null?[(A[0]+B[0])/2,(A[1]+B[1])/2]:f===-1?B:A,fa=heroQ??p.face,away=sin(fa)<-.35,x=p.x+q[0]+cos(fa)*(away?7:3),y=p.y+q[1]+sin(fa)*(away?7:2),r=min(5.4,1.2+2.3*min(G,1)+1.6*max(0,G-1))+(still||G<1?0:floor(clock*22)&1),v=volt();if(!!behind!==away)return;disk(x,y,r+1.4,v.mid);disk(x,y,r,v.pale);disk(x,y,max(.6,r-1.6),v.core)}

// ---- the rest of them. The same as CAST in class.js, one for each way that needs more than a number changed ----
// turn a machine: how long, and what it does to its neighbours when it burns out
function turnOver(e,t,wr){e.ally=t;e.wr=wr;e.st='walk';e.stun=.45;e.op=0;e.wait=.2;e.hold=false;e.vol=e.vn=e.vp=0;fx.ring(e.x,e.y,22,volt().mid);for(let k=0;k<7;k++)fx.arc(e.x+rr(-8,8),e.y-rr(0,30),e.x+rr(-8,8),e.y-rr(0,30),1);fx.num(e.x,e.y-40,'Turned',volt().pale)}
const FORKS={
 storm:{front(p,r){const[x,y]=skyAt(RULES.storm.range),n=10+2*r;devs().push({k:'storm',front:1,x,y,t:5.2,n,every:5/n,cd:.3,R:RULES.storm.r,d:powNow(p)*(.5+.08*r)});hold(p,'sky',.6);upward(castHand());snd('call')},
  one(p,r){const[x,y]=skyAt(RULES.storm.range);devs().push({k:'one',x,y,t:1,R:44,d:powNow(p)*(4.4+.9*r)});hold(p,'sky',.7);upward(castHand());snd('call')}},
 vent:{cage(p,r,a,d){CAST.vent(p,r,a,d);const o=S.dev.find(q=>q.k==='field');o.cage=1;o.t=5+.5*r},
  blow(p,r,a,d){const R=76+4*r;hold(p,'burst',.4);fx.ring(p.x,p.y,R,volt().pale);fx.blast(p.x,p.y-10,30);fx.shake(8);fx.stop(.07);fx.punch(.04);snd('strike',2);circleTiles(p.x,p.y,R*.5,3,1);S.shots=S.shots.filter(s=>!s.foe||hypot(s.x-p.x,s.y-p.y)>R);
   const l=S.E.filter(e=>mean(e)&&gapTo(e,p)<R+FOES[e.k].r);for(let q=0;q<12;q++){const b=q/12*6.3;bolts.push({P:[{x:p.x,y:p.y-12,g:1},{x:p.x+cos(b)*R,y:p.y+sin(b)*R*.8,g:1}],t:.24,w:.9,f:1})}for(const e of l){const had=e.vol>0;hurtFoe(e,d*(1.7+.4*r),{from:p,sk:1,set:had?1:0,steam:1,heavy:1,kb:300,stun:.5,tear:.7});if(had&&e.vol>0)setOff(e)}}},
 well:{press(p,r,a,d){CAST.well(p,r,a,d);Object.assign(S.dev[S.dev.length-1],{press:.3,t:4.1,R:78+5*r,d:powNow(p)*(.8+.2*r)})},flip(p,r,a,d){CAST.well(p,r,a,d);Object.assign(S.dev[S.dev.length-1],{flip:1,t:1.15,d:powNow(p)*(1.2+.3*r)})}},
 wire:{crew(p,r){const t=seek(140,e=>!FOES[e.k].boss),l=S.E.filter(e=>mean(e)&&!FOES[e.k].boss&&(e===t||gapTo(e,t)<110&&sees(t,e))).sort((x,y)=>gapTo(x,t)-gapTo(y,t)).slice(0,3+r);for(const e of l){turnOver(e,(4+r)*(e.el?.6:1),powNow(p)*(1.2+.3*r));bolts.push({P:[castHand(),e],t:.4,w:.9,f:1})}hold(p,'palm',.55);snd('rewire')},
  keep(p,r){for(const e of S.E)if(e.kept)e.ally=.01;const e=seek(140,q=>!FOES[q.k].boss&&!q.kept);if(!e)return;turnOver(e,1e6,powNow(p)*(RULES.wire.blast+RULES.wire.up*r));e.kept=1+.5+.1*r;e.hp=e.mx;e.lost='';bolts.push({P:[castHand(),e],t:.5,w:1.6,f:3});hold(p,'palm',.6);snd('rewire')}},
 skip:{stone(p,r,a,d){const n=p.stT>0?p.stone||0:0;CAST.skip(p,r,a,d*(1+.25*n));doing.stone=n},
  after(p,r,a,d){const b=p.mA??a;devs().push({k:'left',own:1,x:p.x,y:p.y,a:b,t:.5,d:d*(1+.25*r)});for(let k=0;k<2;k++)ghosts.push({x:p.x,y:p.y,t:.5,f:cos(heroQ??p.face)<0,d:facing(heroQ??p.face),n:floor(mine*24)%WALK});CAST.skip(p,r,a,d)}},
 pinball:{multi(p,r,a,d){CAST.pinball(p,r,a,d);Object.assign(doing,{left:(3+r)*2,d:d*(1.5+.25*r)*.62,shift:1})},last(p,r,a,d){CAST.pinball(p,r,a,d);doing.end=1}},
 trail:{loop(p,r,a,d){CAST.trail(p,r,a,d);const o=S.dev[S.dev.length-1];p.burn=5+.5*r;o.t=p.burn+4;o.loop=1},wake(p,r,a,d){CAST.trail(p,r,a,d);Object.assign(S.dev[S.dev.length-1],{wake:1,cd:.3})}},
 slip:{red(p,r,a,d){CAST.slip(p,r,a,d);p.slipM=p.slip;p.mom=1},back(p,r,a,d){p.back={x:p.x,y:p.y,hp:p.hp,z:S.zone,b:S.boss};CAST.slip(p,r,a,d);for(let k=0;k<2;k++)ghosts.push({x:p.x,y:p.y,t:.6,f:cos(heroQ??p.face)<0,d:facing(heroQ??p.face),n:0})}}};
// ---- what they leave on the field ----
Object.assign(DEV,{
 one(o,dt){o.t-=dt;o.u=1-max(0,o.t);if(random()<dt*50*o.u){const a=random()*6.3,q=o.R*rr(.3,1);fx.arc(o.x+cos(a)*q,o.y+sin(a)*q*.8,o.x+rr(-5,5),o.y-rr(4,30)*o.u,1)}if(o.t>0)return true;
  strikeAt(o.x,o.y,o.R,o.d,{stun:1.2,kb:150,heavy:1,set:1,tear:.9},1);circleTiles(o.x,o.y,o.R*.7,6,1);fx.crater(o.x,o.y+2,19);fx.dust(o.x,o.y,18);fx.shake(10);fx.stop(.09);fx.punch(.05);snd('boom');return false},
 // what you left behind comes after you, down the same line
 left(o,dt){if((o.t-=dt)>0)return true;const p=S.p,c=cos(o.a),s=sin(o.a);let L=0;while(L<78&&!solid(floor((o.x+c*L)/T),floor((o.y+s*L)/T)))L+=4;for(let k=0;k<6;k++)ghosts.push({x:o.x+c*L*k/5,y:o.y+s*L*k/5,t:.12+k*.02,f:c<0,d:facing(o.a),n:k*2%WALK});let n=0;
  for(const e of S.E){const dx=e.x-o.x,dy=e.y-o.y,al=dx*c+dy*s;if(!mean(e)||al<-8||al>L+10||abs(dy*c-dx*s)>FOES[e.k].r+10)continue;n++;slit(e,o.a,30);hurtFoe(e,o.d,{from:{x:o.x,y:o.y},me:1,sk:1,heavy:1,tear:1.3,stun:.35})}snd(n?'slice':'dash',n);if(n){fx.stop(.04);fx.shake(3)}return false},
 // third gear: the same hit again, from the other side
 again(o,dt){if((o.t-=dt)>0)return true;const e=o.e,p=S.p;if(e.dead||!aimable(e))return false;const a=atan2(p.y-e.y,p.x-e.x)+PI+rr(-.5,.5),x=e.x+cos(a)*15,y=e.y+sin(a)*13;ghosts.push({x,y,t:.2,f:cos(a+PI)<0,d:facing(a+PI),n:floor(mine*24)%WALK});slit(e,a,16);hurtFoe(e,o.d,{from:{x,y},me:1,sk:1,echo:1,tear:.5});return false}});

// ---- the Runner: three gears ----
const momGear=()=>{const p=S.p,k=1-tr('shift')/100,M=RULES.mom.at.map(a=>a*k);return!isA('runner')?0:p.slip>0&&went('slip','red')?3:(p.mom||0)>=M[2]?3:p.mom>=M[1]?2:p.mom>=M[0]?1:0};
const shiftUp=n=>{const p=S.p;p.mom=min(1,(p.mom||0)+n)};
const flow=()=>isA('runner')?.45+1.75*(S.p.mom||0):1; // speed is what charges a Runner
function momStep(dt,m){const p=S.p,R=RULES.mom,was=p.gr||0;if(p.slip>0&&went('slip','red'))p.mom=1;else if(m>.2&&!(p.fx>0)&&!(p.kt>0)&&!(p.gd>0))shiftUp(dt/R.up*(p.run>0?1.7:1));else if(!(p.sw>=0)&&!doing&&!(p.dash>0))p.mom=max(0,(p.mom||0)-dt/R.down*(1-.25*rank('feet')));
 p.stT=max(0,(p.stT||0)-dt);const n=p.gr=momGear();if(n>was){snd('shift',n);if(n>2)overtaken()}if(n>2&&m>.2&&(p.tgT=(p.tgT||0)-dt)<=0){p.tgT=.06;fx.ghost(p)}
 if(p.dash>0&&n>1)for(const e of S.E)if(mean(e)&&gapTo(e,p)<FOES[e.k].r+9&&e.dby!==p.dashN){e.dby=p.dashN;hurtFoe(e,D.dmg*D.melK*(R.drive+.5*rank('driveby')),{from:p,sk:1,tear:1.2});slit(e,p.da,18);snd('hit')}
 if(p.back&&!(p.slip>0))takeBack()}
// it swung, and you were already gone
function cleanMiss(e){const p=S.p;if(!isA('runner')||p.missN===p.dashN||p.dash<PACE.roll.t-.22)return;p.missN=p.dashN;shiftUp(RULES.mom.miss);p.sta=min(D.sta,p.sta+PACE.roll.cost*D.roll);p.dw=0;if(tr('fly'))p.pr=min(D.pr,p.pr+tr('fly'));fx.num(p.x,p.y-46,'Clean miss','#ffb27a');snd('draw_');fx.stop(.05);if(!still)fx.slow(.28);
 if(FOES[e?.k]&&!e.dead){e.op=max(e.op||0,FOES[e.k].boss?1:1.4);if(!FOES[e.k].boss)e.stun=max(e.stun||0,.8)}}
// back to where you were when it began
function takeBack(){const p=S.p,b=p.back;p.back=null;if(!b||b.z!==S.zone)return;if(b.b===S.boss&&!blocked(b.x,b.y,4)){for(let k=0;k<9;k++)ghosts.push({x:mix(p.x,b.x,k/8),y:mix(p.y,b.y,k/8),t:.1+k*.025,f:cos(heroQ??p.face)<0,d:facing(heroQ??p.face),n:(24-k*2)%WALK});p.x=b.x;p.y=b.y;p.ux=p.uy=p.vx=p.vy=0}p.hp=max(p.hp,b.hp);p.inv_t=max(p.inv_t,.6);p.fx=0;fx.puff(p.x,p.y-8,5);snd('uncloak')}
// did the line you leave just cross itself?
function closeRing(o,p){const P=o.P,n=P.length;if(n<10)return;const[ax,ay]=P[n-2],[bx,by]=P[n-1],side=(x0,y0,x1,y1,x,y)=>(x1-x0)*(y-y0)-(y1-y0)*(x-x0);
 for(let i=0;i<n-8;i++){const[cx,cy]=P[i],[dx,dy]=P[i+1];if(hypot(dx-cx,dy-cy)>16||side(ax,ay,bx,by,cx,cy)*side(ax,ay,bx,by,dx,dy)>0||side(cx,cy,dx,dy,ax,ay)*side(cx,cy,dx,dy,bx,by)>0)continue;const Q=P.slice(i);let A=0,X=0,Y=0;Q.forEach((q,k)=>{const z=Q[(k+1)%Q.length];A+=q[0]*z[1]-z[0]*q[1];X+=q[0]/Q.length;Y+=q[1]/Q.length});if(abs(A)<700)return;
  const inn=e=>{let on=false;for(let k=0,j=Q.length-1;k<Q.length;j=k++){const[x0,y0]=Q[k],[x1,y1]=Q[j];if(y0>e.y!==y1>e.y&&e.x<(x1-x0)*(e.y-y0)/(y1-y0)+x0)on=!on}return on},l=S.E.filter(e=>mean(e)&&inn(e));
  for(let k=0;k<Q.length;k+=2)fx.arc(Q[k][0],Q[k][1],X+rr(-12,12),Y+rr(-10,10),1);for(const e of l.slice(0,7))strikeAt(e.x,e.y,9,o.d*2.6,{stun:1,heavy:1,tear:.8});if(!l.length)strikeAt(X,Y,9,o.d,{});fx.shake(l.length?7:3);if(l.length){fx.stop(.06);fx.punch(.03)}snd('strike',l.length>1?2:1);P.splice(i+1);P.push([p.x,p.y+3,3.4]);return}}

// ===== GUNNER, DUELIST, JUGGERNAUT, GHOST =====
Object.assign(WAYS,{
 lance:{nail:{name:'Nailed Down',line:'Three spikes at once, lighter, and what they hit stays put.',text:r=>`Fire three steel spikes in a fan, ${pc_(1.1+.28*r)} each. What they hit is nailed to the spot for ${(1.2+.1*r).toFixed(1)} seconds.`},
  long:{name:'Long Spike',cd:2.4,line:'Brace for half a second, then it goes through all of it, walls too.',text:r=>`Brace for half a second, then a spike goes through every machine and up to ${5+2*r} blocks for ${pc_(4+r)}. Tears limbs.`}},
 dump:{belt:{name:'Belt Fed',line:'Twice as long, faster and faster, but you walk at half speed.',text:r=>`For ${(2.2+.3*r).toFixed(1)} seconds every gun you carry fires for free, faster the longer it runs, up to five times as fast. You walk at half speed.`},
  walk:{name:'Walk It In',line:'Nothing slows you down, and every kill buys more time.',text:r=>`For ${(1.1+.15*r).toFixed(1)} seconds every gun you carry fires three times as fast for free, and shooting doesn't slow you down. Every machine you scrap adds half a second.`}},
 turret:{pair:{name:'Crew of Two',line:'Two smaller ones that cover both sides.',text:r=>`Set down two guns, one to each side. For ${9+2*r} seconds they shoot whatever is nearest, ${pc_(.26+.06*r)} a round each.`},
  post:{name:'Mortar Post',line:'It lobs shells over walls instead of shooting.',text:r=>`Set down a small mortar. For ${12+2*r} seconds it drops a shell on the nearest machine every second and a half, ${pc_(1.2+.3*r)} to all around it, over walls as well.`}},
 mortar:{cluster:{name:'Cluster Shell',line:'It bursts into five more.',text:r=>`Lob a shell that bursts for ${pc_((2.8+.7*r)*.7)}, then into five smaller ones around it, ${pc_((2.8+.7*r)*.3)} each.`},
  live:{name:'Live Shell',line:'The ground stays live where it lands.',text:r=>`Lob a shell that bursts for ${pc_(2.8+.7*r)} and leaves the ground live for 5 seconds, ${pc_(.7+.2*r)} a second to whatever stands there.`}},
 dashcut:{again:{name:'There and Back',line:'Through them, and through them again to where you stood.',text:r=>`Go straight through everything in front of you and back again. Every machine is cut twice, ${pc_((2.2+.5*r)*.75)} each time. Nothing can touch you on the way.`},
  iai:{name:'One Cut',cd:3.4,line:'Stand still for a breath. Then one cut that takes limbs off.',text:r=>`Hold your blade for a breath, then go through everything ahead for ${pc_(3.8+.9*r)} and take limbs off. A blow that finds you while you wait is parried, and the cut hits half again as hard.`}},
 hurlblade:{leash:{name:'On a Leash',cd:8,line:'It circles you for five seconds while you fight.',text:r=>`Your weapon circles you for 5 seconds and cuts whatever comes near for ${pc_((.6+.15*r)*.8)} a pass. You fight on with what you have left.`},
  nail:{name:'Pinned',line:'It stays in the first one it hits. Press again and you are there.',text:r=>`Throw your weapon into a machine. It stays there, holds it and bleeds it for up to 4 seconds. Press again to be there at once, tear it out and do ${pc_(2+.45*r)}.`}},
 whirl:{pull:{name:'Undertow',line:'It drags them in while you spin.',text:r=>`Spin for ${(1.5+.15*r).toFixed(1)} seconds and drag in everything close by. ${pc_(.75+.15*r)} damage, six times a second.`},
  wall:{name:'Wall of Steel',line:'Rounds bounce off it, and you walk at full speed.',text:r=>`Spin for ${(1.8+.2*r).toFixed(1)} seconds at a full walk. Every round that reaches you goes back out. ${pc_((.75+.15*r)*.8)} damage, six times a second.`}},
 over:{blood:{name:'Blood Price',cost:0,line:'Costs health instead of energy. Every cut gives some back.',text:r=>`Give up 15% of your health. For ${5+r} seconds you do ${40+5*r}% more damage, everything is faster, and every hit by hand gives back 1.5% of your health.`},
  calm:{name:'Dead Calm',line:'Swings cost nothing. A parry or a close dodge keeps it going.',text:r=>`For ${5+r} seconds: ${25+5*r}% more damage, faster attacks, faster legs, and swings cost no stamina. Every parry, and every dodge through a blow, adds a second and a half.`}},
 drop:{fault:{name:'Fault Line',line:'A crack runs out ahead of you and breaks what stands on it.',text:r=>`Slam the ground for ${pc_((2.3+.6*r)*.7)}. A crack runs ${170+10*r} paces ahead, throws up everything on it for ${pc_(1.7+.45*r)} and opens blocks.`},
  after:{name:'Aftershocks',line:'It hits three times, wider each time.',text:r=>`Slam the ground: ${pc_((2.3+.6*r)*.75)}, stuns, and flattens blocks. Then twice more, each time wider, ${pc_((2.3+.6*r)*.5)} each.`}},
 rush:{freight:{name:'Freight',line:'Twice as far, and concrete does not stop you.',text:r=>`Put your shoulder down and run, twice as far. You go through concrete and carry machines with you until something holds, then ${pc_(1.6+.45*r)} and a stun.`},
  ram:{name:'Short Fuse',cd:3,line:'A short one that loads your Payback.',text:r=>`A short, hard shove for ${pc_((1.6+.45*r)*.8)} that loads Payback with ${20+4*r}% of your health. Your next swing lets it out.`}},
 haul:{club:{name:'Use It as a Club',line:'Swing it round you three times, then let go.',text:r=>`Pick up the nearest machine and swing it round you three times, ${pc_(.9+.25*r)} to everything it hits, then throw it for ${pc_(2+.5*r)}.`},
  shield:{name:'Meat Shield',cd:7,line:'Hold it in front of you. It takes the hits.',text:r=>`Pick up the nearest machine and hold it in front of you for ${(3+.4*r).toFixed(1)} seconds. It takes 85% of what is meant for you. Press again to throw it for ${pc_(2+.5*r)}.`}},
 digin:{fort:{name:'Walking Fort',line:'You can walk while you are dug in.',text:r=>`For ${5+r} seconds you take half the damage and nothing moves you, and you can still walk. Then all of what you soaked goes back out.`},
  back:{name:'Return to Sender',line:'Rounds bounce off you, and so do blows.',text:r=>`For ${5+r} seconds you take 60% less damage. Rounds go back where they came from, and whoever hits you takes ${pc_(.8+.2*r)} and reels. Then all of what you soaked goes back out.`}},
 camo:{still:{name:'Dead Air',line:'Standing still costs nothing.',text:r=>`Bend the light around you. It costs nothing while you stand still and ${(9-.8*r).toFixed(1)} energy a second while you move. Your first hit out of it does ${pc_(2.5+.25*r)}.`},
  blink:{name:'Out and In',line:'Short, but a kill puts you right back in.',text:r=>`Bend the light around you for ${(2.4+.3*r).toFixed(1)} seconds. Your first hit out of it does ${pc_(2.5+.25*r)}, and if it scraps the machine you are gone again at once, for free.`}},
 decoy:{trade:{name:'Trade Places',line:'Press again and you swap with it.',text:r=>`Leave a copy of yourself standing there for 8 seconds or ${3+r} hits. Press again to trade places with it, as often as you like. When it goes, it takes their eyes with it.`},
  rig:{name:'Rigged',line:'It blows up when it goes. Press again to do it now.',text:r=>`Leave a copy of yourself standing there for 6 seconds or ${3+r} hits. When it goes it blows up for ${pc_(2.4+.6*r)}. Press again to set it off.`}},
 behind:{chain:{name:'And You',line:'A kill takes you straight to the next one.',text:r=>`Be behind it. Then ${pc_(2.4+.5*r)} in its back. If that scraps it you are behind the next one, up to ${2+r} times.`},
  deep:{name:'Reach In',line:'Harder, and an arm comes off with it.',text:r=>`Be behind it. Then ${pc_((2.4+.5*r)*1.4)} in its back, and one of its arms comes away in your hand.`}},
 chaff:{cross:{name:'Crossfire',line:'Blind in there, they hit each other.',text:r=>`Throw a can that fills the air with foil for ${5+r} seconds. Machines inside it are blind and swing at each other, ${pc_(.8+.2*r)} twice a second.`},
  carry:{name:'Carry It',line:'The cloud goes where you go.',text:r=>`Break the can on yourself. The foil stays around you for ${4+r} seconds. Nothing in it can see or shoot, and you can walk it right through them.`}}});

// ---- shared pieces ----
// a steel spike along a: through every machine and so many blocks
function spikeOut(p,a,d,reach,left,o={}){const L=aimLock(),H=!o.off&&L?.e.hi&&gapTo(L.e,p)<reach+15&&sees(p,L.e)?L:null,c=cos(a),s=sin(a),hit=new Set;if(H){hurtFoe(H.e,d,{from:p,sk:1,heavy:1,tear:1.5});const X=(H.tx??H.e.x)-p.x,Y=H.e.y-H.z-p.y+GUNZ;fx.spike(p.x,p.y,atan2(Y,X),hypot(X,Y)+12);return}
 let len=0;while(len<reach){const i=floor((p.x+c*len)/T),j=floor((p.y+s*len)/T);if(solid(i,j)&&!hit.has(j*W+i)){hit.add(j*W+i);const m=hurtTile(i,j,o.demo||4,1);left--;if(solid(i,j)||left<0||m===HULL)break}len+=4}
 for(const e of S.E){const dx=e.x-p.x,dy=e.y-p.y,al=dx*c+dy*s;if(mean(e)&&al>0&&al<len+8&&abs(dy*c-dx*s)<FOES[e.k].r+7){hurtFoe(e,d,{from:p,sk:1,kb:o.kb??60,heavy:1,tear:1.5,stun:o.stun||0});if(o.stun)e.slw=max(e.slw||0,1.6)}}fx.spike(p.x,p.y,a,len);fx.muzzle(p.x+c*16,p.y-GUNZ+s*16,a,1)}
// rounds that come this close go back out the way they came
function turnShots(x,y,R,d){let n=0;for(const s of S.shots)if(s.foe&&hypot(s.x-x,s.y-y)<R){const v=max(260,hypot(s.vx,s.vy)*1.2),a=atan2(-s.vy,-s.vx)+rr(-.12,.12);Object.assign(s,{foe:0,vx:cos(a)*v,vy:sin(a)*v,d,life:1,pc:0,ghost:0,kb:60,D:0,id:++shotId});fx.sparks(s.x,s.y-GUNZ,a,4);n++}if(n)snd('clank');return n}
const dumpRate=()=>{const p=S.p;return went('dump','belt')?2.2+2.8*(1-p.dump/(p.dumpM||1)):3};
// what goes with a skill that is written out in sim.js, right after it
const TAILS={mortar:{cluster(p,r){const b=S.booms[S.booms.length-1];b.split=b.d*.3;b.d*=.7},live(p,r){S.booms[S.booms.length-1].live=powNow(p)*(.7+.2*r)}},
 over:{blood(p,r){p.hp=max(1,p.hp-D.hp*.15);fx.blood(p.x,p.y,random()*6,26,16)}}};
function shellAfter(b){if(b.split)for(let k=0;k<5;k++){const a=k/5*6.283+.4,q=rr(28,42);S.booms.push({x:b.x+cos(a)*q,y:b.y+sin(a)*q*.85,sx:b.x,sy:b.y,t:.36+k*.05,t0:.36+k*.05,r:21,d:b.split,b:2,mine:1,sk:1})}if(b.live)cloud(b.x,b.y,34,5,b.live,0)}
// a blow that found nothing because you were in the middle of a dodge
function slipped(by){const p=S.p;if(p.ov>0&&went('over','calm')&&p.calmN!==p.dashN){p.calmN=p.dashN;p.ov+=1.5;fx.num(p.x,p.y-46,'Longer','#ffb35c')}cleanMiss(by)}
const onCatch=()=>{const p=S.p;if(tr('pulse'))p.pr=min(D.pr,p.pr+tr('pulse'));if(p.ov>0&&went('over','calm')){p.ov+=1.5;fx.num(p.x,p.y-46,'Longer','#ffb35c')}};
// the machine you hold in front of you
let shieldE=null; // {e, t, d}
const shielded=()=>!!shieldE&&!shieldE.e.dead;
function shieldStep(dt){const q=shieldE,p=S.p;if(!q)return;const e=q.e;if(e.dead||p.over){e.up=0;shieldE=null;return}q.t-=dt;const c=cos(p.face),s=sin(p.face),k=min(1,dt*20);e.x+=(p.x+c*13-e.x)*k;e.y+=(p.y+s*10+.6-e.y)*k;e.up=5;e.vx=e.vy=0;e.stun=max(e.stun,.3);e.dir=p.face;if(q.t<=0||rip||cut)throwIt()}
function throwIt(){const q=shieldE,p=S.p;shieldE=null;if(!q||q.e.dead)return;const e=q.e,[x1,y1]=ground(130),n=hypot(x1-p.x,y1-p.y),a=n<24?p.face:atan2(y1-p.y,x1-p.x);devs().push({k:'thrown',own:1,e,x:p.x,y:p.y,a,n:max(60,n),u:0,go:0,z:12,low:1,d:q.d,spin:0});hold(p,'toss',.36);fx.kick(a,4);snd('whoosh');snd('toss')}
const stuckIn=()=>devs().find(o=>o.k==='blade'&&o.in_&&!o.in_.dead);
// a second press while the first is still going. true = that was all of it
function pressAgain(k){const p=S.p;
 if(k==='haul'&&shieldE){throwIt();return true}
 if(k==='hurlblade'){const o=stuckIn();if(!o)return false;const e=o.in_,r=rk('hurlblade'),R=FOES[e.k].r+13,a=atan2(e.y-p.y,e.x-p.x);let x=e.x-cos(a)*R,y=e.y-sin(a)*R;if(blocked(x,y,4.5)){x=p.x;y=p.y}for(let q=0;q<7;q++)ghosts.push({x:mix(p.x,x,q/7),y:mix(p.y,y,q/7),t:.1+q*.02,f:cos(a)<0,d:facing(a),n:q*2%WALK});p.x=x;p.y=y;p.ux=p.uy=0;p.inv_t=max(p.inv_t,.4);recall(1);take({k:'behind',T:.42,e,a,d:powNow(p)*(2+.45*r)});snd('dash');return true}
 const o=lures[0];if(k==='decoy'&&o){if(went(k,'rig')){o.t=0;return true}if(went(k,'trade')){if(o.trT>mine||blocked(o.x,o.y,4))return true;o.trT=mine+.4;const x=p.x,y=p.y;p.x=o.x;p.y=o.y;o.x=x;o.y=y;p.ux=p.uy=0;p.veil=max(p.veil||0,.5);p.inv_t=max(p.inv_t,.3);fx.puff(p.x,p.y-8,4);fx.puff(x,y-8,4);snd('cloak');return true}}
 return false}
// what the four rules above need every tick, and on every hit
function wayStep(dt){const p=S.p;shieldStep(dt);if(p.dig>0&&went('digin','back'))turnShots(p.x,p.y,19,D.dmg*2);if(p.camo&&went('camo','blink')&&(p.camoT=(p.camoT??1)-dt)<=0)uncloak()}
function wayLanded(e,d,o,hand){const p=S.p;if(p.ov>0&&hand&&went('over','blood'))p.hp=min(D.hp,p.hp+D.hp*.015);if(e.hp<=0){if(p.dump>0&&went('dump','walk'))p.dump=min(3,p.dump+.5);if((o.un||p.amb>0)&&went('camo','blink')&&!p.camo){p.camo=1;p.camoT=2.4+.3*rk('camo');p.amb=0;hold(p,'cloak',.2);snd('cloak')}}}
// it hit you while you were dug in
function payBlow(by){const p=S.p;if(!(p.dig>0)||!went('digin','back')||!FOES[by.k]||FOES[by.k].giant)return;hurtFoe(by,powNow(p)*(.8+.2*rk('digin')),{from:p,sk:1,heavy:1,kb:150,stun:.6});snd('clank')}

Object.assign(FORKS,{
 lance:{nail(p,r,a,d){for(const q of[0,-.2,.2])spikeOut(p,a+q,d*(1.1+.28*r),150,2+r,{off:q,stun:1.2+.1*r,kb:10});fx.shake(5);fx.kick(a+PI,5);fx.stop(.05);snd('lance');p.vx-=cos(a)*110;p.vy-=sin(a)*110;hold(p,'palm',.3)},
  long(p,r,a,d){take({k:'spike',T:.86,free:1,slow:.22,d:d*(4+r),n_:5+2*r});snd('railup')}},
 dump:{belt(p,r){CAST.dump(p,r);p.dump=p.dumpM=2.2+.3*r}},
 turret:{pair(p,r,a,d){for(const q of[-1,1]){CAST.turret(p,r,a+q*1.1,d);const o=S.dev[S.dev.length-1];o.t=9+2*r;o.d=d*(.26+.06*r);o.a=a}},post(p,r,a,d){CAST.turret(p,r,a,d);const o=S.dev[S.dev.length-1];o.lob=1;o.cd=.7;o.d=d*(1.2+.3*r)}},
 dashcut:{again(p,r,a,d){take({k:'twice',T:.78,a,x0:p.x,y0:p.y,v:82/.16,got:[],d:d*(2.2+.5*r)*.75});p.inv_t=max(p.inv_t,.66);snd('dash');snd('draw_');fx.dust(p.x,p.y+3,8)},
  iai(p,r,a,d){take({k:'iai',T:.98,a,v:128/.16,got:[],d:d*(3.8+.9*r)});snd('servo')}},
 hurlblade:{leash(p,r,a,d){CAST.hurlblade(p,r,a,d);const o=S.dev[S.dev.length-1];o.orb=1;o.d*=.8;o.a=a},nail(p,r,a,d){CAST.hurlblade(p,r,a,d);S.dev[S.dev.length-1].nail=1}},
 whirl:{pull(p,r,a,d){CAST.whirl(p,r,a,d);doing.T=1.5+.15*r;doing.pull=1},wall(p,r,a,d){CAST.whirl(p,r,a,d);Object.assign(doing,{T:1.8+.2*r,slow:1.1,wall:1,d:doing.d*.8})}},
 rush:{freight(p,r,a,d){CAST.rush(p,r,a,d);doing.T=1.8;doing.far=1},ram(p,r,a,d){CAST.rush(p,r,a,d);doing.T=.4;doing.d*=.8;p.pay=min(D.hp*RULES.pay.cap,(p.pay||0)+D.hp*(.2+.04*r));p.paT=6}},
 haul:{club(p,r,a,d){CAST.haul(p,r,a,d);if(doing.e){doing.k='club';doing.T=1.36;doing.hit=d*(.9+.25*r);doing.a0=atan2(doing.e.y-p.y,doing.e.x-p.x)}},shield(p,r,a,d){CAST.haul(p,r,a,d);const e=doing.e;if(!e)return;shieldE={e,t:3+.4*r,d:doing.d};doing=null;hold(p,'palm',.3)}},
 camo:{blink(p,r){CAST.camo(p,r);p.camoT=2.4+.3*r}},
 decoy:{trade(p,r){CAST.decoy(p,r);S.dev[S.dev.length-1].t=8},rig(p,r){CAST.decoy(p,r);S.dev[S.dev.length-1].boom=powNow(p)*(2.4+.6*r)}},
 behind:{chain(p,r,a,d){CAST.behind(p,r,a,d);doing.more=1+r},deep(p,r,a,d){CAST.behind(p,r,a,d);doing.d*=1.4;doing.T=.66;doing.deep=1}},
 chaff:{cross(p,r){CAST.chaff(p,r);Object.assign(S.dev[S.dev.length-1],{cross:powNow(p)*(.8+.2*r),cd:.4})},carry(p,r){CAST.chaff(p,r);Object.assign(S.dev[S.dev.length-1],{x1:p.x,y1:p.y,carry:1,own:1,t:4+r})}}});

// ---- moves that carry you ----
Object.assign(DO,{
 spike(o,p,dt){if(o.t<.5){if(random()<dt*40)fx.sparks(p.x+cos(p.face)*9,p.y-GUNZ+sin(p.face)*8,p.face+PI+rr(-.6,.6),1);return}if(o.cut)return;o.cut=1;spikeOut(p,p.face,o.d,260,o.n_,{demo:9,kb:200});fx.shake(10);fx.kick(p.face+PI,9);fx.stop(.09);fx.punch(.045);snd('lance');snd('boom');fx.dust(p.x,p.y+4,10);p.vx-=cos(p.face)*240;p.vy-=sin(p.face)*240},
 // out, a breath, and home. The cuts open once you are back
 twice(o,p,dt){const go_=(a,l)=>{p.face=a;const g_={got:l};through(p,a,o.v*dt,g_,11);fx.ghost(p)};if(o.t<=.16+dt)go_(o.a,o.got);else if(o.t>.3&&!o.home){const a=atan2(o.y0-p.y,o.x0-p.x),q=hypot(o.x0-p.x,o.y0-p.y);if(!o.b)o.b=[],snd('dash');if(q>o.v*dt&&o.t<.52)go_(a,o.b);else{o.home=1;o.t1=o.t}}
  else if(o.home&&!o.cut&&o.t>o.t1+.08){o.cut=1;const all=[...new Set([...o.got,...o.b])].filter(e=>!e.dead);if(all.length){fx.stop(.09);fx.shake(5);fx.punch(.03);snd('slice',all.length);snd('flesh')}for(const e of all){slit(e,o.a,30);hurtFoe(e,o.d,{from:p,sk:1,heavy:1,tear:1.5,stun:.4});if(!e.dead){slit(e,o.a+1.3,30);hurtFoe(e,o.d,{from:p,sk:1,tear:1.5})}}}},
 // one breath, one cut
 iai(o,p,dt){if(o.t<.44){if(aim.on)o.a=aimAngle(p);p.face=o.a;return}if(!o.go){o.go=1;p.inv_t=max(p.inv_t,.34);snd('dash');snd('draw_');fx.dust(p.x,p.y+3,12);if(o.hot)fx.num(p.x,p.y-46,'Drawn','#ffb35c')}if(o.t<=.6+dt){p.face=o.a;through(p,o.a,o.v*dt,o,13);fx.ghost(p)}else if(!o.cut&&o.t>.76){o.cut=1;if(o.got.length){fx.stop(.14);fx.shake(8);fx.punch(.05);if(!still)fx.slow(.3);snd('slice',5);snd('flesh')}for(const e of o.got)if(!e.dead){slit(e,o.a,46);hurtFoe(e,o.d*(o.hot?1.5:1),{from:p,sk:1,heavy:1,tear:4.5,stun:.8})}}},
 // round and round, and off it goes
 club(o,p,dt){const e=o.e;if(!e||e.dead){if(e)e.up=0;o.t=o.T;return}const u=clamp((o.t-.16)/.96,0,1);if(o.t<.16){p.face=o.a0}else if(!o.gone)p.face=o.a0+u*PI*6;const c=cos(p.face),s=sin(p.face),k=min(1,dt*30);if(!o.gone){e.stun=max(e.stun,.4);e.vx=e.vy=0;e.x+=(p.x+c*(16+9*min(1,u*6))-e.x)*k;e.y+=(p.y+s*(13+7*min(1,u*6))+.4-e.y)*k;e.up=8;if(u>0&&(o.beat=(o.beat||0)-dt)<=0){o.beat=.15;snd('whoosh');circleTiles(e.x,e.y,13,2.5,1);let n=0;for(const q of S.E)if(q!==e&&mean(q)&&gapTo(q,p)<50+FOES[q.k].r&&abs(angDiff(atan2(q.y-p.y,q.x-p.x),p.face))<1.3){hurtFoe(q,o.hit,{from:p,sk:1,heavy:1,kb:170,stun:.4});n++}if(n){hurtFoe(e,o.hit*.3,{me:1,sk:1,tear:1.2});fx.stop(.04);fx.shake(5);snd('slam');snd('flesh')}}}
  if(u>=1&&!o.gone){o.gone=1;const a=aim.on?aimAngle(p):p.face;p.face=a;devs().push({k:'thrown',own:1,low:1,e,x:e.x,y:e.y,a,n:130,u:0,go:0,z:8,d:o.d,spin:0});fx.kick(a,5);snd('whoosh');snd('toss')}}});
Object.assign(DEV,{
 // the crack from a Drop Hammer
 fault(o,dt){o.t=(o.t||0)+dt;while(o.n<o.L&&o.n<o.t*330){o.n+=13;const x=o.x0+cos(o.a)*o.n,y=o.y0+sin(o.a)*o.n,i=floor(x/T),j=floor(y/T),m=at(i,j);if(m<0||m===HULL||m===GATE)return false;o.x=x;o.y=y;circleTiles(x,y,13,5,1);fx.crater(x+rr(-3,3),y+rr(-2,2),rr(7,10));fx.dust(x,y,5);fx.bits(x,y-4,['#807f75','#9b998c','#504f47'],5);fx.shake(3);if(o.n%39<13)snd('slam');for(const e of S.E)if(mean(e)&&!o.got.includes(e)&&gapTo(e,{x,y})<16+FOES[e.k].r){o.got.push(e);hurtFoe(e,o.d,{from:{x:x-cos(o.a)*9,y:y-sin(o.a)*9},me:1,sk:1,heavy:1,kb:130,stun:.7})}}return o.n<o.L},
 shocks(o,dt){if((o.t-=dt)>0)return true;o.t=.34;o.n--;o.R+=13;fx.ring(o.x,o.y,o.R,'#d8d2bb');fx.crater(o.x+rr(-6,6),o.y+rr(-4,4),o.R*.4);fx.dust(o.x,o.y,20);fx.shake(7);fx.stop(.04);snd('slam');snd('boom');circleTiles(o.x,o.y,o.R*.8,3,1);for(const e of S.E)if(mean(e)&&gapTo(e,o)<o.R+FOES[e.k].r)hurtFoe(e,o.d,{from:{x:o.x,y:o.y},me:1,sk:1,heavy:1,kb:110,stun:.5});return o.n>0}});
const WAYPOSE={spike:(o,n)=>o.t<.5?[n+'a',{g:[-1,8.6,-5],d:unit([-.5,.4,-.76]),l:[6.4,-6.6,-1.6],ld:POINT[1],tw:-.45,ln:-2.2+o.t*2,cr:4.2,ft:[-8,7,0,0]},.12]:[n+'b',{g:[-5,9,-7],d:unit([-.7,.4,-.6]),l:[15.4,-3,1.6],ld:POINT[1],tw:.95,ln:1.2,cr:4,ft:[-9,6,0,0]},.04],
 twice:(o,n,K)=>{const u=o.t<.16?mix(.8,1.16,o.t/.16):o.t<.3?mix(1.16,1.5,(o.t-.16)/.14):o.t<.48?mix(.84,1.16,(o.t-.3)/.18):mix(1.16,1.75,min(1,(o.t-.48)/.3));return[n+(o.t>.3?'b':'a'),K(o.t>.3?'sweep':'flat',u,'lunge'),.05]},
 iai:(o,n,K)=>o.t<.44?[n+'a',{...LOWG,g:[-6.4,7.4,-9.6],d:unit([-.86,.2,-.46]),l:[3.4,4.2,-7],ld:unit([-.3,.8,-.5]),tw:-.75,ln:3.2,cr:5.2+sin(mine*40)*.12,ft:[-8,8,0,0]},.1]:[n+'b',K('flat',o.t<.6?mix(.86,1.16,(o.t-.44)/.16):mix(1.16,1.85,min(1,(o.t-.6)/.38)),'lunge'),.04],
 club:(o,n)=>[n,{...LOWG,l:[13.4,-3,2],ld:POINT[1],g:[12.6,3.4,1],d:POINT[0],tw:.2,ln:-3.4,cr:2.8,ft:[-6,6,0,0]},.09]};
// ---- the old ones with something added ----
const wrap_=(L,k,f)=>{const was=L[k];L[k]=(...a)=>f(was,...a)};
wrap_(DEV,'blade',(was,o,dt)=>{const p=S.p;if(o.orb){o.t+=dt;if(o.t>5||lent===''){recall(1);return false}const q=o.a+o.t*7.4;o.x=p.x+cos(q)*36;o.y=p.y+sin(q)*30;for(const e of S.E)if(mean(e)&&gapTo(e,o)<FOES[e.k].r+o.R&&!(o.bit.get(e)>mine)){o.bit.set(e,mine+.4);hurtFoe(e,o.d,{from:p,sk:1,tear:1.4,stun:.12,kb:20});snd('hit')}if((o.wh=(o.wh||0)-dt)<=0){o.wh=.42;snd('swing')}return true}
 const e=o.in_;if(e){o.nT+=dt;if(e.dead||o.nT>4||lent===''){o.in_=null;o.nail=0;o.t=.7;return lent!==''}o.x=e.x;o.y=e.y+1;if(!FOES[e.k].boss&&o.nT<1.8)e.stun=max(e.stun,.2);e.slw=max(e.slw||0,.3);e.wd=max(e.wd||0,.3);e.wdD=max(e.wdD||0,o.d*.8);return true}
 const r=was(o,dt);if(r&&o.nail){const q=S.E.find(e=>mean(e)&&o.bit.has(e));if(q){o.in_=q;o.nT=0;fx.stop(.05);fx.shake(3);snd('flesh')}}return r});
wrap_(DEV,'gun',(was,o,dt)=>{if(!o.lob)return was(o,dt);o.t-=dt;o.up=min(1,o.up+dt*4);o.hot=max(0,o.hot-dt);if((o.cd-=dt)<=0){let b=null,m=175;for(const e of S.E)if(mean(e)&&e.st!=='idle'){const d=gapTo(e,o);if(d<m){m=d;b=e}}if(b){o.cd=1.5;o.hot=.12;o.a=atan2(b.y-o.y,b.x-o.x);S.booms.push({x:b.x,y:b.y,sx:o.x,sy:o.y,t:.6,t0:.6,r:27,d:o.d,b:2,mine:1,sk:1});fx.puff(o.x,o.y-16,3);snd('thump')}else o.cd=.2}if(o.t<=0){fx.bits(o.x,o.y-6,['#a3a59b','#565950'],9);fx.puff(o.x,o.y-6,3);snd('pop')}return o.t>0});
wrap_(DEV,'decoy',(was,o,dt)=>{const r=was(o,dt);if(!r&&o.boom){fx.blast(o.x,o.y-8,40);fx.shake(7);fx.stop(.05);snd('boom');circleTiles(o.x,o.y,30,4,1);for(const e of S.E)if(mean(e)&&gapTo(e,o)<44+FOES[e.k].r)hurtFoe(e,o.boom,{from:{x:o.x,y:o.y},me:1,sk:1,heavy:1,kb:180,stun:.6})}return r});
wrap_(DEV,'chaff',(was,o,dt)=>{const r=was(o,dt);if(!r||o.u<1)return r;if(o.carry){o.x=S.p.x;o.y=S.p.y}if(o.cross&&(o.cd-=dt)<=0){o.cd=.5;const l=S.E.filter(e=>mean(e)&&gapTo(e,o)<o.R);if(l.length>1)for(const e of l){const q=l.filter(z=>z!==e).sort((a,b)=>gapTo(a,e)-gapTo(b,e))[0];if(gapTo(q,e)>46)continue;e.dir=atan2(q.y-e.y,q.x-e.x);slit(q,e.dir,18);hurtFoe(q,o.cross,{from:e,me:1,sk:1,tear:1,kb:30})}if(l.length>1)snd('hit')}return r});
wrap_(DO,'whirl',(was,o,p,dt)=>{if(o.pull)for(const e of S.E)if(mean(e)&&!FOES[e.k].boss){const d=gapTo(e,p);if(d<88&&d>16){const a=atan2(p.y-e.y,p.x-e.x),v=95*dt/sqrt(max(.6,FOES[e.k].mass));move(e,cos(a)*v,sin(a)*v,FOES[e.k].r);if(random()<dt*6)fx.dust(e.x,e.y+3,1)}}if(o.wall)turnShots(p.x,p.y,36,D.dmg*1.4);was(o,p,dt)});
wrap_(DO,'behind',(was,o,p,dt)=>{was(o,p,dt);const e=o.e;if(o.cut&&o.deep){o.deep=0;const s=!e.dead&&!FOES[e.k].boss&&!clenched(e)&&LIMBS(e)&&['R','L'].find(q=>!lost(e,q));if(s){sever(e,s,'rip',p);fx.shake(7);fx.stop(.08)}}
 if(o.cut&&o.more>0&&o.t>.26&&e.dead){const q=seek(150);if(q){const m=o.more-1,d=o.d;p.casts=(p.casts||0)+1;CAST.behind(p,1,p.face,0);doing.d=d;doing.more=m}}});
function dropAfter(x,y,a,R,d){const p=S.p,r=rk('drop')||1;if(went('drop','fault'))devs().push({k:'fault',own:1,x,y,x0:x,y0:y,a,n:12,L:170+10*r,d:d*(1.7+.45*r),got:[]});if(went('drop','after'))devs().push({k:'shocks',own:1,x,y,R,n:2,t:.36,d:d*(2.3+.6*r)*.5})}

// with your back to the screen the charge is held out ahead of you: drawn first, so your body covers it and its glow shows round you
{const dh=drawHero;drawHero=function(){const p=S.p;if(!p.over&&isA('mage')&&p.gath>.08&&sin(quad(bodyFace(p),heroQ))<-.35){const h=heroQ;heroQ=quad(bodyFace(p),heroQ);gathArt(p,1);heroQ=h};return dh.apply(this,arguments)}}
