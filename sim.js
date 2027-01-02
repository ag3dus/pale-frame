// ===== SIM: hero, machines, bosses, loot, progress =====
const JUMP=.36;                           // seconds in the air for Drop Hammer
let D={uniq:{}};                          // stats worked out from level, gear and skills
const TOUCH=matchMedia('(pointer:coarse)').matches;
const AIMZ=10;                            // the cursor points at chest height, the rules work at ground height
const key={},stick={x:0,y:0},want={},aim={on:0,x:0,y:0};let held=false,held2=false; // held = swing melee weapons, held2 = fire guns

function newHero(){return{x:0,y:0,hp:1e9,pr:1e9,lvl:1,xp:0,pts:0,sk:{lance:1},sp:0,st:{},up:{},inv:[],eq:{weapon:{id:1,slot:'weapon',type:'blade',name:'Issue Sword',rar:0,lvl:1,aff:[],val:10},weapon2:{id:4,slot:'weapon',type:'rivet',name:'Issue Rivet Gun',rar:0,lvl:1,aff:[],val:10},legs:null,plating:{id:2,slot:'plating',name:'Issue Hull Plate',rar:0,lvl:1,aff:[],val:30},boiler:{id:3,slot:'boiler',name:'Issue Cell Pack',rar:0,lvl:1,aff:[],val:0},module:null},ar:{},
 scrap:0,kits:KITS,smashed:0,kills:0,face:0,dash:0,dw:0,inv_t:0,vx:0,vy:0,sw:-1,hit:0,wk:0,cd:{},over:0}}
function newGame(){S={v:1,bio:1,sword:1,yoke:1,guise:1,id:10,tier:0,zone:WAY[0],time:0,p:newHero(),won:0};stats();buildZone();stats()}
const statN=k=>{const n=S.p.st?.[k]||0;return n<=LEVEL.soft?n:LEVEL.soft+(n-LEVEL.soft)/2},rank=k=>S.p.up?.[k]||0;
function stats(){const p=S.p,s={},u={};for(const k in p.eq){const it=p.eq[k];if(!it)continue;for(const[a,v]of it.aff)s[a]=(s[a]||0)+v;if(it.uniq)u[it.uniq]=1}
 if(p.fed){for(const a in p.fed.aff)s[a]=(s[a]||0)+p.fed.aff[a];Object.assign(u,p.fed.uniq)} // what you have eaten stays in you
 const g=k=>(s[k]||0)/100,L=p.lvl-1,w=p.eq.weapon,fr=frameOf(p.eq),q=k=>STATS[k].own*L+STATS[k].pt*statN(k); // q = what levels and points add to a stat
 D={uniq:u,hp:round((90+STATS.hp.own*p.lvl+(p.eq.plating?.val||0))*(1+g('hp')+STATS.hp.pt*statN('hp'))*(1+FRAMES.hp*fr)*(1+PLATE_UP*Object.keys(kept()).filter(k=>k.startsWith('plate')).length)*(1+(u.absorb?.01*(p.ate||0):0))),
  pr:round(100+(p.eq.boiler?.val||0)+q('en')),regen:5.5*(1+g('regen')+.01*L+.04*statN('en'))*(S.story?.bulbs?1.15:1),sta:round(PACE.sta.max+q('sta')),srg:PACE.sta.regen*(1+.01*L+.02*statN('sta')),
  might:(1+STATS.dmg.own*p.lvl)*(1+g('dmg')+STATS.dmg.pt*statN('dmg')),spd:PACE.hero*(1+g('spd')+q('spd'))*(1-FRAMES.spd*fr),frame:fr,rate:1+g('rate')+q('spd'),
  guard:(1-min(.4,g('guard')))*(1-STATS.def.own)**L*(1-STATS.def.pt)**statN('def'),crit:.05+g('crit')+q('crit'),spot:1+.03*statN('crit'),luck:.01*statN('luck'),scrap:1+g('scrap')+q('luck'),
  leech:g('leech'),skill:1+g('skill'),reload:1+g('reload')+.1*rank('mag'),tear:g('tear')+.2*rank('rip'),rip:(1+.25*rank('rip'))*(p.fist||!HANDS.some(k=>p.eq[k])?1.35:1),demo:1+g('demo')+.5*rank('demo'),env:1+.3*rank('demo'),
  fin:1+.15*rank('fin'),reach:1+.08*rank('fin'),roll:1-.15*rank('roll'),far:1+.08*rank('roll'),par:PARRY.win+.03*rank('ctr'),open:PARRY.stun+.3*rank('ctr'),kits:KITS+rank('kit')+(S.story?.green?1:0)+floor(keptN()/6)};
 classStats();D.dmg=(w?w.val:10*pow(p.lvl))*D.might;armStats(g);D.w=D.arms[0].w;for(const i in p.ar)if(!D.arms.some(A=>A.i==i))Object.assign(p.ar[i],{sw:-1,act:0});p.hp=min(p.hp,D.hp);p.pr=min(p.pr,D.pr)}
const needXp=l=>round(95*(1+.55*(l-1)));
// what a level gave you, in words
const gains=(a,b)=>{const pc=n=>'+'+ +(n*100).toFixed(1)+'%';return[`+${b.hp-a.hp} health`,`+${b.pr-a.pr} energy`,`+${b.sta-a.sta} stamina`,pc(b.might-a.might)+' damage',pc(b.rate-a.rate)+' speed',pc(1-b.guard/a.guard)+' defense']};
function gainXp(n){const p=S.p,a=D,l=p.lvl;p.xp+=round(n);while(p.xp>=needXp(p.lvl)){p.xp-=needXp(p.lvl);p.lvl++;p.pts++;p.sp=(p.sp||0)+LEVEL.points}if(p.lvl===l)return;
 stats();p.hp=D.hp;p.pr=D.pr;p.sta=D.sta;fx.ring(p.x,p.y,40,'#fff');snd('level');levelUp(gains(a,D))}
// every point back, to spend again. Also how older saves move over to stat points
function resetPoints(){const p=S.p;p.sk=freeSk(p.cls);p.sk5='';p.way={};p.st={};p.up={};p.pts=p.lvl-1;p.sp=LEVEL.points*(p.lvl-1);stats()}

// ---- loot ----
// a yoke for the back arms (yoke.js draws it). Its number is how much harder they hit when they hang from it
function mkYoke(lvl,rar){const it={id:++S.id,slot:'back',name:'Outrigger',rar,lvl,aff:[]};finish(it,RAR[rar].a);return it}
const hasYoke=()=>[...Object.values(S.p.eq),...S.p.inv].some(i=>i?.slot==='back');
function mkItem(lvl,luck=0,force){
 if(force){const it={id:++S.id,slot:force.slot,type:force.type,name:force.name,rar:3,lvl,uniq:force.uniq,text:force.text,aff:[]};finish(it,2);return it}
 const r=random()-luck-(D.luck||0),rar=modest(r<.05?3:r<.2?2:r<.52?1:0,lvl),slot=lvl>2&&random()<.06?'back':pick(['weapon','weapon','plating','boiler','module']);if(S.p.cls&&slot!=='back'&&random()<ISSUE.share)return mkIssue(S.p.cls,lvl,slot,slot==='module'?max(1,rar):rar);const it={id:++S.id,slot,rar,lvl,aff:[]};
 if(slot==='weapon'){it.type=pick(random()<.45?MELEE:GUNS);it.name=WEAPONS[it.type].name}else it.name=slot==='back'?'Outrigger':pick(BASES[slot]);
 if(slot==='module'&&!rar)it.rar=1;finish(it,RAR[it.rar].a);
 it.name=grade(it);return it}
const grade=it=>{const G=[['Worn','Yard','Spare'],['Machined','Certified','Trued'],['Prototype','Test-bed','Unlisted'],['Oda\'s','Night Shift','Last-Run']][it.rar],w=it.name.split(' ')[0];let i=it.id%3;if(G[i].split(' ').pop()===w)i=(i+1)%3;return G[i]+' '+it.name}; // never the same word twice, like Night Shift Shift Box
// from = the bonuses to pick out of, or any of them
function finish(it,n,from){const m=RAR[it.rar].m*pow(it.lvl)*rr(.94,1.08);it.val=round(it.slot==='weapon'?10*m:it.slot==='plating'?30*m:it.slot==='boiler'?(8+it.lvl*2)*RAR[it.rar].m:it.slot==='back'?min(60,18+8*it.rar+it.lvl):0);
 const ks=[...new Set((from?[...from]:Object.keys(AFFIX)).sort(()=>random()-.5))].slice(0,n);it.aff=ks.map(k=>k==='gun'?'dmg':k).filter((k,i,a)=>a.indexOf(k)===i).map(k=>[k,ri(AFFIX[k][1],AFFIX[k][2])])} // a gun damage roll becomes plain damage
const worth=it=>round((8+it.lvl*4)*(1+it.rar*1.1));
function scrap(x,y,n){n=round(n*D.scrap);for(let k=0;k<min(n,8);k++)S.items.push({k:'scrap',n:ceil(n/min(n,8)),x:x+rr(-7,7),y:y+rr(-7,7)})}
function dropItem(it,x,y){S.items.push({k:'item',it,x:x+rr(-10,10),y:y+rr(-10,10),t:.5})}
// an arm that is a weapon has no hand: whatever that hand held goes back in the pack, even a full one
function emptyBuilt(){const p=S.p;HANDS.forEach((k,i)=>{if(builtIn(i)&&p.eq[k]){p.inv.push(p.eq[k]);p.eq[k]=null}})}
function equip(it,k=bestSock(it)){const p=S.p,i=p.inv.indexOf(it);if(i<0||!k||!hasArm(k))return;const o=p.eq[k];p.eq[k]=it;if(o)p.inv[i]=o;else p.inv.splice(i,1);if(it.slot==='weapon'||it.slot==='arm'&&ARMS[baseOf(it.from)]?.w)p.fist=0;emptyBuilt();rightHand();stats();snd('gear')}
// taking a back arm off also empties its hand
function unfit(k){const p=S.p,ks=[k,...(k==='arm3'?['weapon3']:k==='arm4'?['weapon4']:[])].filter(q=>p.eq[q]);if(p.inv.length+ks.length>INV)return false;for(const q of ks){p.inv.push(p.eq[q]);p.eq[q]=null}rightHand();stats();snd('gear');return true}
// a blade on its own always goes in the right hand
function rightHand(){const q=S.p.eq;if(!q.weapon&&!builtIn(0)&&q.weapon2&&WEAPONS[q.weapon2.type].kind!=='gun'){q.weapon=q.weapon2;q.weapon2=null}}
// every weapon off at once, and you fight with your hands
function stripAll(){const p=S.p,ks=HANDS.filter(k=>p.eq[k]);if(!ks.length||p.inv.length+ks.length>INV)return false;for(const k of ks){p.inv.push(p.eq[k]);p.eq[k]=null}p.fist=0;stats();snd('gear');return true}
function job(id){const j=S.jobs.find(j=>j.id===id&&!j.done);if(!j)return;if(++j.n>=j.need){j.done=1;const l=S.p.lvl;gainXp(45*(1+.25*l));S.p.scrap+=40+l*12;dropItem(mkItem(l+1,.25),S.p.x,S.p.y);toast('Contract done: '+JOBS.find(q=>q.id===id).text.toLowerCase(),'up');snd('level')}}

