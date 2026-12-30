// ===== THE STAIR: a mountain above the bad air. Snow, wind, cable cars that stopped. Its rule is the cold =====
const SR_SN=['#c3cbd0','#aeb8bf','#959fa8','#77828c'],SR_RK=['#7c8288','#5f656c','#454a51','#2f3338'],SR_FL=['#f4f6f4','#dfe5e6','#bcc6cb','#8f9ba3'],SR_COAL=['#ffd27a','#ff9a3e','#d8622a','#8a3018'];
floorKind('SRSNOW',(c,n,x,y,X,Y,f,put,q)=>{for(let j=0;j<16;j++)for(let i=0;i<16;i++){const u=x*16+i,v=y*16+j,m=sin(v*.13+sin(u*.03)*2.2+sin(u*.011+v*.02)*1.3);q(m>.86?SR_SN[0]:m<-.9?SR_SN[2]:SR_SN[1],i,j,1,1,-.1,0)}if(rnd(x,y,5)<.14){const i=ri(2,10),j=ri(3,12);q(SR_RK[1],i,j,4,2,.4,0);q(SR_RK[2],i,j+2,5,1,-.4,0)}});
floorKind('SRSTEP',(c,n,x,y,X,Y,f,put,q)=>{for(let j=0;j<16;j++)for(let i=0;i<16;i++)q(j%8<1?'#a9b2b8':j%8>6?SR_RK[2]:rnd((x*16+i)>>2,(y*16+j)>>2,6)>.86?SR_SN[1]:'#80878e',i,j,1,1,-.3,0)});
floorKind('SRSLAB',(c,n,x,y,X,Y,f,put,q)=>{for(let j=0;j<16;j++)for(let i=0;i<16;i++){const v=rnd((x*16+i)>>2,(y*16+j)>>2,8),e=(y%2===0&&j===0)||((x+(y>>1))%2===0&&i===0);q(e?SR_RK[1]:v>.9?SR_SN[1]:v<.08?'#737a81':'#80878e',i,j,1,1,e?-.4:0,0)}});
floorKind('SRPLANK',(c,n,x,y,X,Y,f,put,q)=>{for(let j=0;j<16;j++)for(let i=0;i<16;i++){const e=i%8===7;q(e?'#2f2a26':rnd((x*16+i)>>3,y,4)<.3?'#5f554b':j<2&&rnd(x*16+i,y,2)<.3?SR_SN[1]:'#6e6358',i,j,1,1,e?-.6:0,0)}});
RAMP.snow9=['#f6f7f4','#dde2e2','#b4bdc2','#828d95'];
Object.assign(FACES,{whiteg:`
...111... ...111... ...111...
..11122.. ..11122.. ..11122..
.1111222. .1111222. .1111222.
.1111222. .1111222. .1111222.
.k11122k. .1111222. .1112kkk.
.1kk2kk2. .4444444. .1111kEk.
.11kEk22. .1111222. .11111kk.
.1112222. .1111222. .1111222.
..11223.. ..11223.. ..11223..
...444... ...444... ...444...`,hollow:`
......... ......... .........
.ttttttt. .ttttttt. .ttttttt.
.1kkkkk2. .1111112. .1kkkkk2.
.1kkkkk2. .1111112. .1kkkkk2.
.411kk24. .4111224. .411kk24.
..41124.. ..41124.. ..41124..`,houndw:`
.1.....2. .1.....2. .1.1.....
.11...22. .11...22. .1111....
.1111222. .1111222. .11111...
.1e111e2. .1111222. .111E1111
.kkkkkkk. .4444444. .44kkkkkk
..kkkkk.. ..11122.. .111kkkk.
..k1k1k.. ..11122.. ..11.....`,doorman:`
....1111222.... ....1111222.... ....1111222....
...111112222... ...111112222... ...111112222...
..11111122222.. ..11111122222.. ..11111122222..
..11111122222.. ..11111122222.. ..11111122222..
..ttttttttttt.. ..ttttttttttt.. ..tttttttttttt.
.4411111222244. .4444444444444. .11111444222444
.1kk4441444kk2. .1111111222222. .111114kk44kkk4
.1kEEkk4kkEEk2. .1111111222222. .111114kEEkkEEk
.11kkkk4kkkk22. .1111111222222. .1111114kkk4kk.
.1114441444222. .4444444444444. .11111144444444
..1k1k1k2k2k2.. ..11111122222.. ..1111k1k1k2k2.
..1k1k1k2k2k2.. ..11111122222.. ..1111k1k1k2k2.
..14141424242.. ..44444444444.. ..444441414242.
..1k1k1k2k2k2.. ..11111122222.. ..1111k1k1k2k2.
...1k1k2k2k3... ...111112222... ...111k1k1k2k..
...444444444... ...444444444... ...44444444444.`,doormans:`
..11122.. ..11122.. ..11122..
.1111222. .1111222. .1111222.
.1111222. .1111222. .1111222.
.ttttttt. .ttttttt. .ttttttt.
.1kk4kk2. .1111222. .1114kkk.
.1EE4EE2. .4444444. .1114kEE.
.1kk4kk2. .1111222. .1114kkk.
..k1k2k.. ..11122.. ..1k1k2..
...444... ...444... ...444...`});

// ---- what the stage keeps between ticks. Numbers and ids only ----
const srS=()=>S.sr||(S.sr={hold:null,rise:[],fires:[],br:0});
const srId=e=>e.hid||(e.hid=1+floor(random()*1e9)),srFind=id=>S.E.find(e=>e.hid===id&&!e.dead);
const srPW=e=>FOES[e.k].dmg*sting(e)*(e.el?1.25:1);
const srHit=(d,x,y)=>hurtHero(min(d,D.hp*.36),x,y,0,null,1);
const SR={cold:.3,freeze:25,thaw:2,warm:56,drag:.9,coal:18,stove:10};
// braziers and the stoves somebody wrecked. Every place in the stage is within 25 tiles of one, or of a shelter
const SR_FIRES=[[19,27],[40,38],[71,29],[86,45],[97,50],[96,31],[104,11],[125,14],[114,27],[127,43],[141,57],[150,44],[143,29],[174,26],[188,37]];
const SR_STOVES=[[30,24],[77,52],[131,22]];
const srWarm=p=>{for(const r of[DEP,END])if(p.x>r.x*T&&p.x<(r.x+r.w)*T&&p.y>r.y*T&&p.y<(r.y+r.h)*T)return 1;
 for(const[x,y]of SR_FIRES)if(hypot(p.x-x*T-8,p.y-y*T-8)<SR.warm)return 1;for(const[x,y]of SR_STOVES)if(hypot(p.x-x*T-16,p.y-y*T-16)<SR.warm)return 1;
 return S.E.some(e=>!e.dead&&(e.k==='stove'||e.k==='stove2')&&hypot(p.x-e.x,p.y-e.y)<SR.warm)||(S.sr?.fires||[]).some(q=>hypot(p.x-q.x,p.y-q.y)<SR.warm)};

// ---- being held. Never longer than SR.drag, and moving, rolling, swinging or hurting it ends it ----
function srGrab(e){const p=S.p,D_=srS();if(D_.hold||p.over||p.dash>0||p.jump>0)return false;D_.hold={hid:srId(e),t:0,hp:e.hp,mv:0};fx.shake(3);snd('clank');snd('growl');return true}
function srHoldStep(dt){const D_=srS(),h=D_.hold,p=S.p;if(!h)return;h.t+=dt;const e=srFind(h.hid);if(hypot(p.ux||0,p.uy||0)>15)h.mv+=dt;
 const swung=e&&p.sw>=0&&abs(angDiff(atan2(e.y-p.y,e.x-p.x),p.face))<1.4;
 if(!e||p.over||e.stun>0||p.dash>0||swung||e.hp<h.hp-.01||h.mv>=.3||h.t>=SR.drag){D_.hold=null;p.inv_t=max(p.inv_t||0,.35);fx.dust(p.x,p.y+4,6);snd('snap');if(e){e.k='sled';e.srm='rest';e.srt=1.2;e.wait=rr(1.6,2.6)}return}
 // it backs off and you come with it, 30 px in all
 const a=atan2(e.y-p.y,e.x-p.x),v=34*dt,x=e.x,y=e.y;move(e,cos(a)*v,sin(a)*v,FOES[e.k].r);e.wk-=hypot(e.x-x,e.y-y)*gaitRate(e);if(e.wk<1)e.wk+=STRIDE*50;e.dir=a+PI;
 move(p,e.x-x,e.y-y,4.5);p.vx=p.vy=0;if(random()<dt*30)fx.dust(p.x,p.y+4,1)}
