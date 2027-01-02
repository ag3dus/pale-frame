// ===== DATA: every number, name and table you would want to tune =====
const {min,max,abs,floor,round,ceil,sin,cos,atan2,hypot,sqrt,PI,random}=Math;
const clamp=(v,a,b)=>max(a,min(b,v)),pick=a=>a[floor(random()*a.length)],rr=(a,b)=>a+random()*(b-a),ri=(a,b)=>floor(rr(a,b+1));
const angDiff=(a,b)=>((a-b+PI*3)%(PI*2)+PI*2)%(PI*2)-PI;
const T=16;                       // tile size in pixels
const pow=l=>1.15**(l-1);         // how hard everything scales per level

// Blocks. hp = hits from a basic weapon. Infinity = outer hull, never breaks.
const ROCK=1,PANEL=2,CONC=3,CRATE=4,TANK=5,VEIN=6,PIPE=7,HULL=8,GATE=9,MACH=10,STEEL=11,FENCE=12,GLASS=13,MEAT=14,FUEL=15,COIL=16,STUFF=17;
const MAT={[ROCK]:{hp:1.5},[PANEL]:{hp:2},[CONC]:{hp:6},[CRATE]:{hp:1},[TANK]:{hp:1},[VEIN]:{hp:2},[PIPE]:{hp:1},[HULL]:{hp:Infinity},[GATE]:{hp:Infinity},[MACH]:{hp:3},[STEEL]:{hp:3.5},[FENCE]:{hp:.7},[GLASS]:{hp:.4},[MEAT]:{hp:1.2},[FUEL]:{hp:1.4},[COIL]:{hp:2.4},[STUFF]:{hp:.6}};

// Stages go by name. WAY = the order you travel them in, and the only place that knows it: a stage that is not in it can't be reached. TOWN is not on the way, it lies between any two
const TOWN='town',WAY=['yards','halls','shaft','dock','city','intake','garden','gallery','stair','table'];
const deepOf=(z=S.zone)=>{const i=WAY.indexOf(z);return i<0?ZONES[z].deep??WAY.length:i},nextStop=z=>{const n=WAY[WAY.indexOf(z)+1];return n?{z:n}:{z:WAY[0],up:1}}; // how far down it is, and where the lift goes after it: past the last one it starts over, a shift later
// hard = this stage's own multipliers: hull of plain machines, hull of its bosses, harm done to you
const ZONES={
 yards:{name:'Relay Yards',job:'The quiet end of the line. Nobody has swept the ash out in years.',amb:'#10151a',dark:.52,
  floor:['#4f5049','#53544c','#4a4b45'],joint:'#37382f',hi:'#5f6057',ground:['#45443b','#4c4a40','#3c3b33'],
  rock:['#6a675a','#817d6d','#434137'],panel:['#8f8d80','#a8a595','#55544a','#77756a'],accent:'#8f6d33',
  foes:{tick:4,welder:4,riveter:3,kettle:1,breacher:1,longblade:2,hare:2,hound:2,headsman:1,shade:1},boss:'foreman',giant:'gantry',hard:{ramp:.8,chief:1.4,bite:.75},song:'one'},
 halls:{name:'Generator Halls',job:'Where the power is made. Half the roof is down and it is still spinning.',amb:'#0f0b09',dark:.68,
  floor:['#50473d','#554b40','#4a4239'],joint:'#352e26',hi:'#61574a',ground:['#463c32','#4e4338','#3b332a'],
  rock:['#6e5c4a','#85705a','#42372c'],panel:['#87796a','#a0917f','#4d443a','#6f6457'],accent:'#96622f',
  foes:{tick:3,welder:3,riveter:2,kettle:2,breacher:2,bulwark:2,drone:3,longblade:2,twinblade:3,hare:2,whitehare:2,hound:2,mule:2,conductor:2,mower:2,headsman:2,shade:1},boss:'governor',giant:'choir',hard:{ramp:1.7,chief:3,bite:.95},song:'two'},
 shaft:{name:'The Shaft',job:'Nine kilometres down, where the rock itself glows.',amb:'#080706',dark:.76,
  floor:['#3f3f3c','#444440','#3a3a37'],joint:'#292925',hi:'#50504b',ground:['#33322f','#3a3935','#2b2a27'],
  rock:['#4e4c47','#66635c','#2e2c29'],panel:['#6d6b63','#84817a','#3d3c37','#595750'],accent:'#8a4a28',lava:1,
  foes:{tick:3,welder:2,riveter:2,kettle:3,breacher:2,bulwark:2,drone:3,longblade:2,twinblade:3,hare:3,whitehare:3,hound:3,mule:3,conductor:3,mower:3,headsman:3,shade:3,bastion:2},boss:'deepwell',giant:'row',hard:{ramp:2.2,chief:2.6,bite:1.15},song:'three'}};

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
 deepwell:{name:'Deepwell',hp:1080,dmg:11,spd:36,r:13,mass:40,xp:340,boss:1,line:'The drill that dug this place. It never got the order to stop.'},
 // giants: what comes after the boss of a stage. The machine itself can't be hit, only its sections (piece). foot = half the floor a wide one covers. See giant.js
 gantry:{name:'Gantry Two',hp:1450,dmg:12,spd:30,r:20,mass:99,xp:260,boss:1,giant:1,line:'Two sets of controls in the cab. Both seats are worn.'},
 row:{name:'The Long Row',hp:9400,dmg:16,spd:0,r:24,mass:99,xp:520,boss:1,giant:1,line:'It keeps count of itself.'},
 rseg:{name:'Piece',hp:1,dmg:0,spd:0,r:14,mass:99,xp:0,boss:1,piece:1,foot:[14,9]},rhead:{name:'Head',hp:1,dmg:0,spd:0,r:20,mass:99,xp:0,boss:1,piece:1,foot:[18,12]},
 choir:{name:'The Choir',hp:2400,dmg:12,spd:0,r:24,mass:99,xp:420,boss:1,giant:1,line:'Forty voices on one breaker.'},
 chand:{name:'Hand',hp:1,dmg:0,spd:0,r:13,mass:99,xp:0,boss:1,piece:1,foot:[8,6]},cfore:{name:'Forearm',hp:1,dmg:0,spd:0,r:11,mass:99,xp:0,boss:1,piece:1},cface:{name:'Face',hp:1,dmg:0,spd:0,r:15,mass:99,xp:0,boss:1,piece:1,foot:[4,2]},cheart:{name:'Heart',hp:1,dmg:0,spd:0,r:14,mass:99,xp:0,boss:1,piece:1},cbody:{name:'Body',hp:1,dmg:0,spd:0,r:13,mass:99,xp:0,boss:1,piece:1,foot:[50,8]},
 gleg:{name:'Leg',hp:1,dmg:0,spd:0,r:11,mass:99,xp:0,boss:1,piece:1},gcab:{name:'Cab',hp:1,dmg:0,spd:0,r:16,mass:99,xp:0,boss:1,piece:1,foot:[8,2]},ggun:{name:'Gun',hp:1,dmg:0,spd:0,r:10,mass:99,xp:0,boss:1,piece:1},ghull:{name:'Hull',hp:1,dmg:0,spd:0,r:13,mass:99,xp:0,boss:1,piece:1,foot:[42,8]}};
