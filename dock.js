// ===== THE DRYDOCK: a stage built with kit.js. The sea left first =====
floorKind('SALT',(c,n,x,y,X,Y,f,put,q)=>{for(let j=0;j<16;j++)for(let i=0;i<16;i++){const v=rnd((x*16+i)>>1,(y*16+j)>>1,3)*.35+rnd(x*16+i>>3,y*16+j>>3,9)*.65;q(v>.72?'#d6d3c6':v>.4?'#cbc8bb':v>.2?'#bfbcae':'#b1ae9f',i,j,1,1,-.1,0)}const h=rnd(x,y,21);if(h<.34){let a=ri(1,14),b=0;while(b<16){q('#97947f',a,b,1,1,-.6,0);b++;if(rnd(x*16+a,y*16+b,5)<.5)a=clamp(a+(h<.17?1:-1),0,15)}}});
floorKind('DOCK',(c,n,x,y,X,Y,f,put,q)=>{for(let j=0;j<16;j++)for(let i=0;i<16;i++){const v=rnd((x*16+i)>>2,(y*16+j)>>1,4);q(v>.8?'#8b8a80':v>.25?'#7f7e74':'#737268',i,j,1,1,0,0)}q('#55544c',0,15,16,1,-.8,0);if(x%3===0)q('#55544c',0,0,1,16,-.8,0)});
Object.assign(FACES,{dome:`
...1122.. ...1122.. ....1122.
..112222. ..112222. ..1112222
.11111223 .11122223 .11111122
.14444423 .11222233 .11144444
14kkkkk43 144444443 1114kkkk4
14keEek43 112222233 1114keEe4
14kkkkk43 112222233 1114kkkk4
.14444423 .12222233 .11144444
.22222233 .22222233 .12222223
..433334. ..433334. ..433334.`,harbors:`
..11t22.. ..11122.. ..11t22..
.11tt222. .1111222. .1111tt2.
.ttttttt. .ttttttt. .ttttttt.
.1Ek4kE3. .o11223o. .o12kkEk.
.okk4kko. .o14443o. .o11kkk4.
.ob3b3bo. .o11223o. .o1b3b3b.
.ob4b4bo. .o14443o. .o1b4b4b.
..b4b4b.. ..12223.. ...4b4b..`,harbor:`
......1ttt2...... ......1112....... .......1ttt......
.....11ttt22..... .....111222...... .....1111ttt22...
..1111111112222.. ..1111112222222.. ...1111111112222.
.111111b1b122223. .111111122222223. ..11111111112b2b2
.1111111b1222223. .111111122222223. ..111111111122b22
11111112122222223 11111112222222233 .1111111111122222
ttttttttttttttttt ttttttttttttttttt .tttttttttttttttt
44444444444444444 44444444444444444 .4444444444444444
.o4kkkk414kkkk4o. .o1112222222333o. .o11112224kkkkk4.
.1kkeEkk1kkEekk3. .o1144444444433o. .o1111222kkkeEkkk
.1kkkeek1keekkk3. .o1112222222333o. .o14o4o22kkkkeekk
.114kkk112kkk423. .o1112222222333o. .o14o4o224kkkkk2.
.1114441124443223 .o1144444444433o. .o1111122244442..
.o11o1111222o23o. .o1112222222333o. .o111o11112222o..
.o1oooooooooooo3. .o1112222222333o. .mo11oooooooooooo
.1ob3b3b3b3b3bo3. ..m11222222233m.. .mm1ob3b3b3b3b3bo
.1ob3b3b3b3b3bo3. ..m1o4o4o4o4o3m.. ..mmob3b3b3b3b3bo
.mob4b4b4b4b4bom. ..m1o4o4o4o4o3m.. ...mob4b4b4b4b4bo
.mob4b4b4b4b4bom. ...11222222233... ...mob4b4b4b4b4b.
..ob4b4b4b4b4bo.. ...o112222233o... ....ob4b4b4b4b4b.
..o.b4b4b4b4b.o.. ....oo11233oo.... .....b4b4b4b4b...`});
Object.assign(FACES,{diving:`
..11112.. ..11112.. ..11112..
.1111222. .1111222. .1111222.
11ooooo23 111122223 1111ooooo
1okkkkko3 112222223 1112okkko
1okeEeko3 112222233 1112okEeo
1okkkkko3 112222233 1122okkko
12ooooo33 122222333 1222ooooo
.1222233. .1222333. .1222233.
..12233.. ..12333.. ..12233..`});
const DK_LOOK_DIVER={sz:.6,tw:12,th:9,ll:15,lw:4,W:7,sw:5,sh:3,al:14,aw:3,fw:4,main:'sea',jt:'joint',eye:'#e8b45a',wp:'spear',hd:'diving',ch:'cask',wst:'full',hp:'skirt',pd:'ball',fa:'cuffs',lg:'pillar',pack:'box'};
const DK_LOOK_SCALER={sz:-.5,tw:7,th:8,ll:24,lw:2,W:5,sw:4,sh:2,al:18,aw:2,fw:3,main:'rust',jt:'pale',eye:'#4fbf6a',arm:'claw',hd:'hood',ch:'hollow',wst:'cord',hp:'pouch',pd:'rag',fa:'hook',lg:'stilt',pack:'reel'};
const DK_LOOK_MASTER={sz:4.4,w:112,h:114,tw:22,th:19,ll:32,lw:7,W:16,sw:12,sh:8,al:34,aw:6,fw:9,hw:17,hh:21,main:'slate',jt:'joint',tr:'red',eye:'#e8b45a',pack:'none',arm:'fist',slit:2,big:1,hd:'harbor',hs:'harbors',ch:'stole',wst:'full',hp:'coat',pd:'flare',fa:'bell',lg:'ram',hr:'bone',cr:'dark'};

// ---- what the stage keeps between ticks. Saved with the game, so numbers and ids only ----
const dkS=()=>S.dk||(S.dk={sp:[],hk:[],hold:null,lurk:DK_LURK.map(q=>[...q]),tip:0,t:0,d:0});
const dkId=e=>e.hid||(e.hid=1+floor(random()*1e9)),dkFind=id=>S.E.find(e=>e.hid===id&&!e.dead);
const DK_PW=e=>FOES[e.k].dmg*sting(e)*(e.el?1.25:1);
const dkArm=(e,s='R')=>!lost(e,s),dkArms=e=>dkArm(e,'R')||dkArm(e,'L');

// ---- diver: a harpoon it throws, and then has to fetch ----
EDGES.spear={L:31};
const dkDiverParts={arm:{name:'Diver Arm',str:1.12,rt:.95,aff:['demo',18]},head:{name:'Diver Dome',aff:['hp',11]},legs:{name:'Diver Boots',aff:['guard',5]},hull:{name:'Diver Casing',aff:['hp',12]}};
function dkThrow(e){const a=e.dir,q={x:e.x+cos(a)*10,y:e.y+sin(a)*10,a,left:200,d:DK_PW(e)*1.3,hid:dkId(e),fly:1,hit:0};dkS().sp.push(q);snd('lance');fx.dust(e.x,e.y+4,5);e.hitT=.2}
machine('diver',{foe:{name:'Diver',hp:62,dmg:14,spd:31,r:7,mass:3,xp:20,sight:160},look:DK_LOOK_DIVER,parts:dkDiverParts,blows:['stab'],
 think(e,c){const{d,to,los,p,chase}=c,arm=dkArm(e);
  if(d<34&&e.wait<0)windUp(e,.55,to,'wind','stab');
  else if(arm&&los&&d>58&&d<165&&e.wait<0&&!p.fake&&(e.thT||0)<S.time){e.thT=S.time+4;windUp(e,.85,to,'wind','fall');e.harp=1;snd('servo')}
  else if(d>26)chase();else e.dir=to},
 step(e,c){if(!e.harp)return false;if(e.st!=='wind'||!dkArm(e)){e.harp=0;return false}if(e.tm>.25)e.dir=c.to;if(e.tm<=0){e.harp=0;dkThrow(e);e.k='diver2';e.st='rest';e.tm=.6;e.wait=.9}return true}});
