// ===== THE GARDEN: a stage built with kit.js. Nobody planted this =====
const GD_GR=['#8f9266','#7f835a','#70744f','#5d6143'];
floorKind('GDMEADOW',(c,n,x,y,X,Y,f,put,q)=>{for(let j=0;j<16;j++)for(let i=0;i<16;i++){const v=rnd((x*16+i)>>3,(y*16+j)>>3,5)*.45+rnd((x*16+i)>>1,(y*16+j)>>1,7)*.55;q(v>.72?GD_GR[0]:v>.4?GD_GR[1]:v>.2?GD_GR[2]:'#767048',i,j,1,1,-.1,0)}for(let k=0;k<5;k++){const i=ri(1,14),j=ri(4,15),h=ri(2,5);q(random()<.5?'#a5a677':'#9b8f5c',i,j-h,1,h,.5,0);q(GD_GR[3],i+1,j-h+1,1,h-1,-.5,0)}if(rnd(x,y,12)<.055){let a=ri(2,13);for(let b=0;b<16;b++){q('#7a3b34',a,b,2,1,.5,0);q('#4e2323',a+2,b,1,1,-.5,0);if(random()<.45)a=clamp(a+(random()<.5?1:-1),0,13)}}});
floorKind('GDPATH',(c,n,x,y,X,Y,f,put,q)=>{for(let j=0;j<16;j++)for(let i=0;i<16;i++){const v=rnd((x*16+i)>>2,(y*16+j)>>1,4);q(v>.75?'#a3946f':v>.3?'#958763':'#867957',i,j,1,1,-.3,0)}});
floorKind('GDBOG',(c,n,x,y,X,Y,f,put,q)=>{for(let j=0;j<16;j++)for(let i=0;i<16;i++){const v=rnd((x*16+i)>>3,(y*16+j)>>2,17)*.7+rnd((x*16+i)>>1,(y*16+j)>>1,3)*.3;q(v>.68?'#5d6143':v>.42?'#4a4c38':v>.3?'#57432f':'#343a33',i,j,1,1,0,0)}if(rnd(x,y,31)<.3){const a=ri(2,9),b=ri(3,12);q('#2a302c',a,b,6,2);q('#8b9a8a',a+1,b,3,1,0,-.4)}for(let k=0;k<2;k++){const i=ri(1,14),j=ri(5,15);q('#8f9266',i,j-4,1,4,.5,0)}});

// ---- faces and looks, as approved ----
Object.assign(FACES,{gdmuzzle:`
.b.....b. .b.....b. b..b.....
.bb...bb. .bb...bb. bb.bb....
..bbbbb.. ..11112.. .bbbbbb..
..1kbk2.. ..11122.. ..11kbbb.
..1EbE2.. ..11222.. ..11kEbbb
...bbb... ...122... ...1bbbbb
...bob... ...122... ....bbbob
...ooo... ....2.... .....ooo.`,gdhedge:`
..444444. ..444444. ..444444.
.11111122 .11111122 .11111122
.1kkkkkk2 .11222222 .111kkkkk
.1kEkkEk2 .11222222 .111kEkkE
.1kkkkkk2 .11222222 .111kkkkk
.11o2o223 .11222223 .1112o2o2
.11o2o223 .12222223 .1112o2o2
..222233. ..222233. ..222233.`,gdgardener:`
..........111111......... ..........111112......... ..........111111.........
.........11111122........ .........11111222........ .........11111122........
........1111111222....... ........1111122222....... ........1111111222.......
........1111111222....... ........1111122222....... ........1111111222.......
........tttttttttt....... ........tttttttttt....... ........tttttttttt.......
....11111111111111222.... ....11111111112222222.... ....11111111111111222....
.11111111111111111222222. .11111111111111222222222. .11111111111111111222222.
4444444444444444444444444 4444444444444444444444444 4444444444444444444444444
.4..o4kkkkkkkkkkkk4o..4.. .4..o122222222222223o.4.. .4...o122kkkkkkkkkkk4..4.
....okkkkkkkkkkkkkko..... ....o122222222222233o.... .....o122kkkkkkkkkkko....
....okkEEkkkkkkEEkko..... ....o122222222222233o.... .....o122kkEEkkkkEEko....
....okkEEkkkkkkEEkko..... ....o122222222222233o.... .....o122kkEEkkkkEEko....
....o1kkkk1bb1kkkk2o..... ....o122222222222233o.... .....o1122kkk1bb1kk2o....
.....o11b1bbbb1b22o...... .....o1222222222233o..... ......o1122b1bbbb12o.....
.....o1bobbobbobb2o...... .....o1222222222233o..... ......o112bobbobbob......
.....o1bobbobbobb2o...... .....o1222222222233o..... ......o112bobbobbob......
......obbbbbbbbbbo....... ......o12222222233o...... .......o11bbbbbbbbo......
......mobobobobom........ ......mo122222233om...... .......mo1obobobom.......
.....mm.m.bbb.m.mm....... .....mm.m.1223.m.mm...... ......mm.m.bbb.m.m.......
.....m..m..m..m..m....... .....m..m..mm..m..m...... ......m..m..m..m.........
........m.....m.......... ........m......m......... .........m....m..........`,gardeners:`
...112... ...112... ...112...
..11122.. ..11122.. ..11122..
..ttttt.. ..ttttt.. ..ttttt..
111111222 111111222 111111222
.4444444. .4444444. .4444444.
.okEkEko. .o12223o. .o12kEkE.
.okkbkko. .o12223o. .o11kkbk.
..bobob.. ..12223.. ..1bobob.
...bbb... ...223... ...bbbb..`});
// the same head with nothing to see with: the dead ones
FACES.gdblind=FACES.bare.replace(/[eE]/g,'k');
const GD_HEDGER={sz:.8,tw:12,th:11,ll:22,lw:4,W:9,sw:6,sh:4,al:20,aw:4,fw:5,main:'olive',jt:'joint',tr:'bone',eye:'#e8b45a',wp:'reaper',hd:'gdhedge',ch:'hull',wst:'full',hp:'skirt',pd:'shell',fa:'gauntlet',lg:'boot',pack:'load'};
const GD_BOSS={sz:4.6,w:124,h:118,tw:22,th:22,ll:30,lw:7,W:17,sw:10,sh:7,al:36,aw:5,fw:9,hw:25,hh:21,hs:'gardeners',main:'tan',jt:'flesh',tr:'rust',eye:'#e8b45a',pack:'none',arm:'fist',slit:2,big:1,hd:'gdgardener',ch:'ribs',wst:'full',hp:'skirt',pd:'mantle',fa:'sinew',lg:'torn',hr:'bone',cr:'dark'};

// ---- what the stage keeps between ticks. Numbers, ids and names of kinds only ----
const gdS=()=>S.gd||(S.gd={put:0,hold:null,seed:[],cl:[],herd:{st:0,t:0,a:0},t:0});
const gdId=e=>e.hid||(e.hid=1+floor(random()*1e9)),gdFind=id=>S.E.find(e=>e.hid===id&&!e.dead);
const gdPw=e=>FOES[e.k].dmg*sting(e)*(e.el?1.25:1),gdLv=()=>S.tier*HARD.shift+deepOf()*4+2;
const gdBody=(z,L,w,room)=>({z,L,w,lie:6,room,long:20,top:20});
const gdT=(k,K)=>{const m=FLESH[k].moves[K.ex],t=K.st*2/FT,[w,v]=m&&t?swingF(m,t):[0,0];return{m,t,w,v:t?v:0}};
const GD_HIDE=['#a08a6c','#7a6650','#574838','#352c24'],GD_BARK=['#8a6a52','#664a3a','#452f28','#2a1c1a'],GD_MOSS=['#8f9266','#70744f','#4d5138','#2f3324'],GD_SEED=['#d8c9a8','#a3785e','#6e4540','#3f2628'],GD_LEAF=['#a5a677','#8f9266','#70744f','#4d5138'];