const POUNCE={v:300,t:.34}; // how fast a Hound comes at you, and for how long
const ELITE={fast:{name:'Overclocked',col:'#c97a35'},plated:{name:'Plated',col:'#8fa9ad'},volatile:{name:'Volatile',col:'#b5432f'}};

// swing = seconds per hit, dmg = damage multiplier, demo = damage to blocks
// hit = how far into the swing the blow lands. slow = move speed while swinging. step = lunge. stop = freeze on impact.
// Every third swing in a row is a finisher: fin = its damage multiplier. tear = how well it takes limbs off (under .8 it ruins them).
// Guns: mag = rounds, rl = reload seconds, v = speed, life = flight seconds, n = pellets, sp = spread, pc = bodies it passes through, he = blast radius, rec = recoil.
const WEAPONS={
 hammer:{name:'Ram Hammer',swing:1.0,dmg:3.0,demo:2,reach:27,arc:.6,kb:170,kind:'arc',hit:0.5,slow:0.22,step:120,stop:0.1,shake:4,fin:1.75,tear:.6,sta:8},
 cutter:{name:'Chain Cutter',swing:0.58,dmg:1.65,demo:1,reach:25,arc:.75,kb:55,kind:'arc',hit:0.44,slow:0.35,step:75,stop:0.05,shake:1.6,fin:1.35,tear:1.7,sta:4},
 spear:{name:'Ram Spear',swing:0.74,dmg:2.1,demo:1.5,reach:39,arc:.12,kb:110,kind:'thrust',hit:0.44,slow:0.25,step:130,stop:0.065,shake:2.4,fin:1.6,tear:1,sta:5},
 blade:{name:'Long Sword',swing:0.7,dmg:1.95,demo:1,reach:32,arc:.7,kb:50,kind:'arc',hit:0.45,slow:0.32,step:105,stop:0.055,shake:1.8,fin:1.5,tear:1.5,sta:5},
 knife:{name:'Trench Knife',swing:.44,dmg:1.2,demo:.5,reach:22,arc:.6,kb:20,kind:'arc',hit:.42,slow:.55,step:110,stop:.04,shake:1,fin:1.5,tear:1.3,sta:3,back:1.35},
 scythe:{name:'War Scythe',swing:0.86,dmg:2.3,demo:1,reach:37,arc:.85,kb:45,kind:'arc',hit:0.48,slow:0.27,step:90,stop:0.065,shake:2.4,fin:1.6,tear:1.9,sta:6,scy:1},
 // scy = a scythe: how it is built is SCY in view.js. ticks = it bites again on the way through
 twinscythe:{name:'Twin Scythe',swing:.98,dmg:1.95,demo:1.2,reach:37,arc:.85,kb:45,kind:'arc',hit:.5,slow:.24,step:85,stop:.07,shake:2.8,fin:1.6,tear:2.3,sta:7,scy:1,ticks:1},
 longscythe:{name:'Reaper',swing:1.08,dmg:2.75,demo:1,reach:43,arc:.8,kb:55,kind:'arc',hit:.5,slow:.22,step:95,stop:.075,shake:3,fin:1.75,tear:2,sta:7.5,scy:1},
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
 armblade:{name:'Arm Blade',swing:.66,dmg:1.95,demo:1,reach:31,arc:.7,kb:50,kind:'arc',hit:.45,slow:.34,step:105,stop:.055,shake:1.8,fin:1.5,tear:1.7,sta:5,built:1},
 armdrill:{name:'Arm Drill',swing:.6,dmg:1.75,demo:3,reach:24,arc:.7,kb:50,kind:'arc',hit:.44,slow:.33,step:80,stop:.055,shake:2,fin:1.4,tear:1.6,sta:5,built:1},
 armgun:{name:'Arm Gun',swing:.52,dmg:1.6,demo:.5,kb:38,kind:'gun',hit:.06,slow:.55,step:0,stop:0,shake:2,fin:1,tear:.8,mag:8,rl:1.6,v:400,life:.58,sp:.02,rec:58,sta:8,built:1},
 armchain:{name:'Triple Barrel',swing:.17,dmg:.58,demo:.25,kb:14,kind:'gun',hit:.06,slow:.4,step:0,stop:0,shake:1.1,fin:1,tear:.7,mag:30,rl:2.4,v:400,life:.52,sp:.1,rec:9,sta:3.2,built:1},
 fist:{name:'Bare Hands',swing:.52,dmg:1.1,demo:.7,reach:19,arc:.5,kb:40,kind:'arc',hit:.42,slow:.45,step:60,stop:.04,shake:1.4,fin:1.6,tear:.55,sta:2},
 claw:{name:'Claws',swing:0.58,dmg:1.35,demo:.6,reach:23,arc:.7,kb:40,kind:'arc',hit:.4,slow:0.5,step:0,stop:0,shake:1.2,fin:1.2,tear:1.6,sta:3}};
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
 knife:{a:{m:'sweep',step:.8},b:{m:'fall',arc:.9,step:.8,dmg:.95,time:.95},h:{m:'stab',arc:.8,dmg:1.15,step:1.2},i:{m:'rise',arc:.7,dmg:1.05,stun:.25},
  f1:{m:'pierce',name:'Between the Plates',reach:1.35,step:2.4,dmg:1.15,time:1.15,stun:.4},f2:{m:'spin',name:'Quarter Turn',reach:1.1,step:1.5,time:1.25},f3:{m:'flat',name:'Throat',reach:1.1,step:1.5,dmg:1.1,time:1.15,head:1},f4:{m:'lunge',name:'Under the Ribs',reach:1.4,step:2.8,dmg:1.25,time:1.3,stun:.5},
  dash:{m:'lunge',reach:1.4,step:2.8,dmg:1.25,stun:.35},ctr:{m:'stab',reach:1.2,step:1.8,dmg:1.8,time:.72,stun:.5}},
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
// back = which of the second pair throws it too, if you have four arms, and four = what it is called then.
// big = heavy, fin = finisher, wide = hits everything in the arc, all = everything around you, slam = everything this near the fists, head = goes for the head.
const FIST={
 jab:{arm:'L',at:.2,end:.46,dmg:.75,kb:24,stun:.16,reach:19,arc:.4,step:60,stop:.035,shake:1,sta:1.5,l:'hook',r:'cross',w:'gut'},
 cross:{arm:'R',at:.23,end:.52,dmg:1.05,kb:36,stun:.18,reach:21,arc:.4,step:80,stop:.045,shake:1.6,sta:2,l:'hook',r:'upper',w:'gut'},
 hook:{arm:'L',at:.25,end:.56,dmg:1.25,kb:48,stun:.2,reach:18,arc:.9,step:60,stop:.055,shake:2,sta:2,wide:1,l:'kick',r:'hay',w:'upper'},
 gut:{arm:'R',at:.27,end:.6,dmg:1.3,kb:30,stun:.36,reach:18,arc:.45,step:80,stop:.06,shake:2,sta:2,l:'hook',r:'upper',w:'slam'},
 upper:{name:'Uppercut',arm:'R',at:.3,end:.8,dmg:1.6,kb:70,stun:.8,reach:18,arc:.5,step:60,stop:.1,shake:3.5,sta:4.5,big:1,fin:1,head:1},
 hay:{name:'Haymaker',four:'Double Haymaker',back:'R',arm:'R',at:.42,end:1,dmg:2.6,kb:280,stun:.5,reach:22,arc:.9,step:130,stop:.12,shake:5,sta:5.5,big:1,fin:1,wide:1,demo:2.4},
 kick:{name:'Spin Kick',arm:'leg',at:.42,end:.96,dmg:2.1,kb:240,stun:.5,reach:25,step:40,stop:.1,shake:4,sta:5,big:1,fin:1,all:1,demo:1.8},
 slam:{name:'Ground Slam',four:'Four Fist Slam',back:'both',arm:'both',at:.47,end:1.08,dmg:2.4,kb:130,stun:.7,reach:20,slam:27,step:60,stop:.11,shake:6,sta:5.5,big:1,fin:1,demo:3},
 lunge:{arm:'R',at:.2,end:.6,dmg:1.5,kb:95,stun:.32,reach:22,arc:.45,step:230,stop:.07,shake:2.6,sta:3.5,big:1,l:'hook',r:'upper',w:'slam'},
 counter:{pose:'cross',back:'R',arm:'R',at:.17,end:.54,dmg:1.9,kb:90,stun:.5,reach:22,arc:.5,step:140,stop:.1,shake:3.4,sta:1.5,big:1,l:'hook',r:'hay',w:'slam'},
 smash:{name:'Ground Slam',four:'Four Fist Slam',back:'both',pose:'slam',arm:'both',at:.95,end:1.62,dmg:3.9,kb:190,stun:1,reach:20,slam:32,step:90,stop:.15,shake:8,sta:10,big:1,fin:1,demo:4}};