function srBite(e,d){const p=S.p,h=p.hp,b=S.blocks||0;const r=meet(p,min(d,D.hp*.36),e);return r!=='p'&&p.hp<h&&(S.blocks||0)===b&&!p.over}
const srReach=(e,r,a)=>{const p=S.p,d=hypot(p.x-e.x,p.y-e.y);return d<r&&(d<12||abs(angDiff(atan2(p.y-e.y,p.x-e.x),e.dir))<a)};
const srMode=(e,m,t)=>{e.srm=m;e.srt=t};
function srRest(e,c){if(e.srm!=='rest')return false;if((e.srt-=c.dt)<=0)e.srm='';e.dir=turn(e,c.to);return true}

// no blow up here takes more than two fifths of you
const srHurtHero=hurtHero;hurtHero=function(d,...a){return srHurtHero(S.zone==='stair'?min(d,D.hp*.36):d,...a)};

// ---- the drawings. The mock's own, with what moves ----
const srSniper=eye=>function(K){const{b,ph,am,cr,A,J,at,put,bar,hull,face,cast,out,lost}=K,G=gore(K),z=b.z*(1-.3*cr),C_=SR_FL,S_=RAMP.slate,L_=lost||'';
 for(const[i,s,k]of[[0,-1,'L'],[1,1,'R']])if(!L_.includes(k)){const[f,h]=stepOfF(ph,i*.5,am,8);put(at([14,s*8,0])[2]*.8,()=>{bar([12,s*2,z+3],[15+f,s*8,h],2.4,1.6,S_)})}
 for(const[i,s,k]of[[0,-1,'l'],[1,1,'r']])if(!L_.includes(k)){const[f,h]=stepOfF(ph,.25+i*.5,am,8);put(at([-20,s*6,0])[2]*.8,()=>{bar([-12,s*4,z-3],[-26+f,s*7,2+h],5,4,A);bar([-26+f,s*7,2+h],[-31+f,s*8,2+h],4,5,S_)})}
 put(at([0,0,0])[2],()=>{G.ball([-14,0,z],8,C_,1,1);G.ball([-5,0,z+3],10,C_,1,1);G.ball([5,0,z+4],9.5,C_,1,1);for(const s of[-1,1])for(let i=0;i<4;i++)bar([-14+i*7,s*8,z],[-16+i*7,s*10,1],4,2,C_,{clean:1})});cast([-22,0,z],[12,0,z],18);
 if(!L_.includes('H'))put(at([12,0,0])[2]+.5,()=>{G.ball([11,0,z+5],6,C_,1,1);face([14,0,z+4],K.o.hd,0,1)});
 put(at([26,0,0])[2]+.8,()=>{bar([10,-4,z+4],[26,-4,z+3],4,4,S_);bar([26,-4,z+3],[50,-4,z+2],2.4,2.2,S_);bar([47,-4,z+2],[52,-4,z+2],4,4,RAMP.dark);bar([14,-4,z+8],[22,-4,z+7.6],3,3,RAMP.dark);if(eye){bar([22,-4,z+8],[23,-4,z+8],3,3,RAMP.red,{clean:1});bar([15,0,z+6],[16,0,z+6],4,4,['#ffd0c0','#ff5a3a','#e8452e','#8a2018'],{clean:1})}});out.H=at([14,0,z+5])};
const srSled=open=>function(K){const{b,ph,am,cr,A,J,at,put,bar,hull,face,cast,out,lost}=K,G=gore(K),z=b.z*(1-.4*cr)-(open?3:0),S_=RAMP.slate,F_=['#eef1f0','#d3dadc','#a3aeb5','#707b84'],L_=lost||'';
 for(const s of[-1,1])for(const i of[-1,1]){if(L_.includes(i>0?(s<0?'L':'R'):(s<0?'l':'r')))continue;const[f,h]=stepOfF(ph,(i+1)/4+(s>0?.5:0),am,10),P=[i*12,s*5,z],Q=[i*12-3+f*.3,s*7,z*.5],F=[i*13+f,s*6,h];put(at([F[0],F[1],0])[2]*.8,()=>{bar(P,Q,5.4,3.6,A);bar(Q,[F[0]-1,F[1],F[2]+2],2.8,2,S_);bar([F[0]-2,F[1],h+1],[F[0]+3,F[1],h+1],2.4,3,RAMP.dark)});cast(P,F,3)}
 put(at([0,0,0])[2],()=>{G.ball([-12,0,z+2],7.4,F_,1);G.ball([-3,0,z+3],8,F_,1);G.ball([8,0,z+4],9,F_,1);for(let i=0;i<3;i++)bar([2+i*4,0,z+10+i],[-3+i*4,0,z+13+i],4,1.6,F_);bar([5,-9,z+3],[5,0,z+13],2.6,2.6,RAMP.red);bar([5,9,z+3],[5,0,z+13],2.6,2.6,RAMP.red);bar([-19,0,z+4],[-27,0,z+9],4,1.4,F_)});cast([-16,0,z],[12,0,z],16);
 if(!L_.includes('H'))put(at([18,0,0])[2]+.6,()=>{G.ball([14,0,z+8],5.4,F_,1);face([19,0,z+9],K.o.hd,0,1);if(open){bar([15,0,z+3],[25,0,z-1],4,2,RAMP.dark);bar([17,0,z+4],[23,0,z+3],2,1,RAMP.red,{clean:1})}});out.H=at([19,0,z+9])};
const srStove=up=>function(K){const{b,ph,am,cr,A,J,at,put,bar,hull,face,cast,out,lost}=K,G=gore(K),z=b.z*(1-.4*cr),D_=RAMP.dark,S_=RAMP.slate,L_=lost||'';
 for(const s of[-1,1]){if(L_.includes(s<0?'l':'r'))continue;const[f,h]=stepOfF(ph,s>0?.5:0,am,9),P=[0,s*6,z],Q=[3+f*.4,s*9,z*.55],F=[f,s*8,h];put(at([F[0],F[1],0])[2]*.8,()=>{bar(P,Q,5,4,S_);bar(Q,F,5,4,A);hull([F[0]-4,F[1],1.6],[F[0]+5,F[1],1.6],[1.6,3.4],[1.6,3.4],D_)});cast(P,F,4)}
 put(at([0,0,0])[2],()=>{hull([-8,0,z+4],[8,0,z+4],[6,8],[6,8],A);hull([-9,0,z+16],[9,0,z+16],[8,10],[8,10],A);hull([-7,0,z+27],[7,0,z+27],[4,8],[4,8],D_);bar([-7,0,z+28],[-9,0,z+46],5,4.4,S_);bar([-9,0,z+45],[-9,0,z+49],7,6,D_)});cast([0,0,z],[-8,0,z+40],18);
 put(at([10,0,0])[2]+.6,()=>{bar([9.4,-5,z+13],[9.4,5,z+13],8,8,D_,{clean:1});bar([10,-4,z+13],[10,4,z+13],5,5,SR_COAL,{clean:1});for(const k of[-2,2])bar([10.4,k,z+10],[10.4,k,z+16],1.2,1.2,D_,{clean:1});if(!L_.includes('H'))face([9,0,z+24],K.o.hd,0,1)});
 for(const s of[-1,1]){if(L_.includes(s<0?'L':'R'))continue;const r=up&&s>0;put(at([4,s*13,0])[2]+.4,()=>{if(r){bar([0,s*11,z+22],[-4,s*16,z+32],5,4,S_);bar([-4,s*16,z+32],[-6,s*14,z+44],4,4,A);bar([-6,s*14,z+47],[-5,s*14,z+48],7,7,SR_COAL)}else{bar([0,s*11,z+22],[3,s*15,z+12],5,4,S_);bar([3,s*15,z+12],[10,s*14,z+5],4,4,A);bar([10,s*14,z+5],[13,s*13,z+4],5,5,D_)}})}out.H=at([9,0,z+24])};

