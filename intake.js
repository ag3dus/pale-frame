// ===== INTAKE: the hospital where everybody was seated. White tile, chairs on rails =====
floorKind('IKCLINIC',(c,n,x,y,X,Y,f,put,q)=>{for(let j=0;j<16;j++)for(let i=0;i<16;i++){const a=rnd(x*2+(i>>3),y*2+(j>>3),5),v=rnd((x*16+i)>>2,(y*16+j)>>2,9);q(a<.05?'#8f9a92':a<.2?'#bcc3ba':v>.8?'#d3d6cc':'#c8ccc2',i,j,1,1,0,0)}for(const k of[7,15]){const G_=k<15?'#b3b9af':'#9fa69c';q(G_,k,0,1,16,-.3,0);q(G_,0,k,16,1,-.3,0)}const h=rnd(x,y,31);if(h<.06){const i=ri(0,1)*8,j=ri(0,1)*8;q('#77736a',i,j,7,7,-1,0);q('#645f57',i+1,j+2,5,3,-1,0)}else if(h<.16){let a=ri(1,14);for(let b=0;b<16;b++){q('#8f968d',a,b,1,1,-.6,0);if(random()<.5)a=clamp(a+(h<.11?1:-1),0,15)}}});
floorKind('IKTRACK',(c,n,x,y,X,Y,f,put,q)=>{const r=(((y-31)%3)+3)%3;for(let j=0;j<16;j++)for(let i=0;i<16;i++)q(rnd((x*16+i)>>1,(y*16+j)>>1,4)>.7?'#5f6660':'#565d57',i,j,1,1,-.4,0);if(r===0){q('#a3aaa0',0,2,16,2,.6,0);q('#2c302c',0,4,16,1,-1,0);q('#8a3a30',0,0,16,1,0,0)}if(r===2){q('#a3aaa0',0,11,16,2,.6,0);q('#2c302c',0,13,16,1,-1,0);q('#8a3a30',0,15,16,1,0,0)}if(x%2===0)q('#454b46',6,r===0?5:0,4,r===2?11:16,-.4,0)});
Object.assign(FACES,{mute:`
..1ttt2.. ..1ttt2.. ..11ttt..
.1ttttt2. .1ttttt2. .1ttttt2.
111111122 111111122 111111122
okEkkkko2 444444444 o1okkEkko
okkkkkko2 112222223 o1okkkkko
1tttttt23 tttttttt3 1ttttttt.
1tttttt23 122222223 .1tttttt2
.444444.. .1222223. ..444444.
.tttttt3. .1222223. ..ttttt3.
..4444... ..22223.. ...4444..`,mirror:`
..bbbbb.. ...112... ...bbbbb.
.bbkkkbb. ..11122.. ..bbkkkbb
.bkkEkkb. ..11122.. ..bkkEkkb
.bbkkkbb. .4444444. .4bbkkkbb
.1bbbbb2. .1122223. .11bbbbb.
.bkbbkb3. .1122223. .1bbkbbk.
.1111112. .1222223. .1111111.
.4444443. .1222223. .1444444.
.1111123. .1222223. ..111112.
..44443.. ..22223.. ...4444..
...122... ...433... ....122..`,osei:`
.....tttttt...... ......tttttt..... ......tttttt.....
...tttttttttt.... ....tttttttttt... ....tttttttttt...
..tttttttttttt... ...tttttttttttt.. ...tttttttttttt..
..44444444444444. .44444444444444.. ..444444444444444
..obbbbbb4kkkkk4. .4.111111122222.. ..11obbbbb4kkkkk4
..obkkkbb4kttEk4. .4.111111122222.. ..11obkkkb4kttEk4
..okkEkko4ktEEk4. .4.111111122222.. ..11okkEko4ktEEk4
..obkkkbo4kEEEk4. .4.111111122223.. ..11obkkko4kEEEk4
..obbbbob4kkkkk4. .4.444444444444.. ..444obbob4kkkkk4
..oobbobbo44444.. ...111111222223.. ..1oobbobbo44444.
...obkokbbkbbo... ...111111222223.. ...1obbkokbbkbo..
...tttttttttt3... ...tttttttttttt.. ...1tttttttttt3..
...t444444444t... ....1111222233... ....t444444444t..
...tttttttttt3... ....1111222233... ....tttttttttt3..
...t44444444t3... ....tttttttttt... ....t44444444t3..
....tttttttt3.... .....11222233.... .....tttttttt3...
.....444444...... ......222333..... ......444444.....`,oseis:`
..ttttt.. ..ttttt.. ..ttttt..
.ttttttt. .ttttttt. .ttttttt.
.4444444. .4444444. .44444444
.obb4kkk4 .1111222. .1ob4kkk4
.okE4tEk4 .1111222. .1kE4tEk4
.oob4kkk4 .4444444. .1ob4kkk4
.ttttttt. .ttttttt. .1tttttt.
.t44444t. .1122233. .1t4444t.
..ttttt.. ..22233.. ..ttttt..`});
const IK_LOOK_ORDERLY={sz:1.6,tw:16,th:13,ll:18,lw:6,W:11,sw:7,sh:4,al:24,aw:5,fw:6,main:'pearl',jt:'joint',tr:'sea',eye:'#7fd0d6',arm:'palm',hd:'mute',ch:'smooth',wst:'full',hp:'box',pd:'dome',fa:'cuffs',lg:'pillar',pack:'none'};
const IK_LOOK_SURGEON={sz:.6,tw:8,th:13,ll:26,lw:2,W:6,sw:4,sh:3,al:21,aw:2,fw:3,main:'sea',jt:'pale',tr:'bone',eye:'#e6dcae',arm:'blade',hd:'mirror',ch:'corset',wst:'cord',hp:'tails',pd:'lames',fa:'stick',lg:'stilt',pack:'spines'};
const IK_LOOK_OSEI={sz:4.2,w:112,h:118,tw:18,th:22,ll:36,lw:5,W:14,sw:9,sh:6,al:38,aw:4,fw:7,hw:17,hh:17,hs:'oseis',main:'pearl',jt:'flesh',tr:'sea',eye:'#7fd0d6',pack:'none',arm:'fist',slit:2,big:1,hd:'osei',ch:'gorget',wst:'full',hp:'skirt',pd:'lames',fa:'cuffs',lg:'long',hr:'bone',cr:'dark'};
let ikLineIm=null;
// the seating line: chairs hung from a rail in the ceiling, a lamp over each
function ikLinePic(){if(ikLineIm)return ikLineIm;const L=420,c=mk(L,124),q=c.getContext('2d'),b=(k,x,y,w=1,h=1)=>{q.fillStyle=k;q.fillRect(x,y,w,h)};
 b(LINE,0,0,L,124);for(let y=1;y<118;y++)for(let x=0;x<L;x++){const v=rnd(x>>4,y>>3,3);b(y>84?(v<.12?'#567069':'#4d645e'):v<.06?'#9aa198':v<.25?'#b4bab0':'#c0c5bb',x,y)}
 for(let y=6;y<118;y+=8)b(y>84?'#3f534e':'#989f96',0,y,L);for(let y=0;y<14;y++)for(let x=(y&1)*8;x<L;x+=16)b(y>9?'#3f534e':'#989f96',x,y*8+6,1,8);b('#8a3a30',0,83,L,3);
 b(LINE,0,16,L,9);b(GUNM[1],0,17,L,6);b(GUNM[0],0,17,L,1);
 for(let i=0;i<6;i++){const x=26+i*72,e=i===3;b(LINE,x+13,24,6,18);b(GUNM[2],x+14,24,4,18);
  if(e){b(LINE,x+4,40,24,5);b(GUNM[1],x+5,41,22,3);continue}
  b(LINE,x+3,40,26,42);b('#7a3630',x+4,41,24,38);b('#8f4438',x+4,41,24,3);b('#592722',x+22,44,6,35);b(LINE,x+9,34,14,12);b('#a9a79f',x+10,35,12,9);b('#c4c1b6',x+10,35,12,2);
  b(LINE,x-2,74,36,14);b('#8f4438',x-1,75,34,5);b('#592722',x-1,80,34,7);for(const s of[-4,30]){b(LINE,x+s,62,7,20);b('#a9a79f',x+s+1,63,5,4);b(GUNM[2],x+s+1,68,5,13)}
  for(const y of[52,64]){b(LINE,x+3,y-1,26,5);b('#a08d6c',x+3,y,26,3);b('#c9c6ba',x+13,y,5,3)}b(LINE,x+3,87,26,20);b(GUNM[2],x+5,88,22,6);b(LINE,x+4,94,24,1);b(GUNM[1],x+5,95,22,6);if(i===1||i===4){b('#5e1c1c',x+9,70,9,3);b('#5e1c1c',x+16,73,3,9);b('#5e1c1c',x+10,92,3,22);b('#3d1214',x+6,114,11,3)}}
 b(LINE,0,118,L,6);b('#8b928a',0,119,L,2);return ikLineIm=c}