// ---- damage ----
const pressed=A=>A.w.kind==='gun'?held2:held;
let shotId=0;
const spend=n=>{const p=S.p;p.sta=(p.sta??D.sta)-n;p.sr=PACE.sta.rest},exert=n=>{if(!inFocus&&!(S.p.ov>0&&went('over','calm')))spend(n)},fresh=()=>(S.p.sta??D.sta)>0; // like a heavy fighter: any breath left lets you act, but it can run you dry
function shot(x,y,a,v,d,foe,o={}){S.shots.push({x,y,vx:cos(a)*v,vy:sin(a)*v,d,foe,life:o.life||1.4,r:o.r||3,b:o.b??.34,ghost:o.ghost||0,k:o.k||0,kb:o.kb||0,tear:o.tear||0,pc:o.pc||0,he:o.he||0,ty:o.ty,id:++shotId,...(o.wall?{wall:o.wall}:{}),...(o.hook?{hook:1}:{}),...(o.back?{back:o.back}:{}),...(o.quiet?{quiet:1}:{}),...(o.stun?{stun:o.stun}:{}),...(o.hot?{hot:1}:{})})}
function cloud(x,y,r,t,d,foe){S.clouds.push({x,y,r,t,t0:t,d,foe})}
function mark(x,y,r,t,d,o={}){S.marks.push({x,y,r,t,t0:t,d,...o})}
// by = the machine whose blow this is, if it can be parried
// Rounds fly at chest height, so one can cross your chest or head while its shadow is a little behind your feet. It counts where you see it touch you
const grazes=s=>{const p=S.p,g=parryOpen()?5:0,y=s.y-p.y;return abs(s.x-p.x)<s.r+3.5+g&&y>-11-g&&y<s.r+4+g};
function hurtHero(d,fx_,fy,soft,by,blast){const p=S.p;if(p.over)return;if(by&&doing?.k==='iai'&&doing.t<.44){parryBlow(by);p.pf=0;doing.t=.44;doing.hot=1;return'p'}if(by&&parryOpen()&&facingIt(by.x,by.y)){parryBlow(by);return'p'}if(!soft&&p.inv_t>0||dbg.god||unveil()){if(!soft&&by&&p.dash>0)slipped(by);return}d*=D.guard*rr(.9,1.1);const raw=d,blocked=!soft&&p.gd>0&&facingIt(fx_,fy)&&block(d,fx_,fy,by,blast);if(blocked)d*=blocked;d=padded(braced(d));if(by)payBlow(by);if(!soft)answered(by,!!blocked);p.hp-=d;if(d>0)p.tly=0;if(duel&&p.hp<1)p.hp=1;if(!soft){grudge(raw,d);if(p.camo)uncloak();if(isA('runner'))p.mom=(p.mom||0)*.5}
 if(p.hp<=0&&p.back){takeBack();if(inFocus)focusing(false);if(p.hp>0)return}
 if(p.hp<=0&&rank('last')&&!(p.lst>0)){const r=rank('last');p.hp=round(D.hp*(.15+.05*r));p.lst=120-30*r;p.inv_t=1.4;fx.slow(.5);fx.ring(p.x,p.y,34,'#ff7a2e');fx.shake(8);snd('valve');toast("Dead Man's Switch. That one should have killed you",'boss')}
 const firm=D.uniq.belt&&p.sw>=0&&!soft||p.pw&&p.sw>POWER.poise&&p.sw<POWER.hit+.1||standsFirm(); // deep in a power attack nothing knocks you out of it
 if(blocked&&p.hp>0)return;
 if(!soft){p.inv_t=firm?.35:.6;p.kt=0;p.par=0;p.sr=PACE.sta.rest;if(!firm){p.fx=.32;p.gd=0;if(p.sw>=0&&p.sw<hitAt(p)&&D.w.kind!=='gun')p.sw=-1}fx.stop(.04);const a=atan2(p.y-fy,p.x-fx_);p.vx+=cos(a)*130;p.vy+=sin(a)*130;fx.shake(5);snd('ouch');fx.num(p.x,p.y-12,round(d),'#ff5a4a');fx.blood(p.x,p.y,a,9,16)}
 if(!soft||(p.sf||0)<S.time){p.sf=S.time+.3;fx.hurt()}if(p.hp<=0){p.hp=0;p.over=1;fx.bits(p.x,p.y,['#7b7e75','#565950'],24);fx.blood(p.x,p.y,random()*6,70,14);fx.pool(p.x,p.y+4,13);fx.shake(9);snd('boom');if(random()<.5)scream();const lost=floor(p.scrap*.1);p.scrap-=lost;setTimeout(()=>S&&S.p===p&&onDeath(lost),1100)}}
// does this round touch it? A section of a giant has a height as well: a round at your chest goes under a hull that stands up
const struck=(s,e)=>{if(!FOES[e.k].piece&&!e.hi)return mean(e)&&hypot(s.x-e.x,s.y-e.y)<s.r+FOES[e.k].r+1;if(!aimable(e))return false;const[w,a,b]=e.box,z=s.z??GUNZ;return abs(s.x-e.x)<w+s.r-2&&abs(s.y-e.y)<(FOES[e.k].foot?.[1]||0)+9&&-z>a-3&&-z<b+3};
// a boss braces: what it lost in the last seconds makes the next blows bite less, so one good burst can't empty it. A steady fight never notices
function dulled(e,d){const R=FOES[e.k].giant?HARD.heave:HARD.brace;e.sore=(e.sore||0)*Math.exp(((e.soreT??S.time)-S.time)/R.hold);e.soreT=S.time;d/=1+max(0,e.sore-R.free)*R.bite;e.sore+=d/e.mx;return d}
// STAGGER: every machine has a bar your hits fill. Full, it staggers for SG.open seconds and takes more damage, finishers most of all. It drains when you stop hitting.
// light = what one normal hit of the main arm fills, fin = a finisher, power move or hammer, beat = times this on the beat, parry = a parry, other = a hit from anything else of yours (shots, skills), heavy other = a heavy one
// a bigger machine has a longer bar: elite x1.8, the heavy ones (Bulwark, Bastion, Breacher, Mule) x1.5. Bosses have none yet
const SG={light:.2,fin:.5,beat:1.5,parry:.45,other:.1,otherHeavy:.35,wait:2,drain:.8,open:1.5,dmg:1.5,finDmg:2};
const sgSize=e=>(e.el?1.8:1)*(FOES[e.k].mass>=2.4?1.5:1),sgNow=e=>max(0,(e.sg||0)-max(0,S.time-(e.sgT||0)-SG.wait)*SG.drain),sgOpen=e=>S.time<(e.sgO||0);
function sgAdd(e,n){const f=FOES[e.k];if(f.boss||f.giant||f.piece||f.post||e.dead)return;e.sg=sgNow(e)+n/sgSize(e);e.sgT=S.time;if(e.sg>=1){e.sg=0;e.sgO=S.time+SG.open;e.stun=max(e.stun||0,SG.open);fx.num(e.x,e.y-52,'Staggered','#f0d48a');fx.shake(3);snd('clank');heatUp(HEATM.stag)}}
// HEAT: one meter for every class, filled by playing well. Full, you hit 1+max times as hard (x3). The rest of it is in heat.js
// beat = an on-beat melee hit, off = any other melee hit, stag = breaking a stagger, parry, cut = a Cut, cls = your class's own move (hot reload, Payback, a charge going off, a blindside, a new gear), hit = what getting hurt takes off, whiff = a swing that hits nothing, wait = seconds without landing anything before it drains, drain = a second
const HEATM={max:2,beat:.06,off:.01,stag:.15,parry:.12,cut:.2,cls:.1,hit:.3,whiff:.03,wait:4,drain:.12};
function heatUp(n){const p=S?.p;if(!p||p.over)return;p.hm=clamp((p.hm||0)+n,0,1);if(n>0)p.hmT=S.time}
const heatK=()=>1+HEATM.max*(S.p.hm||0);
const CUTWIN=1.5; // seconds a machine knocked into the Cut window stays open and can't be finished by anything but a Cut
function hurtFoe(e,d,o={}){if(e.dead||e.husk||e.st==='under'||e.lie>0||e.ally>0&&(o.from===S.p||o.me)||FOES[e.k].giant)return 0;const f=FOES[e.k],d0=d;
 const Wd=o.from&&!o.env&&!o.sky?wardOf(e):null;if(Wd&&abs(angDiff(atan2(o.from.y-e.y,o.from.x-e.x),e.dir))<Wd.arc){const x=e.x+cos(e.dir)*10,y=e.y+sin(e.dir)*10;e.sh=(S.time<e.shT?e.sh:0)+(o.heavy||o.fin?9:o.from===S.p?1:.5);e.shT=S.time+Wd.mend;
  if(e.sh>=Wd.hits){e.sh=0;if(e.k==='bastion')slabOff(e);e.stun=max(e.stun,Wd.open*(e.el?.75:1));e.vx+=cos(e.dir+PI)*90;e.vy+=sin(e.dir+PI)*90;fx.bits(x,y-8,['#a3a59b','#fff','#6d7069'],14);fx.sparks(x,y-14,e.dir,10);fx.stop(.05);fx.shake(3.5);fx.num(e.x,e.y-34,'Shield down','#ffd9a0');snd('smash')} // knocked aside: this blow goes all the way in
  else{d*=1-Wd.soak;fx.bits(x,y,['#a3a59b','#fff'],3+e.sh*2|0);snd('clank');o={...o,tear:.1}}}
 if(e.el==='plated')d*=.65;
 if(e.fed>0&&!o.env){d*=RIVAL.conductor.tie.soak;if(!o.quiet&&!(e.sayT>S.time)){e.sayT=S.time+.9;fx.num(e.x,e.y-46,'Linked','#ffb27a')}} // a Conductor is holding it up
 if(!o.env&&o.from===S.p&&!f.boss&&e.st==='rest')d*=PACE.punish; // caught recovering from its own attack
 if(e.op>0&&!o.env)d*=PARRY.punish; // thrown open by a parry
 const[ck,say_]=edgeFor(e,o);d*=ck;if(ck>1&&isA('ghost')&&o.from===S.p)heatUp(HEATM.cls);if(say_&&!(e.sayT>S.time)){e.sayT=S.time+.5;fx.num(e.x,e.y-46,say_,'#e8b45a')} // a blindside is the Ghost's heat
 const sp=o.tear===.1?null:f.piece?sectSpot(e):spotOf(e,o);if(sp){d*=sp.m*(sp.tag?D.spot:1);if(sp.slow)e.slw=1.6}if(dbg.kill&&!o.env)d=e.hp+1;
 const c=!o.env&&random()<D.crit;if(c)d*=2;d*=rr(.92,1.08);if(e.el&&D.uniq.names&&!o.env)d*=1.3;if(S.p.sal>S.time&&o.from===S.p&&!o.env&&!o.quiet&&!o.again){d*=1.6;S.p.sal=0;fx.num(S.p.x,S.p.y-58,'Returned','#e9e6d8')}if(D.uniq.tally&&o.from===S.p&&!o.env&&!o.quiet&&!o.again)d*=countUp(S.p);if(D.uniq.quorum&&o.from===S.p&&!o.env)d*=1+.06*min(8,S.E.filter(q=>q!==e&&!q.dead&&!(q.ally>0)&&hypot(q.x-S.p.x,q.y-S.p.y)<130).length);if((f.boss&&!f.piece||e.whole)&&!dbg.kill)d=dulled(e,d);
 if(o.from===S.p&&!o.env)d*=heatK(); // heat
 if(sgOpen(e)&&o.from===S.p&&!o.env)d*=o.fin?SG.finDmg:SG.dmg; // staggered: it takes more, a finisher most
 // the Cut window: a blow that would kill a machine before it ever got low leaves it open instead, staggered, at 15% (a boss at 6%). Once it is in the window, anything that takes it under 5% finishes it
 if(!o.env&&!dbg.kill&&LIMBS(e)&&!f.piece&&!f.post&&!e.whole&&!e.dog){const W=f.boss?.08:.35;if(e.hp>e.mx*W&&e.hp-d<=0&&!e.cutP){d=max(0,e.hp-e.mx*(f.boss?.06:.15));e.cutP=1;e.cutT=S.time+CUTWIN;e.brink=1;e.stun=max(e.stun,f.boss?.6:CUTWIN);if(!o.quiet)fx.num(e.x,e.y-46,'Open','#ffd9a0')}
  else if(e.hp<=e.mx*W){if(S.time<(e.cutT||0))d=min(d,max(0,e.hp-e.mx*.05));else if(e.hp-d<e.mx*.05)d=max(d,e.hp+1)}} // for those seconds follow-up hits can't finish it, so there is time to Cut
 e.hp-=d;if(f.post)e.hp=e.mx;else if(e.whole&&e.hp<1)e.hp=1;else if(e.dog&&e.hp<=0){dogDown(e);return d}if(!o.quiet){e.fl=.045;e.ht=o.heavy?.3:.16;if(e.k==='shade'&&e.hp>0)found(e);if(o.heavy&&e.st==='maul'&&!f.boss&&!e.el&&f.mass<2&&!e.hi&&e.mw<moveOf(e).wind){e.st='walk';e.mw=0;e.wait=max(e.wait,.6);e.stun=max(e.stun,.3)}if(o.heavy&&!f.boss&&!e.el&&e.k!=='kettle'&&['wind','aim','draw','crouch','sight','lob','cast','mow'].includes(e.st)){e.st='rest';e.tm=.4;e.wait=max(e.wait,.5)}if(o.from){const a=atan2(e.y-o.from.y,e.x-o.from.x);const z=o.z??(e.box?clamp(o.from===S.p?GUNZ+6:-(e.box[1]+e.box[2])/2,3-e.box[2],-e.box[1]-3):sp?.tag==='Head'?e.y-headBox(e).y:GUNZ),X=e.box?clamp(o.hx??o.from.x,e.x-e.box[0]+4,e.x+e.box[0]-4):e.x;fx.sparks(X,e.y-z,a,o.heavy?5:2);if(!(o.tear===.1)&&!f.dry)fx.blood(X,e.y,a,o.heavy?16:7,z+3)}}
 if(o.from&&o.kb){const a=atan2(e.y-o.from.y,e.x-o.from.x);e.vx+=cos(a)*o.kb/f.mass;e.vy+=sin(a)*o.kb/f.mass}
 if(!f.boss&&!e.brink&&LIMBS(e)&&e.hp>0&&e.hp<e.mx*.35){e.brink=1;e.stun=max(e.stun,.6)} // nearly dead: it staggers and lies open
 if(o.stun&&!f.boss)e.stun=max(e.stun,o.stun/(e.el?2:1));
 if(o.from===S.p&&o.sg!=null&&!o.quiet)heatUp(S.p.cq===2?HEATM.beat:HEATM.off);
 if(o.from===S.p&&!o.env&&!o.quiet&&e.hp>0&&!sgOpen(e))sgAdd(e,o.sg??(o.heavy?SG.otherHeavy:SG.other));
 if(e.st==='idle'&&!f.post)wake(e,o.quietly);if(e.mini&&e.stun>.5&&!e.brink)e.stun=.5;
 if(!o.quiet){if(!o.tick)fx.hit(e,d,c,sp?.tag);else{e.tkD=(e.tkD||0)+d;e.tkN=(e.tkN||0)+1;if(e.tkN>4||e.hp<=0||S.time>(e.tkT||0)+.5){fx.hit(e,e.tkD,0);e.tkD=e.tkN=0}e.tkT=S.time}if(sp?.tag==='Head')snd('crack');e.hc=S.time;fx.bits(e.x,e.y-4,['#a3a59b','#565950'],c?4:2);wound(e,d,o);if(e.dead)return d}
 else if((e.acc=(e.acc||0)+d)>e.mx*.08||e.hp<=0){fx.num(e.x,e.y-14,round(e.acc),'#d8f4ff');e.acc=0}
 if(!o.env&&D.leech)S.p.hp=min(D.hp,S.p.hp+d*D.leech);
 if(D.uniq.again&&o.from===S.p&&!o.env&&!o.quiet&&!o.again&&(S.p.ech=(S.p.ech||0)+1)%4===0)answers.push({e,d:d0,t:.17,z:o.z});landed(e,d,o);if(f.piece){sectionHurt(e,d,o);return d}if(e.hp<=0&&!e.dead)kill(e,o);return d}