// ---- white guard: slow, a spear, stands in the snow until you are close ----
const srParts=(n,a)=>({arm:{name:n+' Arm',str:a[0],rt:a[1],aff:a[2]},head:{name:n+' Visor',aff:a[3]},legs:{name:n+' Legs',aff:a[4]},hull:{name:n+' Plate',aff:a[5]}});
machine('whiteg',{foe:{name:'White Guard',hp:80,dmg:13,spd:24,r:7,mass:3,xp:26,sight:90},
 look:{sz:1.4,tw:13,th:12,ll:20,lw:5,W:10,sw:7,sh:5,al:21,aw:4,fw:5,main:'snow9',jt:'joint',tr:'bBlue',eye:'#7fd0d6',wp:'spear',hd:'whiteg',ch:'keel',wst:'full',hp:'skirt',pd:'dome',fa:'gauntlet',lg:'boot',pack:'none'},
 parts:srParts('Guard',[1.15,.9,['guard',7],['crit',6],['guard',5],['hp',12]]),blows:['stab'],
 think(e,c){const{d,to,chase}=c;if(d<36&&e.wait<0){windUp(e,.75,to);e.wait=1.9;warn(e,1)}else if(d>28)chase();else e.dir=turn(e,to)}});
// ---- the empty suit: nobody inside. No blood, and it does not need its head ----
machine('empty',{foe:{name:'Empty Suit',hp:56,dmg:11,spd:40,r:6,mass:2,xp:22,sight:150},
 look:{sz:.6,tw:12,th:13,ll:22,lw:4,W:9,sw:6,sh:4,al:21,aw:3,fw:4,main:'pale',jt:'dark',tr:'haz',eye:'#0b0b0a',wp:'blade',hd:'hollow',ch:'hollow',wst:'cord',hp:'coat',pd:'cap',fa:'cuffs',lg:'slim',pack:'none'},
 parts:srParts('Suit',[1,1.12,['rate',7],['spd',7],['spd',10],['regen',22]]),blows:['fall','sweep'],
 think(e,c){const{d,to,chase}=c;if(d<30&&e.wait<0){windUp(e,.55,to);e.wait=1.4;warn(e,1)}else if(d>22)chase();else e.dir=turn(e,to)}});

// ---- low machines ----
const srBody=(z,L,w,room)=>({z,L,w,lie:6,room,long:20,top:20}),SR_F={turn:3,moves:[{wind:.6,hit:.74,end:1.4,near:0,far:30,hits:[]}]};
function srSledStep(e,c){const{d,to,dt,chase,s,f,p,los}=c;e.st='walk';const D_=srS();
 if(e.srm==='drag'){e.k='sled2';if(D_.hold?.hid!==e.hid){e.k='sled';srMode(e,'rest',1.2)}return true}
 if(e.srm==='crouch'){e.k='sled2';if((e.srt-=dt)>.2)e.dir=to;if(e.srt<=0){srMode(e,'leap',.34);e.got=0;snd('dash');fx.dust(e.x,e.y+4,5)}return true}
 if(e.srm==='leap'){e.k='sled2';e.srt-=dt;const b=move(e,cos(e.dir)*215*dt,sin(e.dir)*215*dt,f.r);e.wk+=dt*30;
  if(!e.got&&!p.over&&!(p.jump>0)&&hypot(p.x-e.x,(p.y-e.y)*1.2)<18){e.got=1;if(srBite(e,c.pw)&&srGrab(e)){srMode(e,'drag',9);return true}}
  if(b||e.srt<=0){e.k='sled';srMode(e,'rest',.9);e.wait=rr(1.5,2.5)}return true}
 if(e.srm==='bite'){e.k='sled2';if((e.srt-=dt)>.2)e.dir=turn(e,to);if(e.srt<=0){if(srReach(e,30,1))srBite(e,c.pw*.8);snd('swing');e.k='sled';srMode(e,'rest',.7)}return true}
 e.k='sled';if(srRest(e,c))return true;
 if(!los||d>110){chase();return true}
 if(d<=22&&e.wait<0){srMode(e,'bite',.45);e.dir=to;warn(e,1);return true}
 if(d<95&&e.wait<0&&!D_.hold&&!S.E.some(o=>o!==e&&!o.dead&&(o.srm==='crouch'||o.srm==='leap'))){srId(e);srMode(e,'crouch',.55);e.dir=to;warn(e,0);snd('growl');return true}
 const n=e.hs||(e.hs=random()<.5?1:-1),a=d<44?to+PI-n*.7:d>66?to+n*1.05:to+n*1.5,x=e.x,y=e.y;move(e,cos(a)*s,sin(a)*s,f.r);e.wk+=s*gaitRate(e);if(hypot(e.x-x,e.y-y)<s*.4&&S.time>(e.bT||0)){e.hs=-n;e.bT=S.time+.5}e.dir+=angDiff(a,e.dir)*min(1,dt*7);return true}
for(const[k,open]of[['sled',0],['sled2',1]])machine(k,{foe:{name:'Sled Hound',hp:40,dmg:9,spd:64,r:7,mass:2,xp:16,sight:190},look:{sz:1,eye:'#e8b45a',hd:'houndw',main:'pearl'},body:srBody(17,20,7,[150,120,34]),stride:18,fight:SR_F,draw:srSled(open),step:srSledStep,
 parts:{arm:{name:'Hound Foreleg',str:.95,rt:1.2,aff:['rate',8]},head:{name:'Hound Muzzle',aff:['crit',7]},legs:{name:'Hound Haunches',aff:['spd',13]},hull:{name:'Hound Pelt',aff:['hp',9]}}});

function srSniperStep(e,c){const{d,to,dt,los,chase,s,f,p,pw}=c;e.st='walk';
 if(e.srm==='aim'){e.k='sniper2';if((e.srt-=dt)>.28)e.dir=to;if(e.srt<=0){const a=e.dir,x=e.x+cos(a)*40,y=e.y+sin(a)*40,m=hypot(p.x-e.x,p.y-e.y)<40;shot(m?e.x:x,m?e.y:y,a,340,min(pw*1.5,D.hp*.34),1,{life:1,b:1});snd('rifle');fx.muzzle(x,y-GUNZ,a);e.vx-=cos(a)*60;e.vy-=sin(a)*60;e.k='sniper';srMode(e,'shift',1.1);e.sh_=random()<.5?1:-1}return true}
 e.k='sniper';
 if(e.srm==='shift'){const a=to+e.sh_*(d<110?2.2:1.5),x=e.x,y=e.y;move(e,cos(a)*s,sin(a)*s,f.r);e.dir=a;e.wk+=s*gaitRate(e);if(hypot(e.x-x,e.y-y)<s*.4)e.sh_*=-1;if((e.srt-=dt)<=0){e.srm='';e.wait=rr(.9,1.6)}return true}
 if(e.srm==='jab'){if((e.srt-=dt)<=0){if(srReach(e,44,.6))srBite(e,c.pw*.7);snd('swing');move(e,cos(e.dir)*6,sin(e.dir)*6,f.r);srMode(e,'rest',.9);e.wait=1.2}return true}
 if(srRest(e,c))return true;
 if(d<40&&e.wait<0){srMode(e,'jab',.55);e.dir=to;warn(e,1)}
 else if(los&&d>50&&d<230&&e.wait<0){srMode(e,'aim',1);e.dir=to;snd('cue')}
 else if(!los||d>200)chase();else e.dir=turn(e,to);return true}
for(const[k,eye]of[['sniper',0],['sniper2',1]])machine(k,{foe:{name:'Drift',hp:44,dmg:15,spd:36,r:8,mass:2,xp:24,sight:230},look:{sz:1,eye:'#e8452e',hd:'lens',main:'pearl'},body:srBody(8,22,9,[150,120,30]),stride:14,fight:SR_F,draw:srSniper(eye),step:srSniperStep,keeps:'LRlr',
 parts:{arm:{name:'Drift Barrel',str:1.2,rt:.85,aff:['crit',9]},head:{name:'Drift Eye',aff:['crit',10]},legs:{name:'Drift Struts',aff:['guard',5]},hull:{name:'Drift Cloth',aff:['hp',8]}}});

function srStoveStep(e,c){const{d,to,dt,los,chase,p,pw}=c;e.st='walk';
 if(e.srm==='throw'){e.k='stove2';if((e.srt-=dt)>.25)e.dir=to;if(e.srt<=0){e.k='stove';const sx=e.x+cos(e.dir)*8,sy=e.y-48,L=rr(.2,.45);for(let i=0;i<(e.hp<e.mx*.5?3:2);i++){const x=p.x+(p.ux||0)*L*i+rr(-9,9)*i,y=p.y+(p.uy||0)*L*i+rr(-9,9)*i;mark(x,y,SR.coal,.95+i*.12,min(pw*.9,D.hp*.3),{b:2,arc:1,sx,sy,coal:1})}snd('lance');srMode(e,'rest',1.1);e.wait=rr(2,3)}return true}
 e.k='stove';
 if(e.srm==='swat'){e.k='stove2';if((e.srt-=dt)<=0){if(srReach(e,34,1.2))srBite(e,c.pw);snd('swing');e.k='stove';srMode(e,'rest',1);e.wait=1.4}return true}
 if(srRest(e,c))return true;
 if(d<32&&e.wait<0){srMode(e,'swat',.65);e.dir=to;warn(e,1)}
 else if(los&&d>44&&d<170&&e.wait<0){srMode(e,'throw',.8);e.dir=to;warn(e,0);snd('servo')}
 else if(!los||d>60)chase();else e.dir=turn(e,to);return true}