machine('diver2',{foe:{name:'Diver',hp:62,dmg:6,spd:36,r:7,mass:3,xp:20,sight:160},look:{...DK_LOOK_DIVER,wp:undefined},parts:dkDiverParts,
 think(e,c){const{d,to,s,dt,chase,f}=c,Q=dkS().sp,q=Q.find(q=>q.hid===e.hid);
  if(!q){e.k='diver';e.thT=S.time+2;return}
  if(d<24&&e.wait<0){windUp(e,.6,to);return}
  if(!dkArm(e)){if(d>20)chase();else e.dir=to;return}
  if(q.fly){e.dir=to;return}
  const a=atan2(q.y-e.y,q.x-e.x),D=hypot(q.x-e.x,q.y-e.y);e.dir=a;
  if(D<13){Q.splice(Q.indexOf(q),1);e.k='diver';e.thT=S.time+3;e.wait=.7;snd('gear');return}
  const x=e.x,y=e.y;move(e,cos(a)*s,sin(a)*s,f.r);e.wk+=s*gaitRate(e);e.stk=hypot(e.x-x,e.y-y)<s*.3?(e.stk||0)+dt:0;if(e.stk>1.2){e.stk=0;q.x=e.x;q.y=e.y}}});

// ---- scaler: thin, quick, and it starts from above ----
const DK_DROP=.85;
machine('scaler',{foe:{name:'Scaler',hp:24,dmg:8,spd:54,r:5,mass:1,xp:13,sight:160},look:DK_LOOK_SCALER,
 parts:{arm:{name:'Scaler Hook',str:.9,rt:1.28,aff:['tear',12]},head:{name:'Scaler Hood',aff:['crit',6]},legs:{name:'Scaler Stilts',aff:['spd',11]},hull:{name:'Scaler Cord',aff:['rate',6]}},
 think(e,c){const{d,to,chase}=c;if(d<28&&e.combo>0&&dkArms(e)){e.combo--;windUp(e,.24,to)}else if(d<27&&e.wait<0){e.combo=2;windUp(e,.42,to)}else if(d>21)chase();else e.dir=to},
 step(e){if(e.st!=='dkdrop')return false;const u=max(0,e.tm)/DK_DROP;e.up=max(.1,120*(1-(1-u)**2));if(e.tm<=0){e.up=0;e.st='walk';e.wait=.35;fx.dust(e.x,e.y+4,10);fx.shake(2);snd('thump')}return true}});
function dkDrop(x,y){const e=foe('scaler',x,y,S.tier*HARD.shift+deepOf()*4+2,0,'');e.st='dkdrop';e.tm=DK_DROP;e.up=120;e.dir=atan2(S.p.y-y,S.p.x-x);S.E.push(e);mark(x,y,17,DK_DROP,DK_PW(e)*1.2,{b:2});snd('creak');return e}

// ---- the three with bodies of their own ----
const dkBody=(z,L,w,room)=>({z,L,w,lie:6,room,long:20,top:20});
const dkT=(k,K)=>{const m=FLESH[k].moves[K.ex],t=K.st*2/FT,[w,v]=m&&t?swingF(m,t):[0,0];return{m,t,w,v:t?v:0}};

machine('loader',{foe:{name:'Loader',hp:86,dmg:15,spd:30,r:9,mass:4,xp:24,sight:150},look:{sz:1,eye:'#e0532e',hd:'notch',main:'orange'},body:dkBody(15,20,9,[130,110,34]),stride:16,
 fight:{turn:2.6,moves:[{wind:.65,hit:.76,end:1.5,near:0,far:34,hits:[{r:36,a:.75,k:1}],slam:0},{wind:1.15,hit:1.27,end:2.5,near:0,far:40,hits:[{r:40,a:.6,k:1.1}]}]},
 parts:{arm:{name:'Loader Claw',str:1.2,rt:.85,aff:['tear',14]},head:{name:'Loader Eye',aff:['demo',16]},legs:{name:'Loader Legs',aff:['guard',6]},hull:{name:'Loader Shell',aff:['hp',14]}},
 think(e,c){const{d,to,chase}=c;if(dkArms(e)&&d<38&&e.wait<0&&squareOn(e,to)){if((e.grT||0)<S.time){e.grT=S.time+6;e.threw=0;maul(e,1);snd('servo')}else if(d<34)maul(e,0);else chase()}else if(d>22)chase();else e.dir=turn(e,to)},
 step(e){if(e.st!=='maul')return false;if(!dkArms(e)){e.st='walk';e.mw=0;e.wait=1;return false}
  if(e.mi===1&&e.mh&1&&!e.threw){e.threw=1;const p=S.p;if(p.inv_t>0&&!(p.dash>0)&&!p.over){p.vx=cos(e.dir)*540;p.vy=sin(e.dir)*540;fx.dust(p.x,p.y,10);fx.shake(5);snd('whip')}}return false},
 draw(K){const{b,ph,am,cr,A,J,at,put,bar,hull,face,cast,out}=K,z=b.z*(1-.4*cr),D_=RAMP.dark,lo=K.lost||'',{t,w,v}=dkT('loader',K),grab=K.ex===1&&t>0;
  for(const s of[-1,1])for(const i of[-1,0,1]){if(lo.includes(s>0?'r':'l')&&i===1)continue;const[f,h]=stepOfF(ph,(i+1)/3+(s>0?.5:0),am,9),P=[i*6,s*6,z],F=[i*13+f,s*(19-abs(i)*2),h],Q=[i*10+f*.5,s*15,z+9];put(at([F[0],F[1],0])[2]*.6,()=>{bar(P,Q,3.6,3,J);bar(near3(P,Q,.15),near3(P,Q,.9),4.6,4,A);bar(Q,F,4,1.8,D_)});cast(P,Q,3);cast(Q,F,2)}
  put(at([0,0,0])[2],()=>{hull([-9,0,z+1],[8,0,z+2],[6,10],[5,9],A);hull([-7,0,z+7],[2,0,z+7],[3,6],[3,6],D_)});cast([-9,0,z],[9,0,z],16);
  for(const s of[-1,1]){if(lo.includes(s>0?'R':'L'))continue;const use=grab||t>0&&s>0,k=use?v:0,up=use?w:0,o=grab?up*6:up*2,E=[15+k*5,s*(12+o),z+7+up*9],H=[23+k*11,s*(6+(grab?max(0,-v)*9:0)),5+up*(grab?17:12)];
   put(at([18,s*8,0])[2]+1,()=>{bar([6,s*7,z+2],E,4,4,J);bar(E,H,5,6,A);hull([H[0]-1,H[1],H[2]],[H[0]+7,H[1]-s*(2+up*-2),H[2]-2],[4,3],[1.6,1.6],D_);hull([H[0]-1,H[1]+s*(4+up*5),H[2]+1],[H[0]+6,H[1]+s*(2+up*6),H[2]-2],[3,2],[1.4,1.2],D_)});cast(E,H,6);if(s>0)out.R=at(H);else out.L=at(H)}
  put(at([10,0,0])[2]+.6,()=>face([10,0,z+9],K.o.hd,0,1));out.H=at([10,0,z+9])}});