// ---- grazer: it minds its own business ----
machine('grazer',{foe:{name:'Grazer',hp:150,dmg:16,spd:26,r:10,mass:8,xp:3,sight:60},look:{sz:1,eye:'#d8d2b8',hd:'gdmuzzle',main:'hide'},body:gdBody(26,26,9,[170,150,44]),stride:30,
 fight:{turn:3,moves:[{wind:.8,hit:.9,end:2.6,near:0,far:200,hits:[{r:24,a:1.2,k:1,t:.9,live:.6}],run:[.9,1.5,150]}]},heft:2,
 think(){},
 step(e,c){if(e.st!=='walk')return false;const H=gdS().herd;if(e.herd&&H.st)return true;
  if((e.gt=(e.gt??rr(0,3))-c.dt)<0){e.gt=rr(2,5);e.gm=random()<.55?0:1;e.ga=random()*6.3;if(e.hx!==undefined&&hypot(e.x-e.hx,e.y-e.hy)>60)e.ga=atan2(e.hy-e.y,e.hx-e.x),e.gm=1}
  if(e.gm){e.dir+=clamp(angDiff(e.ga,e.dir),-1.5*c.dt,1.5*c.dt);move(e,cos(e.dir)*9*c.dt,sin(e.dir)*9*c.dt,10)}return true},
 draw(K){const{b,ph,am,cr,hd,A,J,at,put,bar,hull,face,cast,out}=K,G=gore(K),{t,w,v}=gdT('grazer',K),z=b.z*(1-.2*cr),dip=t?w*9+max(0,v)*4:am?0:hd*7,lunge=max(0,v)*6;
  for(const s of[-1,1])for(const i of[-1,1]){const[f,h]=stepOfF(ph,(i+1)/4+(s>0?.5:0),am,9),F=[i*14+f,s*8,h];put(at([F[0],F[1],0])[2]*.8,()=>{G.limb([i*12,s*7,z],[i*15,s*9,z*.6],[F[0],F[1],h+9],5,2.4,{R:GD_HIDE,n:5,bare:1});bar([F[0],F[1],h+10],[F[0],F[1],h+1],3.4,4.2,HUSK)});cast([i*12,s*7,z],F,4)}
  put(at([0,0,0])[2],()=>{G.ball([-13,0,z+4],10,GD_HIDE,1);G.ball([-3,0,z+8],13,GD_HIDE,1);G.ball([9,0,z+6],10.5,GD_HIDE,1);G.ball([-5,0,z+18],8,GD_MOSS,1);G.ball([4,0,z+16],6.4,GD_MOSS,1);G.ball([-13,0,z+12],5,GD_MOSS,1);G.cord(G.way([-10,-9,z+8],[0,-13,z+2],[10,-9,z+6],7),1.6,1.2,CORD);G.cord(G.way([-10,9,z+8],[0,13,z+2],[10,9,z+6],7),1.6,1.2,CORD);for(const x of[-9,-1,6])bar([x,0,z+22],[x-3,0,z+31],3,1,RAMP.bone)});cast([-16,0,z],[13,0,z],24);
  put(at([20,0,0])[2]+.6,()=>{G.limb([14,0,z+8],[27+lunge,0,z+16-dip],[31+lunge,0,max(8,16-dip)],7,3.6,{R:GD_HIDE,n:7,bare:1});face([34+lunge,0,max(10,13-dip*.5)],K.o.hd,0,1);G.cord([[31+lunge,2,max(7,15-dip)],[31+lunge,3,9],[30+lunge,3,5]],1.4,1,CORD)});cast([14,0,z],[32,0,10],6);out.H=at([34,0,13])}});

// ---- stalker: it waits for your back ----
const gdJumping=e=>S.E.filter(o=>o!==e&&!o.dead&&o.k==='stalker'&&o.st==='maul').length;
machine('stalker',{foe:{name:'Stalker',hp:50,dmg:8,spd:58,r:7,mass:2,xp:18,sight:170},look:{sz:1,eye:'#e8452e',hd:'grin',main:'rust'},body:gdBody(13,22,6,[150,96,40]),stride:22,
 fight:{turn:6,gap:[1.8,3],moves:[{wind:.6,hit:.68,end:2,near:0,far:120,hits:[{r:20,a:1.3,k:1,t:.66,live:.3}],run:[.62,.94,230,14]}]},
 parts:{},
 think(e,c){const{d,to,s,dt,los,p,f,chase,back}=c,seen=abs(angDiff(atan2(e.y-p.y,e.x-p.x),p.face))<1.1;e.hs=e.hs||(random()<.5?1:-1);if(los&&d<130)e.wq=(e.wq||0)+dt;
  if(los&&d<112&&e.wait<0&&(!seen||e.wq>4)&&gdJumping(e)<2){e.wq=0;e.dir=to;maul(e,0);e.gl=.5;e.gc=0;snd('warn');return}
  if(!los||d>118){chase();return}
  if(seen&&d<78){back();return}
  const a=to+e.hs*(PI/2+clamp((70-d)/50,-.8,.8)),x=e.x,y=e.y;move(e,cos(a)*s*.75,sin(a)*s*.75,f.r);e.dir=to;if(hypot(e.x-x,e.y-y)<s*.25&&S.time>(e.bT||0)){e.hs=-e.hs;e.bT=S.time+.6}},
 draw(K){const{b,ph,am,cr,A,J,at,put,bar,hull,face,cast,out}=K,G=gore(K),{t}=gdT('stalker',K),cro=t&&t<.62?min(1,t/.3):0,air=t>.62&&t<.96?sin((t-.62)/.34*PI):0,z=b.z*(1-.4*cr-.45*cro)+air*12;
  for(const s of[-1,1])for(const i of[-1,1]){const[f,h0]=stepOfF(ph,(i+1)/4+(s>0?.5:0),am,11),h=h0+air*(i>0?14:6),F=[i*13+f+(i>0?6:-2)+air*i*9,s*9,h],Q=[i*13+(i>0?-4:-8),s*(10+cro*2),z+9];put(at([F[0],F[1],0])[2]*.8,()=>{G.limb([i*11,s*4,z+1],near3([i*11,s*4,z+1],Q,.5),Q,3.6,2.4,{n:3,s:i});bar(Q,F,3,1.4,RAMP.bone);bar(F,[F[0]+5,F[1],h],1.6,1,RAMP.bone)});cast(Q,F,2)}
  put(at([0,0,0])[2],()=>{G.limb([-13,0,z+3],[0,0,z+7],[13,0,z+3],5.4,6,{n:7});for(const x of[-9,-3,3,9])G.scrap([x,0,z+9],7,5,[0,0,1],A);for(const x of[-6,1,8])bar([x,0,z+11],[x-4,0,z+17+cro*4],2.4,1,RAMP.bone);G.cord(G.way([-15,0,z+3],[-26,0,z+12],[-35,0,z+2+cro*9],9),3.2,1,CORD)});cast([-14,0,z],[14,0,z],12);
  put(at([18,0,0])[2]+.6,()=>{G.limb([13,0,z+4],[20,0,z+8],[24,0,z+3],4,2.8,{n:3});face([27,0,z+3-cro*3+air*3],K.o.hd,0,1)});out.H=at([27,0,z+3])}});

// ---- rooted: it stands like somebody waiting ----
const GD_HOLD=1.15;
function gdGrab(e){const p=S.p,D=gdS();e.hitT=.2;snd('creak');if(p.over||D.hold||p.dash>0||p.jump>0||hypot(p.x-e.x,p.y-e.y)>32||abs(angDiff(atan2(p.y-e.y,p.x-e.x),e.dir))>1.3)return;
 if(hurtHero(gdPw(e),e.x,e.y,0,e)==='p')return;if(!p.over){D.hold={t:0,mv:0,hid:gdId(e),x:p.x,y:p.y};fx.dust(p.x,p.y+4,6)}}