// Running Count: it adds up for as long as nothing touches you
function countUp(p){p.tly=min(20,(p.tly||0)+1);if(p.tly%5===0&&p.tlT!==p.tly)fx.num(p.x,p.y-58,'Count '+p.tly,'#b6e07a');p.tlT=p.tly;return 1+.02*p.tly}
// Second Voice: the same blow again, a moment later
let answers=[];
function answerStep(dt){answers=answers.filter(q=>{if((q.t-=dt)>0)return true;const e=q.e;if(!e.dead&&S.E.includes(e)&&e.st!=='under'){fx.ring(e.x,e.y-(e.z||0)-12,16,'#ffe2ae');hurtFoe(e,q.d,{from:S.p,again:1,z:q.z})}return false})}
function kill(e,o){let split=o.sliced;if(!e.dead&&LIMBS(e)&&!FOES[e.k].boss&&!split){const a=o.from?atan2(e.y-o.from.y,e.x-o.from.x):random()*6.3,u=random();if((o.tear||0)>.8){if(u<.3){e.dead=1;const s=['H','H','L','R','l','r'].filter(s=>!lost(e,s));if(s.length)sever(e,pick(s),'cut',o.from)}else if(u<.6){fx.bisect(e,a);split=1}}else if((o.blast||o.env)&&u<.45){fx.bisect(e,a,3);split=1}}
 if(FOES[e.k].boss&&!FOES[e.k].giant){dropPart(e,'head',2,random()*6.3);if(random()<.5)dropPart(e,'body',2,random()*6.3)}
 e.dead=1;const f=FOES[e.k],p=S.p;p.kills++;fx.bits(e.x,e.y-4,['#a3a59b','#565950'],f.boss?70:9);fx.blood(e.x,e.y,o.from?atan2(e.y-o.from.y,e.x-o.from.x):random()*6,f.boss?160:26,12);fx.pool(e.x,e.y+f.r,f.boss?34:e.k==='tick'?6:12);if(NOLIMB[e.k]&&e.k!=='kettle'&&random()<.12)dropPart(e,pick(['arm','head','body','leg']),e.el?1:0,random()*6.3);snd('flesh');{const q=(p.ov?.04:0)+(rank('pump')?.02+.02*rank('pump'):0);if(q&&!p.over)p.hp=min(D.hp,p.hp+D.hp*q)}if(!split&&LIMBS(e)&&!f.boss&&random()<(e.el?.4:.05))dropPart(e,'body',min(3,(e.el?1:0)+(random()<.18?1:0)),random()*6.3);if(!split&&!f.giant&&f.cd===undefined)fx.wreck(e,o.from);fx.puff(e.x,e.y,f.boss?20:2);snd(f.boss?'boom':'wreck');if(man(e)&&(f.boss||cries()))scream(clamp(1.32-.033*mechOf(e).tw,.5,1.1),lost(e,'H')?0:1,f.boss?2:1,!!o.sliced);if(!f.boss)fx.shake(2);
 gainXp(f.xp*(f.boss?1:PACE.xp)*(1+.25*(e.lvl-1))*(e.el?3:1)*clamp(1-HARD.behind*(p.lvl-e.lvl),f.boss?.4:.08,1.25));if(o.env||o.steam)job('scald');if(e.el)job('elite');tallied(e);
 if(D.uniq.refund)p.pr=min(D.pr,p.pr+12);
 if(D.uniq.absorb&&(p.ate||0)<30&&!e.ally){const h=D.hp;p.ate=(p.ate||0)+1;stats();p.hp+=D.hp-h;if(p.ate%5===0)fx.num(p.x,p.y-58,p.ate+'% more health','#b6e07a')}
 scrap(e.x,e.y,ri(2,5)*(e.el?4:1)*(1+e.lvl*.12));if(random()<.07)S.items.push({k:'heal',x:e.x,y:e.y});
 if(e.el||random()<(e.k==='tick'?.02:.07))dropItem(mkItem(e.lvl,e.el?.3:.1),e.x,e.y);
 if(e.mini)miniDown(e);if(o.burst){fx.blood(e.x,e.y,random()*6.3,60,16);ring(e,8,92,f.dmg*sting(e)*.45,random());snd('tear');snd('wail')}
 if(e.el==='volatile'||e.k==='kettle'||o.burst)S.booms.push({x:e.x,y:e.y,t:o.burst?0:.25,r:o.burst?40:36,d:f.dmg*1.2*pow(e.lvl),b:3,env:1});
 if(f.boss){const more=!f.giant&&!!ZONES[S.zone].giant||!!f.then;S.boss=more?3:2;S.cleared=more?0:1;if(more){S.gw=PAUSE.first;S.trg=0;p.kits=max(p.kits,D.kits)}S.marks=[];S.shots=S.shots.filter(s=>!s.foe);S.E.forEach(q=>{if(q!==e&&!q.dead&&q.add){q.dead=1;fx.bits(q.x,q.y,['#cfd8d8','#ff9a4a'],12)}});
  if(!f.few){dropItem(mkItem(e.lvl+1,0,UNIQ[e.k]),e.x,e.y);for(let k=0;k<2;k++)dropItem(mkItem(e.lvl+1,.35),e.x,e.y);}else dropItem(mkItem(e.lvl+1,.2),e.x,e.y);if(e.k==='foreman'&&!hasYoke())dropItem(mkYoke(e.lvl+1,1),e.x,e.y);scrap(e.x,e.y,60+e.lvl*8);for(let k=0;k<3;k++)S.items.push({k:'heal',x:e.x+rr(-20,20),y:e.y+rr(-20,20)});
  fx.shake(12);fx.stop(.25);fx.slow(1.1);if(!more){setGate(0);const c=mid(AR);S.props.push({k:'lift',x:c.x,y:c.y});circleTiles(c.x,c.y,20,99)}
  toast(f.name+' is scrap','boss');if(S.zone===WAY.at(-1)&&!more){S.won++;say('win',1)}save()}}
function boom(b){const up=(b.z||0)>30;fx.blast(b.x,b.y-(up?b.z:0),b.r);snd('boom');circleTiles(b.x,b.y,b.r,b.b,b.mine);
 for(const e of S.E)if(!e.dead&&!(b.mine&&e.ally>0)&&(!e.box||!!e.hi===up)&&gapTo(e,b)<b.r+FOES[e.k].r)hurtFoe(e,b.env?b.d*D.env:b.d,{from:b,kb:190,heavy:1,env:b.env,blast:1,steam:1,stun:.4,tear:.7,me:b.mine,sk:b.sk});
 if(!b.mine&&hypot(S.p.x-b.x,S.p.y-b.y)<b.r)hurtHero(b.env?b.d*.55:b.d,b.x,b.y,0,0,1)}
// a harpoon in it: it comes to you, unless it is too heavy to move
function reel(e){const p=S.p,f=FOES[e.k],d=hypot(p.x-e.x,p.y-e.y);if(e.dead)return;e.stun=max(e.stun,f.boss?0:.7);line={e,t:f.boss?.35:.55};if(!f.boss)e.hk=.55;else{const a=atan2(e.y-p.y,e.x-p.x);p.vx+=cos(a)*min(420,d*5);p.vy+=sin(a)*min(420,d*5)}snd('reel')}
let line=null; // the harpoon's cable, while it is pulling
function wake(e,alone){e.st='walk';if(FLESH[e.k]&&S.zone==='city'&&once('flesh'))hear(RADIO.flesh,8);else if((RIVAL[e.k]||FLESH[e.k])&&RADIO[e.k]&&S.zone!==TOWN&&once(e.k))hear(RADIO[e.k],7);if(!FOES[e.k].boss){if(shown(e))fx.num(e.x,e.y-16,'!','#ff7a2e',1);if(!alone)for(const q of S.E)if(q.st==='idle'&&hypot(q.x-e.x,q.y-e.y)<60)q.st='walk'}}

