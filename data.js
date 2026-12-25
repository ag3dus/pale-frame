// ===== DATA: every number, name and table you would want to tune =====
const {min,max,abs,floor,round,ceil,sin,cos,atan2,hypot,sqrt,PI,random}=Math;
const clamp=(v,a,b)=>max(a,min(b,v)),pick=a=>a[floor(random()*a.length)],rr=(a,b)=>a+random()*(b-a),ri=(a,b)=>floor(rr(a,b+1));
const angDiff=(a,b)=>((a-b+PI*3)%(PI*2)+PI*2)%(PI*2)-PI;
const T=16;                       // tile size in pixels
const pow=l=>1.15**(l-1);         // how hard everything scales per level

// Blocks. hp = hits from a basic weapon. Infinity = outer hull, never breaks.
const ROCK=1,PANEL=2,CONC=3,CRATE=4,TANK=5,VEIN=6,PIPE=7,HULL=8,GATE=9,MACH=10,STEEL=11,FENCE=12,GLASS=13,MEAT=14,FUEL=15,COIL=16,STUFF=17;
const MAT={[ROCK]:{hp:1.5},[PANEL]:{hp:2},[CONC]:{hp:6},[CRATE]:{hp:1},[TANK]:{hp:1},[VEIN]:{hp:2},[PIPE]:{hp:1},[HULL]:{hp:Infinity},[GATE]:{hp:Infinity},[MACH]:{hp:3},[STEEL]:{hp:3.5},[FENCE]:{hp:.7},[GLASS]:{hp:.4},[MEAT]:{hp:1.2},[FUEL]:{hp:1.4},[COIL]:{hp:2.4},[STUFF]:{hp:.6}};

const ZONES=[
 {name:'Relay Yards',job:'The quiet end of the line. Nobody has swept the ash out in years.',amb:'#10151a',dark:.52,
  floor:['#4f5049','#53544c','#4a4b45'],joint:'#37382f',hi:'#5f6057',ground:['#45443b','#4c4a40','#3c3b33'],
  rock:['#6a675a','#817d6d','#434137'],panel:['#8f8d80','#a8a595','#55544a','#77756a'],accent:'#8f6d33',
  foes:{tick:4,welder:4,riveter:3,kettle:1,breacher:1,longblade:2,hare:2,hound:2},boss:'foreman'},
 {name:'Generator Halls',job:'Where the power is made. Half the roof is down and it is still spinning.',amb:'#0f0b09',dark:.68,
  floor:['#50473d','#554b40','#4a4239'],joint:'#352e26',hi:'#61574a',ground:['#463c32','#4e4338','#3b332a'],
  rock:['#6e5c4a','#85705a','#42372c'],panel:['#87796a','#a0917f','#4d443a','#6f6457'],accent:'#96622f',
  foes:{tick:3,welder:3,riveter:2,kettle:2,breacher:2,bulwark:3,drone:3,longblade:2,twinblade:3,hare:2,whitehare:2,hound:2,mule:2},boss:'governor'},
 {name:'The Shaft',job:'Nine kilometres down, where the rock itself glows.',amb:'#080706',dark:.76,
  floor:['#3f3f3c','#444440','#3a3a37'],joint:'#292925',hi:'#50504b',ground:['#33322f','#3a3935','#2b2a27'],
  rock:['#4e4c47','#66635c','#2e2c29'],panel:['#6d6b63','#84817a','#3d3c37','#595750'],accent:'#8a4a28',lava:1,
  foes:{tick:3,welder:2,riveter:2,kettle:3,breacher:2,bulwark:3,drone:3,longblade:3,twinblade:4,hare:3,whitehare:3,hound:3,mule:3},boss:'deepwell'}];