function gdRootedDraw(k){return K=>{const{b,ph,am,cr,hd,A,J,at,put,bar,hull,face,cast,out}=K,G=gore(K),{t,w,v}=gdT('rooted',K),dead=k==='gddead',grab=K.ex===0&&t>0&&!dead,step=K.ex===1&&t>0&&!dead,z=b.z,sw=dead?0:hd*2-1,re=grab?max(0,v):0,up=grab?w:0,lf=step?w*5:0;
  put(at([0,0,0])[2]-.4,()=>{for(let i=0;i<9;i++){const a=i*.7,r=(10+(i%3)*5)*(step?.5:1)+(grab?max(0,cos(a))*re*9:0);G.cord([[cos(a)*3,sin(a)*3,z*.5+lf],[cos(a)*r*.5,sin(a)*r*.5,4+lf],[cos(a)*r,sin(a)*r,lf*.6]],3,1,GD_BARK)}});cast([-8,0,0],[8,0,0],10);
  put(at([0,0,0])[2],()=>{for(const s of[-1,1]){G.limb([0,s*2.4,z+2],[2,s*4,z*.5],[s>0?lf:0,s*3,2+(s>0?lf:0)],3.4,2.6,{R:GD_BARK,n:4,bare:1})}G.limb([0,0,z],[sw+re*4,0,z+10],[sw*1.4+re*6,0,z+20],4.4,5.6,{R:GD_BARK,n:4});G.cord(G.way([sw+re*4,-5,z+20],[5+re*3,0,z+12],[0,5,z+4],6),1.4,1.2,CORD)});cast([0,0,0],[0,0,z+20],8);
  for(const s of[-1,1])put(at([4,s*8,0])[2]+.3,()=>{const E=grab?[5+re*9,s*(12+up*5-re*3),z+12+up*6]:[dead?2:5,s*(dead?8:12),z+(dead?8:12)],H=grab?[14+re*12,s*(9+up*9-re*13),z+17+up*9-re*5]:dead?[3,s*10,z-2]:[14,s*9,z+17+sw];G.cord([[sw+re*4,s*5,z+19],[3+re*5,s*9,z+16+up*4],E],3.4,2.8,GD_BARK);G.cord([E,near3(E,H,.5),H],2.8,2,GD_BARK);for(const k_ of[-1,0,1])G.cord([H,[H[0]+4,H[1]+k_*2.4,H[2]+3-abs(k_)],[H[0]+7,H[1]+k_*3-(grab?s*re*4:0),H[2]+1]],1.4,1,GD_BARK);cast(E,H,2);if(s>0)out.R=at(H);else out.L=at(H)});
  put(at([2,0,0])[2]+.6,()=>{const hx=sw*1.5+re*7;face([hx+1,0,z+29],dead?'gdblind':K.o.hd,0,1);for(const k_ of[-1,0,1])G.cord([[hx,k_*2,z+32],[hx-1,k_*4,z+37],[hx+1,k_*7,z+40+k_]],1.6,1,GD_BARK)});out.H=at([sw*1.5+re*7+1,0,z+29])}}
machine('rooted',{foe:{name:'Rooted',hp:80,dmg:11,spd:22,r:7,mass:12,xp:22,sight:70},look:{sz:1,eye:'#e6dcae',hd:'bare',main:'tan'},body:gdBody(20,10,8,[110,120,44]),
 fight:{turn:2.5,moves:[{wind:.6,hit:.72,end:1.9,near:0,far:34,hits:[],land:e=>gdGrab(e)},{wind:.5,hit:.55,end:1.3,near:30,far:60,hits:[],run:[.45,.75,55]}]},
 parts:{},
 think(e,c){const{d,to,los}=c;if(!los)return;if(d<60)e.dir=turn(e,to);if(d<29&&e.wait<0&&!gdS().hold){e.dir=to;maul(e,0);snd('servo')}else if(d>=29&&d<52&&e.wait<0&&S.time>(e.stp||0)){e.stp=S.time+3;e.dir=to;maul(e,1)}},
 draw:gdRootedDraw('rooted')});
machine('gddead',{foe:{name:'Dead Stock',hp:30,dmg:0,spd:0,r:6,mass:20,xp:0,sight:0},look:{sz:1,eye:'#2a1c1a',hd:'bare',main:'tan'},body:gdBody(20,10,8,[110,120,44]),fight:{turn:1,moves:[]},parts:{},draw:gdRootedDraw('gddead')});

// ---- seedhead ----
function gdCloud(x,y){const D=gdS();D.cl.push({x,y,t:0,h:0});fx.dust(x,y-20,14);fx.shake(3);snd('flesh');snd('tear')}
function gdBurst(e){const D=gdS(),i=D.seed.findIndex(q=>q.hid===e.hid);if(i>=0)D.seed.splice(i,1);gdCloud(e.x,e.y);e.hp=0;kill(e,{quiet:1,sliced:false});wrecks=wrecks.filter(w=>w.e!==e)}
const gdSwell=e=>{if(e.st!=='maul'&&!e.dead){e.st='walk';maul(e,0);e.gl=.5;e.gc=0;snd('warn')}};
machine('puffer',{foe:{name:'Seedhead',hp:24,dmg:9,spd:0,r:7,mass:20,xp:10,sight:110},look:{sz:1,eye:'#e8b45a',hd:'cap',main:'plum'},body:gdBody(8,10,8,[110,120,44]),red:1,
 fight:{turn:1,moves:[{wind:.8,hit:.82,end:1.2,near:0,far:60,hits:[],land:e=>gdBurst(e)}]},parts:{},
 think(e,c){if(c.d<52&&c.los||e.hp<e.mx)gdSwell(e)},
 draw(K){const{b,hd,A,J,at,put,bar,hull,face,cast,out}=K,G=gore(K),z=b.z,{t,w}=gdT('puffer',K),p=t?1+.34*min(1,t/.8):1+.05*hd,gr=t?min(1,t/.8):0;
  put(at([0,0,0])[2]-.3,()=>{for(let i=0;i<6;i++){const a=i*1.05+.3;G.cord([[0,0,z],[cos(a)*8,sin(a)*8,z+1],[cos(a)*14,sin(a)*14,0]],3.4,1.6,GD_BARK)}});cast([-8,0,0],[8,0,0],14);
  put(at([0,0,0])[2],()=>{G.limb([0,0,z],[-3,0,z+7],[0,0,z+16],4.4,3.4,{R:GD_BARK,n:4,bare:1});G.ball([0,0,z+27],13*p,GD_SEED,1);for(const[y,h]of[[-6,30],[5,33],[0,23],[-3,37],[8,25],[-9,23]]){G.ball([7*p,y*p,z+27+(h-27)*p],2.6+gr*1.4,CORD,1);G.ball([7.4*p,y*p,z+27+(h-27)*p],1.2+gr,['#e8b45a','#c98a3e','#c98a3e','#9a6630'],1)}});cast([0,0,z],[0,0,z+30],20);out.H=at([0,0,z+27])}});

// ---- hedger: the council's mower, still on its round ----
function gdHedgerThink(e,c){const{d,to,los,chase}=c,arm=!lost(e,'R');if(d<(arm?40:24)&&e.wait<0){e.nm=(e.nm||0)+1;if(arm&&e.nm%2){windUp(e,.9,to,'wind','mow');snd('servo')}else windUp(e,.75,to,'wind','sweep')}else if(d>26)chase();else e.dir=to}
machine('hedger',{foe:{name:'Hedger',hp:90,dmg:14,spd:30,r:8,mass:4,xp:26,sight:120},look:GD_HEDGER,blows:['sweep','mow'],think:gdHedgerThink,
 parts:{arm:{name:'Hedger Arm',str:1.15,rt:.9,aff:['tear',12]},head:{name:'Hedger Visor',aff:['crit',5]},legs:{name:'Hedger Boots',aff:['guard',5]},hull:{name:'Hedger Frame',aff:['hp',13]}},
 radio:'Parks department. It has a round to finish. Do not stand in it.'});

// ---- sapling: a piece of the Gardener, put in the ground ----
const GD_GROW=6;
machine('gdsap',{foe:{name:'Sapling',hp:30,dmg:0,spd:0,r:7,mass:30,xp:0,sight:0},look:{sz:1,eye:'#2a1c1a',hd:'bare',main:'tan'},body:gdBody(8,8,6,[80,80,30]),fight:{turn:1,moves:[]},parts:{},think(){},step:()=>true,
 draw(K){const{at,put,bar,cast,out}=K,G=gore(K);put(at([0,0,0])[2],()=>{for(let i=0;i<5;i++){const a=i*1.26;G.cord([[0,0,4],[cos(a)*5,sin(a)*5,2],[cos(a)*10,sin(a)*10,0]],3,1,GD_BARK)}G.cord([[0,0,2],[1,0,10],[0,0,18]],4,2.4,GD_BARK);bar([-2,0,10],[2,0,10],5,5,RAMP.pearl)});cast([0,0,0],[0,0,18],6);out.H=at([0,0,14])}});

