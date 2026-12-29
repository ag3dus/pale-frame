// ===== CLASSES: six ways to play. What they are is CLASSES, SKILLS, UPGRADES and RULES in data.js. This is how they work =====
// A skill that carries you somewhere is `doing` until it is over. What you leave standing around (a sentry, a magnet, a stand-in) is in S.dev. Neither is saved.
let doing=null;                          // {k, t, T, ...}: the class move that has hold of you
let lent='';                             // the hand whose weapon is out flying
let bolts=[],slits=[];                   // lightning still on the screen, and the lines a Through Cut leaves
let spotted={x:0,y:0};                   // where the machines last saw you
let stood=null;                          // how you were last drawn, for a stand-in to copy
const isA=k=>S.p.cls===k,barOf=(p=S.p)=>{const c=CLASSES[p.cls];return c?[...c.skills,p.sk5||'']:OLDBAR};
const locked=()=>S.p.jump>0||!!doing||!!unveil();    // a move has you: no swinging, no dodging, no parry
const devs=()=>S.dev||(S.dev=[]);
const aimable=e=>!e.dead&&!e.husk&&e.st!=='under'&&!(e.ally>0)&&!FOES[e.k].giant; // something a round or a bolt can reach, however high it is
const mean=e=>aimable(e)&&!e.hi;         // something you can hurt from where you stand
const cuttable=e=>mean(e)||!!e.hi&&aimable(e)&&abs(e.y-S.p.y)<30; // a blade drawn through a high part still counts
// the spot of a machine nearest to b. Only the wide sections of a giant cover more floor than a circle
const nearOf=(a,b)=>{const F=FOES[a.k]?.foot;return F?{x:clamp(b.x,a.x-F[0],a.x+F[0]),y:clamp(b.y,a.y-F[1],a.y+F[1])}:a};
const gapTo=(a,b)=>{const q=nearOf(a,b);return hypot(q.x-b.x,q.y-b.y)};
const kin=(got,q)=>!!q.own&&[...got].some(e=>e.own===q.own); // two sections of the same giant: a chain takes only one of them

// ---- what a class does to your numbers ----
function classStats(){const p=S.p,m=CLASSES[p.cls]?.m||{};D.gunK=m.gun||1;D.melK=m.melee||1;for(const k of['hp','pr'])if(m[k])D[k]=round(D[k]*m[k]);for(const k of['regen','spd','skill','guard','roll'])if(m[k])D[k]*=m[k];
 if(isA('tank'))D.guard*=1-.05*rank('plate');if(isA('mage'))D.regen*=1+.15*rank('cells');issueStats()}
// and to what you hold
function tuned(w){const gun=w.kind==='gun';if(isA('gunner')&&gun){const s=rank('steady'),b=rank('barrel');return{...w,slow:w.slow+(1-w.slow)*.55,sta:w.sta*.75*(1-.18*s),rec:w.rec*(1-.2*s),life:w.life*(1+.15*b),pc:b?(w.pc||1)+b:w.pc}}
 if(isA('blade')&&!gun&&rank('longarm'))return{...w,reach:w.reach*(1+.06*rank('longarm'))};return w}
const haste=()=>isA('blade')?1+RULES.fury.rate*floor(S.p.fury||0):1;                          // how much faster you swing and shoot
const zest=()=>{const p=S.p;return isA('blade')?1+RULES.fury.dmg*floor(p.fury||0):isA('runner')?1+RULES.mom.dmg*(p.mom||0):1}; // how much harder you hit
const legsK=()=>{const p=S.p;return(isA('runner')?1+(RULES.mom.spd+.05*rank('wind'))*(p.mom||0):1)*(p.dig>0?went('digin','fort')?.75:.45:1)*(p.dump>0&&went('dump','belt')?.5:1)*(shieldE?.75:1)*(doing?.slow||1)*(p.ct>0&&BOLTC(p)?(p.ck==='boltS'?RULES.rapid:p.ck==='boltP'?RULES.power:RULES.bolt).slow:1)}; // how much faster you walk

// ---- the rules, tick by tick ----
const RUNOUT={dump(p){for(const A of D.arms)if(A.w.mag){const st=armState(A.i);st.rl=0;st.am=A.w.mag;st.sw=-1}snd('mag')},dig(p){digOut(p)},burn(){},amb(){},egT(){}};
function classStep(dt,m){const p=S.p;for(const k in RUNOUT)if(p[k]>0&&(p[k]-=dt)<=0){p[k]=0;RUNOUT[k](p)}
 if(p.fury>0&&(!isA('blade')||(p.fuT-=dt)<=0))p.fury=max(0,p.fury-dt*6);
 if(p.pay>0&&(!isA('tank')||(p.paT-=dt)<=0))p.pay=max(0,p.pay-dt*D.hp*.06);
 if(isA('runner'))momStep(dt,m);else p.mom=p.gr=0;
 if(isA('mage')){if(!sparking())p.spool=max(0,(p.spool||0)-dt*.9);if(truce()||chat||p.over)p.gath=0;const K_=S.E.find(e=>e.kept&&!e.dead);if(K_&&hypot(K_.x-p.x,K_.y-p.y)>290){const b=p.face+PI,x=p.x+cos(b)*26,y=p.y+sin(b)*22;if(!blocked(x,y,FOES[K_.k].r)){K_.x=x;K_.y=y;fx.puff(x,y-8,5)}}}
 wayStep(dt);if(p.dig>0){if(!went('digin','fort'))p.vx=p.vy=0;if(random()<dt*9)fx.dust(p.x+rr(-10,10),p.y+5,1)}
 if(p.camo){p.pr-=camoCost()*(p.run>0?1.8:1)*dt;if(p.pr<=0){p.pr=0;uncloak()}}
 if(p.burn>0)burnStep()}

// ---- hits: what your class adds before one lands, and what comes of it after ----
const byHand=o=>!o.sk&&!o.env&&!o.quiet;
const fromBehind=(e,q)=>!FOES[e.k].piece&&abs(angDiff(atan2(q.y-e.y,q.x-e.x),e.dir))>1.9;
// A giant has no back. What it isn't using to come at you counts instead, and all of it while it is down
const offGuard=e=>{const G=ownerOf(e);return!!G&&G.st!=='enter'&&(G.open>0||!GIANTS[G.k].uses(G,e))};
// returns [times this much, what to call it]
function edgeFor(e,o){const p=S.p,own=o.me||o.from===p;if(o.env||o.quiet||!own||!o.from)return[1];let k=1,say='';const back=fromBehind(e,o.from)||isA('ghost')&&!!FOES[e.k].piece&&offGuard(e),boss=FOES[e.k].boss;
 if(o.from===p&&p.camo)uncloak(1);
 if(p.amb>0&&o.from===p){k*=boss?1+(p.ambK-1)*.5:p.ambK;say='Ambush'}
 if(o.bk&&(back||e.st==='idle'))k*=o.bk;
 if(isA('ghost')&&(back||e.st==='idle'||e.lost_>0||say||o.blind)){const q=RULES.blind+.15*rank('cold')+tr('key')/100;k*=boss&&!FOES[e.k].piece?1+(q-1)*.5:q;o.un=1;say=say||'Blindside'}else o.un=0;
 if(isA('blade')&&o.from===p&&!o.sk&&['ctr','dash','lunge','counter'].includes(p.mv))k*=1+.2*rank('ripost');
 return[k,say]}
function landed(e,d,o){const p=S.p,own=o.me||o.from===p;if(o.env||o.quiet||!own)return;const hand=!o.sk,melee=hand&&o.from===p,id=(p.fn||0)+(hand?0:.5)+(p.casts||0)*1e5;
 if(isA('blade')&&o.from===p){const F=RULES.fury;p.fuT=F.hold;if(p.fuN!==id){p.fuN=id;const was=p.fury||0;p.fury=min(F.max,was+(melee&&p.cq===2?2:1));if(was<F.max&&p.fury>=F.max){fx.ring(p.x,p.y,26,'#ffb35c');snd('full')}
   if(melee&&o.fin&&was>=F.max)p.hp=min(D.hp,p.hp+D.hp*F.heal)}if(melee&&o.fin&&rank('bleeder')&&!e.dead){e.wd=2.5;e.wdD=max(e.wdD||0,d*.15*rank('bleeder')/2.5)}}
 if(isA('tank')&&melee&&p.pay>1)payBack(e);
 wayLanded(e,d,o,melee);paidBack(e,o,melee,id);
 if(isA('runner')&&!o.echo){shiftUp(RULES.mom.hit);if(e.hp<=0){if(p.slip>0&&went('slip','red'))p.slip=min(p.slipM||9,p.slip+1)}else if(momGear()>2&&d>0)devs().push({k:'again',own:1,e,x:e.x,y:e.y,t:.13,d:d*RULES.mom.echo})}
 if(isA('mage')){if(o.sk){if(!o.set&&!o.nc)charge(e)}else{if(!(p.egT>0)){p.egT=RULES.charge.gap;p.pr=min(D.pr,p.pr+RULES.charge.gain)}if(e.vol>0)setOff(e)}if(e.hp<=0&&e.vol>0&&!o.set)setOff(e)}
 if(isA('ghost')&&o.un&&e.hp<=0&&rank('clean'))p.pr=min(D.pr,p.pr+8*rank('clean'))}
// Payback: all of it goes into the one you hit, and the ones next to it feel it too
function payBack(e){const p=S.p,n=p.pay*RULES.pay.give*(1+.25*rank('grudge')+tr('grudge')/100),big=p.pay>D.hp*.2,R=RULES.pay.r*(1+tr('grudge')/100);p.pay=0;fx.ring(e.x,e.y,R*(big?1:.7),'#ffb35c');fx.shake(big?9:5);fx.stop(big?.12:.06);fx.punch(big?.05:.02);fx.num(p.x,p.y-46,'Payback','#ffb35c');snd('pay');if(big){fx.crater(e.x,e.y+3,R*.45);fx.dust(e.x,e.y,16)}
 hurtFoe(e,n,{from:p,sk:1,heavy:1,kb:big?260:140,stun:big?.8:.3,tear:.7});for(const o of S.E)if(o!==e&&mean(o)&&gapTo(o,e)<R+FOES[o.k].r)hurtFoe(o,n*.6,{from:p,sk:1,heavy:1,kb:150,stun:.3,tear:.7})}
// one more charge settles in it. The third is too many: a moment later they all go off
function charge(e){const C=RULES.charge;if(e.dead||!aimable(e))return;e.vn=min(C.max,(e.vol>0?e.vn||1:0)+1);e.vol=C.t;if(e.vn>=C.max&&!(e.vp>0))e.vp=C.fuse}
// Its charges go off: they jump to the nearest ones, and any of those that carry some go off as well. A machine that dies with a charge in it lets it go too
function setOff(e){const p=S.p,C=RULES.charge,to=C.to+rank('longarc'),d=D.dmg*D.skill*(p.pow||1)*C.dmg*(1+.3*rank('overload')+tr('coil')/100),got=new Set([e]),q=[e];let most=0;
 for(let n=0;n<q.length&&n<8;n++){const a=q[n];if(!(a.vol>0))continue;const k=a.vn||1;a.vol=a.vn=a.vp=0;most=max(most,k);if(tr('storm'))p.pr=min(D.pr,p.pr+tr('storm')*k);const l=S.E.filter(o=>mean(o)&&!got.has(o)&&!kin(got,o)&&gapTo(o,a)<C.r*(1+tr('coil')/100)&&sees(a,o)).sort((x,y)=>gapTo(x,a)-gapTo(y,a)).slice(0,to);if(k>2)fx.ring(a.x,a.y-8,28,volt().pale);
  for(let i=0;i<k*2;i++){const b=random()*6.3;fx.arc(a.x,a.y-14,a.x+cos(b)*(8+6*k),a.y-14+sin(b)*(6+5*k),1)}
  for(const o of l){got.add(o);q.push(o);bolts.push({P:[a,o],t:.2,w:k>2?1.4:1,f:k-1});hurtFoe(o,d*k,{from:p,sk:1,set:1,stun:.25,steam:1})}if(a.hp>0)hurtFoe(a,d*k,{from:p,sk:1,set:1,stun:.15+.1*k,steam:1})}
 snd(most>2?'setoff':'zap');if(most>2)fx.shake(2.4)}

// ---- what comes in. Returns what is left of it ----
function braced(d,blocked){const p=S.p;if(p.dig>0){const q=d*(went('digin','fort')?.5:RULES.dig.soak);p.digS=(p.digS||0)+q;return d-q}if(shielded()){hurtFoe(shieldE.e,d*1.5,{me:1,sk:1,tear:.6});return d*.15}if(doing?.armor)return d*.4;if((S.dev||[]).some(o=>o.cage))return d*.55;return d}
function grudge(raw,got){const p=S.p;if(!isA('tank'))return;const cap=D.hp*RULES.pay.cap,was=p.pay||0;p.pay=min(cap,was+max(0,raw-got)+got*RULES.pay.take);p.paT=6;if(was<cap&&p.pay>=cap)snd('full')}
const standsFirm=()=>S.p.dig>0||isA('tank')&&S.p.sw>=0||!!doing;