for(const[k,up]of[['stove',0],['stove2',1]])machine(k,{foe:{name:'Stoker',hp:115,dmg:11,spd:23,r:9,mass:6,xp:30,sight:170},look:{sz:1,eye:'#ff9a3e',hd:'slit',main:'rust'},body:srBody(16,13,10,[130,140,34]),stride:16,fight:SR_F,draw:srStove(up),step:srStoveStep,heft:2,
 parts:{arm:{name:'Stoker Tongs',str:1.2,rt:.9,aff:['demo',15]},head:{name:'Stoker Damper',aff:['regen',22]},legs:{name:'Stoker Legs',aff:['guard',6]},hull:{name:'Stoker Firebox',aff:['hp',16]}}});

// ---- what is not like the others: the guard's guard, no blood in the suit, the suit that gets up, the door ----
let srDry=0,srSaid=0;
const srEmpty=e=>e&&e.k==='empty';
const srBlood=fx.blood,srPool=fx.pool,srGib=fx.gib;
fx.blood=function(...a){if(!srDry)return srBlood.apply(this,a)};
fx.pool=function(...a){if(!srDry)return srPool.apply(this,a)};
fx.gib=function(x,y,z,slot,from,a){const n=gibs.length;srGib.call(this,x,y,z,slot,from,a);if(String(from).startsWith('empty')&&gibs.length>n)gibs.at(-1).dry=1};
function srParched(on,fn){if(!on)return fn();const w=srDry;srDry=1;try{return fn()}finally{srDry=w}}
const srStepWrecks=stepWrecks;stepWrecks=function(dt){const dry=wrecks.filter(w=>w.k==='empty');if(!dry.length)return srStepWrecks(dt);wrecks=wrecks.filter(w=>w.k!=='empty');srStepWrecks(dt);const wet=wrecks;wrecks=dry;srParched(1,()=>srStepWrecks(dt));wrecks=wet.concat(wrecks)};
const srStepGibs=stepGibs;stepGibs=function(dt){const dry=gibs.filter(q=>q.dry);if(!dry.length)return srStepGibs(dt);gibs=gibs.filter(q=>!q.dry);srStepGibs(dt);const wet=gibs;gibs=dry;srParched(1,()=>srStepGibs(dt));gibs=wet.concat(gibs)};
const srFoeStep=foeStep;foeStep=function(e,dt){return srParched(srEmpty(e),()=>srFoeStep(e,dt))};
const srRipStep=ripStep;ripStep=function(dt){return srParched(srEmpty(rip?.e),()=>srRipStep(dt))};
// its head comes off and it carries on
const srSever=sever;sever=function(e,s,how,from){if(!srEmpty(e))return srSever(e,s,how,from);return srParched(1,()=>{if(s!=='H')return srSever(e,s,how,from);if(lost(e,'H'))return;const[x,y]=stump(e,'H');e.lost=(e.lost||'')+'H';e.lim=null;fx.gib(x,e.y,e.y-y,'head',skin(e),random()*6.3);fx.num(e.x,e.y-34,'Head off','#e8b45a');snd('clank')})};
const srKill=kill;kill=function(e,o){
 // a stoker that dies leaves its fire where it stood
 if((e.k==='stove'||e.k==='stove2')&&!e.dead&&S.zone==='stair')srS().fires.push({x:e.x,y:e.y,t:SR.stove});
 if(!srEmpty(e))return srKill(e,o);const was=e.dead;srParched(1,()=>srKill(e,{...o,sliced:false,blast:false,env:o.env&&false,tear:0}));
 if(!was&&e.dead&&!e.srUp&&!e.mini&&S.zone==='stair'&&random()<.45)srS().rise.push({x:e.x,y:e.y,t:2.4,lvl:e.lvl})};
const srFront=(e,o,arc)=>o.from&&!o.env&&!o.sky&&abs(angDiff(atan2(o.from.y-e.y,o.from.x-e.x),e.dir))<arc;
const srGuarding=e=>!e.lost?.includes('L')&&!e.door&&!(e.srOpen>0)&&e.st!=='daze'&&!(e.stun>0)&&!armless(e);
const srHurtFoe=hurtFoe;hurtFoe=function(e,d,o={}){if(e.dead)return 0;
 if(e.k==='doorman'&&srGuarding(e)&&srFront(e,o,1.15)){if(e.st==='idle')wake(e);if(!(e.clk>S.time)){e.clk=S.time+.25;const x=e.x+cos(e.dir)*26,y=e.y+sin(e.dir)*18;fx.sparks(x,y-40,e.dir,7);fx.bits(x,y-40,[RAMP.slate[0],'#ffffff'],4);snd('clank');if(o.from===S.p&&!(e.sayT>S.time)){e.sayT=S.time+2;fx.num(e.x,e.y-112,'The door holds','#cfd8d8')}}return 0}
 if(e.k==='whiteg'&&e.st==='walk'&&!o.heavy&&!lost(e,'R')&&!(e.stun>0)&&e.hp>0&&srFront(e,o,.9)){d*=.45;if(!(e.clk>S.time)){e.clk=S.time+.3;fx.sparks(e.x+cos(e.dir)*8,e.y-18,e.dir,4);snd('clank')}}
 return srParched(srEmpty(e),()=>srHurtFoe(e,d,o))};

// ---- The Doorman. door: 0 in its hand, 1 in the air, 2 lying ----
let srDoorIm=null;
function srInk(w,h,fn){const c=mk(w,h),q=c.getContext('2d'),px={};fn((k,x,y,W_=1,H_=1)=>{for(let j=0;j<H_;j++)for(let i=0;i<W_;i++){const X=round(x)+i,Y=round(y)+j;if(X>0&&Y>0&&X<w-1&&Y<h-1)px[Y*w+X]=k}});for(const k in px){q.fillStyle=LINE;q.fillRect(k%w-1,(k/w|0)-1,3,3)}for(const k in px){q.fillStyle=px[k];q.fillRect(k%w,k/w|0,1,1)}return c}
const srDoorPic=()=>srDoorIm||(srDoorIm=srInk(56,96,b=>{const A=RAMP.slate,H=RAMP.haz;for(let y=2;y<94;y++)for(let i=0;i<50;i++)b(i<3?A[0]:i>45?A[3]:(i+y*.4)<30?A[1]:A[2],3+i,y);for(const[x,y,w,h]of[[9,9,16,32],[31,9,16,32],[9,50,16,36],[31,50,16,36]]){b(A[3],x,y,w,h);b(A[0],x+w-1,y,1,h);b(A[0],x,y+h-1,w,1);b(A[2],x+2,y+2,w-4,h-4)}b(H[1],3,44,50,3);b(H[0],25,47,6,6);b(LINE,27,50,2,6);b(RAMP.bone[1],22,20,12,8);b(LINE,25,22,2,4);b(LINE,29,22,2,4)}));
// the one picture, turned: x,y = its foot on the screen, a = how far it leans, sx/sy = seen from the side or lying
function srDoor(x,y,a=0,sx=1,sy=1){g.save();g.translate(round(x),round(y));g.rotate(a);g.scale(sx,sy);g.drawImage(srDoorPic(),-28,-95);g.restore()}
// lying: its foot at x,y, its length running along th
function srFlat(x,y,th){g.save();g.translate(round(x),round(y));g.scale(1,.72);g.rotate(th+PI/2);g.drawImage(srDoorPic(),-28,-95);g.restore()}
const SRD={slam:100,half:30,cone:210,arc:.55};
function srStart(e,m,c){const{to,d,sp}=c,q=e.mad?.87:1;e.m=m;e.last=m;e.n=0;e.got=0;e.ba=to;e.st='slabs';
 const W_=m==='slam'?.95:m==='push'?.75:m==='gust'?1:.85;e.tm=e.wt=W_*q;windUp(e,e.wt,to,'slabs',m==='slam'?'slam':undefined);warn(e,m==='gust'?0:1);snd('servo');if(m==='gust')snd('creak')}