SETS.fist=FIST;
// The beat, for hands and weapons alike: seconds around the moment a hit lands. A click from early before it to clean after it is on the beat. After slow it is a pause, after end the string is over.
// bonus = extra damage on the beat, gain = more for every hit in a row on it (up to heat of them), thrift = what it costs in stamina. lunge, counter = how long after a dodge or a parry the first hit is a special one.
const BEAT={early:.06,clean:.15,slow:.3,end:.85,bonus:1.15,gain:.06,heat:5,thrift:.7,lunge:.2,counter:.9};
const MELEE=['hammer','cutter','spear','blade','knife','scythe','twinscythe','longscythe'],GUNS=['rivet','chain','scatter','rifle','shell','smg','cannon','needle','harpoon','rail'];
// what a gun does besides shooting straight
const GUNSAY={knife:'Quick and short. It does a third more in the back.',twinscythe:'Two blades, so every cut bites twice.',longscythe:'The longest reach of anything you can swing, and the slowest.',chain:'Holds the trigger down for you.',scatter:'Seven pellets. Get close.',rifle:'Goes through three machines.',shell:'Bursts where it lands.',smg:'Three rounds a pull.',cannon:'Staggers whatever it hits.',needle:'Quiet. Hits far harder from behind, or on something that has not seen you.',harpoon:'Drags what it hits to your feet.',rail:'Charges, then puts a slug through every machine in line and three blocks. It will push you back.'};
// your size, from -2 (all small parts) to 4 (boss parts): what each step adds in health and takes off your speed
const FRAMES={hp:.035,spd:.018,name:f=>f<-.6?'Light':f<.7?'Standard':f<2.2?'Heavy':'Giant'};
const SLOTS={weapon:'Weapon',arm:'Arm',head:'Head',body:'Body',leg:'Legs',back:'Backpack',plating:'Plating',boiler:'Battery',module:'Module'};
const BASES={plating:['Hull Plate','Field Shell','Layered Plate'],boiler:['Cell Pack','Twin Cell','Deep Cell'],module:['Servo Bus','Relay Pack','Survey Lens']};
// the better grades are scarce at first: below this level most finds of a grade come out one lower
const CALM={from:[0,0,5,10],odds:.75},modest=(r,l)=>r>1&&l<CALM.from[r]&&random()<CALM.odds?r-1:r;
const RAR=[{n:'Salvage',c:'#45473f',g:'#b0ae9e',m:1,a:0},{n:'Machined',c:'#2c5069',g:'#84a5b5',m:1.1,a:1},{n:'Prototype',c:'#5c3f6b',g:'#a68bb3',m:1.22,a:2},{n:'One-off',c:'#86390f',g:'#d98a45',m:1.38,a:3}];
// the damage lines are smaller (they were dmg 6-14, crit 3-7, skill 8-18, attack speed 5-11, gun 6-14), and gun damage no longer rolls: damage covers guns too, so the two stopped multiplying each other
const AFFIX={dmg:['damage',4,9],crit:['critical chance',2,5],hp:['health',6,14],regen:['energy recovery',12,30],spd:['move speed',3,7],demo:['block damage',20,50],leech:['of damage returned as health',1,3],skill:['skill damage',5,12],rate:['attack speed',3,7],scrap:['scrap found',15,40],gun:['gun damage',6,14],tear:['limb damage',10,25],guard:['of each hit soaked',2,5],reload:['reload speed',8,20]};
const UNIQ={
 foreman:{slot:'weapon',type:'hammer',name:"Foreman's Maul",uniq:'shrapnel',text:'Blocks you break throw shrapnel into nearby machines.'},
 governor:{slot:'boiler',name:'Governor Core',uniq:'refund',text:'Every kill returns 12 energy.'},
 deepwell:{slot:'module',name:'Arc Trail',uniq:'whiteout',text:'Dashing leaves live arcs behind you.'},
 gantry:{slot:'plating',name:'Counterweight',uniq:'quake',text:'Slams and power attacks shake the floor and hurt everything around you.'},
 choir:{slot:'module',name:'Second Voice',uniq:'again',text:'Every fourth hit lands twice.'},
 row:{slot:'module',name:'Running Count',uniq:'tally',text:'Each hit adds 2 percent damage, up to 40. Taking one starts the count over.'}};

