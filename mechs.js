// ===== MECHS: a living body (muscle, bone, blood) strapped into weathered armour plates. Change a spec to change the machine =====
// ramp = [edge light, plate, shade, deep]
const RAMP={ash:['#aaa390','#7f7969','#545045','#302e29'],steel:['#a3a59b','#7b7e75','#565950','#383b34'],olive:['#8b8c71','#686a52','#484a39','#2f3126'],tan:['#a69a80','#80755e','#5a5140','#3b352a'],dark:['#62655f','#474a46','#313431','#212321'],sea:['#5f7d78','#40595a','#2a3d3f','#1b2829'],soot:['#54585c','#3a3d41','#27292c','#191a1d'],rust:['#94614a','#714735','#4d3026','#331f19'],slate:['#83898b','#5f6567','#43484b','#2d3133'],bone:['#bab6a4','#969281','#6b685b','#45433a'],flask:['#b3b9b4','#878f8c','#5c6462','#3b4140'],haz:['#b8924a','#8f6d33','#614a24','#3f3018'],pearl:['#cfcdc4','#a9a79f','#777670','#4a4a46'],matte:['#6e716e','#474a48','#2f3231','#1d1f1e'],joint:['#5a5b57','#33342f','#232420','#171815'],pale:['#c4c1b4','#98958a','#6a685f','#434139'],plum:['#837888','#5f5366','#433a49','#2a232f'],orange:['#c07f49','#98572c','#6a3a1e','#412312'],red:['#a34a3c','#75302a','#4e201d','#301313'],bBlue:['#7f9de0','#3f5fb8','#2b4286','#1b2a57'],bTeal:['#7fc9c6','#349a99','#24706f','#164746'],bRed:['#e88a72','#c23a2a','#86251c','#521511'],bGreen:['#86c691','#3f8f51','#2b663a','#1a4024'],flesh:['#94513f','#6a332b','#481f1c','#2b1110']};
const BLOOD=['#8f1d1a','#6d1213','#a92a22','#4c0c0e'];
const LINE='#151610',RUST=['#7b452c','#5e3422','#93583a'];
const deep=r=>[r[1],r[2],r[3],r[3]];
const midHex=(a,b)=>'#'+[1,3,5].map(i=>round((parseInt(a.slice(i,i+2),16)+parseInt(b.slice(i,i+2),16))/2).toString(16).padStart(2,'0')).join(''),half=r=>[midHex(r[0],r[1]),midHex(r[1],r[2]),midHex(r[2],r[3]),r[3]],mix_=(a,b,u)=>a+(b-a)*u;
// Legs have to be seen against a dark floor and against each other, whatever paint they wear. The outline is 21 of 255 bright, so no plate on a leg gets near that. LEGLO = the least brightness of edge, plate, shade and deep,
// for the nearer leg and for the one further away
const LEGLO=[[104,72,54,44],[82,60,50,42]],LEGR=[new Map,new Map],legRamp=(r,far)=>{const M=LEGR[far];let v=M.get(r);if(!v)M.set(r,v=(far?half(r):r).map((c,i)=>{const n=parseInt(c.slice(1),16),q=[n>>16,n>>8&255,n&255],up=max(0,LEGLO[far][i]-(q[0]*.3+q[1]*.59+q[2]*.11));return'#'+q.map(k=>min(255,round(k+up)).toString(16).padStart(2,'0')).join('')}));return v},dusk=r=>legRamp(r,1);
// W shoulder half-width, tw/th torso, ll/lw leg length and width, sw/sh shoulder plate, al/aw arm, fw = forearm, hw/hh head (taken from the picture of the head)
// sz = how big a frame its parts want: -2 is the smallest, 0 yours, 4 a boss
// main = plate, jt = joints and hands, bl = what glows in its weapon. arm = what an arm ends in, wp / wp2 = what it holds
// Then its shapes (shapes.js): hd head, ch chest, wst waist, hp hips, pd shoulders, fa forearms, lg legs, pack = what it carries on its back
const MECH={
 hero:{tw:9,th:7,ll:17,lw:3,W:6,sw:5,sh:3,al:13,aw:3,fw:4,main:'pearl',jt:'joint',eye:'#e04a2c',hd:'slit',pack:'plug'},
 welder:{tw:10,th:7,ll:16,lw:3,W:6,sw:5,sh:3,al:14,aw:3,fw:4,main:'matte',jt:'red',eye:'#4fbf6a',bl:'bGreen',arm:'blade',hd:'mask',ch:'patched',hp:'belt',pd:'bottles',fa:'bottle',lg:'turned',pack:'plug'},
 riveter:{sz:-0.5,tw:8,th:7,ll:17,lw:3,W:5,sw:4,sh:2,al:12,aw:2,fw:3,main:'olive',jt:'pale',eye:'#e08a34',hd:'vents',ch:'bandolier',hp:'belt',pd:'mast',fa:'drum',lg:'boxed',pack:'box'},
 breacher:{sz:2.4,tw:16,th:11,ll:15,lw:5,W:11,sw:7,sh:4,al:16,aw:4,fw:6,main:'matte',jt:'pale',eye:'#d9502e',bl:'bRed',low:1,arm:'ram',hd:'bolt',ch:'plow',wst:'full',hp:'skirt',pd:'flare',fa:'gauntlet',lg:'pillar',pack:'box'},
 kettle:{sz:-2,tw:8,th:6,ll:12,lw:3,W:4,sw:3,sh:2,al:10,aw:2,fw:2,main:'matte',jt:'pale',eye:'#f0a24a',bl:'orange',arm:'claw',hd:'lantern',ch:'cage',wst:'bare',hp:'belt',pd:'none',fa:'stick',lg:'stick',pack:'sac'},
 bulwark:{sz:1.4,tw:12,th:9,ll:16,lw:4,W:8,sw:6,sh:4,al:13,aw:3,fw:5,main:'slate',jt:'pale',eye:'#4fbf6a',bl:'bGreen',arm:'fist',hd:'bunker',ch:'gate',wst:'full',hp:'box',pd:'pylon',fa:'ward',lg:'greave',pack:'wall'},
 longblade:{tw:10,th:8,ll:17,lw:3,W:6,sw:5,sh:3,al:14,aw:3,fw:4,main:'bone',jt:'joint',eye:'#4a78e0',bl:'bBlue',wp:'blade',hd:'barbute',ch:'gorget',hp:'belt',pd:'ball',fa:'kite',lg:'lancet',pack:'sheath'},
 twinblade:{tw:8,th:8,ll:20,lw:3,W:5,sw:4,sh:4,al:13,aw:2,fw:3,main:'plum',jt:'joint',eye:'#3fb5b5',bl:'bTeal',wp:'blade',wp2:'blade',hd:'beak',ch:'corset',wst:'cord',hp:'bow',pd:'lames',fa:'backblade',lg:'bladed',pack:'sheaths'},
 hare:{sz:-1,tw:8,th:7,ll:17,lw:3,W:5,sw:4,sh:3,al:13,aw:3,fw:4,main:'matte',jt:'pale',eye:'#e8452e',bl:'bRed',wp:'blade',hd:'hare',ch:'keel',hp:'tails',pd:'dart',fa:'runner',lg:'sprung',pack:'fins'},
 whitehare:{sz:-1,tw:7,th:7,ll:18,lw:3,W:5,sw:4,sh:3,al:13,aw:2,fw:3,main:'pearl',jt:'joint',eye:'#e8452e',bl:'bRed',wp:'pistol',hd:'hare2',ch:'ruff',wst:'bare',hp:'bell',pd:'feathers',fa:'sleeve',lg:'hakama',pack:'ribbons'},
 headsman:{sz:0.4,tw:10,th:8,ll:17,lw:3,W:6,sw:5,sh:3,al:14,aw:3,fw:4,main:'dark',jt:'joint',eye:'#e08a34',bl:'orange',wp:'cleaver',hd:'cap',ch:'collar',hp:'pouch',pd:'mantle',fa:'shackle',lg:'shackled',pack:'box'},
 mower:{tw:8,th:8,ll:20,lw:3,W:5,sw:4,sh:3,al:15,aw:3,fw:3,main:'sea',jt:'joint',eye:'#d9502e',bl:'bRed',wp:'reaper',hd:'prong',ch:'hollow',wst:'cord',hp:'bones',pd:'horn',fa:'hook',lg:'stilt',pack:'beam'},
 bastion:{sz:1,tw:10,th:8,ll:17,lw:4,W:7,sw:5,sh:3,al:13,aw:3,fw:4,main:'matte',jt:'steel',eye:'#e08a34',bl:'orange',arm:'fist',hd:'notch',ch:'cask',wst:'full',hp:'skirt',pd:'tower',fa:'turret',lg:'bastion',pack:'block'},
 conductor:{tw:10,th:8,ll:18,lw:3,W:7,sw:5,sh:3,al:14,aw:3,fw:3,main:'slate',jt:'joint',eye:'#7fc9c6',bl:'bTeal',arm:'palm',hd:'tower',ch:'column',hp:'box',pd:'insulator',fa:'coils',lg:'insulated',pack:'rod'},
 shade:{sz:-1,tw:7,th:7,ll:17,lw:3,W:5,sw:4,sh:3,al:13,aw:2,fw:3,main:'soot',jt:'dark',eye:'#4a78e0',bl:'bBlue',wp:'knife',hd:'cat',ch:'shroud',wst:'bare',hp:'tails',pd:'rag',fa:'wrap',lg:'ragged',pack:'plug'},
 // no body like yours. This is what their parts look like on you; b is the machine itself, drawn in beasts.js: z = how high its hips ride, L = hips to shoulders, w = half the gap between its legs, room = [width, height, how much of that is below its feet], long = how far it reaches from its middle
 tick:{sz:-2,tw:8,th:6,ll:13,lw:2,W:4,sw:3,sh:2,al:11,aw:2,fw:2,main:'matte',jt:'pale',eye:'#e08a34',bl:'orange',arm:'claw',hd:'lens2',ch:'thorax',wst:'bare',hp:'belt',pd:'shell',fa:'pincer',lg:'spurred',pack:'shell',b:{kind:'tick',z:7.5,room:[46,38,15],long:9}},
 drone:{sz:-1.5,tw:8,th:7,ll:15,lw:3,W:5,sw:4,sh:3,al:12,aw:2,fw:3,main:'slate',jt:'dark',eye:'#e08a34',bl:'orange',hd:'insul',ch:'harness',wst:'cord',hp:'coil',pd:'reel',fa:'spool',lg:'spiked',pack:'reel',b:{kind:'lineman',z:13,room:[46,48,18],long:9}},
 hound:{sz:-.5,tw:9,th:7,ll:18,lw:3,W:5,sw:4,sh:3,al:13,aw:2,fw:3,main:'dark',jt:'pale',eye:'#e8452e',bl:'bRed',arm:'claw',hd:'hound',ch:'brisket',wst:'bare',hp:'bones',pd:'quills',fa:'thorns',lg:'digit',pack:'spines',b:{kind:'hound',z:13,L:16,w:3.2,lie:3,room:[64,62,20],long:15}},
 mule:{sz:1,tw:12,th:9,ll:15,lw:4,W:8,sw:6,sh:4,al:13,aw:3,fw:5,main:'tan',jt:'dark',eye:'#f0a24a',bl:'orange',arm:'ram',hd:'mule',ch:'saddle',wst:'full',hp:'box',pd:'crate',fa:'crate',lg:'hoofed',pack:'load',b:{kind:'mule',z:12,L:15,w:4,lie:5,room:[60,60,18],long:14}},
 foreman:{sz:4,w:96,h:78,tw:26,th:17,ll:26,lw:8,W:17,sw:16,sh:8,al:29,aw:6,fw:11,hw:11,hh:12,main:'matte',jt:'haz',eye:'#e0532e',low:1,pack:'stacks',arm:'ram',slit:1,big:1,hs:'foremans',hd:'foreman',ch:'grille',wst:'full',hp:'skirt',pd:'stack',fa:'piston',lg:'ram'},
 governor:{sz:3,w:92,h:84,tw:18,th:15,ll:24,lw:0,W:13,sw:12,sh:6,al:30,aw:4,fw:7,hw:10,hh:15,main:'pearl',jt:'joint',eye:'#e04a2c',pack:'nimbus',arm:'gun',slit:3,big:1,hs:'governors',hd:'governor',ch:'stole',wst:'cord',hp:'coat',pd:'wings',fa:'lances',lg:'slim'},
 deepwell:{sz:4,w:106,h:80,tw:30,th:19,ll:24,lw:9,W:20,sw:18,sh:9,al:29,aw:7,fw:11,hw:13,hh:13,main:'rust',jt:'pale',eye:'#e8862e',low:1,pack:'derrick',arm:'drill',slit:2,big:1,hr:'steel',hs:'deepwells',hd:'deepwell',hb:'deepbit',ch:'hull',wst:'full',hp:'skirt',pd:'cone',fa:'auger',lg:'wheel'}};