// ---- hero actions ----
function target(R){let b=R,t=null;for(const e of S.E){if(!mean(e))continue;const d=hypot(e.x-S.p.x,e.y-S.p.y);if(hidden(e)&&d>32)continue;if(d<b&&(d<40||sees(S.p,e))){b=d;t=e}}return t}
function dropLand(){const p=S.p,r=rk('drop')||1,a=p.face,w_=wayOf('drop'),R=(38+3*r)*(w_==='fault'?.8:1),x=p.x+cos(a)*8,y=p.y+sin(a)*8,d=D.dmg*D.skill*(p.pow||1);dropAfter(x,y,a,R,d);fx.crater(x,y,R*.6);fx.ring(x,y,R,'#fff');fx.ring(x,y,R*.6,'#d8d2bb');fx.dust(x,y,26);fx.shake(10);fx.stop(.11);fx.punch(.05);snd('boom');snd('slam');circleTiles(x,y,R,4,1);for(const e of S.E)if(mean(e)&&gapTo(e,{x,y})<R+FOES[e.k].r)hurtFoe(e,d*(2.3+.6*r)*(w_==='fault'?.7:w_?.75:1),{from:p,sk:1,kb:190,stun:.9,heavy:1})}
// pointing at a machine aims at the machine, pointing at a block aims at the block, anywhere else aims at chest height
function aimAngle(p){const L=aimLock();if(L?.tx!==undefined&&hypot(L.tx-p.x,L.e.y-p.y)>5)return atan2(L.e.y-p.y,L.tx-p.x);if(L&&L.tx===undefined&&hypot(L.e.x-p.x,L.e.y-p.y)>5){const m=meetAt(L.e,p.x,p.y,frontGun()?.w.v);return atan2(m[1]-p.y,m[0]-p.x)}const x=aim.x+cam.x,y=aim.y+cam.y,z=solid(floor(x/T),floor(y/T))?0:AIMZ;return atan2(y+z-p.y,x-p.x)}
function cast(k){const p=S.p,r=rk(k),s=SKILLS[k];if(!r||p.over||locked()||rip||cut)return false;if(k==='camo'&&p.camo){uncloak();return true}if(k==='digin'&&p.dig>0){p.dig=0;digOut(p);return true}if(k==='slip'&&p.slip>0&&p.back){focusing(false);return true}if(pressAgain(k))return true;if((p.cd[k]||0)>0)return false;
 const no=CANT[k]?.();if(no){if(!(p.noT>mine)){p.noT=mine+.6;fx.num(p.x,p.y-46,no,'#d8a08a');snd('empty')}return false}if(p.pr<costOf(k)){say('low');snd('empty');fx.low();return false}
 p.pr-=costOf(k);p.cd[k]=cdOf(k);p.casts=(p.casts||0)+1;if(p.camo&&!HUSH[k]){uncloak(1);p.amb=.5}if(p.dig>0&&(DO[k]||k==='drop')){p.dig=0;digOut(p)}const a=p.face,d=D.dmg*D.skill*(p.pow||1);
 const go_=FORKS[k]?.[wayOf(k)]||CAST[k];if(go_){go_(p,r,a,d);if(isA('mage')){p.bw=0;p.zt=max(p.zt||0,.34)}return true}
 if(k==='lance'){const L=aimLock(),H=L?.e.hi&&gapTo(L.e,p)<165&&sees(p,L.e)?L:null;let left=2+r,len=0;const hit=new Set;if(H){hurtFoe(H.e,d*(2+.5*r),{from:p,sk:1,kb:150,steam:1,heavy:1,tear:1.5});const X=(H.tx??H.e.x)-p.x,Y=H.e.y-H.z-p.y+GUNZ;fx.spike(p.x,p.y,atan2(Y,X),hypot(X,Y)+12)}else while(len<150){const x=p.x+cos(a)*len,y=p.y+sin(a)*len,i=floor(x/T),j=floor(y/T);if(solid(i,j)&&!hit.has(j*W+i)){hit.add(j*W+i);const m=hurtTile(i,j,5,1);left--;if(solid(i,j)||left<0||m===HULL)break}len+=4}
  if(!H)for(const e of S.E){const dx=e.x-p.x,dy=e.y-p.y,al=dx*cos(a)+dy*sin(a),ac=abs(dy*cos(a)-dx*sin(a));if(mean(e)&&al>0&&al<len+8&&ac<FOES[e.k].r+7)hurtFoe(e,d*(2+.5*r),{from:p,sk:1,kb:150,steam:1,heavy:1,tear:1.5})}
  if(!H)fx.spike(p.x,p.y,a,len);fx.shake(6);fx.kick(a+PI,6);fx.stop(.05);fx.punch(.025);fx.muzzle(p.x+cos(a)*16,p.y-GUNZ+sin(a)*16,a,1);snd('lance');snd('slam');p.vx-=cos(a)*170;p.vy-=sin(a)*170;p.ct=p.cT=.3;p.ck=''}
 if(k==='drop'){p.jump=JUMP;p.sw=-1;p.gd=0;p.inv_t=max(p.inv_t,JUMP);snd('servo');fx.dust(p.x,p.y,8)}
 if(k==='mortar'){const L=aimLock(),H=L?.e.hi&&gapTo(L.e,p)<150?L.e:0,t=H?{x:L.tx??H.x,y:H.y}:gpOn&&gpMark?.e?gpMark.e:aim.on?{x:aim.x+cam.x,y:aim.y+cam.y+4}:target(150)||{x:p.x+cos(a)*70,y:p.y+sin(a)*70},q=min(150,hypot(t.x-p.x,t.y-p.y)),b=atan2(t.y-p.y,t.x-p.x);S.booms.push({x:p.x+cos(b)*q,y:p.y+sin(b)*q,sx:p.x,sy:p.y,t:.55,t0:.55,r:38+2*r,d:d*(2.8+.7*r),b:5,mine:1,sk:1,...(H?{z:H.z}:{})});snd('thump');fx.kick(b+PI,3);p.ct=p.cT=.25;p.ck='';p.vx-=cos(b)*70;p.vy-=sin(b)*70}
 if(k==='over'){p.ov=5+r;p.ct=p.cT=.34;p.ck='roar';fx.ring(p.x,p.y,30,'#ff7a2e');fx.puff(p.x,p.y,8);snd('growl')}
 TAILS[k]?.[wayOf(k)]?.(p,r);return true}
// The heart of a giant that lies open comes before everything else E could do, and from further away. Pressed while you are still in the middle of something, it happens as soon as you are free
const HEART={reach:70,keep:1.5,wait:45};let heartT=0; // how far off you can take it (pixels), how long a press is remembered, how long the giant lies there for you (both in seconds)
const heartOf=()=>S.props.find(o=>o.k==='core'&&!o.done),heartBy=()=>{const o=heartOf();return o&&hypot(o.x-S.p.x,o.y-S.p.y)<HEART.reach?o:undefined};
const near=()=>heartBy()||S.props.find(o=>!o.done&&!o.quiet&&o.q!=='dog'&&hypot(o.x-S.p.x,o.y-S.p.y)<24)||(S.zone===TOWN?someone():undefined);
function use(){if(giantNow()?.st==='open'&&(!heartOf()||heartBy()&&(locked()||rip))){heartT=mine+HEART.keep;return}const o=near(),t=ripTarget();if(t){startRip(t);return}if(!o&&!rip&&!S.p.over){const e=clenchBy();if(e)clench(e)}if(!o||S.p.over)return;
 if(o.k==='depot'){openPanel('shop');return}if(o.k==='talk'){speak(o.who);return}if(o.k==='sign'){readSign(o.id);return}if(o.k==='find'){takeFind(o);return}if(o.k==='ride'){snd('valve');leaveTown();return}
 if(o.k==='core'){const G=ownerOf({own:o.g});if(G){heartT=0;o.done=1;take({k:'pull',T:1.25,g:G.id});snd('servo');snd('growl')}return}
 if(o.k==='chest'){o.done=1;const l=S.p.lvl;for(let k=0;k<(o.vault?3:1);k++)dropItem(mkItem(l+(o.vault?1:0),o.vault?.3:.12),o.x,o.y);scrap(o.x,o.y,o.vault?40+l*6:12+l*2);if(o.vault)tapeUp();snd('chest');fx.puff(o.x,o.y,4)}
 if(o.k==='cache'){openCache(o);return}if(o.k==='keep'||o.k==='plate'){takeKeep(o);return}
 if(o.k==='lift'){S.next=nextStop(S.zone);toTown()}}
function kit(){const p=S.p;if(p.over||p.kt>0||p.sw>=0||p.dash>0)return;if(p.kits<1||p.hp>=D.hp){fx.num(p.x,p.y-46,p.kits<1?'No doses left':'Hull is full','#d8a08a');snd('empty');return}p.kt=PACE.kit;snd('mag');snd('servo')} // takes a moment, and a hit stops it
function respawn(){const p=S.p,m=mid(home());if(p.ate){p.ate=0;stats()}Object.assign(p,{x:m.x,y:m.y+14,over:0,hp:D.hp,pr:D.pr,kits:D.kits,inv_t:1.5,vx:0,vy:0,dash:0,sw:-1,ov:0,jump:0,fx:0,ct:0,cb:0,rl:0,par:0,pg:0,pf:0,gd:0,run:0,lnd:0,pw:0,mv:'',nx:'',tc:9,fs:0,heat:0,ar:{}});rip=null;cut=null;recall();classOff();S.shots=[];S.marks=[];S.clouds=[];S.booms=[];S.E.forEach(e=>{if(e.st!=='idle'&&!FOES[e.k].boss){e.st='idle';e.stun=0}});
 if(S.boss===1){const big=!!giantNow()||!!S.tbCo;if(big){S.boss=3;S.trg=(S.trg||0)+1}else{S.boss=0;S.tries=(S.tries||0)+1}S.E=S.E.filter(e=>!FOES[e.k].boss&&!e.add&&!(e.husk&&!e.pile&&!e.fly));S.props=S.props.filter(o=>o.k!=='core');quakes=[];backs=[];arenaReset()}if(S.boss===3)S.gw=PAUSE.back;save()}

// ===== STEP =====
let pathT=0;
function foesStep(dt){const p=S.p;fieldStep();tiesStep(dt);
 // boss wakes when you walk in
 if(S.boss===0&&!p.over&&p.x>(AR.x+3.2)*T&&inRoom(AR,p.x/T,p.y/T)){S.boss=1;setGate(1);const k=dbg.boss||ZONES[S.zone].boss,c=mid(AR),e=foe(k,c.x+40,c.y,S.tier*HARD.shift+deepOf()*4+4);circleTiles(e.x,e.y,18,99);e.hp=round(e.mx*(1-min(.4,.08*(S.tries||0))));e.st='intro'; /* it keeps some damage from each lost fight */e.tm=1.6;dbg.boss='';S.E.push(e);bossIntro(FOES[k],S.tries);snd('growl')}
 if(S.boss===3)giantWait(dt);
 if((pathT-=dt)<0||pathOld&&pathT<.22){const q=lureNow();field=findPaths(clamp(floor(q.x/T),0,W-1),clamp(floor(q.y/T),0,H-1));pathOld=false;pathT=.3}
 for(const e of S.E)if(!e.dead&&(FOES[e.k].boss||hypot(e.x-p.x,e.y-p.y)<330)){const n=S.shots.length,m=S.marks.length;foeStep(e,dt);if(e.ally>0){for(let i=n;i<S.shots.length;i++)Object.assign(S.shots[i],{foe:0,sent:1,d:S.shots[i].d*RULES.turned});for(let i=m;i<S.marks.length;i++)S.marks[i].mine=1}}
 // keep machines from stacking. The nearest three fight, the rest wait their turn at arm's length
 const live=S.E.filter(e=>!e.dead&&!FOES[e.k].giant&&!FOES[e.k].piece&&e.st!=='idle'&&e.st!=='under'&&hypot(e.x-p.x,e.y-p.y)<330);let turn_=0;for(const e of live.map(e=>[hypot(e.x-p.x,e.y-p.y)+(e.hold?9:0),e]).sort((a,b)=>a[0]-b[0]).map(q=>q[1])){const f=FOES[e.k];const h=!f.boss&&!f.fly&&!(e.ally>0)&&man(e)&&e.k!=='kettle'&&e.k!=='riveter'&&e.k!=='whitehare'&&e.k!=='conductor'&&e.k!=='shade'&&e.stun<=0&&++turn_>PACE.attackers;if(h!==!!e.hold&&S.time>(e.hoT||0)){e.hold=h;e.hoT=S.time+GAIT.swap}}
 for(let i=0;i<live.length;i++)for(let j=i+1;j<live.length;j++){const a=live[i],b=live[j],R=FOES[a.k].r+FOES[b.k].r+(man(a)&&man(b)?10:man(a)||man(b)?4:0),dx=b.x-a.x,dy=b.y-a.y,d=hypot(dx,dy);if(d<R&&d>.01){const q=(R-d)*.2,x=dx/d*q,y=dy/d*q,ma=FOES[a.k],mb=FOES[b.k];if(!ma.boss)move(a,-x,-y,ma.r,ma.fly);if(!mb.boss)move(b,x,y,mb.r,mb.fly)}}
 for(const e of live)if(e.st==='walk'&&e.k!=='tick'&&!e.hi&&!FOES[e.k].fly&&!FOES[e.k].boss&&e.k!=='kettle'){const dx=e.x-p.x,dy=e.y-p.y,d=hypot(dx,dy);if(d<18&&d>.01)move(e,dx/d*(18-d)*.15,dy/d*(18-d)*.15,FOES[e.k].r)} // nobody stands on top of you
 S.E=S.E.filter(e=>!e.dead);for(const e of S.E)if(FOES[e.k].boss||hypot(e.x-p.x,e.y-p.y)<330)settle(e,dt);}