function dkHook(e){const a=e.dir,q={x:e.x+cos(a)*12,y:e.y+sin(a)*12,a,left:145,hid:dkId(e),d:DK_PW(e),t:0};dkS().hk.push(q);snd('reel');snd('whip')}
machine('winch',{foe:{name:'Winch',hp:64,dmg:13,spd:32,r:8,mass:3,xp:22,sight:160},look:{sz:1,eye:'#4fbf6a',hd:'bunker',main:'olive'},body:dkBody(13,14,8,[140,100,34]),stride:16,
 fight:{turn:3,moves:[{wind:.9,hit:.96,end:2.2,near:0,far:135,hits:[],land:e=>dkHook(e)},{wind:.65,hit:.76,end:1.5,near:0,far:28,hits:[{r:28,a:.9,k:.7}]}]},
 parts:{arm:{name:'Winch Arm',str:1.1,rt:1,aff:['tear',9]},head:{name:'Winch Housing',aff:['hp',9]},legs:{name:'Winch Feet',aff:['guard',5]},hull:{name:'Winch Drum',aff:['reload',13]}},
 think(e,c){const{d,to,los,chase,back}=c;if(d<28&&e.wait<0&&squareOn(e,to))maul(e,1);else if(dkArm(e)&&los&&d>40&&d<130&&e.wait<0&&squareOn(e,to,.3)&&(e.hkT||0)<S.time&&!dkS().hold){e.hkT=S.time+5;maul(e,0);snd('servo')}else if(!los||d>110)chase();else if(d<50)back();else e.dir=turn(e,to)},
 step(e){const D=S.dk;if(!D)return false;const on=D.hold?.k==='hook'&&D.hold.hid===e.hid||D.hk.some(q=>q.hid===e.hid);return on&&e.st==='maul'},
 draw(K){const{b,ph,am,cr,A,J,at,put,bar,hull,face,cast,out}=K,G=gore(K),z=b.z*(1-.4*cr),S_=RAMP.steel,{m,t,w,v}=dkT('winch',K),lo=K.lost||'',gone=K.ex===0&&t>.95&&t<1.9;
  for(const s of[-1,1]){if(lo.includes(s>0?'r':'l'))continue;const[f,h]=stepOfF(ph,s>0?.5:0,am,9);put(at([f,s*9,0])[2],()=>{bar([0,s*8,z],[f-2,s*9,h+1],6,6,J);hull([f-6,s*9,h+2],[f+6,s*9,h+2],[2.4,3],[2.4,3.4],A)});cast([f-6,s*9,0],[f+6,s*9,0],6)}
  const spin=K.ex===0&&t?t*14:0;
  const fl=y=>()=>{G.ball([-1,y,z+11],11.5,RAMP.olive,1);G.ball([-1,y+(y>0?1:-1)*.6,z+11],7.5,RAMP.dark,1);G.ball([-1,y+(y>0?1:-1)*1.2,z+11],2.6,S_,1)};
  put(at([-1,-9,0])[2]-.2,fl(-9));put(at([-1,9,0])[2]+.2,fl(9));put(at([0,0,0])[2],()=>{for(let i=-3;i<=3;i++){const a=i*.42;for(const d of[-1,1])bar([-1+d*cos(a)*8.6,-8,z+11+sin(a)*8.6],[-1+d*cos(a)*8.6,8,z+11+sin(a)*8.6],3.4,3.4,(i+floor(spin))&1?S_:RAMP.steel.map((c,k)=>RAMP.steel[min(3,k+1)]),{clean:1})}hull([-8,0,z],[8,0,z],[2,11],[2,11],A)});cast([-9,0,z+8],[8,0,z+8],20);
  put(at([10,0,0])[2]+.4,()=>face([10,0,z+2],K.o.hd,0,1));out.H=at([8,0,z+13]);
  if(!lo.includes('R')){const T_=[34+v*10,4,3+w*(K.ex===0?22:14)];put(at([22,2,0])[2]+1,()=>{G.cord(G.way([7,0,z+4],[20,2,z-6+w*16],T_,9),1.8,1.8,S_);if(!gone){bar(T_,[T_[0]+6,T_[1],T_[2]],3,2.6,RAMP.bone);bar([T_[0]+6,T_[1],T_[2]],[T_[0]+7,T_[1]+5,T_[2]],2.6,2,RAMP.bone);bar([T_[0]+7,T_[1]+5,T_[2]],[T_[0]+2,T_[1]+7,T_[2]],2,1.4,RAMP.bone)}});cast([8,0,3],T_,2);out.tip=at(T_);out.R=at(T_)}}});

const DK_WAKE=150;
function dkRing(e){fx.ring(e.x,e.y-20,DK_WAKE,'#f1ead0');fx.ring(e.x,e.y-20,60,'#e8b45a');snd('clank');snd('gear');snd('cue');
 for(const o of S.E)if(o!==e&&!o.dead&&!(o.ally>0)&&!FOES[o.k].boss&&hypot(o.x-e.x,o.y-e.y)<DK_WAKE){if(o.st==='idle')wake(o,1);o.brisk=1.4;o.dkB=6;o.wait=min(o.wait||0,.2);fx.num(o.x,o.y-30,'!','#ffd9a0')}}
machine('buoy',{foe:{name:'Bell Buoy',hp:46,dmg:8,spd:26,r:8,mass:3,xp:20,sight:180},look:{sz:1,eye:'#e8452e',hd:'insul',main:'red'},body:dkBody(16,12,8,[100,120,30]),stride:14,
 fight:{turn:3,moves:[{wind:1.05,hit:1.12,end:2,near:0,far:220,hits:[],land:e=>dkRing(e)},{wind:.7,hit:.8,end:1.6,near:0,far:26,hits:[{r:26,a:1.2,k:.7}]}]},
 parts:{arm:{name:'Buoy Strut',str:.95,rt:1,aff:['guard',5]},head:{name:'Buoy Lamp',aff:['skill',12]},legs:{name:'Buoy Feet',aff:['guard',5]},hull:{name:'Buoy Float',aff:['regen',20]}},
 think(e,c){const{d,to,los,chase,back}=c;if(los&&d<200&&e.wait<0&&(e.bellT||0)<S.time){e.bellT=S.time+7;e.dir=to;maul(e,0);snd('servo')}else if(d<26&&e.wait<0&&squareOn(e,to))maul(e,1);else if(!los||d>130)chase();else if(d<70&&d>32)back();else e.dir=turn(e,to)},
 draw(K){const{b,ph,am,cr,A,J,at,put,bar,hull,face,cast,out}=K,z=b.z*(1-.4*cr),B_=RAMP.bone,{t,w,v}=dkT('buoy',K),sw=K.ex===0&&t?sin(t*11)*5*w:0,lunge=K.ex===1?v*8:0;
  for(const[i,a]of[0,2.1,4.2].entries()){const[f,h]=stepOfF(ph,i/3,am,8),c=cos(a),s=sin(a),P=[c*6,s*6,z-1],F=[c*15+f+(i?0:lunge),s*15,h],Q=[c*13+f*.5,s*13,z];put(at([F[0],F[1],0])[2]*.7,()=>{bar(P,Q,3.4,3,J);bar(Q,F,3.6,2,RAMP.dark)});cast(P,F,3)}
  put(at([0,0,0])[2],()=>{hull([-8,0,z+2],[8,0,z+2],[4,9],[4,9],A);hull([-9,0,z+3],[9,0,z+3],[1,10],[1,10],RAMP.pearl)});cast([-8,0,z],[8,0,z],16);
  for(const s of[-1,1])put(at([0,s*6,0])[2]+(s>0?.6:-.6),()=>{bar([-5,s*6,z+6],[-1,s*2,z+30],2,2,A);bar([5,s*6,z+6],[1,s*2,z+30],2,2,A)});
  put(at([0,0,0])[2]+.2,()=>{hull([-3,sw*.4,z+20],[3,sw*.4,z+20],[3,3],[3,3],B_);hull([-4.6,sw,z+14],[4.6,sw,z+14],[3.4,4.6],[3.4,4.6],B_);bar([0,sw*1.2,z+11],[0,sw*1.7,z+8],2,3,RAMP.dark)});
  put(at([0,0,0])[2]+1,()=>face([0,0,z+33],K.o.hd,0,1));out.H=at([0,0,z+33])}});

// ---- the anchor ----
let dkAnchorIm=null;
// the mock's anchor, ring up and crown down, cut into its own picture so that it can be turned
function dkAnchorPic(){if(dkAnchorIm)return dkAnchorIm;const c=mk(52,76),q=c.getContext('2d'),X=26,Y=70,P=[];
 const poly=(p,col)=>P.push([p,col]),rect=(x0,y0,x1,y1,col)=>poly([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],col);
 rect(X-3,Y-62,X+3,Y-4,GUNM);rect(X-13,Y-58,X+13,Y-53,MUST);
 for(const m of[-1,1]){poly([[X+m,Y-7],[X+m*13,Y-11],[X+m*13,Y-5],[X+m,Y+2]],GUNM);poly([[X+m*12,Y-12],[X+m*19,Y-22],[X+m*20,Y-14],[X+m*13,Y-4]],GUNM);poly([[X+m*11,Y-20],[X+m*21,Y-29],[X+m*23,Y-18]],PALE)}
 rect(X-4,Y-69,X+4,Y-62,GUNM);rect(X-1,Y-67,X+2,Y-64,[LINE,LINE,LINE,LINE]);
 const inP=(p,x,y)=>{let h=0;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[d,e]=p[j];if(b>y!==e>y&&x<(d-a)*(y-b)/(e-b)+a)h=!h}return h};
 const px=[];for(let y=0;y<76;y++)for(let x=0;x<52;x++)for(let k=P.length-1;k>=0;k--)if(inP(P[k][0],x+.5,y+.5)){const C=P[k][1];px[y*52+x]=inP(P[k][0],x-.8,y-.8)?inP(P[k][0],x+2,y+2)?C[1]||C[0]:C[2]||C[0]:C[0];break}
 q.fillStyle=LINE;px.forEach((v,i)=>q.fillRect(i%52-1,floor(i/52)-1,3,3));px.forEach((v,i)=>{q.fillStyle=v;q.fillRect(i%52,floor(i/52),1,1)});return dkAnchorIm=c}