// r = body radius in px (under 8 fits a one-tile gap). mass resists knockback.
const FOES={
 tick:{name:'Tick',hp:13,dmg:6,spd:74,r:4,mass:.6,xp:5,sight:130},
 welder:{name:'Welder',hp:32,dmg:11,spd:46,r:5,mass:1,xp:10,sight:130},
 riveter:{name:'Riveter',hp:24,dmg:8,spd:38,r:5,mass:1,xp:12,sight:160},
 breacher:{name:'Breacher',hp:85,dmg:19,spd:33,r:7,mass:3,xp:26,sight:170},
 kettle:{name:'Burster',hp:18,dmg:21,spd:62,r:5,mass:.8,xp:11,sight:150},
 bulwark:{name:'Bulwark',hp:58,dmg:14,spd:31,r:6,mass:2.4,xp:20,sight:130},
 drone:{name:'Lineman',hp:19,dmg:7,spd:56,r:5,mass:.7,xp:12,sight:170,fly:1},
 longblade:{name:'Longblade',hp:38,dmg:14,spd:44,r:5,mass:1.1,xp:16,sight:150},
 twinblade:{name:'Twinblade',hp:36,dmg:8,spd:60,r:5,mass:.9,xp:17,sight:140},
 hare:{name:'Hare',hp:26,dmg:11,spd:66,r:5,mass:.8,xp:15,sight:150},
 whitehare:{name:'White Hare',hp:24,dmg:17,spd:40,r:5,mass:.8,xp:17,sight:185},
 headsman:{name:'Headsman',hp:44,dmg:16,spd:42,r:5,mass:1.3,xp:19,sight:145},
 mower:{name:'Mower',hp:40,dmg:15,spd:46,r:5,mass:1,xp:20,sight:155},
 bastion:{name:'Bastion',hp:70,dmg:12,spd:30,r:6,mass:2.6,xp:24,sight:140},
 conductor:{name:'Conductor',hp:30,dmg:10,spd:34,r:5,mass:1,xp:22,sight:175},
 shade:{name:'Shade',hp:26,dmg:15,spd:58,r:5,mass:.7,xp:21,sight:150},
 hound:{name:'Hound',hp:22,dmg:11,spd:74,r:5,mass:.7,xp:13,sight:175},
 mule:{name:'Mule',hp:64,dmg:17,spd:25,r:8,mass:3.2,xp:24,sight:190},
 foreman:{name:'Foreman 09',hp:620,dmg:19,spd:42,r:12,mass:30,xp:170,boss:1,line:'It was built to clear old walls. Nobody told it which ones were old.'},
 governor:{name:'The Governor',hp:760,dmg:11,spd:26,r:13,mass:30,xp:240,boss:1,fly:1,line:'It keeps the generators in step. You are a load it did not schedule.'},
 deepwell:{name:'Deepwell',hp:1080,dmg:11,spd:36,r:13,mass:40,xp:340,boss:1,line:'The drill that dug this place. It never got the order to stop.'}};
const POUNCE={v:300,t:.34}; // how fast a Hound comes at you, and for how long
const ELITE={fast:{name:'Overclocked',col:'#c97a35'},plated:{name:'Plated',col:'#8fa9ad'},volatile:{name:'Volatile',col:'#b5432f'}};