// ---- what the stage keeps between ticks. Saved with the game. held = your own things, the items themselves, so they are never lost ----
const ikS=()=>S.ik||(S.ik={held:[],hold:null,con:0,dead:0,ax:0,ay:0,at:3,ch:1.2});
const ikId=e=>e.hid||(e.hid=1+floor(random()*1e9)),ikFind=id=>S.E.find(e=>e.hid===id&&!e.dead);
const ikPW=e=>FOES[e.k].dmg*sting(e)*(e.el?1.25:1);
const ikArms=e=>!lost(e,'R')||!lost(e,'L');
const IK={grab:1.2,ride:.9,shut:.9,trick:14,keep:12,chair:58,every:2.7,line:[42,86],armR:20};

// ---- your things, taken and given back ----
const ikWeapons=()=>HANDS.filter(k=>S.p.eq[k]).length+[0,1,2,3].filter(i=>builtIn(i)).length;
// what may be cut off you. Never the last thing you can fight with, never a back arm that still holds something
function ikCand(armsOnly){const p=S.p,K=['weapon','weapon2','weapon3','weapon4','arm1','arm2','arm3','arm4',...(armsOnly?[]:['head','body','legs'])];
 return K.filter(k=>{if(!p.eq[k]||k===lent)return false;const h=HANDS.indexOf(k),a=k.startsWith('arm')?+k[3]-1:-1;
  if(h>=0&&ikWeapons()<2)return false;if(a>=0&&builtIn(a)&&ikWeapons()<2)return false;if(a>1&&p.eq['weapon'+(a+1)])return false;return true})}
function ikTake(e,boss){const p=S.p,D_=ikS(),l=ikCand(boss);if(!l.length||D_.held.some(h=>h.hid===e.hid&&e.hid))return false;const k=pick(l),it=p.eq[k],hp=p.hp;
 p.eq[k]=null;D_.held.push({it,k,hid:ikId(e),t:boss?0:IK.keep,boss:boss?1:0,lost:0});stats();D_.held.at(-1).lost=max(0,hp-p.hp);
 fx.blood(p.x,p.y,atan2(p.y-e.y,p.x-e.x),18,14);fx.sparks(p.x,p.y-16,e.dir,14);fx.shake(5);snd('tear');snd('clank');toast('It has your '+it.name,'boss');return true}
function ikBack(h){const D_=ikS(),i=D_.held.indexOf(h);if(i<0)return;D_.held.splice(i,1);const p=S.p,k=h.k,on=!p.eq[k]&&hasArm(k);
 if(on)p.eq[k]=h.it;else p.inv.push(h.it);emptyBuilt();stats();p.hp=min(D.hp,p.hp+(on?h.lost:0));snd('gear');toast(h.it.name+(on?' is back on':' is back, in your pack'),'up')}
const ikBackAll=()=>{if(S.ik)for(const h of[...S.ik.held])ikBack(h)};
// riding the lift away from here is leaving the stage as well
const ikToTown=toTown;toTown=function(stash){ikBackAll();if(S.ik)S.ik.hold=null;return ikToTown(stash)};

// ---- being held. Never longer than IK.grab, and moving, rolling, swinging or hurting it ends it ----
function ikGrab(e,k){const p=S.p,D_=ikS();if(D_.hold||p.over||p.dash>0||p.jump>0)return false;D_.hold={k,hid:ikId(e),t:0,hp:e.hp,x:p.x,y:p.y,mv:0};fx.shake(4);snd('clank');snd('servo');return true}
function ikHoldStep(dt){const D_=ikS(),h=D_.hold,p=S.p;if(!h)return;h.t+=dt;const e=ikFind(h.hid);if(hypot(p.ux||0,p.uy||0)>15)h.mv+=dt;
 const swung=e&&p.sw>=0&&abs(angDiff(atan2(e.y-p.y,e.x-p.x),p.face))<1.4;
 if(!e||p.over||e.stun>0||p.dash>0||swung||e.hp<h.hp-.01||h.mv>=.35||h.t>=(IK[h.k]||IK.grab)-.06){D_.hold=null;p.inv_t=max(p.inv_t,.35);fx.dust(p.x,p.y+4,6);snd('snap');if(e){e.ikm='rest';e.ikt=1.4}return}
 if(h.k==='ride'){h.x=e.x-cos(e.dir)*7;h.y=e.y+1-sin(e.dir)*5}else if(h.k==='grab'){h.x=e.x+cos(e.dir)*17;h.y=e.y+sin(e.dir)*12}
 move(p,h.x-p.x,h.y-p.y,4.5);p.vx=p.vy=0}
// a blow of theirs. true = it went in: not rolled, not parried, not guarded
function ikBite(e,d){const p=S.p,h=p.hp,b=S.blocks||0;const r=meet(p,d,e);return r!=='p'&&p.hp<h&&(S.blocks||0)===b&&!p.over}
const ikReach=(e,r,a)=>{const p=S.p,d=hypot(p.x-e.x,p.y-e.y);return d<r&&(d<12||abs(angDiff(atan2(p.y-e.y,p.x-e.x),e.dir))<a)};
const ikWalk=(e,c,v=c.s)=>{e.wk+=v*gaitRate(e)};
function ikRest(e,c){if(e.ikm!=='rest')return false;if((e.ikt-=c.dt)<=0)e.ikm='';e.dir=turn(e,c.to);return true}
const ikMode=(e,m,t)=>{e.ikm=m;e.ikt=t};