// x,y = its middle on the screen, a = which way the ring points (0 = up)
function dkAnchor(x,y,a){const im=dkAnchorPic();g.save();g.translate(round(x),round(y));g.rotate(a);g.drawImage(im,-26,-37);g.restore()}
const dkRingAt=(x,y,a)=>[x+sin(a)*32,y-cos(a)*32];
function dkChain(x,y,X,Y,sag=8){const n=max(2,ceil(hypot(X-x,Y-y)/5));for(const pass of[0,1])for(let i=0;i<=n;i++){const u=i/n,a=round(x+(X-x)*u),b=round(y+(Y-y)*u+sin(u*PI)*sag);if(pass)box(i&1?GUNM[0]:GUNM[2],a-2,b-2,4,4);else box(LINE,a-3,b-3,6,6)}}
const dkHand=e=>tipOf.get(e)||[e.x+16,e.y-34];

// ---- The Harbormaster ----
const DK={slam:30,swing:62,band:19,wrapR:24,hold:.95};
function dkStart(e,m,c,quick){const{to,d,p,sp,pw}=c;e.m=m;e.last=m;e.n=0;e.got=0;
 if(m==='slam'){e.st='slam';e.tm=1.3;return}
 const W=(m==='sweep'?quick?.8:1.15:m==='throw'?1:1.05)/(e.mad?1.12:1);windUp(e,W,to,'slabs');e.tw=e.wt=W;e.ba=to;e.th=to+PI;e.wx=p.x;e.wy=p.y;snd('servo');snd('chain');warn(e,0)}
function dkBoss(e,c){const{dt,d,to,pw,p,sp,mad,go,rest,crowded}=c;
 if(e.st==='rest'){e.an=null;e.dir=to;if(d>46)go(to,FOES.master.spd*sp);if(crowded())return;
  if(e.tm<0){const L=['slam','sweep','throw'];if(mad)L.push('wrap','wrap');if(d>110)L.push('throw');let m,n=0;do m=pick(L);while(m===e.last&&n++<9);dkStart(e,m,c)}return}
 if(e.st==='slam'){const W=(mad?.82:1);
  if(!e.n){e.an=null;e.dir=to;if(d>52&&e.tm>0){go(to,FOES.master.spd*2*sp);return}e.n=1;windUp(e,W,to,'slam');e.wt=W;const r=clamp(d,26,46);e.sx=e.x+cos(to)*r;e.sy=e.y+sin(to)*r;mark(e.sx,e.sy,DK.slam,W,pw*1.3,{b:6,p:1});snd('chain')}
  else if(e.n===1){const u=clamp(1-e.tm/e.wt,0,1),[hx,hy]=dkHand(e);
   if(u<.82){const k=ease(u,0,.4);e.an={x:mix(e.x+14,e.x,k),y:e.y+1,z:mix(30,100,k),a:k*PI}}
   else{const k=(u-.82)/.18;e.an={x:mix(e.x,e.sx,k),y:mix(e.y+1,e.sy,k),z:mix(100,14,k*k),a:PI}}
   if(e.tm<0){e.n=2;e.tm=.8;hitNow(e);e.an={x:e.sx,y:e.sy,z:12,a:PI};fx.crater(e.sx,e.sy,18);fx.dust(e.sx,e.sy,22);fx.shake(8);snd('slam');snd('clank');circleTiles(e.sx,e.sy,18,9)}}
  else if(e.tm<0){e.an=null;if(mad&&!e.ch&&random()<.6){e.ch=1;dkStart(e,'sweep',c,1)}else{e.ch=0;rest(1.35)}}return}
 if(e.st!=='slabs'){e.an=null;rest(.6);return}
 const u=clamp(1-e.tm/(e.wt||1),0,1);
 if(e.m==='sweep'){
  if(!e.n){e.th+=dt*(3+u*7);e.an={x:e.x+cos(e.th)*(12+u*18),y:e.y+sin(e.th)*(6+u*9),z:mix(40,78,u),a:0,spin:1};
   if(e.tm<0){e.n=1;e.revs=mad?2:1;e.tm=e.wt=.72*e.revs;e.th0=to+PI;e.got=-1;hitNow(e);snd('swing');snd('chain')}}
  else{const v=u*e.revs,a=e.th0+v*PI*2,R=DK.swing,x=e.x+cos(a)*R,y=e.y+sin(a)*R;e.dir=a;e.an={x,y,z:14,a:0,spin:1};
   if(random()<dt*50){fx.dust(x,y+4,2);circleTiles(x,y,9,2)}
   const pr=hypot(p.x-e.x,p.y-e.y),lap=floor(v);
   if(e.got!==lap&&abs(pr-R)<DK.band&&abs(angDiff(atan2(p.y-e.y,p.x-e.x),a))<20/R){e.got=lap;hurtHero(pw,e.x,e.y,0,null,1)}
   if(e.tm<0){e.an=null;rest(1.45)}}return}
 if(e.m==='throw'){
  const at_=r=>({x:e.x+cos(e.ba)*r,y:e.y+sin(e.ba)*r});
  const touch=k=>{if(e.got&k)return;const q=e.an;if(hypot(p.x-q.x,p.y-q.y)<17){e.got|=k;hurtHero(pw*.7,q.x-cos(e.ba)*(k<2?10:-10),q.y-sin(e.ba)*(k<2?10:-10),0,null,1)}};
  if(!e.n){if(e.tm>.3){e.ba=to;e.far=min(200,max(80,d+40))}e.dir=e.ba;e.th+=dt*9;e.an={x:e.x-cos(e.ba)*18*u,y:e.y-sin(e.ba)*18*u+2,z:mix(30,44,u),a:e.th,spin:1};
   if(e.tm<0){e.n=1;e.r=14;e.tm=3;hitNow(e);snd('lance');snd('chain')}}
  else if(e.n===1){const step_=360*dt,q=at_(e.r+step_);e.dir=e.ba;const wall=solid(floor(q.x/T),floor(q.y/T));if(!wall)e.r+=step_;e.an={...at_(e.r),z:15,a:0,spin:1};touch(1);
   if(wall||e.r>=e.far){e.n=2;e.tm=.55;e.an={...at_(e.r),z:11,a:0,spin:1};fx.crater(e.an.x,e.an.y,12);fx.dust(e.an.x,e.an.y,14);fx.shake(5);snd('slam')}}
  else if(e.n===2){e.an={...at_(e.r),z:11,a:0,spin:1};if(e.tm<0){e.n=3;e.tm=3;snd('reel')}}
  else{e.r-=230*dt;e.an={...at_(max(14,e.r)),z:13,a:0,spin:1};touch(2);if(random()<dt*40)fx.dust(e.an.x,e.an.y+4,1);if(e.r<=20||e.tm<0){e.an=null;rest(1.35)}}return}
 // the chain round you
 if(!e.n){if(e.tm>.4){e.wx=p.x;e.wy=p.y;e.dir=to}e.th+=dt*(6+u*10);e.an={x:e.x+cos(e.th)*20,y:e.y+sin(e.th)*10,z:76,a:0,spin:1};
  if(e.tm<0){e.n=1;e.tm=.6;e.an=null;hitNow(e);snd('whip');snd('chain');fx.dust(e.wx,e.wy,10);
   if(!(p.dash>0)&&!(p.jump>0)&&hypot(p.x-e.wx,p.y-e.wy)<DK.wrapR){if(hurtHero(pw*.35,e.x,e.y,0,null,1)!=='p')dkS().hold={k:'wrap',t:0,x:p.x,y:p.y,mv:0,hid:dkId(e)}}}}
 else if(e.tm<0){e.an=null;rest(1.5)}}
machine('master',{foe:{name:'The Harbormaster',hp:1100,dmg:11,spd:38,r:13,mass:40,xp:420,boss:1,line:'It kept the sailing times. Nothing has sailed. It is still keeping them.'},
 look:DK_LOOK_MASTER,blows:['slam'],step:dkBoss,radio:'That one keeps the schedule. Mind the chain.',
 parts:{arm:{name:'Harbormaster Arm',str:1.3,rt:.85,aff:['demo',24]},head:{name:'Harbormaster Cap',aff:['dmg',10]},legs:{name:'Harbormaster Stumps',aff:['guard',8]},hull:{name:'Harbormaster Coat',aff:['hp',15]}},
 drop:{slot:'module',name:'Dead Weight',uniq:'quake',text:'Slams and power attacks shake the floor and hurt everything around you.'}});