// swing = seconds per hit, dmg = damage multiplier, demo = damage to blocks
// hit = how far into the swing the blow lands. slow = move speed while swinging. step = lunge. stop = freeze on impact.
// Every third swing in a row is a finisher: fin = its damage multiplier. tear = how well it takes limbs off (under .8 it ruins them).
// Guns: mag = rounds, rl = reload seconds, v = speed, life = flight seconds, n = pellets, sp = spread, pc = bodies it passes through, he = blast radius, rec = recoil.
const WEAPONS={
 hammer:{name:'Ram Hammer',swing:1.0,dmg:3.0,demo:2,reach:27,arc:.6,kb:170,kind:'arc',hit:0.5,slow:0.22,step:120,stop:0.1,shake:4,fin:1.75,tear:.6,sta:18},
 cutter:{name:'Chain Cutter',swing:0.58,dmg:1.65,demo:1,reach:25,arc:.75,kb:55,kind:'arc',hit:0.44,slow:0.35,step:75,stop:0.05,shake:1.6,fin:1.35,tear:1.7,sta:10},
 spear:{name:'Ram Spear',swing:0.74,dmg:2.1,demo:1.5,reach:39,arc:.12,kb:110,kind:'thrust',hit:0.44,slow:0.25,step:130,stop:0.065,shake:2.4,fin:1.6,tear:1,sta:13},
 blade:{name:'Long Sword',swing:0.7,dmg:1.95,demo:1,reach:32,arc:.7,kb:50,kind:'arc',hit:0.45,slow:0.32,step:105,stop:0.055,shake:1.8,fin:1.5,tear:1.5,sta:12},
 scythe:{name:'War Scythe',swing:0.86,dmg:2.3,demo:1,reach:37,arc:.85,kb:45,kind:'arc',hit:0.48,slow:0.27,step:90,stop:0.065,shake:2.4,fin:1.6,tear:1.9,sta:14,scy:1},
 // scy = a scythe: how it is built is SCY in view.js. ticks = it bites again on the way through
 twinscythe:{name:'Twin Scythe',swing:.98,dmg:1.95,demo:1.2,reach:37,arc:.85,kb:45,kind:'arc',hit:.5,slow:.24,step:85,stop:.07,shake:2.8,fin:1.6,tear:2.3,sta:17,scy:1,ticks:1},
 longscythe:{name:'Reaper',swing:1.08,dmg:2.75,demo:1,reach:43,arc:.8,kb:55,kind:'arc',hit:.5,slow:.22,step:95,stop:.075,shake:3,fin:1.75,tear:2,sta:18,scy:1},
 rivet:{name:'Rivet Gun',swing:0.62,dmg:1.75,demo:.5,kb:40,kind:'gun',hit:.06,slow:0.5,step:0,stop:0,shake:2,fin:1,tear:.7,mag:6,rl:1.7,v:340,life:.6,sp:.04,rec:60,sta:10},
 chain:{name:'Chain Gun',swing:0.19,dmg:0.56,demo:.22,kb:14,kind:'gun',hit:.06,slow:0.35,step:0,stop:0,shake:1.1,fin:1,tear:.7,mag:24,rl:2.6,v:380,life:.5,sp:.12,rec:9,sta:3.5},
 scatter:{name:'Breach Shotgun',swing:1.15,dmg:0.62,demo:.45,kb:55,kind:'gun',hit:.05,slow:0.4,step:0,stop:0,shake:4.5,fin:1,tear:1.4,mag:3,rl:2.3,v:380,life:.25,n:7,sp:.24,rec:120,sta:22},
 rifle:{name:'Long Rifle',swing:1.5,dmg:4.4,demo:3,kb:150,kind:'gun',hit:.05,slow:0.3,step:0,stop:0,shake:4,fin:1,tear:1.5,mag:3,rl:2.4,v:680,life:.48,pc:3,sp:.008,rec:130,sta:24},
 shell:{name:'Shell Gun',swing:1.7,dmg:4.1,demo:2,kb:120,kind:'gun',hit:.05,slow:0.3,step:0,stop:0,shake:4.5,fin:1,tear:.5,mag:2,rl:2.8,v:240,life:.8,he:27,sp:.02,rec:140,sta:26},
 smg:{name:'Burst Carbine',swing:.95,dmg:.95,demo:.3,kb:22,kind:'gun',hit:.06,slow:.5,step:0,stop:0,shake:1.4,fin:1,tear:.7,mag:18,rl:1.9,v:430,life:.5,sp:.03,rec:26,sta:9,burst:3,gap:.07},
 cannon:{name:'Hand Cannon',swing:.95,dmg:3.1,demo:1.4,kb:150,kind:'gun',hit:.05,slow:.45,step:0,stop:0,shake:4,fin:1,tear:1.2,mag:5,rl:2.1,v:460,life:.5,pc:2,sp:.012,rec:140,sta:16,stun:.25},
 needle:{name:'Needle Gun',swing:.36,dmg:.95,demo:.2,kb:10,kind:'gun',hit:.06,slow:.6,step:0,stop:0,shake:.6,fin:1,tear:.5,mag:12,rl:1.5,v:560,life:.5,sp:.012,rec:12,sta:5,quiet:1,back:1.8},
 harpoon:{name:'Harpoon Gun',swing:1.2,dmg:2.3,demo:.6,kb:0,kind:'gun',hit:.05,slow:.4,step:0,stop:0,shake:3,fin:1,tear:1.2,mag:1,rl:1.6,v:430,life:.42,sp:.004,rec:70,sta:16,hook:1},
 rail:{name:'Railgun',swing:2.1,dmg:8.5,demo:9,kb:280,kind:'gun',hit:.3,slow:.25,step:0,stop:0,shake:8,fin:1,tear:1.8,mag:1,rl:1.9,v:1500,life:.34,pc:99,wall:3,sp:0,rec:260,sta:34,charge:1},
 // grown into an arm: the forearm is the weapon. built = no hand on the end of it
 armblade:{name:'Arm Blade',swing:.66,dmg:1.95,demo:1,reach:31,arc:.7,kb:50,kind:'arc',hit:.45,slow:.34,step:105,stop:.055,shake:1.8,fin:1.5,tear:1.7,sta:11,built:1},
 armdrill:{name:'Arm Drill',swing:.6,dmg:1.75,demo:3,reach:24,arc:.7,kb:50,kind:'arc',hit:.44,slow:.33,step:80,stop:.055,shake:2,fin:1.4,tear:1.6,sta:11,built:1},
 armgun:{name:'Arm Gun',swing:.52,dmg:1.6,demo:.5,kb:38,kind:'gun',hit:.06,slow:.55,step:0,stop:0,shake:2,fin:1,tear:.8,mag:8,rl:1.6,v:400,life:.58,sp:.02,rec:58,sta:8,built:1},
 armchain:{name:'Triple Barrel',swing:.17,dmg:.58,demo:.25,kb:14,kind:'gun',hit:.06,slow:.4,step:0,stop:0,shake:1.1,fin:1,tear:.7,mag:30,rl:2.4,v:400,life:.52,sp:.1,rec:9,sta:3.2,built:1},
 fist:{name:'Bare Hands',swing:.52,dmg:1.1,demo:.7,reach:19,arc:.5,kb:40,kind:'arc',hit:.42,slow:.45,step:60,stop:.04,shake:1.4,fin:1.6,tear:.55,sta:4},
 claw:{name:'Claws',swing:0.58,dmg:1.35,demo:.6,reach:23,arc:.7,kb:40,kind:'arc',hit:.4,slow:0.5,step:0,stop:0,shake:1.2,fin:1.2,tear:1.6,sta:7}};