// ---- the drawings. The mock's own, with what moves ----
const IK_DRAW={
 gurney(K){const{b,ph,am,cr,A,J,at,put,bar,hull,face,cast,out}=K,G=gore(K),z=b.z*(1-.4*cr),W_=RAMP.pearl;
  for(const s of[-1,1])for(const i of[-1,1]){const[f,h]=stepOfF(ph,(i+1)/4+(s>0?.5:0),am,9),P=[i*15,s*7,z],F=[i*18+f,s*9,h],Q=[i*20+f*.4,s*9,z*.55];put(at([F[0],F[1],0])[2]*.8,()=>{bar(P,Q,3,2.4,J);bar(Q,F,2.6,2,A);hull([F[0]-3,F[1],1.6],[F[0]+3,F[1],1.6],[1.6,1.6],[1.6,1.6],RAMP.dark)});cast(P,F,2.4)}
  put(at([0,0,0])[2],()=>{hull([-21,0,z+1],[21,0,z+1],[1.6,8],[1.6,8],RAMP.dark);hull([-20,0,z+5],[14,0,z+5],[3,7.4],[3,7.4],W_);G.ball([-13,0,z+9],5.5,W_,1);G.ball([-6,0,z+9.5],5.5,W_,1);G.ball([2,0,z+10],6.4,W_,1);G.ball([8,0,z+10],5,W_,1);for(const x of[-10,3])bar([x,-8,z+6],[x,8,z+13],2.6,2.6,RAMP.tan,{clean:1});bar([-19,-7,z+4],[-19,-10,z-5],4,2,W_)});cast([-20,0,z],[20,0,z],15);
  put(at([18,0,0])[2]+.5,()=>{bar([19,-8,z+2],[19,-8,z+13],2,2,A);bar([19,8,z+2],[19,8,z+13],2,2,A);bar([19,-8,z+13],[19,8,z+13],2.4,2.4,A);face([20,0,z+11],K.o.hd,0,1)});out.H=at([20,0,z+11])},
 drip:n=>function(K){const{b,ph,am,cr,A,J,at,put,bar,hull,face,cast,out}=K,G=gore(K),z=b.z*(1-.4*cr),D_=RAMP.dark;
  for(const[i,a]of[0.5,2.6,4.7].entries()){const[f,h]=stepOfF(ph,i/3,am,8),c=cos(a),s=sin(a),F=[c*14+f,s*14,h],Q=[c*9+f*.4,s*9,z+3];put(at([F[0],F[1],0])[2]*.7,()=>{bar([c*3,s*3,z],Q,3,2.4,D_);bar(Q,F,2.8,1.8,A)});cast([0,0,z],F,2)}
  put(at([0,0,0])[2],()=>{hull([-4,0,z+2],[4,0,z+2],[4,5],[4,5],A);bar([0,0,z+4],[0,0,z+38],3,2.4,D_);bar([0,-10,z+37],[0,10,z+37],2.4,2.4,D_)});cast([0,0,z],[0,0,z+30],5);
  for(const s of[-1,1]){const full=n>1||n&&s<0;put(at([0,s*10,0])[2]+s*.5,()=>{bar([0,s*10,z+37],[0,s*10,z+34],1.6,1.6,D_);if(full){G.ball([0,s*10,z+29],4.6,CORD,1);G.ball([0,s*10,z+24],5.2,CORD)}else{bar([0,s*10,z+34],[0,s*11,z+25],3,1,CORD);bar([0,s*10,z+34],[1,s*8,z+28],2,1,CORD)}G.hose([0,s*10,z+19],[8,s*16,z+2],[7,s*4,z+4])})}
  put(at([4,0,0])[2]+.8,()=>face([3,0,z+14],K.o.hd,0,1));put(at([18,6,0])[2]+1,()=>{G.cord(G.way([5,3,z+3],[14,12,z-4],[24,6,2],8),1.8,1.4,CORD);bar([24,6,2],[29,6,1.4],2,1,RAMP.bone)});out.H=at([3,0,z+14])},
 vacancy:open=>function(K){const sit=K.cr>.5,{b,ph,am,cr,A,J,at,put,bar,hull,face,cast,out}=K,z=b.z*(1-.4*cr),D_=RAMP.dark,W_=RAMP.pearl;
  for(const s of[-1,1])for(const i of[-1,1]){const[f,h]=stepOfF(ph,(i+1)/4+(s>0?.5:0),am,7);put(at([i*8+f,s*9,0])[2]*.8,()=>{bar([i*6,s*7,z],[i*9+f,s*10,h+1],3.2,2.6,J);hull([i*9+f-3,s*10,h+1.4],[i*9+f+3,s*10,h+1.4],[1.6,2],[1.6,2],D_)});cast([i*6,s*7,z],[i*9+f,s*10,0],3)}
  put(at([0,0,0])[2],()=>{hull([-9,0,z+1],[10,0,z+1],[2,9],[2,9],D_);hull([-8,0,z+5],[11,0,z+4],[2.6,8],[2.6,8],A)});cast([-9,0,z],[10,0,z],17);
  put(at([-9,0,0])[2]-.2,()=>{bar([-9,0,z+4],[-14,0,z+31],15,13,D_);bar([-8,0,z+6],[-12.6,0,z+29],11,9,A);bar([-9,-6,z+19],[-9,6,z+19],2.4,2.4,RAMP.tan);bar([-10,-6,z+12],[-10,6,z+12],2.4,2.4,RAMP.tan)});cast([-9,0,z],[-14,0,z+31],14);
  if(!sit)put(at([-14,0,0])[2],()=>face([-13,0,z+33],K.o.hd,0,1));
  for(const s of[-1,1])put(at([3,s*10,0])[2]+.4,()=>{bar([-9,s*10,z+13],[9,s*10,z+12],3.4,3.4,W_);bar([7,s*10,z+4],[7,s*10,z+11],2.4,2.4,D_);bar([9,s*10,z+14],[19,s*(open?14:6),z+16],3,2,RAMP.tan);bar([19,s*(open?14:6),z+16],[22,s*(open?15:2),z+14],3,2.2,W_)});out.H=at([-13,0,z+33])},
 chair(K){const{b,ph,A,J,at,put,bar,hull,cast,out}=K,z=b.z,D_=RAMP.dark,W_=RAMP.pearl;
  for(const s of[-1,1])for(const i of[-1,1])put(at([i*9,s*11,0])[2]*.8,()=>{bar([i*8,s*8,z],[i*10,s*11,3],3,2.4,J);hull([i*10-3,s*11,3],[i*10+3,s*11,3],[2.6,2],[2.6,2],D_)});cast([-10,0,0],[10,0,0],22);
  put(at([0,0,0])[2],()=>{hull([-11,0,z+1],[12,0,z+1],[2,13],[2,13],D_);hull([-10,0,z+6],[13,0,z+5],[3,11],[3,11],A)});
  put(at([-11,0,0])[2]-.2,()=>{bar([-11,0,z+5],[-16,0,z+38],21,19,D_);bar([-10,0,z+7],[-14.6,0,z+36],15,13,A);for(const h of[14,23])bar([-11.6,-9,z+h],[-11.6,9,z+h],2.6,2.6,RAMP.tan);bar([-16,0,z+38],[-17,0,z+45],9,9,W_)});cast([-11,0,z],[-16,0,z+40],18);
  for(const s of[-1,1])put(at([3,s*13,0])[2]+.4,()=>{bar([-10,s*13,z+16],[10,s*13,z+15],4,4,W_);bar([8,s*13,z+5],[8,s*13,z+14],3,3,D_)});out.H=at([-15,0,z+40])},
 console(K){const{at,put,bar,hull,face,cast,out}=K,D_=RAMP.dark,S_=RAMP.steel,W_=RAMP.pearl;
  put(at([0,0,0])[2],()=>{hull([-7,0,8],[5,0,8],[8,12],[8,12],S_);hull([-6,0,24],[2,0,24],[8,11],[8,11],W_);hull([2.5,0,24],[3.5,0,24],[5,8],[5,8],D_);bar([4,-6,27],[4,2,27],2,2,RAMP.sea);bar([4,-6,23],[4,6,23],1.6,1.6,RAMP.sea);bar([6,5,15],[6,8,15],3,3,RAMP.red);bar([6,-7,15],[6,-3,15],3,3,RAMP.tan);bar([-4,0,32],[-4,0,40],2,2,D_);bar([-4,0,40],[-4,0,42],4,4,RAMP.red)});cast([-7,0,0],[6,0,0],20);out.H=at([3,0,25])}};
// ---- orderly: big palms. It holds you for the others, or shoves ----
const ikParts=(n,a)=>({arm:{name:n+' Arm',str:a[0],rt:a[1],aff:a[2]},head:{name:n+' Mask',aff:a[3]},legs:{name:n+' Legs',aff:a[4]},hull:{name:n+' Frame',aff:a[5]}});
machine('orderly',{foe:{name:'Orderly',hp:90,dmg:13,spd:30,r:8,mass:4,xp:24,sight:150},look:IK_LOOK_ORDERLY,parts:ikParts('Orderly',[1.15,.9,['guard',6],['hp',10],['guard',5],['hp',13]]),
 step(e,c){const{d,to,dt,chase}=c;if(e.st==='wind'&&!e.ikm)return false;if(e.st==='rest'&&!e.ikm)return false;e.st='walk';
  if(ikRest(e,c))return true;
  if(e.ikm==='reach'){e.st='wind';if((e.ikt-=dt)>.2)e.dir=turn(e,to);if(e.ikt<=0){e.st='walk';if(ikArms(e)&&ikReach(e,30,.9)&&ikBite(e,c.pw*.3)&&ikGrab(e,'grab'))ikMode(e,'hold',9);else{ikMode(e,'rest',.9);snd('swing')}}return true}
  if(e.ikm==='hold'){if(S.ik?.hold?.hid!==e.hid)ikMode(e,'rest',1.4);return true}
  if(d<28&&e.wait<0&&ikArms(e)){if(!S.ik?.hold&&(e.ikG||0)<S.time&&!(lost(e,'R')||lost(e,'L'))){e.ikG=S.time+6;windUp(e,.7,to,'wind','slam');ikMode(e,'reach',.7);warn(e,0);snd('servo')}else{windUp(e,.9,to,'wind','slam');e.wait=1.6}}
  else if(d>22)chase();else e.dir=turn(e,to);return true}});

// ---- surgeon: thin, quick, two cuts, and now and then it keeps something of yours ----
machine('surgeon',{foe:{name:'Surgeon',hp:45,dmg:8,spd:52,r:5,mass:1,xp:22,sight:165},look:IK_LOOK_SURGEON,parts:ikParts('Surgeon',[.92,1.28,['crit',8],['crit',7],['spd',11],['rate',7]]),
 step(e,c){const{d,to,dt,chase,s,f}=c;e.st=e.ikm==='cut'?'wind':'walk';
  if(e.ikm==='flee'){const D_=S.ik,has=D_?.held.some(h=>h.hid===e.hid);if(!has){e.ikm='';return true}
   let a=to+PI+(e.ikv||0);const x=e.x,y=e.y;move(e,cos(a)*s*1.05,sin(a)*s*1.05,f.r);if(hypot(e.x-x,e.y-y)<s*.5)e.ikv=(e.ikv||0)+(e.ikh||(e.ikh=random()<.5?1:-1))*.8;else if((e.ikt-=dt)<0){e.ikv=0;e.ikt=1.5}
   e.dir=a;ikWalk(e,c,s*1.05);return true}
  if(ikRest(e,c))return true;
  if(e.ikm==='cut'){if((e.ikt-=dt)>.18)e.dir=turn(e,to);if(e.ikt<=0){letFly(e,0);e.lv=0;snd('swing');move(e,cos(e.dir)*7,sin(e.dir)*7,f.r);
     let landed=false;if(ikArms(e)&&ikReach(e,32,1))landed=ikBite(e,c.pw*.75);
     if(landed&&(e.ikT||0)<S.time&&ikTake(e,0)){e.ikT=S.time+IK.trick;ikMode(e,'flee',1.5);e.ikv=0;return true}
     if(--e.ikn>0){windUp(e,.42,to);ikMode(e,'cut',.42)}else{ikMode(e,'rest',.8);e.wait=1}}return true}
  if(d<28&&e.wait<0&&ikArms(e)){e.ikn=2;windUp(e,.48,to);ikMode(e,'cut',.48);warn(e,1)}else if(d>21)chase();else e.dir=turn(e,to);return true}});

