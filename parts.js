// ===== PARTS: tearing limbs off machines, grafting them on, and running every arm the rig carries =====
// str = how hard the arm hits, rt = how fast it works. w = the arm ends in this instead of a hand. aff = bonus the whole rig gets. Boss parts are listed last.
const ARMS={
 tick:{name:'Scout Foreleg',str:.85,rt:1.3,aff:['spd',4]},welder:{name:'Butcher Arm',str:1,rt:1.08,aff:['tear',15],w:'armblade'},riveter:{name:'Gunner Arm',str:.95,rt:1.05,aff:['gun',10],w:'armgun'},
 breacher:{name:'Ram Arm',str:1.25,rt:.82,aff:['demo',25]},bulwark:{name:'Guard Arm',str:1.08,rt:.95,aff:['guard',5]},drone:{name:'Lineman Pod Arm',str:.9,rt:1.12,aff:['reload',12]},
 longblade:{name:'Long Arm',str:1.12,rt:1,aff:['crit',5]},twinblade:{name:'Twin Arm',str:.92,rt:1.22,aff:['rate',7]},hare:{name:'Shield Forearm',str:1,rt:1.1,aff:['tear',18]},whitehare:{name:'Steady Arm',str:1.02,rt:1,aff:['gun',14]},
 headsman:{name:'Headsman Arm',str:1.18,rt:.96,aff:['tear',20]},mower:{name:'Mower Arm',str:1.06,rt:1.06,aff:['rate',6]},bastion:{name:'Bastion Arm',str:1.14,rt:.9,aff:['guard',6]},conductor:{name:'Conductor Arm',str:.9,rt:1.1,aff:['skill',12]},shade:{name:'Shade Arm',str:.95,rt:1.25,aff:['crit',6]},
 hound:{name:'Hound Foreleg',str:.98,rt:1.24,aff:['tear',17]},mule:{name:'Mule Strut',str:1.22,rt:.84,aff:['demo',22]},
 foreman:{name:"Foreman's Arm",str:1.35,rt:.85,aff:['demo',50]},governor:{name:"Governor's Arm",str:1.15,rt:1.12,aff:['gun',22],w:'armchain'},deepwell:{name:"Deepwell's Arm",str:1.45,rt:.82,aff:['hp',12],w:'armdrill'}};
const HEADS={
 welder:{name:'Butcher Mask',aff:['tear',18]},riveter:{name:'Gunner Eye',aff:['gun',12]},breacher:{name:'Ram Skull',aff:['hp',10]},bulwark:{name:'Guard Pillbox',aff:['guard',7]},
 longblade:{name:'Duelist Helm',aff:['crit',7]},twinblade:{name:'Dancer Beak',aff:['rate',9]},hare:{name:'Hare Ears',aff:['spd',8]},whitehare:{name:'White Hare Ears',aff:['gun',15]},
 headsman:{name:'Headsman Cap',aff:['dmg',8]},mower:{name:'Mower Prongs',aff:['rate',8]},bastion:{name:'Bastion Helm',aff:['hp',9]},conductor:{name:'Conductor Tower',aff:['skill',18]},shade:{name:'Shade Cowl',aff:['crit',8]},
 tick:{name:'Scout Lens',aff:['crit',5]},drone:{name:'Lineman Stack',aff:['reload',12]},hound:{name:'Hound Muzzle',aff:['dmg',7]},mule:{name:'Mule Cab',aff:['gun',11]},
 foreman:{name:"Foreman's Faceplate",aff:['dmg',14]},governor:{name:"Governor's Faceplate",aff:['crit',11]},deepwell:{name:"Deepwell's Faceplate",aff:['skill',20]}};