// ===== One combo system for everything you swing, bare hands included =====
// Click as a hit lands and the string flows on. Which button you click decides where it goes: left cuts wide, right goes up, down and through.
// A string is three hits. The first click picks the opener (a = left, h = right), the second the middle (b, i), the third one of four finishers. Four arms swing four hits, with a second pair of middles.
// A click after a pause counts as the other button, so one button still reaches every string. dash = out of a dodge or a sprint, ctr = right after a parry.
const LINKS={a:['b','i'],h:['b','i'],dash:['b','i'],ctr:['b','i'],b:['f1','f2'],i:['f3','f4']},LINKS4={...LINKS,b:['c','d'],i:['c','d'],c:['f1','f2'],d:['f3','f4']};
// m = the swing, posed in pose.js. n = the other hand's, k = the back arms': left out, they do what m does. twin = both blades side by side instead of mirrored.
// The numbers multiply the weapon's own, and a 1 is left out: reach, arc, step = how far it carries you, dmg, time, kb. wide = the arc itself, for a spear that swings. stun = seconds, head = goes for the head, ticks = extra bites. A name makes it a finisher.
const SETS={
 blade:{a:{m:'fall',arc:.85},b:{m:'sweep',reach:.9,arc:1.5,step:.75,dmg:.95,time:.95},h:{m:'chop',arc:.6,step:1.1,dmg:1.25,time:1.12,stun:.2},i:{m:'rise',reach:.95,arc:.6,step:.7,dmg:1.1,stun:.45},
  f1:{m:'spin',name:'Full Circle',reach:1.2,step:1.7,time:1.25},f2:{m:'pierce',name:'Run Through',reach:1.3,step:2.3,dmg:1.15,time:1.1,kb:1.6},f3:{m:'flat',name:'Headhunter',reach:1.15,arc:1.7,step:1.4,dmg:1.1,time:1.25,head:1},f4:{m:'slam',name:'Splitter',reach:1.15,step:1.7,dmg:1.25,time:1.4,stun:.5},
  dash:{m:'lunge',reach:1.25,step:2.6,dmg:1.2,stun:.3},ctr:{m:'sweep',arc:1.5,step:1.4,dmg:1.7,time:.72,stun:.5}},
 cutter:{a:{m:'fall',arc:.9},b:{m:'sweep',reach:.92,arc:1.4,step:.8,dmg:.95,time:.92},h:{m:'stab',reach:1.1,step:1.2,dmg:.8,time:1.1,ticks:2},i:{m:'rise',arc:.6,step:.7,dmg:1.1,stun:.4},
  f1:{m:'spin',name:'Buzz Saw',reach:1.2,step:1.6,time:1.25},f2:{m:'pierce',name:'Chew Through',reach:1.3,step:2.2,dmg:.75,time:1.3,ticks:4},f3:{m:'flat',name:'Lumberjack',reach:1.15,arc:1.7,step:1.4,dmg:1.15,time:1.25,head:1},f4:{m:'slam',name:'Firewood',reach:1.15,step:1.6,dmg:1.25,time:1.4,stun:.5},
  dash:{m:'lunge',reach:1.25,step:2.6,ticks:1,stun:.3},ctr:{m:'sweep',arc:1.4,step:1.4,dmg:1.7,time:.72,stun:.5}},
 hammer:{a:{m:'heave',reach:1.08,arc:1.1},b:{m:'sweep',reach:.95,arc:1.5,step:.8,dmg:.95,time:.95},h:{m:'chop',arc:.7,dmg:1.2,time:1.05,stun:.35},i:{m:'rise',arc:.6,step:.7,dmg:1.1,stun:.6,kb:1.3},
  f1:{m:'spin',name:'Wrecking Ball',reach:1.2,step:1.6,time:1.25,kb:1.4},f2:{m:'pierce',name:'Battering Ram',reach:1.25,step:2.4,time:1.05,kb:2,stun:.6},f3:{m:'flat',name:'Home Run',reach:1.15,arc:1.6,step:1.3,dmg:1.05,time:1.2,kb:2.8,head:1},f4:{m:'slam',name:'Pile Driver',reach:1.15,step:1.7,dmg:1.15,time:1.3,stun:.6},
  dash:{m:'heave',reach:1.15,arc:1.1,step:2.4,dmg:1.15,stun:.4},ctr:{m:'sweep',arc:1.5,step:1.4,dmg:1.6,time:.7,stun:.6}},
 spear:{a:{m:'stab'},b:{m:'pierce',reach:1.14,step:1.1,dmg:.95,time:.95},h:{m:'fall',reach:.95,wide:.62,dmg:1.1,time:1.05},i:{m:'sweep',reach:.95,wide:.95,step:.8,dmg:1.05,stun:.4},
  f1:{m:'lunge',name:'Long Reach',reach:1.32,step:1.8,time:1.25},f2:{m:'spin',name:'Carousel',reach:1.05,wide:.9,step:1.2,dmg:.95,time:1.2,kb:1.5},f3:{m:'flat',name:'Scalp',reach:1.05,wide:1.1,step:1.3,dmg:1.05,time:1.2,head:1},f4:{m:'slam',name:'Stake',reach:1.2,wide:.6,step:2,dmg:1.25,time:1.35,stun:.7},
  dash:{m:'lunge',reach:1.3,step:2.5,dmg:1.15,stun:.3},ctr:{m:'stab',reach:1.1,step:1.8,dmg:1.7,time:.72,stun:.5}},
 scythe:{a:{m:'reap',arc:1.5},b:{m:'sweep',arc:1.6,step:.75,dmg:.95,time:.95},h:{m:'chop',arc:.6,dmg:1.25,time:1.1,stun:.3},i:{m:'rise',arc:.7,step:.7,dmg:1.1,stun:.45},
  f1:{m:'mow',name:'Thresher',reach:1.2,step:1.6,dmg:1.05,time:1.45},f2:{m:'hook',name:'Reel In',reach:1.4,arc:1.1,step:.3,dmg:.95,time:1.25,kb:-7,stun:.9},f3:{m:'flat',name:'Clean Off',reach:1.2,arc:1.8,step:1.3,dmg:1.15,time:1.25,head:1},f4:{m:'slam',name:'Harvest',reach:1.15,step:1.6,dmg:1.25,time:1.4,stun:.5},
  dash:{m:'reap',reach:1.1,arc:1.6,step:2.6,dmg:1.2,stun:.3},ctr:{m:'rise',arc:.8,step:1.4,dmg:1.7,time:.72,stun:.6}},
 // one in each hand: they cross, they open, they cut side by side
 pair:{a:{m:'fall',arc:1},b:{m:'sweep',reach:.95,arc:1.7,step:.75,dmg:.95,time:.92},h:{m:'fall',twin:1,arc:1,dmg:1.15,time:1.05},i:{m:'sweep',twin:1,arc:1.5,step:.8,dmg:1.1,stun:.35},
  f1:{m:'spin',name:'Fan Blade',reach:1.2,step:1.6,time:1.25},f2:{m:'pierce',name:'Twin Fangs',reach:1.3,step:2.3,dmg:1.15,time:1.1,kb:1.6},f3:{m:'shear',name:'Shears',reach:1.1,arc:1.5,step:1.4,dmg:1.15,time:1.2,head:1},f4:{m:'slam',name:'Double Drop',reach:1.15,step:1.7,dmg:1.2,time:1.35,stun:.5},
  dash:{m:'lunge',reach:1.25,step:2.6,dmg:1.15,stun:.3},ctr:{m:'shear',arc:1.4,step:1.4,dmg:1.6,time:.75,stun:.5}},
 // three or four at once. The left side always mirrors the right, and the back pair makes the same cut a hair later, so the blades open like a fan
 four:{a:{m:'fall',arc:1.1},b:{m:'sweep',arc:1.7,step:.75,dmg:.95,time:.92},h:{m:'chop',arc:1,dmg:1.15,time:1.05,stun:.2},i:{m:'rise',arc:1,step:.8,dmg:1.05,stun:.35},
  c:{m:'pierce',reach:1.15,step:1.4,dmg:1.05},d:{m:'shear',arc:1.4,step:1.1,dmg:1.1,time:1.05,stun:.3},
  f1:{m:'spin',name:'Turbine',reach:1.25,step:1.6,dmg:1.15,time:1.3},f2:{m:'lunge',name:'Impale',reach:1.35,step:2.4,dmg:1.3,time:1.2,kb:1.6},f3:{m:'flat',name:'Dismantle',reach:1.15,arc:1.7,step:1.4,dmg:1.3,time:1.3,head:1},f4:{m:'slam',name:'Collapse',reach:1.2,step:1.7,dmg:1.4,time:1.4,stun:.7},
  dash:{m:'lunge',reach:1.25,step:2.6,dmg:1.15,stun:.3},ctr:{m:'shear',arc:1.5,step:1.4,dmg:1.6,time:.75,stun:.5}}};
