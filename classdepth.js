// ===== CLASS DEPTH: the other five classes brought up to the Conductor. Each gets a base attack with two ways (one of them can be pushed past full, at a cost,
// and breaks walls when it is), and four perks that change how you play, not just a number. Loaded after tendrils.js. See docs/CLASS_DEPTH.md =====
const CV={
 trig:{spin:1.6,fall:.6,rate:.6,hotEvery:6,hot:1.6,                      // Spray: seconds to spin up, to spin down, how much faster at full, every nth round at full is a hot one
  still:1.1,over:1.6,drain:18,dmg:1.2,odmg:.8,pc:3,rail:[200,120]},       // Marksman: seconds of standing to steady, how far past full, stamina a second past full, what it adds, rail length and how much further
 edge:{chain:.9,max:8,per:.04,wave:[260,.55],                             // Flow: seconds a chain holds, most links, damage each, the wave at full
  draw:1,over:1.6,dmg:1.5,odmg:.8,cut:[90,90]},                           // Iaido: seconds to draw, past full, what it adds, the cut's reach and how much further (draw and overdraw cost no stamina)
 heft:{demo:2,arc:1.2,                                                    // Wrecker
  take:.25,over:1.6,r:[40,40],dmg:1.2,odmg:.8},                           // Quake: share of your health in hits to fill it, past full, ring size, damage
 knife:{tags:3,t:8,per:.08,                                               // Needles
  still:1.4,over:1.6,drain:6,dmg:1.4,odmg:1,exec:.25},                     // Shadow: seconds unseen to fill, past full, energy a second, damage, finish what is left below this
 stride:{echo:.25,echoK:.45,                                              // Slipstream: the echo's delay and worth
  run:1.2,over:1.6,drain:14,dmg:1,odmg:.8}};                              // Ram: seconds of sprint to fill, past full, stamina a second, damage
Object.assign(SKILLS,{
 trig:{cls:'gunner',name:'Trigger Work',lvl:1,cost:0,cd:0,passive:1,text:r=>`How you work a gun. From rank 2 pick one of two ways, and swap any time: Spray, which spins up the longer you hold the trigger, or Marksman, which steadies while you stand still. ${pc_(1+.1*r)} weapon damage on the way's big shots`},
 edge:{cls:'blade',name:'Edgework',lvl:1,cost:0,cd:0,passive:1,text:r=>`How you work a blade. From rank 2 pick one of two ways, and swap any time: Flow, a chain of hits that grows, or Iaido, one drawn cut that lands like ten`},
 heft:{cls:'tank',name:'Heft',lvl:1,cost:0,cd:0,passive:1,text:r=>`How you carry the weight. From rank 2 pick one of two ways, and swap any time: Wrecker, swings that tear the room down, or Quake, the hits you take stored up for one blow into the floor`},
 knife:{cls:'ghost',name:'Knife Work',lvl:1,cost:0,cd:0,passive:1,text:r=>`How you work close. From rank 2 pick one of two ways, and swap any time: Needles, marks that add up, or Shadow, one hit out of nowhere that finishes them`},
 stride:{cls:'runner',name:'Stride',lvl:1,cost:0,cd:0,passive:1,text:r=>`How you use your speed. From rank 2 pick one of two ways, and swap any time: Slipstream, an echo of you that cuts again, or Ram, a sprint that turns you into a wrecking ball`}});