// ---- Hot Reload: one try each time, right as the bar crosses the mark ----
const hotSpan=()=>[RULES.hot.at,RULES.hot.at+RULES.hot.w*(1+.3*rank('quick'))];
function hotReload(st,A){if(!isA('gunner')||!(st.rl>0)||st.jam)return;const u=1-st.rl/A.w.rl,[a,b]=hotSpan();if(u<.12)return;if(u>=a&&u<=b){st.rl=0;st.am=st.hot=A.w.mag;snd('hot');fx.num(S.p.x,S.p.y-46,'Hot','#ffb35c');fx.sparks(S.p.x,S.p.y-GUNZ,-PI/2,5)}else{st.jam=1;snd('empty')}}

// ---- casting ----
// why a skill can't go off right now, if it can't
const CANT={dump:()=>shooter()?'':'You need a gun for that',hurlblade:()=>throwHand()<0?'You need something to throw':'',behind:()=>seek(150)?'':'Nobody close enough',wire:()=>seek(140,e=>!FOES[e.k].boss)?'':'Nothing here to turn',pinball:()=>seek(140)?'':'Nobody close enough'};
const HUSH={camo:1,decoy:1,behind:1,chaff:1,slip:1,skip:1}; // these don't give you away
const throwHand=()=>S.p.fist||lent?-1:[0,1].findIndex(i=>{const A=D.arms.find(q=>q.i===i);return!!A&&isMelee(A)&&!A.w.built&&!!S.p.eq[HANDS[i]]});
// the machine you mean: the one under the cursor, or the nearest to where you look
function seek(R,ok=()=>true){const p=S.p,L=aimLock();if(L&&mean(L.e)&&ok(L.e)&&gapTo(L.e,p)<R+12&&sees(p,L.e))return L.e;let b=null,m=1e9;for(const e of S.E){if(!mean(e)||!ok(e))continue;const d=gapTo(e,p);if(d>R||d>30&&!sees(p,e))continue;const q=d*(1+1.4*abs(angDiff(atan2(e.y-p.y,e.x-p.x),p.face)));if(q<m){m=q;b=e}}return b}
const ground=R=>{const p=S.p,m=gpOn&&gpMark?.e;let x,y;if(m){x=m.x;y=m.y}else if(aim.on){x=aim.x+cam.x;y=aim.y+cam.y+4}else{const t=seek(R)||{x:p.x+cos(p.face)*R*.6,y:p.y+sin(p.face)*R*.6};x=t.x;y=t.y}const a=atan2(y-p.y,x-p.x);let d=min(R,hypot(x-p.x,y-p.y));const w=ray(p.x,p.y,a,d,1);if(w)d=max(0,w.d-6);return[p.x+cos(a)*d,p.y+sin(a)*d]}; // where a thrown thing comes down
const armsDown=()=>{const p=S.p;p.sw=-1;p.pw=0;for(const i in p.ar)p.ar[i].sw=-1;endString()}; // whatever was being swung stops
function take(o){const p=S.p;doing=o;o.t=0;o.n=(p.casts||0);armsDown();p.kt=0;p.par=0;p.pf=0;p.gd=0;p.dash=0;p.ct=0;p.vx*=.3;p.vy*=.3}
const hold=(p,k,t)=>{p.ct=p.cT=t;p.ck=k};
const wet=(x,y)=>flAt(floor(x/T),floor(y/T))===FL.WATER&&electrify(floor(x/T),floor(y/T),LIVE.t,1);
// ---- a Conductor's right button: lightning for as long as you hold it ----
const sparking=()=>isA('mage')&&!!(down.r||want.bolt>0),gunHand=i=>D.arms.some(A=>A.i===i&&A.w.kind==='gun');
// The free hand: 0 = the left one, -1 = the right one. null when both are empty or both hold something. All lightning comes out of it
const holding=i=>D.arms.some(A=>A.i===i&&A.type!=='fist'&&A.type!=='claw'),freeHand=()=>{const a=holding(0),b=holding(1);return a===b?null:a?0:-1},castHand=()=>freeHand()??0;
// which hand the nth bolt leaves: 0 the left, -1 the right, -2 both. With two full hands a gun keeps out of it
const boltHand=n=>{const f=freeHand();if(f!==null)return f;const a=gunHand(0),b=gunHand(1);return n===2&&!a&&!b?-2:b&&!a||n===1&&!a?-1:0},BOLTK={0:'boltL','-1':'boltR','-2':'boltB'},boltPose=n=>freeHand()===null?BOLTK[boltHand(n)]:['boltL','boltM','boltH'][n];
function boltStep(p,dt){const B=RULES.bolt,F=RULES.flash;p.bb=down.l&&down.r?(p.bb||0)+dt:0;want.bolt=max(0,(want.bolt||0)-dt);p.zt=max(0,(p.zt||0)-dt);if(p.zt<=0&&!(p.bw>0)&&(p.bq=(p.bq||0)-dt)<=0)p.bn=p.bq=0;
 if(p.ct>0&&BOLTC(p)&&(p.dash>0||p.fx>0))p.ct=0;
 const u=p.sw>=0&&D.w.kind!=='gun'?whenOf(p.sw,hitAt(p)):9;if(truce()||chat||locked()||rip||cut||p.over||p.kt>0||p.par>0||p.pf>0||p.gd>0||guardHeld()||p.dash>0||p.fx>0||p.lnd>0||u<1.35&&!(p.bb>0&&u<.6)){p.bw=0;return}
 if(alert_>0&&once('bolt'))hear(RADIO.bolt,8);
 if(p.bb>0){p.bw=0;if(p.bb>F.wait&&fresh()){exert(F.sta);p.bn=0;p.zt=.1;take({k:'flash',T:F.t,free:1,slow:F.slow,x:p.x,y:p.y});snd('call')}return}
 const W_=wayOf('arc');if(W_)return(W_==='rapid'?rapidStep:powerStep)(p,dt);
 if(p.bw>0){if((p.bw-=dt)<=0){p.bw=0;throwBolt(p,p.bn||0);p.bn=((p.bn||0)+1)%3;p.bq=.55}return}
 if(!sparking()||p.zt>0)return;want.bolt=0;if(p.sw>=0&&D.w.kind!=='gun')armsDown();const n=p.bn||0;p.bw=B.wind[n];p.zt=B.every[n];hold(p,boltPose(n),B.every[n]+.08)}
const calling=()=>isA('mage')&&!!(down.l&&down.r)&&!shooter(); // both buttons: the hands wait for the big one instead of swinging
// where something comes down from above: on the machine under the cursor or the one nearest to the spot you point at, or else on that spot
const skyAt=R=>{const p=S.p,L=aimLock(),ok=e=>aimable(e)&&gapTo(e,p)<R+20&&sees(p,e);if(L&&ok(L.e))return[L.tx??L.e.x,L.e.y];const[x,y]=ground(R);let b=null,m=34;for(const e of S.E){const d=min(hypot(e.x-x,e.y-y),hypot(e.x-x,e.y-14-y))-FOES[e.k].r;if(d<m&&ok(e)){m=d;b=e}}return b?[b.x,b.y]:[x,y]};
// Lightning out of the sky, down on one spot. It comes from above, so nothing a machine holds in front of it helps. set = it sets off whatever charge is in there instead of adding one
function strikeAt(x,y,r,d,o={},big=0){const i=floor(x/T),j=floor(y/T);bolts.push({P:[{x:x+rr(-18,18),y:y-(big?210:160),g:1},{x,y:y+3,g:1}],t:big?.34:.2,w:big?2.7:1.3,f:big?6:2});if(big)bolts.push({P:[{x:x+rr(-46,46),y:y-180,g:1},{x:x+rr(-9,9),y:y+4,g:1}],t:.22,w:1,f:2});
 for(const e of S.E)if(aimable(e)&&gapTo(e,{x,y})<r+FOES[e.k].r){const had=o.set&&e.vol>0;hurtFoe(e,d,{tear:.4,...o,set:had?1:0,from:{x,y},sky:1,me:1,sk:1,steam:1,part:null});if(had&&e.vol>0)setOff(e)}
 for(let k=0;k<(big?9:3);k++){const a=random()*6.3,q=r*rr(.5,1.1);fx.arc(x,y,x+cos(a)*q,y+sin(a)*q*.8,1)}fx.sparks(x,y-4,-PI/2,big?14:5);if(solid(i,j))hurtTile(i,j,big?4:1.5,1);wet(x,y);snd('strike',big?2:1);if(!big)fx.shake(1.3)}
const BOLTC=p=>!!p.ck&&p.ck.startsWith('bolt');
// what a bolt goes for: the machine under the cursor, or the one nearest to where you point, or else whatever is in the way. Never something behind you
function inLine(R){const p=S.p,K=aimLock(),a=p.face;if(K&&aimable(K.e)&&gapTo(K.e,p)<R+14&&sees(p,K.e))return{e:K.e,part:K.part};let b=null,m=1e9,off=9;
 for(const e of S.E){if(!mean(e))continue;const d=gapTo(e,p)-FOES[e.k].r;if(d>R||hidden(e)&&d>24||d>20&&!sees(p,e))continue;const q=d>12?abs(angDiff(atan2(e.y-p.y,e.x-p.x),a)):0,v=max(8,d)*(1+2*q);if(q<RULES.bolt.cone&&v<m){m=v;b=e;off=q}}
 const far=aim.on?clamp(hypot(aim.x+cam.x-p.x,aim.y+cam.y+AIMZ-p.y),24,R):R*.7,w=ray(p.x,p.y,a,far+6,1);if(b&&(off<.3||!w))return{e:b};
 return w?{x:p.x+cos(a)*w.d,y:p.y+sin(a)*w.d,i:w.i,j:w.j}:{x:p.x+cos(a)*far,y:p.y+sin(a)*far}}
function throwBolt(p,n){const B=RULES.bolt,r=rk('arc')||1,big=n===2,a=p.face,h=boltHand(n),t=inLine(B.range),w=big?1.6:1;snd('bolt',big?2:1);fx.kick(a+PI,big?3:1);if(big){fx.shake(1.8);p.vx-=cos(a)*50;p.vy-=sin(a)*50}
 if(t.e){chain(h,t.e,D.dmg*D.skill*(p.pow||1)*(B.dmg[n]+B.up[n]*r),B.jump[n]+(big?floor(r/2):0)+rank('longarc'),{part:t.part,kb:big?80:14,stun:big?.4:0,heavy:big?1:0},w);p.pr=min(D.pr,p.pr+B.gain[n]);return}
 bolts.push({P:[h,{x:t.x,y:t.y,g:1}],t:.2,w,f:big?3:1});if(t.i!==undefined)hurtTile(t.i,t.j,big?4.5:1.6,1);fx.sparks(t.x,t.y-6,a+PI,big?9:4);wet(t.x,t.y)}