// ---- the shears: two blades round one pivot ----
const gdBladeC={};
function gdBladePic(m){if(gdBladeC[m])return gdBladeC[m];const c=mk(30,80),q=c.getContext('2d'),P=[],X=15,Y=42;
 const poly=(p,col)=>P.push([p,col]);
 poly([[X-2,Y],[X+2,Y],[X-m*7+3,Y+20],[X-m*7-3,Y+20]],GUNM);poly([[X-m*7-3,Y+18],[X-m*7+3,Y+18],[X-m*8+3,Y+36],[X-m*8-3,Y+36]],['#b0894a','#8a6a36','#5e4526']);
 poly(m<0?[[X-6,Y+3],[X-5,Y-12],[X+1,Y-41],[X+1,Y+3]]:[[X-1,Y+3],[X-1,Y-41],[X+5,Y-12],[X+6,Y+3]],m<0?GUNM:PALE);
 const inP=(p,x,y)=>{let h=0;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[d,e]=p[j];if(b>y!==e>y&&x<(d-a)*(y-b)/(e-b)+a)h=!h}return h};
 const px=[];for(let y=0;y<80;y++)for(let x=0;x<30;x++)for(let k=P.length-1;k>=0;k--)if(inP(P[k][0],x+.5,y+.5)){const C=P[k][1];px[y*30+x]=inP(P[k][0],x-.8,y-.8)?inP(P[k][0],x+2,y+2)?C[1]||C[0]:C[2]||C[0]:C[0];break}
 q.fillStyle=LINE;px.forEach((v,i)=>q.fillRect(i%30-1,floor(i/30)-1,3,3));px.forEach((v,i)=>{q.fillStyle=v;q.fillRect(i%30,floor(i/30),1,1)});return gdBladeC[m]=c}
// x,y = the pivot, a = which way the points go (0 = up), o = how far each blade is turned off the middle
function gdBlade(x,y,a,m){g.save();g.translate(round(x),round(y));g.rotate(a);g.drawImage(gdBladePic(m),-15,-42);g.restore()}
function gdShears(x,y,a,o){gdBlade(x,y,a-o,-1);gdBlade(x,y,a+o,1);box(LINE,x-3,y-3,7,7);box(MUST[1],x-2,y-2,5,5);box(MUST[0],x-2,y-2,2,2)}

// ---- The Gardener ----
const GD={shut:28,len:92,root:240};
const gdSaps=()=>S.E.filter(o=>o.k==='gdsap'&&!o.dead);
function gdStart(e,m,c){const{to,p,pw,mad}=c;e.m=m;e.last=m;e.n=0;e.got=0;e.st='slabs';
 const W=(m==='shut'?1:m==='cross'?.85:m==='roots'?.85:.9)/(mad?1.1:1);windUp(e,W,to,'slabs','slam');e.tw=e.wt=W;e.ba=to;e.wx=p.x;e.wy=p.y;snd('servo');warn(e,0);
 if(m==='shut')mark(e.wx,e.wy,GD.shut,W,pw*1.3,{b:4,p:1})}
// the two cuts: each a straight line through where you stood, [x0,y0,x1,y1]
const gdLine=(e,i)=>{const a=e.ba+(i?-.8:.8),c=cos(a),s=sin(a);return[e.wx-c*GD.len,e.wy-s*GD.len,e.wx+c*GD.len,e.wy+s*GD.len]};
const GD_CUT={fly:.24,gap:.38};
function gdBoss(e,c){const{dt,d,to,pw,p,sp,mad,go,rest,crowded}=c;
 if(e.st==='rest'){e.dir=to;if(d>50)go(to,FOES.gardener.spd*sp);if(crowded())return;
  if(e.tm<0){if(mad&&gdSaps().length<1&&S.time>(e.plT||0)){e.plT=S.time+13;gdStart(e,'plant',c);return}
   const L=['shut','cross','roots'];if(d>110)L.push('roots');let m,n=0;do m=pick(L);while((m===e.last||m==='shut'&&d>78)&&n++<9);gdStart(e,m,c)}return}
 if(e.st!=='slabs'){rest(.6);return}
 if(e.m==='shut'){if(!e.n){if(e.tm>.12&&hypot(e.wx-e.x,e.wy-e.y)>34)go(atan2(e.wy-e.y,e.wx-e.x),FOES.gardener.spd*1.7*sp);if(e.tm<0){e.n=1;e.tm=.45;hitNow(e);snd('clank');snd('swing');fx.sparks(e.wx,e.wy-10,0,12);fx.dust(e.wx,e.wy,14);fx.shake(6);circleTiles(e.wx,e.wy,20,4)}}else if(e.tm<0)rest(1.3);return}
 if(e.m==='cross'){if(!e.n){if(e.tm<0){e.n=1;e.t=0;hitNow(e);snd('swing')}}
  else{const t0=e.t;e.t+=dt;for(const i of[0,1]){const s=i*GD_CUT.gap,u=(e.t-s)/GD_CUT.fly,u0=(t0-s)/GD_CUT.fly;if(u<0||u0>1)continue;if(i&&u0<0){snd('swing')}const[a,b,x,y]=gdLine(e,i),dx=x-a,dy=y-b,L=dx*dx+dy*dy,k=((p.x-a)*dx+(p.y-b)*dy)/L;
     if(!(e.got&1<<i)&&k>=max(0,u0-.05)&&k<=min(1,u+.05)&&hypot(p.x-a-dx*k,p.y-b-dy*k)<13){e.got|=1<<i;hurtHero(pw,p.x-dx/sqrt(L)*10,p.y-dy/sqrt(L)*10,0,null,1)}
     const X=a+dx*clamp(u,0,1),Y=b+dy*clamp(u,0,1);circleTiles(X,Y,8,2)}
   if(e.t>GD_CUT.gap+GD_CUT.fly+.15)rest(1.35)}return}
 if(e.m==='roots'){if(!e.n){if(e.tm>.35)e.ba=to;e.dir=e.ba;if(e.tm<0){e.n=1;e.r=20;e.x0=e.x;e.y0=e.y;hitNow(e);snd('slam');fx.shake(5);fx.dust(e.x+cos(e.ba)*24,e.y+sin(e.ba)*24,12)}}
  else if(e.n===1){e.r+=185*dt;const x=e.x0+cos(e.ba)*e.r,y=e.y0+sin(e.ba)*e.r;if(random()<dt*30)fx.dust(x,y,2);
    if(!e.got&&!(p.jump>0)&&!(p.dash>0)&&hypot(p.x-x,p.y-y)<12){e.got=1;hurtHero(pw*.9,x-cos(e.ba)*10,y-sin(e.ba)*10,0,null,1)}
    if(e.r>=GD.root||solid(floor(x/T),floor(y/T))){e.n=2;e.tm=.7}}
  else if(e.tm<0)rest(1.25);return}
 if(!e.n){if(e.tm<0){e.n=1;e.tm=.3;hitNow(e);snd('tear');fx.blood(e.x,e.y,random()*6,24,20);
   for(let s=gdSaps().length,g_=0;s<2&&g_<30;g_++){const a=random()*6.3,x=e.x+cos(a)*rr(55,95),y=e.y+sin(a)*rr(40,70);if(blocked(x,y,9)||hypot(x-p.x,y-p.y)<40)continue;const q=foe('gdsap',x,y,e.lvl,'','');q.st='walk';q.add=1;q.age=0;S.E.push(q);fx.dust(x,y,12);s++}}}
 else if(e.tm<0)rest(1.2)}
machine('gardener',{foe:{name:'The Gardener',hp:850,dmg:12,spd:40,r:13,mass:40,xp:460,boss:1,line:'It takes a little off every year. It has had a great many years.'},
 look:GD_BOSS,blows:['slam'],step:gdBoss,radio:'Those are pruning shears. It is deciding what does not belong.',
 parts:{arm:{name:'Gardener Arm',str:1.3,rt:.9,aff:['tear',20]},head:{name:'Gardener Hat',aff:['regen',22]},legs:{name:'Gardener Stumps',aff:['guard',8]},hull:{name:'Gardener Apron',aff:['hp',16]}},
 drop:{slot:'module',name:'Green Hand',uniq:'absorb',text:'Every machine you scrap adds 1 percent health, up to 30.'}});