Object.assign(WAYS,{
 trig:{spray:{name:'Spray',line:'The longer you hold the trigger, the faster it runs.',text:r=>`Keep shooting and your guns spin up over ${CV.trig.spin} seconds to ${round(CV.trig.rate*(1+.1*r)*100)}% faster. At full, every ${CV.trig.hotEvery}th round is a hot one that hits ${pc_(CV.trig.hot)}.`},
  mark:{name:'Marksman',line:'Stand still to steady. Past full, the round tears through walls.',text:r=>`Stand still and your aim steadies over ${CV.trig.still} seconds: the next round hits ${pc_(1+CV.trig.dmg*(1+.1*r))} and goes through ${CV.trig.pc} more machines. Keep still past full and it overpressures, costing ${CV.trig.drain} stamina a second: up to ${pc_(1+CV.trig.dmg*(1+.1*r)+CV.trig.odmg)}, and the round goes through walls in a line.`}},
 edge:{flow:{name:'Flow',line:'Hit after hit, each one harder. At full your finishers throw a wave.',text:r=>`Every hit within ${CV.edge.chain} seconds of the last adds a link, up to ${CV.edge.max}: each one makes you hit ${round(CV.edge.per*(1+.1*r)*100)}% harder. With all of them, a finisher throws a wave of the edge that goes through everything in line.`},
  draw:{name:'Iaido',line:'Hold your blade back to draw. Past full, the cut goes through walls.',text:r=>`Don't swing for ${CV.edge.draw} second and the blade is drawn: the next swing lunges and hits ${pc_(1+CV.edge.dmg*(1+.1*r))}. Keep holding past full and it overdraws, at no cost: up to ${pc_(1+CV.edge.dmg*(1+.1*r)+CV.edge.odmg)}, and the cut runs on ahead through machines and walls.`}},
 heft:{wreck:{name:'Wrecker',line:'Swings tear twice the wall down and reach wider.',text:r=>`Every swing breaks blocks ${CV.heft.demo}x as hard and reaches ${round((CV.heft.arc-1)*100)}% wider round you. Blocks you break hit the machines behind them.`},
  quake:{name:'Quake',line:'Hits you take wind it up. Past full, the floor cracks open.',text:r=>`What hits you, blocked or not, winds you up. Full, the next heavy blow sends a ring through the floor: ${pc_(CV.heft.dmg*(1+.1*r))} to everything in ${CV.heft.r[0]} paces and a stun. Take more and it overwinds: up to ${CV.heft.r[0]+CV.heft.r[1]} paces, ${pc_(CV.heft.dmg*(1+.1*r)+CV.heft.odmg)}, and the walls round you crack.`}},
 knife:{tag:{name:'Needles',line:'Every hit leaves a mark. Three and a hit in the back opens them.',text:r=>`Every hit leaves a needle in it, up to ${CV.knife.tags}, for ${CV.knife.t} seconds. Each one makes it take ${round(CV.knife.per*(1+.1*r)*100)}% more from you. With all three, a blindside hit opens a wound that keeps running.`},
  still:{name:'Shadow',line:'Unseen, it builds. Out of nowhere, one hit finishes them.',text:r=>`While nothing sees you it builds over ${CV.knife.still} seconds: your next hit does ${pc_(1+CV.knife.dmg*(1+.1*r))}, and finishes any machine (not a boss) it leaves under ${round(CV.knife.exec*100)}%. Hold your breath past full, ${CV.knife.drain} energy a second: up to ${pc_(1+CV.knife.dmg*(1+.1*r)+CV.knife.odmg)}, and the body goes through the wall behind it.`}},
 stride:{slip:{name:'Slipstream',line:'In second gear and up, an echo of you cuts again.',text:r=>`In second gear and up, every swing leaves an echo of you that cuts the same place ${CV.stride.echo} seconds later for ${round(CV.stride.echoK*(1+.1*r)*100)}%.`},
  ram:{name:'Ram',line:'Sprint to build it. Past full, you go through walls.',text:r=>`Sprinting builds it over ${CV.stride.run} seconds: your next hit does ${pc_(1+CV.stride.dmg*(1+.1*r))} and throws them. Keep sprinting past full and you redline, ${CV.stride.drain} stamina a second: up to ${pc_(1+CV.stride.dmg*(1+.1*r)+CV.stride.odmg)}, and you smash through walls and anything you run into.`}}});
for(const[c,b]of[['gunner','trig'],['blade','edge'],['tank','heft'],['ghost','knife'],['runner','stride']])CLASSES[c].base=b;
// ---- four perks each ----
Object.assign(UPGRADES,{
 brass:{cls:'gunner',name:'Hot Brass',lvl:1,text:r=>`A Hot Reload throws the spent brass out burning: ${pc_(.5+.25*r)} to everything within ${36+4*r} paces`},
 hunker:{cls:'gunner',name:'Hunker Down',lvl:2,text:r=>`Stand still for half a second: you take ${8*r}% less and your rounds hit ${6*r}% harder until you move`},
 rollload:{cls:'gunner',name:'Roll Reload',lvl:3,text:r=>`A dodge puts ${['a third of','two thirds of','all of'][r-1]||'all of'} a magazine back in every gun`},
 final:{cls:'gunner',name:'Last Round',lvl:4,text:r=>`The last round in a magazine hits ${pc_(1.6+.3*r)} and knocks the machine off its feet`},
 measure:{cls:'blade',name:'Measure',lvl:1,text:r=>`Every parry gives you ${2*r} Fury`},
 footwork:{cls:'blade',name:'Footwork',lvl:2,text:r=>`Dodge past a machine and you cut it on the way for ${pc_(.6+.3*r)}`},
 chainkill:{cls:'blade',name:'Chain Kills',lvl:3,text:r=>`Every machine you scrap gives back ${10*r} stamina, and Fury holds ${r} second${r>1?'s':''} longer`},
 sore:{cls:'blade',name:'Sore Loser',lvl:4,text:r=>`Get hit and your next swing in the next 1.5 seconds hits ${pc_(1.3+.2*r)}`},
 spikes:{cls:'tank',name:'Spiked Plate',lvl:1,text:r=>`A machine that hits you up close takes ${20*r}% of it back`},
 stomp:{cls:'tank',name:'Heavy Feet',lvl:2,text:r=>`Sprint into a machine and you knock it aside for ${pc_(.4+.2*r)} and a stun`},
 breaker:{cls:'tank',name:'Wall Breaker',lvl:3,text:r=>`Every block your swings break gives ${4*r} energy and feeds your Payback`},
 laststand:{cls:'tank',name:'Last Stand',lvl:4,text:r=>`Below 30% health you take ${8*r}% less and Payback fills twice as fast`},
 vanish:{cls:'ghost',name:'Vanish',lvl:1,text:r=>`Scrap something with a blindside hit and every machine within ${60+20*r} paces loses you for ${(1+.5*r).toFixed(1)} seconds`},
 badblood:{cls:'ghost',name:'Bad Blood',lvl:2,text:r=>`Blindside hits poison them for ${round(24*r)}% of the hit over 3 seconds. Poisoned machines that die pass it on`},
 pickpocket:{cls:'ghost',name:'Pickpocket',lvl:3,text:r=>`Every blindside hit gives you ${3*r} energy and ${4*r} stamina`},
 marked:{cls:'ghost',name:'Marked for Death',lvl:4,text:r=>`A blindside hit marks it for 6 seconds: it takes ${10*r}% more from everything, yours or not`},
 sparkfeet:{cls:'runner',name:'Spark Feet',lvl:1,text:r=>`In third gear your feet throw sparks: ${pc_(.3+.15*r)} a second to anything you run past`},
 slide:{cls:'runner',name:'Slide Tackle',lvl:2,text:r=>`A dodge at a sprint takes machines off their feet: ${pc_(.8+.3*r)} and a stun`},
 nobrakes:{cls:'runner',name:'No Brakes',lvl:3,text:r=>`Getting hit takes ${25*r}% less of your momentum`},
 refuel:{cls:'runner',name:'Refuel',lvl:4,text:r=>`Every hit in third gear gives you ${r} energy and ${2*r} stamina`}});