function srBoss(e,c){const{dt,d,to,pw,p,sp,mad,go,rest}=c,F=FOES.doorman;e.srOpen=max(0,(e.srOpen||0)-dt);
 const turnTo=v=>{e.dir+=clamp(angDiff(to,e.dir),-v*dt,v*dt)},lock=()=>{if(e.tm>.35){e.ba=to;e.dir=to}else e.dir=e.ba};
 if(e.st==='rest'){turnTo(e.door||armless(e)?4:e.srOpen>0?.8:1.5);if(d>(e.door?36:58))go(to,F.spd*sp*(e.door?1.4:1));
  if(e.tm<0){
   if(armless(e)){rest(.6);return}
   if(e.door){if((e.punch||0)>0&&d<130){e.m='punch';e.st='slabs';e.n=0;e.tm=3}else{e.m='fetch';e.st='slabs';e.n=0;e.tm=6}return}
   let m;if(mad&&!e.threw){m='throw';e.threw=1}else{const L=['slam','push','gust'];if(mad)L.push('throw','throw');if(d>110)L.push('push','gust');if(d<60)L.push('slam');let n=0;do m=pick(L);while(m===e.last&&n++<9)}srStart(e,m,c)}return}
 if(e.st!=='slabs'){rest(.6);return}
 const u=clamp(1-e.tm/(e.wt||1),0,1);
 if(e.m==='slam'){if(!e.n){lock();if(e.tm<0){e.n=1;e.tm=e.wt=.5;hitNow(e);const C=cos(e.ba),s=sin(e.ba),dx=p.x-e.x,dy=p.y-e.y,al=dx*C+dy*s,ac=abs(dy*C-dx*s);if(al>-4&&al<SRD.slam&&ac<SRD.half&&!(p.jump>0)&&!(p.dash>0))srHit(pw*1.35,e.x,e.y);
     for(let r=24;r<SRD.slam;r+=22){fx.dust(e.x+C*r,e.y+s*r,8);circleTiles(e.x+C*r,e.y+s*r,16,5)}fx.shake(9);snd('slam');snd('boom')}}
  else{e.dir=e.ba;e.srOpen=max(e.srOpen,.3);if(e.tm<0){e.srOpen=1.9;rest(1.9)}}return}
 if(e.m==='push'){if(!e.n){lock();if(e.tm<0){e.n=1;e.tm=e.wt=mad?.62:.55;hitNow(e);snd('dash');snd('lurch',3)}}
  else{e.dir=e.ba;const b=move(e,cos(e.ba)*250*dt,sin(e.ba)*250*dt,F.r);e.wk+=dt*20;if(random()<dt*40)fx.dust(e.x,e.y+6,2);
   if(!e.got&&!p.over&&!(p.jump>0)&&!(p.dash>0)&&hypot(p.x-e.x-cos(e.ba)*26,p.y-e.y-sin(e.ba)*26)<30){e.got=1;if(srHit(pw*.95,e.x,e.y)!=='p'){p.vx+=cos(e.ba)*240;p.vy+=sin(e.ba)*240}}
   if(b||e.tm<0){if(b){fx.shake(6);snd('slam')}e.srOpen=1.7;rest(1.6)}}return}
 if(e.m==='gust'){if(!e.n){lock();if(e.tm<0){e.n=1;e.tm=e.wt=1;hitNow(e);snd('steam');snd('lurch',3);gust(e.x,e.y+10,40)}}
  else{e.dir=e.ba;e.srOpen=max(e.srOpen,.3);const dx=p.x-e.x,dy=p.y-e.y,r=hypot(dx,dy);
   if(r<SRD.cone&&abs(angDiff(atan2(dy,dx),e.ba))<SRD.arc&&!(p.dash>0)&&!p.over){const v=(e.tm>.15?120:40)*dt;move(p,cos(e.ba)*v,sin(e.ba)*v,4.5);p.cold=SR.cold}
   if(e.tm<0){e.srOpen=1.5;rest(1.4)}}return}
 if(e.m==='throw'){if(!e.n){lock();if(e.tm<0){e.n=1;e.door=1;e.gx=e.x+cos(e.ba)*24;e.gy=e.y+sin(e.ba)*24;e.far=clamp(d+60,110,240);e.r=24;e.th=0;e.tm=e.wt=2;hitNow(e);snd('lance');snd('lurch',3)}}
  else{const v=300*dt,x=e.gx+cos(e.ba)*v,y=e.gy+sin(e.ba)*v,wall=solid(floor(x/T),floor(y/T));e.dir=e.ba;if(!wall){e.gx=x;e.gy=y;e.r+=v}e.th+=dt*13;
   if(!e.got&&!(p.jump>0)&&!(p.dash>0)&&hypot(p.x-e.gx,p.y-e.gy)<26){e.got=1;srHit(pw*1.15,e.gx-cos(e.ba)*12,e.gy-sin(e.ba)*12)}
   if(wall||e.r>=e.far||e.tm<0){e.door=2;e.ga=e.ba;fx.dust(e.gx,e.gy,18);fx.shake(6);snd('slam');snd('clank');e.punch=3;e.wait=0;rest(.8)}}return}
 if(e.m==='punch'){if(!e.n){e.dir=to;if(d>40&&e.tm>0){go(to,F.spd*1.9*sp);return}e.n=1;e.tm=e.wt=.65;windUp(e,.65,to,'slabs');e.ba=to;warn(e,1)}
  else if(e.n===1){lock();if(e.tm<0){e.n=2;e.tm=.3;hitNow(e);snd('swing');move(e,cos(e.ba)*12,sin(e.ba)*12,F.r);if(srReach(e,50,1)&&!(p.jump>0))srBite(e,pw*.75)}}
  else{e.dir=e.ba;if(e.tm<0){e.punch--;rest(e.punch>0?.35:1.5)}}return}
 if(e.m==='fetch'){if(!e.n){const a=atan2(e.gy-e.y,e.gx-e.x),r=hypot(e.gx-e.x,e.gy-e.y);e.dir=a;if(r>30&&e.tm>0){const x=e.x,y=e.y;go(a,F.spd*2*sp);if(hypot(e.x-x,e.y-y)<.2)e.tm-=dt*5;return}e.n=1;e.tm=e.wt=1.1;snd('creak')}
  else if(e.tm<0){e.door=0;e.punch=0;e.srOpen=.6;snd('clank');rest(.8)}return}
 rest(.6)}
machine('doorman',{foe:{name:'The Doorman',hp:950,dmg:12,spd:34,r:13,mass:40,xp:460,boss:1,line:'It holds the door. It has not been told for whom.'},
 look:{sz:4.8,w:132,h:128,tw:24,th:24,ll:30,lw:8,W:18,sw:11,sh:8,al:38,aw:6,fw:9,hw:21,hh:16,main:'red',jt:'joint',tr:'haz',eye:'#e6dcae',pack:'none',arm:'fist',slit:2,big:1,hd:'doorman',hs:'doormans',ch:'vest',wst:'full',hp:'coat',pd:'dome',fa:'cuffs',lg:'pillar',hr:'red',cr:'red'},
 blows:['hay','hook'],step:srBoss,parts:{arm:{name:'Doorman Arm',str:1.3,rt:.95,aff:['guard',12]},head:{name:'Doorman Face',aff:['guard',9]},legs:{name:'Doorman Shins',aff:['spd',8]},hull:{name:'Doorman Coat',aff:['hp',18]}},
 drop:{slot:'module',name:'House Key',uniq:'refund',text:'A kill gives some energy back.'}});