for(const s in SETS)for(const k in SETS[s])[SETS[s][k].l,SETS[s][k].r]=(s==='four'?LINKS4:LINKS)[k]||[];
SETS.claw=SETS.armblade=SETS.blade;SETS.armdrill=SETS.cutter;SETS.twinscythe=SETS.longscythe=SETS.scythe;
// Bare hands: a left click throws the left hand, a right click the right one. l, r = what a click in time leads to, w = what a click after a pause does. No links: it ends the string.
// arm = what it is thrown with (R, L, both, leg). at, end = seconds until it lands and until it is over. dmg is times your bare-hand damage, kb = shove, stun = seconds, sta = stamina.
// big = heavy, fin = finisher, wide = hits everything in the arc, all = everything around you, slam = everything this near the fists, head = goes for the head.
const FIST={
 jab:{arm:'L',at:.2,end:.46,dmg:.75,kb:24,stun:.16,reach:19,arc:.4,step:60,stop:.035,shake:1,sta:4,l:'hook',r:'cross',w:'gut'},
 cross:{arm:'R',at:.23,end:.52,dmg:1.05,kb:36,stun:.18,reach:21,arc:.4,step:80,stop:.045,shake:1.6,sta:5,l:'hook',r:'upper',w:'gut'},
 hook:{arm:'L',at:.25,end:.56,dmg:1.25,kb:48,stun:.2,reach:18,arc:.9,step:60,stop:.055,shake:2,sta:5,wide:1,l:'kick',r:'hay',w:'upper'},
 gut:{arm:'R',at:.27,end:.6,dmg:1.3,kb:30,stun:.36,reach:18,arc:.45,step:80,stop:.06,shake:2,sta:5,l:'hook',r:'upper',w:'slam'},
 upper:{name:'Uppercut',arm:'R',at:.3,end:.8,dmg:1.6,kb:70,stun:.8,reach:18,arc:.5,step:60,stop:.1,shake:3.5,sta:10,big:1,fin:1,head:1},
 hay:{name:'Haymaker',arm:'R',at:.42,end:1,dmg:2.6,kb:280,stun:.5,reach:22,arc:.9,step:130,stop:.12,shake:5,sta:12,big:1,fin:1,wide:1,demo:2.4},
 kick:{name:'Spin Kick',arm:'leg',at:.42,end:.96,dmg:2.1,kb:240,stun:.5,reach:25,step:40,stop:.1,shake:4,sta:11,big:1,fin:1,all:1,demo:1.8},
 slam:{name:'Ground Slam',arm:'both',at:.47,end:1.08,dmg:2.4,kb:130,stun:.7,reach:20,slam:27,step:60,stop:.11,shake:6,sta:12,big:1,fin:1,demo:3},
 lunge:{arm:'R',at:.2,end:.6,dmg:1.5,kb:95,stun:.32,reach:22,arc:.45,step:230,stop:.07,shake:2.6,sta:7,big:1,l:'hook',r:'upper',w:'slam'},
 counter:{pose:'cross',arm:'R',at:.17,end:.54,dmg:1.9,kb:90,stun:.5,reach:22,arc:.5,step:140,stop:.1,shake:3.4,sta:4,big:1,l:'hook',r:'hay',w:'slam'},
 smash:{name:'Ground Slam',pose:'slam',arm:'both',at:.95,end:1.62,dmg:3.9,kb:190,stun:1,reach:20,slam:32,step:90,stop:.15,shake:8,sta:20,big:1,fin:1,demo:4}};