CLASSES.gunner.perks.push('brass','hunker','rollload','final');CLASSES.blade.perks.push('measure','footwork','chainkill','sore');CLASSES.tank.perks.push('spikes','stomp','breaker','laststand');
CLASSES.ghost.perks.push('vanish','badblood','pickpocket','marked');CLASSES.runner.perks.push('sparkfeet','slide','nobrakes','refuel');
// the icons: ten by ten, lines and blocks, no loose dots
Object.assign(ICON,{
 trig:['..........','.########.','.########.','.##.......','.##.###...','.##.#.....','.##.......','.##.......','..........','..........'],
 edge:['........##','.......##.','......##..','.....##...','....##....','...##.....','..##......','.###......','.##.......','##........'],
 heft:['.########.','.########.','.########.','....##....','....##....','....##....','....##....','....##....','...####...','..........'],
 knife:['....##....','...####...','...####...','...####...','...####...','...####...','.########.','....##....','....##....','...####...'],
 stride:['...####...','..######..','..##..##..','......##..','.....##...','....##....','...######.','..##...##.','.##.....##','##.......#'],
 brass:['...##.....','..####....','..####....','..####..##','..####.###','..####.###','..####..##','..........','##########','##########'],
 hunker:['##########','##########','..........','...####...','..######..','..######..','..##..##..','..##..##..','.###..###.','..........'],
 rollload:['..######..','.##....##.','##......##','##..##..##','##..##..##','##......##','.##....##.','..####.##.','.......###','........##'],
 final:['....##....','...####...','...####...','...####...','...####...','...####...','...####...','..######..','..######..','..........'],
 measure:['##......##','.##....##.','..##..##..','...####...','....##....','...####...','..##..##..','.##....##.','##......##','..........'],
 footwork:['.....##...','....###...','...##.....','..##......','.##..##...','##..##....','...##.....','..##......','.##.......','##........'],
 chainkill:['.##...##..','#..#.#..#.','#..#.#..#.','.###..###.','...#.#....','...#.#....','.###..###.','#..#.#..#.','#..#.#..#.','.##...##..'],
 sore:['#........#','##......##','.##....##.','..######..','..#.##.#..','..######..','...#..#...','...####...','..........','..........'],
 spikes:['#...##...#','##.####.##','.########.','.########.','.########.','.########.','.########.','..######..','...####...','....##....'],
 stomp:['...####...','...####...','...####...','...####...','..######..','.########.','##########','#.#.#.#.#.','..........','##########'],
 breaker:['###.###.##','###.###.##','..........','##.###.###','##.###.###','..........','###....###','###....###','..........','##.##.####'],
 laststand:['....##....','...####...','..######..','.###..###.','.##....##.','.##....##.','.###..###.','..######..','...####...','....##....'],
 vanish:['##.##.##..','..........','.##.##.##.','..........','##.##.##..','..........','.##.##.##.','..........','##.##.##..','..........'],
 badblood:['....##....','...####...','..######..','..######..','.########.','.###.####.','.##.#####.','..######..','...####...','..........'],
 pickpocket:['..####....','.##..##...','.##..##...','..####....','.######...','.#####.###','.#####.#.#','.######.##','..####....','..........'],
 marked:['..######..','.##....##.','##..##..##','#..####..#','#..####..#','##..##..##','.##....##.','..######..','....##....','....##....'],
 sparkfeet:['.....##...','....##....','...####...','.....##...','....##....','..........','..######..','.########.','##########','..........'],
 slide:['..........','.....###..','.....###..','...####...','..##.###..','.##...##..','###....###','##########','..........','..........'],
 nobrakes:['##....##..','.##....##.','..##....##','...##....#','..##....##','.##....##.','##....##..','..........','##########','..........'],
 refuel:['...####...','..##..##..','.##....##.','.#..##..#.','.#.####.#.','.#..##..#.','.##....##.','..##..##..','...####...','..........']});