// what of the Harbormaster lies on the floor or hangs in the air
function dkBossDraw(L,e){const dead=e.dead;if(dead)return;
 if(e.st==='slabs'&&!e.n&&e.m==='sweep'){const u=clamp(1-e.tm/e.wt,0,1);L.push([-1e6,()=>{g.globalAlpha=.1+.2*u;for(let r=DK.swing-DK.band;r<=DK.swing+DK.band;r+=3)circ(e.x,e.y,r,'#c23a2a',2);g.globalAlpha=.9;circ(e.x,e.y,DK.swing-DK.band,'#e0602f');circ(e.x,e.y,DK.swing+DK.band,'#e0602f');g.globalAlpha=1}])}
 if(e.st==='slabs'&&!e.n&&e.m==='throw')L.push([-1e6,()=>{const C=cos(e.ba),s=sin(e.ba);g.globalAlpha=.8;for(let r=22;r<e.far;r+=7)for(const k of[-14,14])box('#c2452a',e.x+C*r-s*k-1,e.y+s*r+C*k-1,3,3);g.globalAlpha=1}]);
 if(e.st==='slabs'&&!e.n&&e.m==='wrap'){const u=clamp(1-e.tm/e.wt,0,1);L.push([-1e6,()=>{g.globalAlpha=.16+.2*u;disk(e.wx,e.wy,DK.wrapR*u,'#a83c25');g.globalAlpha=1;circ(e.wx,e.wy,DK.wrapR,'#e0602f')}])}
 if(e.st==='slabs'&&e.n===1&&e.m==='wrap'&&dkS().hold?.k!=='wrap')L.push([e.wy,()=>{const[hx,hy]=dkHand(e);dkChain(hx,hy,e.wx,e.wy-6,4)}]);
 if(armless(e)){if(!e.drop)e.drop=[e.x+22,e.y+14];L.push([e.drop[1],()=>dkAnchor(e.drop[0],e.drop[1]-12,PI/2+.15)]);return}
 const q=e.an;
 if(q){const low=q.z<30;if(low&&q.spin)L.push([-1e6,()=>{g.globalAlpha=.3;oval(q.x,q.y+5,20,8,INK,1);g.globalAlpha=1}]);
  L.push([q.z>50?q.y+40:q.y+6,()=>{const[hx,hy]=dkHand(e),X=q.x,Y=q.y-q.z,a=q.spin?atan2(hx-X,-(hy-Y)):q.a,[rx,ry]=dkRingAt(X,Y,a);dkChain(hx,hy,rx,ry,low?6:2);dkAnchor(X,Y,a);if(facing(e.dir)!==1)gripHand(e,hx,hy)}]);{const[hx,hy]=dkHand(e),X=q.x,Y=q.y-q.z;carry(e,[dkRingAt(X,Y,q.spin?atan2(hx-X,-(hy-Y)):q.a)],1.15)}return}
 const up=facing(e.dir)===1,X0=e.x+(facing(e.dir)===2?(cos(e.dir)<0?-34:34):36),Y=e.y+9,C_=carry(e,[[X0,Y-65]]),X=X0+C_.off[0];
 L.push([up?e.y-2:e.y+9,()=>{dkAnchor(X,Y-33+min(0,C_.off[1]),0);if(!up)gripHand(e,...C_.at[0])}])}

// ---- the ships. Pictures, and the hull under them: nothing walks through one ----
// x = first column, y = the row its keel stands on, n = columns, h = rows
const DK_SHIPS=[
 {x:21,y:23,n:15,h:6,hole:0},
 {x:108,y:21,n:21,h:8,hole:1},
 {x:110,y:43,n:17,h:8,hole:0},
 {x:105,y:59,n:15,h:6,hole:1},
 {x:139,y:25,n:14,h:6,hole:0},
 {x:75,y:15,n:14,h:6,hole:1}];
const DK_TIP={x:84,y:26,n:12,h:6,fall:[29,35],at:83};
// where scalers wait, on the hull over your head: [column, row] of the floor under them
const DK_LURK=[[27,25],[113,23],[124,23],[118,45],[111,45]];
const DK_WRECK={a:48,b:71,y0:16,y1:20};
const dkShipC={};
const dkRows=(n,h)=>{const W_=n*16,B=h*16,s=B/128,top=u=>s*(u<.2?16:u<.23?30:u>.8?26-(u-.8)*90:34),bot=u=>B-s*(u>.8?((u-.8)/.2)**1.7*92:u<.07?(1-u/.07)**1.6*46:0),solidAt=(i,r)=>{const u=clamp((i*16+4)/(W_-8),0,.999),y=r*16+10;return y>top(u)&&y<B};return{W_,B,s,top,bot,solidAt}};
const DK_RED=['#8f5140','#754033','#583027','#3d221d'];
function dkShipPic(n,h,hole){const key=n+','+h+','+hole;if(dkShipC[key])return dkShipC[key];const{W_,B,s,top,bot,solidAt}=dkRows(n,h),L=W_-8,head=16,c=mk(W_,B+head+6),q=c.getContext('2d'),b=(k,x,y,w=1,hh=1)=>{q.fillStyle=k;q.fillRect(round(x),round(y+head),round(w),round(hh))};
 // what the hull does not cover of its own ground: its deck above, banked salt below
 for(let i=0;i<n;i++)for(let r=0;r<h;r++)if(solidAt(i,r))for(let y=r*16;y<r*16+16;y++)for(let x=i*16;x<i*16+16;x++){const u=clamp((x-4)/L,0,.999);if(y>=bot(u))b(rnd(x>>1,y>>1,5)>.7?'#d6d3c6':y<bot(u)+5?'#8f8d7f':'#bfbcae',x,y);else if(y<top(u))b(y===r*16?GUNM[0]:(x%23===0||y%11===0)?GUNM[3]:GUNM[2],x,y)}
 const inH=(x,y)=>{if(!hole)return false;const e=((x-L*.6)/(44*min(1,L/330+.15)))**2+((y-B*.66)/(24*s))**2;return e+(rnd(x>>2,y>>2,8)-.5)*.5<1};
 for(let x=0;x<L;x++){const u=x/L,a=round(top(u)),e=round(bot(u)),w=round(60*s)+round(u*4);for(let y=a;y<e;y++){const v=(y-a)/(B-a),R=y>w+14*s?DK_RED:GUNM;let k=v<.12?0:v<.42?1:v<.8?2:3;if((y-a)%17===0||x%31===0&&((y/17|0)+(x/31|0))%2)k=min(3,k+1);if(y===a||x===L-1)k=0;let col=R[k];if(R===GUNM&&rnd(x>>1,3,6)<.1&&y>a+8&&y-a<20+rnd(x>>1,4,6)*50)col=DK_RED[min(3,k+1)];if(y>w+10*s&&y<=w+10*s+3)col=PALE[1];
   if(inH(x,y)){const rib=x%13<4;col=rib?(x%13===0?DK_RED[0]:DK_RED[2]):y%29<3?DK_RED[3]:'#1a1714';if(!inH(x,y-2)||!inH(x-2,y))col='#0f0d0c'}b(col,x+4,y)}b(LINE,x+4,a-1);b(LINE,x+4,e)}
 const fx_=L/330;for(const x of[250,262,274])b('#181914',x*fx_,52*s,5,5);
 b(LINE,23*fx_,1*s,46*fx_+2,17*s+2);b(GUNM[1],24*fx_,2*s,44*fx_,15*s);b(GUNM[0],24*fx_,2*s,44*fx_,2);b(GUNM[3],62*fx_,2*s,6*fx_,15*s);for(let i=0;i<5;i++)b('#181914',(29+i*8)*fx_,7*s,4,4);
 b(LINE,99*fx_,4*s-13,5,31*s+13);b(GUNM[2],100*fx_,4*s-12,3,30*s+12);b(GUNM[2],104*fx_,8*s,60*fx_,2);
 b(PALE[1],286*fx_,40*s,10,3);b(PALE[1],286*fx_+4,40*s,3,16*s);b(PALE[1],286*fx_-2,54*s,15,3);
 for(let x=0;x<L;x++){const hh=5+3*sin(x*.05)+2*sin(x*.13);for(let j=0;j<hh;j++)b(j>hh-2?'#e2dfd3':'#cbc8bb',x+4,B+3-j)}
 return dkShipC[key]={c,head}}