// one bolt out of hand h into e, and on from machine to machine, n more of them, each hit weaker than the last. o = what else the first hit does
function chain(h,e,d,n,o,w=1){const p=S.p,B=RULES.bolt,got=new Set,P=[h],core=(S.dev||[]).find(q=>q.k==='well'&&q.u>=1&&gapTo(q,e)<q.R*.6),far=core?core.R*1.2:B.reach;if(core)n=max(n,9);for(let i=0;i<=n&&e;i++){got.add(e);P.push(e);hurtFoe(e,d,{from:p,sk:1,steam:1,tear:.5,...(i?{tick:o.tick,nc:o.nc}:o)});if(onFloor(e))wet(e.x,e.y);d*=B.fall;let b=null,m=far;for(const q of S.E)if(mean(q)&&!got.has(q)&&!kin(got,q)){const g_=gapTo(q,e);if(g_<m&&sees(e,q)){m=g_;b=q}}e=b}bolts.push({P,t:o.tick?.13:.2,w,f:w>1?3:1})}
// a bolt out of hand h straight up and out of sight: what calls the ones that come down
const upward=h=>bolts.push({P:[h,{x:S.p.x+rr(-22,22),y:S.p.y-170,g:1}],t:.22,w:1.3,f:2});
const CAST={
 dump(p,r){p.dump=p.dumpM=1.1+.15*r;for(const A of D.arms)if(A.w.mag){const st=armState(A.i);st.rl=0;st.am=max(1,st.am);st.sw=-1}snd('railup')},
 turret(p,r,a,d){let x=p.x+cos(a)*16,y=p.y+sin(a)*14;if(blocked(x,y,4)){x=p.x;y=p.y+2}devs().push({k:'gun',x,y,t:12+2*r,a,cd:.45,d:d*(.4+.1*r),up:0,hot:0});hold(p,'set',.36);snd('servo');snd('gear');fx.dust(x,y+3,6)},
 dashcut(p,r,a,d){take({k:'dashcut',T:.5,run:.16,a,v:82/.16,got:[],d:d*(2.2+.5*r)});p.inv_t=max(p.inv_t,.34);snd('dash');snd('draw_');fx.dust(p.x,p.y+3,8)},
 hurlblade(p,r,a,d){const i=throwHand(),A=D.arms.find(q=>q.i===i);lent=HANDS[i];devs().push({k:'blade',x:p.x+cos(a)*12,y:p.y+sin(a)*12,a,type:A.type,t:0,d:d*(.6+.15*r),R:12+(WEAPONS[A.type].reach||24)*.32,own:1,bit:new WeakMap});armsDown();stats();hold(p,'hurl',.3);snd('toss');snd('whoosh')},
 whirl(p,r,a,d){take({k:'whirl',T:1.3+.15*r,free:1,slow:.8,beat:0,d:d*(.75+.15*r)});snd('servo')},
 rush(p,r,a,d){take({k:'rush',T:.95,a,armor:1,run:1,car:[],d:d*(1.6+.45*r)});snd('growl');fx.dust(p.x-cos(a)*8,p.y+5,5)},
 haul(p,r,a,d){let e=null,m=1e9;for(const q of S.E)if(mean(q)&&!FOES[q.k].boss){const g_=gapTo(q,p)-FOES[q.k].r;if(g_<30&&g_<m){m=g_;e=q}}take({k:'haul',T:.7,e,d:d*(2+.5*r),armor:1});if(!e){fx.crater(p.x+cos(a)*12,p.y+sin(a)*10,11);fx.dust(p.x+cos(a)*12,p.y+sin(a)*10,12);snd('break',CONC)}else snd('growl');snd('servo')},
 digin(p,r){p.dig=5+r;p.digS=0;armsDown();hold(p,'plant',.45);fx.crater(p.x,p.y+3,14);fx.dust(p.x,p.y+4,16);fx.shake(6);fx.stop(.05);snd('slam');for(const e of S.E)if(mean(e)&&gapTo(e,p)<200&&e.st==='idle')wake(e)},
 arc(p,r,a,d){const t=seek(140),n=2+r+(isA('mage')?rank('longarc'):0);hold(p,'palm',.34);snd('zap');fx.kick(a+PI,2);
  if(!t){const L=ray(p.x,p.y,a,95),q=L?L.d:95,x=p.x+cos(a)*q,y=p.y+sin(a)*q;bolts.push({P:[castHand(),{x,y,g:1}],t:.2});if(L)hurtTile(L.i,L.j,1.4,1);fx.sparks(x,y-6,a+PI,5);wet(x,y);return}
  const got=new Set,P=[castHand()];let e=t,k=1.7+.35*r;for(let i=0;i<=n&&e;i++){got.add(e);P.push(e);hurtFoe(e,d*k,{from:p,sk:1,stun:.28,kb:i?0:30,steam:1,tear:.5});if(onFloor(e))wet(e.x,e.y);k*=.85;let b=null,m=72;for(const o of S.E)if(mean(o)&&!got.has(o)){const g_=gapTo(o,e);if(g_<m&&sees(e,o)){m=g_;b=o}}e=b}bolts.push({P,t:.22})},
 storm(p,r){const Q=RULES.storm,[x,y]=skyAt(Q.range),n=Q.n+r;devs().push({k:'storm',x,y,t:Q.t,n,every:Q.t/n,cd:.3,R:Q.r,d:D.dmg*D.skill*(p.pow||1)*(Q.dmg+Q.up*r)});hold(p,'sky',.6);upward(castHand());snd('call')},
 vent(p,r,a,d){const F=RULES.field,R=F.r+F.rup*r;S.dev=devs().filter(o=>o.k!=='field');S.dev.push({k:'field',own:1,x:p.x,y:p.y,t:F.t+F.tup*r,R,d:d*(F.dmg+F.up*r)*F.every,cd:.3,z:0});for(const e of S.E)if(mean(e)&&gapTo(e,p)<R+6)hurtFoe(e,d*.5,{from:p,sk:1,kb:260,steam:1});hold(p,'burst',.34);const h=freeHand();for(let q=0;q<14;q++){const b=q/14*6.3,x=p.x+cos(b)*R,y=p.y+sin(b)*R*.8;if(h===null)fx.arc(p.x,p.y-6,x,y,1);else if(q%2)bolts.push({P:[h,{x,y,g:1}],t:.24,w:.6})}snd('buzz');fx.shake(2);S.shots=S.shots.filter(s=>!s.foe||hypot(s.x-p.x,s.y-p.y)>R)},
 well(p,r){const[x1,y1]=ground(130);devs().push({k:'well',x:p.x,y:p.y,x0:p.x,y0:p.y,x1,y1,u:0,t:2.4,R:90+6*r,d:D.dmg*D.skill*(p.pow||1)*(2.4+.6*r),ate:0});hold(p,'toss',.4);snd('toss')},
 // turn one, and at higher ranks the ones standing next to it as well
 wire(p,r){const Q=RULES.wire,ok=e=>mean(e)&&!FOES[e.k].boss,l=[seek(140,ok)];while(l.length<Q.n[min(r,5)-1]){const a=l[l.length-1],b=S.E.filter(e=>ok(e)&&!l.includes(e)&&gapTo(e,a)<Q.near&&sees(p,e)).sort((x,y)=>gapTo(x,a)-gapTo(y,a))[0];if(!b)break;l.push(b)}
  for(const e of l)turnOver(e,(Q.t+Q.tup*r)*(e.el?.6:1),D.dmg*D.skill*(p.pow||1)*(Q.blast+Q.up*r));
  bolts.push({P:[castHand(),...l],t:.45,w:1.3,f:2});hold(p,'palm',.55);snd('rewire')},
 camo(p){p.camo=1;p.cd.camo=.35;p.amb=0;p.gd=0;hold(p,'cloak',.26);snd('cloak')},
 decoy(p,r){devs().push({k:'decoy',x:p.x,y:p.y,face:p.face,t:6,hp:3+r,im:stood,hit:0});p.veil=.7;p.inv_t=max(p.inv_t,.3);fx.ring(p.x,p.y,18,'#9fb8b4');snd('cloak')},
 behind(p,r,a,d){const e=seek(150),R=FOES[e.k].r+13;let x=e.x,y=e.y;for(const q of[0,.5,-.5,1,-1,1.6,-1.6,PI]){const b=e.dir+PI+q,X=e.x+cos(b)*R,Y=e.y+sin(b)*R;if(!blocked(X,Y,4.5)){x=X;y=Y;break}}
  for(let k=0;k<6;k++)ghosts.push({x:mix(p.x,x,k/6),y:mix(p.y,y,k/6),t:.1+k*.02,f:cos(heroQ??p.face)<0,d:facing(heroQ??p.face),n:floor(k*2)%WALK});fx.puff(p.x,p.y-8,5);p.x=x;p.y=y;p.ux=p.uy=0;p.face=atan2(e.y-y,e.x-x);p.inv_t=max(p.inv_t,.4);if(!FOES[e.k].boss)e.stun=max(e.stun,.22);take({k:'behind',T:.5,e,a:p.face,d:d*(2.4+.5*r)});fx.puff(x,y-8,4);snd('cloak');snd('draw_')},
 chaff(p,r){const[x1,y1]=ground(100);devs().push({k:'chaff',x:p.x,y:p.y,x0:p.x,y0:p.y,x1,y1,u:0,t:5+r,R:58});hold(p,'toss',.36);snd('toss')},
 skip(p,r,a,d){take({k:'skip',T:.09,a:p.mA??a,v:78/.09,got:[],d:d*(1+.25*r)});p.inv_t=max(p.inv_t,.17);if(isA('runner'))shiftUp(RULES.mom.dash);snd('dash')},
 pinball(p,r,a,d){take({k:'pinball',T:9,left:3+r,leg:null,last:null,d:d*(1.5+.25*r),rest:.02});snd('draw_')},
 trail(p,r){p.burn=4+.5*r;devs().push({k:'burn',x:p.x,y:p.y,P:[],t:p.burn+4,d:D.dmg*D.skill*(.9+.25*r)});hold(p,'plant',.2);snd('buzz')},
 slip(p,r){p.slip=3.5+.5*r;if(!inFocus)focusing(true);hold(p,'roar',.3);fx.ring(p.x,p.y,24,'#ff8a6a');snd('full')}};
// shared by the skills that were here before there were classes
const camoCost=()=>went('camo','still')&&hypot(S.p.ux||0,S.p.uy||0)<14?0:(9-.8*(rk('camo')||1))*(1-.15*rank('soft'));
function uncloak(hit){const p=S.p;if(!p.camo)return;p.camo=0;p.feltT=S.time+3;p.cd.camo=SKILLS.camo.cd;if(hit){p.amb=.25;p.ambK=2.5+.25*(rk('camo')||1)}snd('uncloak')}
function digOut(p){const R=RULES.dig.r,r=rk('digin')||1,d=D.dmg*D.skill*p.pow*(.8+.2*r)+(p.digS||0)*RULES.dig.give;p.digS=0;fx.ring(p.x,p.y,R,'#fff');fx.ring(p.x,p.y,R*.6,'#ffb35c');fx.crater(p.x,p.y+3,R*.5);fx.dust(p.x,p.y,26);fx.shake(11);fx.stop(.1);fx.punch(.05);snd('boom');snd('pay');circleTiles(p.x,p.y,R*.7,4,1);for(const e of S.E)if(mean(e)&&gapTo(e,p)<R+FOES[e.k].r)hurtFoe(e,d,{from:p,sk:1,heavy:1,kb:280,stun:.8})}