// ---- helpers ----
const cvStill=p=>p.mA==null&&!(p.dash>0)&&!(p.run>0)&&hypot(p.ux||0,p.uy||0)<10;
const cvSeen=p=>!p.camo&&S.E.some(e=>!e.dead&&e.st!=='idle'&&!(e.ally>0)&&!(e.lost_>0)&&gapTo(e,p)<200);
// a line from (x,y) at angle a, len long: breaks what blocks it (d a tile) and hurts every machine on it. Returns where it ended
function cvLine(x,y,a,len,d,tile,o={}){const c=cos(a),s=sin(a),p=S.p;for(let k=8;k<len;k+=6){const i=floor((x+c*k)/T),j=floor((y+s*k)/T);if(solid(i,j))hurtTile(i,j,tile,1)}
 for(const e of S.E){if(!mean(e))continue;const dx=e.x-x,dy=e.y-y,al=dx*c+dy*s;if(al>0&&al<len+8&&abs(dy*c-dx*s)<FOES[e.k].r+(o.w||7))hurtFoe(e,d,{from:p,heavy:1,kb:o.kb||160,stun:o.stun||.5,tear:.7})}
 // a streak of steel along the line, a heavier one in the middle, and sparks where it ends
 for(const q of[-2,0,2])fx.spike(x-s*q,y+c*q,a,len);fx.sparks(x+c*len,y+s*len-GUNZ,a+PI,6);fx.dust(x+c*len,y+s*len,4);return[x+c*len,y+s*len]}
const cvRank=k=>rk(k)||1;
// ---- the build-up some ways have: p.bu, 0 to past 1 ----
function cvBuild(dt,up,mx,drain,pay){const p=S.p;if(up===null)return; // held: a swing under way keeps what was built until it lands
 if(up){if((p.bu||0)<1)p.bu=min(1,(p.bu||0)+dt*up);else if(mx>1&&pay(drain*dt))p.bu=min(mx,p.bu+dt*up*.6)}else p.bu=max(0,(p.bu||0)-dt*2.5)}