const LEGS={
 welder:{name:'Butcher Legs',aff:['spd',5]},riveter:{name:'Gunner Legs',aff:['reload',14]},breacher:{name:'Ram Legs',aff:['hp',9]},bulwark:{name:'Guard Legs',aff:['guard',6]},
 longblade:{name:'Duelist Legs',aff:['dmg',9]},twinblade:{name:'Dancer Legs',aff:['spd',9]},hare:{name:'Hare Legs',aff:['spd',12]},whitehare:{name:'White Hare Legs',aff:['spd',10]},
 headsman:{name:'Headsman Boots',aff:['dmg',7]},mower:{name:'Mower Stilts',aff:['rate',6]},bastion:{name:'Bastion Legs',aff:['hp',9]},conductor:{name:'Conductor Struts',aff:['regen',22]},shade:{name:'Shade Legs',aff:['spd',13]},
 tick:{name:'Scout Legs',aff:['spd',7]},hound:{name:'Hound Legs',aff:['spd',14]},mule:{name:'Mule Struts',aff:['hp',8]}};
// a body can't be ripped off. Now and then one is still whole when the machine around it is not
const BODIES={
 welder:{name:'Butcher Frame',aff:['hp',9]},riveter:{name:'Gunner Vest',aff:['gun',10]},breacher:{name:'Ram Hull',aff:['hp',14]},bulwark:{name:'Guard Hull',aff:['guard',8]},
 longblade:{name:'Duelist Keel',aff:['dmg',8]},twinblade:{name:'Dancer Ribs',aff:['rate',7]},hare:{name:'Hare Spine',aff:['spd',8]},whitehare:{name:'White Hare Shell',aff:['regen',24]},
 headsman:{name:'Headsman Rig',aff:['tear',16]},mower:{name:'Mower Hull',aff:['crit',6]},bastion:{name:'Bastion Hull',aff:['guard',7]},conductor:{name:'Conductor Chest',aff:['skill',16]},shade:{name:'Shade Wraps',aff:['crit',7]},
 tick:{name:'Scout Shell',aff:['spd',5]},drone:{name:'Lineman Ribs',aff:['reload',13]},hound:{name:'Hound Ribs',aff:['regen',20]},mule:{name:'Mule Hull',aff:['hp',12]},
 foreman:{name:"Foreman's Hull",aff:['hp',18]},governor:{name:"Governor's Ribs",aff:['regen',35]},deepwell:{name:"Deepwell's Hull",aff:['guard',10]}};
const PARTS={arm:ARMS,head:HEADS,leg:LEGS,body:BODIES},baseOf=k=>k.split(/[+~]/)[0]; // 'welder~b+fast' is a heavy one in a marked machine's own colours
// where things fit on the rig
const SOCK={weapon:'Right hand',weapon2:'Left hand',weapon3:'Right back hand',weapon4:'Left back hand',arm1:'Right arm',arm2:'Left arm',arm3:'Right back arm',arm4:'Left back arm',head:'Head',body:'Body',legs:'Legs',back:'Back',plating:'Plating',boiler:'Battery',module:'Module'};
const FITS={weapon:['weapon','weapon2','weapon3','weapon4'],arm:['arm3','arm4','arm2','arm1'],head:['head'],body:['body'],leg:['legs'],back:['back'],plating:['plating'],boiler:['boiler'],module:['module']};
const HANDS=['weapon','weapon2','weapon3','weapon4'],OFF=[1,.35,.28,.28];  // damage share of each hand
// what an arm ends in instead of a hand. Such an arm can't hold anything else
const builtIn=i=>{const f=S.p.eq['arm'+(i+1)]?.from;return f?ARMS[baseOf(f)]?.w||'':''};
const hasArm=k=>{const i=HANDS.indexOf(k);return i<0||!builtIn(i)&&(i<2||!!S.p.eq['arm'+(i+1)])};
const sockets=it=>FITS[it.slot].filter(hasArm),bestSock=it=>{const l=sockets(it);return l.find(k=>!S.p.eq[k])||l[0]};
function mkPart(slot,from,lvl,rar){rar=modest(rar,lvl);const P=PARTS[slot][baseOf(from)],it={id:++S.id,slot,from,rar,lvl,aff:[]};finish(it,rar);const B=BUILD[from.match(/~(\w)/)?.[1]];it.name=B?B.n+' '+P.name:P.name;const q=1+.07*rar;
 if(slot==='arm'){it.str=+(P.str*q*(B?.str||1)).toFixed(2);it.rt=+(P.rt*(B?.rt||1)).toFixed(2);it.val=round(10*RAR[rar].m*pow(lvl))}else it.val=0;
 it.aff=[[P.aff[0],round(P.aff[1]*q)],...it.aff.filter(a=>a[0]!==P.aff[0])];return it}