function srBossDraw(L,e){if(e.dead)return;const m=e.st==='slabs'?e.m:'',u=clamp(1-e.tm/(e.wt||1),0,1),red='#a8301f',
  dot=(x,y)=>box(red,x-1,y-1,3,3),warnL=f=>L.push([-1e6,()=>{g.globalAlpha=.85;f();g.globalAlpha=1}]),C=cos(e.ba||0),s=sin(e.ba||0);
 if(m==='slam'&&!e.n)warnL(()=>{for(let r=16;r<=SRD.slam;r+=7)for(const k of[-SRD.half,SRD.half])dot(e.x+C*r-s*k,e.y+s*r+C*k);for(let k=-SRD.half;k<=SRD.half;k+=7)dot(e.x+C*SRD.slam-s*k,e.y+s*SRD.slam+C*k);for(let k=-SRD.half;k<=SRD.half;k+=5)dot(e.x+C*(16+(SRD.slam-16)*u)-s*k,e.y+s*(16+(SRD.slam-16)*u)+C*k)});
 if(m==='push'&&!e.n)warnL(()=>{for(let r=30;r<160;r+=8)for(const k of[-22,22])dot(e.x+C*r-s*k,e.y+s*r+C*k);for(let k=-22;k<=22;k+=5)dot(e.x+C*(30+130*u)-s*k,e.y+s*(30+130*u)+C*k)});
 if(m==='gust'&&!e.n)warnL(()=>{for(const k of[-SRD.arc,SRD.arc])for(let r=30;r<SRD.cone;r+=9)dot(e.x+cos(e.ba+k)*r,e.y+sin(e.ba+k)*r);for(let a=-SRD.arc;a<=SRD.arc;a+=.06)dot(e.x+cos(e.ba+a)*(30+(SRD.cone-30)*u),e.y+sin(e.ba+a)*(30+(SRD.cone-30)*u))});
 if(m==='gust'&&e.n)L.push([e.y+60,()=>{for(let i=0;i<46;i++){const a=e.ba+(rnd(i,1,3)-.5)*2*SRD.arc,r=30+((rnd(i,2,3)+clock*1.7)%1)*(SRD.cone-40),x=e.x+cos(a)*r,y=e.y+sin(a)*r-10-rnd(i,3,3)*24;for(let k=0;k<5;k++)box(k?'#dfe5e6':'#ffffff',x-cos(a)*k*2,y-sin(a)*k*2,2,2)}}]);
 if(m==='throw'&&!e.n)warnL(()=>{for(let r=30;r<200;r+=8){const x=e.x+C*r,y=e.y+s*r;if(solid(floor(x/T),floor(y/T)))break;for(const k of[-20,20])dot(x-s*k,y+C*k)}});
 if(e.door===2){L.push([-1e6,()=>srFlat(e.gx,e.gy+4,e.ga||0)]);return}
 if(e.door===1){L.push([-1e6,()=>{g.globalAlpha=.3;oval(e.gx,e.gy+6,34,12,INK,1);g.globalAlpha=1}]);L.push([e.gy+20,()=>{g.save();g.translate(round(e.gx),round(e.gy-34));g.rotate(e.th);g.drawImage(srDoorPic(),-28,-48);g.restore()}]);return}
 const dir=facing(e.dir),side=cos(e.dir)<0?-1:1,open=e.srOpen>0;let X=e.x+(dir===2?side*34:dir===1?-42:40),Y=e.y+(dir===1?-2:11),a=0,sx=dir===2?.62:1,sy=1,z=dir===1?e.y-2:e.y+11;
 if(open){X=e.x+(dir===2?-side*30:dir===1?-54:56);a=(dir===2?-side:dir===1?-1:1)*.22;z=dir===2?e.y-3:z}
 if(m==='slam'){if(!e.n){const k=ease(u,0,.55);X=mix(X,e.x+C*18,k);Y=mix(Y,e.y+s*14,k)-30*k;sx=mix(sx,1,k);sy=1+.08*k;a=-C*.5*k;z=s<-.3?e.y-3:e.y+14}else{L.push([-1e6,()=>srFlat(e.x+C*14,e.y+s*14+4,e.ba)]);return}}
 if(m==='push'){X=e.x+C*(e.n?30:24)+(abs(s)>.8?30:0);Y=e.y+s*18+12;sx=.45+.55*abs(s);a=e.n?C*.14:0;z=Y}
 if(m==='gust'){const k=e.n?1:ease(u,0,.8);L.push([z,()=>{const w=50*sx,x0=X-w/2;box(LINE,x0-4,Y-98,w+8,100);box(RAMP.slate[2],x0-2,Y-96,w+4,96);box('#0f1216',x0+1,Y-93,w-2,91);for(let i=0;i<14;i++){const v=(rnd(i,4,2)+clock*2.3)%1;box('#dfe5e6',x0+2+v*(w-8),Y-90+rnd(i,5,2)*84,4,1)}
   g.save();g.translate(round(x0),round(Y));g.transform(sx*(1-.55*k),-.3*k,0,1,0,0);g.drawImage(srDoorPic(),-3,-95);g.restore()}]);return}
 if(m==='throw'&&!e.n){X=e.x-C*34*u+(dir===2?0:side*30);Y=e.y-s*20*u+8-26*u;a=-side*.9*u;z=e.y+14}
 if(m==='fetch'&&e.n){L.push([e.gy+2,()=>{const k=ease(u,.1,.9);srDoor(mix(e.gx,X,k),mix(e.gy+4,Y,k),(1-k)*(e.ga||0),mix(.9,sx,k),mix(.5,1,k))}]);return}
 {const s_=X<e.x?1:-1,lx=s_*24*sx,ly=-56*sy,C_=carry(e,[[X+cos(a)*lx-sin(a)*ly,Y+sin(a)*lx+cos(a)*ly]],1.25);X+=C_.off[0];Y+=C_.off[1]*.5;L.push([z,()=>{srDoor(X,Y,a,sx,sy);if(z>e.y)gripHand(e,...C_.at[0])}])}}

// ---- the drop, and the walls of the last terrace ----
const SR_DROP=18;MAT[SR_DROP]={hp:Infinity};
const srTile=drawTile;drawTile=function(c,n,x,y,X,Y){const here=S.zone==='stair',m=here?at(x,y):0;
 if(here&&m===SR_DROP){const q=(col,a,b,w,h)=>{c.fillStyle=col;c.fillRect(X+a,Y+b,w,h)};n.fillStyle=NRM(0,0);n.fillRect(X,Y,16,16);q('#1b222b',0,0,16,16);
  for(let k=0;k<3;k++)if(rnd(x,y,k+70)<.3)q('#252e39',floor(rnd(x,y,k+71)*10),floor(rnd(x,y,k+72)*14),6,1);
  const up=d=>at(x,y-d)!==SR_DROP;for(let d=1;d<=3;d++)if(up(d)){for(let i=0;i<16;i++){const h=rnd((x*16+i)>>2,y,11)*5|0;for(let j=0;j<16;j++){const v=(d-1)*16+j;if(v<40-h)q(v<3?SR_SN[0]:v<6?SR_SN[2]:v<20?((x*16+i>>2)%3?SR_RK[1]:SR_RK[2]):SR_RK[3],i,j,1,1)}}break}
  if(at(x-1,y)!==SR_DROP)q(LINE,0,0,2,16);if(at(x+1,y)!==SR_DROP)q(LINE,14,0,2,16);if(at(x,y+1)!==SR_DROP){q(SR_SN[1],0,12,16,4);q(LINE,0,11,16,1)}return}
 srTile(c,n,x,y,X,Y);
 if(here&&m===HULL){const q=(col,a,b,w,h)=>{c.fillStyle=col;c.fillRect(X+a,Y+b,w,h)},low=at(x,y+1)!==HULL;q('#5f656c',0,0,16,16);
  for(let j=0;j<2;j++){const o=(x*16+j*9+y*5)%16;q('#454a51',0,j*8+7,16,1);q('#454a51',o,j*8,1,8);q('#7c8288',(o+1)%16,j*8,1,7)}
  if(at(x,y-1)!==HULL){q(SR_SN[0],0,0,16,4);for(let i=0;i<16;i+=2)q(SR_SN[1],i,4,2,rnd(x*16+i,y,4)*3|0)}if(low){q('#2f3338',0,9,16,7);q(LINE,0,15,16,1)}}};

// ---- furniture ----
Object.assign(BUILT,{
 srFire:{w:1,h:1,m:STEEL,d(P){P.q(LINE,1,3,14,12);P.q(GUNM[1],2,4,12,5);P.q('#d8622a',4,4,8,3);P.q(GUNM[2],3,9,10,4);for(const x of[3,11])P.q(GUNM[3],x,12,2,4)}},
 srStove:{w:2,h:2,m:STEEL,d(P){P.q(LINE,2,4,28,27);P.q('#5a2f24',3,5,26,24);P.q('#7a4431',3,5,26,4);P.q(LINE,8,13,16,11);P.q('#d8622a',10,17,12,6);P.q('#ffd27a',13,19,6,3);for(const x of[13,18])P.q(LINE,x,13,1,11);P.q(LINE,20,0,8,8);P.q(GUNM[2],21,0,6,7)}},
 srWinch:{w:3,h:2,m:STEEL,d(P){P.q(LINE,0,4,48,27);P.q(GUNM[2],1,5,46,25);for(const x of[5,28]){P.q(LINE,x-1,7,17,19);P.q(GUNM[1],x,8,15,17);for(let y=10;y<24;y+=3)P.q(GUNM[3],x,y,15,1);P.q(SR_SN[0],x,8,15,2)}P.q('#9a4038',21,14,6,8)}},
 srSled:{w:3,h:1,m:STUFF,d(P){P.q(LINE,1,3,46,9);P.q('#7a3630',2,4,44,6);P.q(SR_SN[0],6,3,30,3);for(const x of[6,22,38])P.q(LINE,x,11,3,4);P.q(GUNM[0],0,14,48,2)}},
 srBench:{w:2,h:1,m:STUFF,d(P){P.q(LINE,0,4,32,10);P.q('#6e6358',1,5,30,4);P.q(SR_SN[0],3,4,22,2);for(const x of[3,27])P.q(LINE,x,11,2,5)}}});