// ---- gurney: it winds up, runs a straight line, and needs a second to turn round ----
const ikBody=(z,L,w,room)=>({z,L,w,lie:6,room,long:20,top:20}),IK_F={turn:3,moves:[{wind:.6,hit:.74,end:1.4,near:0,far:30,hits:[]}]};
machine('gurney',{foe:{name:'Gurney',hp:70,dmg:14,spd:30,r:9,mass:4,xp:26,sight:190},look:{sz:1,eye:'#7fd0d6',hd:'lens',main:'steel'},body:ikBody(19,24,8,[130,100,34]),stride:16,fight:IK_F,draw:IK_DRAW.gurney,
 parts:{arm:{name:'Gurney Rail',str:1.1,rt:1,aff:['demo',15]},head:{name:'Gurney Lamp',aff:['spd',7]},legs:{name:'Gurney Legs',aff:['spd',12]},hull:{name:'Gurney Pad',aff:['hp',14]}},
 step(e,c){const{d,to,dt,los,chase,s,f,p}=c;e.st='walk';
  if(e.ikm==='rev'){if((e.ikt-=dt)>.3)e.dir=turn(e,to);if(random()<dt*30)fx.dust(e.x-cos(e.dir)*20,e.y+4-sin(e.dir)*20,1);if(e.ikt<=0){ikMode(e,'run',1.5);e.got=0;snd('dash');snd('lurch',3)}return true}
  if(e.ikm==='run'){const v=(e.mini?185:165)*dt,b=move(e,cos(e.dir)*v,sin(e.dir)*v,f.r);e.wk+=dt*30;e.ikt-=dt;if(random()<dt*40)fx.dust(e.x-cos(e.dir)*18,e.y+4,1);
   if(!e.got&&!p.over&&!(p.jump>0)&&hypot(p.x-e.x-cos(e.dir)*8,(p.y-e.y-sin(e.dir)*8)*1.2)<19){e.got=1;if(ikBite(e,c.pw*1.1))ikGrab(e,'ride')}
   if(b){hurtTile(...b,3);if(S.ik?.hold?.hid===e.hid)S.ik.hold=null;e.ikm='';e.stun=1.7;fx.shake(8);fx.dust(e.x+cos(e.dir)*16,e.y+4,16);snd('boom');snd('slam');return true}
   if(e.ikt<=0){ikMode(e,'turn',1);snd('creak')}return true}
  if(e.ikm==='turn'){e.dir+=dt*PI;e.wk+=dt*6;if((e.ikt-=dt)<=0){e.ikm='';e.wait=.8}return true}
  if(ikRest(e,c))return true;
  if(e.ikm==='jab'){if((e.ikt-=dt)<=0){if(ikReach(e,30,1.2))ikBite(e,c.pw*.6);snd('swing');ikMode(e,'rest',.8);e.wait=1}return true}
  if(los&&d>30&&d<180&&e.wait<0&&!S.ik?.hold){ikMode(e,'rev',.9);e.dir=to;warn(e,0);snd('servo');snd('growl')}
  else if(d<=30&&e.wait<0){ikMode(e,'jab',.6);warn(e,1)}
  else if(!los||d>60)chase();else e.dir=turn(e,to);return true}});

// ---- drip: stands off and feeds two others. Its bags are soft ----
const ikDrip={name:'Drip',hp:54,dmg:8,spd:30,r:7,mass:2,xp:24,sight:180};
for(const[n,k]of[[2,'drip'],[1,'drip1'],[0,'drip0']])machine(k,{foe:{...ikDrip},look:{sz:1,eye:'#e0b04e',hd:'egg',main:'flask'},body:ikBody(14,12,8,[120,130,34]),stride:14,fight:IK_F,draw:IK_DRAW.drip(n),
 parts:{arm:{name:'Drip Needle',str:.9,rt:1.15,aff:['crit',6]},head:{name:'Drip Gauge',aff:['regen',22]},legs:{name:'Drip Stand',aff:['guard',5]},hull:{name:'Drip Bags',aff:['regen',28]}},
 step(e,c){const{d,to,dt,los,chase,back,p}=c;e.st='walk';
  if(e.ikhp===undefined)e.ikhp=e.hp;if(e.hp<e.ikhp-.5&&ikBags(e)&&!(e.ikpt>S.time)){e.ikpt=S.time+.3;e.k=ikBags(e)===2?'drip1':'drip0';fx.blood(e.x,e.y,random()*6.3,34,26);fx.pool(e.x+rr(-8,8),e.y+6,9);snd('flesh');snd('snap')}e.ikhp=e.hp;
  const n=ikBags(e),near=o=>o!==e&&!o.dead&&!(o.ally>0)&&!FOES[o.k].boss&&o.k!=='ikchair'&&o.k!=='ikconsole'&&!o.k.startsWith('drip')&&hypot(o.x-e.x,o.y-e.y)<120&&sees(e,o);
  e.ikf=n?(e.ikf||[]).filter(id=>{const o=ikFind(id);return o&&near(o)}):[];
  for(const o of S.E){if(e.ikf.length>=n)break;if(near(o)&&o.hp<o.mx&&!e.ikf.includes(o.hid||0))e.ikf.push(ikId(o))}
  for(const id of e.ikf){const o=ikFind(id);o.hp=min(o.mx,o.hp+o.mx*.035*dt)}
  if(e.ikm==='jab'){if((e.ikt-=dt)>.2)e.dir=turn(e,to);if(e.ikt<=0){if(ikReach(e,30,.9))ikBite(e,c.pw);snd('swing');ikMode(e,'rest',.9);e.wait=1.4}return true}
  if(ikRest(e,c))return true;
  if(d<27&&e.wait<0){ikMode(e,'jab',.6);e.dir=to;warn(e,1)}else if(d<75&&d>30)back();else if(!los||d>150)chase();else e.dir=turn(e,to);return true}});
const ikBags=e=>e.k==='drip'?2:e.k==='drip1'?1:0;

// ---- vacancy: a seat among the seats ----
for(const[k,open]of[['vacancy',0],['vacancy2',1]])machine(k,{foe:{name:'Vacancy',hp:48,dmg:11,spd:60,r:7,mass:2,xp:20,sight:58},look:{sz:1,eye:'#e8452e',hd:'slit',main:'red'},body:ikBody(9,14,9,[120,110,30]),stride:12,fight:IK_F,draw:IK_DRAW.vacancy(open),
 parts:{arm:{name:'Seat Arm',str:1.05,rt:1.05,aff:['guard',6]},head:{name:'Seat Light',aff:['dmg',7]},legs:{name:'Seat Legs',aff:['spd',10]},hull:{name:'Seat Back',aff:['hp',12]}},
 step(e,c){const{d,to,dt,chase}=c;e.st='walk';
  if(e.ikm==='shut'){if((e.ikt-=dt)>.2)e.dir=turn(e,to);if(e.ikt<=0){e.k='vacancy';snd('clank');if(ikReach(e,30,1)&&ikBite(e,c.pw)&&ikGrab(e,'shut'))ikMode(e,'hold',9);else ikMode(e,'rest',1)}return true}
  if(e.ikm==='hold'){e.k='vacancy';if(S.ik?.hold?.hid!==e.hid)ikMode(e,'rest',1.4);return true}
  e.k='vacancy';if(ikRest(e,c))return true;
  if(d<27&&e.wait<0){e.k='vacancy2';ikMode(e,'shut',.55);e.dir=to;warn(e,1);snd('servo')}else if(d>20)chase();else e.dir=turn(e,to);return true}});

// ---- the chairs on the line, and the console that runs the arm. Neither is torn apart ----
machine('ikchair',{foe:{name:'Line Chair',hp:20,dmg:13,spd:0,r:11,mass:30,xp:0,sight:0},look:{sz:1,eye:'#e8452e',hd:'slit',main:'red'},body:ikBody(12,16,13,[120,110,34]),fight:IK_F,keeps:'LRlrH',draw:IK_DRAW.chair,step:()=>true});
machine('ikconsole',{foe:{name:'Console',hp:80,dmg:8,spd:0,r:10,mass:60,xp:40,sight:0},look:{sz:1,eye:'#7fd0d6',hd:'slit',main:'steel'},body:ikBody(14,9,11,[100,110,30]),fight:IK_F,keeps:'LRlrH',draw:IK_DRAW.console,step:()=>true});
function ikSpawn(k,x,y){const e=foe(k,x,y,S.tier*HARD.shift+deepOf()*4+2,'','');e.st='walk';e.dir=PI;ikId(e);S.E.push(e);return e}