// ---- the moves that carry you ----
const slit=(e,a,L=26)=>slits.push({x:e.x,y:e.y-GUNZ,a:a+rr(-.5,.5),L,t:.24});
// walk p along a by n pixels, and tell o about everyone on the way
function through(p,a,n,o,pad=9){for(let q=n;q>0;q-=4){const s=min(4,q),b=move(p,cos(a)*s,sin(a)*s,4.5);for(const e of S.E)if(mean(e)&&!o.got.includes(e)&&gapTo(e,p)<FOES[e.k].r+pad)o.got.push(e);if(b)return b}return null}
const DO={
 // both hands in, a moment of nothing, and out with it
 pull(o,p,dt){const G=ownerOf({own:o.g});if(!G){o.t=o.T;return}const Y_=GIANTS[G.k].hand||27;p.inv_t=max(p.inv_t,.3);p.face=-PI/2;const k=min(1,dt*9);if(o.t<.62){move(p,(G.x-p.x)*k,(G.y+Y_-p.y)*k,4.5);if(random()<dt*40)fx.blood(G.x+rr(-6,6),G.y+Y_-21,rr(.6,2.5),2,26);fx.shake(1+o.t*5)}
  if(o.t>.62&&!o.cut){o.cut=1;fx.stop(.16);fx.slow(.9);fx.punch(.07);fx.shake(12);fx.blood(G.x,G.y+Y_-21,PI/2,70,30);fx.pool(G.x,G.y+Y_-5,20);snd('tear');snd('snap');snd('flesh');p.vy+=210;p.hp=min(D.hp,p.hp+D.hp*.25);dropItem(mkItem(G.lvl+1,.6),G.x,G.y+Y_+3)}
  if(o.t>.95&&!o.gone){o.gone=1;giantDies(G)}},
 // both arms up, or the free one alone, and then the sky comes down where you point
 flash(o,p,dt){const F=RULES.flash;if(o.t<F.hit){[o.x,o.y]=skyAt(F.range);const f=freeHand(),q=o.t/F.hit,a=handSpot(f??0),b=handSpot(f??-1),h=random()<.5?a:b;if(f===null){if(random()<dt*30*q)fx.arc(p.x+a[0],p.y+a[1],p.x+b[0],p.y+b[1],1)}else if(random()<dt*30*q){const w=random()*6.3;fx.arc(p.x+a[0],p.y+a[1],p.x+a[0]+cos(w)*15,p.y+a[1]+sin(w)*13,1)}
  if(!o.up&&o.t>F.hit-.13){o.up=1;upward(f??-2)}if(random()<dt*24*q)fx.arc(p.x+h[0],p.y+h[1],p.x+h[0]+rr(-10,10),p.y+h[1]-rr(8,22),1);if(random()<dt*34*q)fx.arc(o.x+rr(-14,14),o.y+rr(-7,7),o.x+rr(-10,10),o.y-rr(6,24)*q,1);return}
  if(o.cut)return;o.cut=1;strikeAt(o.x,o.y,F.r,D.dmg*D.skill*(p.pow||1)*(F.dmg+F.up*(rk('arc')||1)),{stun:F.stun,kb:F.kb,heavy:1,set:1,tear:.9},1);circleTiles(o.x,o.y,F.r*.7,F.demo,1);fx.crater(o.x,o.y+2,15);fx.dust(o.x,o.y,14);fx.shake(8);fx.stop(.07);fx.punch(.04)},
 dashcut(o,p,dt){if(o.t<=o.run+dt){p.face=o.a;through(p,o.a,o.v*dt,o,11);fx.ghost(p);if(random()<.7)fx.dust(p.x,p.y+3,1)}
  else if(!o.cut&&o.t>o.run+.15){o.cut=1;if(o.got.length){fx.stop(.09);fx.shake(5);fx.punch(.03);snd('slice',o.got.length);snd('flesh')}for(const e of o.got)if(!e.dead){slit(e,o.a,30);hurtFoe(e,o.d,{from:p,sk:1,heavy:1,tear:1.5,stun:.45})}}},
 whirl(o,p,dt){if((o.beat-=dt)<=0){o.beat+=.17;const A=D.arms.filter(isMelee),R=max(26,...A.map(q=>q.w.reach))+4;snd('swing');circleTiles(p.x,p.y,R*.62,.6,1);let n=0;for(const e of S.E)if(mean(e)&&gapTo(e,p)<R+FOES[e.k].r&&clearTo(p,e)){hurtFoe(e,o.d*(1+.15*(A.length-1)),{from:p,sk:1,kb:-22,tear:1.3});n++}if(n){fx.shake(2.2);fx.stop(.02);snd('hit');snd('flesh')}}},
 rush(o,p,dt){if(o.t<.14){p.face=o.a;return}if(p.mA!=null)o.a+=clamp(angDiff(p.mA,o.a),-1.7*dt,1.7*dt);p.face=o.a;const c=cos(o.a),s=sin(o.a);let b=null;for(let q=245*dt;q>0&&!b;q-=3){b=move(p,c*min(3,q),s*min(3,q),5);if(b){const m=at(...b),stop=m<0||m===HULL||m===GATE||m===CONC&&!o.far;hurtTile(...b,stop?4:o.far?40:9,1);fx.shake(4);snd('break',m);if(!stop&&!solid(...b))b=null}}
  if(random()<dt*24)fx.dust(p.x-c*8,p.y+5,1);
  for(const e of S.E)if(mean(e)&&!o.car.includes(e)&&gapTo(e,p)<FOES[e.k].r+12&&abs(angDiff(atan2(e.y-p.y,e.x-p.x),o.a))<1.5){if(FOES[e.k].boss){crash(o,p,[e]);return}o.car.push(e);hurtFoe(e,o.d*.35,{from:p,sk:1,heavy:1,tear:.5});fx.stop(.03);fx.shake(3)}
  let jam=0;o.car=o.car.filter(e=>!e.dead);o.car.forEach((e,i)=>{const a=o.a+((i+1>>1)*(i&1?1:-1))*.42,x=p.x+cos(a)*(FOES[e.k].r+10),y=p.y+sin(a)*(FOES[e.k].r+10);if(move(e,x-e.x,y-e.y,FOES[e.k].r)&&gapTo(e,p)>FOES[e.k].r+18)jam=1;e.stun=max(e.stun,.2);e.vx=e.vy=0});
  if(b||jam)crash(o,p,o.car);else if(o.t>=o.T){for(const e of o.car)hurtFoe(e,o.d*.6,{from:p,sk:1,heavy:1,kb:270,stun:.5});if(o.car.length)snd('slam')}},
 haul(o,p,dt){const e=o.e;if(e&&e.dead){o.t=o.T;return}const L=o.t<.16?0:min(1,(o.t-.16)/.14);if(e&&!o.gone){p.face=o.t<.1?atan2(e.y-p.y,e.x-p.x):aim.on?aimAngle(p):p.face;e.stun=max(e.stun,.4);e.vx=e.vy=0;const c=cos(p.face),s=sin(p.face),k=min(1,dt*18);e.x+=(p.x+c*(14-12*L)-e.x)*k;e.y+=(p.y+s*(12-11*L)+.4-e.y)*k;e.up=34*L*(2-L)}
  if(o.t>.44&&!o.gone){o.gone=1;const[x1,y1]=ground(130),D_=hypot(x1-p.x,y1-p.y),a=D_<24?p.face:atan2(y1-p.y,x1-p.x),n=max(46,D_);devs().push({k:'thrown',own:1,e,x:p.x,y:p.y,a,n,u:0,go:0,z:34,d:o.d,spin:random()*6});fx.kick(a,4);snd('whoosh');snd('toss')}},
 behind(o,p,dt){p.face=o.a=atan2(o.e.y-p.y,o.e.x-p.x)||o.a;if(o.t>.13&&!o.cut){o.cut=1;const e=o.e;if(!e.dead){slit(e,p.face,30);fx.stop(.1);fx.shake(5);fx.punch(.035);snd('slice',3);snd('flesh');hurtFoe(e,o.d,{from:p,sk:1,blind:1,heavy:1,tear:1.4,stun:.7,kb:40})}}},
 skip(o,p,dt){through(p,o.a,o.v*dt,o,9);p.ux=cos(o.a)*150;p.uy=sin(o.a)*150;fx.ghost(p);for(const e of o.got)if(e.sk_!==o.n){e.sk_=o.n;if(o.stone!==undefined&&!o.paid){o.paid=1;p.stone=min(5,o.stone+1);p.stT=1.8;p.pr=min(D.pr,p.pr+costOf('skip'));p.cd.skip=0;if(p.stone>1)fx.num(p.x,p.y-46,'x'+p.stone,'#ffb27a')}slit(e,o.a,22);hurtFoe(e,o.d,{from:p,sk:1,tear:1.2,stun:.15});snd('hit');fx.stop(.02)}},
 pinball(o,p,dt){p.inv_t=max(p.inv_t,.22);if(!o.leg){if((o.rest-=dt)>0)return;if(o.fin_){const e=o.last,R=38;o.t=o.T;fx.crater(p.x,p.y+3,16);fx.ring(p.x,p.y,R,'#ffb27a');fx.dust(p.x,p.y,16);fx.shake(9);fx.stop(.1);fx.punch(.05);snd('slam');snd('boom');circleTiles(p.x,p.y,18,4,1);if(e&&!e.dead){slit(e,p.face,34);hurtFoe(e,D.dmg*D.skill*p.pow*.9*(o.i||1),{from:p,sk:1,heavy:1,tear:1.6,stun:1})}for(const q of S.E)if(q!==e&&mean(q)&&gapTo(q,p)<R+FOES[q.k].r)hurtFoe(q,o.d,{from:p,sk:1,heavy:1,kb:160,stun:.5});return}let b=null,m=140;for(const e of S.E)if(mean(e)&&e!==o.last){const g_=gapTo(e,p);if(g_<m&&sees(p,e)){m=g_;b=e}}if(!b&&o.last&&mean(o.last))b=o.last;if(!b||o.left<=0){if(o.end&&o.last&&!o.last.dead){o.fin_=1;o.rest=.17;p.face=atan2(o.last.y-p.y,o.last.x-p.x);snd('servo');return}o.t=o.T;return}
   const a=atan2(b.y-p.y,b.x-p.x),R=FOES[b.k].r+14;let x=b.x+cos(a)*R,y=b.y+sin(a)*R;if(blocked(x,y,4.5)){x=b.x-cos(a)*R;y=b.y-sin(a)*R}if(blocked(x,y,4.5)){x=p.x;y=p.y}o.leg={e:b,x0:p.x,y0:p.y,x1:x,y1:y,u:0,a};o.left--;o.i=(o.i||0)+1;p.face=a;snd('dash')}
  const g_=o.leg,e=g_.e;g_.u=min(1,g_.u+dt/.11);p.x=mix(g_.x0,g_.x1,g_.u);p.y=mix(g_.y0,g_.y1,g_.u);fx.ghost(p);if(g_.u>.5&&!g_.hit){g_.hit=1;if(!e.dead){slit(e,g_.a,26);hurtFoe(e,o.d,{from:p,sk:1,heavy:1,tear:1.3,stun:.35});if(o.shift)shiftUp(.12);fx.stop(o.shift?.02:.035);fx.shake(3);snd('slice',o.i);snd('flesh')}}if(g_.u>=1){o.last=e;o.leg=null;o.rest=.05}}};
function crash(o,p,l){o.t=o.T;const c=cos(o.a),s=sin(o.a);fx.shake(10);fx.stop(.1);fx.punch(.05);fx.kick(o.a,7);fx.dust(p.x+c*14,p.y+s*12,18);fx.ring(p.x+c*10,p.y+s*10,34,'#d8d2bb');snd('boom');snd('slam');circleTiles(p.x+c*16,p.y+s*16,17,6,1);p.vx=-c*150;p.vy=-s*150;p.lnd=.12;for(const e of l)if(!e.dead)hurtFoe(e,o.d,{from:p,sk:1,heavy:1,kb:90,stun:1.4,tear:.6});for(const e of S.E)if(mean(e)&&!l.includes(e)&&hypot(e.x-p.x-c*14,e.y-p.y-s*14)<30+FOES[e.k].r)hurtFoe(e,o.d*.5,{from:p,sk:1,heavy:1,kb:180,stun:.5})}
function doStep(dt){const o=doing,p=S.p;o.t+=dt;DO[o.k](o,p,dt);if(doing===o&&o.t>=o.T){doing=null;p.cbt=.5;if(o.e?.up&&!o.gone)o.e.up=0}}