function step(dt,w=due()){ // w = the world moves on this tick as well. In focus it only does now and then
 const p=S.p,r_=rateNow();lag=r_===1?0:lag+r_-(w?1:0);mine+=dt;if(w){S.time+=dt;pacing(dt)}
 if(!p.over&&want.cut){const t=cutTarget();if(t){want.cut=0;focusing(false);startCut(t)}else if((want.cut-=dt)<.65)want.cut=0}
 if(!p.over&&!cut){
  if(chat||S.zone===TOWN)hold_();const show=unveil(),off=show&&standBack(show,p);let mx=off?off[0]:chat?0:(key.r?1:0)-(key.l?1:0)+stick.x,my=off?off[1]:chat?0:(key.d?1:0)-(key.u?1:0)+stick.y;const m=hypot(mx,my);if(m>1){mx/=m;my/=m}
  const busy=held||held2||p.sw>=0||rip||sparking(),aimR=max(60,sparking()?RULES.bolt.range:0,...D.arms.filter(A=>A.i<2&&(pressed(A)||armState(A.i).sw>=0)).map(A=>A.w.kind==='gun'?150:60));if(rip)mx=my=0;p.mA=m>.2?atan2(my,mx):null;
  if(p.sw>hitAt(p)-.26&&p.sw<.8&&D.w.kind!=='gun'||p.dash>0||doing&&!doing.free);else if(show)p.face=atan2(show.y-24-p.y,show.x-p.x);else if(aim.on)p.face=aimAngle(p);else{const t=busy||want.cast?target(want.cast?150:aimR):null;if(t)p.face=atan2(t.y-p.y,t.x-p.x);else if(m>.2)p.face=atan2(my,mx)}
  p.dw-=dt;p.inv_t-=dt;p.fx=(p.fx||0)-dt;p.ov=max(0,(p.ov||0)-dt);for(const k in p.cd)p.cd[k]-=dt;
  p.pow=(p.ov?1.25+.05*rk('over')+(went('over','blood')?.15:0):1)*zest();
  mend(dt);p.pr=min(D.pr,p.pr+D.regen*flow()*dt);p.sr=(p.sr||0)-dt;if(p.sr<=0&&p.sw<0&&!(p.run>0))p.sta=min(D.sta,(p.sta??D.sta)+D.srg*(p.ov?1.5:1)*(p.gd>0?GUARD.regen:1)*dt);p.lnd=max(0,(p.lnd||0)-dt);p.gh=max(0,(p.gh||0)-dt);p.lst=max(0,(p.lst||0)-dt);focusStep(dt);classStep(dt,m);
  if(p.kt>0){const t0=p.kt;p.kt-=dt;const at_=u=>t0>PACE.kit*(1-u)&&p.kt<=PACE.kit*(1-u);if(at_(DOSE_IN)){p.kits--;p.hp=min(D.hp,p.hp+D.hp*(D.uniq.care?.6:.45));doseIn()}if(at_(DOSE_OUT))doseOut()}
  p.ct=max(0,(p.ct||0)-dt);p.cbt=(p.cbt||0)-dt;
  if(p.jump>0){p.jump-=dt;move(p,cos(p.face)*120*dt,sin(p.face)*120*dt,4.5);if(p.jump<=0){p.jump=0;p.lnd=LAND;dropLand()}mx=my=0}
  if(doing){if(doing.free&&want.dash&&p.dw<=0&&fresh())doing=null;else{if(!doing.free)mx=my=0;doStep(dt);if(S.p!==p||p.over)return}}
  // A press that comes while the rig is busy waits for it. The last thing you asked for wins
  const midSwing=p.sw>=0&&D.w.kind!=='gun'&&p.sw>=hitAt(p)-.3&&p.sw<=.78,busy_=midSwing||!!rip||p.par>0||p.dw>0||locked();
  if(want.dash===1){want.dash=1.3;want.par=want.kit=0}else if(want.par===1)want.dash=0;want.dash=max(0,(want.dash||0)-dt*(busy_?.33:1));if(want.dash&&want.dash<1)want.dash=0;
  if(want.dash&&!busy_&&fresh()){spend(PACE.roll.cost*D.roll);p.kt=0;p.pf=0;p.gd=0;p.lnd=0;p.sw=-1;p.inv_t=max(p.inv_t,PACE.roll.safe);p.dash=PACE.roll.t;p.dw=isA('runner')?PACE.roll.t+.03:PACE.roll.wait;p.dashN=(p.dashN||0)+1;if(isA('runner'))shiftUp(RULES.mom.dash);if(p.dig>0){p.dig=0;digOut(p)}p.da=m>.2?atan2(my,mx):p.face;snd('dash');fx.dust(p.x,p.y,7);if(D.uniq.whiteout)cloud(p.x,p.y,26,2.2,D.dmg*D.skill*1.1,0);want.dash=0}
  p.par=max(0,(p.par||0)-dt*(p.par>PARRY.t-D.par?rateNow():1)); // in focus blows take longer to arrive, so a raised guard waits longer for them
  p.pg=max(0,(p.pg||0)-dt);p.pf=max(0,(p.pf||0)-dt);want.par=max(0,(want.par===1?.42:want.par||0)-dt*(midSwing?.6:1));if(want.par&&parry())want.par=0;
  guardStep(m);sprintStep(m,dt);
  if(want.cast){if(locked()||rip){if((want.ct=(want.ct||.7)-dt)<=0)want.cast=want.ct=0}else{const k=want.cast;want.cast=want.ct=0;cast(k)}}
  if(heartT>mine&&!locked()&&!rip&&heartBy())want.use=1;if(want.use){use();want.use=0;if(S.p!==p||S.p.over)return}
  if(want.kit){if(want.kit===1)want.kit=1.9;if((p.sw>=0||p.dash>0||p.kt>0||rip||locked())&&(want.kit-=dt)>1);else{want.kit=0;kit()}}
  if(want.load||want.hot){for(const A of D.arms){const st=armState(A.i);if(st.rl>0)hotReload(st,A);else if(want.load)reload(st,A)}want.load=want.hot=0}
  if(isA('mage'))boltStep(p,dt);
  if(rip)ripStep(dt);
  else if(!doing)for(const A of D.arms)armStep(A,!calling()&&(pressed(A)||(A===D.lead?want.hit>0:A.i===0&&want.shot>0)),dt);
  if(S.p!==p)return;want.hit=max(0,(want.hit||0)-dt);want.shot=max(0,(want.shot||0)-dt); // a click mid-swing is remembered briefly
  const u=p.sw>=0&&D.w.kind!=='gun'?whenOf(p.sw,hitAt(p)):-1,s=D.spd*(p.ov?1.2:1)*(p.run>0?SPRINT.spd:1)*(1-(p.cold||0))*(p.gd>0||p.lnd>0?GUARD.slow:1)*max(p.dump>0&&went('dump','walk')?1:p.gr>0&&isA('runner')?RULES.mom.foot:0,min(p.sw>=0?u>.2&&u<1.75?D.w.slow*.3:D.w.slow:1,p.ar?.[1]?.sw>=0&&D.arms[1]?.i===1?D.arms[1].w.slow:1))*(p.kt>0||p.par>0?.3:p.fx>0?.35:1)*legsK();let vx=mx*s,vy=my*s;
  const glide_=1-Math.exp(-dt*(m>.2?SLIDE.go:SLIDE.stop));p.ux=(p.ux||0)+(vx-(p.ux||0))*glide_;p.uy=(p.uy||0)+(vy-(p.uy||0))*glide_;vx=p.ux;vy=p.uy;
  if(p.dash>0){p.dash-=dt;const v=PACE.roll.v*D.far*(.55+.9*p.dash/PACE.roll.t);vx=cos(p.da)*v;vy=sin(p.da)*v;p.ux=vx*.6;p.uy=vy*.6;fx.ghost(p)}
  // slide round block corners instead of snagging on them
  const b=move(p,(vx+p.vx)*dt,(vy+p.vy)*dt,4.5);if(m>.2||p.dash>0)wade(p,b,dt);
  if(b&&m>.2&&(abs(mx)<.2||abs(my)<.2)){const ax=abs(mx)<.2?'x':'y',c=floor(p[ax]/T)*T+8-p[ax],dx=abs(mx)<.2?0:Math.sign(mx),dy=abs(my)<.2?0:Math.sign(my);if(abs(c)>1&&!solid(floor(p.x/T)+dx,floor(p.y/T)+dy))ax==='x'?move(p,Math.sign(c)*50*dt,0,4.5):move(p,0,Math.sign(c)*50*dt,4.5)}
  p.vx*=.84;p.vy*=.84;p.wk=m>.2?((p.wk+dt*(p.dash>0?10:hypot(p.ux,p.uy)*(p.run>0?.72:1)*(abs(mx)>abs(my)?.11:.1)*(cos(p.mA-(heroQ??p.face))<-.3?-1:1)))%STRIDE+STRIDE)%STRIDE||.001:0;
  if(sheltered(p)&&!S.E.some(e=>!e.dead&&e.st!=='idle'&&hypot(e.x-p.x,e.y-p.y)<150)){p.hp=min(D.hp,p.hp+D.hp*.25*dt);p.pr=min(D.pr,p.pr+40*dt);p.kits=D.kits}
  S.items=S.items.filter(i=>{const d=hypot(i.x-p.x,i.y-p.y);if(i.t>0){i.t-=dt;if(i.vx&&!solid(floor((i.x+i.vx*dt)/T),floor((i.y+i.vy*dt)/T))){i.x+=i.vx*dt;i.y+=i.vy*dt}return true}
   if(i.k==='item'){if(d>13)return true;return takeItem(i)} // what happens to it is in ui.js: the pack settings
   if(i.k==='tag'){if(d<44){const f=min(1,dt*9);i.x+=(p.x-i.x)*f;i.y+=(p.y-i.y)*f}if(d<9){tagUp();return false}return true}if(i.k==='heal'&&p.hp>=D.hp)return true;if(d<44){const f=min(1,dt*9);i.x+=(p.x-i.x)*f;i.y+=(p.y-i.y)*f}
   if(d<9){if(i.k==='scrap')p.scrap+=i.n;else p.hp=min(D.hp,p.hp+D.hp*.18);snd('coin');return false}return true});
 }
 if(w){hazardStep(dt);foesStep(dt);folkStep(dt);cityStep(dt);ZONES[S.zone].step?.(dt);routeStep(dt)}if(S.zone===TOWN){penStep();duelStep(dt)}
 devStep(dt,w);
 const blow=s=>S.booms.push({x:s.x,y:s.y,z:s.z,t:0,r:s.he,d:s.d,b:s.b,mine:1,hot:0});
 // shots
 S.shots=S.shots.filter(s=>{if(s.foe&&!w)return true;s.life-=dt;s.ghost-=dt;fly(s,dt);const n=ceil(hypot(s.vx,s.vy)*dt/5);for(let k=0;k<n;k++){s.x+=s.vx*dt/n;s.y+=s.vy*dt/n;const i=floor(s.x/T),j=floor(s.y/T);
   if(at(i,j)===HOUSE&&s.hs!==j*W+i){s.hs=j*W+i;hurtTile(i,j,min(.45,s.b*.3),!s.foe)}
  if(stops(i,j)&&s.ghost<=0){if(s.he){blow(s);return false}if(at(i,j)>0)hurtTile(i,j,s.b,!s.foe);fx.bits(s.x,s.y,['#fff','#ffd98a'],2);if(s.wall>0&&!solid(i,j)){s.wall--;s.d*=.85;continue}return false}
   if(s.foe){if(!p.over&&grazes(s)){if(p.dash>0||parryShot(s))continue;hurtHero(s.d,s.x-s.vx,s.y-s.vy);return false}if((lures.length||turnedN)&&sideShot(s))return false}
   else for(const e of S.E)if(struck(s,e)){if(e.lh===s.id)continue;if(s.he){blow(s);return false}e.lh=s.id;const L=locks.get(s),blind=s.back&&(e.st==='idle'||e.stun>0||cos(atan2(s.vy,s.vx)-e.dir)>.4);hurtFoe(e,s.d*(blind?s.back:1),{from:{x:s.x-s.vx*.1,y:s.y-s.vy*.1},kb:s.kb,tear:s.tear,part:L&&L.e===e?L.part:null,z:s.z,hx:s.x,quietly:s.quiet,stun:s.stun,me:s.sent?0:1});if(blind&&!isA('ghost'))fx.num(e.x,e.y-46,'Blindside','#e8b45a');if(s.hook)reel(e);snd('flesh');if(!(--s.pc>0))return false;s.d*=.75}}if(s.life<=0&&s.he)blow(s);return s.life>0});
 // live fields and cut cables
 const scald=(x,y,r,d,foe,env)=>{for(const e of S.E)if(!foe&&!e.dead&&!e.hi&&!(e.ally>0&&!env)&&gapTo(e,{x,y})<r+4)hurtFoe(e,d*dt,{quiet:1,steam:1,env});if(foe&&hypot(p.x-x,p.y-y)<r&&p.dash<=0)hurtHero(d*dt,x,y,1)};
 if(w){S.clouds=S.clouds.filter(c=>{scald(c.x,c.y,c.r,c.d,c.foe);if(random()<dt*80){const a=random()*6.3,b=a+rr(.5,1.6);fx.arc(c.x+cos(a)*c.r,c.y+sin(a)*c.r*.8,c.x+cos(b)*c.r*rr(.3,1),c.y+sin(b)*c.r*rr(.3,.8),!c.foe)}return(c.t-=dt)>0});
 S.jets=S.jets.filter(j=>{scald(j.x,j.y,34,9*pow(S.tier*HARD.shift+deepOf()*4+2)*D.env,0,1);if(!p.over&&hypot(p.x-j.x,p.y-j.y)<36)p.pr=min(D.pr,p.pr+32*dt);if(random()<dt*40){const a=random()*6.3,d=rr(14,32);fx.arc(j.x,j.y,j.x+cos(a)*d,j.y+sin(a)*d*.8)}return(j.t-=dt)>0});
 S.marks=S.marks.filter(m=>{if(m.mine)return allyMark(m,dt);if(m.zap&&(m.t-=dt)<=0){zapDown(m);return false}if(m.zap)return true;const by=m.p?S.E.find(e=>FOES[e.k].boss&&!e.dead):0;if((m.t-=dt)>0){if(by&&!m.cq&&m.t<CUE.lead){m.cq=1;warn(by,1)}return true}if(m.boom)S.booms.push({x:m.x,y:m.y,t:0,r:m.r,d:m.d,b:3});else{const on=hypot(p.x-m.x,p.y-m.y)<m.r+2,met=on&&hurtHero(m.d,m.x,m.y,0,by)==='p';if(!met){if(!m.toss)fx.ring(m.x,m.y,m.r,'#c97a35');fx.shake(6);fx.crater(m.x,m.y,m.r*.55);snd('boom');snd('slam')}fx.dust(m.x,m.y,m.r*.6);for(const o of lures)if(hypot(o.x-m.x,o.y-m.y)<m.r+5)dent(o,0);for(const e of S.E)if(FOES[e.k].boss&&(e.st==='slam'||e.st==='shove')){e.hitT=.4;hitNow(e)}circleTiles(m.x,m.y,m.r-4,m.b||2);if(m.toss)crateLand(m);if(on&&!met){fx.stop(.07);fx.punch(.03)}}return false})}
 const bs=S.booms;S.booms=[];for(const b of bs)if((b.t-=b.mine||w?dt:0)<=0){boom(b);shellAfter(b)}else S.booms.push(b); // your own shells fly at your own speed
}