// ---- the saw, cut into its own picture so that it can be turned. The grip is at 10,13 ----
let ikSawIm=null;
function ikSawPic(){if(ikSawIm)return ikSawIm;const W_=28,H_=72,c=mk(W_,H_),q=c.getContext('2d'),X=10,Y=68,P=[];
 const poly=(p,col)=>P.push([p,col]),rect=(x0,y0,x1,y1,col)=>poly([[X+x0,Y+y0],[X+x1,Y+y0],[X+x1,Y+y1],[X+x0,Y+y1]],col);
 rect(-3,-62,3,-44,MUST);rect(-8,-66,5,-61,GUNM);poly([[X-7,Y-45],[X+7,Y-45],[X+15,Y-6],[X+10,Y+2],[X-7,Y+2]],PALE);rect(-8,-46,-3,3,GUNM);
 for(let i=0;i<8;i++)poly([[X+7+i,Y-42+i*5],[X+13+i,Y-40+i*5],[X+8+i,Y-37+i*5]],PALE);poly([[X+1,Y-34],[X+4,Y-34],[X+7,Y-8],[X+2,Y-8]],GUNM);
 const inP=(p,x,y)=>{let h=0;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[d,e]=p[j];if(b>y!==e>y&&x<(d-a)*(y-b)/(e-b)+a)h=!h}return h};
 const px=[];for(let y=0;y<H_;y++)for(let x=0;x<W_;x++)for(let k=P.length-1;k>=0;k--)if(inP(P[k][0],x+.5,y+.5)){const C=P[k][1];px[y*W_+x]=inP(P[k][0],x-.8,y-.8)?inP(P[k][0],x+2,y+2)?C[1]:C[2]:C[0];break}
 q.fillStyle=LINE;px.forEach((v,i)=>q.fillRect(i%W_-1,floor(i/W_)-1,3,3));px.forEach((v,i)=>{q.fillStyle=v;q.fillRect(i%W_,floor(i/W_),1,1)});return ikSawIm=c}
// x,y = the grip on the screen, a = how far round from hanging blade-down
function ikSaw(x,y,a){g.save();g.translate(round(x),round(y));g.rotate(a);g.drawImage(ikSawPic(),-10,-13);g.restore()}
const ikHand=e=>tipOf.get(e)||[e.x+(cos(e.dir)<0?-18:18),e.y-34];
// one of your things, held up where you can see it
function ikItem(x,y,it){const s=it.slot;box(LINE,x-10,y-10,20,20);box('#e8b45a',x-9,y-9,18,18);box('#2a2b27',x-8,y-8,16,16);
 const P=(p,c)=>slabOf(p.map(([a,b])=>[x+a,y+b]),c);
 if(s==='head')P([[-5,-5],[5,-5],[6,4],[-6,4]],PALE);else if(s==='body')P([[-6,-6],[6,-6],[3,6],[-3,6]],GUNM);else if(s==='leg'){P([[-5,-6],[-1,-6],[-1,6],[-6,6]],PALE);P([[2,-6],[6,-6],[6,6],[2,6]],PALE)}else if(s==='arm'){P([[-7,-6],[-2,-6],[2,1],[-2,3]],GUNM);P([[-1,0],[3,-1],[7,6],[3,7]],PALE)}else{P([[-7,4],[4,-7],[7,-4],[-4,7]],PALE);P([[-7,3],[-4,0],[0,4],[-3,7]],MUST)}}

// ---- Dr. Osei ----
function ikStart(e,m,c){const{to,d,sp}=c;e.m=m;e.last=m;e.n=0;e.got=0;e.ba=to;e.st='slabs';e.tm=4;if(m==='chop')return;if(m==='shove'){e.tm=2.4;return}ikWind(e,m,c)}
function ikWind(e,m,c){const{to,sp}=c,W_=(m==='sweep'?1.15:m==='back'?.8:m==='take'?1:.75)/(e.mad?1.12:1);windUp(e,W_,to,'slabs');e.tm=e.wt=W_;e.ba=to;e.n=1;warn(e,0);snd('servo')}
function ikBoss(e,c){const{dt,d,to,pw,p,sp,mad,go,rest,crowded}=c,D_=ikS(),has=D_.held.find(h=>h.boss&&h.hid===e.hid);
 if(e.st==='rest'){e.dir=to;e.m='';if(d>44)go(to,FOES.osei.spd*sp);if(e.tm<0){
   if(mad&&!has&&(e.tkT||0)<S.time&&ikCand(1).length){e.tkT=S.time+6;ikStart(e,'take',c);return}
   const L=['sweep','chop','shove'];if(has)L.push('back','back');if(d>80)L.push('chop');let m,n=0;do m=pick(L);while(m===e.last&&n++<9);ikStart(e,m,c)}return}
 if(e.st!=='slabs'){rest(.6);return}
 const lock=()=>{if(e.tm>.35){e.ba=to;e.dir=to}else e.dir=e.ba};
 if(e.m==='sweep'){if(e.n===1){lock();if(e.tm<0){e.n=2;e.tm=e.wt=.34;hitNow(e);snd('swing');snd('lurch',3)}}
  else{const u=clamp(1-e.tm/e.wt,0,1),a=e.ba-1.7+u*3.4;e.dir=e.ba;if(random()<dt*60)fx.dust(e.x+cos(a)*52,e.y+sin(a)*52,2);circleTiles(e.x+cos(a)*46,e.y+sin(a)*46,9,3);
   const r=hypot(p.x-e.x,p.y-e.y),q=angDiff(atan2(p.y-e.y,p.x-e.x),e.ba);if(!e.got&&r<70&&abs(q)<1.8&&q<=-1.7+u*3.4+.15){e.got=1;if(!(p.jump>0))hurtHero(pw,e.x,e.y,0,null,1)}
   if(e.tm<0)rest(1.5)}return}
 if(e.m==='chop'){if(!e.n){e.dir=to;if(d>52&&e.tm>2.6){go(to,FOES.osei.spd*2.2*sp);return}e.n=1;const W_=mad?.85:1;windUp(e,W_,to,'slabs','slam');e.tm=e.wt=W_;const r=clamp(d,28,54);e.sx=e.x+cos(to)*r;e.sy=e.y+sin(to)*r;e.ba=to;mark(e.sx,e.sy,24,W_,pw*1.35,{b:6,p:1});snd('servo')}
  else if(e.n===1){e.dir=e.ba;if(e.tm<0){e.n=2;e.tm=1.15;hitNow(e);fx.crater(e.sx,e.sy,16);fx.dust(e.sx,e.sy,18);fx.shake(8);snd('slam');snd('clank');circleTiles(e.sx,e.sy,18,9)}}
  else{e.dir=e.ba;if(e.tm<0){snd('creak');rest(.8)}}return}
 if(e.m==='shove'){if(!e.n){e.dir=to;if(d>36&&e.tm>1.2){go(to,FOES.osei.spd*2.2*sp);return}ikWind(e,'shove',c);return}
  if(e.n===1){lock();if(e.tm<0){hitNow(e);snd('swing');if(ikReach(e,42,1.1)&&!(p.jump>0)){if(hurtHero(pw*.35,e.x,e.y,0,null,1)!=='p'){p.vx+=cos(e.ba)*170;p.vy+=sin(e.ba)*170}}e.n=2;windUp(e,.68,to,'slabs');e.tm=e.wt=.68;e.ba=to;warn(e,0)}}
  else if(e.n===2){lock();if(e.tm<0){e.n=3;e.tm=.3;hitNow(e);snd('lance');const x=e.x+cos(e.ba)*16,y=e.y+sin(e.ba)*16;move(e,cos(e.ba)*10,sin(e.ba)*10,13);
     const dx=p.x-e.x,dy=p.y-e.y,al=dx*cos(e.ba)+dy*sin(e.ba),ac=abs(dy*cos(e.ba)-dx*sin(e.ba));if(al>-6&&al<86&&ac<13&&!(p.jump>0))hurtHero(pw*1.1,x,y,0,null,1)}}
  else{e.dir=e.ba;if(e.tm<0)rest(1.4)}return}
 if(e.m==='take'){if(d>50)go(to,FOES.osei.spd*1.6*sp);lock();if(e.tm<0){hitNow(e);snd('swing');if(d<100&&!(p.dash>0)&&ikTake(e,1)){ikMode(e,'show',1.2);e.m='show';e.tm=1.2;toast('Dr. Osei has taken '+S.ik.held.at(-1).it.name+'. He means to use it','boss')}else rest(1)}return}
 if(e.m==='show'){e.dir=PI/2;if(e.tm<0)rest(.5);return}
 if(e.m==='back'){if(e.n===1){lock();if(e.tm<0){e.n=2;e.tm=e.wt=.22;hitNow(e);snd('swing');snd('whip');move(e,cos(e.ba)*14,sin(e.ba)*14,13)}}
  else{const u=clamp(1-e.tm/e.wt,0,1),r=hypot(p.x-e.x,p.y-e.y),q=angDiff(atan2(p.y-e.y,p.x-e.x),e.ba);e.dir=e.ba;if(!e.got&&r<66&&abs(q)<1.4&&q>=1.3-u*2.6-.15){e.got=1;if(!(p.jump>0))hurtHero(pw*.8,e.x,e.y,0,null,1)}if(e.tm<0)rest(1.2)}return}
 rest(.6)}