SETS.fist=FIST;
// The beat, for hands and weapons alike: seconds around the moment a hit lands. A click from early before it to clean after it is on the beat. After slow it is a pause, after end the string is over.
// bonus = extra damage on the beat, gain = more for every hit in a row on it (up to heat of them), thrift = what it costs in stamina. lunge, counter = how long after a dodge or a parry the first hit is a special one.
const BEAT={early:.06,clean:.15,slow:.3,end:.85,bonus:1.15,gain:.06,heat:5,thrift:.7,lunge:.2,counter:.9};
const MELEE=['hammer','cutter','spear','blade','scythe','twinscythe','longscythe'],GUNS=['rivet','chain','scatter','rifle','shell','smg','cannon','needle','harpoon','rail'];
// what a gun does besides shooting straight
const GUNSAY={twinscythe:'Two blades, so every cut bites twice.',longscythe:'The longest reach of anything you can swing, and the slowest.',chain:'Holds the trigger down for you.',scatter:'Seven pellets. Get close.',rifle:'Goes through three machines.',shell:'Bursts where it lands.',smg:'Three rounds a pull.',cannon:'Staggers whatever it hits.',needle:'Quiet. Hits far harder from behind, or on something that has not seen you.',harpoon:'Drags what it hits to your feet.',rail:'Charges, then puts a slug through every machine in line and three blocks. It will push you back.'};
// your size, from -2 (all small parts) to 4 (boss parts): what each step adds in health and takes off your speed
const FRAMES={hp:.035,spd:.018,name:f=>f<-.6?'Light':f<.7?'Standard':f<2.2?'Heavy':'Giant'};
const SLOTS={weapon:'Weapon',arm:'Arm',head:'Head',body:'Body',leg:'Legs',plating:'Plating',boiler:'Battery',module:'Module'};
const BASES={plating:['Hull Plate','Field Shell','Layered Plate'],boiler:['Cell Pack','Twin Cell','Deep Cell'],module:['Servo Bus','Relay Pack','Survey Lens']};
const RAR=[{n:'Salvage',c:'#45473f',g:'#b0ae9e',m:1,a:0},{n:'Machined',c:'#2c5069',g:'#84a5b5',m:1.1,a:1},{n:'Prototype',c:'#5c3f6b',g:'#a68bb3',m:1.22,a:2},{n:'One-off',c:'#86390f',g:'#d98a45',m:1.38,a:3}];
const AFFIX={dmg:['damage',6,14],crit:['critical chance',3,7],hp:['health',6,14],regen:['energy recovery',12,30],spd:['move speed',3,7],demo:['block damage',20,50],leech:['of damage returned as health',1,3],skill:['skill damage',8,18],rate:['attack speed',5,11],scrap:['scrap found',15,40],gun:['gun damage',6,14],tear:['limb damage',10,25],guard:['of each hit soaked',2,5],reload:['reload speed',8,20]};
const UNIQ={
 foreman:{slot:'weapon',type:'hammer',name:"Foreman's Maul",uniq:'shrapnel',text:'Blocks you break throw shrapnel into nearby machines.'},
 governor:{slot:'boiler',name:'Governor Core',uniq:'refund',text:'Every kill returns 12 energy.'},
 deepwell:{slot:'module',name:'Arc Trail',uniq:'whiteout',text:'Dashing leaves live arcs behind you.'}};