// ===== MACHINES =====
const dashOf=e=>e.k==='shade'?RIVAL.shade:{v:390,stop:26}; // a long lunge: how fast, and where it stops
const STRIDE=12/2.6;                      // one full walking cycle, in walk time
const gaitRate=e=>.15*16.5/(mechOf(e)?.ll||16.5); // long legs take slow steps
function advance(e,s,f){ // follow the field one tile lane at a time; hit what is in the way
 const x=floor(e.x/T),y=floor(e.y/T);let b=field[y*W+x]??1e9,n=null;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+i,Y=y+j;if(at(X,Y)<0)continue;const v=field[Y*W+X];if(v<b){b=v;n=[X,Y]}}
 if(!n)return null;const gx=n[0]*T+8,gy=n[1]*T+8;e.dir=turn(e,atan2(gy-e.y,gx-e.x));
 if(solid(...n)&&hypot(gx-e.x,gy-e.y)<18)return n;
 const ac=n[0]!==x?'y':'x',c=(ac==='y'?gy:gx)-e[ac];
 if(abs(c)>7.6-f.r+.5)ac==='y'?move(e,0,clamp(c,-s,s),f.r):move(e,clamp(c,-s,s),0,f.r);else move(e,clamp(gx-e.x,-s,s),clamp(gy-e.y,-s,s),f.r);return null}
// What a machine is seen doing is settled here, once per tick. Asking while drawing made it flash its standing pose whenever the screen drew twice between two ticks.
// It keeps walking for a moment after its last step, and only turns its body once it has meant it for a moment, unless it is about to strike.
function settle(e,dt){e.pwk=e.owk??e.wk;if(e.wk!==e.owk){if(e.owk!==undefined)e.mt=GAIT.hold;e.owk=e.wk}else e.mt=(e.mt||0)-dt;e.mv=e.mt>0;
 const q=quad(e.dir,e.qa);if(q===e.qa)e.qt=0;else if(e.qa==null||e.st!=='walk'||e.stun>0||(e.qt=(e.qt||0)+dt)>GAIT.turn){e.qa=q;e.qt=0}}