// cls = the class it belongs to. Anyone can carry one skill of another class in slot 5
const pc_=k=>round(k*100)+'%';
const SKILLS={
 lance:{cls:'gunner',name:'Spike Driver',lvl:1,cost:22,cd:1.1,text:r=>`Fire a steel spike through every machine in line and up to ${2+r} blocks. ${round((2+.5*r)*100)}% damage. Tears limbs.`},
 dump:{cls:'gunner',name:'Empty the Mag',lvl:2,cost:26,cd:9,text:r=>`For ${(1.1+.15*r).toFixed(1)} seconds every gun you carry fires three times as fast and uses no rounds. They are full when it stops.`},
 turret:{cls:'gunner',name:'Sentry',lvl:3,cost:34,cd:14,text:r=>`Set down a gun on three legs. For ${12+2*r} seconds it shoots the nearest machine, ${round((.4+.1*r)*100)}% damage a round.`},
 mortar:{cls:'gunner',name:'Shell Mortar',lvl:5,cost:32,cd:3.5,text:r=>`Lob a heavy shell that bursts for ${round((2.8+.7*r)*100)}% damage and opens walls.`},
 dashcut:{cls:'blade',name:'Through Cut',lvl:1,cost:18,cd:2.6,text:r=>`Go straight through everything in front of you. The cuts open a moment later, ${round((2.2+.5*r)*100)}% damage each. Nothing can touch you on the way.`},
 hurlblade:{cls:'blade',name:'Let Go',lvl:2,cost:20,cd:5,text:r=>`Throw your weapon spinning. It cuts for ${round((.6+.15*r)*100)}% again and again on its way out and back. You fight with your fists until you catch it.`},
 whirl:{cls:'blade',name:'Meat Grinder',lvl:3,cost:30,cd:8,text:r=>`Spin for ${(1.3+.15*r).toFixed(1)} seconds and walk it through them. ${round((.75+.15*r)*100)}% damage, six times a second.`},
 over:{cls:'blade',name:'Berserk',lvl:6,cost:40,cd:16,text:r=>`For ${5+r} seconds: ${25+5*r}% more damage, faster attacks, faster legs, and kills heal you.`},
 drop:{cls:'tank',name:'Drop Hammer',lvl:1,cost:28,cd:3,text:r=>`Slam the ground: ${round((2.3+.6*r)*100)}% damage, stuns, and flattens blocks close by.`},
 rush:{cls:'tank',name:'Bull Rush',lvl:2,cost:24,cd:6,text:r=>`Put your shoulder down and run. You break blocks, carry machines with you and drive them into the first thing that holds, for ${round((1.6+.45*r)*100)}% damage and a stun.`},
 haul:{cls:'tank',name:'Haul',lvl:3,cost:20,cd:5,text:r=>`Pick up the nearest machine with one hand and throw it at the rest. ${round((2+.5*r)*100)}% damage to everyone involved. Nobody close? You tear a slab out of the floor instead.`},
 digin:{cls:'tank',name:'Dig In',lvl:5,cost:30,cd:18,text:r=>`For ${5+r} seconds you take 60% less damage, nothing moves you, and every machine around comes for you. Then all of what you soaked goes back out.`},
 // arc is a Conductor's right button. Anyone else who borrows it gets it as a skill
 arc:{cls:'mage',name:'Arc',lvl:1,cost:14,cd:.7,text:r=>isA('mage')?`Lightning leaves your hands for as long as you hold ${btnOf('shot')}: two bolts of ${pc_(RULES.bolt.dmg[0]+RULES.bolt.up[0]*r)}, then a heavy one of ${pc_(RULES.bolt.dmg[2]+RULES.bolt.up[2]*r)} that jumps to ${2+floor(r/2)} more. Water carries it. Hold ${btnOf('hit')} as well for Flashover: one strike out of the sky, ${pc_(RULES.flash.dmg+RULES.flash.up*r)}.`:`Lightning off your palm. ${pc_(1.7+.35*r)} damage, and it jumps to ${2+r} more. Water carries it.`},
 storm:{cls:'mage',name:'Thunderhead',lvl:1,cost:32,cd:7,text:r=>`Call a storm down where you aim. ${RULES.storm.n+r} strikes of ${pc_(RULES.storm.dmg+RULES.storm.up*r)} damage in ${RULES.storm.t} seconds, and it drifts after your aim. Every strike leaves a charge, and no shield stops one.`},
 vent:{cls:'mage',name:'Discharge',lvl:2,cost:22,cd:8,text:r=>`Let the field out and carry it with you for ${(RULES.field.t+RULES.field.tup*r).toFixed(1)} seconds. It throws machines back, then lashes the three nearest for ${pc_(RULES.field.dmg+RULES.field.up*r)} a second, charges them, and burns rounds out of the air.`},
 well:{cls:'mage',name:'Magnet',lvl:3,cost:26,cd:7,text:r=>`Throw a core that drags every machine in ${90+6*r} paces into one heap and swallows their rounds, then snaps shut for ${pc_(2.4+.6*r)} damage and a stun. A bolt into the heap reaches all of them.`},
 wire:{cls:'mage',name:'Rewire',lvl:5,cost:34,cd:14,text:r=>`Turn ${['a machine','two machines','three machines'][RULES.wire.n[r-1]-1]}. They fight for you for ${RULES.wire.t+RULES.wire.tup*r} seconds, then burn out and hit what stands next to them for ${pc_(RULES.wire.blast+RULES.wire.up*r)}. Bosses can't be turned.`},
 camo:{cls:'ghost',name:'Active Camo',lvl:1,cost:10,cd:1.4,text:r=>`Bend the light around you. Machines lose you and search the last place they saw you. It drains ${(9-.8*r).toFixed(1)} energy a second, more at a sprint. Your first hit out of it does ${round((2.5+.25*r)*100)}% damage. Press again to drop it.`},
 decoy:{cls:'ghost',name:'Stand-in',lvl:2,cost:22,cd:10,text:r=>`Leave a copy of yourself standing there. Machines go for it for 6 seconds or ${3+r} hits. When it goes, it takes their eyes with it.`},
 behind:{cls:'ghost',name:'Behind You',lvl:3,cost:24,cd:6,text:r=>`Be behind it. Then ${round((2.4+.5*r)*100)}% damage in its back.`},
 chaff:{cls:'ghost',name:'Chaff',lvl:5,cost:24,cd:12,text:r=>`Throw a can that fills the air with foil for ${5+r} seconds. Machines inside it are blind and can't shoot.`},
 skip:{cls:'runner',name:'Skip',lvl:1,cost:11,cd:.3,text:r=>`A blink of a dash, through machines and rounds. Cuts everything it passes for ${round((1+.25*r)*100)}%.`},
 pinball:{cls:'runner',name:'Pinball',lvl:2,cost:30,cd:8,text:r=>`Go from machine to machine, ${3+r} hits of ${round((1.5+.25*r)*100)}% damage. Nothing can touch you until it's over.`},
 trail:{cls:'runner',name:'Burn Line',lvl:3,cost:20,cd:9,text:r=>`For ${(4+.5*r).toFixed(1)} seconds you leave a live line on the floor behind you. ${round((.9+.25*r)*100)}% damage a second to whatever stands on it.`},
 slip:{cls:'runner',name:'Overclock',lvl:5,cost:32,cd:16,text:r=>`${(3.5+.5*r).toFixed(1)} seconds of focus that costs no stamina. Everything crawls except you.`}};
