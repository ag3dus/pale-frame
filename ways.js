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
 if(t.e){chain(h,t.e,powNow(p)*(R.dmg+R.up*(p.sk.arc||1)),far,{part:t.part,kb:3,tick:1,nc:n%R.charge?1:0},.7);p.pr=min(D.pr,p.pr+R.gain);return}
 bolts.push({P:[h,{x:t.x+rr(-4,4),y:t.y+rr(-4,4),g:1}],t:.13,w:.7,f:1});if(t.i!==undefined)hurtTile(t.i,t.j,.45,1);if(n%2)fx.sparks(t.x,t.y-6,a+PI,2);wet(t.x,t.y)}
// Power: it gathers between your hands for as long as you hold it, and goes when you let go. gath = how much is in there
function powerStep(p,dt){const P=RULES.power;if(p.zt>0)return;const g_=p.gath||0;if(sparking()||g_>0&&g_<P.least){want.bolt=0;if(p.sw>=0&&D.w.kind!=='gun')armsDown();if(!g_)snd('gather');p.gath=min(1,g_+dt/P.t);p.bw=1;hold(p,'boltP',.2);if(p.gath>=1&&g_<1){snd('full');fx.shake(1.2)}
  const f=freeHand(),a=handSpot(f??0),b=handSpot(f??-1),q=p.gath;if(random()<dt*(8+26*q)){const w=random()*6.3,m=f===null&&random()<.5;fx.arc(p.x+a[0],p.y+a[1],p.x+(m?b[0]:a[0]+cos(w)*(5+9*q)),p.y+(m?b[1]:a[1]+sin(w)*(5+7*q)),1)}return}
 if(!g_)return;p.gath=0;p.bw=0;p.zt=mix(.24,P.rest,g_);hold(p,'boltP',p.zt+.08);powerBolt(p,g_)}
function powerBolt(p,q){const P=RULES.power,r=p.sk.arc||1,full=q>=1,R=mix(110,P.range,q),t=inLine(R),b=t.e?atan2(t.e.y-p.y,t.e.x-p.x):p.face,h=boltHand(2),d=powNow(p)*mix(P.dmg[0],P.dmg[1]+P.up*r,q**1.5),c=cos(b),s=sin(b),up=t.e?.hi?t.e:null;let len=0,left=full?3:0,hit=null;
 if(!up)while(len<R){const i=floor((p.x+c*len)/T),j=floor((p.y+s*len)/T);if(solid(i,j)){const k=j*W+i;if(hit!==k){hit=k;hurtTile(i,j,full?6:1.5,1)}if(solid(i,j)||--left<0)break}len+=4}
 const l=up?[up]:S.E.filter(e=>{if(!mean(e))return false;const dx=e.x-p.x,dy=e.y-p.y,al=dx*c+dy*s;return al>0&&al<len+8&&abs(dy*c-dx*s)<FOES[e.k].r+(full?9:5)});if(t.e&&!l.includes(t.e))l.push(t.e);if(!full&&l.length>1){l.sort((x,y)=>gapTo(x,p)-gapTo(y,p));l.length=1+floor(q*2)}
 for(const e of l){hurtFoe(e,d*(e===t.e?1:.8),{from:p,sk:1,steam:1,heavy:q>.6?1:0,kb:mix(14,190,q),stun:full?.9:.35*q,tear:.5+.8*q,...(e===t.e?{part:t.part}:{})});if(full&&!e.dead)charge(e);if(onFloor(e))wet(e.x,e.y)}
 const end=up||{x:p.x+c*len,y:p.y+s*len,g:1};bolts.push({P:[h,end],t:.2+.14*q,w:1+1.3*q,f:round(1+6*q)});if(full){bolts.push({P:[h,...l.slice(0,5),end],t:.24,w:.8,f:2});fx.stop(.06);fx.punch(.03);snd('strike')}
 if(!up)fx.sparks(end.x,end.y-6,b+PI,round(3+9*q));if(!up)wet(end.x,end.y);snd('bolt',q>.5?2:1);fx.shake(.6+4.6*q);fx.kick(b+PI,1+5*q);p.vx-=c*mix(10,180,q);p.vy-=s*mix(10,180,q)}