const turn=(e,a)=>{const v=e.k==='bulwark'?SHIELD.turn:e.k==='bastion'?SLABS.turn:(FLESH[e.k]?.turn||0)/60;if(FLESH[e.k])a=faceTo(e,a);return v?e.dir+clamp(angDiff(a,e.dir),-v,v):a};
// a Bulwark hides behind its shield only while it walks and waits. Swinging, and getting over a swing, it hangs open
const shieldUp=e=>(e.k==='bulwark'?!lost(e,'L'):e.k==='bastion'&&slabsOf(e)>0)&&!(e.stun>0)&&e.st!=='wind'&&e.st!=='rest';
const wardOf=e=>FLESH[e.k]?fleshGuard(e):!shieldUp(e)?null:e.k==='bulwark'?SHIELD:{...SLABS,soak:SLABS.soak[slabsOf(e)],arc:slabsOf(e)>2?SLABS.arc:.85}; // what it is hiding behind
function foeStep(e,dt){if(FOES[e.k].post||FOES[e.k].piece){marksOn(e,dt);e.fl-=dt;e.ht=(e.ht||0)-dt;e.stun=e.vx=e.vy=0;return}if(e.lie>0&&(e.lie-=dt)<=0)e.hp=round(e.mx*.5);
 const p=quarry(e),f=FOES[e.k],d=hypot(p.x-e.x,p.y-e.y),to=atan2(p.y-e.y,p.x-e.x),pw=f.dmg*sting(e)*(e.el?1.25:1)*(BUILD[e.sz]?.dmg||1)*(1-.15*((e.lost||'').length)),q=(e.el==='fast'?1.45:1)*(e.fed>0?RIVAL.conductor.tie.haste:1)*(e.brisk||1),shoots=e.k==='riveter'&&!lost(e,'R'),M=man(e),nl=LIMBS(e)&&!f.boss?M?legsLost(e):legsLost(e)>>1:0;
 if(f.giant){giantStep(e,dt,pw);return}
 if(e.bl>0){e.bl-=dt;e.hp-=e.mx*(f.boss?.004:.045)*dt;const[sx,sy]=stump(e,e.bs);if(random()<dt*(20+30*abs(sin(e.bl*9))))fx.blood(sx,e.y,(e.bs==='L'?PI:0)+rr(-.7,.7),2,e.y-sy);if(e.hp<=0){if(e.st==='under')e.hp=1;else{kill(e,{});return}}}else if((e.lost||e.hp<e.mx*.4)&&e.st!=='under'&&random()<dt*3)fx.blood(e.x+rr(-4,4),e.y,0,1,10);
 if(e.k==='shade')fadeStep(e,dt);e.fed=max(0,(e.fed||0)-dt);e.gl=(e.gl||0)-dt;e.op=(e.op||0)-dt;e.slw=(e.slw||0)-dt;e.fl-=dt;e.ht=(e.ht||0)-dt;if(e.rk>0)reelStep(e,dt);e.hitT=(e.hitT||0)-dt;e.sc=(e.sc??9)+dt;e.wait-=dt*q*PACE.tempo;if(e.vx||e.vy){move(e,e.vx*dt,e.vy*dt,f.r);e.vx*=.84;e.vy*=.84;if(abs(e.vx)+abs(e.vy)<2)e.vx=e.vy=0}
 if(e.el==='volatile'&&e.st!=='idle'&&random()<dt*4)fx.arc(e.x-6,e.y-rr(4,24),e.x+6,e.y-rr(4,24));
 if(e.hk>0){e.hk-=dt;const n=min(330*dt,d-f.r-15);if(n>0)move(e,cos(to)*n,sin(to)*n,f.r);else e.hk=0}
 if(marksOn(e,dt))return;if(e.k==='sac')hangStep(e,dt);
 if(e.stun>0){e.lv=0;e.stun-=dt;if(e.stun<=0&&e.st!=='idle'){e.st='walk';e.wait=max(e.wait,.2)}return}
 if(dbg.freeze)return;if(!(e.ally>0))foresee(e,d);if(f.boss)return bossStep(e,dt,d,to,pw,p);if(e.mini&&e.st!=='idle')miniStep(e,dt,d);
 blowStep(e,dt,d);if(e.stun>0||e.dead)return;
 if(e.st==='idle'){if(!p.over&&p.fake!=='spot'&&p.fake!=='friend'&&d<f.sight*(isA('ghost')&&!p.fake&&!(p.run>0)?.5:1)&&(d<34||sees(e,p)))wake(e);return}
 if(p.over){e.st='walk';return}
 const s=f.spd*PACE.foe*q*(BUILD[e.sz]?.spd||1)*dt*(M?[1,.5,.24]:[1,.8,.5,.3,.2])[LIMBS(e)&&!f.boss?legsLost(e):0]*(e.slw>0?SPOT.slow:1),los=d<220&&sees(e,p);e.tm-=dt*(['wind','draw','crouch','sight','aim','rest','lob','cast'].includes(e.st)?PACE.tempo:1);
 const chase=()=>{if(los&&(d<70||f.fly||p.fake)&&!blocked(e.x+cos(to)*8,e.y+sin(to)*8,f.r)){e.dir=turn(e,to);move(e,cos(to)*s,sin(to)*s,f.r)}else{const b=advance(e,s,f);if(b&&e.wait<0){hurtTile(...b,e.k==='breacher'?4:1.2);e.wait=.7;e.wk+=1}}e.wk+=s*gaitRate(e)};
 const lean=(a,b)=>{const n=d<a||!!e.bk&&d<b;if(n!==!!e.bk&&S.time>(e.bT||0)){e.bk=n;e.bT=S.time+GAIT.swap*.6}return e.bk}; // too close: step back until there is room, and do not change your mind every tick
 const back=()=>{e.dir=turn(e,to);const x=e.x,y=e.y;move(e,-cos(to)*s,-sin(to)*s,f.r);e.wk-=hypot(e.x-x,e.y-y)*gaitRate(e);if(e.wk<1)e.wk+=STRIDE*50}; // facing you, stepping away
 if(e.st==='walk'&&(p.fake==='spot'||p.fake==='friend')){if(p.fake==='spot')search(e,p,d,s,dt,chase);else if(d>34)chase();else e.dir=to;return}
 if(OWNSTEP[e.k]?.(e,{dt,d,to,s,los,nl,p,pw,f,chase,back}))return;
 if(e.st==='walk'){
  if(e.hold&&los&&d<62){e.dir=turn(e,to);e.hs=e.hs||(random()<.5?1:-1);const a=to+e.hs*1.5,v=lean(46,54)?PI:0;move(e,(cos(a)*.45+(v?-cos(to)*.8:0))*s,(sin(a)*.45+(v?-sin(to)*.8:0))*s,f.r);e.wk+=s*.67*gaitRate(e)*(v?-1:1);if(e.wk<1)e.wk+=STRIDE*50}
  else if(e.k==='riveter'&&!shoots){if(d<24&&e.wait<0)windUp(e,.4,to);else if(d>17)chase()}
  else if(e.k==='tick'){if(d<15&&e.wait<0){e.st='wind';e.cq=0;e.tm=e.tw=.3}else chase()}
  else if(e.k==='welder'){if(d<27&&e.wait<0)windUp(e,.5,to);else if(d>20)chase()}
  else if(e.k==='bulwark'){if(d<26&&e.wait<0)windUp(e,.68,turn(e,to));else if(d>17)chase();else e.dir=turn(e,to)}
  else if(e.k==='kettle'){if(d<24){e.st='wind';e.cq=0;e.tm=e.tw=.6;e.dir=to}else chase()}
  else if(shoots){if(los&&d<150&&e.wait<0){e.st='wind';e.cq=0;e.tm=e.tw=.6;e.dir=to;e.n=1}else if(!los||d>120)chase();else if(lean(60,72))back();else e.dir=to}
  else if(e.k==='drone'){if(!los||d>95)chase();else{const n=e.hs||(e.hs=random()<.5?1:-1),a=d<60?to+PI+n*.5:to+n*1.35,v=d<60?s:s*.8,x=e.x,y=e.y;e.dir=to;move(e,cos(a)*v,sin(a)*v,f.r);if(hypot(e.x-x,e.y-y)<v*.4&&S.time>(e.bT||0)){e.hs=-n;e.bT=S.time+.5}} // it circles you, and turns round at a wall
   if(d<140&&e.wait<0&&los){e.st='wind';e.cq=0;e.tm=e.tw=.4;e.n=1}}
  else if(e.k==='longblade'){if(d<30&&e.wait<0)windUp(e,.5,to);else if(!nl&&los&&d>42&&d<105&&e.wait<0){windUp(e,.62,to,'draw','flat');snd('servo')}else if(d>24)chase();else e.dir=to}
  else if(e.k==='twinblade'){if(d<27&&e.wait<0){e.n=lost(e,'L')||lost(e,'R')?1:3;windUp(e,.44,to)}else if(d>22)chase();else e.dir=to}
  else if(e.k==='hare'){e.dg=(e.dg||0)-dt;const at_=atan2(e.y-p.y,e.x-p.x);if(!nl&&e.dg<0&&d>22&&d<130&&(held||held2||p.sw>=0)&&abs(angDiff(at_,p.face))<.3&&random()<dt*4){const a=to+(random()<.5?1:-1)*1.4;e.dg=1.7;e.vx+=cos(a)*250;e.vy+=sin(a)*250;fx.dust(e.x,e.y+4,4)} // sidesteps when you line it up
   if(d<27&&e.wait<0)windUp(e,.44,to);else if(!nl&&los&&d>34&&d<95&&e.wait<0)windUp(e,.44,to,'crouch','slam');else if(d>21)chase();else e.dir=to}
  else if(e.k==='whitehare'){if(lost(e,'R')){if(d<24&&e.wait<0)windUp(e,.4,to);else if(d>17)chase()}else if(los&&d<180&&d>26&&e.wait<0){e.st='sight';e.cq=0;e.tm=e.tw=.95;e.dir=to}else if(!los||d>140)chase();else if(lean(75,88))back();else e.dir=to}
  // it runs rings round you just out of reach, watching, and only one of a pack goes for you at a time
  else if(e.k==='hound'){const n=e.hs||(e.hs=random()<.5?1:-1);if(!nl&&los&&d>26&&d<104&&e.wait<0&&!S.E.some(o=>o!==e&&!o.dead&&o.k==='hound'&&(o.st==='crouch'||o.st==='pounce'))){e.dir=to;windUp(e,.5,to,'crouch');snd('growl')}
    else if(nl&&d<22&&e.wait<0){e.st='wind';e.cq=0;e.tm=e.tw=.35;e.dir=to}else if(nl||!los||d>84)chase();else{const a=d<42?to+PI-n*.7:d>62?to+n*1.05:to+n*1.5,x=e.x,y=e.y;move(e,cos(a)*s,sin(a)*s,f.r);e.wk+=s*gaitRate(e);if(hypot(e.x-x,e.y-y)<s*.4&&S.time>(e.bT||0)){e.hs=-n;e.bT=S.time+.5}else e.dir+=angDiff(a,e.dir)*min(1,dt*7)}}
  // it keeps its distance and drops shells on you over the walls. Get close and it rears up and stamps
  else if(e.k==='mule'){if(los)e.sn=S.time;if(nl<2&&d<25&&e.wait<0){e.st='wind';e.cq=0;e.tm=e.tw=.62;e.dir=to;snd('servo')}else if(d>54&&d<190&&e.wait<0&&S.time-(e.sn??-9)<4){e.st='lob';e.tm=e.tw=.85;e.dir=to;snd('servo')}else if(!los&&S.time-(e.sn??-9)>2||d>160)chase();else if(d>25&&lean(72,92))back();else if(d<40)chase();else e.dir=to}
  else if(e.k==='breacher'){if(d<28&&e.wait<0)windUp(e,.62,to);else if(!nl&&d>50&&d<170&&e.wait<0){e.st='aim';e.tm=.75;e.dir=to;snd('growl')}else if(d>20)chase()}
  else if(RIVALS[e.k])RIVALS[e.k](e,{d,to,s,dt,los,nl,p,f,chase,back,lean})
 }
 else if(FLESH[e.k]&&(e.st==='maul'||e.st==='rest'&&e.mw>0))maulStep(e,dt,d,to,pw,p);
 else if(e.st==='wind'){if(shoots)e.dir=to;
  if(e.tm<0){e.st='rest';e.tm=e.k==='bulwark'?.75:.42;e.wait=.85;
   if(!M&&!f.fly&&e.k!=='tick'){letFly(e,pw);if(e.k==='mule'){const x=e.x+cos(e.dir)*12,y=e.y+sin(e.dir)*12;e.lv=.12;e.tm=.8;e.wait=1.4;fx.crater(x,y,11);fx.dust(x,y,12);fx.shake(4);circleTiles(x,y,12,2);snd('slam')}else snd('dash')}
   else if(e.k==='tick'){e.vx=cos(to)*170;e.vy=sin(to)*170;letFly(e,pw);e.lv=.15;e.wait=1}
   else if(e.k==='kettle'){e.hp=0;kill(e,{env:0});S.booms[S.booms.length-1].t=0}
   else if(shoots||e.k==='drone'){const m=tipOf.get(e);e.sc=0;shot(e.x+cos(to)*8,e.y+sin(to)*8-2,to+rr(-.06,.06),e.k==='drone'?110:145,pw*(e.k==='drone'?1.2:1.7),1);snd('rivet');if(m){fx.muzzle(m[0],m[1],to);fromTip(S.shots[S.shots.length-1],m[0],m[1],d-14)}else fx.muzzle(e.x+cos(to)*18,e.y-GUNZ+sin(to)*18,to);e.vx-=cos(to)*30;e.vy-=sin(to)*30;if(--e.n>0){e.st='wind';e.cq=0;e.tm=e.tw=.16}else e.wait=rr(1.8,2.8)}
   else if(e.wu.b&&e.wu.k==='mow'){e.st='mow';e.tm=e.tw=RIVAL.mower.whirl;e.wh=0;e.ma=to}
   else{const v=e.wu.b?70:110;letFly(e,pw*(e.k==='bastion'?RIVAL.bastion.hit:e.k==='headsman'&&e.wu.k==='slam'?RIVAL.headsman.hit:1));snd('swing');e.vx+=cos(e.dir)*v;e.vy+=sin(e.dir)*v;if(e.k==='breacher'){e.tm=.6;e.wait=1.3}if(e.k==='bastion'){e.tm=RIVAL.bastion.rest;e.wait=RIVAL.bastion.rest+RIVAL.bastion.shut}if(e.k==='twinblade'&&--e.n>0)windUp(e,.3,to);if(e.k==='headsman'){e.tm=.6;e.wait=1.2;if(--e.n>0)windUp(e,RIVAL.headsman.next,to,'wind','flat')}}}}
 else if(e.st==='cast')castStep(e,to,pw,p);
 else if(e.st==='mow')mowStep(e,dt,d,to,pw,p);
 else if(e.st==='draw'){if(e.tm>.16)e.dir=to;if(e.tm<0){e.st='dash';e.tm=.22;e.hd=0;snd('dash')}} // one long lunge down the line it showed you
 else if(e.st==='dash'){const q_=dashOf(e),b=move(e,cos(e.dir)*q_.v*dt,sin(e.dir)*q_.v*dt,f.r);if(b||e.tm<0||d<q_.stop){e.st='rest';e.tm=.75;e.wait=rr(1.6,2.6);letFly(e,pw*1.15);snd('swing')}} // it stops where the blade can reach you and cuts
 else if(e.st==='crouch'&&e.k==='hound'){if(e.tm>.1)e.dir=to;if(e.tm<0){e.st='pounce';e.tm=e.tw=POUNCE.t;snd('dash');fx.dust(e.x-cos(e.dir)*8,e.y+3,5)}}
 else if(e.st==='pounce'){const b=move(e,cos(e.dir)*POUNCE.v*dt,sin(e.dir)*POUNCE.v*dt,f.r),end=t=>{e.st='rest';e.tm=t;e.wait=rr(1.3,2.4);e.hs=random()<.5?1:-1};
  if(d<17){end(.55);const r=meet(p,pw,e);if(r==='p')return;e.vx-=cos(e.dir)*150;e.vy-=sin(e.dir)*150;snd('hit')}else if(b){hurtTile(...b,1.2);end(.9);fx.dust(e.x,e.y,6)}else if(e.tm<0){end(.65);fx.dust(e.x,e.y+3,5)}}
 else if(e.st==='lob'){e.dir=to;if(e.tm<0){const L=rr(.2,.55),x=p.x+p.ux*L+rr(-7,7),y=p.y+p.uy*L+rr(-7,7),m=tipOf.get(e);mark(x,y,17,1.05,pw,{b:3,arc:1,sx:m?m[0]:e.x,sy:m?m[1]:e.y-26});e.fired=S.time;e.st='rest';e.tm=.6;e.wait=rr(1.7,2.7);snd('cannon');fx.muzzle(m?m[0]:e.x,m?m[1]:e.y-26,-PI/2+cos(to)*.5,1);fx.dust(e.x,e.y+4,6);fx.shake(1.6)}}
 else if(e.st==='crouch'){e.dir=to;if(e.tm<0){e.st='leap';e.tm=.42;const q=max(0,d-16);e.lx=e.x+cos(to)*q;e.ly=e.y+sin(to)*q;snd('dash')}}
 else if(e.st==='leap'){const u=min(1,dt/max(dt,e.tm+dt));move(e,(e.lx-e.x)*u,(e.ly-e.y)*u,f.r);if(e.tm<0){e.st='rest';e.tm=.6;e.wait=rr(1.3,2.2);e.dir=to;letFly(e,pw*1.1);fx.dust(e.x,e.y+3,8);snd('slam')}}
 else if(e.st==='sight'){if(e.tm>.2)e.dir=to;if(!los&&e.tm>.2){e.st='walk';e.wait=.5}else if(e.tm<0){const a=e.dir,m=tipOf.get(e);e.sc=0;shot(e.x+cos(a)*10,e.y+sin(a)*10,a,340,pw,1,{life:.8,b:1});snd('rifle');fx.muzzle(m?m[0]:e.x+cos(a)*20,m?m[1]:e.y-GUNZ+sin(a)*20,a,1);if(m)fromTip(S.shots[S.shots.length-1],m[0],m[1],d-14);e.vx-=cos(a)*90;e.vy-=sin(a)*90;e.st='rest';e.tm=.5;e.wait=rr(1.7,2.7)}}
 else if(e.st==='aim'){if(e.tm>.25)e.dir=to;if(e.tm<0){e.st='run';e.tm=1}}
 else if(e.st==='run'){e.wk+=dt*(f.boss?13:18);const b=move(e,cos(e.dir)*190*dt,sin(e.dir)*190*dt,f.r);if(d<17&&meet(p,pw,e)==='p')return;
  for(const o of S.E)if(o!==e&&!o.dead&&o.k!=='breacher'&&o!==p.o&&hypot(o.x-e.x,o.y-e.y)<14)hurtFoe(o,pw*.2,{env:1});
  if(b){const m=at(...b);fx.shake(3);if(m<0||m===CONC||m===HULL||m===GATE){if(m===CONC)hurtTile(...b,3);e.stun=1.6;e.st='walk';e.wait=2.5;hurtFoe(e,e.mx*.08,{env:1})}else hurtTile(...b,9)}
  if(e.st==='run'&&e.tm<0){e.st='rest';e.tm=.5;e.wait=rr(2.5,4)}}
 else if(e.tm<0)e.st='walk';
}

