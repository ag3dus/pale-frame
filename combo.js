// ===== COMBO: one system for bare hands and every weapon. When you click decides whether a string flows on, which button you click decides where it goes =====
// The moves and what they lead to are SETS and FIST in data.js, their poses are in pose.js and fists.js. One melee hand leads, the others land with it.
// p.mv = the move you are in, p.tc = seconds since it landed (before that it is minus), p.nx = what your click picked to come next, p.nq = how good that click was: 0 early, 1 late, 2 on the beat.
const OPEN={fist:{l:'jab',r:'cross',dash:'lunge',ctr:'counter',both:'smash'},any:{l:'a',r:'h',dash:'dash',ctr:'ctr',both:'pow'}};
// HOLD TO CHARGE: tap melee for a quick hit, hold it CHARGE.t seconds for the heavy one (the power move). Holding no longer keeps swinging by itself
const CHARGE={t:.3};let chargeAt=0,chargeDone=0; // when the melee button went down, and whether this press has had its heavy
const charged=()=>!!chargeAt&&!chargeDone&&!!down.l&&(performance.now()-chargeAt)/1000>=CHARGE.t;
const setNow=()=>SETS[D.set]||SETS.blade,opens=()=>OPEN[D.set]||OPEN.any;
const moveNow=(p=S.p)=>p.pw&&p.mv==='pow'?POWER:setNow()[p.mv]; // the move under way, or the last one while the string is still open
const endString=()=>{const p=S.p;p.mv='';p.nx='';p.tc=9;p.heat=0};
const shooter=()=>D.arms.some(A=>A.w.kind==='gun'),bothDown=()=>!!(down.l&&down.r)&&!shooter()&&!isA('mage')&&!!D.lead&&!D.lead.i;
// the button behind the next hit: the one you clicked last, or the one you are holding
const side=()=>want.hit>0&&want.side?want.side:down.l||!down.r?'l':'r';
const opener=(p,k)=>opens()[p.prt>0?'ctr':p.lt>0||p.run>0?'dash':k];
const leftString=(set=D.set)=>{const T=SETS[set],l=[];for(let k=(OPEN[set]||OPEN.any).l;k&&l.length<6;k=T[k].l)l.push(T[k]);return l}; // what holding the left button gives you
// A click is judged against the moment the hit lands. Too early and it has to wait its turn. On the beat it flows straight on and hits harder. After a pause it counts as the other button.
// how wide the beat is: a Metronome opens it up
const beatOf=k=>BEAT[k]*(1+tr('metro')/100);
function tapped(k){const p=S.p,m=moveNow(p);if(!p.mv||!m){if(p.dash>0)want.hit=max(want.hit||0,p.dash+.12);return}
 const c=p.tc,late=c>=BEAT.slow,go=(late?m.w||m[k==='r'?'l':'r']:m[k])||opens()[k];
 if(p.nx){if(!p.nq)p.nx=go;return} // one click per hit counts: mashing gets you nothing, but it can still change your mind
 if(c<-beatOf('early')){p.nx=go;p.nq=0;p.heat=0}
 else if(c<=beatOf('clean')){p.nx=go;p.nq=2;p.heat=min(BEAT.heat,(p.heat||0)+1);p.bf=.2;snd('beat',p.heat)}
 else{p.nx=go;p.nq=1}}
// a move starts: every melee arm gets its part of it
function startMove(A,st,k,q){const p=S.p,bare=D.set==='fist',pw=k==='pow',m=pw?POWER:setNow()[k],w=A.w;
 Object.assign(p,{mv:k,cq:q,nx:'',nq:0,lg:0,fs:1,tc:-9,pf:0,gd:0,lt:0,prt:0,rs:0,pw:pw?1:0,cue:0,tk:0});p.fn=(p.fn||0)+1;want.hit=0;want.side='';
 const pose=pw?POWER.moves[D.set]||'slam':m.m;for(const B of D.arms)if(isMelee(B)){const s=armState(B.i);s.lm=pw?pose:bare?B.i?m.k||'fall':'':B.i===1&&m.n||B.i>1&&m.k||pose;s.tw=!!m.twin}
 Object.assign(st,{sw:0,hit:0,lg:0});st.n=(st.n||0)+1;
 let n=bare?m.sta:w.sta*(pw?POWER.sta:1);for(const B of D.arms)if(B!==A&&isMelee(B))n+=B.w.sta*(bare||B.i>1?.1:.2);exert(n*(q===2?BEAT.thrift:1));
 snd(bare?m.sta>8?'servo':'whip':pw||A.type==='hammer'?'servo':'swing');if(!S.said.fist&&bare)say('fist');if(!bare&&!S.said.combo&&q!==2&&p.fn>6)say('combo')}