machine('osei',{foe:{name:'Dr. Osei',hp:880,dmg:11,spd:36,r:13,mass:40,xp:430,boss:1,line:'You have no appointment. We can see you now.'},
 look:IK_LOOK_OSEI,blows:['slam'],step:ikBoss,radio:'Osei. Do not let him get a hand on your rig.',
 parts:{arm:{name:'Osei Arm',str:1.25,rt:1,aff:['crit',14]},head:{name:'Osei Glass',aff:['crit',11]},legs:{name:'Osei Shins',aff:['spd',9]},hull:{name:'Osei Coat',aff:['hp',15]}},
 drop:{slot:'module',name:'Steady Hand',uniq:'belt',text:'A swing of yours is not knocked aside. Hits still hurt.'}});

function ikBossDraw(L,e){if(e.dead)return;
 const coat=()=>{const x=e.x-2,y=e.y;slabOf([[x-15,y-46],[x+15,y-46],[x+24,y+1],[x+17,y+3],[x+13,y-1],[x+8,y+2],[x-9,y+2],[x-13,y-1],[x-18,y+4],[x-24,y]],PALE);slabOf([[x-7,y-44],[x+7,y-44],[x+9,y+1],[x-9,y+1]],GUNM)};
 L.push([e.y-3,coat]);
 const m=e.st==='slabs'?e.m:'',u=clamp(1-e.tm/(e.wt||1),0,1),warnL=(f)=>L.push([-1e6,()=>{g.globalAlpha=.75;f();g.globalAlpha=1}]),dot=(a,r)=>box('#c2452a',e.x+cos(a)*r-1,e.y+sin(a)*r-1,3,3);
 const side=cos(e.dir)<0?-1:1,rx=e.x+side*(facing(e.dir)===2?32:36),ry=e.y-48;
 if(m==='sweep'&&e.n===1)warnL(()=>{for(let a=-1.75;a<=1.75;a+=.12)dot(e.ba+a,70);for(const k of[-1.75,1.75])for(let r=18;r<70;r+=7)dot(e.ba+k,r);for(let a=-1.75;a<-1.75+3.5*u;a+=.1)dot(e.ba+a,62)});
 if(m==='shove'&&e.n===1)warnL(()=>{for(let a=-1.1;a<=1.1;a+=.14)dot(e.ba+a,42)});
 if(m==='shove'&&e.n===2)warnL(()=>{const C=cos(e.ba),s=sin(e.ba);for(let r=20;r<86;r+=6)for(const k of[-12,12])box('#c2452a',e.x+C*r-s*k-1,e.y+s*r+C*k-1,3,3)});
 if(m==='back'&&e.n===1)warnL(()=>{for(let a=-1.4;a<=1.4;a+=.12)dot(e.ba+a,66);for(let a=1.4;a>1.4-2.8*u;a-=.1)dot(e.ba+a,58)});
 // the saw
 let x=rx,y=e.y+9-55,a=0,z=e.y+9;
 const lie=(th,r,h)=>{const X=cos(th),Y=sin(th)*.7;x=e.x+X*r;y=e.y+Y*r-h;a=atan2(Y,X)-PI/2;z=e.y+Y*(r+30)+4};
 if(m==='sweep'){if(e.n===1)lie(e.ba-1.7,16,20+10*u);else{lie(e.ba-1.7+u*3.4,20,16);L.push([-1e6,()=>{g.globalAlpha=.35;for(let k=0;k<u*3.4;k+=.07)box('#f1ead0',e.x+cos(e.ba-1.7+k)*60,e.y+sin(e.ba-1.7+k)*46-14,3,2);g.globalAlpha=1}])}}
 else if(m==='chop'&&e.n){const side_=cos(e.ba)<0?-1:1;if(e.n===1){const k=ease(u,0,.6);x=e.x+side_*mix(30,6,k);y=e.y-mix(50,108,k);a=side_*PI*k;z=e.y+12}else{x=mix(e.x,e.sx,.45);y=mix(e.y,e.sy,.45)-28;a=atan2(e.sy-12-y,e.sx-x)-PI/2;z=e.sy+4}}
 else if(m==='shove'&&e.n>1)lie(e.ba,e.n===2?mix(10,-6,u):40,22);
 if(armless(e)){if(!e.drop)e.drop=[e.x+26,e.y+12];L.push([e.drop[1],()=>ikSaw(e.drop[0],e.drop[1]-6,PI/2+.1)])}else L.push([z,()=>ikSaw(x,y,a)]);
 const h=S.ik?.held.find(h=>h.boss&&h.hid===e.hid);
 if(h){if(m==='back'){const th=e.ba+(e.n===1?1.5:1.4-u*2.8),r=e.n===1?26:46;L.push([e.y+sin(th)*r+6,()=>{const X=e.x+cos(th)*r,Y=e.y+sin(th)*r*.8-24;cable(e.x,e.y-34,X,Y,0);ikItem(X,Y,h.it);if(e.n===2){g.globalAlpha=.6;for(let k=0;k<.9;k+=.08)box('#f1ead0',e.x+cos(th+k)*56,e.y+sin(th+k)*44-22,3,2);g.globalAlpha=1}}])}
  else L.push([e.y+20,()=>{const X=e.x-side*26,Y=e.y-(m==='show'?86:66);cable(e.x-side*16,e.y-38,X,Y+8,0);ikItem(X,Y,h.it)}])}}

// ---- furniture ----
const IK_RED=['#8f4438','#7a3630','#592722','#3d1a17'];
Object.assign(BUILT,{
 // Built at the size of the people who waited on them: somebody in the city is four dots tall, so a seat is three and a cot is five. You walk through a ward like through a flower bed
 ikSeat:{w:1,h:1,m:STUFF,d(P,v){P.q(LINE,0,2,16,13);P.q(GUNM[1],1,3,14,11,0,-.3);P.q(GUNM[3],1,13,14,1);for(const y of[4,9])for(let i=0;i<4;i++){const x=1+i*4;if((v*7+i+y)%9===0)continue;P.q(IK_RED[2],x,y,3,4);P.q(IK_RED[0],x,y,3,1,0,-.5);P.q('#a08d6c',x,y+2,3,1)}}},
 ikBed:{w:3,h:2,m:STUFF,d(P,v){P.q(LINE,0,3,48,27);P.q(GUNM[1],1,4,46,21,0,-.3);P.q(GUNM[3],1,25,46,4);for(const x of[3,42])P.q(GUNM[2],x,27,3,5);for(let r=0;r<2;r++)for(let i=0;i<8;i++){const x=3+i*5+(i>3?2:0),y=6+r*10,k=(v*5+i*3+r*7)%11;P.q(LINE,x-1,y-1,5,9);P.q('#e6e4da',x,y,3,7,0,-.3);P.q('#fbfaf2',x,y,3,2,0,-.5);if(k>1)P.q(k%3?'#7c938c':'#b9bcb2',x,y+3,3,4);if(k===2)P.q('#6d2620',x,y+3,3,3);if(k===5)P.q('#c79a78',x+1,y+1,1,1)}}},
 ikCab:{w:2,h:2,m:STEEL,d(P,v){P.q(LINE,0,0,32,31);P.q(PALE[1],1,1,30,9,0,-.6);P.q(PALE[2],1,11,30,19);for(const y of[12,18,24]){P.q(LINE,3,y+5,26,1);P.q(PALE[1],3,y,26,4);P.q(GUNM[2],12,y+1,8,2);P.q('#f0efe6',5,y+1,5,2)}if(v%3===1){P.q(LINE,3,18,26,6);P.q('#e6e2d0',6,16,9,6)}}},
 ikDesk:{w:4,h:2,m:STEEL,d(P,v){P.q(LINE,0,2,64,29);P.q('#c6cbc1',1,3,62,12,0,-.6);P.q('#66706a',1,15,62,15);P.q('#8a3a30',1,18,62,2);for(let x=8;x<60;x+=18){P.q(LINE,x,22,1,8)}P.q(LINE,8,0,14,10);P.q('#39504c',9,1,12,7);P.q('#9fd6cf',10,2,6,1);P.q('#f0efe6',34,6,9,6);P.q('#f0efe6',46,8,9,5);P.q('#8a3a30',28,6,3,4)}}});

// ---- the arm in Theater One ----
const IK_TH={x:112,y:36,w:20,h:20,con:[130,37]};
const ikInTh=p=>p.x>IK_TH.x*T&&p.x<(IK_TH.x+IK_TH.w)*T&&p.y>IK_TH.y*T&&p.y<(IK_TH.y+IK_TH.h)*T;
const ikTrack=()=>[IK.line[0]*T+8,32*T+8,IK.line[1]*T-12];