// ===== BOSSES: each picks from a list of moves; under half health they speed up =====
// a stream of rounds along one bearing. Cover stops it until the cover is gone
// a boss fires from its chest, not from its hips: the last round out is drawn from up there and comes down to where it really flies
function fromChest(e,a,r=10){const y=mix(headBox(e).y,e.y,.42);fromTip(S.shots[S.shots.length-1],e.x+cos(a)*r,y+sin(a)*r*.6);return y}
function stream(e,a,pw){shot(e.x+cos(a)*14,e.y+sin(a)*14,a+rr(-.03,.03),230,pw,1,{life:1.2,ghost:.04,b:.5,r:3});const y=fromChest(e,a,18);fx.muzzle(e.x+cos(a)*20,y+sin(a)*12,a);snd('chain')}
const bearing=(e,a)=>ray(e.x+cos(a)*14,e.y+sin(a)*14,a,260)?.d??260;
function ring(e,n,v,d,o=0){for(let k=0;k<n;k++){shot(e.x,e.y-2,k/n*PI*2+o,v,d,1,{life:2.4,ghost:.06,r:3});if(FOES[e.k].boss)fromChest(e,k/n*PI*2+o)}}
function adds(e,k,n){for(let i=0;i<n;i++){const a=i/n*6.28+random(),x=clamp(e.x+cos(a)*34,(AR.x+3)*T,(AR.x+AR.w-3)*T),y=clamp(e.y+sin(a)*34,(AR.y+3)*T,(AR.y+AR.h-3)*T);if(blocked(x,y,5))continue;const q=foe(k,x,y,e.lvl-1);q.st='walk';q.add=1;q.wait=1;S.E.push(q);fx.puff(x,y,4)}}
// a boss blow lands with its mark, so the swing-through starts there
const hitNow=e=>{e.sw=e.wu;e.sc=STROKE;e.fell=1};
function bossStep(e,dt,d,to,pw,p=S.p){
 const f=FOES[e.k],mad=e.hp<e.mx*.5,sp=mad?1.3:1;e.tm-=dt*(['rest','aim','rings','fan'].includes(e.st)?.78:1);e.beams=null;
 if(p.over)return;
 const glide=(x,y)=>{const x0=e.x,y0=e.y,b=move(e,x,y,f.r);e.wk+=hypot(e.x-x0,e.y-y0)*gaitRate(e);if(b){const m=at(...b);if(m!==HULL&&m!==GATE&&m!==CONC)hurtTile(...b,9)}return b},go=(a,v)=>glide(cos(a)*v*dt,sin(a)*v*dt); // the legs step with every pixel it moves, at the same rate as anyone's
 const rest=t=>{e.st='rest';e.tm=t/sp};
 const next=l=>{let m;do m=pick(l);while(m===e.last&&l.length>1);e.last=m;e.n=0;e.st=m;if(['rings','fan','slabs'].includes(m)){if(m==='slabs')windUp(e,.75/sp,to,m);e.chg=.75/sp;snd('servo')}};
 const crowded=()=>{if((e.sv=(e.sv||0)-dt)>0||d>30)return false;e.sv=3.2;windUp(e,.75/sp,to,'shove');mark(e.x+cos(to)*12,e.y+sin(to)*12,30,.75/sp,pw,{b:2,p:1});return true};
 if(e.chg>0){e.chg-=dt;e.dir=to;if(e.chg<CUE.lead&&!e.cc){e.cc=1;warn(e,e.st!=='slabs')}if(e.chg<=0)e.cc=0;return} // winding up a volley
 if(e.st==='shove'){if(e.tm<0)rest(1.1);return}
 if(mad&&!e.mad){e.mad=1;fx.ring(e.x,e.y,70,'#ff4d3a');fx.shake(8);fx.puff(e.x,e.y,20);snd('growl');toast(f.name+' goes berserk','boss')}
 if(mad&&random()<dt*14)fx.smoke(e.x+rr(-10,10),e.y-10);
 if(e.st==='intro'){if(e.tm<0)rest(.3);return}
 if(e.st==='daze')e.dzT=S.time;else e.flat=e.rp=0;if(e.st==='rest'&&e.hp<e.mx*(TORN[e.brk||0]??-1)&&S.time-(e.dzT??-99)>GRIP.gap){e.brk=(e.brk||0)+1;e.up=0;e.st='daze';e.tm=3;e.n=0;fx.blood(e.x,e.y,random()*6,50,24);fx.shake(7);snd('growl');{const s=ripPart(e);pullTip=toast(f.name+(s?` is torn open. Get in and pull its ${partName(e,s)} off`+btnTip('use').replace('  ',' '):' is torn open. Hit it while it is down'),'boss')}return}
 if(e.st==='daze'&&e.k!=='foreman'){if(e.tm<0)rest(.3);return}
 if(OWNSTEP[e.k]){if(!armless(e)||!maimStep(e,dt,d,to,pw,sp,mad,go,rest))OWNSTEP[e.k](e,{dt,d,to,pw,p,sp,mad,go,rest,next,crowded});return}
 if(FLESH[e.k]){chairStep(e,dt,d,to,pw,p,sp,mad,go,rest);return}
 if(armless(e)&&maimStep(e,dt,d,to,pw,sp,mad,go,rest))return;
 if(e.k==='foreman'){
  if(e.st==='rest'){e.dir=to;if(d>30)go(to,f.spd*sp);if(e.tm<0)next(['aim','aim','slam','slabs',S.E.length<9?'call':'slam'])}
  else if(e.st==='slam'){if(!e.n){if(d>38&&e.tm>-1.6){e.dir=to;go(to,f.spd*2.1*sp);return}e.n=1;windUp(e,.78/sp,to,'slam');e.sx=e.x+cos(to)*18;e.sy=e.y+sin(to)*18;mark(e.sx,e.sy,38,.78/sp,pw*1.1,{b:5,p:1})}else if(e.tm<0){if(mad&&e.n<3){e.n++;windUp(e,.6,to,'slam');mark(p.x,p.y,34,.6,pw,{b:5,p:1})}else rest(1.1)}}
  else if(e.st==='slabs'){if(e.n===0||e.tm<0){if(e.n++>=(mad?4:3)){rest(.9);return}hitNow(e);windUp(e,.5/sp,to,'slabs');for(let k=0;k<2;k++)mark(p.x+rr(-34,34)*k,p.y+rr(-34,34)*k,22,.85,pw*.8,{b:3,arc:1,sx:e.x,sy:e.y-30});e.thr=.3;snd('thump')}}
  else if(e.st==='call'){adds(e,'tick',4);snd('growl');rest(1.2)}
  else if(e.st==='aim'){if(!e.aimed){e.aimed=1;e.tm=.8/sp;snd('growl')}if(e.tm>.22)e.dir=to;if(e.tm<0){e.aimed=0;e.st='run';e.tm=1.3}}
  else if(e.st==='run'){const b=go(e.dir,215);if(random()<dt*30)fx.dust(e.x,e.y+8,1);if(d<21&&meet(p,pw*1.2,e)==='p')return;if(b){const m=at(...b);fx.shake(9);fx.stop(.08);fx.punch(.03);fx.kick(e.dir,7);fx.dust(e.x+cos(e.dir)*14,e.y+sin(e.dir)*14,14);snd('boom');snd('slam');if(m===CONC){circleTiles(e.x+cos(e.dir)*14,e.y+sin(e.dir)*14,15,9);hurtFoe(e,e.mx*.035,{env:1});e.st='daze';e.tm=2.1;return}if(m===HULL||m===GATE||m<0){if(mad&&++e.n<3){e.st='aim';e.tm=0}else rest(1);return}}if(e.tm<0)rest(.7)}
  else if(e.st==='daze'){if(e.tm<0)rest(.2)}
 }
 else if(e.k==='governor'){
  const c=mid(AR);e.dir=to;
  if(e.st==='rest'){const a=S.time*.5,x=c.x+cos(a)*52,y=c.y+sin(a*1.4)*34;glide((x-e.x)*dt*1.2,(y-e.y)*dt*1.2);if(crowded())return;if(e.tm<0)next(['rings','beams','rain',S.E.length<8?'call':'rings'])}
  else if(e.st==='rings'){if(e.n===0||e.tm<0){if(e.n++>=(mad?4:3)){rest(1.8);return}e.tm=.8/sp;e.hitT=.2;ring(e,mad?11:8,80,pw,e.n*.26);snd('rivet')}}
  else if(e.st==='rain'){if(e.n===0||e.tm<0){if(e.n++>=(mad?10:7)){rest(1);return}e.tm=.26;const q=e.n%2?0:40;mark(p.x+rr(-q,q),p.y+rr(-q,q),25,.9,pw*.9,{b:4,arc:1,sx:e.x,sy:e.y-12})}}
  else if(e.st==='call'){adds(e,'drone',mad?3:2);rest(1.4)}
  else if(e.st==='beams'){if(!e.n){e.n=1;e.tm=mad?6:5;e.ba=to+PI/3;e.bd=random()<.5?1:-1;snd('growl')}const on=e.tm<(mad?5:4),N=mad?4:3;if(on)e.ba+=e.bd*dt*(mad?.72:.6);e.beams=[];const go_=on&&(e.gt=(e.gt||0)-dt)<0;if(go_)e.gt=.12;for(let k=0;k<N;k++){const a=e.ba+k/N*PI*2;if(!on)e.beams.push([a,bearing(e,a)]);if(go_)stream(e,a,pw*.8)}if(e.tm<0)rest(1.8)}
 }
 else{ // deepwell
  if(e.st==='rest'){e.dir=to;if(d>40)go(to,f.spd*sp);if(crowded())return;if(e.tm<0)next(['dive','dive','fan','sweep','rain'])}
  else if(e.st==='dive'){const y=e.y+f.r;if(!e.n){e.n=mad?4:3;e.lock=e.far=0;e.tm=e.dt=DIVE.down/sp;snd('growl');snd('servo')}
   if(random()<dt*60)fx.bits(e.x+rr(-12,12),y+rr(-3,3),ZONES[S.zone].rock,2);if(random()<dt*26)fx.dust(e.x+rr(-12,12),y,2);
   if(e.tm<0){e.st='under';e.tm=(e.far?DIVE.short:DIVE.long)/sp;e.far=1;fx.crater(e.x,y-4,14);fx.dust(e.x,y,16);fx.shake(6);snd('boom')}}
  else if(e.st==='under'){
   if(e.tm>0&&!e.lock){const v=min(d,DIVE.spd*sp*dt);e.x+=cos(to)*v;e.y+=sin(to)*v;if((e.fd=(e.fd||0)+v)>11){e.fd=0;fx.crater(e.x,e.y+8,6);fx.dust(e.x,e.y+8,2)}if(random()<dt*34)fx.bits(e.x+rr(-10,10),e.y+6+rr(-4,4),ZONES[S.zone].rock,2)}
   else if(!e.lock){e.lock=1;e.x=clamp(e.x,(AR.x+3)*T,(AR.x+AR.w-3)*T);e.y=clamp(e.y,(AR.y+3)*T,(AR.y+AR.h-3)*T);e.tm=DIVE.aim/sp;mark(e.x,e.y,34,DIVE.aim/sp,pw*1.25,{b:9,p:1})}
   else if(e.tm<0){e.lock=0;e.dir=to;circleTiles(e.x,e.y,15,99);e.st='burst';e.tm=e.dt=DIVE.up/sp;e.hitT=.42;ring(e,--e.n>0?6:mad?12:8,e.n>0?75:80,pw*.75,random());fx.bits(e.x,e.y+8,ZONES[S.zone].rock,34);fx.dust(e.x,e.y+8,22);fx.shake(8);snd('smash')}}
  else if(e.st==='burst'){e.dir=to;if(e.tm<0){if(e.n>0){e.st='dive';e.tm=e.dt=DIVE.quick/sp;snd('servo')}else rest(DIVE.rest)}} // out in the open: hit it
  else if(e.st==='fan'){if(e.n===0||e.tm<0){if(e.n++>=(mad?5:3)){rest(1);return}e.tm=.5/sp;for(let k=-2;k<=2;k++){const a=to+k*.28+(e.n%2?.14:0);shot(e.x,e.y-2,a,105,pw*.95,1,{life:2.2,ghost:.06});fromChest(e,a)}e.hitT=.2;fx.kick(to+PI,2);snd('rivet')}}
  else if(e.st==='rain'){if(e.n===0||e.tm<0){if(e.n++>=(mad?9:6)){rest(1);return}e.tm=.3;mark(p.x+rr(-30,30),p.y+rr(-30,30),24,.85,pw*.9,{b:4,arc:1,sx:e.x,sy:e.y-12});if(mad&&e.n===3)adds(e,'kettle',2)}}
  else if(e.st==='sweep'){if(!e.n){e.n=1;e.tm=3.4;e.bd=random()<.5?1:-1;e.ba=to-e.bd*1.1;snd('growl')}const on=e.tm<2.6;if(on)e.ba+=e.bd*dt*.85*sp;e.beams=[];const go_=on&&(e.gt=(e.gt||0)-dt)<0;if(go_)e.gt=.095;for(const o of mad?[0,PI]:[0]){const a=e.ba+o;if(!on)e.beams.push([a,bearing(e,a)]);if(go_)stream(e,a,pw)}if(e.tm<0)rest(1.4)}
 }
}