// ---- what you leave on the field ----
let lures=[],foils=[],turnedN=0;           // stand-ins, live foil clouds, how many machines are on your side
let alert_=0;                             // how long ago something near you was awake
function fieldStep(){lures=[];foils=[];turnedN=0;alert_=max(0,alert_-1/60);for(const o of S.dev||[]){if(o.k==='decoy')lures.push(o);if(o.k==='chaff'&&o.u>=1)foils.push(o)}for(const e of S.E)if(!e.dead){if(e.ally>0)turnedN++;else if(e.st!=='idle'&&e.st!=='under'&&gapTo(e,S.p)<230)alert_=1.6}if(!unseen())spotted={x:S.p.x,y:S.p.y}}
const inFoil=o=>foils.some(c=>gapTo(c,o)<c.R),unseen=()=>!!S.p.camo||S.p.veil>0||inFoil(S.p);
const lureNow=()=>{let b=null,m=260;for(const o of lures){const d=gapTo(o,S.p);if(d<m){m=d;b=o}}return b||(unseen()?spotted:S.p)}; // where the paths of the machines lead
const fly2=(o,dt,T_)=>{o.u=min(1,o.u+dt/T_);o.x=mix(o.x0,o.x1,o.u);o.y=mix(o.y0,o.y1,o.u);o.z=sin(o.u*PI)*26+14*(1-o.u);return o.u>=1};
const DEV={
 // a storm over one spot. It drifts after your aim, and most of what falls out of it finds a machine
 storm(o,dt){const Q=RULES.storm;o.t-=dt;o.u=min(1,(o.u||0)+dt*4);let x,y;if(o.front){let b=null,m=230;for(const e of S.E)if(mean(e)&&e.st!=='idle'&&gapTo(e,S.p)<260){const q=gapTo(e,o);if(q<m){m=q;b=e}}x=b?b.x:o.x;y=b?b.y:o.y}else[x,y]=skyAt(Q.range+20);const d=hypot(x-o.x,y-o.y),v=min(d,(o.front?96:Q.v)*dt);if(d>2){o.x+=(x-o.x)/d*v;o.y+=(y-o.y)/d*v}
  if(o.n>0&&(o.cd-=dt)<=0){o.cd+=o.every*rr(.75,1.25);o.n--;const l=S.E.filter(e=>mean(e)&&gapTo(e,o)<o.R+FOES[e.k].r+8),e=l.length&&random()<.82?pick(l):null;strikeAt(e?e.x+rr(-3,3):o.x+rr(-1,1)*o.R,e?e.y+rr(-2,2):o.y+rr(-.8,.8)*o.R,Q.hit,o.d,{stun:.22})}
  if(random()<dt*16){const a=random()*6.3,q=o.R*rr(.2,1);fx.arc(o.x+cos(a)*q,o.y+sin(a)*q*.8,o.x+cos(a+.9)*q,o.y+sin(a+.9)*q*.8-rr(0,12),1)}return o.n>0||o.t>0},
 // a live field that goes where you go. It lashes out at whatever is nearest and burns rounds out of the air
 field(o,dt){const p=S.p,F=RULES.field;o.t-=dt;o.x=p.x;o.y=p.y;if((o.cd-=dt)<=0){o.cd+=F.every;const l=S.E.filter(e=>mean(e)&&gapTo(e,p)<o.R+FOES[e.k].r&&(gapTo(e,p)<24||sees(p,e))).sort((x,y)=>gapTo(x,p)-gapTo(y,p)).slice(0,(o.cage?1:F.n)+rank('longarc'));for(const e of l){bolts.push({P:[freeHand()??{x:p.x+rr(-5,5),y:p.y-rr(8,20),g:1},e],t:.15,w:.8});hurtFoe(e,o.d,{from:p,sk:1,steam:1,tear:.4})}if(l.length)snd('bolt')}
  if((o.z-=dt)<=0||o.cage){const s=S.shots.find(s=>s.foe&&hypot(s.x-p.x,s.y-p.y)<o.R);if(s){o.z=F.shot;S.shots.splice(S.shots.indexOf(s),1);const h=freeHand(),q=h===null?[0,-GUNZ]:handSpot(h);fx.arc(p.x+q[0],p.y+q[1],s.x,s.y-GUNZ,1);fx.sparks(s.x,s.y-GUNZ,random()*6,4)}}
  if(random()<dt*44*min(1,o.t*2)){const a=random()*6.3,b=a+rr(.4,1.3),q=o.R*rr(.5,1),w=o.R*rr(.4,.95);fx.arc(p.x+cos(a)*q,p.y+sin(a)*q*.8,p.x+cos(b)*w,p.y+sin(b)*w*.8,1)}return o.t>0},
 gun(o,dt){o.t-=dt;o.up=min(1,o.up+dt*4);o.hot=max(0,o.hot-dt);if((o.cd-=dt)<=0){let b=null,m=150;for(const e of S.E)if(mean(e)&&e.st!=='idle'){const d=gapTo(e,o);if(d<m&&sees(o,e)){m=d;b=e}}if(b){const a=atan2(b.y-o.y,b.x-o.x);o.a+=clamp(angDiff(a,o.a),-.9,.9);if(abs(angDiff(a,o.a))<.12){o.cd=.32;o.hot=.09;const x=o.x+cos(a)*10,y=o.y+sin(a)*8;shot(x,y,a+rr(-.02,.02),400,o.d,0,{life:.5,b:.2,kb:18,ty:'smg'});S.shots[S.shots.length-1].sent=1;fx.muzzle(o.x+cos(a)*15,o.y-13+sin(a)*13,a);snd('smg')}else o.cd=.04}else o.cd=.12}if(o.t<=0){fx.bits(o.x,o.y-6,['#a3a59b','#565950'],9);fx.puff(o.x,o.y-6,3);snd('pop')}return o.t>0},
 blade(o,dt){const p=S.p;o.t+=dt;const out_=o.t<.5&&!o.turn,x=o.x,y=o.y;if(out_){const v=430*(1-o.t/.5);o.x+=cos(o.a)*v*dt;o.y+=sin(o.a)*v*dt;const i=floor(o.x/T),j=floor(o.y/T);if(solid(i,j)){hurtTile(i,j,2.5,1);if(solid(i,j)){o.x=x;o.y=y;o.turn=1;o.t=.62}fx.sparks(x,y-GUNZ,o.a+PI,5);snd('clank')}}
  else if(o.t>.62){const a=atan2(p.y-o.y,p.x-o.x),v=min(420,120+(o.t-.62)*620);o.x+=cos(a)*v*dt;o.y+=sin(a)*v*dt;if(gapTo(o,p)<13){recall(1);return false}}
  for(const e of S.E)if(mean(e)&&gapTo(e,o)<FOES[e.k].r+o.R&&!(o.bit.get(e)>mine)){o.bit.set(e,mine+.2);hurtFoe(e,o.d,{from:p,sk:1,tear:1.4,stun:.12});snd('hit');fx.shake(1.4)}if((o.wh=(o.wh||0)-dt)<=0){o.wh=.16;snd('swing')}return lent!==''},
 thrown(o,dt){const e=o.e,s=dt/.36;o.u=min(1,o.u+s);const n=o.n*s;let hit=null;if(e){if(e.dead){return false}hit=move(e,cos(o.a)*n,sin(o.a)*n,FOES[e.k].r);o.x=e.x;o.y=e.y;e.up=o.z=o.low?16*sin(o.u*PI):34*(1-o.u*o.u)+10*sin(o.u*PI);e.stun=max(e.stun,.3)}else{hit=move(o,cos(o.a)*n,sin(o.a)*n,5);o.z=34*(1-o.u*o.u)+10*sin(o.u*PI);o.spin+=dt*9}
  if(!hit)for(const q of S.E)if(q!==e&&mean(q)&&o.u>.25&&gapTo(q,o)<FOES[q.k].r+9){hit=1;break}
  if(o.u<1&&!hit)return true;if(e)e.up=0;const R=30,wall=Array.isArray(hit);fx.crater(o.x,o.y+2,13);fx.dust(o.x,o.y,16);fx.shake(8);fx.stop(.07);fx.punch(.03);snd('slam');snd('boom');if(!e){fx.bits(o.x,o.y-4,['#807f75','#9b998c','#504f47'],20);snd('break',CONC)}circleTiles(o.x,o.y,17,wall?5:3,1);for(const q of S.E)if(q===e||mean(q)&&gapTo(q,o)<R+FOES[q.k].r)hurtFoe(q,o.d*(q===e&&wall?1.4:1),{from:S.p,sk:1,heavy:1,kb:q===e?20:150,stun:q===e?1.2:.6,tear:.7});return false},
 well(o,dt){if(o.u<1){if(fly2(o,dt,.34)){fx.ring(o.x,o.y,o.R,volt().pale);snd('magnet')}return true}o.t-=dt;const R=o.R;
  for(const e of S.E)if(mean(e)&&!FOES[e.k].boss){const d=gapTo(e,o);if(d<R&&d>5){const v=min(d,(70+150*(1-d/R))/sqrt(max(.6,FOES[e.k].mass))*dt),a=atan2(o.y-e.y,o.x-e.x);move(e,cos(a)*v,sin(a)*v,FOES[e.k].r);if(d<20)e.stun=max(e.stun,.12)}}
  S.shots=S.shots.filter(s=>{if(!s.foe)return true;const d=gapTo(s,o);if(d<15){o.ate++;fx.sparks(o.x,o.y-16,random()*6,3);return false}if(d<R){const v=hypot(s.vx,s.vy),a=atan2(s.vy,s.vx),b=a+clamp(angDiff(atan2(o.y-s.y,o.x-s.x),a),-7*dt,7*dt);s.vx=cos(b)*v;s.vy=sin(b)*v}return true});
  if(o.press&&(o.press-=dt)<=0){o.press+=.3;let n=0;for(const e of S.E)if(mean(e)&&gapTo(e,o)<34+FOES[e.k].r){n++;hurtFoe(e,o.d*.3,{from:{x:o.x,y:o.y-6},me:1,sk:1,steam:1,tear:.7,nc:1,tick:1,stun:FOES[e.k].boss?0:.4});fx.arc(e.x,e.y-14,o.x,o.y-14,1)}if(n){fx.shake(1.6);snd('zap')}}
  if(random()<dt*46){const a=random()*6.3,q=rr(18,R*.8);fx.arc(o.x+cos(a)*q,o.y+sin(a)*q*.8,o.x,o.y-14,1)}if(o.t>0)return true;
  if(o.flip){fx.ring(o.x,o.y,R,volt().core);fx.shake(7);fx.stop(.05);snd('snap');snd('boom');const l=S.E.filter(e=>mean(e)&&gapTo(e,o)<R*.75+FOES[e.k].r).sort((a,b)=>gapTo(a,o)-gapTo(b,o));l.forEach((e,i)=>{const a=gapTo(e,o)>7?atan2(e.y-o.y,e.x-o.x):i*2.4;if(FOES[e.k].boss||i>4){hurtFoe(e,o.d,{from:{x:o.x,y:o.y},me:1,sk:1,heavy:1,steam:1,kb:260,stun:.6});return}devs().push({k:'thrown',own:1,low:1,e,x:e.x,y:e.y,a,n:125,u:0,go:0,z:4,d:o.d,spin:0})});return false}
  if(o.press){fx.ring(o.x,o.y,30,volt().mid);snd('snap');return false}
  fx.blast(o.x,o.y-8,34);fx.ring(o.x,o.y,48,volt().core);for(let k=0;k<9;k++)fx.arc(o.x,o.y-10,o.x+rr(-46,46),o.y+rr(-36,30),1);snd('snap');wet(o.x,o.y);for(const e of S.E)if(mean(e)&&gapTo(e,o)<46+FOES[e.k].r)hurtFoe(e,o.d*(1+min(1,o.ate*.1)),{from:S.p,sk:1,heavy:1,stun:.8,steam:1});return false},
 decoy(o,dt){o.t-=dt;o.hit=max(0,o.hit-dt);if(o.t>0&&o.hp>0)return true;fx.ring(o.x,o.y,46,'#dfeae6');for(let k=0;k<26;k++)parts.push({x:o.x+rr(-5,5),y:o.y+rr(-2,2),z:rr(4,30),vx:rr(-60,60),vy:rr(-40,40),vz:rr(20,110),c:pick(['#dfeae6','#9fb8b4','#7f9a97']),s:1});snd('chaff');for(const e of S.E)if(mean(e)&&gapTo(e,o)<48+FOES[e.k].r&&!FOES[e.k].boss){e.stun=max(e.stun,1.3);e.lost_=2}return false},
 chaff(o,dt){if(o.u<1){if(fly2(o,dt,.3)){fx.puff(o.x,o.y-8,9);fx.ring(o.x,o.y,o.R,'#dfeae6');snd('chaff')}return true}return(o.t-=dt)>0},
 burn(o,dt){o.t-=dt;const P=o.P=o.P.filter(q=>(q[2]-=dt)>0);for(const e of S.E)if(mean(e)&&onFloor(e)&&hypot(e.x-S.p.x,e.y-S.p.y)<330){const r=FOES[e.k].r+4;for(const q of P)if(abs(q[0]-e.x)<r&&abs(q[1]-e.y)<r){hurtFoe(e,o.d*dt,{quiet:1,steam:1});e.slw=max(e.slw||0,.25);if(random()<dt*14)fx.arc(e.x+rr(-6,6),e.y,e.x+rr(-6,6),e.y-rr(8,24),1);break}}
  if(o.wake&&(o.cd-=dt)<=0){o.cd=.25;let n=0;for(const e of S.E)if(mean(e)&&hypot(e.x-S.p.x,e.y-S.p.y)<330){let b=null,m=44+FOES[e.k].r;for(let i=0;i<P.length;i+=2){const q=hypot(P[i][0]-e.x,P[i][1]-e.y);if(q<m){m=q;b=P[i]}}if(b){bolts.push({P:[{x:b[0],y:b[1],g:1},e],t:.15,w:.8,f:1});hurtFoe(e,o.d*.4,{from:{x:b[0],y:b[1]},me:1,sk:1,steam:1,tear:.3,tick:1});if(++n>3)break}}if(n)snd('zip')}
  return o.t>0&&(P.length>0||S.p.burn>0)}};
function burnStep(){const p=S.p,o=devs().find(q=>q.k==='burn'&&(q.live??=1));if(!o)return;const l=o.P[o.P.length-1];if(!l||hypot(l[0]-p.x,l[1]-p.y)>6){o.P.push([p.x,p.y+3,o.loop?4.6:3.4]);if(o.loop)closeRing(o,p)}}
// your own things move on your clock, the rest on the world's
function devStep(dt,w){const p=S.p;if(p.veil>0)p.veil-=dt;const l=S.dev,n=l?.length;if(n){const k=l.filter(o=>o.own||w?DEV[o.k](o,dt):true);S.dev=[...k,...l.slice(n)]}} // what one of them leaves behind while it goes off comes after
// the weapon comes back to your hand
function recall(caught){if(!lent)return;lent='';if(S.dev)S.dev=S.dev.filter(o=>o.k!=='blade');stats();if(caught){snd('catch');fx.sparks(S.p.x+cos(S.p.face)*8,S.p.y-GUNZ,S.p.face,4);S.p.act=.8}}
// everything a class has going, gone: a new stage, a death, a load
function classOff(){doing=null;if(shieldE)shieldE.e.up=0;shieldE=null;bolts=[];slits=[];lures=[];foils=[];lent='';S.dev=[];const p=S.p;Object.assign(p,{camo:0,dig:0,digS:0,dump:0,burn:0,slip:0,amb:0,veil:0,fury:0,pay:0,mom:0,gr:0,gath:0,spool:0,stone:0,back:null});alert_=0;camK=0;spotted={x:p.x,y:p.y}}

// ---- who a machine is after: you, a stand-in, the place it last saw you, or, once it is turned, its own kind ----
function quarry(e){const p=S.p,as=(o,fake)=>({x:o.x,y:o.y,over:0,face:0,sw:-1,ux:0,uy:0,o,fake});
 if(e.ally>0){let b=null,m=230;for(const o of S.E)if(o!==e&&mean(o)&&(o.st!=='idle'||gapTo(o,e)<70)){const d=gapTo(o,e);if(d<m&&sees(e,o)){m=d;b=o}}return b?as(b,'foe'):as(p,'friend')}
 const hid=unseen()||e.lost_>0||foils.length&&inFoil(e);if(!hid){const l=e.ls||(e.ls={x:0,y:0});l.x=p.x;l.y=p.y;e.lk=0;if(p.dig>0)return p}
 let b=null,m=hid?200:gapTo(p,e)*1.6+30;for(const o of lures){const d=gapTo(o,e);if(d<m&&d<200){m=d;b=as(o,'decoy')}}
 if(turnedN)for(const o of S.E)if(o.ally>0&&!o.dead&&!(o.lie>0)){const d=gapTo(o,e)*1.3;if(d<min(m,120)){m=d;b=as(o,'foe')}}
 return b||(hid?as(e.ls||spotted,'spot'):p)}