// a Burster wears no plate: the joint lies open, a small cap on a ball, held to the chest by a band of muscle
PADS.none=(B,{x,y,w,h,s,C,z})=>{const d=max(3,round(w*.8))+z,X=x+w/2;B.R(s>0?X-d*.5-2*z:X-d*.5,y+h*.3,d+2*z,2*z,RAMP.joint,{clean:1});B.F(X,y-z*.4,d,d,[.6,1,1,.7],C);B.dot(X,y+d*.55,RAMP.joint[2])};
// what you were issued, as a machine of its own, so it comes in three builds like the rest
MECH.own={...MECH.hero,ch:'crop',wst:'one',hp:'belt',pd:'wedge',fa:'plain',lg:'plain'};
// how big a picture a body needs, and how big its head is
const coreOf=(C=>c=>C[c]||(C[c]=shadesOf(c)[0]))({}); // the bright spot in an eye: the eye's own color, a little lighter
const roomFor=o=>{if(!o.big){const f=faceOf(o.hd);o.hw=f.w;o.hh=f.h;o.h=o.ll+o.th+o.hh+8;o.w=2*(o.W+o.sw+7)}else{const f=faceOf(o.hb||o.hd);o.hw=f.w;o.hh=f.h}return o};
for(const k in MECH)roomFor(MECH[k]);
// Every kind comes off the line in three builds: ~s is a light one, ~b a heavy one. The parts you take off it are as light or as heavy as it was
// A head is always drawn at the size it was made in: stretched by a pixel or two it sits crooked
const BUILD={s:{k:.86,sz:-1,n:'Light',hp:.8,spd:1.12,dmg:.9,str:.93,rt:1.08},b:{k:1.17,sz:1,n:'Heavy',hp:1.3,spd:.9,dmg:1.12,str:1.1,rt:.93},g:{k:1.42,sz:2,n:'Huge',hp:1.3,spd:.86,dmg:1.12,str:1.1,rt:.93}}; // ~g: only the ones with a name are this big
const threeBuilds=k=>{for(const b in BUILD){const o=MECH[k],B=BUILD[b],q=MECH[k+'~'+b]={...o,sz:(o.sz||0)+B.sz};for(const n of['tw','th','ll','W','al','sw','sh'])q[n]=max(2,round(o[n]*B.k));if(B.sz>0){q.lw++;q.fw++;q.aw=min(4,o.aw+1)}else q.fw=max(2,o.fw-1);if(o.b)q.b={...o.b,k:B.k};roomFor(q)}};
for(const k of Object.keys(MECH))if(k!=='hero'&&!MECH[k].big)threeBuilds(k);
// GUISES = every machine whose shapes you can wear. guise(f, w) = the shapes of w in the size of the part f. A boss's shapes come in everybody's size, and a boss's part takes the heavy build of the others
const GUISES=['own',...Object.keys(MECH).filter(k=>k!=='hero'&&k!=='own'&&!k.includes('~'))],GUISED={},sizeOf=f=>MECH[f]?.big?'~b':(/~[sb]/.exec(f||'')||[''])[0];
function guise(f,w){if(!GUISES.includes(w))return MECH[f];const z=sizeOf(f),q=MECH[w];if(!q.big)return MECH[w+z];if(MECH[f]?.big)return q;
 return GUISED[w+z]||(GUISED[w+z]={...MECH['own'+z],...Object.fromEntries(['hd','ch','wst','hp','pd','fa','lg','pack','main','eye','bl'].map(n=>[n,q[n]])),...q.hs?{hd:q.hs}:{}})}