const SKILLS={
 lance:{name:'Spike Driver',lvl:1,cost:22,cd:1.1,text:r=>`Fire a steel spike through every machine in line and up to ${2+r} blocks. ${round((2+.5*r)*100)}% damage. Tears limbs.`},
 drop:{name:'Drop Hammer',lvl:2,cost:28,cd:3,text:r=>`Slam the ground: ${round((2.3+.6*r)*100)}% damage, stuns, and flattens blocks close by.`},
 vent:{name:'Discharge',lvl:3,cost:20,cd:4.5,text:r=>`Throw a live field around you. Shoves machines away and shocks for ${round((.9+.3*r)*100)}% a second.`},
 mortar:{name:'Shell Mortar',lvl:5,cost:32,cd:3.5,text:r=>`Lob a heavy shell that bursts for ${round((2.8+.7*r)*100)}% damage and opens walls.`},
 over:{name:'Berserk',lvl:7,cost:40,cd:16,text:r=>`For ${5+r} seconds: ${25+5*r}% more damage, faster attacks, faster legs, and kills heal you.`}};
// ---- levels. Every level gives you a bit of the first six stats by itself (own), points to put into stats where you like, and one point for a skill or an upgrade ----
// pt = what one stat point adds. The first `soft` points in a stat count in full, the ones after that count half
const LEVEL={points:2,soft:15};
const STATS={
 hp:{name:'Health',own:14,pt:.04,text:'How much you can take'},
 en:{name:'Energy',own:3,pt:5,text:'Runs your skills. Refills faster too'},
 sta:{name:'Stamina',own:2,pt:5,text:'Swings, dodges and parries. Refills faster too'},
 dmg:{name:'Damage',own:.03,pt:.03,text:'Everything you hit with'},
 spd:{name:'Speed',own:.005,pt:.012,text:'Walking, swinging and shooting'},
 def:{name:'Defense',own:.01,pt:.025,text:'Damage that never gets through'},
 crit:{name:'Precision',own:0,pt:.015,text:'Chance to hit twice as hard. Weak spots hurt more'},
 luck:{name:'Luck',own:0,pt:.06,text:'More scrap, better finds'}};
// upgrades change how you fight. One point a rank
const UPRANK=3,UPGRADES={
 roll:{name:'Loose Joints',lvl:1,text:r=>`Dodging costs ${15*r}% less stamina and carries you ${8*r}% further`},
 pump:{name:'Blood Pump',lvl:1,text:r=>`Every machine you scrap gives you back ${2+2*r}% of your health`},
 knuck:{name:'Knuckle Plate',lvl:1,text:r=>`Bare hands hit ${20*r}% harder`},
 fin:{name:'Full Swing',lvl:2,text:r=>`Finishers hit ${15*r}% harder and reach ${8*r}% further`},
 mag:{name:'Deep Magazines',lvl:2,text:r=>`${20*r}% more rounds in every gun, and reloads are ${10*r}% faster`},
 ctr:{name:'Counterweight',lvl:3,text:r=>`You have ${round(3*r/PARRY.win)}% longer to catch a blow, and a parried machine lies open ${(.3*r).toFixed(1)}s longer`},
 rip:{name:'Butcher',lvl:3,text:r=>`Rip parts off ${25*r}% faster, and do ${20*r}% more damage to limbs`},
 demo:{name:'Demolition Ticket',lvl:4,text:r=>`${50*r}% more block damage. Tanks and cut cables hit machines ${30*r}% harder`},
 kit:{name:'Spare Doses',lvl:5,text:r=>`Carry ${r} more dose${r>1?'s':''}`},
 last:{name:"Dead Man's Switch",lvl:8,text:r=>`A blow that would scrap you leaves you standing with ${15+5*r}% of your health. Takes ${120-30*r} seconds to reset`}};
// The pace of a fight. tempo = speed of enemy wind-ups and recoveries, crowd = share of machines per room, roll = one dodge, sta = your stamina.
const PACE={tempo:.68,foe:.85,hero:70,crowd:.7,attackers:2,roll:{t:.3,v:195,safe:.24,cost:26,wait:.62},sta:{max:100,regen:42,rest:.55},punish:1.35,kit:.95};
// Parry: win = seconds the guard is live, t = the whole move, arc = how far to each side it covers. stun = how long a parried machine lies open, punish = extra damage while it does.
// boss = parries it takes to knock a boss off balance, daze = for how long. shot = damage of a returned round, as a share of yours.
const PARRY={win:.24,t:.5,cost:15,back:12,arc:1.75,stun:1.5,punish:1.5,boss:3,daze:2.4,shot:2,shotBoss:.7,
 beat:.5,reel:.55,           // seconds: your follow-through, and how long they are thrown open
 odds:.28,most:4,gap:2.6};   // impact frames: the chance on any one parry, never more than this many without, and the shortest wait between two