// a blow on whatever it is that isn't you
function dent(o,d,e){if(o.k==='decoy'){o.hp--;o.hit=.12;fx.bits(o.x,o.y-14,['#dfeae6','#9fb8b4'],5);snd('clank')}else if(!o.dead)hurtFoe(o,d*RULES.turned*(e?.kept||1),{from:e,kb:70,tear:.8})}
function meet(p,d,e){if(p.fake){if(p.o&&p.fake!=='spot'&&p.fake!=='friend'&&!(e.mtT>S.time)){e.mtT=S.time+.5;dent(p.o,d,e)}return''}return e.ally>0?'':hurtHero(d,e.x,e.y,0,e)} // it ran into what it was after
// a round of theirs that finds something else first
function sideShot(s){for(const o of lures)if(hypot(s.x-o.x,s.y-o.y)<8){dent(o,0);return true}for(const e of S.E)if(e.ally>0&&!e.dead&&hypot(s.x-e.x,s.y-e.y)<s.r+FOES[e.k].r+1){hurtFoe(e,s.d*RULES.turned,{from:{x:s.x-s.vx*.1,y:s.y-s.vy*.1},kb:30});return true}return false}
// a shell from a turned machine, on its way down
function allyMark(m,dt){if((m.t-=dt)>0)return true;fx.blast(m.x,m.y,m.r);fx.shake(4);snd('boom');circleTiles(m.x,m.y,m.r-4,m.b||2);for(const e of S.E)if(mean(e)&&hypot(e.x-m.x,e.y-m.y)<m.r+FOES[e.k].r)hurtFoe(e,m.d*RULES.turned,{from:{x:m.x,y:m.y},heavy:1,kb:120,stun:.3});return false}
// its swing, tried against everything but you. Once a blow
function sideBlow(e){if(!lures.length&&!turnedN||e.hitO===e.sc0||e.sw&&e.sc<STROKE)return;const R=FOES[e.k].r+(man(e)?26*boneOf(mechOf(e)):11);for(const o of e.ally>0?S.E:[...lures,...S.E.filter(q=>q.ally>0)]){if(o===e||o.dead||e.ally>0&&!mean(o))continue;const d=gapTo(o,e);if(d>R+(o.k==='decoy'?5:FOES[o.k].r)||abs(angDiff(atan2(o.y-e.y,o.x-e.x),e.dir))>1.15)continue;e.hitO=e.sc0;dent(o,e.lp,e);snd('hit');fx.stop(.02);return}}
// the things a class puts on a machine: a charge, a running wound, a turned head
function marksOn(e,dt){if(e.lost_>0)e.lost_-=dt;if(e.vp>0&&(e.vp-=dt)<=0){e.vp=0;if(e.vol>0)setOff(e);if(e.dead)return true}if(e.vol>0){e.vol-=dt;if(random()<dt*5*(e.vn||1)){const z=e.hi?e.z:0;fx.arc(e.x-6,e.y-z-rr(4,24),e.x+6,e.y-z-rr(4,24),1)}}if(e.wd>0){e.wd-=dt;hurtFoe(e,e.wdD*dt,{quiet:1});if(e.wd<=0)e.wdD=0;if(random()<dt*14)fx.blood(e.x,e.y,random()*6,1,14);if(e.dead)return true}
 if(e.ally>0&&(e.ally-=dt)<=0){e.ally=e.kept=0;for(let k=0;k<8;k++)fx.arc(e.x+rr(-9,9),e.y-rr(0,30),e.x+rr(-9,9),e.y-rr(0,30),1);fx.puff(e.x,e.y-10,6);snd('snap');if(e.wr){const R=RULES.wire.r;fx.shake(5);circleTiles(e.x,e.y,17,3,1);for(const o of S.E)if(o!==e&&mean(o)&&gapTo(o,e)<R+FOES[o.k].r){bolts.push({P:[{x:e.x,y:e.y-12,g:1},o],t:.24,w:1.3,f:1});hurtFoe(o,e.wr,{me:1,from:{x:e.x,y:e.y},sk:1,heavy:1,stun:.6,kb:140,steam:1,part:null})}}e.hp=0;kill(e,{blast:1});return true}
 if(e.ally>0&&!e.dog&&random()<dt*4)fx.arc(e.x-4,e.y-rr(16,30),e.x+4,e.y-rr(16,30),1);return false}
// it lost you: it goes to where you were, looks around, and after a while it switches off again
function search(e,p,d,s,dt,go){if(d>15&&(e.lk||0)<.4){go();return}e.lk=(e.lk||0)+dt;e.dir+=sin(e.lk*3.2+(e.x%6))*dt*2.6;if(e.lk>2.6){e.lk=0;e.st='idle';e.hold=false;fx.num(e.x,e.y-16,'?','#9fb8b4',1)}}

// ---- poses. The same body coordinates as pose.js: forward, out to the weapon side, up ----
const HAUL=[[0,5,-8,-7,.1,.5,1.6,-4,4],[.14,12,-4,-9,.5,3.8,4.6,-4,7],[.3,4,-7,9,.3,0,2.4,-4,6],[.42,0,-5.5,14,.1,-2.4,.8,-5,5],[.6,-3,-6,13,-.1,-3.4,.6,-6,5],[.68,15,-3,3,1,4.6,3.2,-4,8],[.8,13,-1,-7,1.15,5,3.8,-4,9],[1,5,-8,-7,.3,1,1.6,-4,5]],
 TOSS=[[0,3,-8,-10,0,0,1,-3,3],[.3,-7,-10,3,-.7,-2,1.6,-5,4],[.52,6,-7,11,.2,1,1.6,-4,5],[.66,15,-3,4,.9,3.6,2.6,-4,8],[1,8,-7,-6,.3,1,1.4,-4,5]],HAULS=slopesOf(HAUL,10),TOSSS=slopesOf(TOSS,10);
const LOWG={g:[-3,8.5,-10],d:unit([-.6,.5,-.62])},off_=(K,M,u)=>{const v=curveAt(K,M,clamp(u,0,1));return{l:[v[0],v[1],v[2]],tw:v[3],ln:v[4],cr:v[5],ft:[v[6],v[7],0,0]}};
const bothOut=P=>{if(second())P.l=flip3(P.g),P.ld=flip3(P.d);return P}; // a weapon in each hand: the left one mirrors the right
// [name, pose, seconds to get there] of the move you are in
function doPose(dir,fwd){const o=doing,F=handsOnly(),n='do'+o.k+o.n,K=(k,t,f)=>F?punchAt(f,t):bothOut(keyAt(k,t));if(WAYPOSE[o.k])return WAYPOSE[o.k](o,n,K);
 switch(o.k){
  case'pull':return o.t<.62?[n+'a',{...LOWG,l:[13.5,-1.6,-5+sin(mine*60)*.5],ld:unit([.95,.1,-.1]),tw:.7,ln:6.4,cr:5.2,ft:[-6,7,0,0]},.12]:[n+'b',{...LOWG,l:[1.5,-7,1],tw:-.5,ln:-4.6,cr:2.6,ft:[7,-6,0,0]},.05];
  // a fist round the middle of you
  case'held':{const k=sin(mine*15),q=sin(mine*11+1);return[n,{...LOWG,g:[5,8.5+q,11+k*3],d:unit([.25,.5,1]),l:[4,-8.5+k,11-q*3],ld:unit([.25,-.5,1]),tw:k*.22,ln:-1.5,cr:0,ft:[k*5,-k*5,2+q,2-q]},.08]}
  case'dashcut':{const u=o.t<o.run?mix(.8,1.16,o.t/o.run):mix(1.16,1.75,min(1,(o.t-o.run)/(o.T-o.run)));return[n,K('flat',u,'lunge'),.05]}
  case'flash':{const F=RULES.flash,q=o.t/F.hit,C=castArt('call',0,dir),W=castArt('down',0,dir),v=clamp((o.t-F.hit-.18)/.24,0,1);return o.t<F.hit?[n+'a',{...C,ln:C.ln-2.4*q,cr:C.cr-.8*q},.16]:[n+'b',{...W,ln:W.ln-3*v,cr:W.cr-3.4*v},.05]}
  case'whirl':return[n,{...K('spin',.82,'kick'),spin:-o.t*PI*2*2.6},.12];
  case'rush':return[n,{g:[1,8.5,-8],d:unit([-.72,.4,-.5]),l:[10.5,-1.5,-1],tw:-.95,ln:o.t<.14?1:6.2,cr:3,tk:.6},.1];
  case'haul':return[n,{...LOWG,...off_(HAUL,HAULS,o.t/o.T)},.08];
  case'behind':return[n,K('pierce',o.t<.13?mix(.62,1,o.t/.13):mix(1,1.7,(o.t-.13)/(o.T-.13)),'cross'),.04];
  case'skip':return[n,K('lunge',1.05+o.t,'lunge'),.03];
  case'pinball':{const u=o.leg?.u??1,i=(o.i||0)&1;return[n+(o.i||0),K(i?'flat':'sweep',mix(.8,1.3,u),i?'hay':'hook'),.04]}}
 return['stance',{...GUARDUP},.1]}
// casting: what the free hand does
const POINT=[unit([.96,-.08,.24]),unit([.96,.08,.24])]; // a hand that holds a weapon points it, and the bolt leaves its tip
const CASTS={call:{g:[5,8.6,12.4],d:unit([.3,.16,1]),l:[-2.6,-8.6,13],ld:unit([-.16,-.16,1]),tw:.12,ln:-.8,cr:.8,ft:[-5,5,0,0],palm:[2,2]},sky:{g:[5.5,7.5,-9.5],d:unit([.62,.3,-.72]),l:[.5,-6.5,14.4],ld:unit([.02,-.08,1]),tw:.2,ln:-1,cr:1.4,ft:[-5,6,0,0],palm:[2,2]},down:{g:[11.5,4.6,-7],d:unit([.8,-.05,-.6]),l:[11.5,-4.6,-7],ld:unit([.8,.05,-.6]),tw:0,ln:5,cr:6.2,ft:[-7,7,0,0],palm:[2,2]},boltL:{g:[0,9,-10],d:unit([-.3,.5,-.8]),l:[14.5,-3.5,3.4],ld:POINT[1],tw:.85,ln:.8,cr:2.4,ft:[-6,6,0,0],palm:[1,2]},boltR:{g:[14.5,3.5,3.4],d:POINT[0],l:[1,-9,-9],tw:-.85,ln:.8,cr:2.4,ft:[6,-6,0,0],palm:[2,1]},
 boltB:{g:[13.6,3.4,2],d:POINT[0],l:[14,-3.4,-.6],ld:POINT[1],tw:0,ln:3.6,cr:3.8,ft:[-8,6,0,0],palm:[2,2]},palm:{g:[-1,9.5,-12],d:unit([-.3,.5,-.8]),l:[14.5,-3.5,4],tw:.85,ln:-1.4,cr:2.4,ft:[-6,6,0,0],palm:[1,2]},set:{...LOWG,l:[11,-3,-16],tw:.5,ln:4.4,cr:6.4,ft:[-5,6,0,0]},burst:{g:[2,13,0],d:unit([.2,.8,.5]),l:[2,-13,0],ld:unit([.2,-.8,.5]),tw:0,ln:-1.8,cr:2.8,ft:[-5,5,0,0],palm:[2,2]},
 boltS:{g:[13.2,4.6,3],d:POINT[0],l:[13.8,-4.6,1.6],ld:POINT[1],tw:0,ln:2,cr:3,ft:[-7,6,0,0],palm:[2,2]},boltP:{g:[14,3,2],d:POINT[0],l:[14.4,-3,0],ld:POINT[1],tw:0,ln:5.4,cr:4.8,ft:[-9,7,0,0],palm:[2,2]},
 cloak:{g:[6,2,-7],d:unit([.3,-.5,-.8]),l:[7,-2.4,-1],tw:.2,ln:1.6,cr:3.2,ft:[-4,4,0,0]},roar:{g:[-2,11.5,-8],d:unit([-.4,.6,-.7]),l:[-2,-11.5,-8],ld:unit([-.4,-.6,-.7]),tw:0,ln:-3.4,cr:2.6,ft:[-6,6,0,0]}};
// the hand going back before a bolt: to the ribs for a quick one, both to the hip for the big one
const DRAWN={boltL:{g:[2,8,-9],d:unit([-.3,.5,-.8]),l:[2,-8.4,-3],ld:unit([.3,-.2,.93]),tw:-.3,ln:-.8,cr:2.2,ft:[-5,5,0,0]},boltR:{g:[2,8.4,-3],d:unit([.3,.2,.93]),l:[7,-6,-4],tw:.3,ln:-.8,cr:2.2,ft:[5,-5,0,0]},boltB:{g:[-3.4,7.6,-8.4],d:unit([-.5,.4,.77]),l:[.4,4.4,-6.8],ld:unit([-.5,-.4,.77]),tw:-.9,ln:1.4,cr:5,ft:[-7,6,0,0]},
 boltP:{g:[5.4,6.6,-2.4],d:unit([.2,-.5,.84]),l:[6,-5.4,-3.6],ld:unit([.2,.5,.84]),tw:-.35,ln:1.8,cr:4.6,ft:[-8,7,0,0],palm:[2,2]}};
// The same with something in the other hand. That arm trails low behind you, and the free one does all of it: out from the ribs, across the chest, then with your whole weight behind it.
// Written down for a weapon on the right, and turned over for one on the left
const TRAIL={g:[-5,9.4,-8],d:unit([-.78,.3,-.55])},BESIDE={g:[-1,10,-9.6],d:unit([-.26,.54,-.8])},ONE={boltM:{...TRAIL,l:[13.8,-6.6,5],tw:.3,ln:.2,cr:2.2,ft:[6,-6,0,0],palm:[1,2]},boltH:{g:[-7.4,8.4,-6],d:unit([-.86,.26,-.4]),l:[15.6,-2.2,1.6],tw:1.1,ln:4.6,cr:4.4,ft:[-8,7,0,0],palm:[1,2]},boltS:{...TRAIL,l:[14.6,-4.4,3.2],tw:.7,ln:1.6,cr:2.8,ft:[-6,6,0,0],palm:[1,2]},boltP:{g:[-7.4,8.4,-6],d:unit([-.86,.26,-.4]),l:[15.8,-2,1],tw:1.15,ln:5.6,cr:4.8,ft:[-9,7,0,0],palm:[1,2]},
 call:{g:[-2,10,-9.4],d:unit([-.4,.46,-.79]),l:[1,-7.4,14.8],tw:.22,ln:-1.2,cr:1.2,ft:[-5,5,0,0],palm:[1,2]},down:{g:[-6.6,9,-6.4],d:unit([-.84,.3,-.42]),l:[13,-3.4,-6],tw:.75,ln:5,cr:5.8,ft:[-7,7,0,0],palm:[1,2]},burst:{...TRAIL,l:[5,-13,3],tw:.3,ln:-1.4,cr:3,ft:[-6,6,0,0],palm:[1,2]}},
 ONEBACK={boltP:{...TRAIL,l:[5,-8.6,-1.4],tw:-.4,ln:-.6,cr:4.6,ft:[-8,7,0,0],palm:[1,2]},boltM:{g:[0,9.6,-9.6],d:unit([-.4,.4,-.82]),l:[7,2.6,.6],tw:.7,ln:.6,cr:2.6,ft:[5,-5,0,0]},boltH:{g:[6,8.4,-8.4],d:unit([.4,.3,-.86]),l:[-5.4,-9.4,-2.6],tw:-.8,ln:-1.4,cr:4.6,ft:[-7,6,0,0]}};