function ikStep(dt){const D_=ikS(),p=S.p;
 if(p.over){ikBackAll();D_.hold=null;return}
 // a machine that has been knocked silly drops what it was doing
 for(const e of S.E){if(e.ikm&&e.stun>0){e.ikm='';if(e.k==='vacancy2')e.k='vacancy'}if((e.k==='vacancy'||e.k==='vacancy2')&&e.st==='idle')e.dir=PI/2}
 ikHoldStep(dt);
 for(const h of[...D_.held]){const e=ikFind(h.hid);if(!e||!h.boss&&(h.t-=dt)<=0)ikBack(h)}
 // the line
 const[x0,y0,x1]=ikTrack(),on=p.x>x0-60&&p.x<x1+40&&abs(p.y-y0)<90;
 // the wall over the line is solid, so seeing the floor under it is seeing it
 if(on&&(D_.see=(D_.see||0)-dt)<0){D_.see=.4;let n=0;for(let x=IK.line[0];x<IK.line[1];x++)if(S.seen[31*W+x])for(let y=23;y<31;y++)if(!S.seen[y*W+x]){S.seen[y*W+x]=1;n++}if(n){fogPaint();mapOld=true}}
 if(on&&(D_.ch-=dt)<=0){D_.ch=IK.every;ikSpawn('ikchair',x1,y0).whole=1;snd('gear')}
 for(let i=S.E.length;i--;){const e=S.E[i];if(e.k!=='ikchair')continue;
  if(e.hp<=1&&!e.dead){e.dead=1;fx.bits(e.x,e.y-12,[IK_RED[0],IK_RED[2],GUNM[1],PALE[1]],26);fx.puff(e.x,e.y,6);snd('wreck');if(random()<.3)S.items.push({k:'heal',x:e.x,y:e.y})}
  if(e.dead){S.E.splice(i,1);continue}
  e.x-=IK.chair*dt;e.y=y0;e.vx=e.vy=0;e.stun=0;e.sore=0;e.dir=PI;e.st='walk';e.wk+=dt*8;
  if(e.x<x0){fx.dust(e.x,e.y+4,6);S.E.splice(i,1);continue}
  if(!(p.jump>0)&&!(p.dash>0)&&abs(p.x-e.x)<16&&abs(p.y-e.y)<20){if(!(p.inv_t>0)){hurtHero(min(ikPW(e),D.hp*.32),e.x+8,e.y,0,null,1);fx.shake(4)}move(p,-IK.chair*1.3*dt,0,4.5);p.vx=min(p.vx,-90)}}
 // the arm and its console
 const th=IK_TH,cx=th.con[0]*T+8,cy=th.con[1]*T+10;
 if(!D_.con&&hypot(p.x-cx,p.y-cy)<520){const e=ikSpawn('ikconsole',cx,cy);e.dir=PI/2;D_.con=e.hid;D_.ax=(th.x+th.w/2)*T;D_.ay=(th.y+th.h/2)*T}
 if(D_.con&&!D_.dead){const e=ikFind(D_.con);if(!e){D_.dead=1;D_.mk=0;snd('boom');snd('creak');fx.shake(6);toast('The arm goes slack','up')}
  else{e.x=cx;e.y=cy;e.vx=e.vy=0;e.stun=0;e.dir=PI/2;e.st='walk';D_.mk=max(0,(D_.mk||0)-dt);
   if(ikInTh(p)){if(D_.mk<=0){const d=hypot(p.x-D_.ax,p.y-D_.ay),v=min(d,40*dt);if(d>1){D_.ax+=(p.x-D_.ax)/d*v;D_.ay+=(p.y-D_.ay)/d*v}
      if((D_.at-=dt)<=0){D_.at=2.6;D_.mk=1.05;mark(D_.ax,D_.ay,IK.armR,1,min(ikPW(e)*2.2,D.hp*.6),{b:3});snd('servo');snd('creak')}}
    else if(D_.mk<.1&&!D_.cut){D_.cut=1;snd('slam');fx.shake(4);fx.crater(D_.ax,D_.ay,9)}
    if(D_.mk>.5)D_.cut=0}}}}

function ikLayer(L,vis){const D_=ikS(),p=S.p;
 for(const e of S.E)if(!e.dead){if(e.k==='osei')ikBossDraw(L,e);
  else if(e.k.startsWith('drip')&&e.ikf?.length)for(const id of e.ikf){const o=ikFind(id);if(o)L.push([max(e.y,o.y)-1,()=>{const x=e.x,y=e.y-24,X=o.x,Y=o.y-18,n=max(3,ceil(hypot(X-x,Y-y)/3));for(const pass of[0,1])for(let i=0;i<=n;i++){const u=i/n,a=x+(X-x)*u,b=y+(Y-y)*u+sin(u*PI)*14;if(pass)box((i+floor(clock*14))%5?'#6d2620':'#c2503f',a-1,b-1,2,2);else box(LINE,a-2,b-2,4,4)}}])}
  if(e.ikm==='rev')L.push([-1e6,()=>{g.globalAlpha=.8;const C=cos(e.dir),s=sin(e.dir);for(let r=18;r<170;r+=8){const x=e.x+C*r,y=e.y+s*r;if(solid(floor(x/T),floor(y/T)))break;for(const k of[-9,9])box('#c2452a',x-s*k-1,y+C*k-1,3,3)}g.globalAlpha=1}])}
 for(const h of D_.held)if(!h.boss){const e=ikFind(h.hid);if(e)L.push([e.y+30,()=>ikItem(e.x,e.y-62,h.it)])}
 // whatever has hold of you, drawn round you
 const H_=D_.hold,q=H_&&ikFind(H_.hid);
 if(q)L.push([p.y+3,()=>{if(H_.k==='grab')for(const k of[-1,1]){const n=[q.x+k*9,q.y-24],m=[p.x+k*8,p.y-14];cable(n[0],n[1],m[0],m[1],3);slabOf([[m[0]-4,m[1]-5],[m[0]+4,m[1]-5],[m[0]+4,m[1]+5],[m[0]-4,m[1]+5]],GUNM)}
   else for(const y of[-20,-9]){box(LINE,p.x-11,p.y+y-3,22,6);box('#a08d6c',p.x-10,p.y+y-2,20,4);box('#c9c6ba',p.x-3,p.y+y-3,6,6)}}]);
 // the chairs that hang along the wall over the line, and the lamp that says one is coming
 const[x0,y0,x1]=ikTrack();
 if(vis((x0+x1)/2,y0-80,(x1-x0)/2+100)){const X=IK.line[0]*T,Y=31*T,w=(IK.line[1]-IK.line[0])*T,im=ikLinePic();L.push([Y-20,()=>{for(let k=0;k<w;k+=im.width){const n=min(im.width,w-k);g.drawImage(im,0,0,n,im.height,X+k,Y-im.height,n,im.height);
     // it stands clear of the dark and takes the light of whatever lamp is in front of it, as tall things do
     for(let j=0;j<n;j+=32){const w_=min(32,n-j),x=X+k+j;if(abs(x-S.p.x)<230&&abs(31*T-S.p.y)<100)standPut(im,j,0,w_,im.height,x,Y-im.height,x+w_/2,31*T+6,1)}}
   const hot=D_.ch<.8&&floor(clock*8)&1;box(LINE,x1-6,Y-20,12,12);box(hot?'#ffb040':'#5c2a20',x1-4,Y-18,8,8)}])}
 // cable from the console, the arm, its blades
 const th=IK_TH,cx=th.con[0]*T+8,cy=th.con[1]*T+10,mx=(th.x+th.w/2)*T,my=th.y*T+20;
 if(D_.con&&vis(mx,my+120,260)){const ax=D_.dead?mx+30:D_.ax,ay=D_.dead?my+90:D_.ay,t=D_.mk||0,hz=D_.dead?4:t?t>.25?50:t>.1?mix(8,50,(t-.1)/.15):8:50;
  L.push([-1e6,()=>{for(let x=mx;x<cx;x+=6)box(D_.dead||floor(x/6+clock*9)%4?GUNM[2]:'#7fd0d6',x,th.y*T+3,4,3);g.globalAlpha=.3;oval(ax,ay+3,18,9,INK,1);g.globalAlpha=1}]);
  L.push([D_.dead?ay:max(ay+24,p.y+1),()=>{const bx=mx,by=my-70,ex=(bx+ax)/2,ey=min(by,ay-hz-60)-6;g.globalAlpha=!D_.dead&&hz>30&&hypot(p.x-ax,p.y-ay)<40?.6:1;
    const seg=(a,b,c_,d,w)=>{const n=max(2,ceil(hypot(c_-a,d-b)/3));for(const s of[1,0])for(let i=0;i<=n;i++){const x=a+(c_-a)*i/n,y=b+(d-b)*i/n;if(s)box(LINE,x-w/2-1,y-w/2-1,w+2,w+2);else box(i%7<2?PALE[2]:PALE[1],x-w/2,y-w/2,w,w)}};
    box(LINE,bx-13,by-9,26,14);box(GUNM[1],bx-12,by-8,24,12);seg(bx,by,ex,ey,8);seg(ex,ey,ax,ay-hz-20,6);box(LINE,ex-6,ey-6,12,12);box(GUNM[0],ex-5,ey-5,10,10);
    const X=ax,Y=ay-hz-16;slabOf([[X-13,Y-6],[X+13,Y-6],[X+10,Y+3],[X-10,Y+3]],GUNM);box('#e8452e',X-2,Y-4,4,3);
    for(const k of[-9,0,9])slabOf([[X+k-3,Y+2],[X+k+3,Y+2],[X+k+2,Y+13],[X+k-2,Y+18]],PALE);g.globalAlpha=1}])}}