// marked machines wear their own colours, so you can pick them out of a crowd
const markedOnes=k=>{MECH[k+'+fast']={...MECH[k],main:'orange',jt:'joint',eye:'#4fbf6a',bl:'bGreen'};MECH[k+'+volatile']={...MECH[k],main:'plum',jt:'joint',eye:'#3fb5b5',bl:'bTeal'};MECH[k+'+plated']={...MECH[k],main:'pearl',jt:'joint',eye:'#4a78e0',bl:'bBlue'}};
for(const k of Object.keys(MECH))if(k!=='hero'&&!MECH[k].big)markedOnes(k);
const STAND='s',WALK=12,mechCache={};
// A frame is a short code: w0-11 walk, r0-11 charge, i0-3 idle, a0-3 wind-up, h0-2 strike, p0-2 / q0-1 one-arm wind-up / punch, g0-2 parry, k0-1 parried, x flinch, s stand.
// b = numbers instead of a name (crouch, lean, shoulders, then both feet), for the poses in pose.js.
// "w3/h0" keeps the legs of one and takes the body of the other.
function pose(f){const P={ph:-1,ln:0,cr:0,b:0,L:0,R:0,amp:1};for(const q of f.split('/')){const n=+q.slice(1),c=q[0],t=(n+1)/4;
  if(c==='b'){const v=q.slice(1).split('.').map(Number);P.cr=v[0]/2;P.ln=v[1]/2;P.tw=v[2]/6;if(v.length>3&&P.ph<0)P.ft=v.slice(3);continue}
  if(c==='z'){P.sw=1;continue}
  if(c==='w'){P.ph=n/WALK;P.b=1-abs(cos(P.ph*PI*2));P.ln=1}
  else if(c==='r'){P.ph=n/WALK;P.b=1.6*(1-abs(cos(P.ph*PI*2)));P.ln=4;P.cr=1;P.amp=1.5;P.L=P.R=.5}
  else if(c==='i')P.b=n>1?.6:0;
  else if(c==='a'){P.cr=2.4*t;P.ln=-2.6*t;P.L=P.R=t}
  else if(c==='h'){P.cr=[3,2.4,1][n];P.ln=[4.5,3.4,1.4][n];P.L=P.R=n<2?-1:0}
  else if(c==='p'){P.cr=1+n*.5;P.ln=-1-n;P.L=(n+1)/3;P.R=.4}
  else if(c==='q'){P.cr=2;P.ln=4-n;P.L=.5;P.R=0;P.reach=1}
  else if(c==='g'){P.cr=[4,3.4,.4][n];P.ln=[-1.6,1.8,-1.8][n]}
  else if(c==='k'){P.cr=[0,1.8][n];P.ln=[-6,-4.4][n];P.L=P.R=[1,.8][n]}
  else if(c==='x'){P.ln=-3.4;P.cr=1.4;P.L=P.R=.4}}return P}
// joint positions shared by the drawn body and by anything the machine holds
function skel(k,dir,f){const o=MECH[k],z=o.big?2:1,P=pose(f),h=o.h+6,by=h-2,cr=round(P.cr*z),ln=P.ln*z*.85,U=dir===2?ln:P.ph>=0?round(-sin(P.ph*PI*2-.25)*1.3*z):0,V=dir===0?max(0,ln)*.8:dir===1?max(0,-ln)*.4-max(0,ln)*.3:abs(ln)*.12,wk=P.ph>=0,hip=by-o.ll+cr-(wk?round(step12(STEP[P.amp>1?'r':'w'].bob,P.ph*WALK)*z):0),top=round(hip-2*z-o.th-(o.big?6:3)-(wk?0:P.b*z)+V);
 return{o,z,P,w:o.w+14,h,by,cr,U,hip,top,cx:o.w/2+7,tx:o.w/2+7+U,dip:dir!==2&&wk?[0,1,1,1,0,0,0,-1,-1,-1,0,0][floor(P.ph*WALK)%WALK]:0}}
// One leg of a real person, heel strike to heel strike in 12 steps. th = thigh from the vertical, kn = knee bend, ft = foot from the floor (toes up is +), h = how high the ankle rides, in leg lengths.
// w = a brisk walk, r = a run. bob = how high the body rides. Every view reads the same table, so they can't drift apart.
const STEP={w:{th:[32,28,17,4,-9,-20,-29,-23,2,21,33,36],kn:[4,14,18,13,7,5,10,33,56,61,43,15],ft:[20,3,0,0,0,-6,-24,-56,-62,-44,-14,12],h:[.02,0,0,0,0,.02,.08,.17,.21,.2,.13,.05],bob:[0,-1,0,1,1,0]},
 r:{th:[34,30,18,4,-12,-26,-24,-6,18,38,48,44],kn:[18,36,42,34,22,20,50,84,100,90,60,30],ft:[8,0,0,0,-14,-50,-78,-84,-70,-46,-18,2],h:[.02,0,0,0,.05,.2,.34,.46,.5,.42,.28,.12],bob:[0,-1,-1,0,2,2]}};
const step12=(L,x)=>{const n=L.length,i=floor(x),u=x-i;return L[i%n]+(L[(i+1)%n]-L[i%n])*u}; // between two steps of the table
const armSwing=(ph,dir,h)=>ph<0?0:cos(ph*PI*2-.3)*(h?1:-1)*(dir===1?-1:1); // +1 = that arm is all the way forward. h: 1 = left hand, 0 = right
const swingY=(k,dir,a=1)=>a*((dir===1?-3.1:3.1)*k-(k>0?2.1:.9)*k*k); // how that looks from the front (0) or behind (1)
const RAD=PI/180,stepOf=(P,q)=>(P.ph*WALK+(q>0?WALK/2:0))%WALK;
const TILT=.55; // the floor is seen from above and the machines from the front: one step towards you is this far down the screen
// Seen from the side, two legs in one spot are one leg. So the legs that get drawn (gaitOf) are never closer than this, whatever the step or the pose: the one behind is held back, the one in front pushed on.
// strideOf = the bare step, before that. hp = where the leg hangs from, left or right of the middle
const GAP=1.6;
function gaitOf(o,z,P,dir,q){const G=strideOf(o,z,P,dir,q);if(dir!==2)return G;const O=strideOf(o,z,P,2,-q),d=q*o.tw*.2+G.f-O.f,s=d>0||!d&&q>0?1:-1,p=max(0,o.lw*GAP*(P.amp>1?1.35:1)+z-abs(d))/2*s;G.f+=p*.35;G.hp=q*o.tw*.1+p*.65;return G}
function strideOf(o,z,P,dir,q){
 if(P.ft){const i=(dir===1?q>0:q<0)?0:1,by_=abs(P.ft[0]-P.ft[1]),h=P.ft[i+2]+(dir===2&&by_<4&&P.ft[i+2]>.5&&P.ft[i+2]+i*.1>P.ft[3-i]?(4-by_)*z:0);let f=P.ft[i],out=P.cr*.35;const ft=h>0?f<3?-30:12:0,pit=h>.5?f<3?-1:1:0; // weapon side first
  // seen from the front or from behind a long stance is mostly a wide one: a leg that points straight away from you would shrink to a stub
  if(dir!==2){out=min(4.2*z,out+min(3.4*z,abs(f-P.ft[1-i])*.2))+min(5*z,h*.5);f*=(dir===1?-f:f)<0?.32:.55}return{f,h,ft,pit,out}}
 if(P.ph<0){const lead=dir===2?q:(q>0)===(dir===1)?-1:1;return{f:lead*(dir===2?1.5+P.cr*1.25:P.cr*.9)*(P.cr?1:z),h:0,ft:0,pit:0,out:P.cr*.55}}
 const T=STEP[P.amp>1?'r':'w'],i=stepOf(P,q),L=(o.ll-2*z)/2,th=step12(T.th,i),a=th*RAD,b=(th-step12(T.kn,i))*RAD,ft=step12(T.ft,i);
 const[kf,kh]=dir===2?[1,1]:P.amp>1?[.56,.54]:[.74,.7]; // from the front and from behind a full stride would leave the back leg half as long as the other: shorter steps, lower knees
 return{f:L*(sin(a)+sin(b))*kf,h:step12(T.h,i)*o.ll*kh,ft,pit:ft>8?1:ft<-12?-1:0,out:0}}
// where each foot stands: x across, g up the screen from the sole line, h off the floor. mid = the line the body stands over
const feetC={};let feetN=0;
function feetOf(k,dir,f,flip){const id=k+dir+f+(flip?1:0)+MECH[k].ll+'.'+MECH[k].tw;if(feetC[id])return feetC[id];if(++feetN>4000){feetN=0;for(const n in feetC)delete feetC[n]}const{o,z,P,by,cr,U,hip}=skel(k,dir,f),m=flip?-1:1;
 return feetC[id]={mid:0,hip:by-hip,w:o.lw,side:dir===2,legs:o.lw?[-1,1].map(q=>{const G=gaitOf(o,z,P,dir,q);return dir===2?{x:m*(G.hp-U*.25+G.f),g:q>0?z:0,h:G.h}:{x:q*(footX(o,z,P)+G.out),g:(dir===1?1:-1)*G.f*TILT,h:G.h}}):[]}}