const payFree=()=>true; // Iaido's draw and overdraw cost nothing
const paySta=n=>{const p=S.p;if((p.sta??D.sta)<n)return false;p.sta-=n;p.sr=PACE.sta.rest;return true},payPr=n=>{const p=S.p;if(p.pr<n)return false;p.pr-=n;return true};
// ---- every tick ----
{const cs=classStep;classStep=function(dt,m){cs.apply(this,arguments);const p=S.p,c=CLASSES[p.cls];if(!c||p.over||paused)return;
 if(c.base&&!(p.sk[c.base]>0))p.sk[c.base]=1; // a rig from before this has it too
 const W_=c.base?wayOf(c.base):'';
 // Gunner
 if(p.cls==='gunner'){const firing=S.time-(p.cvShot??-9)<.4;
  if(W_==='spray'){p.spin=clamp((p.spin||0)+dt*(firing?1/CV.trig.spin:-1/CV.trig.fall),0,1);for(const A of D.arms)if(A.w.kind==='gun'){if(A.r0==null)A.r0=A.rate;A.rate=A.r0*(1+CV.trig.rate*(1+.1*cvRank('trig'))*p.spin)}}
  else{p.spin=0;for(const A of D.arms)if(A.r0!=null){A.rate=A.r0;A.r0=null}}
  if(W_==='mark')cvBuild(dt,cvStill(p)?1/CV.trig.still:0,CV.trig.over,CV.trig.drain,paySta);else if(W_!=='spray')p.bu=0;
  p.hk=cvStill(p)?(p.hk||0)+dt:0}
 // Duelist
 if(p.cls==='blade'){if(p.flT>0&&(p.flT-=dt)<=0)p.fl=0;const swing=p.sw>=0||D.arms.some(A=>armState(A.i).sw>=0);
  if(W_==='draw')cvBuild(dt,swing?null:p.dash>0?0:1/CV.edge.draw,CV.edge.over,0,payFree);else p.bu=0;if(p.soreT>0)p.soreT-=dt;
  if(rank('footwork')&&p.dash>0)for(const e of S.E)if(mean(e)&&!(e.fwN===p.dashN)&&gapTo(e,p)<14){e.fwN=p.dashN;hurtFoe(e,D.dmg*(p.pow||1)*(.6+.3*rank('footwork')),{from:p,kb:40,tear:.4});fx.sparks(e.x,e.y-10,p.da,4);snd('hit')}}
 // Juggernaut
 if(p.cls==='tank'){if(W_!=='quake')p.bu=0;
  if(rank('stomp')&&p.run>0)for(const e of S.E)if(mean(e)&&!FOES[e.k].boss&&gapTo(e,p)<10&&(e.stT||0)<S.time){e.stT=S.time+.6;const a=atan2(e.y-p.y,e.x-p.x);hurtFoe(e,D.dmg*(p.pow||1)*(.4+.2*rank('stomp')),{from:p,kb:220,stun:.6,heavy:1});fx.dust(e.x,e.y,6);fx.shake(3);snd('slam')}}
 // Ghost
 if(p.cls==='ghost'){if(W_==='still')cvBuild(dt,cvSeen(p)?0:1/CV.knife.still,CV.knife.over,CV.knife.drain,payPr);else p.bu=0}
 // Runner
 if(p.cls==='runner'){if(W_==='ram'){cvBuild(dt,p.run>0?1/CV.stride.run:0,CV.stride.over,CV.stride.drain,paySta);
   if(p.bu>1&&p.run>0){const a=p.mA??p.face,x=p.x+cos(a)*12,y=p.y+sin(a)*10;circleTiles(x,y,10,6+8*(p.bu-1),1);for(const e of S.E)if(mean(e)&&gapTo(e,p)<12&&(e.rmT||0)<S.time){e.rmT=S.time+.5;hurtFoe(e,D.dmg*(p.pow||1)*(.6+.6*(p.bu-1)),{from:p,kb:260,stun:.5,heavy:1});fx.shake(4);snd('slam')}if(random()<dt*20)fx.dust(p.x,p.y+4,2)}}
  else p.bu=0;
  cvEchoes=cvEchoes.filter(o=>{o.t-=dt;if(o.t>0)return true;for(const e of S.E)if(mean(e)&&hypot(e.x-o.x,e.y-o.y)<26+FOES[e.k].r)hurtFoe(e,o.d,{from:p,echo:1,kb:40,tear:.3});fx.ghost({...p,x:o.x,y:o.y});snd('swing');return false});
  if(rank('sparkfeet')&&momGear()>2){p.skT=(p.skT||0)-dt;if(p.skT<=0){p.skT=.15;for(const e of S.E)if(mean(e)&&gapTo(e,p)<18)hurtFoe(e,D.dmg*(p.pow||1)*(.3+.15*rank('sparkfeet'))*.15,{from:p,sk:1,quiet:0,kb:0});fx.sparks(p.x,p.y+3,p.face+PI,2)}}}
 for(const e of S.E){if(e.tgT>0&&(e.tgT-=dt)<=0)e.tg=0;if(e.mkT>0)e.mkT-=dt}}}
let cvEchoes=[];
// ---- before a hit lands: how much more ----
{const ef=edgeFor;edgeFor=function(e,o){const r=ef.apply(this,arguments),p=S.p;if(!(o.me||o.from===p)||o.env||o.quiet)return r;let k=r[0];
 if(isA('blade')&&went('edge','flow')&&p.fl>0)k*=1+CV.edge.per*(1+.1*cvRank('edge'))*p.fl;
 if(isA('ghost')&&e.tg>0)k*=1+CV.knife.per*(1+.1*cvRank('knife'))*e.tg;
 if(isA('gunner')&&rank('hunker')&&p.hk>.5)k*=1+.06*rank('hunker');
 return[k,r[1]]}}