function gdDashes(x0,y0,x1,y1,col){const n=floor(hypot(x1-x0,y1-y0)/8);g.globalAlpha=.85;for(let i=0;i<=n;i++)box(col,mix(x0,x1,i/n)-1,mix(y0,y1,i/n)-1,3,3);g.globalAlpha=1}
function gdRootLine(x0,y0,a,r,al){const c=cos(a),s=sin(a);g.globalAlpha=al;for(const pass of[0,1])for(let d=20;d<r;d+=3){const o=sin(d*.13)*5,x=x0+c*d-s*o,y=y0+s*d+c*o,w=d>r-14?3:5;if(!pass)box(LINE,x-w/2-1,y-w/2-1,w+2,w+2);else{box(GD_BARK[1],x-w/2,y-w/2,w,w);if(d%15<3){box(LINE,x-2,y-9,4,8);box(RAMP.bone[0],x-1,y-8,2,7)}}}g.globalAlpha=1}
// it holds the shears by both handles
function gdHeld(L,e,z,x,y,a,o,st=1.15){const h=m=>{const r=a+(m<0?-o:o),X=-m*8,Y=30;return[x+cos(r)*X-sin(r)*Y,y+sin(r)*X+cos(r)*Y]},C_=carry(e,[h(-1),h(1)],st),X=x+C_.off[0],Y=y+C_.off[1];L.push([z,()=>{gdShears(X,Y,a,o);if(facing(e.dir)!==1||z>e.y+2)for(const q of C_.at)gripHand(e,...q)}])}
function gdBossDraw(L,e){if(e.dead)return;const on=e.st==='slabs',sd=cos(e.dir)<0?-1:1,X=e.x+(facing(e.dir)===2?sd*24:sd*8),Y=e.y+9;
 if(armless(e)){if(!e.drop)e.drop=[e.x+24,e.y+14];L.push([e.drop[1],()=>gdShears(e.drop[0],e.drop[1]-4,PI/2+.2,.35)]);return}
 if(on&&e.m==='shut'){const u=e.n?1:clamp(1-e.tm/e.wt,0,1),o=e.n?0:u<.86?mix(.1,.85,min(1,u/.3)):mix(.85,0,(u-.86)/.14),z=e.n?18:u<.86?mix(40,54,min(1,u/.5)):mix(54,18,(u-.86)/.14);
  L.push([e.wy+1,()=>{g.globalAlpha=.3;oval(e.wx,e.wy+3,14+o*12,6,INK,1);g.globalAlpha=1}]);const v=e.n?1:ease(u,0,.4);gdHeld(L,e,max(e.y+4,e.wy+2),mix(e.x,e.wx,v),mix(e.y-24,e.wy-z,v),PI,o,1.9);return}
 if(on&&e.m==='cross'){const w_=e.n?0:clamp(1-e.tm/e.wt,0,1);if(!e.n)gdHeld(L,e,e.y+9,e.x,e.y-34-14*ease(w_,0,.6),PI,.16+.62*ease(w_,.2,.8),1.3);for(const i of[0,1]){const[a,b,x,y]=gdLine(e,i),u=e.n?(e.t-i*GD_CUT.gap)/GD_CUT.fly:0,w=e.n?0:clamp(1-e.tm/e.wt,0,1),ang=atan2(y-b,x-a)+PI/2;
   if(u<1)L.push([-1e6,()=>gdDashes(a,b,x,y,'#c2452a')]);
   const k=clamp(u,0,1),go_=min(1,max(0,u)*3),bx=mix(e.x+(i?14:-14),mix(a,x,k),go_),by=mix(e.y-24,mix(b,y,k),go_),back=0;if(!e.n||u<=0)continue;L.push([by+6,()=>{g.globalAlpha=.3;oval(bx,by+3,9,4,INK,1);g.globalAlpha=u>1.6?.5:1;gdBlade(bx-cos(ang-PI/2)*back,by-10-sin(ang-PI/2)*back,ang,i?1:-1);g.globalAlpha=1}])}return}
 if(on&&e.m==='roots'){const hx=e.x+cos(e.ba)*20,hy=e.y+sin(e.ba)*20,u=e.n?1:clamp(1-e.tm/e.wt,0,1);
  if(!e.n)L.push([-1e6,()=>gdDashes(hx,hy,e.x+cos(e.ba)*GD.root*.8,e.y+sin(e.ba)*GD.root*.8,'#c2452a')]);else L.push([-1e6,()=>gdRootLine(e.x0,e.y0,e.ba,e.r,e.n===2?clamp(e.tm*1.6,0,1):1)]);
  gdHeld(L,e,max(e.y+8,hy+3),hx,hy-(u<.75?mix(34,58,u/.75):mix(58,24,(u-.75)/.25)),PI,.12,1.3);return}
 const up=facing(e.dir)===1;gdHeld(L,e,up?e.y-2:e.y+9,X,Y-33,PI+(up?0:sd*.34),.16+(on&&e.m==='plant'?sin(clock*14)*.2+.2:0))}

// ---- hedges, old wall, stumps, trees ----
const gdBush={};
function gdTall(k,v,L=0,R=0,U=1,B=1){const key=k+v+L+R+U+B;if(gdBush[key])return gdBush[key];const c=mk(18,30),q=c.getContext('2d'),b=(col,x,y,w=1,h=1)=>{q.fillStyle=col;q.fillRect(x,y,w,h)};
 if(k==='h'){const F=['#6b7050','#565b40','#434830','#2f3324','#22261a'],T_=[GD_LEAF[0],GD_LEAF[1],GD_LEAF[2],GD_LEAF[3]||'#4d5138'],top=y=>y<14||!B;
  for(let y=2;y<29;y++)for(let x=1;x<17;x++){if(U&&y<6&&rnd(x>>1,v,3)*5>y-1)continue;if((L&&x===1||R&&x===16)&&rnd(y>>1,v,7)>.55)continue;b(top(y)?T_[2]:F[y>24?4:y>18?3:2],x,y)}
  // leaves in clumps: a lit upper left, a body, a dark gap below
  for(let i=0;i<15;i++){const x=2+floor(rnd(i,v,21)*12),y=5+floor((i+rnd(i,v,22))/15*21),t=top(y+2),m=t?0:y>17?1:0,C=t?T_:F.slice(m);b(t?T_[3]:F[4],x,y+3,4,1);b(C[1],x,y,4,3);b(C[0],x,y,2,1);b(C[0],x,y+1,1,1);b(C[2],x+3,y+2,1,1)}
  if(B){for(let x=1;x<17;x++)if(rnd(x>>1,v,31)>.3)b(T_[0],x,13+(rnd(x>>1,v,32)>.5?1:0));for(let x=1;x<17;x+=1)b('#22261a',x,27+(rnd(x,v,33)>.5?1:0),1,2);b('#3a2a1e',4+v%3,25,1,4);b('#3a2a1e',11+v%4,26,1,3);b(LINE,1,29,16,1)}
  if(U)for(let x=2;x<16;x+=2)if(rnd(x,v,34)>.45)b(LINE,x,1+floor(rnd(x>>1,v,3)*4),2,1);if(L)b(LINE,1,7,1,22);if(R)b(LINE,16,7,1,22);if(v%3===0){const x=4+v%7,y=17+v;b('#4d2320',x,y,3,3);b('#a04a40',x,y,2,2)}}
 else{const S_=['#b3b09c','#95927f','#6e6c5e','#4a483f'],top=4+floor(rnd(v,2,4)*9);for(let y=top;y<30;y++)for(let x=0;x<18;x++){if(y<top+4&&rnd(x>>2,v,8)*5>y-top)continue;const row=(y/7)|0,edge=y%7===0||(x+row*5+v*3)%11===0;b(edge?S_[3]:S_[y<top+6?0:rnd(x>>2,row,v)>.6?2:1],x,y)}b(LINE,0,29,18,1);if(v%2)for(let y=top;y<28;y+=2)b('#7a3b34',5+(y%5),y,2,3);if(v%3===0)b(GD_LEAF[2],2,27,9,3)}
 return gdBush[key]=c}
const gdFlat=(P,cols,v)=>{for(let y=0;y<16;y+=2)for(let x=0;x<16;x+=2)P.q(cols[floor(rnd(x+v*9,y,4)*cols.length)],x,y,2,2,0,0)};
const GD_BUILT={gdhedge:{w:1,h:1,m:STUFF,d(P,v){gdFlat(P,[GD_LEAF[1],GD_LEAF[2],GD_LEAF[3]],v)}},gdwall:{w:1,h:1,m:HULL,d(P,v){gdFlat(P,['#95927f','#6e6c5e','#83806f'],v);P.q('#4a483f',0,15,16,1,0,.6)}},
 gdtrunk:{w:2,h:1,m:HULL,d(){}},
 gdstump:{w:2,h:2,m:STEEL,d(P,v){const R=['#a3564a','#7e3d38','#582a2a','#371b1e'];for(let y=2;y<31;y++)for(let x=1;x<31;x++){const a=(x-16)/15,top=((x-16)/15)**2+((y-12)/10)**2,side=abs(a)<1&&y>12&&y<12+sqrt(1-a*a)*10+7;if(top<1){const r=sqrt(top);P.q(top>.78?R[2]:floor(r*6+v*.1)%2?'#b98a62':'#a3785e',x,y,1,1,0,0)}else if(side)P.q(R[a<-.4?0:a<.3?1:a<.7?2:3],x,y,1,1,a,.3)}for(let k=0;k<4;k++)P.q(R[2],2+k*8,26+(k%2)*3,5,3)}}};