// from the front: hips this far apart, feet closer to the middle once it walks
const hipX=o=>o.tw*.17+o.lw*.5,footX=(o,z,P)=>P.ph>=0?(o.lw+z)/2+(o.low?.12*o.tw:.8*z)+(P.amp>1?.9*z:0):o.tw*.2+o.lw*.6+.9*z;
// PAD = rows under the sole line, so a foot can step towards you. base = the height to line a sprite up by
const PAD=9,base=im=>im.base||im.height;
const c32=inkNo; // a color as one number, looked up once
function painter(w,h,bs){let px=Array(w*h).fill(null),px2=null,part=0,own=null,tag=0,L_=w,T_=h,R_=-1,B_=-1; // own = which pixels belong to a shoulder plate, L_ to B_ = the box that has paint in it
 let mir=null;const mirror=v=>mir=v,dot=(x,y,c)=>{x=round(x);y=round(y);if(mir!==null)x=mir-x;if(x>=0&&y>=0&&x<w&&y<h){px[y*w+x]=c;if(own)own[y*w+x]=tag;if(x<L_)L_=x;if(x>R_)R_=x;if(y<T_)T_=y;if(y>B_)B_=y}};
 // one armour plate, row by row: L and Q hold where each row starts and ends. The shade line runs corner to corner
 const fill=(y,L,Q,r,o={})=>{part++;const H=L.length;let x=1e9,e_=-1e9;for(let j=0;j<H;j++){x=min(x,L[j]);e_=max(e_,Q[j])}const W=e_-x+1;
  for(let j=0;j<H;j++)for(let i=L[j]-x;i<=Q[j]-x;i++){const l=i===L[j]-x,e=i===Q[j]-x,up=j===0||i<L[j-1]-x||i>Q[j-1]-x,dn=j===H-1||i<L[j+1]-x||i>Q[j+1]-x;
   let k=W<4||H<4?(e&&W>1?r[2]:r[1]):i/W*1.15+j/H*.55>.92?r[2]:r[1];if(dn&&H>2)k=r[2];if(up||l&&W>3&&j<H*.7)k=r[0];if(e&&dn&&H>3)k=r[3];
   if(!o.clean&&!up){const n=rnd(i+part*7,j,part);if(n<(r===RAMP.pearl?.012:.035))k=RUST[floor(n*85)%3];else if(n>.98)k=r[0];if(W>4&&H>5&&rnd(i,part,77)<.13&&j>H*.55)k=r[3]}
   dot(x+i,y+j,k)}};
 // the same as a box. o.c = diagonal cut on [top-left, top-right, bottom-left, bottom-right]
 const R=(x,y,W,H,r,o={})=>{x=round(x);y=round(y);W=round(W);H=round(H);const[a,b,c,d]=(o.c||[0,0,0,0]).map(round),L=[],Q=[];for(let j=0;j<H;j++){L.push(x+max(0,a-j,c-(H-1-j)));Q.push(x+W-1-max(0,b-j,d-(H-1-j)))}fill(y,L,Q,r,o)};
 // a tapered plate between two joints, at any angle
 const S=(x0,y0,x1,y1,w0,w1,r,o={})=>{part++;const dx=x1-x0,dy=y1-y0,V_=abs(dy)>=abs(dx),n=max(1,round(V_?abs(dy):abs(dx)));for(let j=0;j<=n;j++){const t=j/n,wf=w0+(w1-w0)*t,X=x0+dx*t,Y=y0+dy*t,a=round((V_?X:Y)-wf/2),w=max(1,round((V_?X:Y)+wf/2)-a);for(let i=0;i<w;i++){let k=w<2?r[1]:i===0?r[0]:i===w-1?r[2]:r[1];if(!o.clean){if(j===0&&i<w-1)k=r[0];if(j===n)k=i===w-1?r[3]:r[2];if(j&&rnd(i+part*7,j,part)<.03)k=RUST[(i+j)%3]}V_?dot(a+i,Y,k):dot(X,a+i,k)}}};
 const done=(white)=>{const c=mk(w,h),q=c.getContext('2d'),im=q.createImageData(w,h),D_=new Uint32Array(im.data.buffer),wh=c32('#e9e6d8'),ln=white?wh:c32(LINE),on=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&px[j*w+i];for(let j=max(0,T_-1);j<=min(h-1,B_+1);j++)for(let i=max(0,L_-1);i<=min(w-1,R_+1);i++){const v=px[j*w+i];if(v)D_[j*w+i]=white?wh:c32(v);else if(on(i-1,j)||on(i+1,j)||on(i,j-1)||on(i,j+1)||on(i-1,j-1)||on(i+1,j-1)||on(i-1,j+1)||on(i+1,j+1))D_[j*w+i]=ln}q.putImageData(im,0,0);c.base=bs||h;if(own)c.pads=[1,2].map(n=>cutOut(n,D_,ln));return c};
 // the shoulder plate once more on its own, with the dark edge it has where nothing is behind it. It goes over the arm that hangs from it
 const cutOut=(n,D_,ln)=>{let l=w,t=h,r=-1,b=-1;for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(own[j*w+i]===n&&px[j*w+i]){if(i<l)l=i;if(i>r)r=i;if(j<t)t=j;if(j>b)b=j}if(r<0)return null;l=max(0,l-1);t=max(0,t-1);r=min(w-1,r+1);b=min(h-1,b+1);
  const W=r-l+1,H=b-t+1,c=mk(W,H),q=c.getContext('2d'),im=q.createImageData(W,H),O=new Uint32Array(im.data.buffer),on=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&own[j*w+i]===n&&px[j*w+i];for(let j=t;j<=b;j++)for(let i=l;i<=r;i++){const k=j*w+i;if(on(i,j)||D_[k]===ln&&(on(i-1,j)||on(i+1,j)||on(i,j-1)||on(i,j+1)))O[(j-t)*W+i-l]=D_[k]}q.putImageData(im,0,0);return{im:c,x:l,y:t}},tagged=(n,fn)=>{own=own||new Uint8Array(w*h);tag=n;fn();tag=0};
 // draw one part on its own, then lay it over the rest with a dark edge, so two limbs that cross stay two limbs
 const over=fn=>{const old=px,b=[L_,T_,R_,B_],nu=px=px2||Array(w*h).fill(null);px2=null;L_=w;T_=h;R_=B_=-1;fn();const on=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&nu[j*w+i],l=max(0,L_-1),r=min(w-1,R_+1),t=max(0,T_-1),e=min(h-1,B_+1);
  for(let j=t;j<=e;j++)for(let i=l;i<=r;i++){const n=j*w+i;if(nu[n]){old[n]=nu[n];if(own&&!tag)own[n]=0}else if(old[n]&&(on(i-1,j)||on(i+1,j)||on(i,j-1)||on(i,j+1)))old[n]=LINE}
  for(let j=t;j<=e;j++)nu.fill(null,j*w+l,j*w+r+1);px=old;px2=nu;L_=min(L_,b[0]);T_=min(T_,b[1]);R_=max(R_,b[2]);B_=max(B_,b[3])};
 // the highest row a piece would paint, without painting it
 const topOf=fn=>{const old=px,b=[L_,T_,R_,B_];px=px2||Array(w*h).fill(null);px2=null;T_=h;fn();const t=T_;px.fill(null);px2=px;px=old;[L_,T_,R_,B_]=b;return t};
 return{dot,R,S,fill,done,over,mirror,tagged,topOf}}