// a ship you have seen any of stands clear of the dark, all of it, as the tall things in the other stages do
function dkClear(im,x,y,w=im.width,h=im.height){if(g.canvas!==scene)return;standG.save();standG.setTransform(g.getTransform());standG.drawImage(im,x,y,w,h);standG.restore()}
const dkSeen=s=>{const{solidAt}=dkRows(s.n,s.h);for(let i=0;i<s.n;i++)for(let r=0;r<s.h;r++)if(solidAt(i,r)&&S.seen[(s.y-s.h+1+r)*W+s.x+i])return 1;return 0};
const dkShipDraw=(s,al=1)=>{const P=dkShipPic(s.n,s.h,s.hole),Y=(s.y+1)*T;g.globalAlpha=al;g.drawImage(P.c,s.x*T,Y-s.h*T-P.head);g.globalAlpha=1;if(dkSeen(s))dkClear(P.c,s.x*T,Y-s.h*T-P.head)};
let dkDeck=null;
function dkDeckPic(W_,H_){if(dkDeck)return dkDeck;const c=mk(W_,H_+8),q=c.getContext('2d'),b=(k,x,y,w=1,h=1)=>{q.fillStyle=k;q.fillRect(x,y,w,h)},end=y=>round(3+((y-H_/2)/(H_/2))**2*20);
 for(let y=0;y<H_;y++){const a=end(y),e=W_-end(y)/2;for(let x=a;x<e;x++){const v=rnd(x>>3,y>>2,31);b(y%8===0?'#3b3a34':(x+(y>>3)*23)%46===0?'#3b3a34':v>.75?'#8b8a80':v>.25?'#7f7e74':'#737268',x,y+8)}b(LINE,a-2,y+8,2);b(PALE[1],a,y+8,3);b(LINE,e,y+8,2)}
 // her red side, turned up along the far edge, and the rail on the near one
 b(LINE,22,0,W_-34,14);b(DK_RED[1],23,1,W_-36,7);b(DK_RED[2],23,8,W_-36,4);b(PALE[1],23,12,W_-36,2);b(LINE,3,H_+4,W_-14,4);b(GUNM[1],4,H_+5,W_-16,2);for(let x=8;x<W_-14;x+=12){b(LINE,x-1,H_-6,4,12);b(PALE[1],x,H_-5,2,10)}
 for(const x of[30,W_-60]){b(LINE,x-2,30,34,30);b(GUNM[2],x,32,30,26);b(GUNM[0],x,32,30,3);for(let k=x+4;k<x+28;k+=8)b(GUNM[3],k,36,2,20)}
 b(LINE,W_*.4,18,48,H_-30);b(GUNM[1],W_*.4+2,20,44,H_-34);b(GUNM[0],W_*.4+2,20,44,3);for(let i=0;i<4;i++)b('#181914',W_*.4+8+i*10,28,6,6);
 for(let k=0;k<H_-6;k++){const x=W_*.68+k*.55;b(LINE,x-4,10+k,9,2);b(GUNM[2],x-2,10+k,5,2)}
 for(let x=0;x<W_;x++){const h=3+2*sin(x*.07)+2*sin(x*.19);for(let j=0;j<h;j++)b(j>h-2?'#e2dfd3':'#cbc8bb',x,H_+7-j)}return dkDeck=c}
// thin when you are behind the part of it that stands above its own ground
const dkBehind=s=>{const p=S.p,t=(s.y+1-s.h)*T;return p.x>s.x*T-8&&p.x<(s.x+s.n)*T+8&&p.y<t+22&&p.y>t-44};
function dkHull(M,s){const{solidAt}=dkRows(s.n,s.h);for(let i=0;i<s.n;i++)for(let r=0;r<s.h;r++)if(solidAt(i,r)){const x=s.x+i,y=s.y-s.h+1+r;M.fill(x,y,1,1,HULL);M.hold(x,y,1,1)}}

// ---- the hull that goes over ----
function dkTipDown(){const D=dkS(),Q=DK_TIP,p=S.p,{solidAt}=dkRows(Q.n,Q.h),[y0,y1]=Q.fall,X0=Q.x*T,X1=(Q.x+Q.n)*T,Y0=y0*T,Y1=y1*T,under=o=>o.x>X0-5&&o.x<X1+5&&o.y>Y0-5&&o.y<Y1+5;
 const set=(x,y,m)=>{const n=y*W+x;S.t[n]=m;S.hp[n]=m?MAT[m].hp:0;if(!m)S.fl[n]=FL.SALT};
 for(let i=0;i<Q.n;i++)for(let r=0;r<Q.h;r++)if(solidAt(i,r))set(Q.x+i,Q.y-Q.h+1+r,0);
 for(let y=y0;y<y1;y++)for(let x=Q.x;x<Q.x+Q.n;x++){S.fl[y*W+x]=FL.DOCK;set(x,y,HULL)}
 if(under(p)){p.y=Y1+8;hurtHero(D.d,p.x,Y0,0,null,1);p.vx=0;p.vy=60}
 for(const e of S.E)if(!e.dead&&under(e)){e.y=Y1+10;hurtFoe(e,e.mx*.5,{env:1,stun:1.2})}
 for(const o of[...S.items,...S.props])if(under(o))o.y=Y1+8;
 for(let x=X0;x<=X1;x+=14){fx.dust(x,Y1,14);fx.dust(x,Y0+8,8)}fx.bits((X0+X1)/2,Y1,['#cbc8bb','#754033'],40);fx.shake(13);fx.stop(.08);snd('boom');snd('slam');allDirty();pathOld=true;mapOld=true}

function dkStep(dt){const D=dkS(),p=S.p;
 for(const e of S.E)if(e.dkB>0&&(e.dkB-=dt)<=0)e.brisk=1;
 // you have seen a ship when you have seen any of it
 if((D.see=(D.see||0)-dt)<0){D.see=.4;for(const s of DK_SHIPS){const{solidAt}=dkRows(s.n,s.h),C=[];let on=0;for(let i=-1;i<=s.n;i++)for(let r=-1;r<=s.h;r++){const x=s.x+i,y=s.y-s.h+1+r,n=y*W+x;if(S.seen[n])on=1;else if(i>=0&&i<s.n&&r>=0&&r<s.h&&solidAt(i,r))C.push(n)}if(on&&C.length){for(const n of C)S.seen[n]=1;fogPaint();mapOld=true}}}
 if(!p.over&&D.lurk.length)for(let i=D.lurk.length;i--;){const[x,y]=D.lurk[i],X=x*T+8,Y=y*T+8;if(hypot(p.x-X,p.y-Y)<72){D.lurk.splice(i,1);if(!solid(x,y))dkDrop(X,Y)}}
 // harpoons
 for(const q of D.sp)if(q.fly){const v=min(q.left,270*dt),x=q.x+cos(q.a)*v,y=q.y+sin(q.a)*v;if(solid(floor((x+cos(q.a)*8)/T),floor((y+sin(q.a)*8)/T)))q.fly=0;else{q.x=x;q.y=y;q.left-=v;if(!q.hit&&!p.over&&!(p.jump>0)&&hypot(p.x-x,p.y-y)<10){q.hit=1;hurtHero(q.d,x-cos(q.a)*12,y-sin(q.a)*12,0);q.left=min(q.left,14)}if(q.left<=0){q.fly=0;fx.dust(q.x,q.y,4);snd('clank')}}}
 D.sp=D.sp.filter(q=>dkFind(q.hid));
 // hooks in the air
 D.hk=D.hk.filter(q=>{const e=dkFind(q.hid);if(!e||e.stun>0||!dkArm(e)||p.over)return false;q.t+=dt;const v=min(q.left,300*dt);q.x+=cos(q.a)*v;q.y+=sin(q.a)*v;q.left-=v;
  const L=hypot(q.x-e.x,q.y-e.y)||1,k=clamp(((p.x-e.x)*(q.x-e.x)+(p.y-e.y)*(q.y-e.y))/(L*L),0,1),near=hypot(p.x-mix(e.x,q.x,k),p.y-mix(e.y,q.y,k));
  if(p.sw>=0&&near<24&&k<.93){fx.sparks(mix(e.x,q.x,k),mix(e.y,q.y,k)-10,p.face,8);snd('clank');return false}
  if(!D.hold&&!(p.dash>0)&&!(p.jump>0)&&hypot(p.x-q.x,p.y-q.y)<10){if(hurtHero(q.d*.35,e.x,e.y,0)!=='p'){D.hold={k:'hook',t:0,hid:q.hid,hp:e.hp,d:q.d};snd('reel')}return false}
  return q.left>0&&!solid(floor(q.x/T),floor(q.y/T))});
 // held: by the cable, or in the chain
 const h=D.hold;if(h){h.t+=dt;const e=dkFind(h.hid),end=()=>{D.hold=null;if(e&&h.k==='hook'){e.st='walk';e.mw=0;e.wait=1.5}};
  if(p.over||!e||p.dash>0)end();
  else if(h.k==='wrap'){if(hypot(p.ux||0,p.uy||0)>15)h.mv+=dt;if(h.mv>=.3||h.t>=DK.hold){end();fx.bits(p.x,p.y-10,[GUNM[0],GUNM[2]],8);snd('chain')}else{move(p,h.x-p.x,h.y-p.y,4.5);p.vx=p.vy=0}}
  else{const d=hypot(e.x-p.x,e.y-p.y),a=atan2(e.y-p.y,e.x-p.x);
   if(e.stun>0||e.hp<h.hp||!dkArm(e)||p.sw>=0&&abs(angDiff(a,p.face))<1.3){end();fx.sparks((p.x+e.x)/2,(p.y+e.y)/2-10,a,8);snd('clank')}
   else if(d<24){p.inv_t=0;hurtHero(h.d,e.x,e.y,0);fx.shake(5);fx.dust(p.x,p.y+4,10);snd('slam');end()}
   else if(h.t>=DK.hold)end();else{move(p,cos(a)*165*dt,sin(a)*165*dt,4.5)}}}
 // the hull going over
 if(D.tip===1){D.t+=dt;const Q=DK_TIP,[y0,y1]=Q.fall,u=D.t/3.2;
  if(random()<dt*(10+40*u))fx.dust(rr(Q.x,Q.x+Q.n)*T,rr(Q.y-1,Q.y+1.6)*T,2);if(random()<dt*(6+30*u))fx.bits(rr(Q.x,Q.x+Q.n)*T,(Q.y+1)*T,['#e2dfd3','#cbc8bb'],2);
  if((D.cr=(D.cr||0)-dt)<0){D.cr=mix(1.1,.35,u);snd('creak');fx.shake(1+2*u)}
  if(D.t>=3.2){D.tip=2;D.t=0;dkTipDown()}}
 else if(D.tip===2)D.t+=dt}