let gdTreeC=null;
// a tree that grew out of people's machines: a red trunk, ribs for boughs, old plates caught in it
function gdTreePic(){if(gdTreeC)return gdTreeC;const W_=250,H_=176,c=mk(W_,H_),q=c.getContext('2d'),px={},set=(x,y,k)=>{x|=0;y|=0;if(x>1&&y>1&&x<W_-2&&y<H_-1)px[y*W_+x]=k},R=['#a3564a','#7e3d38','#582a2a','#371b1e'],
 blob=(X,Y,r,C=R)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const d=(i*i+j*j)/(r*r);if(d>1)continue;const s=(i*.6+j*.8)/r+(rnd((X+i)>>1,(Y+j)>>1,3)-.5)*.34;set(X+i,Y+j,C[s<-.45?0:s<.12?1:s<.62?2:3])}},
 crown=[],limb=(x,y,a,r,n,b)=>{for(let i=0;i<n;i++){blob(x,y,max(1.5,r*(1-i/n*.55)));x+=cos(a)*r*.5;y+=sin(a)*r*.5;a+=b/n+(rnd(i,n,8)-.5)*.12;if(r>7&&i===round(n*.55))limb(x,y,a-b*1.6,r*.55,n*.8|0,-b*1.2)}crown.push([x,y])};
 for(const s of[-1,1])for(const k of[.4,.95])for(let i=0;i<34;i++){const x=125+s*(8+i*1.9*k+8),y=H_-14+min(12,i*.55)-(1-i/34)*14*k;blob(x,y,max(1.6,7*(1-i/36)))}
 limb(125,H_-12,-1.72,17,13,.5);limb(132,H_-84,-.75,9,17,-.7);limb(112,H_-92,-2.5,9,17,.8);limb(124,H_-108,-1.5,9,11,.3);
 for(const[x,y,w,h]of[[112,H_-60,17,13],[128,H_-88,13,10],[84,H_-104,12,9]]){for(let j=-1;j<=h;j++)for(let i=-1;i<=w;i++)set(x+i,y+j,i<0||j<0||i===w||j===h?LINE:j<2?PALE[0]:i>w-4?PALE[2]:PALE[1]);for(let i=2;i<w-4;i++)set(x+i,y+(h>>1),LINE)}
 for(let i=0;i<15;i++){const y=H_-24-i*4,w=6+3*sin(i);for(let k=0;k<3;k++)set(114+k+w,y+k,R[0])}
 for(const[X,Y]of crown)for(let i=-19;i<=19;i++){const u=1-abs(i)/20,t=Y-10*u-3+4*(rnd((X+i)>>2,3,5)-.5),b=Y+4+15*u*(.35+rnd((X+i)>>1,7,5)*.9);for(let y=t|0;y<b;y++){const v=(y-t)/(b-t)+(rnd((X+i)>>1,y>>2,9)-.5)*.5+(i>8?.2:0);set(X+i,y,GD_LEAF[v<.2?0:v<.5?1:v<.8?2:3])}}
 for(const k in px){q.fillStyle=LINE;q.fillRect(k%W_-1,(k/W_|0)-1,3,3)}for(const k in px){q.fillStyle=px[k];q.fillRect(k%W_,k/W_|0,1,1)}return gdTreeC=c}
// [column, row] of the left tile of each trunk
const GD_TREES=[[22,25],[37,44],[49,20],[65,45],[99,42],[118,59],[125,44],[126,59],[106,39],[138,28]];
// the picture of a dead one, on a plain sheet of its own
const gdDeadPic=[],gdDead=i=>{if(gdDeadPic[i])return gdDeadPic[i];const im=beastArt('gddead',[3+i,0,0,0,0,0,0,0,0,0].join('.'),0,1),c=mk(im.width,im.height);c.getContext('2d').drawImage(im,0,0);return gdDeadPic[i]=[c,im.ox,im.oy]};
const GD_DEAD=[[35,26],[62,17],[96,28],[103,49],[108,48],[122,56],[141,41],[153,57]];

// ---- every tick ----
function gdSpawn(k,x,y,o){const e=foe(k,x*T+8,y*T+8,gdLv(),'','');e.dir=random()*6.3;Object.assign(e,o);S.E.push(e);return e}
// [kind, column, row]
const GD_PUT=[['grazer',50,22],['grazer',55,19],['grazer',58,25],['grazer',52,40],['grazer',60,38],['grazer',63,30],['grazer',47,26],
 ['stalker',81,26],['stalker',84,42],['stalker',80,14],['hedger',87,26],['rooted',74,42],['rooted',87,14],
 ['puffer',95,27],['puffer',95,23],['puffer',101,21],['puffer',101,17],['puffer',104,10],['puffer',108,18],['puffer',112,21],['puffer',113,29],['puffer',117,21],['puffer',122,27],['puffer',122,31],['puffer',101,11],
 ['rooted',35,23],['rooted',64,17],['rooted',141,43],['puffer',144,41],['puffer',149,52]];
const GD_RUN={warn:.55,go:1.7,v:165};
function gdHerd(dt){const D=gdS(),H=D.herd,p=S.p,G=S.E.filter(e=>e.k==='grazer'&&!e.dead);let cause=null;
 for(const g_ of G){g_.brd='gd';if(g_.st==='idle'&&g_.herd)g_.st='walk';
  if(g_.hv!==undefined&&g_.hp<g_.hv-.01){const mine=hypot(p.x-g_.x,p.y-g_.y)<150;if(mine){g_.hits=(g_.hits||0)+1;cause=cause||[p.x,p.y]}else cause=cause||[g_.x+rr(-20,20),g_.y+rr(-20,20)]}g_.hv=g_.hp;
  if(!cause&&!H.st&&g_.herd)for(const o of S.E)if(o!==g_&&!o.dead&&o.k!=='grazer'&&(o.st==='mow'||o.st==='maul'&&o.k!=='puffer'&&o.mw<moveOf(o).hit&&o.mw>moveOf(o).hit-.1)&&hypot(o.x-g_.x,o.y-g_.y)<44){cause=[o.x,o.y];break}
  if(g_.hits>=2&&!g_.chg&&hypot(p.x-g_.x,p.y-g_.y)<120&&g_.st==='walk'&&!(g_.stun>0)){g_.chg=1;g_.herd=0;g_.dir=atan2(p.y-g_.y,p.x-g_.x);maul(g_,0);g_.gl=.6;g_.gc=0;snd('warn')}}
 const herd=G.filter(e=>e.herd);
 if(!herd.length){H.st=0;return}
 if(!H.st&&cause&&herd.some(e=>hypot(e.x-cause[0],e.y-cause[1])<200)){const cx=herd.reduce((a,e)=>a+e.x,0)/herd.length,cy=herd.reduce((a,e)=>a+e.y,0)/herd.length;H.st=1;H.t=GD_RUN.warn;H.a=round(atan2(cy-cause[1],cx-cause[0])/(PI/4))*PI/4;snd('growl');snd('stomp')}
 if(!H.st)return;H.t-=dt;const C=cos(H.a),N=sin(H.a);
 if(H.st===1){for(const e of herd){e.dir+=clamp(angDiff(H.a,e.dir),-9*dt,9*dt);e.hit=0;if(random()<dt*16){const d=rr(16,100);fx.dust(e.x+C*d,e.y+N*d,3)}}fx.shake(1.6);if(H.t<0){H.st=2;H.t=GD_RUN.go;snd('slam')}return}
 if(H.st===2){for(const e of herd){if(e.stun>0||e.st!=='walk')continue;e.dir=H.a;const x=e.x,y=e.y;move(e,C*GD_RUN.v*dt,N*GD_RUN.v*dt,e.hr||9);const gone=hypot(e.x-x,e.y-y);if(gone<GD_RUN.v*dt*.3)continue;
    if(random()<dt*22)fx.dust(e.x-C*14,e.y+5,3);circleTiles(e.x+C*10,e.y+N*10,8,1);
    if(!e.hit&&!p.over&&!(p.jump>0)&&!(p.dash>0)&&hypot(p.x-e.x,p.y-e.y)<19){e.hit=1;for(const o of herd)o.hit=1;hurtHero(gdPw(e),e.x-C*8,e.y-N*8,0,null,1);p.vx+=C*200;p.vy+=N*200}
    for(const o of S.E)if(!o.dead&&o.k!=='grazer'&&!FOES[o.k].boss&&hypot(o.x-e.x,o.y-e.y)<19&&!((o.trT||0)>S.time)){o.trT=S.time+1;o.vx+=C*220/FOES[o.k].mass*2;o.vy+=N*220/FOES[o.k].mass*2;hurtFoe(o,o.mx*.35,{env:1,stun:.8})}}
   fx.shake(2.2);if(H.t<0){H.st=3;H.t=3.5;for(const e of herd){e.hx=e.x;e.hy=e.y;e.hit=0}}return}
 if(H.t<0)H.st=0}