// dir: 0 front, 1 back, 2 three-quarter (facing right)
// look: the head can turn on its own. f = to the front, b = away, r / l = right / left. only = draw just the head, the body, the legs or one leg, for pictures of loose parts
// What it is made of is in shapes.js. The paint of each piece: hr head, cr chest and hips, lr and lj legs, pr[0] and pr[1] the shoulders. Left out, it is all in the main colour
function buildMech(k,dir,f,white,off,lost='',look='',only=''){
 const{o,z,P,w:cw_,h:ch_,by,cr,U,hip,top,cx,tx,dip}=skel(k,dir,f),B=shaper(painter(cw_,ch_+PAD*z,ch_)),{dot,R,S,done,over,mirror}=B,A=RAMP[o.cr||o.main],J=RAMP[o.jt],LJ=RAMP[o.lj||o.jt],LA=legRamp(RAMP[o.lr||o.main],0),K0=RAMP.joint,TR=o.tr?RAMP[o.tr]:null,F=TR||RAMP.flask,M=RAMP.flesh,wk=P.ph>=0,s=wk?cos(P.ph*PI*2-.3):0,hot=/[aghpq]/.test(f),ab=hip,eye=off?'#26271f':o.eye,tq=dir===2,show=n=>!only||only===n;
 // f = how far the foot is ahead of the hip, h = height off the floor, pit = toes up (1), flat (0), heel up (-1)
 const run=P.amp>1,gait=q=>gaitOf(o,z,P,dir,q),big=z>1;
 const leg=(q,r1)=>{if(!o.lw)return;const w=o.lw,V=GAMS[o.lg||'plain'],[t0,t1]=V.t.map(n=>max(1,w+n*z)),[s0,s1]=V.s.map(n=>max(2,w+n*z-(big&&n===0?1:0))),G=gait(q),gy=by-2*z,far=tq&&q>0,s_=dir===1?-1:1,K=tq?0:s_*TILT,out=tq?0:q;
  let kf,ku;const U0=o.ll-2*z,Uh=gy-hip,dp=max(3,Uh-G.h),dd=hypot(G.f,dp),L_=U0*.515,bend=sqrt(max(0,L_*L_-dd*dd/4)),kf_=G.f/2+dp/dd*bend,ku_=G.h+dp/2-G.f/dd*bend,m_=U0*.36,t_=.62-G.f/U0*.5,DG=V.digit?[G.f-sin(t_)*m_,min(Uh-3,G.h+cos(t_)*m_)]:0; // hip, knee and ankle, solved like a real leg. DG = an ankle that rides high
  // whatever is bolted to them
  const bolted=(H,N,E,A_)=>{for(const[b,u0,u1,w0,w1,n0,n1,k0,k1,m]of V.on||[]){const[P,Q]=b?[N,E]:[H,N];if(!tq&&Q[1]-P[1]<3*z)continue;const at_=(u,n,k)=>[P[0]+(Q[0]-P[0])*u+(tq?k:q*n)*z,P[1]+(Q[1]-P[1])*u],W_=v=>v>=10?w+(v-10)*z:max(1,v*z);S(...at_(u0,n0,k0),...at_(u1,n1,k1),W_(w0),W_(w1),m?legRamp(RAMP[m],A_===r1?0:1):A_,{clean:1})}
   if(V.disc&&(tq||E[1]-N[1]>=3*z)){const d=w+V.disc[1]*z,X=N[0]+(E[0]-N[0])*V.disc[0]+(tq?0:q*z),Y=N[1]+(E[1]-N[1])*V.disc[0]-d/2;B.F(X,Y,d,d,DISC,A_,{clean:1});B.F(X,Y+d*.32,d*.36,d*.36,[1,1],flat3(RAMP.steel),{clean:1})}};
  kf=kf_;ku=ku_;if(DG)[kf,,ku]=joint2([0,0,Uh],[DG[0],0,DG[1]],U0*.44,U0*.44,1);
  // the plates over the two bones. H, N, E = hip, knee, ankle
  const thigh=(H,N,A_)=>{const dx=N[0]-H[0],dy=N[1]-H[1];S(H[0],H[1]-1,H[0]+dx*.3,H[1]-1+dy*.3,max(2,w-(big?1:0)),max(2,w-(big?1:0)),K0,{clean:1});S(H[0]+dx*.18,H[1]+dy*.18,N[0],N[1]-z*.5,t0,t1,o.lt?legRamp(RAMP[o.lt],A_===r1?0:1):A_);if(V.slot&&dy>4)S(H[0]+dx*V.slot[0],H[1]+dy*V.slot[0],H[0]+dx*V.slot[1],H[1]+dy*V.slot[1],1,1,deep(A_),{clean:1})},
   shin=(N,E,A_)=>{const dx=E[0]-N[0],dy=E[1]-N[1],at_=u=>[N[0]+dx*u,N[1]+dy*u];if(dy<1&&!tq){S(...N,...E,max(2,w-1),max(2,w-1),LJ,{clean:1});return}S(N[0],N[1],N[0]+dx*.24,N[1]+max(z,dy*.24),max(2,w-1),max(2,w-1),LJ,{clean:1}); // the joint shows between the plates, so the leg is one piece in every step
     S(N[0]+dx*.14,N[1]+dy*.14+z*.5,E[0]-dx*.06,E[1]-z*.5,s0,s1,V.bare?LJ:A_);
     if(V.cuff){const a=at_(V.cuff[0]);S(...a,E[0],E[1]-z*.4,max(2,w+V.cuff[1]*z),max(2,w+V.cuff[2]*z),A_)}
     if(dy>4*z||tq){for(const b of V.band||[]){const[x,y]=at_(b);R(x-(w+V.s[0]*z)/2-.5,y,w+V.s[0]*z+1,z>1?2:1,[A_[0],A_[0],A_[1],A_[2]],{clean:1});R(x-(w+V.s[0]*z)/2,y+z,w+V.s[0]*z,1,deep(A_),{clean:1})}
      if(V.rung)for(const b of[.3,.52,.74]){const[x,y]=at_(b);R(x-w*.28,y,max(1,w*.56),big?2:1,[K0[3],K0[3],K0[3],K0[3]],{clean:1})}
      if(!V.cuff&&!V.band&&!V.rung&&w>3){const a=at_(.3),b=at_(.75);S(a[0]+w*.25,a[1],b[0]+w*.25,b[1],1,1,deep(A_),{clean:1})}
      if(V.fin){const a=at_(.3),b=at_(.62);for(let n=0;n<=3*z;n++){const u=n/(3*z);dot(a[0]+(b[0]-a[0])*u-(tq?1:-out)*(w/2+1)*(1),a[1]+(b[1]-a[1])*u,A_[u<.4?0:2])}}}},
   knee=(N,A_,JJ)=>{const n=V.knee;R(N[0]-(w-1)/2,N[1]-z*.5,max(2,w-1),z+(big?1:0),JJ,{clean:1});return; // knee caps, balls and spikes are gone: they never showed from behind
    if(n==='ball'){B.F(N[0],N[1]-2*z,w+2.4*z,4.2*z,[.56,1,1,.56],A_,{clean:1})}else if(n==='round'){B.F(N[0]+(tq?z*.6:0),N[1]-z*1.4,w+z,3*z,[.7,1,.7],A_,{clean:1})}else if(n==='cap')R(N[0]-(w-1)/2+(tq?z*.8:0),N[1]-z,max(2,w-(tq?1:0)),2*z,[A_[0],A_[0],A_[1],A_[2]],{clean:1});else if(n==='spike'){const X=N[0]+(tq?w/2+.5:0);dot(X,N[1]-z,A_[0]);dot(X+(tq?1:0),N[1]-2*z,A_[0]);if(!tq)dot(X,N[1]-3*z,A_[0])}else if(n!=='gap')dot(tq?N[0]+w*.4:N[0]-.5,N[1]-z*.5,A_[0])};
  if(tq){const A_=far?dusk(r1):r1,JJ=far?dusk(LJ):LJ,hx=cx+G.hp-U*.25,fx_=hx+G.f,ay=gy-G.h-(far?z:0),kx=hx+kf,ky=gy-ku-(far?z*.5:0),H=[hx,hip],N=[kx,ky],E=[fx_,ay];
   thigh(H,N,A_);if(DG){const Q=[hx+DG[0],gy-DG[1]-(far?z:0)];shin(N,Q,A_);S(...Q,...E,max(2,w-1),max(1,w-2),JJ,{clean:1});R(Q[0]-w/2,Q[1]-z*.5,w,z*2,A_,{clean:1})}else shin(N,E,A_);bolted(H,N,DG?[hx+DG[0],gy-DG[1]-(far?z:0)]:E,A_);knee(N,A_,JJ);
   const[T0,th,hl,tip]=SOLES[V.foot],T_=T0*(z>1?1.9:1),x=fx_-w/2,up=G.pit>0?1:0,dn=G.pit<0?1:0,yy=ay+z;
   if(V.foot==='spike'){S(fx_,ay-z,fx_+z*.4,yy,w,2*z,A_,{clean:1});R(fx_-z,yy,2*z,1,RAMP.bone,{clean:1});return}
   R(fx_-(w-1)/2,ay,max(2,w-1),z,JJ,{clean:1}); // ankle
   if(z<2&&th<2){const D_=[A_[2],A_[2],A_[2],A_[2]],M_=[A_[1],A_[1],A_[1],A_[1]],L0=[A_[0],A_[0],A_[0],A_[0]],hy=round(yy-(dn?.5:0)),ty=round(yy+(dn?.5:0)-up*.8),TL=round(T_+(dn?0:.5)),x0=round(x-hl),xe=round(x+w-1+TL);
    R(x0,hy,max(1,round(x+w-1)-x0),1,D_,{clean:1});R(round(x+w-1),ty,max(1,xe-round(x+w-1)),1,D_,{clean:1}); // the sole, dark
    R(x0+1,hy-1,max(1,round(x+w)-x0),1,L0,{clean:1});R(round(x+w),ty-1,max(1,TL-2),1,M_,{clean:1}); // the top of the foot: lit over the heel, then the toe sloping down to its tip
    if(tip==='h'&&!dn)R(x0,hy-1,1,1,JJ,{clean:1})}
   else{R(x-hl*z,yy-(dn?z*.5:0)-(th-1)*z,w+hl*z,th*z,A_,{clean:1});if(tip==='h'&&!dn)R(x-hl*z,yy,z,z,JJ,{clean:1});
   R(x+w-z,yy+(dn?z*.5:0)-up*z*.8-(th-1)*z,T_+(dn?0:z*.5),th*z,A_,{clean:1})}if(tip==='c')R(x+w+T_-z*1.5,yy+(dn?z*.5:0)-up*z*.8,z,z,RAMP.bone,{clean:1});return}
  // From the front or behind it is the same leg seen from a little above: whatever is nearer to you sits lower on the screen, and the far parts are darker.
  const hp=hip+(q*dip>0?z:0),near=s_*G.f/o.ll,A_=near<.02?dusk(r1):r1,JJ=near<-.16?dusk(LJ):LJ,hx=cx+U+q*(hipX(o)+(run?.5*z:0)),fx_=cx+q*(footX(o,z,P)+G.out),kx=mix_(hx,fx_,.5)+q*(P.cr*.35+(G.h>z?.5:.1))*z,ky=gy-ku+K*kf,ay=gy-G.h+K*G.f,shinNear=s_*(G.f-kf)>0,c=!shinNear&&G.h>z?dusk(A_):A_,H=[hx,hp],N=[kx,ky],E=[fx_,ay];
  const foot=()=>{const a=G.ft*RAD,FL=o.ll*.2,y0=ay+z,toe=by-1-max(0,G.h+FL*sin(a))+K*(G.f+FL*cos(a)),W=w+z,n=V.foot;if(n==='spike'){S(fx_,ay-z,fx_,max(toe,y0),w,2*z,c,{clean:1});R(fx_-z,max(toe,y0),2*z,1,RAMP.bone,{clean:1});return}R(fx_-(w-1)/2,ay,max(2,w-1),z,JJ,{clean:1});
    if(dir===0){const m=max(z,round(toe-y0)+1);if(G.pit<0){R(fx_-w/2,y0,w,m,c,{clean:1,c:[0,0,z*.6,z*.6]})}else{const T=G.pit>0?half(A_):A_,t=big?4:2,W_=n==='point'||n==='heel'?w:n==='block'?W+z:W;R(fx_-W_/2,y0-(n==='block'?z*.5:0),W_,m,A_,{clean:1});
      if(n==='splay'||n==='claw')for(const i of[-1,0,1])R(fx_+i*(w*.5+z*.7)-z*.5,toe+(i?0:z*.5),z,z*(i?1:1),n==='claw'?RAMP.bone:T,{clean:1});
      else if(n==='point'||n==='heel')R(fx_-t/2,toe,t,z*1.6,T,{clean:1});
      else if(n==='shoe')R(fx_-W/2,toe,W,z,T,{clean:1});
      else if(n==='block')R(fx_-W_/2,toe-z,W_,2*z,T,{clean:1});
      else if(n==='hoof'){R(fx_-W/2,toe-z,W,2*z,half(T),{clean:1});R(fx_-.5,toe-z,1,2*z,INKY,{clean:1})}
      else for(const i of[-1,1])R(fx_+i*(t/2+.5)-t/2,toe,t,z*(n==='toe2'?1.6:1),T,{clean:1})}}
    else{const heel=by-1-G.h+FL*.35*sin(a)+K*(G.f-FL*.35);if(G.pit<0)R(fx_-w/2,min(y0,heel),w,max(z,abs(toe-heel)+1),K0,{clean:1,c:[0,0,z*.6,z*.6]});else R(fx_-(n==='block'?W+z:w)/2,y0,n==='block'?W+z:w,max(z,heel-y0+1),A_,{clean:1})}};
  const low=DG?()=>{const Q=[mix_(kx,fx_,.6),gy-DG[1]+K*DG[0]],a=()=>shin(N,Q,c),b=()=>{S(...Q,...E,max(2,w-1),max(1,w-2),JJ,{clean:1});R(Q[0]-w/2,Q[1]-z*.5,w,z*2,A_,{clean:1})};s_>0?(b(),a()):(a(),b())}:()=>shin(N,E,c);
  const on=()=>bolted(H,N,DG?[mix_(kx,fx_,.6),gy-DG[1]+K*DG[0]]:E,A_);if(shinNear){thigh(H,N,A_);low();foot();on();knee(N,A_,JJ)}else{foot();low();thigh(H,N,A_);on();knee(N,A_,JJ)}};
 // the head. A boss has its own; everything else wears one from shapes.js
 const head=(x,sd)=>{const w=o.hw,h=o.hh,A=RAMP[o.hr||o.main],e=o.eye,long=LONGNOSE[big&&o.hb||o.hd]||[0,0],y=top-h-z+1+(o.low?round(h*.4):0);
  if(lost.includes('H')){R(x+w/2-z,y+h-1,2*z,2*z+1,M,{clean:1});dot(x+w/2-z,y+h,J[0])}
  if(lost.includes('H')){dot(x+w/2-z,y+h-2,RAMP.bone[0]);dot(x+w/2,y+h-2,BLOOD[2]);dot(x+w/2-1,y+h-1,BLOOD[0]);return}
  const view=look?look==='b'?1:look==='f'?0:2:dir;
  const a=faceOf(big&&o.hb||o.hd),C={1:A[0],2:A[1],3:A[2],4:A[3],e:off?'#3a322a':e,E:off?'#2c2620':hot?'#fff':coreOf(e),k:K0[3],t:(TR||A)[0],j:J[1],o:LINE,b:RAMP.bone[0],m:M[1],w:RAMP.ash[0],x:RAMP.ash[1],y:RAMP.ash[2],z:RAMP.ash[3]};const V=a.v[view],dn=round(h*long[0]),end=view===1?h*(1-long[1]):h;if(long[1]&&view!==1)V.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.')for(const[p,q]of[[1,0],[-1,0],[0,1]])if((V[j+q]?.[i+p]||'.')==='.')dot(x+i+p,y+j+q+dn,LINE)}); // what hangs over the chest keeps its own dark edge
  V.forEach((r,j)=>{if(j>=end)return;for(let i=0;i<r.length;i++)if(r[i]!=='.')dot(x+i,y+j+dn,C[r[i]])});
  if(o.cords&&view!==1)for(const s of[-1,1])for(let j=-1;j<3*z;j++)dot(x+w/2-.5+s*(z+j*.5),y+h+j,K0[1]);if(o.jaw&&view!==1)jawArt(dot,x,y,V,h,z)};
 // from behind, the neck is a guard of plate: it starts under the back of the skull, gets wider and ends on the shoulders or on what the machine carries. No bare joint, no gap
 const nape=x=>{const w=o.hw,V=faceOf(big&&o.hb||o.hd).v[1],y0=top-o.hh-z+1+(o.low?round(o.hh*.4):0),end=min(V.length,ceil(o.hh*(1-(LONGNOSE[big&&o.hb||o.hd]||[0,0])[1])));let e=0,W=0;for(let j=0;j<end;j++){const u=V[j].search(/[^.]/);if(u<0)continue;const n=V[j].trimEnd().length-u-(V[j].length-V[j].replace(/\.+$/,'').length);e=j;W=max(W,n)}
  let a=e;while(a>1){const t=V[a-1].replace(/^\.+|\.+$/g,'').length;a--;if(t>=W*.8)break}
  const y=y0+a+1,low=show('body')?napeTo():top+z,D=deep(RAMP[o.main]),n=clamp(round(W*.8),4*z,o.tw*.85),H=max(2*z,low-y+z);over(()=>{B.F(x+w/2,y,n+z,H,[.72,.78,.9,1],D,{clean:1})})};
 let napeTo=()=>top+z;
 const skirt=()=>{if(o.lw)return;if(o.hp==='ckeel')return HIPS.ckeel(B,{X:tq?tx:cx+U*.5,y:hip+z,z,A,TR});for(let i=-3;i<=3;i++){const L=6+round(rnd(i+9,1,5)*11);for(let j=0;j<L;j++)for(let u=0;u<(i&1?2:1);u++)dot(cx+u+i*2.6+sin(j*.5+i+P.ph*12+cr)*1.3,hip+1+j,j%5===4?RAMP.bone[1]:M[(i&1?1:2)-(u?0:1)+(j>L*.7?1:0)])}R(cx-6,hip-1,12,3,M)};
 { // dir 2 is a three-quarter turn: same build, head and hatch swung right, far side foreshortened, legs striding
  const q0=dir===1?-1:1,TW=P.tw,K=TW===undefined?0:TW+(tq?CHEST:0),SH=TW===undefined?null:shoulders(dir,TW,o.W),shut=!!SH&&tq&&(K<.2||K>2.9),sg=SH?tq?clamp((1.571-K)/.72,-1.6,2.4)*o.tw*.14:-sin(TW)*o.tw*.34:tq?o.tw*.14:-round(s*.8*z)*(dir===1?-1:1),cw=SH?o.tw-round((tq?1-sin(clamp(K,0,PI)):1-cos(TW))*o.tw*.3):o.tw; // SH = shoulders set by a pose, shut = the chest faces away, cw = how wide it looks
  // the lowest row of its head, from any side. What it carries starts under that row, never behind the head: d = how far down it moves, and it gets that much shorter
  const chin=()=>{if(lost.includes('H')||!show('head'))return 0;const n=big&&o.hb||o.hd,l=LONGNOSE[n]||[0,0],j=max(...faceOf(n).v.map((V,i)=>{const e=i===1?o.hh*(1-l[1]):99;let j=V.length-1;while(j>0&&(j>=e||!/[^.]/.test(V[j])))j--;return j}));return top-o.hh-z+1+(o.low?round(o.hh*.4):0)+j+round(o.hh*l[0])};
  const pc=(q=>{const x=round(tx*2)/2,s=max(.5,cw/2*max(...q.f));return round(x+s)-round(x-s)})(CHESTS[o.ch||'crop']),packed=(v,x,d=0)=>PACKS[o.pack||'none'](B,{x,y:top+d,w:o.tw,h:max(o.th*.5,o.th-d),hw:o.hw,z,A,D:deep(A),J,F,M,TR,eye,pc},v); // pc = how wide the chest's widest row is, so what it carries is centred on that
  let drop=0;if(show('body')&&o.pack&&o.pack!=='none'&&o.pack!=='stacks'){const low=chin();if(low)for(let i=0;i<4;i++){const t=B.topOf(()=>packed(1,cx,drop));if(t>low+1)break;drop+=low+2-t}} // the same from every side
  if(dir===1)napeTo=()=>max(top+z,o.pack&&o.pack!=='none'&&o.pack!=='stacks'?min(top+o.th*.6,B.topOf(()=>packed(1,cx,drop))+z):0);
  if(show('body')&&dir!==1)packed(dir,tq?tx:cx,drop);
  if(show('legs')||only==='leg')for(const q of only==='leg'?[-1]:tq?[1,-1]:[1,-1].sort((a,b)=>(gait(a).f-gait(b).f)*(dir?-1:1))){if(lost.includes(q*q0<0?'l':'r')){const X=cx+q*(o.tw*.25+o.lw*.35)-o.lw/2;R(X,hip-1,o.lw,4*z,M,{clean:1});dot(X+1,hip+4*z-1,RAMP.bone[0]);dot(X,hip+4*z-1,BLOOD[0]);dot(X+1,hip+4*z,BLOOD[2])}else over(()=>leg(q,LA))}
  if(show('body'))skirt();
  // bare waist, one small barrel of plate, bare again
  if(show('body')){const gap=max(1,ab-top-o.th+1),ww=o.tw*(big?.4:.46),X=cx+(tq?U*.5:U)-ww/2,y=top+o.th-1,n=o.wst||'one';
   R(X+z*.5,y,ww-z,gap+2,K0,{clean:1});for(let j=0;j<gap;j+=2)R(X+z*.5,y+j,ww-z,1,deep(K0),{clean:1});
   if(gap>2&&n!=='bare'){if(n==='full')R(X-z*.5,y,ww+z,gap+1,A);else if(n==='cord')for(const i of[-1,1])R(X+ww/2+i*ww*.36-z*.5,y,z,gap+1,J,{clean:1});else R(X,y+max(1,round(gap*.3)),ww,max(2,round(gap*.45)),A)}}
  if(show('legs')&&o.lw)HIPS[o.hp||'belt'](B,{X:cx+(tq?0:U),y:hip,H:o.tw*.36,z,A:o.hc?legRamp(RAMP[o.hc],0):LA,D:deep(LA),TR,big,dip,dir,L:o.ll-4*z}); // the hips belong to the legs
  if(show('body')){const n=CHESTS[o.ch||'crop'],D=deep(A),turned=SH?clamp(sg,-1.8*z,1.8*z):sg;
   B.F(tx,top,cw,o.th,n.f,n.r?RAMP[n.r]:A);
   if(shut)R(tx-cw*.3,top+z,cw*.45,o.th*.6,D,{clean:1});else if(dir!==1)n.d(B,{x:tx+turned,y:top,w:cw,h:o.th,z,A,D,J,TR,eye,hot,H:hip-top});
   else{const X=tx+turned,at_=y=>round(X+(tx-X)*clamp((y-top-o.th*.6)/max(1,hip-top-o.th*.6),0,1)); // the back turns and sways with the chest, and the spine runs from there down to the hips
    if(!n.spine)for(let j=round(top+o.th*.75);j<hip-3*z;j++){const b=floor((j-top)/z)%3===2;R(at_(j)-z,j,2*z,1,b?RAMP.joint.map(()=>RAMP.joint[3]):RAMP.bone,{clean:1})}
    n.bk?.(B,{x:X,at:at_,y:top,w:o.tw,h:o.th,z,A,D,J,TR,eye,H:hip-top});over(()=>packed(1,X,drop))}} // from behind, what it carries and its head each keep a dark edge of their own, or they melt into the back
  if(lost.includes('A'))for(const q of[1,-1]){const x=tx+q*(o.W+.5)*(tq&&q>0?.8:1),y=top+o.sh-1,e=y+o.al*.42,h=y+o.al,C=q>0&&tq?deep(RAMP[o.pr?.[1]||o.main]):RAMP[o.pr?.[0]||o.main];S(x,y,x+q*z,e,o.aw,o.aw,C);R(x+q*z-o.aw/2+.5,e-z,max(2,o.aw-1),2*z,J,{clean:1});S(x+q*z,e+z,x+q*1.6*z,h,o.fw,max(2,o.fw-z),C);R(x+q*1.6*z-o.fw/2+.5,h,max(2,o.fw-1),2*z,J)}
  // how far the head reaches left and right in the rows that lie beside a plate
  const wideAt=yy=>{if(lost.includes('H')||!show('head'))return 0;const n=big&&o.hb||o.hd,l=LONGNOSE[n]||[0,0],V=faceOf(n).v[look?look==='b'?1:look==='f'?0:2:dir],y0=top-o.hh-z+1+(o.low?round(o.hh*.4):0)+round(o.hh*l[0]);let a=99,b=-1;V.forEach((t,j)=>{if(y0+j<yy-4*z||dir===1&&j>=o.hh*(1-l[1]))return;const u=t.search(/[^.]/);if(u<0)return;a=min(a,u);b=max(b,t.length-1-[...t].reverse().join('').search(/[^.]/))});return b<0?0:[a,b]};
  // the plate over each shoulder goes with the arm it covers: arm 0 is the weapon side. An arm that is gone took its plate along
  const pad=q=>{const near=(dir===1?q>0:q<0)?0:1,i=P.sw?1-near:near;if(lost.includes(i?'L':'R')&&!lost.includes('A')){const v=SH&&SH[near],X=tx+(v?v[0]:q*o.W*.9)*.8;R(X-z,top+(v?v[1]:0),2*z,3*z,M,{clean:1});dot(X,top+(v?v[1]:0)+z,RAMP.bone[0]);dot(X-1,top+(v?v[1]:0)+2*z,BLOOD[2]);return}
   // a plate never goes further out than the edge of the chest it hangs on (sm): or it floats beside it
   const fs=tq&&q>0,sw0=o.psw?.[i]||o.sw,sh0=o.psh?.[i]||o.sh,sw=fs?ceil(sw0*.7):sw0+(tq?z:0),v=SH&&SH[near],sm=cw*.5+(tq?z*.4:min(sw0*.5,3.5*z)-(big?1.6:1)*z),sx=v?clamp(v[0]*(tq?fs?1.17:1.33:1),-sm,sm):big?clamp(q*o.W*(fs?.88:1),-sm,sm):q*o.W*(fs?.88:1),x=tx+sx-sw0/2,ty_=v?round(clamp(v[1],-2.5*z,2.5*z)):q*round(s*.7*z)*(dir===1?-1:1),C0=RAMP[o.pr?.[i]||o.main],C=fs||v&&!tq&&v[1]<-2||dir===1&&k==='hero'&&o.ga?.[i+2]?deep(C0):C0,H=sh0+z,yy=top-z+ty_,e=v?clamp(sx/3,-1,1)*z:q<0?-z:z;
   // a wide head on narrow shoulders: from the front and from behind the plate moves out until the head is clear of it
   const hx_=round(cx+round(U*.6)-o.hw/2),near_=tq?0:wideAt(yy),sd_=v&&sx?Math.sign(sx):q,need=near_?sd_<0?x+e+sw-1-(hx_+near_[0]-2):hx_+near_[1]+2-(x+e):0,mv0=need>0&&need<=4?sd_*ceil(need):0,ie=sd_>0?x+e:x+e+sw-1,lim=sd_>0?tx+cw/2-z-ie:tx-cw/2+z-ie,mv=mv0&&!fs?sd_>0?min(mv0,max(0,floor(lim))):max(mv0,min(0,ceil(lim))):mv0;
   if(v||big)S(tx+clamp(sx,-1,1)*cw*.3,top+z*1.6,tx+sx+e,yy+H*.45,2.6*z,2.6*z,J); // the joint between them, so there is no daylight when it lifts a shoulder
   B.tagged(i+1,()=>PADS[o.pds?.[i]||o.pd||'wedge'](B,{x:round(x+e)+mv,y:yy,w:sw,h:H,s:v&&sx?Math.sign(sx):q,C,z,TR,k3:K0[3]}));
   if(o.seam&&i&&!fs){const Q=RAMP.meat,X=tx+(sx||0)*.66,n=min(o.seam,3);for(let j=0;j<o.th*.8;j++)for(let k=0;k<(n>1?2:1);k++)dot(X+sin(j*1.7)*.7+(k?-Math.sign(sx||q):0),top+j+(k?1:0),Q[j%3===1?0:k?3:1])}};
  if(!only)(tq?[1,-1]:SH&&SH[0][1]*(dir===1?-1:1)>0?[1,-1]:[-1,1]).forEach(pad); // the shoulder nearer to you goes on last
  if(show('head')){const hx=round((tq?tx+U*.35:cx+round(U*.6))-o.hw/2+(tq?1.5*z:0));if(look==='l')mirror(2*hx+o.hw-1);if(dir===1&&!lost.includes('H'))nape(hx);const top_=()=>head(hx,look?look==='r'||look==='l':tq);dir===1?over(top_):top_();mirror(null)}
 }
 return done(white)}