// Rigs from before there were classes keep these five on the bar
const OLDBAR=['lance','drop','vent','mortar','over'];
// ---- the classes. m = what the class does to your numbers, start = the parts a new rig comes in: [place on the rig, what, which] ----
const CLASSES={
 gunner:{name:'Gunner',role:'Ranged',c:'#c9a45c',skills:['lance','dump','turret','mortar'],perks:['quick','steady','barrel'],m:{gun:1.5,melee:.8},
  play:'Keep them at the end of your barrels.',up:'50% more gun damage, and you keep walking while you shoot',down:'20% less melee damage',
  rule:['Hot Reload','Shoot again, or press {load}, as the reload bar crosses the bright mark. The gun is full at once and that magazine hits 35% harder. You get one try.'],
  start:[['weapon2','weapon','smg'],['head','head','riveter'],['body','body','riveter'],['legs','leg','riveter']]},
 blade:{name:'Duelist',role:'Melee',c:'#d8d2bb',skills:['dashcut','hurlblade','whirl','over'],perks:['ripost','bleeder','longarm'],m:{melee:1.2,gun:.8},
  play:'Stay close, stay on the beat, never stop cutting.',up:'20% more melee damage',down:'20% less gun damage',
  rule:['Fury','Every swing that lands builds it, and one on the beat builds it twice as fast. Each point makes you 3% faster and 2% stronger. When it is full, finishers heal you. Stop hitting and it goes.'],
  start:[['weapon','weapon','blade'],['weapon2','weapon','blade'],['head','head','longblade'],['body','body','longblade'],['legs','leg','longblade']]},
 tank:{name:'Juggernaut',role:'Tank',c:'#b07a45',skills:['drop','rush','haul','digin'],perks:['plate','grudge','immov'],m:{hp:1.35,guard:.85,spd:.9},
  play:'Take it, then give it back.',up:'35% more health, 15% less damage, and no hit stops your swing',down:'10% slower',
  rule:['Payback','What you block is kept, and so is half of what gets through. Your next melee hit lets all of it out at once.'],
  start:[['weapon','weapon','hammer'],['head','head','bastion'],['body','body','bastion'],['legs','leg','bastion']]},
 mage:{name:'Conductor',role:'Tech mage',c:'#7fb2d6',base:'arc',skills:['storm','vent','well','wire'],perks:['cells','longarc','overload'],m:{pr:1.6,regen:1.6,skill:1.25,melee:.8,gun:.8},
  play:'Charge them up, then set them off.',up:'60% more energy, faster energy, 25% more skill damage',down:'20% less weapon damage',
  rule:['Charge','Lightning is free, just hold {shot}. It leaves a charge in what it hits. The third one blows them all and jumps to the two nearest. Your hands or a weapon set them off early and give you energy back.'],
  start:[['arm1','arm','conductor'],['arm2','arm','conductor'],['head','head','conductor'],['body','body','conductor'],['legs','leg','conductor']]},
 ghost:{name:'Ghost',role:'Stealth',c:'#8fa893',skills:['camo','decoy','behind','chaff'],perks:['soft','cold','clean'],m:{hp:.95},
  play:'Pick who dies first. They never see it.',up:'Machines notice you from half as far, unless you sprint',down:'5% less health',
  rule:['Blindside','Hit something in the back, or before it has seen you, for 60% more. A giant has no back: hit whatever it is not using.'],
  start:[['weapon','weapon','knife'],['weapon2','weapon','needle'],['head','head','shade'],['body','body','shade'],['legs','leg','shade']]},
 runner:{name:'Runner',role:'Speedster',c:'#d9785a',skills:['skip','pinball','trail','slip'],perks:['feet','wind','driveby'],m:{hp:.88,spd:1.15,roll:.5},
  play:'Never stand still. Speed is your armor, your battery and your weapon.',up:'15% faster, dodges cost half and have no wait between them',down:'12% less health',
  rule:['Momentum','Moving and hitting take you up three gears, standing still drops you out of them. First: swinging no longer slows you down. Second: your dodge cuts. Third: every hit lands twice. Dodge a blow at the last moment and you jump a gear, and that machine lies open.'],
  start:[['weapon','weapon','blade'],['weapon2','weapon','smg'],['head','head','hare'],['body','body','hare'],['legs','leg','hare']]}};