const bigMag=w=>w.mag&&rank('mag')?{...w,mag:ceil(w.mag*(1+.2*rank('mag')))}:w; // Deep Magazines
// everything about each hand, worked out once per gear change
let setWas='';
function armStats(g){const p=S.p,away=!!p.fist,own=i=>away?'':builtIn(i),held_=k=>away||lent===k||builtIn(HANDS.indexOf(k))?null:p.eq[k],two=!held_('weapon2')&&!own(1);D.two=two;D.arms=[];
 HANDS.forEach((k,i)=>{const it=held_(k),arm=p.eq['arm'+(i+1)];if(i===1&&two||i>1&&!arm)return;const w_=own(i),type=w_||(it?it.type:i||own(1)&&WEAPONS[own(1)].kind!=='gun'?'claw':'fist'),w=tuned(bigMag(WEAPONS[type])),gun=w.kind==='gun'; // a sword arm on the left and nothing on the right: that hand goes for them with its fingers
  D.arms.push({i,type,w,from:arm?.from,rate:arm?.rt||1,dmg:(w_?arm.val:it?it.val:i&&arm?arm.val:10*pow(p.lvl))*D.might*(gun?(1+g('gun'))*D.gunK*HARD.guns:D.melK)*(arm?.str||1)*OFF[i]*(i>1&&p.eq.back?1+p.eq.back.val/100:1)*(i===0&&two&&(it||w_)?1.2:1)})});
 // every melee arm swings on the same beat: the first one leads, the rest follow it. The beat is the average of their weapons
 const M=D.arms.filter(isMelee);D.lead=M[0]||null;D.beat=M.length?M.reduce((n,A)=>n+A.w.swing/A.rate,0)/M.length:1;
 // which moves you fight with: bare hands, one weapon, one in each hand, or three and four at once
 D.set=!M.length?'':D.arms[0].type==='fist'?'fist':M.length>2?'four':M.length===2&&M[1].i===1?'pair':M[0].type;
 if(setWas!==D.set){setWas=D.set;p.sw=-1;p.pw=0;p.fs=0;for(const i in p.ar)p.ar[i].sw=-1;endString()} // a new set of moves: whatever swing was under way is over
 rigFit(p.eq)}
const isMelee=A=>A.w.kind!=='gun';
const armDps=A=>{if(A.type==='fist')return fistDps();if(!isMelee(A)){const w=A.w,u=w.burst||1,s=w.swing/D.rate/A.rate,q=w.mag/u;return A.dmg*w.dmg*(w.n||1)*u*q/(s*(q-1)+max(s,s*w.hit+w.rl/D.reload))*(1+D.crit)}
 const C=leftString(D.set==='fist'?'blade':D.set),t=C.reduce((n,m)=>n+(m.time||1),0);return A.dmg*A.w.dmg*C.reduce((n,m)=>n+(m.dmg||1)*(m.name?A.w.fin*D.fin:1),0)*D.rate/(D.beat*t)*(1+D.crit)},dps=()=>D.arms.reduce((n,A)=>n+armDps(A),0);