let poseN=0;
const foePoses=[]; // one-off poses of the machines, oldest first, so they can be thrown away again
function mech(k,dir=0,f=STAND,white=0,off=0,lost='',look=''){if(lost.length>1)lost=[...lost].sort().join('');const id=k+dir+'.'+f+(white?'w':'')+(off?'o':'')+lost+(look&&'^'+look);if(k==='hero'&&!mechCache[id]&&f.includes('b')&&++poseN>900){poseN=0;for(const n in mechCache)if(n.startsWith('hero')&&n.includes('b'))delete mechCache[n]}if(k!=='hero'&&!mechCache[id]&&f.includes('b')&&foePoses.push(id)>1600)for(const n of foePoses.splice(0,800))delete mechCache[n];return mechCache[id]||(mechCache[id]=buildMech(k,dir,f,white,off,lost,look))}
const facing=a=>abs(cos(a))>.55?2:sin(a)<0?1:0;

// Bodies and weapons only ever point four ways: right, left, up, down. o = the way it points now, so it doesn't flicker on the diagonals.
const quad=(a,o)=>o!=null&&abs(angDiff(a,o))<(abs(cos(o))>.5?.988:.583)+.14?o:[PI/2,-PI/2,cos(a)<0?PI:0][facing(a)];

const faced=e=>e.qa??(e.qa=quad(e.dir)); // the side of a machine you are looking at. settle() in sim.js turns it