// it burns between your hands until you let it go
function gathArt(p){const G=isA('mage')&&p.gath||0;if(G<.08||p.over)return;const q=handSpot(freeHand()??(handsOnly()?-2:castHand())),x=p.x+q[0],y=p.y+q[1],r=1.2+2.7*G+(still||G<1?0:floor(clock*22)&1),v=volt();disk(x,y,r+1.4,v.mid);disk(x,y,r,v.pale);disk(x,y,max(.6,r-1.6),v.core)}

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
const momGear=()=>{const p=S.p,M=RULES.mom.at;return!isA('runner')?0:p.slip>0&&went('slip','red')?3:(p.mom||0)>=M[2]?3:p.mom>=M[1]?2:p.mom>=M[0]?1:0};
const shiftUp=n=>{const p=S.p;p.mom=min(1,(p.mom||0)+n)};
const flow=()=>isA('runner')?.45+1.75*(S.p.mom||0):1; // speed is what charges a Runner
function momStep(dt,m){const p=S.p,R=RULES.mom,was=p.gr||0;if(p.slip>0&&went('slip','red'))p.mom=1;else if(m>.2&&!(p.fx>0)&&!(p.kt>0)&&!(p.gd>0))shiftUp(dt/R.up*(p.run>0?1.7:1));else if(!(p.sw>=0)&&!doing&&!(p.dash>0))p.mom=max(0,(p.mom||0)-dt/R.down*(1-.25*rank('feet')));
 p.stT=max(0,(p.stT||0)-dt);const n=p.gr=momGear();if(n>was)snd('shift',n);if(n>2&&m>.2&&(p.tgT=(p.tgT||0)-dt)<=0){p.tgT=.06;fx.ghost(p)}
 if(p.dash>0&&n>1)for(const e of S.E)if(mean(e)&&gapTo(e,p)<FOES[e.k].r+9&&e.dby!==p.dashN){e.dby=p.dashN;hurtFoe(e,D.dmg*D.melK*(R.drive+.5*rank('driveby')),{from:p,sk:1,tear:1.2});slit(e,p.da,18);snd('hit')}
 if(p.back&&!(p.slip>0))takeBack()}
// it swung, and you were already gone
function cleanMiss(e){const p=S.p;if(!isA('runner')||p.missN===p.dashN||p.dash<PACE.roll.t-.22)return;p.missN=p.dashN;shiftUp(RULES.mom.miss);p.sta=min(D.sta,p.sta+PACE.roll.cost*D.roll);p.dw=0;fx.num(p.x,p.y-46,'Clean miss','#ffb27a');snd('draw_');fx.stop(.05);if(!still)fx.slow(.28);
 if(FOES[e?.k]&&!e.dead){e.op=max(e.op||0,FOES[e.k].boss?1:1.4);if(!FOES[e.k].boss)e.stun=max(e.stun||0,.8)}}
// back to where you were when it began
function takeBack(){const p=S.p,b=p.back;p.back=null;if(!b||b.z!==S.zone)return;if(b.b===S.boss&&!blocked(b.x,b.y,4)){for(let k=0;k<9;k++)ghosts.push({x:mix(p.x,b.x,k/8),y:mix(p.y,b.y,k/8),t:.1+k*.025,f:cos(heroQ??p.face)<0,d:facing(heroQ??p.face),n:(24-k*2)%WALK});p.x=b.x;p.y=b.y;p.ux=p.uy=p.vx=p.vy=0}p.hp=max(p.hp,b.hp);p.inv_t=max(p.inv_t,.6);p.fx=0;fx.puff(p.x,p.y-8,5);snd('uncloak')}
// did the line you leave just cross itself?
function closeRing(o,p){const P=o.P,n=P.length;if(n<10)return;const[ax,ay]=P[n-2],[bx,by]=P[n-1],side=(x0,y0,x1,y1,x,y)=>(x1-x0)*(y-y0)-(y1-y0)*(x-x0);
 for(let i=0;i<n-8;i++){const[cx,cy]=P[i],[dx,dy]=P[i+1];if(hypot(dx-cx,dy-cy)>16||side(ax,ay,bx,by,cx,cy)*side(ax,ay,bx,by,dx,dy)>0||side(cx,cy,dx,dy,ax,ay)*side(cx,cy,dx,dy,bx,by)>0)continue;const Q=P.slice(i);let A=0,X=0,Y=0;Q.forEach((q,k)=>{const z=Q[(k+1)%Q.length];A+=q[0]*z[1]-z[0]*q[1];X+=q[0]/Q.length;Y+=q[1]/Q.length});if(abs(A)<700)return;
  const inn=e=>{let on=false;for(let k=0,j=Q.length-1;k<Q.length;j=k++){const[x0,y0]=Q[k],[x1,y1]=Q[j];if(y0>e.y!==y1>e.y&&e.x<(x1-x0)*(e.y-y0)/(y1-y0)+x0)on=!on}return on},l=S.E.filter(e=>mean(e)&&inn(e));
  for(let k=0;k<Q.length;k+=2)fx.arc(Q[k][0],Q[k][1],X+rr(-12,12),Y+rr(-10,10),1);for(const e of l.slice(0,7))strikeAt(e.x,e.y,9,o.d*2.6,{stun:1,heavy:1,tear:.8});if(!l.length)strikeAt(X,Y,9,o.d,{});fx.shake(l.length?7:3);if(l.length){fx.stop(.06);fx.punch(.03)}snd('strike',l.length>1?2:1);P.splice(i+1);P.push([p.x,p.y+3,3.4]);return}}