// ---- the arms at work. Hand 0 keeps its swing on the hero itself, the others in p.ar ----
const armState=i=>i?((S.p.ar||(S.p.ar={}))[i]||(S.p.ar[i]={sw:-1,hit:0,cb:0,cbt:0,ct:0,face:0})):S.p;
function reload(st,A){if(A.w.mag&&!(st.rl>0)&&st.am<A.w.mag){st.rl=A.w.rl;st.jam=0;st.hot=0;snd('mag')}}
function armStep(A,fire,dt){const p=S.p,st=armState(A.i),w=A.w,gun=w.kind==='gun',dump=gun&&p.dump>0,boost=D.rate*(p.ov?1.3:1)*haste()*(dump?dumpRate():1),main=!A.i;if(dump)fire=true;
 if(st.ty!==A.type){st.ty=A.type;st.am=w.mag||0;st.rl=0;st.sw=-1;st.bu=0}
 if(!main){st.ct=max(0,st.ct-dt);
  if(A.i>1&&gun){const t=target(w.v*w.life*.9),wish=t?atan2(t.y-p.y,t.x-p.x):p.face;st.face+=angDiff(wish,st.face)*min(1,dt*14);st.t=!!t}else st.face=p.face}
 st.act=st.sw>=0||fire&&!(st.rl>0)?.5:max(0,(st.act||0)-dt); // how long the weapon stays up after use
 if(!gun){A===D.lead?stringStep(A,st,fire,dt):follow(A,st,armState(D.lead.i),D.lead);return}
 if(st.rl>0&&(st.rl-=dt*D.reload)<=0){st.rl=0;st.am=w.mag;snd('mag')}
 if(st.am<=0)reload(st,A);
 if(fire&&st.sw<0&&(fresh()||dump)&&!(p.kt>0)&&!(p.par>0)&&!(p.dash>0)&&!(p.fx>0)&&!locked()&&!(st.rl>0)){p.gd=0;if(main){p.pf=0;want.shot=0;p.pw=0}st.sw=0;st.hit=0;st.n=(st.n||0)+1;if(w.charge)snd('railup');if(!dump)exert(w.sta*(A.i>1?.3:1))}
 if(st.bu>0&&(st.bt-=dt)<=0){st.bu--;st.bt=w.gap;if(st.am>0){if(!dump)st.am--;strike(A,st)}else st.bu=0} // the rest of a burst
 if(st.sw<0)return;
 st.sw+=dt*boost/(w.swing/A.rate);if(st.sw>w.hit&&!st.hit){st.hit=1;if(!dump)st.am--;st.bu=(w.burst||1)-1;st.bt=w.gap;strike(A,st)}
 if(st.sw>=1)st.sw=fire&&st.am>0&&!(st.rl>0)?-.001:-1}
// the other melee arms: wherever the leading swing is, they are at the same point of theirs, so every blade lands together
function follow(A,st,ld,L){if(ld.sw<0||D.set==='fist'){st.sw=-1;return}if(st.n!==ld.n||st.sw<0){st.n=ld.n;st.hit=ld.hit}const t=whenOf(ld.sw,hitOf(L));st.sw=t<1?t*A.w.hit:A.w.hit+(t-1)*(1-A.w.hit);if(ld.hit&&!st.hit){st.hit=1;strike(A,st)}else if(st.hit)carryOn(A,st,A.w.hit)}
// past the moment of contact the edge is still going: whatever it reaches on the way through is hit as well, once
function carryOn(A,st,h){const t=whenOf(st.sw,h),B=st.blow;if(!B||t>1.3||!(t>B.t))return;const p=S.p;let n=0;for(const e of S.E)if(cuttable(e)&&!B.got.has(e)&&cutsThrough(p,A,st,e,B.t,t)&&clearTo(p,e)){B.got.add(e);hurtFoe(e,B.m,B.o);n++}B.t=t;if(n){fx.shake(A.w.shake*.7);snd('hit');snd('flesh')}}
const clearTo=(p,e)=>{const q=nearOf(e,p),d=hypot(q.x-p.x,q.y-p.y);return d<16||ray(p.x,p.y,atan2(q.y-p.y,q.x-p.x),max(0,d-FOES[e.k].r-3))===null};
// the step into a swing. Push towards the target and it goes further, pull back and it is shorter. It stops short of running anyone over
function stepIn(L){const p=S.p,a=p.face;let room=1e9;for(const e of S.E){if(e.dead||e.st==='under'||e.hi||FOES[e.k].giant)continue;const q=nearOf(e,p),d=hypot(q.x-p.x,q.y-p.y);if(abs(angDiff(atan2(q.y-p.y,q.x-p.x),a))<.7)room=min(room,d-FOES[e.k].r-13)}
 L*=p.mA==null?1:1+.35*cos(p.mA-a);L=min(L,max(12,room*9.6));p.vx+=cos(a)*L;p.vy+=sin(a)*L}