// marked machines take more from anything
{const hf=hurtFoe;hurtFoe=function(e,d,o={}){if(e&&e.mkT>0&&d>0)d*=1+.1*(e.mkR||1);return hf.call(this,e,d,o)}}
// ---- the strike itself: what a way does to it ----
{const sk=strike;strike=function(A,st){const p=S.p,w0=A.w,d0=A.dmg,gun=w0.kind==='gun',c=CLASSES[p.cls],W_=c?.base?wayOf(c.base):'',main=A.i===0||A===D.lead,a=st.face;let after=null,k=1;
 try{
  if(gun)p.cvShot=S.time;
  if(p.cls==='gunner'&&gun){
   if(W_==='spray'&&p.spin>=1){p.spN=(p.spN||0)+1;if(p.spN%CV.trig.hotEvery===0){k*=CV.trig.hot;fx.sparks(p.x+cos(a)*10,p.y-GUNZ+sin(a)*8,a,4)}}
   if(W_==='mark'&&p.bu>.15){const q=min(1,p.bu),o=max(0,p.bu-1)/(CV.trig.over-1);k*=1+CV.trig.dmg*(1+.1*cvRank('trig'))*q+CV.trig.odmg*o;A.w={...w0,pc:(w0.pc||0)+CV.trig.pc,v:w0.v*1.3};
    if(o>0){const n=powNow(p)*w0.dmg*(1+o);after=()=>{cvLine(p.x,p.y,a,CV.trig.rail[0]+CV.trig.rail[1]*o,n,6+o*20,{w:6,bw:1+o*1.5});fx.shake(3+5*o);snd('rail');fx.kick(a+PI,4+4*o)}}
    fx.num(p.x,p.y-46,o>0?'Overpressure':'Steady','#ffd98a');p.bu=0}
   if(rank('final')&&w0.mag&&st.am===0&&!(p.dump>0)){k*=1.6+.3*rank('final');after=(f=>()=>{f?.();const t=inLine(160).e;if(t&&!FOES[t.k].boss){t.stun=max(t.stun||0,.8);t.vx+=cos(a)*120;t.vy+=sin(a)*120}fx.num(p.x,p.y-52,'Last round','#ffb35c')})(after)}}
  if(p.cls==='blade'&&!gun&&main){
   if(W_==='draw'&&p.bu>.15){const q=min(1,p.bu),o=max(0,p.bu-1)/(CV.edge.over-1);k*=1+CV.edge.dmg*(1+.1*cvRank('edge'))*q+CV.edge.odmg*o;p.vx+=cos(a)*(120+120*q);p.vy+=sin(a)*(120+120*q);fx.ghost(p);snd('swing');
    if(o>0){const n=powNow(p)*w0.dmg*(1+o)*.9;after=()=>{cvLine(p.x,p.y,a,CV.edge.cut[0]+CV.edge.cut[1]*o,n,5+o*16,{w:8,bw:.9+o});fx.stop(.06);fx.shake(4+4*o)}}
    fx.num(p.x,p.y-46,o>0?'Overdraw':'Drawn','#ffd98a');p.bu=0}
   if(W_==='flow'&&p.fl>=CV.edge.max&&(moveNow(p)?.fin||moveNow(p)?.name)){const n=powNow(p)*w0.dmg;after=()=>{shot(p.x+cos(a)*10,p.y+sin(a)*10,a,CV.edge.wave[0],n*1.2,0,{life:CV.edge.wave[1],r:7,pc:8,b:1.2,kb:90,tear:.6,ty:'wave'});fx.sparks(p.x+cos(a)*12,p.y-GUNZ,a,6);snd('swing')}}
   if(p.soreT>0&&rank('sore')){k*=1.3+.2*rank('sore');p.soreT=0}}
  if(p.cls==='tank'&&!gun&&W_==='wreck')A.w={...w0,demo:w0.demo*CV.heft.demo,arc:w0.arc*CV.heft.arc};
  if(p.cls==='tank'&&!gun&&main&&W_==='quake'&&p.bu>=1){const o=max(0,p.bu-1)/(CV.heft.over-1),R=CV.heft.r[0]+CV.heft.r[1]*o,n=powNow(p)*(CV.heft.dmg*(1+.1*cvRank('heft'))+CV.heft.odmg*o)*w0.dmg;p.bu=0;
   after=()=>{for(const e of S.E)if(mean(e)&&gapTo(e,p)<R)hurtFoe(e,n,{from:p,sk:1,heavy:1,stun:.8+.4*o,kb:120+120*o,tear:.6});fx.ring(p.x,p.y,R,'#ffb35c');fx.crater(p.x,p.y+3,round(10+8*o));fx.dust(p.x,p.y,14);fx.shake(7+5*o);fx.stop(.08);snd('slam');snd('boom');if(o>0)circleTiles(p.x,p.y,R*.8,6+o*20,1);fx.num(p.x,p.y-46,o>0?'Overwound':'Quake','#ffb35c')}}
  if(p.cls==='ghost'&&W_==='still'&&p.bu>.15){const q=min(1,p.bu),o=max(0,p.bu-1)/(CV.knife.over-1);k*=1+CV.knife.dmg*(1+.1*cvRank('knife'))*q+CV.knife.odmg*o;p.cvX={q,o,a};p.bu=0;fx.num(p.x,p.y-46,o>0?'Held breath':'Out of nowhere','#cfe6e4')}
  if(p.cls==='runner'&&!gun&&main){if(W_==='slip'&&momGear()>=2){const n=powNow(p)*w0.dmg*CV.stride.echoK*(1+.1*cvRank('stride'));cvEchoes.push({x:p.x+cos(a)*16,y:p.y+sin(a)*12,t:CV.stride.echo,d:n})}
   if(W_==='ram'&&p.bu>.15){const q=min(1,p.bu),o=max(0,p.bu-1)/(CV.stride.over-1);k*=1+CV.stride.dmg*(1+.1*cvRank('stride'))*q+CV.stride.odmg*o;A.w={...A.w,kb:(w0.kb||40)*(2+2*q)};fx.num(p.x,p.y-46,o>0?'Redline':'Ram','#ffb35c');fx.shake(3+4*q);p.bu=0}}
  if(k!==1)A.dmg=d0*k;return sk.apply(this,arguments)}
 finally{A.w=w0;A.dmg=d0;p.cvX=null;try{after?.()}catch(x){}}}}