const turned_=q=>({...q,g:flip3(q.l),d:flip3(q.ld||[1,0,0]),l:flip3(q.g),ld:flip3(q.d),tw:-q.tw,ft:q.ft&&[q.ft[1],q.ft[0],q.ft[3],q.ft[2]],palm:q.palm&&[q.palm[1],q.palm[0]]}),sided=q=>q&&freeHand()===-1?turned_(q):q;
const castArt=(k,back,dir)=>{const f=freeHand(),o=f!==null&&(back?ONEBACK:ONE)[k];return sided(o?dir===0?{...o,...BESIDE}:o:(back?DRAWN:CASTS)[k])}; // dir = which way you are seen: from the front, a blade that points straight back would fold away to a stub
function castPose(p,dir){const u=1-p.ct/(p.cT||.3),k=p.ck;if(BOLTC(p)){const back=p.bw>0,q=castArt(k,back,dir)||CASTS.boltL,big=k==='boltB'||k==='boltH'||k==='boltP',j=k==='boltP'&&back?sin(mine*46)*.45*(p.gath||0):k==='boltS'?((p.bn||0)&1?-.7:.7):0;return['ct'+k+(back?'a':'b')+(dir?'':'f'),{...q,...(j?{l:[q.l[0]+j,q.l[1],q.l[2]],g:k==='boltS'&&freeHand()===null?[q.g[0]-j,q.g[1],q.g[2]]:q.g}:{}),ln:q.ln-(back?0:3*max(0,p.ct-.2))},back?big?.13:.06:.045]}if(k==='toss')return['ct'+k,sided({...LOWG,...off_(TOSS,TOSSS,u)}),.05];if(k==='hurl')return['ct'+k,handsOnly()?punchAt('hay',mix(.85,1.6,u)):keyAt('flat',mix(.85,1.6,u)),.04];if(k==='plant')return['ct'+k,handsOnly()?punchAt('slam',1.08):keyAt('slam',1.08),.08];
 const q=castArt(k,0,dir)||HOLDS.cast;return['ct'+k+(dir?'':'f'),{...q,ln:q.ln-5*(p.ct||0)},k==='palm'?.045:.07]}
// A Conductor with empty hands and something awake near it: one palm held out and up, the other hand low and open. Not a fist in sight
const conducts=p=>isA('mage')&&alert_>0&&!p.mv&&!(p.dash>0)&&!(p.run>0);
const conduct=dir=>({g:[-1,MECH.hero.W/RS+3.4,-11.5+sin(mine*2.1+1)*.4],l:[12,dir===2?-2.6:-7.5,7.5+sin(mine*2.1)*.7],d:[1,0,0],tw:.5,ln:-1,cr:1.8,ft:[-5,5,0,0]});
// is hand i open? 0 no, 1 it just hangs, 2 bent back with the fingers spread
const openHand=(p,i)=>{if(cut||rip)return 0;if(doing)return doing.k==='flash'?2:doing.k==='haul'||doing.k==='pull'||doing.k==='club'?1:0;if(p.ct>0&&!(p.pf>0)){const q=castArt(p.ck)?.palm;if(q)return q[i]}if(!isA('mage')||!handsOnly()||p.sw>=0||p.mv||p.par>0||p.pf>0||p.gd>0||p.jump>0||p.dash>0||p.run>0)return 0;return i&&conducts(p)?2:1};
// An open hand. up = bent back at the wrist, fingers spread, the way a Conductor holds one out; otherwise the fingers just hang
function palmArt(x,y,a,jt,up,hot){const f=up?-PI/2+clamp(cos(a),-1,1)*.45:a,c=cos(f),s=sin(f),q=(d,n)=>[x+c*d-s*n,y+s*d+c*n],F=up?[[-2.6,-.5],[-1,-.16],[.8,.16],[2.4,.46]]:[[-1.4,-.16],[-.4,0],[.7,.1],[1.6,.24]],L=up?5:4,all=(w,col)=>{for(const[n,k]of F)for(let d=1;d<=L;d+=.5){const[X,Y]=q(d,n+k*d*.6);box(col(d),X-w/2,Y-w/2,w,w)}};
 all(3,()=>LINE);box(LINE,x-3,y-3,6,6);all(1,d=>hot&&d>L-2?volt().core:jt[d>L-1?0:1]);box(jt[1],x-2,y-2,4,4);box(jt[0],x-2,y-2,3,1);if(up){const[X,Y]=q(0,c*cos(a)>=0?-3:3);box(LINE,X-1.5,Y-1.5,3,3);box(jt[1],X-.5,Y-.5,1,1)}}

// ---- drawing ----
const veilA=onChip(150,130),va=veilA.getContext('2d'),veilB=onChip(150,130),vb=veilB.getContext('2d'),nowhere=mk(1,1).getContext('2d');
let camK=0;
// Bent light. paint() draws the machine (through lit), k = how much of it has gone, from the feet up. What is behind it shows through in strips that slide,
// a little brighter than it should be, with a glassy edge: light on one side, dark on the other. see = how much of the machine itself is left. tall = where the sweep ends
function cloak(x,y,k,paint,tint='#cfe6e4',see=.2,tall=50){if(k<=0||bare)return paint();const G=g,W_=150,H_=130,ox=75,oy=104;x=round(x);y=round(y);const M=G.getTransform(),ln=y+10-round(k*tall);
 if(k<1){G.save();G.beginPath();G.rect(x-120,y-170,240,ln-(y-170));G.clip();paint();G.restore()}else{g=nowhere;try{paint()}finally{g=G}}
 const t=still?0:clock,shape=c=>{c.globalCompositeOperation='destination-in';c.drawImage(lay,LX-ox,LY-oy,W_,H_,0,0,W_,H_)},rim=(dx,dy,col,al)=>{va.globalCompositeOperation='copy';va.drawImage(lay,LX-ox,LY-oy,W_,H_,0,0,W_,H_);va.globalCompositeOperation='destination-out';va.drawImage(lay,LX-ox,LY-oy,W_,H_,dx,dy,W_,H_);va.globalCompositeOperation='source-in';va.fillStyle=col;va.fillRect(0,0,W_,H_);G.globalAlpha=al;G.drawImage(veilA,x-ox,y-oy)};
 va.setTransform(1,0,0,1,0,0);va.globalCompositeOperation='copy';va.drawImage(scene,x-ox+M.e,y-oy+M.f,W_,H_,0,0,W_,H_);vb.globalCompositeOperation='source-over';vb.clearRect(0,0,W_,H_);
 for(let j=0;j<H_;j+=2){const o=round(sin(j*.23+t*7)*2+sin(j*.071-t*4)*2.4);vb.drawImage(veilA,0,max(0,j-5),W_,2,o,j,W_,2)}
 vb.globalCompositeOperation='source-atop';vb.globalAlpha=.1;vb.fillStyle=tint;vb.fillRect(0,0,W_,H_);const b=still?-99:oy+12-((t*62)%150);vb.globalAlpha=.3;for(let j=-3;j<=3;j++){vb.globalAlpha=.3-abs(j)*.07;vb.fillRect(0,round(b)+j*2,W_,2)}vb.globalAlpha=1;shape(vb); // a band of light climbs it every few seconds
 G.save();G.beginPath();G.rect(x-ox,max(ln,y-oy),W_,H_);G.clip();G.drawImage(veilB,x-ox,y-oy);G.globalAlpha=see;G.drawImage(lay,LX-ox,LY-oy,W_,H_,x-ox,y-oy,W_,H_);
 rim(-1,-1,'#10130f',.3);rim(1,1,tint,see>.1?.5+(still?0:.14*sin(clock*5)):.34);va.globalCompositeOperation='source-over';G.restore();G.globalAlpha=1;
 if(k<1)for(let i=0;i<16;i++)box(i%3?tint:'#fff',x+rr(-13,13),ln+rr(-2,2),random()<.5?3:1,1)}
// one bolt: the points it joins, bent anew every frame. 0 = your left hand, -1 = the right one, -2 = between the two. w = how thick, f = how many forks
const handSpot=h=>{const a=sparkAt[1]||[0,-18],b=sparkAt[0]||a;return h===-1?b:h===-2?[(a[0]+b[0])/2,(a[1]+b[1])/2]:a};
function drawBolts(rt){gathArt(S.p);bolts=bolts.filter(b=>{const p=S.p,P=b.P.map(q=>typeof q==='number'?handSpot(q).map((v,i)=>v+(i?p.y:p.x)):[q.x,q.box?q.y+(q.box[1]+q.box[2])/2:q.y-(q.g?4:(q.k&&FOES[q.k]?GUNZ+4+(liftOf(q)||0)*.5:GUNZ))]);if(!paused||!b.L)b.L=P.slice(1).map((q,i)=>{const a=P[i],n=max(2,ceil(hypot(q[0]-a[0],q[1]-a[1])/8)),l=[];for(let k=0;k<=n;k++){const e=k&&k<n?5:0;l.push([mix(a[0],q[0],k/n)+rr(-e,e),mix(a[1],q[1],k/n)+rr(-e,e)])}return l});
  if((!paused||!b.F)&&b.f)b.F=Array.from({length:b.f},()=>{const l=pick(b.L),i=ri(1,max(1,l.length-2)),[x,y]=l[i],q=l[i-1],a=atan2(y-q[1],x-q[0])+rr(.4,1)*(random()<.5?-1:1),n=rr(5,9)*(b.w||1);return[[x,y],[x+cos(a)*n+rr(-2,2),y+sin(a)*n+rr(-2,2)],[x+cos(a)*n*2,y+sin(a)*n*2]]});
  const u=min(1,b.t*7);for(const[w_,col,al]of b.c?[[5,'#b0441f',.4],[3,'#ffb070',.75],[1,'#fff6e6',1]]:[[5,volt().edge,.38],[3,volt().mid,.8],[1,volt().core,1]]){g.globalAlpha=al*u;for(const l of w_>4||!b.F?b.L:b.L.concat(b.F))for(let k=1,w=round(w_*(b.F&&b.F.includes(l)?min(1,b.w||1):b.w||1));k<l.length;k++){const[x0,y0]=l[k-1],[x1,y1]=l[k],n=max(1,ceil(max(abs(x1-x0),abs(y1-y0))));for(let i=0;i<n;i++)box(col,x0+(x1-x0)*i/n-(w-1)/2,y0+(y1-y0)*i/n-(w-1)/2,w,w)}}g.globalAlpha=1;return(b.t-=rt)>0});
 slits=slits.filter(q=>{const u=1-q.t/.24,c=cos(q.a),s=sin(q.a),L=q.L*min(1,u*4),w=u<.35?3:2;for(const[W_,col]of[[w+2,'#7d2a24'],[w,'#fff6e6']])for(let d=-L;d<=L;d++){const v=max(1,round(W_*(1-abs(d)/L)*(1-max(0,u-.4)*1.4)));if(abs(d)<L*(1-max(0,u-.5)*2)||u<.5)box(col,q.x+c*d-v/2,q.y+s*d-v/2,v,v)}return(q.t-=rt)>0})}
// what lies on the floor: under everything that stands
function drawDevFloor(){for(const o of S.dev||[]){if(o.k==='burn'){const P=o.P;for(let i=0;i<P.length;i++){const[x,y,t]=P[i],a=P[i-1],u=min(1,t/1.2);if(a&&hypot(a[0]-x,a[1]-y)<16)for(const[w,c,al]of[[5,volt().deep,.35],[3,volt().mid,.6],[1,volt().core,1]]){g.globalAlpha=al*u;const n=ceil(hypot(a[0]-x,a[1]-y));for(let k=0;k<n;k++)box(c,mix(a[0],x,k/n)+(still?0:rr(-1.2,1.2))-w/2,mix(a[1],y,k/n)+(still?0:rr(-1.2,1.2))-w/2,w,w)}}g.globalAlpha=1}
  if(o.k==='one'){const u=o.u||0;g.globalAlpha=.3*u;disk(o.x,o.y,o.R*(1.3-.3*u),'#05080a');g.globalAlpha=.85;circ(o.x,o.y,max(2,o.R*(1-u)),volt().pale,1);g.globalAlpha=1}
  if(o.k==='storm'){const u=min(o.u||0,clamp(o.t*3+.6,0,1));g.globalAlpha=.2*u;disk(o.x,o.y,o.R,'#05080a');disk(o.x,o.y,o.R*.7,'#05080a');g.globalAlpha=1}
  if(o.k==='well'&&o.u>=1){const R=o.R,t=clock*2.2;g.globalAlpha=.5;for(let k=0;k<3;k++){const q=R*(1-((t*.35+k/3)%1));circ(o.x,o.y,q,volt().mid,1)}g.globalAlpha=.24;disk(o.x,o.y,18,'#0d141a');g.globalAlpha=1}}
 const p=S.p;if(p.dig>0){const u=.5+.5*sin(clock*6);g.globalAlpha=.35+.3*u;circ(p.x,p.y+3,17+u*2,'#ffb35c',1);g.globalAlpha=1;for(let k=0;k<4;k++){const a=k*PI/2+PI/4,x=round(p.x+cos(a)*13),y=round(p.y+4+sin(a)*8);box(INK,x-3,y-9,6,11);box(RAMP.steel[1],x-2,y-8,4,8);box(RAMP.steel[0],x-2,y-8,1,8);box(RAMP.haz[1],x-2,y-6,4,2)}}
 for(const e of S.E)if(!e.dead&&e.ally>0&&shown(e)){g.globalAlpha=.75;circ(e.x,e.y+3,FOES[e.k].r+7,e.dog?'#c9954a':volt().mid,1);g.globalAlpha=1}}