function strike(A,st){const p=S.p,w=A.w,a=st.face,main=A.i===0||A===D.lead,gun=w.kind==='gun',pw=!gun&&p.pw,bare=D.set==='fist',C=gun?null:pw?POWER:moveNow(p)||{},mv=st.lm,fin=!gun&&!pw&&!!(C.name||C.fin),m=A.dmg*w.dmg*p.pow*(gun?1:inTime(p)*(fin?w.fin*D.fin:1)*(bare?1:C.dmg||1)),bd=w.demo*D.demo*(fin?1.6:pw?POWER.demo:1)*(main?1:.6),heavy=A.type==='hammer'||fin||pw,k=main?1:.45,tear=w.tear;if(p.camo)uncloak(1);
 if(gun){const n=w.n||1,L=A.i<2?aimLock():null,hot=st.hot>0,amb=p.amb>0,last=D.uniq.lastword&&A.type==='rifle'&&!(st.am>0)&&!(p.dump>0),x_=(hot?RULES.hot.dmg+tr('control')/100:1)*(amb?p.ambK:1)*(last?3:1);if(last){fx.num(p.x,p.y-46,'Last word','#ffd98a');fx.shake(4);snd('rail')}if(hot)st.hot--;if(amb)fx.num(p.x,p.y-46,'Ambush','#e8b45a');for(let q=0;q<n;q++)shot(p.x+cos(a)*8,p.y+sin(a)*8,a+(n>1?(q/(n-1)-.5)*w.sp*2+rr(-.05,.05):rr(-w.sp,w.sp)),w.v*(n>1?rr(.85,1.1):1),m*x_,0,{hot:hot||amb,life:w.life,b:bd,r:3,kb:w.kb,tear,pc:w.pc,he:w.he,ty:A.type,wall:w.wall,hook:w.hook&&A.i<2?1:0,back:w.back,quiet:w.quiet,stun:w.stun}),L&&lockShot(S.shots[S.shots.length-1],L,n===1);
  p.vx-=cos(a)*w.rec*k;p.vy-=sin(a)*w.rec*k;fx.kick(a+PI,w.shake*k);if(w.shake>3)fx.shake(w.shake*k);fx.gunfire(A.i,a,A.type,n);snd(A.type);return}
 const seen=new Set,spin=!!ROUND[mv],slam=mv==='slam',thrust=!!THRUST[mv]||w.kind==='thrust'&&!C.wide,reach=w.reach*(bare?1:C.reach||1)*(fin?D.reach:1),arc=C.wide||w.arc*(bare?1:C.arc||1);let any=0,hits=0;
 const o={from:p,sg:(heavy?SG.fin:SG.light)*(p.cq===2?SG.beat:1)*k,kb:w.kb*(pw?POWER.kb:(bare?1:C.kb||1)*(fin?1.5:1))*k,heavy:heavy&&main,stun:pw?POWER.stun:max(bare?0:C.stun||0,fin?.35:0),tear,fin:fin||pw,hd:C.head};
 const got=new Set,land=e=>{got.add(e);hurtFoe(e,m,aimFor(e,o));hits++};st.blow={m,o,got,t:1};
 if(main)fx.dust(p.x+cos(a)*8,p.y+4+sin(a)*6,pw?8:3); // the front foot comes down
 if(slam){const ham=A.type==='hammer',d0=ham?20:26,x=p.x+cos(a)*d0,y=p.y+sin(a)*d0,R=(ham?25:17)*(pw?1.4:1)*D.reach;fx.crater(x,y,(ham?15:10)*(pw?1.3:1));fx.ring(x,y,R+6,'#d8d2bb');fx.dust(x,y,pw?22:12);circleTiles(x,y,(ham?17:12)*(pw?1.3:1),bd,1);for(const e of S.E)if(cuttable(e)){const r=FOES[e.k].r,q=nearOf(e,p),d=hypot(q.x-p.x,q.y-p.y);if(!e.hi&&(gapTo(e,{x,y})<R+r||d<d0&&abs(angDiff(atan2(q.y-p.y,q.x-p.x),a))<.5)){got.add(e);hurtFoe(e,m,{...aimFor(e,o),stun:max(o.stun,.45)});hits++}else if(cutsThrough(p,A,st,e,.84,1)&&clearTo(p,e))land(e)}any=1}
 else{const N=spin?9:2,sp=spin?PI/9:arc/2;
 for(let q=-N;q<=N;q++)for(let d=4;d<=reach;d+=3){const x=floor((p.x+cos(a+q*sp)*d)/T),y=floor((p.y+sin(a+q*sp)*d)/T);if(solid(x,y)){const id=y*W+x;if(!seen.has(id)){seen.add(id);if(hurtTile(x,y,bd,1)){any=1;fx.sparks(x*T+8,y*T+8,a+PI,3)}}break}}
 for(const e of S.E){if(!cuttable(e))continue;const r=FOES[e.k].r,q=nearOf(e,p),dx=q.x-p.x,dy=q.y-p.y,d=hypot(dx,dy),da=abs(angDiff(atan2(dy,dx),a));
  if(!e.hi&&d<=reach+r+3&&(spin||d<r+7||(thrust?abs(sin(da)*d)<r+(fin||pw?9:5)&&da<1.5:da<arc*1.9+r/max(d,1)))||cutsThrough(p,A,st,e,.84,1))if(clearTo(p,e)){land(e);any=1}}}
 if(main&&D.uniq.quake&&(slam||pw))ownQuake(p,m*.45);if(main&&D.uniq.goodbye&&(fin||pw)&&A.type!=='fist')sentOn(a,m);
 const f=pw?POWER.stop:fin?1.6:1;if(any){fx.shake(w.shake*f*k);fx.kick(a,w.shake*(f+.2)*k);if(main)fx.stop(w.stop*f*(hits?1:.6));if(main&&(heavy||fin))fx.punch(pw?.06:fin?.035:.015);snd(heavy?'slam':'hit');if(pw)snd('boom');if(hits){snd('flesh');if(main&&!bare&&C.name)fx.num(p.x,p.y-46,C.name,'#e8b45a')}}else if(heavy)snd('whoosh');if(main&&!hits)tooHigh()}