// How the class rules work out. hot: where the bright mark sits on the reload bar, how wide it is, what it is worth. fury: what a point gives, how long it holds. pay: share of a hit you keep, what it is worth going back, the most you can hold (of your health)
// bolt: a Conductor's right button. Three to a string: one from each hand, then a fat one from both, or all three from the free hand when the other holds something. every = seconds to the next, wind = the hand going back first, dmg + up for each point in Arc, jump = how many more it reaches, fall = what is left after a jump, gain = energy back, slow = how you walk meanwhile
const RULES={bolt:{every:[.42,.42,.68],wind:[.07,.07,.24],dmg:[.64,.64,1.4],up:[.12,.12,.24],range:165,cone:.6,jump:[1,1,3],reach:84,fall:.8,gain:[1.5,1.5,3],slow:.6},
 // the two ways of Arc. rapid: seconds between bolts at the start and once it runs, up_ = seconds until it does, charge = every nth one leaves a charge. power: t = seconds to fill, dmg = with nothing in it and with all of it, least = the least a click gathers, rest = the wait after a full one
 rapid:{every:[.24,.11],up_:1.3,range:145,dmg:.25,up:.055,charge:3,gain:.5,slow:.72},power:{t:1.05,dmg:[.45,3],up:.6,range:200,least:.16,rest:.5,slow:.42,over:1.3,drain:22,far:170,boost:.8},
 hot:{at:.5,w:.17,dmg:1.35},fury:{max:10,rate:.03,dmg:.02,hold:2.6,heal:.04},pay:{take:.5,give:1.7,cap:.5,r:44},
 // charge: what a Conductor leaves in a machine. t = how long it stays, dmg = for each one in there, max = this many go off by themselves, fuse seconds later. r, to = how far it jumps and to how many. gain = energy back for a hit by hand, gap = at most this often
 charge:{t:6,dmg:.6,r:78,to:2,gain:4,gap:.3,max:3,fuse:.13},
 // flash: both buttons, a Conductor's power attack. wait = how long both have to be down (a quick left click while you hold the right one is still a punch), hit = when it comes down, t = the whole move, r = how wide
 flash:{wait:.16,hit:.62,t:1.04,dmg:2.6,up:.35,r:32,range:170,stun:.9,kb:210,sta:16,slow:.35,demo:6},
 // storm: strikes over so many seconds, r = round what spot, v = how fast it drifts after your aim. field: every so often it lashes the n nearest, shot = at most one round out of the air every so many seconds
 storm:{t:2.6,n:6,r:26,v:58,hit:13,dmg:.8,up:.12,range:160},field:{t:4,tup:.4,r:44,rup:3,every:.45,n:3,dmg:.9,up:.3,shot:.1},
 wire:{n:[1,1,2,2,3],near:90,t:8,tup:2,blast:2,up:.5,r:48},
 blind:1.6,
 // mom: seconds of moving until it is full, of standing until it is gone, what a dodge, a hit and a clean miss add. at = where the three gears begin, foot = how fast you still walk in a swing, drive = what a dodge cuts for, echo = what the second hit is worth
 mom:{up:3.2,down:1.3,dash:.1,hit:.035,miss:.34,at:[.3,.62,.92],spd:.35,dmg:.16,foot:.9,drive:.8,echo:.4},dig:{soak:.6,give:1.8,r:66},turned:1.9};