const slabPic=(()=>{let im;return()=>{if(im)return im;im=mk(24,18);const c=im.getContext('2d'),b=(col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};b(INK,2,2,20,14);b(INK,0,5,24,8);b('#807f75',3,3,18,12);b('#807f75',1,6,22,6);b('#9b998c',3,3,18,2);b('#9b998c',1,6,3,2);b('#5f5e55',3,12,18,3);b('#504f47',9,5,1,7);b('#504f47',10,9,5,1);b(RUST[0],4,8,3,1);b(RUST[1],16,5,3,1);return im}})();
// what stands or flies: sorted in with the machines
function devLayer(L,vis){for(const o of S.dev||[]){if(o.k==='burn'||!vis(o.x,o.y,70))continue;
  if(o.k==='gun')L.push([o.y,()=>drawSentry(o)]);if(o.k==='crest')L.push([o.y+6,()=>drawCrest(o)]);
  if(o.k==='blade')L.push([o.y+4,()=>{const y=o.y-GUNZ-2,a=o.in_?1.2:still?o.a:mine*26;if(!o.in_)shadow(o.x,o.y+4,18);if(!o.in_)for(let k=0;k<9;k++){const b=a-k*.2,R=o.R+9;g.globalAlpha=.5*(1-k/9);for(let d=R*.5;d<R;d+=1.5)box(k<3?'#fff':'#c9c3a8',o.x+cos(b)*d,y+sin(b)*d*.92,2,2)}g.globalAlpha=1;weaponArt(o.x-cos(a)*10,y-sin(a)*9,a,o.type,1,0,1,[-sin(a),cos(a)])}]);
  if(o.k==='thrown'&&!o.e)L.push([o.y+2,()=>{shadow(o.x,o.y+3,20);spinPic(slabPic(),o.x,o.y-o.z-6,o.spin)}]);
  if(o.k==='well'||o.k==='chaff'&&o.u<1)L.push([o.y+3,()=>{const z=o.u<1?o.z:15+(still?0:sin(clock*5)*1.5),x=o.x,y=o.y-z;shadow(o.x,o.y+3,o.u<1?8:12);if(o.k==='chaff'){box(INK,x-3,y-4,6,9);box('#8b8d84',x-2,y-3,4,7);box('#dfeae6',x-2,y-3,1,7);box(RAMP.haz[1],x-2,y-1,4,2);return}
    const r=o.u<1?4:6+(still?0:sin(clock*17))*.8;disk(x,y,r+2,volt().mid);disk(x,y,r+1,volt().deep);disk(x,y,r-1,'#05080a');box(volt().core,x-r*.5,y-r*.5,2,1);if(o.u>=1)for(let k=0;k<10;k++){const a=clock*(4+k%3)+k*2.1,q=10+k%4*4+((k*7+clock*20)%9);box(k%2?volt().pale:'#9b998c',x+cos(a)*q,y+sin(a)*q*.55,k%3?1:2,1)}}]);
  if(o.k==='decoy'&&o.im)L.push([o.y,()=>{const q=o.im,dx=round(o.x)-round(q.x),dy=round(o.y)-round(q.y),bad=o.hit>0||!still&&sin(clock*23+o.x)>.965;const paint=()=>lit(o.x,o.y,()=>{g.save();g.translate(dx,dy);drawRig(q.x,q.y+3,q.V,q.fr,q.H,o.hit>0);g.restore();g.globalCompositeOperation='source-atop';g.globalAlpha=.34;const s_=still?0:floor(clock*12)%4;for(let j=-8;j<76;j+=4)box('#dfeae6',o.x-60,o.y+4-j-s_,120,1);g.globalAlpha=1;g.globalCompositeOperation='source-over'},0,66,100,{gy:o.y+4,air:0,feet:null,v:castDir(o.x,o.y,S.p.x,S.p.y)});if(bad){const G=g;g.save();g.translate(rr(-2,2),0);g.globalAlpha=.7;paint();g.restore()}else paint()}])}}
// over everything: foil in the air
function drawFoil(vis){for(const o of S.dev||[]){if(o.k!=='chaff'||o.u<1||!vis(o.x,o.y,80))continue;const a=min(1,o.t)*.55;for(let k=0;k<7;k++){const q=k*.9+clock*.12,r=o.R*(.35+.3*(k%3)/2);g.globalAlpha=a*.26;disk(o.x+cos(q)*r,o.y-12+sin(q)*r*.6,o.R*(.3+.04*(k%4)),k%2?'#8f9690':'#747a75')}for(let k=0;k<120;k++){const q=rnd(k,3,o.x|0)*6.3+clock*(rnd(k,5,1)-.5)*.7,r=o.R*sqrt(rnd(k,9,2)),z=((rnd(k,1,4)*46+clock*(6+k%5*3))%46),on=still?k%3===0:sin(clock*(7+k%6)+k)>.35;if(on){g.globalAlpha=min(1,o.t);box(k%4?'#c9d6d2':'#fff',o.x+cos(q)*r,o.y+sin(q)*r*.62-46+z+10,k%5?1:2,1)}}g.globalAlpha=1}}
// three legs, a battery and a short barrel
function drawSentry(o){const x=round(o.x),y=round(o.y),u=o.up;lit(x,y,()=>{const S_=RAMP.steel,K_=RAMP.dark,O_=RAMP.olive,h=round(11*u),leg=(dx,dy)=>{for(let k=0;k<=8;k++)box(LINE,x+dx*k/8-1.5,y-h+(h+dy)*k/8-1.5,3,3);for(let k=0;k<=8;k++)box(k<3?S_[0]:S_[1],x+dx*k/8-.5,y-h+(h+dy)*k/8-.5,1,1);box(K_[0],x+dx-1,y+dy,3,1)};leg(-6,2);leg(6,2);leg(0,-3);
   box(LINE,x-5,y-h-6,10,8);box(O_[1],x-4,y-h-5,8,6);box(O_[0],x-4,y-h-5,8,1);box(O_[2],x+2,y-h-4,2,5);box(RAMP.haz[1],x-4,y-h-1,3,1);const c=cos(o.a),s=sin(o.a),r=o.hot>0?-2:0;for(let k=1;k<13;k++)box(LINE,x+c*(k+r)-2,y-h-4+s*(k+r)*.9-2,4,4);for(let k=1;k<12;k++)box(k<6?K_[0]:S_[k&1],x+c*(k+r)-1,y-h-4+s*(k+r)*.9-1,2,2);box(o.t<2&&sin(clock*18)>0?'#3a322a':'#8fe08a',x-1,y-h-5,2,1)},0,24,34,{gy:y+3,air:0,feet:null,v:castDir(x,y,S.p.x,S.p.y)},8)}

// a reload with a mark on it: shoot as the bright line crosses it. A miss turns the mark dull
function hotBar(p,st,u,y){const w=28,x=round(p.x-w/2),[a,b]=hotSpan(),on=u>=a&&u<=b&&!st.jam;y=round(y);box(INK,x-1,y,w+2,5);box('#3a3c35',x,y+1,w,3);box('#8a8776',x,y+1,round(w*u),3);box(st.jam?'#6a3428':on?'#fff':'#ffb35c',x+round(w*a),y+1,round(w*(b-a)),3);if(!st.jam)box('#fff',x+round(w*u)-1,y-1,1,7)}
// ---- the one meter a class has: [label, how full, lit] ----
function classMeter(){const p=S.p;switch(p.cls){
 case'gunner':{if(p.dump>0)return['Empty the Mag',min(1,p.dump/(p.dumpM||1.5)),1];const A=D.arms.find(q=>q.w.mag&&q.i<2),st=A&&armState(A.i);if(!st)return['No gun in your hands',0,0];if(st.rl>0)return[st.jam?'Missed it':'Reloading',1-st.rl/A.w.rl,0];return st.hot>0?['Hot rounds',st.hot/A.w.mag,1]:['Magazine',(st.am??A.w.mag)/A.w.mag,0]}
 case'blade':return['Fury',(p.fury||0)/RULES.fury.max,(p.fury||0)>=RULES.fury.max];
 case'tank':return p.dig>0?['Dug in',p.dig/(5+(rk('digin')||1)),1]:['Payback',(p.pay||0)/(D.hp*RULES.pay.cap),(p.pay||0)>D.hp*.1];
 case'mage':{if(p.gath>1)return['Overcharge',p.gath-1,p.gath>=2];if(p.gath>0)return['Gathering',p.gath,p.gath>=1];const n=S.E.filter(e=>e.vol>0&&!e.dead).length;return[n?n+' charged':'Charge',min(1,n/4),n>0]}
 case'ghost':{if(p.camo)return['Unseen',p.pr/D.pr,1];const n=S.E.some(e=>!e.dead&&e.st!=='idle'&&!(e.ally>0)&&gapTo(e,p)<200);return[n?'They see you':'Nobody sees you',n?0:1,!n]}
 case'runner':{const n=momGear();return[n?['First','Second','Third'][n-1]+' gear':'Momentum',p.mom||0,n>2]}}return null}

// ---- picking a class ----
// what a class wears to begin with, made fresh at your level
const outfit=(id,l)=>{const p=S.p;return CLASSES[id].start.map(([k,slot,w])=>{const it=slot==='weapon'?{id:++S.id,slot,type:w,name:'Issue '+WEAPONS[w].name,rar:0,lvl:l,aff:[],val:round(10*pow(l))}:mkPart(slot,w,l,0);it.gift=1;return[k,it]})};
const freeSk=id=>{const c=CLASSES[id];return c?{...(c.base?{[c.base]:1}:{}),[c.skills[0]]:1}:{lance:1}}; // what you know without paying for it
const pointsIn=p=>{let n=max(0,Object.values(p.sk).reduce((a,b)=>a+b,0)-Object.keys(freeSk(p.cls)).length);for(const k in p.up)if(UPGRADES[k]?.cls)n+=p.up[k];return n};
function pickClass(id){const p=S.p,c=CLASSES[id];if(!c||p.cls===id)return;recall();classOff();const back=pointsIn(p),new_=!p.cls&&!p.kills&&p.lvl===1;for(const k in p.up)if(UPGRADES[k]?.cls)delete p.up[k];
 p.cls=id;p.sk=freeSk(id);p.sk5='';p.way={};p.cd={};p.pts+=back;p.fist=0;
 if(!(p.had||(p.had={}))[id]){p.had[id]=1;const set=outfit(id,p.lvl);
  if(new_){if(id==='mage'||id==='tank')for(const k of HANDS)if(p.eq[k]&&p.inv.length<INV){p.inv.push(p.eq[k]);p.eq[k]=null}for(const[k,it]of set){const o=p.eq[k];p.eq[k]=it;if(o&&!(o.type&&o.type===it.type)&&p.inv.length<INV)p.inv.push(o)}emptyBuilt()}
  else{let n=0;for(const[,it]of set)if(p.inv.length<INV){p.inv.push(it);n++}if(n)toast(`${n} ${c.name} parts in your pack`,'up')}}
 const f=p.hp/D.hp;stats();p.hp=round(D.hp*min(1,f));p.pr=D.pr;S.clsAsk=1;snd('level')}
const canSwitch=()=>!S.p.cls||atDepot()||dbg.on;
let picking=false; // is the class page open
const facePics={};
// your rig in the starting parts of a class, drawn by the game itself
function classPic(c,id){if(!facePics[id]){const p=S.p,keep={eq:p.eq,cls:p.cls,fist:p.fist,inv:p.inv,look:p.look},H=p.hp,Q=p.pr,n=S.id,d=rigDir,z=mk(74,80);p.eq={weapon:null,weapon2:null,legs:null,plating:null,boiler:null,module:null};p.cls=id;p.fist=0;p.look=null;for(const[k,it]of outfit(id,1))p.eq[k]=it;rigDir=0;try{stats();rigPic(z)}finally{Object.assign(p,keep);S.id=n;rigDir=d;stats();p.hp=H;p.pr=Q}facePics[id]=z}
 c.width=58;c.height=62;c.getContext('2d').drawImage(facePics[id],-8,-15)}
// a point into a skill. A borrowed one pushes out the one that was in the slot
function learn(k){const p=S.p;if(p.cls&&SKILLS[k].cls!==p.cls&&p.sk5!==k){if(p.sk5){p.pts+=p.sk[p.sk5]||0;delete p.sk[p.sk5];if(p.way)delete p.way[p.sk5]}p.sk5=k;five=''}p.sk[k]=(p.sk[k]||0)+1}