// ---- after a hit: what comes of it ----
{const ld=landed;landed=function(e,d,o){const r=ld.apply(this,arguments),p=S.p,own=o.me||o.from===p;if(!own||o.env||o.quiet||o.echo)return r;const melee=!o.sk&&o.from===p;
 if(isA('blade')&&melee&&went('edge','flow')){p.fl=min(CV.edge.max,(p.fl||0)+1);p.flT=CV.edge.chain}
 if(isA('ghost')&&!o.sk){if(went('knife','tag')){if(o.un&&e.tg>=CV.knife.tags&&!e.dead){e.wd=3;e.wdD=max(e.wdD||0,d*.25);e.tg=0;fx.blood(e.x,e.y-10,random()*6,12,4);fx.num(e.x,e.y-30,'Opened','#e05a4a')}else{e.tg=min(CV.knife.tags,(e.tg||0)+1);e.tgT=CV.knife.t}}
  const X=p.cvX;if(X&&!e.dead&&!FOES[e.k].boss&&e.hp<e.mx*CV.knife.exec){e.hp=0;kill(e,{from:p,sliced:1});fx.num(e.x,e.y-34,'Finished','#cfe6e4')}
  if(X&&X.o>0){e.vx=(e.vx||0)+cos(X.a)*420;e.vy=(e.vy||0)+sin(X.a)*420;circleTiles(e.x+cos(X.a)*20,e.y+sin(X.a)*20,14,10+20*X.o,1);fx.shake(5)}
  if(o.un){if(rank('badblood')&&!e.dead){e.wd=3;e.wdD=max(e.wdD||0,d*.24*rank('badblood')/3);e.pz=1}if(rank('pickpocket')){p.pr=min(D.pr,p.pr+3*rank('pickpocket'));p.sta=min(D.sta,(p.sta??D.sta)+4*rank('pickpocket'))}if(rank('marked')){e.mkT=6;e.mkR=rank('marked')}}}
 if(isA('runner')&&rank('refuel')&&momGear()>2){p.pr=min(D.pr,p.pr+rank('refuel'));p.sta=min(D.sta,(p.sta??D.sta)+2*rank('refuel'))}
 return r}}
// ---- what comes in ----
{const hh=hurtHero;hurtHero=function(d,fx_,fy,soft,by,blast){const p=S.p,mom=p.mom||0,hp0=p.hp;
 if(isA('gunner')&&rank('hunker')&&p.hk>.5)d*=1-.08*rank('hunker');
 if(isA('tank')&&rank('laststand')&&p.hp<D.hp*.3)d*=1-.08*rank('laststand');
 const r=hh.call(this,d,fx_,fy,soft,by,blast),lost_=max(0,hp0-p.hp);
 if(isA('runner')&&rank('nobrakes')&&p.mom<mom)p.mom=mom-(mom-p.mom)*(1-.25*rank('nobrakes'));
 if(isA('blade')&&rank('sore')&&lost_>0)p.soreT=1.5;
 if(isA('tank')){if(went('heft','quake')&&!soft)p.bu=min(CV.heft.over,(p.bu||0)+d/(D.hp*CV.heft.take));
  if(rank('spikes')&&by&&by.k&&!by.dead&&!FOES[by.k]?.giant&&hypot(by.x-p.x,by.y-p.y)<60&&!blast)hurtFoe(by,d*.2*rank('spikes'),{from:p,sk:1,kb:30});
  if(rank('laststand')&&p.hp<D.hp*.3&&lost_>0)p.pay=min(D.hp*RULES.pay.cap,(p.pay||0)+lost_*RULES.pay.take)}
 return r}}