// a finisher that goes for the head takes the head, if there is one to take
const aimFor=(e,o)=>o.hd&&LIMBS(e)&&!lost(e,'H')&&!FOES[e.k].boss?{...o,part:'H'}:o;

// ---- taking machines apart ----
const NOLIMB={kettle:1,tick:1,drone:1},LIMBS=e=>!!MECH[e.k]&&!NOLIMB[e.k]&&!e.whole,man=e=>!!MECH[e.k]&&!MECH[e.k].b,lost=(e,s)=>!!e.lost&&e.lost.includes(s)||!!NOPART[e.k]?.includes(s);
const slotOf=s=>s==='H'?'head':s==='l'||s==='r'?'leg':'arm';
const legsLost=e=>man(e)?lost(e,'l')+lost(e,'r'):(e.lost||'').replace('H','').length,skin=e=>MECH[e.k]?e.k+(e.sz?'~'+e.sz:'')+(e.el?'+'+e.el:''):e.k,mechOf=e=>MECH[skin(e)],sinkOf=e=>man(e)&&(legsLost(e)===2||e.k==='governor'&&armless(e))?mechOf(e).ll-4:0; // no legs: it drags itself along
const stump=(e,s)=>{if(!man(e)){const q=rigOf.get(e)?.j?.[s]||[0,-9];return[e.x+q[0],e.y+FOES[e.k].r-1-liftOf(e)+q[1]]}const j=(s==='L'||s==='R')&&rigOf.get(e)?.sh;if(j){const[x,y]=j[s==='L'?1:0];return[e.x+x,e.y+FOES[e.k].r-1-liftOf(e)+sinkOf(e)+y]}const o=mechOf(e),a=facing(e.dir),q=(s==='L'||s==='l'?-1:1)*(a===1?-1:1)*(a===2&&cos(e.dir)<0?-1:1),y=e.y+sinkOf(e);return s==='H'?[e.x,y-o.ll-o.th]:slotOf(s)==='leg'?[e.x+q*o.tw*.25,y-o.ll*.6]:[e.x+q*o.W,y-o.ll-o.th*.6]};
// the part under the cursor, if the cursor is on this machine
function aimedPart(e){if(gpOn)return lockE===e&&lockS&&!lost(e,lockS)?lockS:null;if(!aim.on||TOUCH)return null;const o=mechOf(e),x=aim.x+cam.x-e.x,up=e.y+FOES[e.k].r+sinkOf(e)-(aim.y+cam.y),boss=FOES[e.k].boss;if(!man(e)){if(!lost(e,'H')&&onHead(e))return'H';let b=null,m=9;for(const s of['L','R','l','r'])if(!lost(e,s)){const q=stump(e,s),d=hypot(q[0]-e.x-x,(q[1]+4-aim.y-cam.y)*.8);if(d<m){m=d;b=s}}return b}if(abs(x)>o.W+9||up<-5||up>o.ll+o.th+o.hh+14)return null;
 const side=(a,b)=>{const l=[a,b].filter(s=>!lost(e,s));return l.length?l.sort((p,q)=>abs(stump(e,p)[0]-e.x-x)-abs(stump(e,q)[0]-e.x-x))[0]:null};if(boss){const N=nextOff(e);return N[0]==='H'?'H':N.length?side(...(N[0]==='L'||N[0]==='R'?['L','R']:['l','r'])):null}return !lost(e,'H')&&onHead(e)?'H':up<o.ll*.85?side('l','r'):side('L','R')}