const GD_CL={r:34,warn:.45,life:2};
function gdStep(dt){const D=gdS(),p=S.p;
 if(!D.put){D.put=1;for(const[k,x,y]of GD_PUT){const herd=k==='grazer';gdSpawn(k,x,y,herd?{herd:1,st:'walk',brd:'gd',hx:x*T+8,hy:y*T+8}:{})}}
 gdHerd(dt);
 // seedheads: whichever way one goes, it goes with a cloud
 for(const e of S.E)if(e.k==='puffer'&&!e.dead){const id=gdId(e);let q=D.seed.find(q=>q.hid===id);if(!q)D.seed.push(q={hid:id,x:e.x,y:e.y});if(e.hp<e.mx&&!(e.stun>0))gdSwell(e)}
 D.seed=D.seed.filter(q=>{if(gdFind(q.hid))return true;gdCloud(q.x,q.y);return false});
 D.cl=D.cl.filter(q=>{const t0=q.t;q.t+=dt;if(q.t>GD_CL.warn){const r=GD_CL.r;
    if(!p.over&&!(p.dash>0)&&(q.h||0)<q.t&&hypot(p.x-q.x,(p.y-q.y)*1.2)<r){q.h=q.t+1;hurtHero(FOES.puffer.dmg*HARD.dmg*ZONES.garden.hard.bite*pow(gdLv())*(t0<=GD_CL.warn?1:.5),q.x,q.y,0,null,1)}
    if(t0<=GD_CL.warn)for(const o of S.E)if(!o.dead&&o.k!=='gdsap'&&!FOES[o.k].boss&&hypot(o.x-q.x,(o.y-q.y)*1.2)<r+8){if(o.k==='puffer')gdSwell(o);else hurtFoe(o,o.mx*.3,{env:1})}}
  return q.t<GD_CL.warn+GD_CL.life});
 for(const e of S.E){if(e.dead)continue;
  if(e.k==='rooted'&&e.st==='idle'&&hypot(e.x-p.x,e.y-p.y)<90&&!p.fake)e.st='walk';
  if(e.k==='hedger'){ // on its round until it sees you, and whatever its blade meets gets cut
   if(e.st==='idle'){if(e.hx===undefined){e.hx=e.x;e.pd=random()<.5?1:-1}const x=e.x;move(e,e.pd*14*dt,0,8);e.dir=e.pd>0?0:PI;e.wk+=abs(e.x-x)*gaitRate(e);if(abs(e.x-x)<6*dt||abs(e.x-e.hx)>34&&(e.x-e.hx)*e.pd>0)e.pd*=-1;
     if(random()<dt*4){fx.dust(e.x+e.pd*16,e.y+5,2);fx.bits(e.x+e.pd*16,e.y+4,GD_LEAF,2)}}
   if(e.st==='mow'||e.st==='wind'&&e.tm<.08){const x=e.x+cos(e.dir)*22,y=e.y+sin(e.dir)*22;circleTiles(x,y,18,2);for(const o of S.E)if(o.k==='puffer'&&!o.dead&&hypot(o.x-e.x,o.y-e.y)<40)gdSwell(o)}}
  if(e.k==='gdsap'){const B=S.E.find(o=>o.k==='gardener'&&!o.dead);if(!B){e.dead=1;continue}e.age+=dt;B.hp=min(B.mx,B.hp+B.mx*.004*dt);
   if(e.age>GD_GROW){e.dead=1;const q=foe('rooted',e.x,e.y,e.lvl,'','');q.st='walk';q.add=1;q.wait=.6;S.E.push(q);fx.dust(e.x,e.y,16);snd('creak')}}}
 // held in its arms
 const h=D.hold;if(h){h.t+=dt;const e=gdFind(h.hid);if(hypot(p.ux||0,p.uy||0)>15)h.mv+=dt;
  if(p.over||!e||p.dash>0||p.jump>0||h.mv>=.3||h.t>=GD_HOLD||h.t>.15&&(p.sw>=0||e.stun>0)){D.hold=null;if(e)e.wait=1.6}else{move(p,h.x-p.x,h.y-p.y,4.5);p.vx=p.vy=0}}}

function gdLayer(L,vis){const D=gdS(),p=S.p;
 // the hedges and the old wall stand up
 const x0=max(0,floor(cam.x/T)-1),y0=max(0,floor(cam.y/T)-1);for(let y=y0;y<min(64,y0+ceil(VH/T)+4);y++)for(let x=x0;x<min(196,x0+ceil(VW/T)+3);x++){const n=y*W+x;if(!builtAt[n])continue;const s=S.st[builtAt[n]-1];if(s.k!=='gdhedge'&&s.k!=='gdwall'||!solid(x,y))continue;
  const thin=s.k==='gdhedge'&&abs(p.x-x*T-8)<20&&p.y<y*T+4&&p.y>y*T-22;L.push([(y+1)*T-1,()=>{g.globalAlpha=thin?.5:1;const hedge=m=>m>=0&&m<W*64&&builtAt[m]&&S.t[m]&&S.st[builtAt[m]-1].k===s.k;g.drawImage(gdTall(s.k==='gdhedge'?'h':'w',(x*7+y*3)%6,hedge(n-1)?0:1,hedge(n+1)?0:1,hedge(n-W)?0:1,hedge(n+W)?0:1),x*T-1,(y+1)*T-30);g.globalAlpha=1}])}
 for(const[x,y]of GD_TREES){const X=x*T+16,Y=(y+1)*T;if(!vis(X,Y-80,170))continue;L.push([Y-2,()=>{g.globalAlpha=p.y<Y-6&&p.y>Y-175&&abs(p.x-X)<100?.4:1;g.drawImage(gdTreePic(),X-125,Y-168);g.globalAlpha=1}])}
 for(const[x,y]of GD_DEAD)if(vis(x*T,y*T,60))L.push([y*T+8,()=>{const A=gdDead((x+y)%3);g.drawImage(A[0],round(x*T+8-A[1]),round(y*T+8-A[2]))}]);
 // roots round your legs
 const h=D.hold,e=h&&gdFind(h.hid);if(e)L.push([p.y+2,()=>{for(const z of[-16,-9,-2])for(let k=0;k<14;k++){const a=k/14*PI*2;if(sin(a)<-.3)continue;const x=p.x+cos(a)*9,y=p.y+z+sin(a)*4;box(LINE,x-2,y-1,4,3);box(GD_BARK[k&1],x-1,y,3,1)}for(const s of[-1,1])for(let i=0;i<=16;i++){const u=i/16,x=mix(e.x+s*8,p.x+s*8,u),y=mix(e.y-30,p.y-12,u)+sin(u*PI)*6*s;box(LINE,x-2,y-2,5,5);box(GD_BARK[1],x-1,y-1,3,3)}}]);
 // spores: a ragged cloud of seeds
 for(const q of D.cl)L.push([q.y+14,()=>{const u=min(1,q.t/GD_CL.warn),end=clamp((GD_CL.warn+GD_CL.life-q.t)/.5,0,1),r=GD_CL.r*(.25+.75*u);
   for(let i=0;i<90;i++){const a=i*2.4+sin(i)*.7,d=r*sqrt(rnd(i,3,7))*(1+.1*sin(clock*3+i)),x=q.x+cos(a+clock*(i%2?.5:-.4))*d,y=q.y+sin(a+clock*(i%2?.5:-.4))*d*.75-10-sin(clock*2+i)*3;g.globalAlpha=end*(i<30?.55:.95);
    if(i<30)disk(x,y,3+rnd(i,5,2)*4,i%2?'#a3785e':'#8a5a4c');else{box(LINE,x-1,y-1,4,4);box(i%3?'#d8c9a8':'#e8b45a',x,y,2,2)}}g.globalAlpha=1}]);
 for(const e of S.E){if(e.dead)continue;if(e.k==='gardener')gdBossDraw(L,e);
  else if(e.k==='gdsap'){const u=clamp(e.age/GD_GROW,0,1);L.push([e.y+9,()=>{for(let i=0;i<3+u*8;i++){const x=e.x+sin(i*2.3)*(3+u*10),y=e.y-14-u*16-cos(i*1.7)*(2+u*7);disk(x,y,2+u*3,LINE);disk(x,y,1+u*3,GD_LEAF[i%3])}box(LINE,e.x-9,e.y+9,18,4);box('#b5432f',e.x-8,e.y+10,round(16*u),2)}])}
  else if(e.k==='grazer'&&e.herd&&D.herd.st===1){const C=cos(D.herd.a),N=sin(D.herd.a);L.push([-1e6,()=>{for(let i=1;i<6;i++){const d=14+i*14+(clock*60)%14,x=e.x+C*d,y=e.y+N*d+4;g.globalAlpha=.8-i*.1;for(const s of[-1,1])for(let k=0;k<4;k++)box('#d8c9a8',x-C*k*2-N*s*k*2,y-N*k*2+C*s*k*2,2,2)}g.globalAlpha=1}])}}}