// ---- every tick ----
function srStep(dt){const D_=srS(),p=S.p;
 // the last terrace is stone like the rest of the mountain
 if(!D_.floor){D_.floor=1;for(let y=AR.y;y<AR.y+AR.h;y++)for(let x=AR.x-1;x<AR.x+AR.w;x++)if(S.fl[y*W+x]===FL.ARENA)S.fl[y*W+x]=(x+y*2)%17<3?FL.SRSNOW:FL.SRSLAB;allDirty()}
 if(p.over){p.cold=0;D_.hold=null;D_.rise=[];return}
 srHoldStep(dt);
 for(const e of S.E)if(e.stun>0&&e.srm){e.srm='';if(e.k.endsWith('2'))e.k=e.k.slice(0,-1)}
 const warm=srWarm(p);D_.warm=warm?1:0;p.cold=warm?max(0,(p.cold||0)-SR.cold/SR.thaw*dt):min(SR.cold,(p.cold||0)+SR.cold/SR.freeze*dt);
 // with no arms left the door is on the floor for good
 for(const e of S.E)if(e.k==='doorman'&&!e.door&&armless(e)){e.door=2;e.gx=e.x+34;e.gy=e.y+14;e.ga=PI/2}
 D_.fires=D_.fires.filter(q=>(q.t-=dt)>0);
 for(const q of[...D_.rise])if((q.t-=dt)<=0){D_.rise.splice(D_.rise.indexOf(q),1);const e=foe('empty',q.x,q.y,q.lvl,'','');e.srUp=1;e.st='walk';e.wait=.9;e.hp=round(e.mx*.55);S.E.push(e);fx.dust(q.x,q.y+4,8);snd('clank')}
 // hot coals burn out where they land
 for(const m of S.marks)if(m.coal&&m.t<dt*1.5&&!m.out){m.out=1;fx.sparks(m.x,m.y,-PI/2,8)}}
const srToTown=toTown;toTown=function(stash){if(S.p)S.p.cold=0;if(S.sr)S.sr.hold=null;return srToTown(stash)};
const srBuild=buildZone;buildZone=function(){if(S?.p&&S.zone!=='stair')S.p.cold=0;return srBuild()};
// Oda is gone. Nothing of hers is heard up here, not even an empty line. (ui.js comes later, so this waits for it)
RADIO.stair='';
addEventListener('DOMContentLoaded',()=>{const h=hear;hear=function(t,...a){if(!t||S&&S.zone==='stair'&&Object.values(RADIO).includes(t))return;return h(t,...a)}});

// ---- what is drawn besides the machines ----
let srCarIm=null;
// a cable car on its last rope, with nobody at the windows
const srCarPic=()=>srCarIm||(srCarIm=srInk(430,190,b0=>{const b=(c,x,y,w=1,h=1)=>b0(c,x+120,y+18,w,h);const R=RAMP.red,S_=RAMP.slate;for(let x=-118;x<308;x++){const y=16+x*.13;b(S_[2],x,y,1,2);b(S_[1],x,y-1)}b(S_[1],84,14,24,9);b(S_[0],84,14,24,2);b(RAMP.dark[1],87,24,6,5);b(RAMP.dark[1],100,24,6,5);b(S_[1],93,28,6,34);b(S_[0],93,28,2,34);b(S_[2],72,58,48,5);
 for(let y=0;y<78;y++){const e=y<6?6-y:y>70?y-70:0;for(let i=e;i<112-e;i++){const v=rnd((i+40)>>3,y>>3,4);b(y<8?R[0]:i<8?R[0]:i>98?R[2]:v<.1?R[2]:R[1],40+i,64+y)}}for(let k=0;k<4;k++){const x=50+k*25;b(RAMP.dark[2],x,80,18,24);b('#4c5862',x+1,81,16,22);for(let i=0;i<9;i++)b('#6c7a85',x+3+i,81+i*2,2,2);b(SR_SN[0],x,102,18,2)}b(RAMP.haz[1],40,110,112,3);b(R[2],40,128,112,3);for(let i=0;i<108;i++)b(SR_SN[rnd(i>>2,3,4)>.4?0:1],42+i,58+3*rnd(i>>2,1,7),1,6);
 for(let k=0;k<9;k++)b(SR_SN[0],48+k*12,141,3,3+rnd(k,2,2)*9)}));
const SR_CAR={x:56,y:HALF-3};
function srFlame(x,y,k,big=1){for(let i=0;i<4;i++){const h=(5+3*sin(clock*9+i*2.1+k)+(i===1||i===2?4:0))*big;box(SR_COAL[2],x-6*big+i*3*big,y-h,3*big,h);box(SR_COAL[1],x-6*big+i*3*big,y-h*.7,3*big,h*.7)}box(SR_COAL[0],x-3*big,y-4*big,6*big,4*big)}
function srLayer(L,vis){const D_=srS(),p=S.p;
 for(const e of S.E)if(!e.dead){if(e.k==='doorman')srBossDraw(L,e);
  else if(e.k==='sniper2')L.push([e.y+40,()=>{if(floor(clock*10)&1){const x=e.x+cos(e.dir)*50,y=e.y+sin(e.dir)*50-14;box('#ffffff',x-3,y,7,1);box('#ffffff',x,y-3,1,7)}}]);
  else if(e.srm==='crouch'||e.srm==='jab'||e.srm==='bite'||e.srm==='swat')L.push([-1e6,()=>{const r=e.srm==='jab'?42:e.srm==='crouch'?70:28;g.globalAlpha=.8;for(let k=e.srm==='crouch'?18:0;k<r;k+=6)if(e.srm==='crouch'||e.srm==='jab')box('#a8301f',e.x+cos(e.dir)*k-1,e.y+sin(e.dir)*k-1,3,3);if(e.srm==='bite'||e.srm==='swat')for(let a=-1;a<=1;a+=.25)box('#a8301f',e.x+cos(e.dir+a)*r-1,e.y+sin(e.dir+a)*r-1,3,3);g.globalAlpha=1}])}
 SR_FIRES.forEach(([x,y],i)=>{const X=x*T+8,Y=y*T+7;if(vis(X,Y,60))L.push([y*T+17,()=>{if(x>=AR.x){box(LINE,X-8,Y-1,16,9);box(GUNM[1],X-7,Y,14,5)}g.globalAlpha=.16;disk(X,Y,22+2*sin(clock*7+i),'#ff9a3e');g.globalAlpha=1;srFlame(X,Y,i)}])});
 for(const q of D_.fires)L.push([q.y+2,()=>{box(LINE,q.x-9,q.y-2,18,7);box(RAMP.rust[2],q.x-8,q.y-1,16,5);srFlame(q.x,q.y,3,min(1,.4+q.t/6))}]);
 // a suit that has not finished
 for(const q of D_.rise)L.push([q.y,()=>{const k=q.t<1?sin(clock*40)*1.6:0,up=q.t<.7?(1-q.t/.7)*16:0;for(const[x,y,w,h,c]of[[-11,-3,10,6,RAMP.pale[1]],[2,-1,11,5,RAMP.pale[2]],[-4,-7,9,8,RAMP.dark[1]],[-8,2,14,3,RAMP.haz[2]]]){const Y=q.y+y-up*(x<0?1:.6);box(LINE,q.x+x+k-1,Y-1,w+2,h+2);box(c,q.x+x+k,Y,w,h)}}]);
 // the car, and the ropes of the bridge
 const X=SR_CAR.x*T,Y=SR_CAR.y*T;if(vis(X+90,Y-60,320))L.push([Y,()=>g.drawImage(srCarPic(),X-120,Y-160)]);
 for(const row of[30,35])if(vis(58*T,row*T,260))L.push([row*T+(row>32?2:-2),()=>{const y=row*T;for(let x=47*T;x<=69*T;x+=44){box(LINE,x-2,y-15,5,17);box(RAMP.slate[1],x-1,y-14,3,15);box(SR_SN[0],x-1,y-15,3,2)}for(let x=47*T;x<69*T;x+=44)cable(x,y-12,min(x+44,69*T),y-12,4)}]);
 // the hold, and the cold on your shoulders
 const h=D_.hold,q=h&&srFind(h.hid);if(q)L.push([p.y+3,()=>{cable(q.x+cos(q.dir)*16,q.y-14,p.x,p.y-12,2);box(LINE,p.x-6,p.y-15,12,7);box(GUNM[1],p.x-5,p.y-14,10,5)}]);
 if((p.cold||0)>.04&&!p.over)L.push([p.y+2,()=>{const n=round(p.cold/SR.cold*5);for(let i=0;i<n;i++)for(const k of[-1,1]){box('#f6f7f4',p.x+k*(8-i*1.3)-1,p.y-31-(i>2?2:0),3,2)}if((clock*.7)%1<.35){const u=((clock*.7)%1)/.35,d=cos(p.face)<0?-1:1;g.globalAlpha=(1-u)*p.cold/SR.cold;disk(p.x+d*(8+u*9),p.y-34-u*4,2+u*3,'#ffffff');g.globalAlpha=1}}])}