// ---- levels. Every level gives you a bit of the first six stats by itself (own), points to put into stats where you like, and one point for a skill or an upgrade ----
// pt = what one stat point adds. The first `soft` points in a stat count in full, the ones after that count half
const LEVEL={points:2,soft:15};
const STATS={
 hp:{name:'Health',own:14,pt:.04,text:'How much you can take'},
 en:{name:'Energy',own:3,pt:5,text:'Runs your skills. Refills faster too'},
 sta:{name:'Stamina',own:2,pt:5,text:'Swings, dodges and parries. Refills faster too'},
 dmg:{name:'Damage',own:.01,pt:.01,text:'Everything you hit with'}, // was .03 and .03: damage grew 3% a level for free and 3% a point on top of gear, so you outgrew the machines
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
 last:{name:"Dead Man's Switch",lvl:8,text:r=>`A blow that would scrap you leaves you standing with ${15+5*r}% of your health. Takes ${120-30*r} seconds to reset`},
 // three for each class. They come back as points when you change class
 quick:{cls:'gunner',name:'Quick Hands',lvl:1,text:r=>`The bright mark on a reload is ${30*r}% wider`},
 steady:{cls:'gunner',name:'Steady',lvl:2,text:r=>`Shooting takes ${18*r}% less stamina and kicks ${20*r}% less`},
 barrel:{cls:'gunner',name:'Long Barrel',lvl:4,text:r=>`Rounds fly ${15*r}% further and go through ${r} more machine${r>1?'s':''}`},
 ripost:{cls:'blade',name:'Riposte',lvl:1,text:r=>`The first swing out of a dodge or a parry hits ${20*r}% harder`},
 bleeder:{cls:'blade',name:'Bleeder',lvl:2,text:r=>`Finishers leave a wound that keeps running for ${15*r}% of the hit`},
 longarm:{cls:'blade',name:'Long Arms',lvl:4,text:r=>`Everything you swing reaches ${6*r}% further`},
 plate:{cls:'tank',name:'Thick Plate',lvl:1,text:r=>`${5*r}% less damage from everything`},
 grudge:{cls:'tank',name:'Long Memory',lvl:2,text:r=>`Payback gives back ${25*r}% more`},
 immov:{cls:'tank',name:'Immovable',lvl:4,text:r=>`Blocking costs ${18*r}% less stamina`},
 cells:{cls:'mage',name:'Deep Cells',lvl:1,text:r=>`Energy comes back ${15*r}% faster`},
 longarc:{cls:'mage',name:'Long Arc',lvl:2,text:r=>`Arcs and charges jump to ${r} more machine${r>1?'s':''}`},
 overload:{cls:'mage',name:'Overload',lvl:4,text:r=>`A charge that goes off hits ${30*r}% harder`},
 soft:{cls:'ghost',name:'Soft Steps',lvl:1,text:r=>`Camo drains ${15*r}% slower`},
 cold:{cls:'ghost',name:'Cold Blood',lvl:2,text:r=>`Blindside hits do ${15*r}% more`},
 clean:{cls:'ghost',name:'Clean Getaway',lvl:4,text:r=>`Scrap something with a blindside hit and you get ${8*r} energy back`},
 feet:{cls:'runner',name:'Light Feet',lvl:1,text:r=>`Momentum drains ${25*r}% slower`},
 wind:{cls:'runner',name:'Tailwind',lvl:2,text:r=>`Full momentum makes you ${5*r}% faster still`},
 driveby:{cls:'runner',name:'Drive-by',lvl:4,text:r=>`Your dodge cuts for ${50*r}% more in second gear and up`}};
// The pace of a fight. tempo = speed of enemy wind-ups and recoveries, crowd = share of machines per room, roll = one dodge, sta = your stamina.
const PACE={tempo:.68,foe:.85,hero:70,crowd:.7,attackers:2,roll:{t:.3,v:195,safe:.24,cost:26,wait:.62},sta:{max:100,regen:42,rest:.55},punish:1.35,kit:.95,xp:.5};
// Parry: win = seconds the guard is live, t = the whole move, arc = how far to each side it covers. stun = how long a parried machine lies open, punish = extra damage while it does.
// boss = parries it takes to knock a boss off balance, daze = for how long. shot = damage of a returned round, as a share of yours.
const PARRY={win:.24,t:.5,cost:15,back:12,arc:1.75,stun:1.5,punish:1.5,boss:3,daze:2.4,shot:2,shotBoss:.7,
 beat:.5,reel:.55,           // seconds: your follow-through, and how long they are thrown open
 odds:.28,most:4,gap:2.6};   // impact frames: the chance on any one parry, never more than this many without, and the shortest wait between two
// Power attack: both mouse buttons while you carry nothing that shoots. Everything multiplies the weapon's own numbers. hit = how far into the swing it lands, poise = from when a hit no longer stops it.
const POWER={time:2.1,hit:.6,dmg:3.4,reach:1.28,arc:.75,step:2,sta:2,demo:2.6,kb:2.2,stun:.9,stop:1.9,poise:.24,moves:{spear:'lunge'}};
// The Bulwark's shield: soak = share of a blow it stops, arc = how far round it reaches, hits = plain blows before it is knocked aside (a heavy one does it at once), mend = seconds of peace before it forgets them, open = how long it hangs aside, turn = how fast it can follow you round.
const GAIT={hold:.13,turn:.1,swap:.6}; // seconds: how long a machine is still seen walking after a step, how long it has to face another way before its body turns, and the least time between two changes of whose turn it is to attack
const SHIELD={soak:.7,arc:.9,hits:3,mend:3.5,open:1.7,turn:.028},SLABS={soak:[0,.5,.7,.85,.85],arc:1.15,hits:4,mend:4,open:2.1,turn:.024}; // a Bastion's four plates: soak = how much of a blow they eat with that many left
// The machines that fight the way your classes do. Seconds, pixels, and shares of a normal blow
// The pen: he is as strong as you are on the day. t = seconds of your own damage he can take (bolt, gun = what lightning and guns come to next to a blade), hit = the share of your health a clean blow costs, brisk = how much of your speed he picks up
const SPAR={t:24,bolt:3.4,gun:.55,hit:.16,brisk:[.9,1.3]};
const RIVAL={
 // keeps this near and this far. cast = arm up for the first bolt, again = for the next, fuse = how long the circle is on the floor, lead = how far ahead of you each bolt aims (1 = where you will be). tie = the line it feeds the others through
 conductor:{near:76,far:146,cast:.62,again:.34,r:19,fuse:1.05,hit:1.3,lead:[0,1,.5],gap:[2.3,3.3],tie:{every:6.5,t:4.5,r:125,n:2,soak:.5,haste:1.25}},
 // ring = how far off it walks round you, shown = seconds you can see it after it struck or was hit, patience = after this long it comes from the front as well, lit = your headlamp shows it: half the angle, how far
 shade:{ring:56,draw:.38,v:350,stop:20,shown:1.5,patience:5,lit:[.6,135]},
 bastion:{wind:.85,rest:1.5,shut:1.3,hit:1.5}, // rest = how long it stands open after a blow, shut = how long it hides before the next
 mower:{whirl:.95,v:62,dizzy:1.05,hook:[37,57],every:5,pull:270,next:.36},
 headsman:{wind:.95,next:.44,hit:1.45}};