// ---- the stage ----
stage('garden',{name:'The Garden',job:'Nobody planted this. Somebody waters it.',amb:'#4a5048',dark:.1,floor:['#958763','#a3946f','#867957'],joint:'#6b6146',hi:'#b5a67f',ground:GD_GR,rock:['#7a6a55','#94836a','#4a4034'],panel:['#8a8568','#a39d7c','#55523f','#6f6b52'],accent:'#7a3b34',
 foes:{stalker:2,rooted:2,puffer:2,hedger:2,tick:2},boss:'gardener',giant:'perennial',hard:{ramp:3.4,chief:3.6,bite:1.4},deep:6,song:'three',look:{room:'dirt',open:'dirt',rock:'growth'},lamp:'255,240,200',
 radio:'The air there reads worse than anywhere I have a number for. And everything on the picture looks so healthy.',
 squads:[['stalker','stalker','tick'],['hedger','stalker'],['rooted','puffer','puffer'],['hedger','rooted'],['stalker','stalker','hedger'],['puffer','rooted','stalker']],
 minis:{gd_tom:{k:'hedger',n:'Old Tom',line:'Forty years on the same verge.',trick:'again'},gd_lame:{k:'stalker',n:'The Lame One',line:'It learned to wait longer than the others.',trick:'again'}},
 keeps:{gd_packet:['Seed packet','Runner beans. Sow in spring. Never opened.'],gd_tag:['Plot tag','Plot 16. The name has been scratched in twice.'],gd_glove:['One gardening glove','Child\'s size. The other is not here.'],gd_bench:['Bench plate','For someone who liked this view.'],gd_ball:['Red ball','It was kicked over a wall. The wall is mostly gone.'],gd_jar:['Jam jar','A label: from our own tree.']},
 built:GD_BUILT,step:gdStep,layer:gdLayer,
 lay(M){S.gd=null;const O=FL.GDMEADOW,P=FL.GDPATH,B=FL.GDBOG,put=(k,l)=>{for(const[x,y]of l)M.put(k,x,y,ri(0,9))},wall=(x,y,w,h)=>{M.each(x,y,w,h,(i,j,n)=>{M.t[n]=0;M.fl[n]=O});for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)put('gdwall',[[i,j]])};
  M.shelter(DEP,[[DEP.w-1,3,1,4]]);
  // a dirt path: a lane that also shows
  const path=Q=>{M.lane(Q,4,P);for(let i=1;i<Q.length;i++){const[a,b]=Q[i-1],[c,d]=Q[i];M.each(min(a,c)-1,min(b,d)-1,abs(a-c)+3,abs(b-d)+3,(x,y,n)=>{if(!M.t[n]&&rnd(x,y,77)<.93)M.fl[n]=P})}};
  // the gate: an old wall with a gap in it, and the first trees
  M.beat('hall','The Gate',15,21,26,22);M.rough(14,21,29,23,O,2);path([[14,HALF],[42,HALF]]);
  wall(29,23,2,7);wall(29,35,2,8);put('gdwall',[[33,28],[34,28],[35,28],[19,37],[20,37]]);put('gdstump',[[20,26],[38,36]]);
  M.add('hall',32,24,9,17,'lane');M.find('keep',17,23);M.find('chest',39,23);
  // the pasture
  M.beat('set','The Pasture',44,13,28,36);M.rough(42,12,31,38,O,2.4);path([[42,HALF],[72,HALF]]);
  put('gdstump',[[47,17],[68,42],[45,44]]);put('gdwall',[[56,45],[57,45],[58,45],[66,15],[67,15]]);M.find('keep',69,15);M.find('plate',46,46);
  // the hedge: narrow ways, and hedges that will take a blade
  M.beat('hall','The Hedge',73,12,19,34);const ways=[[72,31,8,3],[77,18,3,16],[77,18,12,3],[86,18,3,16],[86,31,7,3],[73,39,3,0],[77,33,3,11],[77,41,13,3],[72,12,3,9],[72,12,19,4],[74,18,4,3],[79,25,7,3],[81,23,4,7],[86,33,3,6],[73,40,5,5],[89,12,3,8]];
  M.each(72,11,21,36,(i,j,n)=>{M.t[n]=0;M.fl[n]=ways.some(([x,y,w,h])=>i>=x&&i<x+w&&j>=y&&j<y+h)?P:O});
  M.each(72,11,21,36,(i,j)=>{if(!ways.some(([x,y,w,h])=>i>=x&&i<x+w&&j>=y&&j<y+h))put('gdhedge',[[i,j]])});
  M.add('side',80,24,6,5,'field');M.add('side',79,40,9,4,'field');M.find('keep',90,13);M.find('chest',74,43);
  // the bog: a causeway that winds, and what grows on both sides of it
  wall(93,1,2,29);wall(93,35,2,28);path([[88,HALF],[96,HALF]]);
  M.beat('set','The Bog',95,6,30,28);M.rough(95,6,30,27,B,1.6);path([[95,HALF],[98,HALF],[98,14],[108,14],[108,26],[118,26],[118,36]]);M.find('keep',97,8);M.find('plate',122,9);
  M.add('side',110,8,10,6,'field');
  wall(95,33,20,2);wall(121,33,11,2);
  // the orchard: big trees, room to wander, and a shed somebody stopped using
  M.beat('roam','The Orchard Floor',95,35,36,27);M.rough(95,35,37,28,O,2);path([[118,32],[118,50],[134,50]]);
  const den=M.box('den',97,47,15,11,'shed');M.pave(111,50,1,4,FL.ROOM);M.pave(101,47,3,1,FL.ROOM);M.pave(105,57,2,1,FL.ROOM);M.wallLamps(den,2);put('crateS',[[98,48]]);put('spool',[[108,55]]);M.find('cache',101,54);M.find('keep',99,56);M.find('keep',126,56);
  M.add('room',97,37,18,8,'field');M.add('room',113,53,17,8,'field');M.add('side',121,37,9,8,'field');M.find('chest',129,60);
  wall(132,1,2,47);wall(132,53,2,10);path([[129,50],[138,50]]);
  // the clearing: wide, and a few stumps to get behind
  M.beat('arena','The Clearing',134,37,23,24);const cx=145.5,cy=49;M.each(134,36,23,26,(i,j,n)=>{if(hypot((i+.5-cx)/11.6,(j+.5-cy)/12.4)<1){M.t[n]=0;M.fl[n]=O}});
  M.add('arena',137,40,17,18,'basin');put('gdstump',[[139,43],[150,43],[139,54],[150,54],[144,47]]);M.find('cache',145,50);
  // the last stretch
  M.beat('hall','The Long Walk',136,23,20,13);M.rough(135,22,22,13,O,1.4);path([[145,40],[145,HALF],[END.x+2,HALF]]);M.add('hall',137,23,14,8,'lane');put('gdwall',[[141,27],[142,27],[150,36],[151,36],[152,36]]);
  M.shelter(END,[[0,3,1,4],[END.w-1,3,1,4]]);M.lane([[END.x+END.w-1,HALF],[AR.x-1,HALF]],4,P);
  for(const[x,y]of GD_TREES)put('gdtrunk',[[x,y]]);
  S.gd=null}});