// loose limbs: the same parts the bodies are made of, drawn on their own
const picCache={};
function partPic(slot,from){const id=slot+from;if(picCache[id])return picCache[id];const o=MECH[from];
 if(slot!=='arm'){const im=buildMech(from,0,STAND,0,0,'','',slot==='legs'?'legs':slot),[bx,by,w,h]=inkBox(im),q=skel(from,0,STAND),up=slot==='head'?0:3,c=mk(w+2,h+up+1),x=c.getContext('2d'),m=q.cx-bx+1,put=(c_,...r)=>{x.fillStyle=c_;x.fillRect(...r.map(round))};x.drawImage(im,bx,by,w,h,1,up,w,h);
  if(slot==='head'){put(BLOOD[2],m-1,h-1,1,2);put(BLOOD[0],m,h-2,1,2)}
  else{const tear=(X,Y,n)=>{put(LINE,X-n/2-1,Y-1,n+2,4);put(RAMP.flesh[1],X-n/2,Y,n,3);put(RAMP.bone[0],X-1,Y-1,2,2);put(BLOOD[2],X-n/2,Y+1,1,2)};if(slot==='leg')tear(1+w/2,1,o.lw);else if(slot==='legs')tear(m,1,4*q.z);else{const Y=q.top-by+up;tear(m,Y-1,3*q.z);for(const i of[-1,1])tear(m+i*o.tw*.5,Y+2*q.z,2*q.z)}}
  return picCache[id]=c}
 // an arm is drawn by the code that draws it on the machine: bent at the elbow, torn off at the shoulder, still holding out whatever it ends in
 const big=o.big,kind=ARMS[baseOf(from)]?.w||'',z=big?2:1,W_=big?52:44,u=max(2,o.aw-(o.aw>4?1:0)),w=big?round(o.fw*.82):o.fw,r=RAMP[o.main],jt=RAMP[o.jt],[S_,E,H]=big?kind?[[8,24],[13,39],[25,29]]:[[10,10],[14,25],[29,34]]:kind?[[5,20],[8,31],[15,24]]:[[9,9],[12,19],[21,26]];
 return picCache[id]=aside(W_,W_,()=>{const dx=S_[0]-E[0],dy=S_[1]-E[1],n=hypot(dx,dy),at_=d=>[S_[0]+dx/n*d,S_[1]+dy/n*d];
  if(kind)weaponArt(...H,atan2(H[1]-E[1],H[0]-E[0]),kind,0,RAMP[o.bl||'bone'],1,[-SQ2,-SQ2]);
  for(const q of[0,1])plate(...at_(-1),...at_(2),u,u,RAMP.flesh,q);for(let d=2;d<4.5;d++){const[a,b]=at_(d);box(LINE,a-1,b-1,3,3)}for(let d=1.5;d<4;d++){const[a,b]=at_(d);box(RAMP.bone[0],a,b,1,1)}
  armArt(S_,E,H,{r,jt,u,w,arm:kind?'':o.arm,bl:o.bl?RAMP[o.bl]:null,z,hand:!kind,fa:o.fa,X:99});if(kind)caseArt(E,H,99,{r,jt,w,kind,z});
  const[a,b]=at_(0);box(BLOOD[2],a-u/2,b,1,3);box(BLOOD[0],a+u/2-1,b+1,1,2)})}