// ---- the stage ----
stage('stair',{name:'The Stair',job:'The air is clean up here. Somebody still minds the door.',amb:'#465364',dark:.12,floor:['#80878e','#8d949b','#6e757c'],joint:'#454a51',hi:'#c3cbd0',ground:SR_SN,rock:['#5f656c','#7c8288','#454a51'],panel:['#7c8288','#aeb8bf','#454a51','#5f656c'],accent:'#9a4038',
 foes:{whiteg:3,empty:3,sled:3,sniper:2,stove:2},boss:'doorman',giant:'porter',hard:{ramp:3.8,chief:3.2,bite:1.55},deep:8,song:'three',look:{room:'slab',open:'ash',rock:'slag',wild:1},lamp:'130,145,172',
 squads:[['whiteg','empty'],['sled','sled'],['sled','sled','sled'],['sniper','whiteg'],['stove','empty','empty'],['empty','empty'],['whiteg','whiteg'],['sniper','sled','sled']],
 minis:{srnight:{k:'whiteg',n:'Night Porter',line:'No arrivals after dark. It is always after dark somewhere.',trick:'again'},srboiler:{k:'stove',n:'Old Boiler',line:'It was told to keep them warm.',trick:'wave'}},
 keeps:{srticket:['Lift ticket','One way. Up.'],srmitten:['Mitten','Child size. The other one is not here.'],srguests:['Guest list','Every name ticked. None ticked out.'],srflask:['Flask','Half full. Frozen solid.'],srbadge:['Staff badge','DOOR. No name.'],srrope:['Rope end','Cut from above.']},
 step:srStep,layer:srLayer,enter(){S.p.cold=0;if(S.sr)S.sr.hold=null},
 lay(M){S.sr=null;const N=FL.SRSNOW,P=FL.SRSTEP,B=FL.SRSLAB,put=(k,l)=>{for(const[x,y]of l)M.put(k,x,y)},masts=l=>{for(const[x,y]of l)M.mast(x,y)};
  M.shelter(DEP,[[DEP.w-1,3,1,4]]);
  const fires=()=>{for(const[x,y]of SR_FIRES)if(x<AR.x)M.put('srFire',x,y);for(const[x,y]of SR_STOVES)M.put('srStove',x,y)};
  // the foot of it: an open slope, and the gate posts
  M.beat('hall','The Foot',15,22,31,21);M.rough(14,21,32,23,N);M.lane([[14,HALF],[46,HALF]],4,B);M.add('hall',23,23,21,19,'lane');
  for(const x of[24,34])for(const y of[29,35])M.fill(x,y,2,1,CONC);put('srBench',[[17,36],[37,24]]);put('crateS',[[28,40],[43,27],[21,22]]);masts([[16,23],[44,42],[30,42]]);M.find('keep',20,41);M.find('chest',43,23);
  // the drop, the bridge, the car
  M.fill(46,8,24,50,SR_DROP);M.pave(45,30,26,5,FL.SRPLANK);M.hold(45,30,26,5);M.beat('set','The Cable Car',46,18,24,26);M.add('hall',52,31,12,3,'lane');
  // the winch station
  M.beat('hall','The Winch House',70,24,21,31);M.rough(70,23,21,33,N,1.6);M.pave(72,27,16,12,B);M.lane([[70,HALF],[83,HALF],[83,52],[93,52]],4,B);
  for(const y of[25,36,44])put('srWinch',[[73,y],[86,y-1]]);M.fill(76,41,5,1,PANEL);M.fill(86,30,4,1,PANEL);put('crateL',[[72,47],[87,39]]);M.add('hall',72,26,18,12,'lane');M.add('side',71,39,10,13,'field');masts([[71,24],[89,24],[89,54]]);M.find('keep',73,53);M.find('chest',89,27);
  // the long flight, with a landing half way
  M.fill(91,1,2,48,HULL);M.fill(91,56,20,3,HULL);M.beat('set','The Long Flight',93,9,16,47);M.pave(94,9,13,47,P);M.pave(93,27,16,10,B);M.pave(91,50,4,5,B);
  M.fill(93,37,2,12,HULL);M.fill(107,37,2,19,HULL);M.fill(93,14,2,13,HULL);M.fill(107,17,2,10,HULL);
  M.add('hall',96,40,9,10,'lane');M.add('hall',96,15,9,10,'lane');M.add('side',95,28,12,8,'field');put('srBench',[[94,29],[105,35]]);masts([[94,49],[106,49],[94,27],[106,27],[94,9],[106,9]]);M.find('keep',107,28);M.find('plate',94,55);
  // the sled yard
  M.fill(109,17,2,42,HULL);M.pave(106,10,6,5,B);M.beat('roam','The Sled Yard',111,6,21,49);M.rough(110,5,23,52,N,2);
  const den=M.box('den',113,45,13,10,'house');M.pave(117,45,4,1,FL.ROOM);M.wallLamps(den,2);M.shut(den);M.find('cache',119,50);M.find('keep',115,53);M.find('plate',124,53);
  M.lane([[108,12],[126,12],[126,50],[138,50]],4,N);M.add('room',112,16,12,12,'field');M.add('room',112,31,12,11,'field');M.add('side',121,6,11,11,'field');
  put('srSled',[[114,18],[119,29],[128,27],[112,38],[121,35],[128,35],[115,9]]);put('crateS',[[130,10],[113,23],[122,21]]);M.fill(118,24,4,1,CONC);M.fill(113,33,1,4,CONC);masts([[112,7],[130,7],[112,29],[130,39],[131,55]]);M.find('chest',130,19);
  // the terrace
  M.fill(133,1,2,46,HULL);M.fill(133,54,2,9,HULL);M.pave(132,48,4,5,B);M.fill(135,38,3,2,HULL);M.fill(142,38,15,2,HULL);
  M.beat('arena','The Terrace',135,40,22,21);M.pave(135,40,22,21,B);M.rough(136,57,20,6,N,1);M.add('arena',139,42,16,17,'yard');
  for(const[x,y]of[[139,44],[151,45],[139,55],[151,55]])M.fill(x,y,2,2,CONC);put('srSled',[[144,58]]);put('srBench',[[153,51]]);masts([[136,41],[155,41],[136,59],[155,59]]);M.find('cache',154,58);M.find('plate',155,41);
  // the porch, in front of the door
  M.fill(135,23,23,2,HULL);M.beat('hall','The Porch',135,25,22,13);M.pave(135,25,22,13,B);M.lane([[139,48],[139,HALF],[END.x+2,HALF]],4,B);M.pave(138,37,4,4,B);
  M.fill(146,25,2,5,HULL);M.fill(150,35,2,3,HULL);for(const x of[143,149,154])M.fill(x,27,1,2,CONC);M.add('hall',142,27,13,10,'lane');put('srBench',[[136,26],[152,36]]);masts([[136,36],[155,26]]);M.find('keep',136,27);
  M.shelter(END,[[0,3,1,4],[END.w-1,3,1,4]]);M.lane([[END.x+END.w-1,HALF],[AR.x-1,HALF]],4,B);fires()}});