function dkLayer(L,vis){const D=dkS(),p=S.p;
 for(const e of S.E){if(e.k==='master')dkBossDraw(L,e);else if(e.st==='dkdrop'&&!e.dead)L.push([-1e6,()=>{const u=1-clamp(e.tm/DK_DROP,0,1);g.globalAlpha=.25+.35*u;oval(e.x,e.y+4,6+9*u,3+5*u,INK,1);g.globalAlpha=1}])}
 // one of them, folded up against the plates over your head, waiting
 for(const[x,y]of D.lurk)if(vis(x*T,y*T,60))L.push([y*T+4,()=>{const im=mech('scaler',facing(PI/2),STAND,0,1,''),X=round(x*T+8-im.width/2),Y=round(y*T-14-base(im));blit(im,X,Y);dkClear(im,X,Y)}]);
 for(const s of DK_SHIPS)if(vis((s.x+s.n/2)*T,(s.y-s.h/2)*T,s.n*8+40))L.push([(s.y+1)*T,()=>dkShipDraw(s,dkBehind(s)?.4:1)]);
 // the one that leans
 const Q=DK_TIP,[y0,y1]=Q.fall;
 if(vis((Q.x+Q.n/2)*T,y0*T,Q.n*8+60)){
  if(D.tip===1)L.push([-1e6,()=>{const u=D.t/3.2;g.globalAlpha=.1+.34*u;g.fillStyle=INK;g.fillRect(Q.x*T,y0*T,Q.n*T,(y1-y0)*T*min(1,.2+u));g.globalAlpha=.4+.5*u;for(let x=Q.x*T;x<(Q.x+Q.n)*T;x+=10){box('#c2452a',x,y0*T,5,2);box('#c2452a',x,y1*T-2,5,2)}g.globalAlpha=1}]);
  if(D.tip<2){const s={...Q,hole:0};L.push([(Q.y+1)*T,()=>{const u=D.tip?D.t/3.2:0,sh=D.tip&&!still?round(sin(D.t*31)*u*2):0;g.save();g.translate((Q.x+Q.n/2)*T+sh,(Q.y+1)*T);g.transform(1,0,D.tip?-.06*u*u:-.03,1,0,0);g.translate(-(Q.x+Q.n/2)*T,-(Q.y+1)*T);dkShipDraw(s,dkBehind(s)?.4:1);g.restore();for(const k of[1,4,7,10]){const X=(Q.x+k)*T;box(LINE,X,(Q.y+1)*T-20,6,24);box(MUST[2],X+1,(Q.y+1)*T-19,4,22)}}])}
  // over: the picture folds down towards you, and what you are left looking at is her deck
  else L.push([y1*T,()=>{const u=min(1,D.t/.25),X=Q.x*T,W_=Q.n*T;if(u<1){const P=dkShipPic(Q.n,Q.h,0),h=round(mix(Q.h*T+P.head,14,u)),base=mix((Q.y+1)*T,y0*T+14,u);g.drawImage(P.c,X,base-h,W_,h)}else{const P=dkDeckPic(W_,(y1-y0)*T);g.drawImage(P,X,y0*T-8);dkClear(P,X,y0*T-8)}}])}
 // inside the Tern: ribs, plate, and no light but your own
 const R=DK_WRECK,X0=R.a*T,X1=R.b*T,Y0=R.y0*T,Y1=(R.y1+1)*T;
 if(vis((X0+X1)/2,(Y0+Y1)/2,(X1-X0)/2+80)){
  L.push([Y0,()=>{box('#1a1714',X0,Y0-46,X1-X0,46);for(let y=Y0-40;y<Y0;y+=13)box(DK_RED[3],X0,y,X1-X0,2);for(let x=X0+6;x<X1-6;x+=30){box(LINE,x-1,Y0-49,8,51);box(DK_RED[1],x,Y0-48,6,48);box(DK_RED[0],x,Y0-48,2,48);box(DK_RED[2],x+4,Y0-6,8,6)}box(LINE,X0,Y0-51,X1-X0,5);box(GUNM[1],X0,Y0-50,X1-X0,3);box(LINE,X0,Y0,X1-X0,1)}]);
  L.push([Y1+2*T,()=>{box('#2a1d19',X0,Y1,X1-X0,2*T);box(GUNM[2],X0,Y1+9,X1-X0,2*T-9);box(LINE,X0,Y1,X1-X0,2);for(let x=X0+6;x<X1-6;x+=30){box(LINE,x-1,Y1-9,8,30);box(DK_RED[1],x,Y1-8,6,28);box(DK_RED[0],x,Y1-8,2,28)}for(let x=X0;x<X1;x+=44)box(GUNM[3],x,Y1+10,1,2*T-12)}]);
  if(p.x>X0-4&&p.x<X1+4&&p.y>Y0-8&&p.y<Y1+4)L.push([Y1+2*T+1,()=>{const q=g.createRadialGradient(p.x,p.y-10,18,p.x,p.y-10,150);q.addColorStop(0,'rgba(8,7,10,0)');q.addColorStop(.5,'rgba(8,7,10,.55)');q.addColorStop(1,'rgba(8,7,10,.82)');g.fillStyle=q;g.fillRect(X0,Y0-51,X1-X0,Y1-Y0+51+2*T)}])}
 // harpoons, hooks, cable and chain
 for(const q of D.sp)L.push([q.fly?q.y+2:q.y-6,()=>{const C=cos(q.a),s=sin(q.a),z=q.fly?GUNZ:1;if(q.fly){g.globalAlpha=.3;oval(q.x,q.y+2,9,3,INK,1);g.globalAlpha=1}for(const pass of[0,1])for(let k=-16;k<=8;k+=1){const x=q.x+C*k,y=q.y+s*k-z;if(!pass)box(LINE,x-2,y-2,4,4);else box(k>2?RAMP.pearl[0]:RAMP.steel[1],x-1,y-1,2,2)}for(let k=0;k<7;k++)for(let m=-3+(k>>1);m<=3-(k>>1);m++){const x=q.x+C*(8+k)-s*m,y=q.y+s*(8+k)+C*m-z;box(k<6&&abs(m)<3-(k>>1)?RAMP.pearl[0]:LINE,x-1,y-1,2,2)}}]);
 const hookAt=(e,x,y)=>L.push([max(y,e.y)+3,()=>{const m=tipOf.get(e)||[e.x,e.y-12];cable(m[0],m[1],x,y-12,3);box(LINE,x-4,y-16,8,8);box(RAMP.bone[0],x-3,y-15,6,3);box(RAMP.bone[1],x+1,y-13,2,4)}]);
 for(const q of D.hk){const e=dkFind(q.hid);if(e)hookAt(e,q.x,q.y)}
 const h=D.hold,e=h&&dkFind(h.hid);
 if(e&&h.k==='hook')hookAt(e,p.x,p.y);
 if(e&&h.k==='wrap')L.push([p.y+2,()=>{const[hx,hy]=dkHand(e);dkChain(hx,hy,p.x,p.y-14,10);for(const z of[-20,-12,-4])for(let k=0;k<12;k++){const a=k/12*PI*2;if(sin(a)<-.3)continue;const x=p.x+cos(a)*9,y=p.y+z+sin(a)*4;box(LINE,x-2,y-2,5,5);box(k&1?GUNM[0]:GUNM[2],x-1,y-1,3,3)}}])}