// Power attack: both mouse buttons while you carry nothing that shoots. Everything multiplies the weapon's own numbers. hit = how far into the swing it lands, poise = from when a hit no longer stops it.
const POWER={time:2.1,hit:.6,dmg:3.4,reach:1.28,arc:.75,step:2,sta:2,demo:2.6,kb:2.2,stun:.9,stop:1.9,poise:.24,moves:{spear:'lunge'}};
// The Bulwark's shield: soak = share of a blow it stops, arc = how far round it reaches, hits = plain blows before it is knocked aside (a heavy one does it at once), mend = seconds of peace before it forgets them, open = how long it hangs aside, turn = how fast it can follow you round.
const GAIT={hold:.13,turn:.1,swap:.6}; // seconds: how long a machine is still seen walking after a step, how long it has to face another way before its body turns, and the least time between two changes of whose turn it is to attack
const SHIELD={soak:.7,arc:.9,hits:3,mend:3.5,open:1.7,turn:.028};
// Guard: keep holding parry. soak = share of a blow it stops, blast = the same for explosions, sta = stamina each point of damage costs you, slow = walking speed, jolt = how long a blow shoves you, broke = seconds you reel when stamina runs out.
const GUARD={soak:.88,blast:.5,sta:.9,slow:.42,regen:.3,jolt:.2,broke:.9};
// Sprint: hold Shift, or keep holding dodge. spd = times walking speed, sta = stamina a second, min = what you need to start
const SLIDE={go:22,stop:17}; // how fast it gets up to speed, and how fast it runs out of it
const SPRINT={spd:1.62,sta:17,min:12};
// What a machine's blow covers. The game draws it on the floor, swings the weapon through it and checks it, all from these numbers.
// r = reach from its middle, arc = how far round to each side (radians), claw = anything that has lost its weapon. live = seconds a blow stays dangerous, cross = how long a blade takes to come round to the front
const BLOW={live:.24}; // seconds an edge stays dangerous after it lets fly. Where it reaches is worked out from the drawn pose (rig.js)
const CUE={lead:.3};                      // every attack flashes a star this long before it lands
// Paint: one colour over every part of your rig, wherever it came from. Weapons keep their own.
// The same goes for the trim, the joints and the eye
const DYES={paint:'Armor',trim:'Trim',jnt:'Joints',eyec:'Eye'};
const EYES=[['Red','#e04a2c'],['Amber','#f0a24a'],['Yellow','#e8d24a'],['Green','#4fbf6a'],['Teal','#3fb5b5'],['Blue','#4a78e0'],['Violet','#9a5fe0'],['Pink','#e05a9a'],['White','#dfe6e4']];
const PAINTS=[['Bone','#a9a79f'],['Ash','#7b7e75'],['Gunmetal','#565c60'],['Soot','#3d3f3d'],['Olive','#666850'],['Sand','#8c7d60'],['Rust','#7d4733'],['Oxblood','#6c2d28'],['Hazard','#a37a30'],['Navy','#3b4a63'],['Sea','#3e6663'],['Plum','#5b4560']];
const SPOT={head:1.75,bossHead:1.4,back:1.35,leg:.9,slow:.55}; // damage by where it lands. A leg hit also slows it down
const VALVES=3,HARD={hp:2.5,dmg:2.75,boss:5.5,ramp:[.75,.9,1]};   // difficulty: machine hull, machine damage, boss hull. ramp eases the first two zones in
const MAXRANK=5,INV=30,KITS=3;
// Deepwell's dive, in seconds: going down, the first trip, the trips after it, stopped under you, standing in the open, the rest at the end. spd = pixels a second under the floor
const DIVE={down:.6,quick:.38,long:1.25,short:.8,aim:.62,up:1.05,rest:1.9,spd:125};

const JOBS=[
 {id:'smash',text:'Clear blocks',need:160},{id:'scald',text:'Scrap machines with shocks or blasts',need:8},
 {id:'elite',text:'Scrap marked machines',need:3},{id:'limbs',text:'Take machines apart',need:10},{id:'vault',text:'Dig into a sealed vault',need:1}];
const RADIO={
 train:'Hear that horn? One line down there still runs, and nobody drives it. Red rails mean get off the rails.',
 water:'Water carries it. Everything standing in there just found out.',
 lava:'Get out of that. Your plate melts at nine hundred and that is hotter.',
 fuel:'Tank car. Run.',
 0:'Oda here. The Yards went quiet nine days ago and the machines kept working. Throw the three breakers and the bulkhead will open.',
 1:'Generator Halls. Governor is still up, and it is still governing. Mind the shields. They drop when the machine swings, and one heavy hit knocks them aside.',
 2:'That is the Shaft under you. Everything we run starts here. Go and switch it off.',
 pipe:'Live cables run in the walls. Cut one and stand by it: your battery fills, and they fry.',
 rip:'They bleed. Nobody signed off on that. If one is hurt or stunned, get your hands on it and pull. Arms still work after.',
 fist:'Bare hands, then. Click as each hit lands and the next one flows out of it. Left hand, right hand, your call.',
 combo:'Click right as a hit lands and the next one flows out of it. The other button takes it somewhere else. The Moves page has the list.',
 focus:'When they crowd you, breathe. Hit focus, that is Z, and everything slows down except you. It lasts as long as your stamina does.',
 cut:'That one is finished. Slow it down and take it apart properly. The lit core is worth having.',
 vault:'Survey has a sealed room with no door on your map. So go and make it one.',
 valve:'Breaker thrown. They heard that.',gate:'All three breakers thrown. Bulkhead is open.',low:'Battery is low. Find a cable or give it a second.',
 win:'It stopped. Listen to that. Come home, or go round again: the deeper shift pays better.'};