const NEED={H:1.1,L:.6,R:.6,l:.6,r:.6}; // damage to one part, as a share of the hull, before it goes
function wound(e,d,o){ // each part takes its own damage, apart from hull; blades take parts off clean, hammers just ruin them
 if(!LIMBS(e)||o.quiet||clenched(e))return;const boss=FOES[e.k].boss,t=d*(o.tear||.4)*(1+D.tear),left=(boss?nextOff(e).filter(s=>s!=='H'):['L','R','l','r',...(e.hp<e.mx*.5?['H']:[])]).filter(s=>!lost(e,s));let s=o.env||o.blast?null:o.part!==undefined?o.part:aimedPart(e);if(s&&(lost(e,s)||boss&&s==='H'))s=null;
 if(!s){if(!e.lim||lost(e,e.lim))e.lim=left.length?pick(left):null;s=e.lim}if(!s)return;
 const w=e.pw||(e.pw={});w[s]=(w[s]||0)+t;if(w[s]>e.mx*(boss?.3:NEED[s])){w[s]=0;sever(e,s,(o.tear||0)<.8?'crush':'cut',o.from)}}
function dropPart(e,slot,rar,a){if(!PARTS[slot][e.k])slot='arm';if(!PARTS[slot][e.k])return;S.items.push({k:'item',it:mkPart(slot,skin(e).replace('~g','~b'),e.lvl,rar),x:e.x,y:e.y,t:.55,vx:cos(a)*rr(40,80),vy:sin(a)*rr(30,60)})}
function sever(e,s,how,from){if(lost(e,s))return;const[x,y]=stump(e,s);e.lost=(e.lost||'')+s;e.lim=null;if(s!=='H'&&sturdy(e)){e.rp=(e.rp||0)+1;e.rq=0;if(e.rp===GRIP.most&&!e.dead)clench(e)}pullTip?.remove?.();pullTip=null;e.bl=how==='rip'?3.2:2.4;e.bs=s;const boss=FOES[e.k].boss,a=from?atan2(e.y-from.y,e.x-from.x):random()*6.3,slot=slotOf(s);
 fx.blood(x,e.y,a,how==='rip'?46:s==='H'?44:30,e.y-y);fx.blood(x,e.y,a+PI,10,e.y-y);snd('tear');fx.stop(.06);fx.punch(.03);if(!boss)e.stun=max(e.stun,slot==='leg'?.9:.5);
 if((how==='rip'||boss||how==='cut'&&random()<.4)&&!(boss&&slot==='leg'&&lost(e,'l')&&lost(e,'r')))dropPart(e,slot,boss?how==='rip'?3:2:min(3,(e.el?1:0)+(how==='rip'?1:0)+(random()<.18?1:0)),a);else fx.gib(x,e.y,e.y-y,slot,skin(e),a);
 if(s==='H'||how==='rip')fx.num(e.x,e.y-34,s==='H'?'Head off':'Ripped off','#e8b45a');S.p.torn=(S.p.torn||0)+1;job('limbs');
 if(s==='H'&&!boss){e.hp=0;if(!e.dead)kill(e,{from})}}