// ---- the stage ----
stage('dock',{name:'The Drydock',job:'The sea left first. The ships are still waiting for it.',amb:'#3a4450',dark:.2,floor:['#7f7e74','#8b8a80','#737268'],joint:'#55544c',hi:'#a3a295',ground:['#b9b6a8','#c4c1b3','#aeab9d'],rock:['#6f6f68','#8a897f','#45453f'],panel:['#7b7d76','#94968c','#4b4c47','#62645d'],accent:'#8f5140',
 foes:{diver:4,scaler:3,loader:2,winch:2,buoy:1,hound:1,tick:2},boss:'master',giant:'tern',hard:{ramp:2.5,chief:2.7,bite:1.22},deep:3,song:'three',look:{room:'slab',open:'ash',rock:'brick'},lamp:'240,230,200',
 radio:'That is the Drydock. The tide tables still print every morning, all zeroes. Stay out from under anything with a keel.',
 squads:[['diver','diver','scaler'],['loader','scaler','scaler'],['winch','diver','diver'],['buoy','diver','loader'],['winch','hound','hound'],['buoy','scaler','scaler','tick']],
 minis:{bosun:{k:'diver',n:'The Bosun',line:'It is calling a watch that never came on.',trick:'wave'},tally:{k:'loader',n:'Tally',line:'It has counted the cargo again. One short.',trick:'rush'}},
 keeps:{stub:['Boarding stub','One way. The date is left open.'],trunk:['Trunk label','Passenger to follow luggage. The luggage is still here.'],chit:['Berth chit','Berth 40, lower. Countersigned twice.'],heel:['Child\'s left shoe','Polished for a journey.'],list:['Waiting list','Every name ticked. No name crossed out.'],postcard:['Unsent postcard','We go aboard Friday. Do not wait up.']},
 step:dkStep,layer:dkLayer,
 events:{dkTip(b,dt,pw){const D=dkS();if(!D.tip&&S.p.x>DK_TIP.at*T){D.tip=1;D.t=0;D.d=pw*2+22*HARD.dmg*pow(S.p.lvl);snd('creak');toast('Something above you is leaning','boss')}}},
 lay(M){S.dk=null;const O=FL.SALT,D_=FL.DOCK,put=(k,l)=>{for(const[x,y]of l)M.put(k,x,y)},clear=s=>dkHull(M,s);
  M.shelter(DEP,[[DEP.w-1,3,1,4]]);
  // the first slip: a long bay with the rails it was launched from, and a ship still on the blocks
  M.beat('hall','Slip One',15,24,31,18);M.rough(14,18,32,26,O);M.lane([[14,HALF],[22,HALF]],4,D_);
  M.pave(17,HALF+4,27,2,D_);M.pave(17,HALF-5,27,2,D_);M.add('hall',24,27,20,13,'lane');put('crateL',[[22,28],[34,29],[29,37],[38,38]]);put('crateS',[[20,36],[31,27],[41,31],[26,40]]);put('spool',[[36,40],[18,27]]);M.mast(19,39);M.mast(40,26);M.find('keep',19,41);M.find('chest',43,41);
  // up to the Tern, and through it
  M.lane([[40,30],[40,18],[49,18]],4,O);M.rough(36,15,11,12,O,1.4);M.mast(37,16);
  const R=DK_WRECK;M.fill(R.a,R.y0-2,R.b-R.a,2,HULL);M.fill(R.a,R.y1+1,R.b-R.a,2,HULL);M.pave(R.a-1,R.y0,R.b-R.a+2,R.y1-R.y0+1,D_);M.hold(R.a,R.y0-2,R.b-R.a,R.y1-R.y0+5);
  M.beat('hall','Inside the Tern',R.a,R.y0,R.b-R.a,R.y1-R.y0+1);M.add('side',R.a+8,R.y0,13,5,'cut');M.find('keep',R.a+17,R.y0);
  // out of her stern and down to the leaning hull
  M.rough(70,14,14,16,O,1.4);M.lane([[70,18],[77,18],[77,HALF],[82,HALF]],4,O);M.mast(72,24);M.add('side',72,21,9,8,'field');put('crateS',[[73,27],[82,16]]);
  M.beat('set','Under the Keel',80,27,22,11,{ev:'dkTip'});M.rough(76,27,30,11,O,1);M.pave(80,27,20,11,O);M.pave(DK_TIP.x-1,DK_TIP.fall[0],DK_TIP.n+2,9,O);M.pave(80,HALF+1,24,3,D_);M.hold(80,27,22,11);
  M.fill(80,38,26,2,HULL);dkHull(M,DK_TIP);M.fill(DK_TIP.x+DK_TIP.n,21,104-DK_TIP.x-DK_TIP.n,6,HULL);M.add('hall',97,28,8,9,'lane');M.lane([[100,HALF],[108,HALF]],4,O);
  // the breakers' field: three ships high and dry, and the ways between them
  M.beat('roam','The Breaking Ground',104,6,27,54);M.rough(103,4,29,58,O);
  const den=M.add('den',104,5,15,9,'yard');M.find('cache',109,8);M.find('keep',106,6);M.find('plate',128,6);put('spool',[[117,6],[105,12]]);put('crateL',[[120,10],[124,7]]);
  M.add('room',106,24,22,9,'field');M.add('room',108,45,20,6,'field');M.add('side',121,52,10,8,'ore');M.find('chest',128,57);M.find('keep',104,50);
  put('crateL',[[112,27],[122,30],[116,47],[125,48],[107,35]]);put('crateS',[[118,25],[126,35],[104,44],[122,55]]);put('spool',[[114,31],[127,45]]);for(const[x,y]of[[105,23],[129,23],[105,46],[129,44],[123,60]])M.mast(x,y);
  M.lane([[108,HALF],[129,HALF],[129,50],[136,50]],4,O);
  // the plate between the ground you have crossed and the ground you have not
  M.fill(132,1,2,48,HULL);M.fill(132,54,2,9,HULL);M.fill(47,23,2,40,HULL);M.pave(131,49,4,4,O);
  // the basin: a round dock with its own stone lip
  M.beat('arena','The Basin',134,36,23,24);const cx=145.5,cy=48;M.each(134,35,23,27,(i,j,n)=>{const q=hypot((i+.5-cx)/11.4,(j+.5-cy)/12.4);if(q<1){M.t[n]=0;M.fl[n]=q>.82?D_:O}});M.lane([[132,50],[138,50]],4,O);
  M.add('arena',137,39,17,18,'basin');for(const[x,y]of[[139,42],[150,42],[139,53],[150,53]])M.fill(x,y,2,2,CONC);put('crateL',[[144,44],[146,54]]);M.find('cache',145,48);M.find('plate',145,58);for(const[x,y]of[[137,40],[153,40],[137,56],[153,56]])M.mast(x,y);
  // the last walk, under the Harbormaster's own slip
  M.beat('hall','The Outer Gate',137,27,20,9);M.rough(135,27,22,9,O,1);M.lane([[145,39],[145,HALF],[END.x+2,HALF]],4,D_);M.add('hall',137,28,14,7,'lane');M.find('keep',136,34);M.mast(137,29);M.mast(154,28);
  M.shelter(END,[[0,3,1,4],[END.w-1,3,1,4]]);M.lane([[END.x+END.w-1,HALF],[AR.x-1,HALF]],4,D_);
  M.rough(73,8,20,10,O,1.4);M.rough(136,18,22,9,O,1.4);
  for(const s of DK_SHIPS)clear(s)}});