// how long this move takes with this arm, in seconds
const lenOf=(A,m)=>(D.set==='fist'?m.end/ofHands(m,handRate):D.beat*(m.time||1))/(D.rate*(S.p.ov?1.3:1)*haste()*(S.p.az>0&&typeof LAUNCH!=='undefined'?LAUNCH.fast:1)); // in the air (launch.js) you swing faster
function stringStep(A,st,fire,dt){const p=S.p,bare=D.set==='fist';
 p.bf=max(0,(p.bf||0)-dt);p.prt=max(0,(p.prt||0)-dt);p.lt=p.dash>0?BEAT.lunge:max(0,(p.lt||0)-dt);
 if(p.fs&&st.sw<0){p.fs=0;endString()} // knocked out of it, or you dodged
 if(want.tap){const k=want.tap;want.tap='';tapped(k)}
 const ok=fresh()&&!(p.kt>0)&&!(p.par>0)&&!(p.dash>0)&&!(p.fx>0)&&!locked();
 if(st.sw<0){if(p.mv&&(p.tc+=dt)>BEAT.end)endString();if(ok){if(p.mv&&p.nx)startMove(A,st,p.nx,p.nq);else if(charged()&&!p.pw){chargeDone=1;startMove(A,st,opens().both,0)}else if(fire&&want.hit>0&&!p.mv){const k=side();startMove(A,st,bothDown()?opens().both:opener(p,k),0)}}if(st.sw<0)return}
 // the second button goes down while the arm is still going back: it becomes the big one
 if(!p.pw&&p.mv!=='smash'&&!st.lg&&st.sw<hitOf(A,p)*.76&&(bothDown()||charged())){if(charged())chargeDone=1;const u=st.sw/hitOf(A,p);startMove(A,st,opens().both,0);st.sw=u*.3*hitOf(A,p)}
 const m=moveNow(p);if(!m){st.sw=-1;endString();return}const h=hitOf(A,p),len=lenOf(A,m);if(!(chargeAt&&!chargeDone&&down.l&&!p.pw&&p.mv!=='smash'&&!st.lg&&st.sw>=h*.7))st.sw+=dt/len; p.tc=(st.sw-h)*len; // still holding: the quick hit waits just before it steps in, until you let go (it lands) or the hold turns it into the heavy. So a held press always becomes the heavy, at the same moment, whatever the weapon
 if(st.sw>h*(bare?.72:.76)&&!st.lg){st.lg=1;stepIn(bare?m.step:A.w.step*(m.step||1))}
 if((p.pw||p.mv==='smash')&&!p.cue&&st.sw>h*.7){p.cue=1;snd('peak')}
 if(st.sw>h&&!st.hit){st.hit=1;bare?landIt(m,p.cq):strike(A,st)}else if(!bare&&st.hit){carryOn(A,st,h);chew(m,st,h,A)}
 // On the beat, or late: the next one cuts this one short, but never the follow-through. A finisher always plays out
 if(p.nx&&st.hit&&p.nq&&m.l&&(bare?p.tc>.05:whenOf(st.sw,h)>1.46)&&ok){startMove(A,st,p.nx,p.nq);return}
 if(st.sw>=1){st.sw=-1;p.fs=0;p.cbt=bare?1.1:.5;if(ok&&p.nx)startMove(A,st,p.nx,p.nq)}}
// the saw stays in and bites again, and a second blade follows the first
function chew(m,st,h,A){const p=S.p,B=st.blow,most=(m.ticks||0)+(A.w.ticks||0);if(!most||!B||p.tk>=most||whenOf(st.sw,h)<1+.13*(p.tk+1))return;p.tk++;let n=0;for(const e of B.got)if(!e.dead){hurtFoe(e,B.m*.45,{...B.o,kb:0,stun:.2});n++}if(n){fx.shake(1.6);snd('hit');snd('flesh')}}
// the bonus for clicking in time
const inTime=p=>(p.cq===2?BEAT.bonus:1)*(1+BEAT.gain*(p.heat||0));
// The beat, under your feet while a string is open. The mark runs along it: hit the bright part to flow straight on. The rust-coloured part is the pause.
function beatBar(p){const m=p.mv&&moveNow(p);if(!m||p.tc>BEAT.end||p.mv==='smash'||p.mv==='pow')return 0;const w=26,x=round(p.x-w/2),y=round(p.y+10),a=-.24,b=BEAT.end,X=t=>round(clamp((t-a)/(b-a),0,1)*w),seg=(t0,t1,c)=>{const l=X(t0);box(c,x+l,y+1,max(1,X(t1)-l),1)},on=p.bf>0;
 box(INK,x-1,y,w+2,3);if(m.l){seg(-beatOf('early'),beatOf('clean'),on?'#fff':'#e9e6d8');seg(beatOf('clean'),BEAT.slow,'#6d6b5c');seg(BEAT.slow,BEAT.end,'#b0702c')}
 else seg(-beatOf('early'),beatOf('clean'),on?'#fff':'#8a8776');box(p.nx?p.nq===2?'#fff':p.nq?'#d8d2bb':'#9c3f2c':'#fff',x+X(p.tc),y-1,1,5);
 for(let i=0;i<(p.heat||0);i++)box('#ffb35c',x+i*3,y+4,2,1);return 2}