// ---- the stage ----
stage('intake',{name:'Intake',job:'Everybody came through here once. Nobody was asked to wait.',amb:'#26343a',dark:.3,floor:['#c8ccc2','#d3d6cc','#bcc3ba'],joint:'#8b928a',hi:'#dfe2d8',ground:['#c8ccc2','#d3d6cc','#bcc3ba'],rock:['#6f7a75','#8a9690','#3f4a46'],panel:['#aeb5ab','#c6cbc1','#66706a','#89928a'],accent:'#8a3a30',
 foes:{orderly:3,surgeon:3,gurney:2,drip:2,vacancy:2,tick:1},boss:'osei',giant:'attending',hard:{ramp:3.1,chief:3.4,bite:1.34},deep:3,song:'two',look:{room:'tiles',open:'tiles',rock:'slab'},lamp:'226,240,236',
 radio:'Intake. I know the door sticks, do not ask me how. I did not like it here the first time. Keep moving and do not sit down.',
 squads:[['orderly','surgeon'],['gurney','drip'],['orderly','drip','orderly'],['surgeon','surgeon'],['vacancy','vacancy','orderly'],['drip','surgeon','tick'],['gurney','orderly']],
 minis:{matron:{k:'orderly',n:'Matron',line:'Visiting hours are over. They were over when you came in.',trick:'rush'},bed9:{k:'gurney',n:'Bed Nine',line:'The chart says discharged. The bed has not heard.',trick:'again'}},
 keeps:{ikform:['Admission form','Next of kin left blank. Initialed by staff.'],ikband:['Wrist band','Cut through. The number is one short of yours.'],ikshoes:['Paper bag','Shoes, a belt, loose change. To be returned.'],ikpen:['Pen on a chain','The chain is longer than it needs to be.'],ikmenu:['Meal card','Nothing by mouth. Underlined twice.'],ikdraw:['Child\'s drawing','A house, a sun, a very large chair.']},
 step:ikStep,layer:ikLayer,enter(){if(S.ik){ikBackAll();S.ik.hold=null}},
 lay(M){ikBackAll();S.ik=null;const F=FL.IKCLINIC,put=(k,l)=>{for(const[x,y]of l)M.put(k,x,y)},lamps=l=>{for(const[x,y]of l)M.lm.push({k:'wall',x,y})},masts=l=>{for(const[x,y]of l)M.mast(x,y)};
  M.shelter(DEP,[[DEP.w-1,3,1,4]]);
  // reception: seats in rows, two counters
  M.beat('hall','Reception',15,23,26,19);M.pave(15,23,26,19,F);M.lane([[14,HALF],[43,HALF]],4,F);M.add('hall',21,23,19,7,'lane');M.add('hall',21,35,19,7,'lane');
  for(const y of[25,27,36,38])for(const x of[18,19,20,23,24,25,28,29,30])M.put('ikSeat',x,y);put('ikDesk',[[34,27],[34,35]]);put('crateS',[[15,23],[38,40]]);for(const[x,y]of[[22,29],[32,29],[22,34],[32,34]])M.fill(x,y,1,1,CONC);
  masts([[16,24],[27,23],[39,24],[16,40],[27,40],[39,40]]);lamps([[20,23],[33,23]]);M.find('keep',16,37);M.find('chest',39,26);
  // the seating line: straight, the chairs on it, and niches between the pillars
  const[a,b]=IK.line;M.beat('set','The Seating Line',a,31,b-a,5);M.pave(a-1,31,b-a+2,3,FL.IKTRACK);M.fill(a,30,b-a,1,HULL);M.fill(a,36,b-a,1,HULL);
  for(const x of[47,54,61,68,75]){M.pave(x,34,3,2,F);M.fill(x-1,34,1,2,CONC);M.fill(x+3,34,1,2,CONC);M.hold(x,34,3,2);lamps([[x+1,34]])}
  lamps([[45,31],[51,31],[58,31],[65,31],[72,31],[79,31],[84,31]]);M.hold(a,31,b-a,3);M.find('keep',62,35);M.find('chest',76,35);
  // the wards
  M.beat('hall','The Wards',87,12,22,39);M.pave(86,31,2,3,F);M.pave(87,12,9,26,F);M.pave(87,12,22,4,F);M.pave(100,12,9,39,F);M.fill(96,16,4,36,HULL);M.fill(a,37,54,2,HULL);
  M.fill(87,25,6,1,PANEL);M.fill(90,19,6,1,PANEL);M.fill(100,24,6,1,PANEL);M.fill(103,36,6,1,PANEL);
  put('ikBed',[[87,34],[93,29],[87,27],[93,22],[87,21],[93,16],[100,17],[106,21],[100,27],[106,31],[100,33],[106,39],[100,40],[106,44]]);
  M.add('room',87,26,9,9,'field');M.add('room',87,13,9,7,'field');M.add('room',100,26,9,10,'field');M.add('side',100,37,9,13,'field');
  lamps([[89,12],[94,12],[103,12],[91,26],[104,25],[104,37],[89,20]]);masts([[87,37],[95,24],[108,35],[100,49]]);M.find('keep',87,17);M.find('chest',108,13);
  // theater one
  M.pave(109,46,3,5,F);M.fill(109,6,3,40,HULL);const th=IK_TH;M.beat('set','Theater One',th.x,th.y,th.w,th.h);M.pave(th.x,th.y,th.w,th.h,F);M.add('hall',113,39,17,15,'lane');
  put('ikBed',[[116,41],[124,41],[116,49],[124,49]]);put('ikCab',[[112,36],[115,36],[130,53]]);masts([[113,45],[130,45],[113,54],[122,54]]);lamps([[118,36],[126,36]]);M.hold(th.con[0]-1,th.con[1]-1,3,3);M.find('keep',130,50);
  // records
  M.fill(112,34,21,2,HULL);M.pave(123,34,4,2,F);M.beat('roam','Records',112,6,21,28);M.pave(112,6,21,28,F);
  const den=M.box('den',113,7,9,9,'house');M.pave(116,15,3,1,FL.ROOM);M.wallLamps(den,2);M.shut(den);M.find('cache',117,10);M.find('keep',115,9);M.find('plate',119,13);
  M.lane([[125,37],[125,18],[133,18]],4,F);M.add('room',112,18,11,8,'field');M.add('room',112,26,11,8,'field');M.add('side',127,21,6,13,'field');
  for(const y of[19,24,29])for(const x of[113,117])M.put('ikCab',x,y);put('ikCab',[[128,9],[128,14],[128,22],[128,28],[123,7],[131,31]]);put('crateS',[[130,24],[122,31]]);masts([[112,32],[123,12],[131,8],[131,26],[121,22]]);M.find('chest',131,13);
  // the waiting room
  M.fill(133,1,1,44,HULL);M.pave(133,16,1,4,F);M.beat('arena','The Waiting Room',134,6,23,19);M.pave(134,6,23,19,F);M.lane([[132,18],[137,18]],4,F);M.add('arena',137,7,19,17,'yard');
  for(const y of[9,13,21])for(const x of[138,139,140,141,145,146,147,148,152,153,154])M.put('ikSeat',x,y);for(const x of[143,150])M.fill(x,16,2,2,CONC);
  masts([[134,7],[156,7],[134,23],[156,23],[145,11]]);M.find('cache',150,7);M.find('plate',155,23);
  // the last stretch
  M.fill(134,25,30,2,HULL);M.pave(136,25,4,2,F);M.beat('hall','Discharge',134,27,22,12);M.pave(134,27,22,12,F);M.fill(143,27,2,7,HULL);M.fill(150,31,2,8,HULL);
  M.lane([[138,24],[138,36],[147,36],[147,29],[154,29],[154,HALF],[END.x+2,HALF]],3,F);M.add('hall',144,30,6,8,'lane');M.add('hall',134,28,8,9,'lane');put('ikBed',[[140,28],[145,27],[152,37]]);masts([[134,38],[149,27],[155,38]]);M.find('keep',135,28);
  M.shelter(END,[[0,3,1,4],[END.w-1,3,1,4]]);M.lane([[END.x+END.w-1,HALF],[AR.x-1,HALF]],4,F)}});