// ---- parries, dodges, reloads, kills, broken blocks ----
{const cg=caught;caught=function(x,y,e,kind){const r=cg.apply(this,arguments),p=S.p;if(isA('blade')&&rank('measure')){p.fury=min(RULES.fury.max,(p.fury||0)+2*rank('measure'));p.fuT=RULES.fury.hold}return r}}
{const hr=hotReload;hotReload=function(st,A){const was=st.hot,r=hr.apply(this,arguments),p=S.p;if(rank('brass')&&st.hot>0&&!(was>0)){const R=36+4*rank('brass'),n=powNow(p)*(.5+.25*rank('brass'));for(const e of S.E)if(mean(e)&&gapTo(e,p)<R)hurtFoe(e,n,{from:p,sk:1,steam:1,kb:60});fx.ring(p.x,p.y,R,'#ffb35c');fx.sparks(p.x,p.y,-PI/2,10);snd('zap')}return r}}
{const ks=kill;kill=function(e,o){const p=S.p,pz=e.pz;const r=ks.apply(this,arguments);if(!o||o.from!==p&&!o.me)return r;
 if(isA('blade')&&rank('chainkill')){p.sta=min(D.sta,(p.sta??D.sta)+10*rank('chainkill'));p.fuT=(p.fuT||0)+rank('chainkill')}
 if(isA('ghost')){if(rank('vanish')&&(o.un||p.cvX)){const R=60+20*rank('vanish');for(const q of S.E)if(!q.dead&&gapTo(q,e)<R)q.lost_=max(q.lost_||0,1+.5*rank('vanish'));fx.puff(p.x,p.y-10,8)}
  if(pz&&rank('badblood'))for(const q of S.E)if(!q.dead&&q!==e&&gapTo(q,e)<50){q.wd=3;q.wdD=max(q.wdD||0,e.mx*.04);q.pz=1}}
 return r}}
{const ht=hurtTile;hurtTile=function(x,y,d,mine){const was=solid(x,y),r=ht.apply(this,arguments);if(was&&!solid(x,y)&&S.p&&isA('tank')&&S.p.sw>=0){const p=S.p;if(rank('breaker')){p.pr=min(D.pr,p.pr+4*rank('breaker'));p.pay=min(D.hp*RULES.pay.cap,(p.pay||0)+D.hp*.01*rank('breaker'));p.paT=6}
 if(went('heft','wreck')){const cx=x*T+8,cy=y*T+8;for(const e of S.E)if(mean(e)&&hypot(e.x-cx,e.y-cy)<24)hurtFoe(e,powNow(p)*.4,{from:p,sk:1,kb:90,stun:.2});fx.dust(cx,cy,4)}}return r}}
// dodges: Roll Reload, Slide Tackle
{let cvDash=0;const cs=classStep;classStep=function(dt,m){cs.apply(this,arguments);const p=S.p;const on=p.dash>0;if(on&&!cvDash){
  if(isA('gunner')&&rank('rollload'))for(const A of D.arms)if(A.w.mag){const st=armState(A.i);st.am=min(A.w.mag,(st.am||0)+ceil(A.w.mag*rank('rollload')/3));if(st.am>=A.w.mag)st.rl=0}
  if(isA('runner')&&rank('slide')&&p.run>0)p.slT=PACE.roll.t+.05}
 if(p.slT>0){p.slT-=dt;for(const e of S.E)if(mean(e)&&!FOES[e.k].boss&&gapTo(e,p)<14&&e.slN!==p.dashN){e.slN=p.dashN;hurtFoe(e,D.dmg*(p.pow||1)*(.8+.3*rank('slide')),{from:p,kb:120,stun:.6,heavy:1});fx.dust(e.x,e.y,6);snd('slam')}}
 cvDash=on}}
// ---- the class meter shows the build-up while it is going ----
{const cm=classMeter;classMeter=function(){const p=S.p,c=CLASSES[p.cls],W_=c?.base?wayOf(c.base):'',b=p.bu||0;
 const say={mark:['Steady','Overpressure'],draw:['Drawn','Overdraw'],quake:['Winding up','Overwound'],still:['Unseen','Held breath'],ram:['Ram','Redline']}[W_];
 if(say&&b>.05)return b>1?[say[1],(b-1)/(({mark:CV.trig,draw:CV.edge,quake:CV.heft,still:CV.knife,ram:CV.stride})[W_].over-1),1]:[say[0],b,b>=1];
 if(W_==='spray'&&p.spin>.05)return['Spinning up',p.spin,p.spin>=1];
 if(W_==='flow'&&p.fl>0)return['Flow '+p.fl,p.fl/CV.edge.max,p.fl>=CV.edge.max];
 return cm.apply(this,arguments)}}
// ---- needles and marks drawn over the machine: short lines, not dots ----
{const df=drawFoe;drawFoe=function(e){const r=df.apply(this,arguments);if(e.dead||!S.p)return r;try{const b=bodyBox(e),x=round(e.x),y=round(e.y+b[1]-6);
 if(e.tg>0)for(let i=0;i<e.tg;i++){const xx=x-4+i*4;box(LINE,xx-1,y-5,3,6);box('#cfe6e4',xx,y-4,1,4)}
 if(e.mkT>0){box(LINE,x-4,y-11,9,3);box('#e05a4a',x-3,y-10,7,1)}}catch(x){}return r}}