let rip=null; // {e, s, t} while the hero has hold of a machine
// what your hands would take off it right now: the part under the cursor, or else whatever is left. The prompt and the rip both ask here, so it is never offered when there is nothing to take
const ripPart=e=>{const ok=s=>s&&!lost(e,s)&&(FOES[e.k].boss?nextOff(e).includes(s):!e.mini||s!=='H'||e.hp<e.mx*.25)&&(s==='H'||!clenched(e));return[aimedPart(e),'R','L','H','l','r'].find(ok)||''};
const partName=(e,s)=>s==='H'?'head':slotOf(s)==='leg'?man(e)?'leg':'back leg':man(e)?'arm':'front leg';
const canRip=e=>!e.dead&&!(e.ally>0)&&LIMBS(e)&&e.st!=='under'&&e.st!=='idle'&&(FOES[e.k].boss?e.st==='daze':e.stun>0||e.hp<e.mx*.35)&&!!ripPart(e);
const ripTarget=()=>{if(rip||cut||S.p.over||locked()||heartBy())return null;let b=null,m=1e9;for(const e of S.E){if(!canRip(e))continue;const d=hypot(e.x-S.p.x,e.y-S.p.y);if(d<FOES[e.k].r+26&&d<m){m=d;b=e}}return b};
function startRip(e){const s=ripPart(e);if(!s)return;const a=atan2(S.p.y-e.y,S.p.x-e.x);rip={e,s,t:0,a};if(S.p.camo)uncloak();S.p.sw=-1;S.p.dash=0;snd('servo');snd('growl')}
function ripStep(dt){const p=S.p,{e,s}=rip,f=FOES[e.k];rip.t+=dt*D.rip;p.inv_t=max(p.inv_t,.25);p.face=rip.a+PI;const R=f.r+9,tx=e.x+cos(rip.a)*R,ty=e.y+sin(rip.a)*R*.8;move(p,(tx-p.x)*min(1,dt*16),(ty-p.y)*min(1,dt*16),4.5);
 if(!rip.done){if(e.dead){rip=null;return}if(f.boss)e.tm=max(e.tm,.6);else e.stun=max(e.stun,.3);if(random()<dt*30){const[x,y]=stump(e,s);fx.blood(x,e.y,rip.a+rr(-1,1),2,e.y-y)}fx.shake(1.5+rip.t*4)}
 if(rip.t>.42&&!rip.done){rip.done=1;p.hp=min(D.hp,p.hp+D.hp*.04);p.pr=min(D.pr,p.pr+12);sever(e,s,'rip',p);if(f.boss&&s==='H'&&!e.dead){e.hp=0;kill(e,{from:p})}if(!e.dead)hurtFoe(e,e.mx*(f.boss?.07:e.mini?GRIP.hull:.25),{from:p,kb:200,env:1});fx.shake(8);fx.kick(p.face+PI,6);p.vx+=cos(rip.a)*150;p.vy+=sin(rip.a)*150}
 if(rip.t>.6)rip=null}