// Rooms with a plan: who turns up together. z = the stages it can happen in
const SQUADS=[
 {z:['yards'],who:['hound','hare']},{z:['yards'],who:['welder','riveter','welder','tick']},{z:['yards'],who:['headsman','longblade']},{z:['yards'],who:['shade','riveter']},
 {z:['halls'],who:['conductor','twinblade','longblade']},{z:['halls'],who:['mower','hare','hound']},{z:['halls','shaft'],who:['shade','shade','welder']},{z:['halls'],who:['bulwark','riveter','whitehare']},{z:['halls','shaft'],who:['headsman','mower']},{z:['halls'],who:['mule','bulwark','tick']},
 {z:['shaft'],who:['bastion','whitehare','riveter']},{z:['shaft'],who:['conductor','bastion','twinblade']},{z:['shaft'],who:['conductor','headsman','headsman']},{z:['shaft'],who:['mower','mower','shade']},{z:['shaft'],who:['mule','bastion','kettle']},{z:['shaft'],who:['hound','hound','shade']},
 {z:['city'],who:['drag','crawler','crawler']},{z:['city'],who:['pillar','neck']},{z:['city'],who:['twoup','sac']},{z:['city'],who:['bloom','bloom','drag']},{z:['city'],who:['neck','neck','sac']},{z:['city'],who:['twoup','bloom','crawler']},{z:['city'],who:['conductor','pillar']}];
// Guard: keep holding parry. soak = share of a blow it stops, blast = the same for explosions, sta = stamina each point of damage costs you, slow = walking speed, jolt = how long a blow shoves you, broke = seconds you reel when stamina runs out.
const GUARD={soak:.88,blast:.5,sta:.9,slow:.42,regen:.3,jolt:.2,broke:.9};
// Sprint: hold Shift, or keep holding dodge. spd = times walking speed, sta = stamina a second, min = what you need to start
const SLIDE={go:22,stop:17}; // how fast it gets up to speed, and how fast it runs out of it
const SPRINT={spd:1.62,sta:17,min:12,again:34};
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
const HARD={guns:1.15,hp:2.5,dmg:2.75,boss:5.5,shift:WAY.length*4,behind:.22,brace:{hold:4,free:.08,bite:20},heave:{hold:6,free:.06,bite:45}};   // difficulty: machine hull, machine damage, boss hull. ramp eases the first two zones in
const MAXRANK=5,KITS=3;let INV=100; // INV = how much the pack holds; the pack settings (ui.js) can lift it

// Deepwell's dive, in seconds: going down, the first trip, the trips after it, stopped under you, standing in the open, the rest at the end. spd = pixels a second under the floor
const DIVE={down:.6,quick:.38,long:1.25,short:.8,aim:.62,up:1.05,rest:1.9,spd:125};

const JOBS=[
 {id:'smash',text:'Clear blocks',need:160},{id:'scald',text:'Scrap machines with shocks or blasts',need:8},
 {id:'elite',text:'Scrap marked machines',need:3},{id:'limbs',text:'Take machines apart',need:10},{id:'vault',text:'Dig into a sealed vault',need:1},{id:'arena',text:'Clear the open floor',need:1}];
const RADIO={
 train:'Hear that horn? One line down there still runs, and nobody drives it. Red rails mean get off the rails.',
 water:'Water carries it. Everything standing in there just found out.',
 lava:'Get out of that. Your plate melts at nine hundred and that is hotter.',
 fuel:'Tank car. Run.',
 yards:'Oda here. The Yards went quiet nine days ago and the machines kept working. There is a yellow door at the far end of it. Get to the door.',
 halls:'Generator Halls. Governor is still up, and it is still governing. Mind the shields. They drop when the machine swings, and one heavy hit knocks them aside.',
 shaft:'That is the Shaft under you. Everything we run starts here. Go and switch it off.',
 city:'Concession Nine. It is the last place where the air was kept out. You never asked me if it held. Everybody else does. The trams are late and the queue is moving. The yellow door is at the far end, past the big square. Watch your feet, or don\'t. They did ask us not to look down.',
 trod1:'That was somebody.',trod25:'Twenty five. I am only saying the number. There used to be a book for it.',trod100:'A hundred. We always told them it would be quick.',
 flesh:'I don\'t know what that is on them. It was never on the drawings. Something in there did not stop when it was full.',
 sac:'Look up. Shoot one down and it lands on its face. Leave it and it lands on yours.',
 pillar:'That hand is the only door it has. Go round it.',
 twoup:'It has no behind. They never could agree on one.',
 neck:'It only wants a closer look at you. The neck is quick and the feet are not. Knock the head aside and step in.',
 bloom:'It is opening. Do not be there when it does.',
 drag:'Still clocking in, that one. The big arm is what hurts. Take it off.',
 crawler:'Count the arms. Some of those I signed for.',
 gantry:'That was only the foreman. The thing it was foreman of has just started walking. Go for the legs.',
 row:'That was the drill. This is the row behind it. Thirteen, by the sound, and it is counting. Break it in the middle and you will have two of them. Take it from the end.',
 choir:'Governor is off and the lights are still on. Something under that floor is drawing more power than the whole hall. It is singing.',
 core:'It is down and it is open. Whatever is lit up in there, take it out by hand. Then come home.',
 pipe:'Live cables run in the walls. Cut one and stand by it: your battery fills, and they fry.',
 rip:'They bleed. Nobody signed off on that. If one is hurt or stunned, get your hands on it and pull. Arms still work after.',
 fist:'Bare hands, then. Hit again as each blow lands and the next one flows out of it. Left hand, right hand, your call.',
 bolt:'Power runs through those arms. Hold {shot} and it comes out by itself. Hold {hit} as well and it comes down from above.',
 combo:'Hit again right as a blow lands and the next one flows out of it. The other button takes it somewhere else. The Combos page has the list.',
 focus:'When they crowd you, breathe. {foc} slows everything down except you. Swing all you like while it lasts. It runs on your stamina, nothing else does.',
 cut:'That one is finished. Slow it down and take it apart properly. The lit core is worth having.',
 vault:'Survey has a sealed room with no door on your map. So go and make it one.',

 dark:'There go the lamps. They had us keep a list of what comes out when the lamps go. It was a short list.',spill:'Stay on the grating. The cable has been trying to reach that water for years.',burn:'It throws things. Keep moving and keep to the plates.',sort:'Everything on those belts ends up in the same place. Mind which way your feet are going.',fall:'That roof is only there out of habit. Run.',crane:'It is still loading. Nobody ever told it the last train had gone. Break what it carries, or break what it stands on.',
 low:'Battery is low. Find a cable or give it a second.',
 win:'It stopped. Listen to that. Come home, or go round again: the deeper shift pays better.'};
