// ===== THE LONG GALLERY: the council's courts. Marble, banners, cold light. Whatever is stamped on you stops working =====
const GL_MB=['#b9b7ad','#a09e95','#85837c','#696862'],GL_BK=['#4a4c50','#3a3c40','#2c2e32','#202226'],GL_BN=['#9a4038','#7c302c','#5a2224','#3a181a'];
floorKind('GLMARBLE',(c,n,x,y,X,Y,f,put,q)=>{const k=(x>>1)+(y>>1)&1?GL_MB:GL_BK;for(let j=0;j<16;j++)for(let i=0;i<16;i++){const u=x*16+i,v=y*16+j,m=abs(sin((u+v*.6)*.07+rnd(u>>4,v>>4,3)*2.4));q(m<.06?k[0]:m<.13?k[2]:k[1],i,j,1,1,-.4,0)}if(x&1)q(k[3],15,0,1,16,-.6,0);if(y&1)q(k[3],0,15,16,1,-.6,0)});
floorKind('GLCARPET',(c,n,x,y,X,Y,f,put,q)=>{for(let j=0;j<16;j++)for(let i=0;i<16;i++)q(rnd((x*16+i)>>1,(y*16+j)>>1,4)>.8?GL_BN[0]:GL_BN[1],i,j,1,1,-.2,0)});
Object.assign(FACES,{bailiff:`
...tt.... ...tt.... ....tt...
..1tt22.. ..1tt22.. ..11tt2..
.11tt222. .11tt222. .111tt22.
.1111222. .1111222. .1111222.
.kkkekkk. .4444444. .111kkkek
.111e222. .1111222. .1111ke2.
.111e222. .1111222. .1111ke2.
.1k1e2k2. .1111222. .1111ke2.
.111e223. .1111223. .1111kk3.
..11223.. ..11223.. ..11223..
...444... ...444... ...444...`,page:`
..ttttt.. ..ttttt.. ..ttttt..
.1111122. .1111122. .1111122.
.1111122. .1111122. .1111122.
.1kkkkk2. .1111122. .111kkkk.
.1kEkEk2. .1111122. .111kEkE.
.1111122. .1111122. .1111122.
..11122.. ..11122.. ..11122..`,marks:`
...111... ...111... ...1111..
..11122.. ..11122.. ..111122.
.1111222. .1111222. .1111222.
.144kkk4. .1444444. .1144kkk4
.144kEk4. .1111222. .1144kEkk
.144kkk4. .1111222. .1144kkk4
.1111222. .1111222. .1111222.
..ttttt.. ..ttttt.. ..ttttt..
..12223.. ..12223.. ..12223..`,clerk:`
..ttttttttttt.. ..ttttttttttt.. ..ttttttttttt..
..ttttttttttt.. ..ttttttttttt.. ..tttttttttttt.
..t444444444t.. ..ttttt4ttttt.. ..ttttt4444444.
..t4kkkkkkk4t.. ..ttttt4ttttt.. ..tttt4kkkkkkkk
..tkkkk4kkkkt.. ..ttttt4ttttt.. ..tttt4kkk4kkkk
.ttkEEk4kEEktt. .tttttt4tttttt. .ttttt4kEE4kEEk
.tt4kkk4kkkktt. .tttttt4tttttt. .ttttt4kkk4kkkk
.tt1144kkEEktt. .tttttt4tttttt. .ttttt4114kkEEk
.tt1114kkkkktt. .tttttt4tttttt. .ttttt41114kkk.
ttt1114k4EEkttt ttttttt4ttttttt tttttt41114kEE.
tt411112k4k4ttt ttttttt4ttttttt tttttt411124k4.
tt44111222444tt ttttttt4ttttttt tttttt41112224.
.44.1112224.44. .44tttt4tttt44. .4tttt441112224
.....11224..... ...4ttt4ttt4... ...4tt..411224.
......124...... .....t444t..... .........4124..
.......4....... .......4....... ..........44...`,clerks:`
..ttttt.. ..ttttt.. ..ttttt..
.ttttttt. .ttttttt. .ttttttt.
.t44444t. .ttt4ttt. .tt44444.
.tkk4kkt. .ttt4ttt. .tt4kkkk.
.tEk4kEt. .ttt4ttt. .tt4kE4k.
.tkk4kkt. .ttt4ttt. .tt4kk4k.
.t1kEk1t. .ttt4ttt. .tt41kEk.
.t11k11t. .ttt4ttt. .tt411k4.
..44444.. ..44444.. ..44444..`});

// ---- pictures: drawn pixel by pixel with a dark edge all round ----
function glInk(w,h,fn){const c=mk(w,h),q=c.getContext('2d'),px={};fn((k,x,y,W_=1,H_=1)=>{for(let j=0;j<H_;j++)for(let i=0;i<W_;i++){const X=round(x)+i,Y=round(y)+j;if(X>0&&Y>0&&X<w-1&&Y<h-1)px[Y*w+X]=k}});for(const k in px){q.fillStyle=LINE;q.fillRect(k%w-1,(k/w|0)-1,3,3)}for(const k in px){q.fillStyle=px[k];q.fillRect(k%w,k/w|0,1,1)}return c}
const glMemo={},glPic=(k,f)=>glMemo[k]||(glMemo[k]=f());
// a plinth with its foot at 139, and somebody in marble on it (k 7 = nobody)
function glFigure(b,X,k){const M_=GL_MB;b(M_[0],X-13,112,26,3);b(M_[1],X-11,115,22,20);b(M_[2],X+4,115,7,20);b(M_[0],X-13,135,26,4);b(RAMP.haz[1],X-6,121,12,5);if(k===7){b('#565a5e',X-9,107,18,5);return}
 const w=8+(k*3%4),h=62+(k*7%5)*4,t=112-h;for(let y=0;y<h-14;y++){const r=round(w*(y<5?.75+y*.07:y<22?1.12:.78+(y/(h-14))*.42));for(let i=-r;i<=r;i++)b(i<-r*.35?M_[0]:i<r*.3?M_[1]:i<r*.8?M_[2]:M_[3],X+i,t+14+y);if(y>18&&(y+k)%5===0)b(M_[3],X-r+3,t+14+y,2,3)}
 for(let y=0;y<14;y++){const r=round((k&1?5:4.4)*sin(PI*(.28+y/20)));for(let i=-r;i<=r;i++)b(i<0?M_[0]:i<r*.6?M_[1]:M_[3],X+i,t+y)}b(GL_BK[3],X-3,t+6,7,1);if(k%3===0)b(M_[1],X-1,t-5,3,5);b(M_[0],X-w-2,t+18,4,24);b(M_[2],X+w,t+18,4,24)}
function glCloth(b,X,y0,y1){for(let y=y0;y<y1;y++)for(let i=-9;i<=9;i++){if(y>y1-10&&abs(i)<(y-y1+10)*.9)continue;const s=sin(i*.8+y*.04);b(s>.4?GL_BN[0]:s>-.5?GL_BN[1]:GL_BN[2],X+i,y)}b(RAMP.haz[1],X-11,y0-1,23,2);for(let i=0;i<9;i++)b(RAMP.bone[1],X-5+(i%3)*4,y0+26+(i/3|0)*6,2,4)}
function glWallBack(b,W_){for(let y=1;y<146;y++)for(let x=1;x<W_-1;x++){const v=rnd(x>>5,y>>4,3),p=x%62;b(y>126?(y<130?GL_BN[0]:GL_BK[1]):p<9?(p<2?GL_MB[0]:p<6?GL_MB[1]:GL_MB[3]):y<12?(y<4?GL_MB[0]:GL_MB[2]):v<.2?'#54585c':'#4c5054',x,y)}}
// eight statues along the wall, and a ninth place with nothing on it
const glStatues=()=>glPic('wall',()=>glInk(560,150,b=>{glWallBack(b,560);for(let k=0;k<9;k++)glFigure(b,k*62+35,k);for(const X of[66,190,314,438])glCloth(b,X,8,92)}));
// the court: nine high seats behind one long bench, all of them empty
const glSeats=()=>glPic('seats',()=>glInk(434,104,b=>{for(let y=1;y<100;y++)for(let x=1;x<433;x++){const p=x%48;b(p<2?GL_BK[0]:y<6?GL_MB[2]:rnd(x>>5,y>>4,7)<.2?'#54585c':'#4c5054',x,y)}
 for(let k=0;k<9;k++){const X=25+k*48,t=k===4?8:18;b(RAMP.rust[1],X-11,t,22,72-t);b(RAMP.rust[0],X-11,t,3,72-t);b(RAMP.rust[2],X+6,t,5,72-t);b(RAMP.haz[1],X-12,t,24,3);b(RAMP.haz[1],X-3,t-5,6,5);b(GL_BN[1],X-7,t+10,14,46-t/2);b(GL_BN[0],X-7,t+10,14,3);b(RAMP.haz[1],X-2,t+18,4,4)}
 b(GL_MB[0],1,68,432,5);b(RAMP.rust[2],1,73,432,26);for(let x=8;x<430;x+=24){b(RAMP.rust[1],x,77,18,18);b(RAMP.rust[0],x,77,18,2)}b(GL_MB[2],1,99,432,4)}));
const glStatPic=k=>glPic('stat'+k,()=>glInk(36,142,b=>glFigure(b,18,k)));
const glColPic=()=>glPic('col',()=>glInk(22,92,b=>{b(GL_MB[0],2,2,18,5);b(GL_MB[2],4,7,14,3);for(let x=0;x<12;x++)b(GL_MB[x<2?0:x<7?1:x<10?2:3],5+x,10,1,68);for(const x of[8,12])b(GL_MB[2],x,12,1,64);b(GL_MB[1],3,78,16,4);b(GL_MB[0],2,82,18,3);b(GL_MB[2],2,85,18,5)}));
const glBanPic=()=>glPic('ban',()=>glInk(28,92,b=>glCloth(b,13,5,88)));
const glStampPic=()=>glPic('stamp',()=>glInk(40,96,b=>{const col=(x,y,w,h,r)=>{for(let i=0;i<w;i++)b(r[i<w*.2?0:i<w*.6?1:i<w*.85?2:3],x+i,y,1,h)};col(13,3,14,10,RAMP.rust);col(16,13,8,46,RAMP.rust);b(RAMP.haz[1],14,24,12,3);b(RAMP.haz[1],14,50,12,3);col(9,59,22,10,RAMP.slate);col(3,69,34,16,RAMP.slate);b(RAMP.slate[0],3,69,34,2);col(4,85,32,6,RAMP.red)}));
const glSmallPic=()=>glPic('small',()=>glInk(18,26,b=>{b(RAMP.rust[1],6,2,6,13);b(RAMP.rust[0],6,2,2,13);b(RAMP.slate[1],3,14,12,6);b(RAMP.slate[0],3,14,12,2);b(RAMP.red[1],3,20,12,4)}));
const glRiflePic=()=>glPic('rifle',()=>glInk(16,78,b=>{b(RAMP.slate[1],7,2,2,40);b(RAMP.slate[0],6,2,4,3);b(RAMP.dark[1],10,26,3,11);b(RAMP.bGreen[1],10,25,3,1);b(RAMP.rust[1],6,38,4,22);b(RAMP.rust[0],6,38,1,22);b(RAMP.slate[2],5,46,6,4);b(RAMP.rust[1],4,60,7,13);b(RAMP.rust[0],4,60,1,13);b(RAMP.rust[2],9,60,2,13);b(RAMP.pale[1],4,73,7,2)}));
// a picture turned about its grip. x,y = the grip on the screen
function glTurn(im,x,y,a,gx,gy){g.save();g.translate(round(x),round(y));g.rotate(a);g.drawImage(im,-gx,-gy);g.restore()}

// ---- what the stage keeps. Saved with the game, numbers and ids only ----
const glS=()=>S.gl||(S.gl={st:null,pr:[],pp:[],hall:0,see:0});
const glId=e=>e.hid||(e.hid=1+floor(random()*1e9)),glFind=id=>id?S.E.find(e=>e.hid===id&&!e.dead):null;
const GL={stamp:6,haste:5,read:3,horn:1.4,aim:.9,print:14};
const glCap=()=>D.hp*.35/max(1,D.guard);
const glHurt=(d,x,y,by,blast)=>hurtHero(min(d,glCap()),x,y,0,by||null,blast);
const glReach=(e,r,a)=>{const p=S.p,d=hypot(p.x-e.x,p.y-e.y);return!p.over&&!(p.jump>0)&&d<r&&(d<12||abs(angDiff(atan2(p.y-e.y,p.x-e.x),e.dir))<a)};
const glWalk=(e,v)=>{e.wk+=v*gaitRate(e)};
const glArms=e=>!lost(e,'R')||!lost(e,'L');

// ---- the stamp on you: one thing of yours stops working ----
function glStamp(){const p=S.p,D_=glS(),all=barOf().filter(k=>k&&p.sk[k]&&SKILLS[k]);snd('clank');fx.shake(4);if(!all.length)return false;const free=all.filter(k=>!((p.cd[k]||0)>0)),k=pick(free.length?free:all);
 D_.st={k,t:GL.stamp};p.cd[k]=max(p.cd[k]||0,GL.stamp);toast('Stamped: '+SKILLS[k].name,'boss');return true}
function glUnstamp(){const D_=S.gl;if(D_?.st){if(S.p.cd)S.p.cd[D_.st.k]=0;D_.st=null}}

const glParts=(n,a)=>({arm:{name:n+' Arm',str:a[0],rt:a[1],aff:a[2]},head:{name:n+' Face',aff:a[3]},legs:{name:n+' Legs',aff:a[4]},hull:{name:n+' Coat',aff:a[5]}});
const GL_LOOK={
 bailiff:{sz:1.8,tw:13,th:13,ll:22,lw:5,W:10,sw:7,sh:5,al:22,aw:4,fw:5,main:'slate',jt:'joint',tr:'red',eye:'#e8452e',wp:'spear',hd:'bailiff',ch:'collar',wst:'full',hp:'coat',pd:'mantle',fa:'gauntlet',lg:'greave',pack:'none'},
 page:{sz:-1,tw:8,th:8,ll:16,lw:3,W:6,sw:4,sh:3,al:14,aw:2,fw:3,main:'pearl',jt:'joint',tr:'red',eye:'#e0b04e',wp:'blade',hd:'page',ch:'stole',wst:'one',hp:'skirt',pd:'cap',fa:'sleeve',lg:'lancet',pack:'none'},
 marks:{sz:.6,tw:9,th:12,ll:27,lw:3,W:7,sw:5,sh:4,al:20,aw:3,fw:4,main:'matte',jt:'joint',tr:'red',eye:'#7fd0d6',hd:'marks',ch:'shroud',wst:'one',hp:'tails',pd:'lames',fa:'stick',lg:'stilt',pack:'box'},
 clerk:{sz:4.4,w:124,h:128,tw:17,th:22,ll:38,lw:5,W:14,sw:9,sh:6,al:44,aw:4,fw:6,hw:21,hh:18,hs:'clerks',main:'soot',jt:'flesh',tr:'sea',eye:'#e6dcae',pack:'none',arm:'palm',slit:2,big:1,hd:'clerk',ch:'stole',wst:'cord',hp:'coat',pd:'lames',fa:'cuffs',lg:'long',hr:'slate',cr:'soot'}};

// ---- bailiff: slow, a long thrust and a sweep, and it stands where it was put ----
function glBlow(e,t,to,k){windUp(e,t,to);e.wu={k,m:0,n:e.bn||1,b:1};e.glm=k;warn(e,1);snd('servo')}
machine('bailiff',{foe:{name:'Bailiff',hp:95,dmg:14,spd:25,r:8,mass:5,xp:30,sight:170},look:GL_LOOK.bailiff,blows:['fall','sweep'],heft:2,parts:glParts('Bailiff',[1.2,.85,['guard',6],['hp',11],['guard',6],['hp',14]]),
 step(e,c){const{d,to,dt,s,f}=c;if(e.hx===undefined){e.hx=e.x;e.hy=e.y}
  if(e.glm&&e.st!=='wind')e.glm='';
  if(e.st==='wind'&&e.glm){if(e.tm>.3)e.dir=turn(e,to);if(e.tm<=0){const k=e.glm;letFly(e,0);e.lv=0;snd('swing');
     if(k==='stab'){move(e,cos(e.dir)*9,sin(e.dir)*9,f.r);if(glReach(e,56,.3))glHurt(c.pw*1.15,e.x,e.y,e)}
     else if(glReach(e,44,1.6))glHurt(c.pw,e.x,e.y,e);
     e.st='walk';e.glm='';e.glr=1.1;e.wait=1.5}return true}
  if(e.st!=='walk'||!glArms(e))return false;
  if((e.glr||0)>0){e.glr-=dt;return true}
  if(e.wait<0&&c.los&&d<54){if(d>32)glBlow(e,.8,to,'stab');else glBlow(e,.7,to,(e.gln=(e.gln||0)+1)%2?'sweep':'stab');return true}
  const home=hypot(e.x-e.hx,e.y-e.hy),px=hypot(S.p.x-e.hx,S.p.y-e.hy);
  if(px<120||e.mini){if(d>34)c.chase();else e.dir=turn(e,to)}
  else if(home>10){const a=atan2(e.hy-e.y,e.hx-e.x);move(e,cos(a)*s,sin(a)*s,f.r);e.dir=a;glWalk(e,s)}else e.dir=turn(e,to);
  return true}});

// ---- pages: always two. One strikes while the other guards. One left alone is faster and angrier ----
const glMate=e=>glFind(e.glm2);
const glIsPage=e=>e.k==='page'||e.k==='page2';
function glPair(){for(const e of[...S.E]){if(!glIsPage(e)||e.dead||e.glm2)continue;
  let o=S.E.filter(q=>q!==e&&!q.dead&&glIsPage(q)&&!q.glm2&&hypot(q.x-e.x,q.y-e.y)<220).sort((a,b)=>(a.k===e.k)-(b.k===e.k)||hypot(a.x-e.x,a.y-e.y)-hypot(b.x-e.x,b.y-e.y))[0];
  if(!o){const k=e.k==='page'?'page2':'page';for(const[x,y]of[[22,0],[-22,0],[0,18],[0,-18],[0,0]])if(!blocked(e.x+x,e.y+y,5)){o=foe(k,e.x+x,e.y+y,e.lvl,'');S.E.push(o);break}}
  if(o){e.glm2=glId(o);o.glm2=glId(e);e.gla=1;o.gla=0}}}
function glPage(e,c){const{d,to,dt,chase,s,f}=c,m=glMate(e);if(e.glm2&&!m&&!e.glmad){e.glmad=1;e.brisk=1.35;e.gla=1;fx.num(e.x,e.y-36,'!','#ff8a6a');snd('growl')}
 if(e.st!=='walk'||!glArms(e))return false;
 // guarding: a blow from the front is half turned
 if(e.glhp!==undefined&&e.hp<e.glhp&&m&&!e.gla&&abs(angDiff(atan2(S.p.y-e.y,S.p.x-e.x),e.dir))<1.1){e.hp+=(e.glhp-e.hp)*.5;e.glg=.25;fx.sparks(e.x+cos(e.dir)*9,e.y-14,e.dir,5);snd('clank')}e.glhp=e.hp;
 if(e.glg>0)e.glg-=dt;
 if(m&&!e.gla&&(!m.gla&&e.k==='page'||m.stun>.3))e.gla=1;
 if(e.gla||!m){if(d<29&&e.wait<0){windUp(e,e.glmad?.45:.6,to);if(m){e.gla=0;m.gla=1}e.wait=e.glmad?.7:1.6}else if(d>22)chase();else e.dir=turn(e,to)}
 else{if(d>58)chase();else if(d<40){const x=e.x,y=e.y;move(e,-cos(to)*s*.7,-sin(to)*s*.7,f.r);glWalk(e,hypot(e.x-x,e.y-y)/max(dt,.001)*dt)}else{const a=to+(e.k==='page'?PI/2:-PI/2);move(e,cos(a)*s*.35,sin(a)*s*.35,f.r);glWalk(e,s*.35)}e.dir=turn(e,to)}
 return true}
for(const[k,n]of[['page','Page'],['page2','Second Page']])machine(k,{foe:{name:n,hp:38,dmg:9,spd:46,r:5,mass:1,xp:16,sight:170},look:k==='page'?GL_LOOK.page:{...GL_LOOK.page,main:'soot'},blows:['fall','sweep'],parts:glParts(n,[.9,1.3,['crit',7],['crit',6],['spd',10],['rate',6]]),step:glPage});

// ---- marksman: kneels, raises the rifle, a glint, one round. Runs when you come near ----
machine('marks',{foe:{name:'Marksman',hp:42,dmg:19,spd:40,r:5,mass:1,xp:26,sight:250},look:GL_LOOK.marks,blows:['hay','cross'],heft:1.5,parts:glParts('Marksman',[.95,1,['crit',9],['crit',9],['spd',9],['rate',8]]),
 step(e,c){const{d,to,dt,chase,s,f,los}=c;
  if(e.glm==='aim'&&(e.st!=='crouch'||!glArms(e))){e.glm='';if(e.st==='crouch')e.st='walk'}
  if(e.glm==='aim'){e.glt-=dt;if(e.glt>.25)e.dir=to;if(e.glt<=0){e.glm='';e.st='walk';e.glr=.8;e.wait=2.2;const a=e.dir;shot(e.x+cos(a)*14,e.y+sin(a)*14,a,330,min(c.pw,glCap()),1,{life:1.3,r:3});snd('rivet');snd('lance');fx.kick(a+PI,2)}return true}
  if(e.st!=='walk'||!glArms(e))return false;
  if((e.glr||0)>0){e.glr-=dt;e.dir=turn(e,to);return true}
  if(d<72){const x=e.x,y=e.y;let a=to+PI+(e.glv||0);move(e,cos(a)*s*1.2,sin(a)*s*1.2,f.r);if(hypot(e.x-x,e.y-y)<s*.5){e.glv=(e.glv||0)+1.3}else if(d>60)e.glv=0;e.dir=a;glWalk(e,s*1.2);
    if(d<24&&e.wait<0)windUp(e,.6,to);return true}
  if(los&&d<270&&e.wait<0){e.glm='aim';e.st='crouch';e.cq=1;e.tm=e.tw=9;e.glt=GL.aim;e.dir=to;snd('servo');return true}
  if(!los||d>220)chase();else e.dir=turn(e,to);return true}});

// ---- lectern and herald: bodies of their own. Each has a second state ----
const glBody=(z,L,w,room)=>({z,L,w,lie:6,room,long:20,top:20}),GL_F={turn:3,moves:[{wind:.6,hit:.74,end:1.4,near:0,far:30,hits:[]}]};
const glLectern=up=>function(K){const{b,ph,am,cr,A,J,at,put,bar,hull,face,cast,out}=K,z=b.z*(1-.4*cr),D_=RAMP.dark,W_=RAMP.bone,lo=K.lost||'';
 for(const s of[-1,1])for(const i of[-1,1]){if(lo.includes(s<0?'l':'r')&&i>0)continue;const[f,h]=stepOfF(ph,(i+1)/4+(s>0?.5:0),am,8),Q=[i*10+f*.4,s*10,z*.55],F=[i*11+f,s*9,h];put(at([F[0],F[1],0])[2]*.8,()=>{bar([i*6,s*6,z],Q,4,3,A);bar(Q,F,3,1.8,A);bar(F,[F[0],F[1],0],3,3,RAMP.haz)});cast([i*6,s*6,z],F,3)}
 put(at([0,0,0])[2],()=>{hull([-9,0,z+2],[9,0,z+2],[5,9],[5,9],A);hull([-6,0,z+14],[6,0,z+14],[8,6],[8,6],A);bar([9,0,z+6],[9.4,0,z+15],5,5,D_,{clean:1})});cast([-8,0,z],[8,0,z+16],16);
 put(at([2,0,0])[2]+.3,()=>{hull([-9,0,z+25],[11,0,z+21],[2,12],[2,12],A);for(const s of[-1,1]){bar([-7,s*5.6,z+29],[9,s*5.6,z+25],10,10,W_);for(const x of[-4,0,4])bar([x,s*3,z+29.6-x*.25],[x,s*8,z+29.6-x*.25],1,1,D_,{clean:1})}bar([-8,0,z+29],[10,0,z+25],2,2,RAMP.red);
   if(up){const u=(clock*2.2)%1,a=u*PI;bar([1,0,z+27],[1+cos(a)*1,cos(a)*9,z+27+sin(a)*9],8,7,RAMP.pearl,{clean:1})}});cast([-9,0,z+25],[11,0,z+22],20);
 if(!lo.includes('H'))put(at([12,0,0])[2]+.6,()=>face([12,0,z+17],K.o.hd,0,1));
 if(!lo.includes('L'))put(at([4,-13,0])[2]+.7,()=>{const H=up?[8,-15,z+44]:[14,-14,z+27];bar([-4,-9,z+12],[2,-15,z+20],3,3,J);bar([2,-15,z+20],H,3,2.4,J);bar([H[0],H[1],H[2]+3],[H[0],H[1],H[2]-6],3,3,RAMP.haz);hull([H[0]-3,H[1],H[2]-8],[H[0]+3,H[1],H[2]-8],[2,3.4],[2,3.4],RAMP.red)});
 out.H=at([12,0,z+17])};
const glHerald=up=>function(K){const{b,ph,am,cr,A,J,at,put,bar,hull,face,cast,out}=K,G=gore(K),z=b.z*(1-.4*cr),S_=RAMP.slate,lo=K.lost||'';
 for(const[i,a]of[0.5,2.6,4.7].entries()){if(i===0&&lo.includes('r')||i===2&&lo.includes('l'))continue;const[f,h]=stepOfF(ph,i/3,am,8),c=cos(a),s=sin(a),F=[c*14+f,s*14,h],Q=[c*10+f*.4,s*10,z*.6];put(at([F[0],F[1],0])[2]*.7,()=>{bar([c*3,s*3,z],Q,4,3,S_);bar(Q,F,3,1.6,S_)});cast([0,0,z],F,3)}
 put(at([0,0,0])[2],()=>{hull([-6,0,z+3],[6,0,z+3],[5,6],[5,6],S_);hull([-5,0,z+13],[5,0,z+13],[6,8],[6,8],S_);bar([-6,0,z+6],[-7,0,z+58],2.6,2.2,RAMP.haz)});cast([0,0,z],[-6,0,z+50],8);
 put(at([-7,0,0])[2]-.2,()=>{bar([-7,-11,z+55],[-7,11,z+55],2.4,2.4,RAMP.haz);for(let i=0;i<5;i++)bar([-7,-8+i*4,z+53],[-7+sin(clock*(up?9:2)+i)*(up?2:.8),-8+i*4,z+(i===2?24:i&1?28:26)],4.6,4.6,RAMP.red,{clean:1});for(let i=0;i<3;i++)bar([-6,-4+i*4,z+44],[-6,-4+i*4,z+38],1.6,1.6,RAMP.bone,{clean:1})});
 if(!lo.includes('H'))put(at([5,0,0])[2]+.6,()=>face([5,0,z+22],K.o.hd,0,1));
 if(!lo.includes('R'))put(at([12,6,0])[2]+.8,()=>{const M0=up?[9,4,z+19]:[10,6,z+10],T_=up?[27,2,z+31]:[24,7,z+4];G.cord(G.way([4,7,z+14],[8,9,z+8],M0,7),2,1.8,J);bar(M0,T_,3,3,RAMP.haz);bar(T_,[T_[0]+(T_[0]-M0[0])*.3,T_[1],T_[2]+(T_[2]-M0[2])*.3],4,9,RAMP.haz)});out.H=at([5,0,z+22])};
// the lectern reads for three seconds and then stamps. Hitting it stops the reading
function glReader(e,c){const{d,to,dt,los,chase,back,p}=c;const hit=e.glhp!==undefined&&e.hp<e.glhp-.5;e.glhp=e.hp;e.st='walk';
 if(e.glm==='read'){e.k='lectern2';e.dir=turn(e,to);if(hit){e.glm='';e.k='lectern';e.glr=1.6;e.wait=2;fx.num(e.x,e.y-44,'Interrupted','#e9e6d8');snd('snap');return true}
   if((e.glt-=dt)<=0){e.glm='';e.glr=1.4;e.wait=2.5;if(los&&d<230){mark(p.x,p.y,20,.8,min(c.pw,D.hp*.3),{b:0,gl:1});snd('servo');warn(e,1)}}return true}
 if(e.glm==='jab'){if((e.glt-=dt)<=0){e.glm='';if(glReach(e,30,1.1))glHurt(c.pw*.8,e.x,e.y,e);snd('swing');e.glr=.9;e.wait=1.4}else e.k='lectern2';return true}
 e.k='lectern';if((e.glr||0)>0){e.glr-=dt;return true}
 if(glArms(e)&&d<30&&e.wait<0){e.glm='jab';e.glt=.6;e.dir=to;warn(e,1)}
 else if(glArms(e)&&los&&d<190&&e.wait<0){e.glm='read';e.glt=GL.read;e.glhp=e.hp;snd('servo')}
 else if(!los||d>150)chase();else if(d<70&&d>32)back();else e.dir=turn(e,to);return true}
// the herald's horn: whoever is near runs faster and strikes sooner for five seconds, while it stands
function glCrier(e,c){const{d,to,dt,los,chase,back,p}=c;e.st='walk';
 if(e.glm==='horn'){e.k='herald2';e.dir=turn(e,to);if((e.glt-=dt)<=0){e.glm='';e.glr=1.2;e.glcd=S.time+9;scream(.5,.8,1.6);fx.ring(e.x,e.y-20,150,'#e8b45a');
     for(const o of S.E)if(o!==e&&!o.dead&&!(o.ally>0)&&!FOES[o.k].boss&&hypot(o.x-e.x,o.y-e.y)<190){if(o.st==='idle')wake(o,1);o.brisk=1.4;o.glb=GL.haste;o.glby=glId(e);o.wait=min(o.wait||0,.2);fx.num(o.x,o.y-32,'!','#ffd9a0')}}return true}
 if(e.glm==='jab'){if((e.glt-=dt)<=0){e.glm='';if(glReach(e,32,1))glHurt(c.pw,e.x,e.y,e);snd('swing');e.glr=.9;e.wait=1.4}else e.k='herald2';return true}
 e.k='herald';if((e.glr||0)>0){e.glr-=dt;return true}
 if(glArms(e)&&d<30&&e.wait<0){e.glm='jab';e.glt=.6;e.dir=to;warn(e,1)}
 else if(glArms(e)&&los&&d<220&&!(e.glcd>S.time)&&S.E.some(o=>o!==e&&!o.dead&&!FOES[o.k].boss&&hypot(o.x-e.x,o.y-e.y)<190)){e.glm='horn';e.glt=GL.horn;warn(e,0);snd('servo')}
 else if(!los||d>160)chase();else if(d<90&&d>32)back();else e.dir=turn(e,to);return true}
for(const[k,up]of[['lectern',0],['lectern2',1]])machine(k,{foe:{name:'Lectern',hp:66,dmg:12,spd:26,r:8,mass:3,xp:28,sight:190},look:{sz:1,eye:'#e6dcae',hd:'lens',main:'rust'},body:glBody(17,14,10,[130,120,34]),stride:14,fight:GL_F,draw:glLectern(up),heft:1.5,
 parts:{arm:{name:'Lectern Stamp',str:1.1,rt:.95,aff:['demo',14]},head:{name:'Lectern Lamp',aff:['regen',20]},legs:{name:'Lectern Feet',aff:['guard',5]},hull:{name:'Lectern Boards',aff:['hp',13]}},step:glReader});
for(const[k,up]of[['herald',0],['herald2',1]])machine(k,{foe:{name:'Herald',hp:58,dmg:10,spd:34,r:7,mass:2,xp:28,sight:200},look:{sz:1,eye:'#e8452e',hd:'slit',main:'haz'},body:glBody(18,12,8,[150,150,34]),stride:15,fight:GL_F,draw:glHerald(up),heft:1.5,
 parts:{arm:{name:'Herald Horn',str:1,rt:1.1,aff:['dmg',8]},head:{name:'Herald Slit',aff:['crit',6]},legs:{name:'Herald Stilts',aff:['spd',11]},hull:{name:'Herald Tabard',aff:['hp',11]}},step:glCrier});

// ---- The Clerk ----
function glStart(e,m,c){const{to,d}=c;e.m=m;e.last=m;e.n=0;e.got=0;e.ba=to;e.st='glm';e.tm=e.wt=1;
 if(m==='stamp'){e.tm=1.8;return}
 const W_=m==='sweep'?(e.mad?1:1.15):m==='papers'?(e.mad?.75:.85):1;windUp(e,W_,to,'glm');e.tm=e.wt=W_;e.n=1;warn(e,0);snd('servo');
 if(m==='seal'){const p=S.p;e.sx=p.x+(p.ux||0)*.25;e.sy=p.y+(p.uy||0)*.25;mark(e.sx,e.sy,26,W_,min(c.pw*.45,D.hp*.2),{b:0,gl:1})}}
// bring the stamp down where the player is, as far out as the arm goes
function glAim(e,c,W_){const{to,d,pw}=c,r=clamp(d,30,66);windUp(e,W_,to,'glm','slam');e.tm=e.wt=W_;e.sx=e.x+cos(to)*r;e.sy=e.y+sin(to)*r;e.ba=to;e.dir=to;mark(e.sx,e.sy,26,W_,min(pw*1.3,glCap()),{b:6,p:1,pr:1});snd('servo')}
// every print on the floor is struck again from above
function glAgain(pw){const D_=glS();D_.pr.forEach((q,i)=>mark(q.x,q.y,26,1+i*.18,min(pw,D.hp*.3),{b:3,again:1}));D_.pr=[];snd('creak')}
function glSheets(e,n){const D_=glS();for(let i=0;i<n;i++){const a=e.ba+(i/(n-1)-.5)*1.7;D_.pp.push({x:e.x+cos(a)*20,y:e.y+sin(a)*16,vx:cos(a)*135,vy:sin(a)*135,t:2.1,a:i})}snd('swing');snd('whip')}
function glClerk(e,c){const{dt,d,to,pw,p,sp,mad,go,rest}=c,f=FOES.clerk;
 if(e.st==='rest'){e.dir=to;e.m='';if(d>52)go(to,f.spd*sp);if(e.tm<0){if(d<34&&!(e.cr_>S.time)){e.cr_=S.time+5;glStart(e,'sweep',c);return}
   const L=['stamp','stamp','sweep','papers','seal'];if(d>90)L.push('papers');let m,n=0;do m=pick(L);while((m===e.last||m==='seal'&&S.gl?.st)&&n++<12);glStart(e,m,c)}return}
 if(e.st!=='glm'){rest(.6);return}
 const lock=()=>{if(e.tm>.4){e.ba=to;e.dir=to}else e.dir=e.ba};
 if(e.m==='stamp'){if(!e.n){e.dir=to;if(d>62&&e.tm>0){go(to,f.spd*2.3*sp);return}e.n=1;glAim(e,c,mad?.85:1);return}
  if(e.tm<0){if(e.n===1||e.n===3){hitNow(e);fx.crater(e.sx,e.sy,17);fx.dust(e.sx,e.sy,18);fx.shake(8);snd('slam');snd('clank');circleTiles(e.sx,e.sy,20,9);
      if(mad&&e.n===1){e.n=2;e.tm=.25}else{const two=e.n===3;e.n=4;e.tm=.5;if(mad&&two)glAgain(pw*.9)}}
    else if(e.n===2){e.n=3;glAim(e,c,.75)}else rest(mad?1.7:1.3)}
  else e.dir=e.ba;return}
 if(e.m==='sweep'){if(e.n===1){lock();if(e.tm<0){e.n=2;e.tm=e.wt=.34;hitNow(e);snd('swing');snd('lurch',3)}}
  else{const u=clamp(1-e.tm/e.wt,0,1),a=e.ba-1.7+u*3.4;e.dir=e.ba;if(random()<dt*60)fx.dust(e.x+cos(a)*56,e.y+sin(a)*56,2);circleTiles(e.x+cos(a)*50,e.y+sin(a)*50,10,3);
   const r=hypot(p.x-e.x,p.y-e.y),q=angDiff(atan2(p.y-e.y,p.x-e.x),e.ba);if(!e.got&&r<74&&abs(q)<1.8&&q<=-1.7+u*3.4+.15){e.got=1;if(!(p.jump>0))glHurt(pw*1.05,e.x,e.y,null,1)}
   if(e.tm<0)rest(1.5)}return}
 if(e.m==='papers'){if(e.n===1){lock();if(e.tm<0){hitNow(e);glSheets(e,mad?9:7);if(mad){e.n=2;e.tm=.65;e.ba=to+.12}else{e.n=3;e.tm=.3}}}
  else if(e.n===2){e.dir=e.ba;if(e.tm<0){glSheets(e,8);e.n=3;e.tm=.3}}
  else if(e.tm<0)rest(1.3);return}
 if(e.m==='seal'){e.dir=to;if(e.tm<0){if(e.n===1){hitNow(e);fx.dust(e.sx,e.sy,10);snd('slam');e.n=2;e.tm=.3}else rest(1.2)}return}
 rest(.6)}
machine('clerk',{foe:{name:'The Clerk',hp:930,dmg:12,spd:33,r:13,mass:40,xp:520,boss:1,line:'Your file is open. Stand still.'},look:GL_LOOK.clerk,blows:['slam'],step:glClerk,
 parts:{arm:{name:'Clerk Arm',str:1.3,rt:.95,aff:['demo',18]},head:{name:'Clerk Cowl',aff:['crit',12]},legs:{name:'Clerk Shanks',aff:['spd',10]},hull:{name:'Clerk Robe',aff:['hp',16]}},
 drop:{slot:'module',name:'Countersign',uniq:'names',text:'Marked machines take 30% more from you.'}});

// ---- every tick ----
function glStep(dt){const D_=glS(),p=S.p;
 if(p.over){glUnstamp();D_.pp=[];D_.pr=[];return}
 if(D_.st){D_.st.t-=dt;if(D_.st.t<=0)glUnstamp();else p.cd[D_.st.k]=max(p.cd[D_.st.k]||0,D_.st.t)}
 for(const e of S.E){if(e.dead)continue;if(e.stun>0){if(e.glm&&e.glm!=='aim'){e.glm='';if(e.k==='lectern2')e.k='lectern';if(e.k==='herald2')e.k='herald'}}
  if(e.glb>0){e.glb-=dt;if(e.glb<=0||!glFind(e.glby)){e.glb=0;e.brisk=e.glmad?1.35:1}else if(e.st==='wind')e.tm-=dt*.3}}
 // what is about to come down, and what it leaves
 for(const m of S.marks){if(!(m.gl||m.pr)||m.t-dt>0)continue;const on=hypot(p.x-m.x,p.y-m.y)<m.r+2&&!(p.inv_t>0)&&!(p.dash>0)&&!(p.jump>0)&&!(m.p&&parryOpen());
  if(m.gl){if(on)glStamp()}else D_.pr.push({x:m.x,y:m.y,t:GL.print})}
 for(const q of D_.pr)q.t-=dt;D_.pr=D_.pr.filter(q=>q.t>0).slice(-5);
 const boss=S.E.find(e=>e.k==='clerk'&&!e.dead);if(!boss){D_.pr=[];D_.pp=[]}
 D_.pp=D_.pp.filter(q=>{q.t-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.a+=dt*9;if(solid(floor(q.x/T),floor(q.y/T))){hurtTile(floor(q.x/T),floor(q.y/T),.6);fx.sparks(q.x,q.y-14,atan2(-q.vy,-q.vx),4);return false}
  if(!(p.jump>0)&&!(p.dash>0)&&hypot(p.x-q.x,p.y-q.y)<9){glHurt(boss?FOES.clerk.dmg*sting(boss)*.55:8,q.x-q.vx*.1,q.y-q.vy*.1);return false}return q.t>0});
 // the pictured walls stand over floor you can see, so seeing the floor is seeing them
 if((D_.see-=dt)<0){D_.see=.4;let n=0;for(const[a,b,top,fl]of[[38,73,18,28],[115,143,15,22]])for(let x=a;x<b;x++)if(S.seen[fl*W+x])for(let y=top;y<fl;y++)if(!S.seen[y*W+x]){S.seen[y*W+x]=1;n++}if(n){fogPaint();mapOld=true}}}

// ---- drawing ----
const glDots=(x,y,a,r0,r1,step=7)=>{for(let r=r0;r<r1;r+=step)box('#c2452a',x+cos(a)*r-1,y+sin(a)*r-1,3,3)};
const glArc=(x,y,a,w,r,u)=>{for(let k=-w;k<=w;k+=.14)box('#c2452a',x+cos(a+k)*r-1,y+sin(a+k)*r-1,3,3);for(let k=-w;k<-w+2*w*u;k+=.1)box('#e8b45a',x+cos(a+k)*(r-6)-1,y+sin(a+k)*(r-6)-1,2,2)};
function glBossDraw(L,e){const m=e.st==='glm'?e.m:'',u=clamp(1-e.tm/(e.wt||1),0,1),side=cos(e.dir)<0?-1:1,im=glStampPic();
 const under=f=>L.push([-1e6,()=>{g.globalAlpha=.8;f();g.globalAlpha=1}]);
 if(m==='sweep'&&e.n===1)under(()=>{glArc(e.x,e.y,e.ba,1.75,74,u);for(const k of[-1.75,1.75])glDots(e.x,e.y,e.ba+k,18,74)});
 if(m==='papers'&&e.n===1)under(()=>{for(let i=0;i<(e.mad?9:7);i++)glDots(e.x,e.y,e.ba+(i/((e.mad?9:7)-1)-.5)*1.7,28,28+70*u,11)});
 let x=e.x+side*(facing(e.dir)===2?34:40),y=e.y+10-63,a=0,z=e.y+9;
 const lie=(th,r,h)=>{const X=cos(th),Y=sin(th)*.7;x=e.x+X*r;y=e.y+Y*r-h;a=atan2(Y,X)-PI/2;z=e.y+Y*(r+40)+4};
 if(m==='sweep'){if(e.n===1)lie(e.ba-1.7,18,34+10*u);else{lie(e.ba-1.7+u*3.4,22,28);L.push([-1e6,()=>{g.globalAlpha=.35;for(let k=0;k<u*3.4;k+=.07)box('#f1ead0',e.x+cos(e.ba-1.7+k)*62,e.y+sin(e.ba-1.7+k)*48-12,3,2);g.globalAlpha=1}])}}
 else if((m==='stamp'&&(e.n===1||e.n===3))||(m==='seal'&&e.n===1)){const s=cos(e.ba)<0?-1:1,hx=e.x+s*24,hy=e.y-84,sw=.14;
  if(e.tm>sw){const k=ease(e.wt-e.tm,0,e.wt*.5);x=mix(x,hx,k);y=mix(y,hy,k);a=s*PI*.92*k;z=e.y-1}
  else{const k=clamp(1-e.tm/sw,0,1),tx=m==='seal'?e.x+s*46:e.sx,ty=(m==='seal'?e.y+8:e.sy)-60;x=mix(hx,tx,k);y=mix(hy,ty,k);a=s*PI*mix(.92,2,k);z=(m==='seal'?e.y:e.sy)+8}}
 else if((m==='stamp'&&(e.n===2||e.n===4))){x=e.sx;y=e.sy-60;z=e.sy+4}
 if(m==='papers'&&e.n===1)L.push([e.y+12,()=>{for(let i=0;i<7;i++)glSheet(e.x+(i-3)*9*u,e.y-92-(3-abs(i-3))*3*u,(i-3)*.28*u)}]);
 if(armless(e)){if(!e.drop)e.drop=[e.x+28,e.y+12];L.push([e.drop[1],()=>glTurn(im,e.drop[0],e.drop[1]-8,PI/2+.08,20,48)])}else{const C_=carry(e,m?[[x,y],[x-sin(a)*17,y+cos(a)*17]]:[[x,y]],m?1.4:1.12);x+=C_.off[0];y+=C_.off[1];L.push([z,()=>{glTurn(im,x,y,a,20,28);if(facing(e.dir)!==1||z>e.y)for(const q of C_.at)gripHand(e,...q)}])}}
function glSheet(x,y,a){g.save();g.translate(round(x),round(y));g.rotate(a);box(LINE,-5,-7,10,14);box('#8d918c',-4,-6,8,12);box('#b9bcb4',-4,-6,8,2);box('#61655f',-4,3,8,3);box('#4a4d48',-2,-2,4,1);box('#4a4d48',-2,0,4,1);g.restore()}
function glPrint(x,y,al){g.globalAlpha=al;const R=['#9a4038','#7c302c'];for(let k=0;k<6.29;k+=.09)box(R[0],x+cos(k)*24-2,y+sin(k)*22-1,4,3);for(let k=0;k<6.29;k+=.14)box(R[1],x+cos(k)*17-1,y+sin(k)*15-1,3,2);box(R[0],x-13,y-5,26,3);box(R[0],x-13,y+2,26,3);box(R[1],x-8,y-11,16,3);box(R[1],x-8,y+9,16,3);g.globalAlpha=1}

// a wall stands clear of the dark and takes the light of whatever lamp is in front of it, as tall things do
function glWall(im,X,Y){X=round(X);g.drawImage(im,X,Y-im.height);const p=S.p;if(abs(Y-p.y)>110)return;for(let j=0;j<im.width;j+=32){const w=min(32,im.width-j),x=X+j;if(abs(x-p.x)<230)standPut(im,j,0,w,im.height,x,Y-im.height,x+w/2,Y+6,1)}}
function glLayer(L,vis){const D_=glS(),p=S.p;
 // statues and columns: the foot is the block you see on the floor, the rest stands over it
 for(const s of S.st||[]){if(s.k!=='glplinth'&&s.k!=='glcol')continue;const wide=s.k==='glplinth'?2:1,x=(s.x+wide/2)*T,y=(s.y+1)*T;if(!vis(x,y-60,90)||!solid(s.x,s.y)||wide>1&&!solid(s.x+1,s.y))continue;
  const im=wide>1?glStatPic(s.v%7):glColPic(),oy=wide>1?139:90;L.push([y-1,()=>{const hid=o=>abs(o.x-x)<im.width/2+6&&o.y<y-4&&o.y>y-oy,behind=hid(p)||S.E.some(o=>!o.dead&&hid(o));g.globalAlpha=behind?.45:1;g.drawImage(im,round(x-im.width/2),y-oy);g.globalAlpha=1}])}
 // the two walls, only on the stage's own map: the first part is laid out fresh and has no hall of statues and no court for them to stand in
 const own=typeof spLast!=='function'||spLast();
 if(own&&vis(55.5*T,23*T,400))L.push([28*T-24,()=>glWall(glStatues(),38*T,28*T)]);
 if(own&&vis(129*T,19*T,300))L.push([22*T-24,()=>glWall(glSeats(),129*T-217,22*T)]);
 // banners in the Clerk's hall
 if(vis((AR.x+AR.w/2)*T,(AR.y+3)*T,260))L.push([(AR.y+2)*T-2,()=>{for(const k of[4,8,15,19])g.drawImage(glBanPic(),(AR.x+k)*T-14,(AR.y+2)*T-60)}]);
 for(const s of S.st||[])if(s.k==='glban'&&vis(s.x*T,s.y*T,100))L.push([s.y*T,()=>g.drawImage(glBanPic(),s.x*T-6,s.y*T-90)]);
 for(const q of D_.pr)if(vis(q.x,q.y,40))L.push([-9e5,()=>glPrint(q.x,q.y,clamp(q.t/3,0,1)*.85)]);
 for(const q of D_.pp)L.push([q.y+2,()=>{g.globalAlpha=.3;oval(q.x,q.y+2,6,3,INK,1);g.globalAlpha=1;glSheet(q.x,q.y-14,q.a)}]);
 // stamps on their way down
 for(const m of S.marks){if(!(m.gl||m.again)||!vis(m.x,m.y,120))continue;const h=m.t/m.t0*m.t/m.t0*90;
  if(m.again){L.push([-8e5,()=>glPrint(m.x,m.y,.9)]);L.push([m.y+14,()=>g.drawImage(glStampPic(),round(m.x-20),round(m.y-90-h*1.4))])}
  else L.push([m.y+14,()=>g.drawImage(glSmallPic(),round(m.x-9),round(m.y-24-h))])}
 for(const e of S.E){if(e.dead||!vis(e.x,e.y,120))continue;
  if(e.k==='clerk')glBossDraw(L,e);
  else if(e.k==='marks'&&!lost(e,'R')){const aim=e.glm==='aim',sd=facing(e.dir)===2?(cos(e.dir)<0?-1:1):1;
   if(aim){const k=clamp((GL.aim-e.glt)/.3,0,1),c=cos(e.dir),s=sin(e.dir),a=mix(0,e.dir+PI/2,k),X=e.x+c*6,Y=e.y-GUNZ-2+s*4;L.push([e.y+(s<-.3?-4:6),()=>{glTurn(glRiflePic(),X,Y,a,7,52);
       if(e.glt<.45){const mx=X+sin(a)*50,my=Y-cos(a)*50,r=e.glt<.25?5:3;box('#fff6d8',mx-r,my,2*r+1,1);box('#fff6d8',mx,my-r,1,2*r+1);box('#ffffff',mx-1,my-1,3,3)}}])}
   else L.push([e.y+6,()=>g.drawImage(glRiflePic(),round(e.x+sd*14-8),round(e.y+5-74))])}
  else if(e.k==='bailiff'&&e.st==='wind'&&e.glm)L.push([-1e6,()=>{g.globalAlpha=.75;const u=clamp(1-e.tm/(e.tw||1),0,1);if(e.glm==='stab'){for(const k of[-8,8])for(let r=14;r<60;r+=7)box('#c2452a',e.x+cos(e.dir)*r-sin(e.dir)*k-1,e.y+sin(e.dir)*r+cos(e.dir)*k-1,3,3);glDots(e.x,e.y,e.dir,14,14+46*u,9)}else glArc(e.x,e.y,e.dir,1.6,44,u);g.globalAlpha=1}]);
  else if(glIsPage(e)&&e.glg>0)L.push([e.y+8,()=>{for(let k=-.8;k<=.8;k+=.16)box('#f1ead0',e.x+cos(e.dir+k)*13-1,e.y-14+sin(e.dir+k)*9-1,3,3)}]);
  if(e.glm==='jab')L.push([-1e6,()=>glArc(e.x,e.y,e.dir,1,30,clamp(1-e.glt/.6,0,1))]);
  if(e.glm==='read')L.push([e.y+20,()=>{const u=1-e.glt/GL.read,y=e.y-66;box(LINE,e.x-15,y-1,30,6);box('#4a4c50',e.x-14,y,28,4);box('#e6dcae',e.x-14,y,28*u,4);for(let i=0;i<3;i++){const t=(clock*1.4+i/3)%1;g.globalAlpha=1-t;box('#e9e6d8',e.x-6+sin(i*2)*5,y-4-t*14,9,2);g.globalAlpha=1}}]);
  if(e.glm==='horn')L.push([e.y+20,()=>{const s=cos(e.dir)<0?-1:1;for(let i=0;i<3;i++){const t=(clock*1.6+i/3)%1,r=10+t*26;g.globalAlpha=1-t;for(let k=-.7;k<=.7;k+=.2)box('#e8b45a',e.x+cos(e.dir+k)*r+s*14,e.y-44+sin(e.dir+k)*r*.7,2,2);g.globalAlpha=1}}]);
  if(e.glb>0||e.glmad)L.push([e.y+22,()=>{const y=e.y-52+(floor(clock*6)&1);for(const dx of[-4,3]){box(LINE,e.x+dx-1,y-1,4,8);box(e.glmad?'#e8452e':'#e8b45a',e.x+dx,y,2,4);box(e.glmad?'#e8452e':'#e8b45a',e.x+dx,y+5,2,1)}}])}
 // the stamp on you
 if(D_.st&&!p.over)L.push([1e6,()=>{const x=round(p.x),y=round(p.y)-62;box(LINE,x-10,y-9,21,19);box('#9a4038',x-9,y-8,19,17);box('#2a2b27',x-6,y-5,13,11);box('#9a4038',x-6,y-2,13,2);box('#9a4038',x-6,y+2,13,2);box(LINE,x-10,y+11,21,4);box('#e8b45a',x-9,y+12,19*D_.st.t/GL.stamp,2)}])}

// ---- the arena made to fit: marble, a carpet up to it, columns, nothing that goes up ----
function glHall(){const D_=glS();if(D_.hall||!S.arena)return;D_.hall=1;
 for(let j=0;j<AR.h;j++)for(let i=0;i<AR.w;i++){const x=AR.x+i,y=AR.y+j,n=y*W+x;if(S.t[n]===TANK){S.t[n]=0;S.hp[n]=0;S.arena[j*AR.w+i]=0}if(S.fl[n]===FL.ARENA||y>=HALF-1&&y<=HALF&&x<AR.x+2)S.fl[n]=y>=HALF-1&&y<=HALF&&i<6?FL.GLCARPET:FL.GLMARBLE}
 for(const x of[AR.x+6,AR.x+AR.w-8])for(const y of[AR.y+5,AR.y+AR.h-7])for(const[a,b]of[[0,1],[1,1]])S.st.push({k:'glcol',x:x+a,y:y+b,v:0});
 mapBuilt();allDirty();mapOld=true}

Object.assign(BUILT,{
 glplinth:{w:2,h:1,m:STEEL,d(P,v){P.q(LINE,1,0,30,16);P.q(GL_MB[1],2,1,28,14,0,-.3);P.q(GL_MB[0],2,1,28,3,0,-.6);P.q(GL_MB[3],2,12,28,3,0,.7)}},
 glcol:{w:1,h:1,m:CONC,d(P,v){P.q(LINE,1,1,14,15);P.q(GL_MB[1],2,2,12,13,0,-.3);P.q(GL_MB[0],2,2,12,3,0,-.6);P.q(GL_MB[3],2,12,12,3,0,.7)}},
 glbench:{w:3,h:1,m:STUFF,d(P,v){P.q(LINE,0,3,48,12);P.q(RAMP.rust[1],1,4,46,4,0,-.6);P.q(RAMP.rust[2],1,8,46,3);P.q(RAMP.rust[0],1,4,46,1);for(const x of[3,23,43])P.q(RAMP.rust[3]||LINE,x,11,3,5)}},
 glfiles:{w:2,h:2,m:STEEL,d(P,v){P.q(LINE,0,0,32,31);P.q(RAMP.slate[0],1,1,30,7,0,-.6);P.q(RAMP.slate[2],1,9,30,21);for(const y of[10,17,24])for(const x of[2,17]){P.q(RAMP.slate[1],x,y,13,6);P.q(LINE,x+4,y+2,5,1);P.q((v+x+y)%4?RAMP.bone[1]:GL_BN[1],x+1,y+1,3,2)}}},
 gldesk:{w:4,h:2,m:STEEL,d(P,v){P.q(LINE,0,2,64,29);P.q(RAMP.rust[0],1,3,62,11,0,-.6);P.q(RAMP.rust[2],1,14,62,16);P.q(GL_BN[1],24,3,16,11);P.q('#e6e2d0',6,5,9,6);P.q('#e6e2d0',46,6,10,5);P.q(RAMP.red[1],50,3,4,4);for(let x=6;x<60;x+=14)P.q(RAMP.rust[1],x,18,10,9)}},
 glban:{w:1,h:1,m:0,d(){}}});

// ---- the stage ----
stage('gallery',{name:'The Long Gallery',job:'Every case was heard. Every paper was stamped.',amb:'#3c4452',dark:.18,floor:['#b3b0a5','#c9c6ba','#96948c'],joint:'#5c5b56',hi:'#dedbd0',ground:['#54585c','#4c5054','#44484c','#3a3e42'],rock:['#77766f','#96948c','#4c4b46'],panel:['#96948c','#c9c6ba','#5c5b56','#77766f'],accent:'#7c302c',
 foes:{bailiff:3,marks:3,lectern:3,herald:2},boss:'clerk',giant:'twins',hard:{ramp:3.6,chief:3.7,bite:1.44},deep:7,song:'gallery',look:{room:'tiles',open:'tiles',rock:'brick'},lamp:'210,225,255',
 radio:'The courts. What it stamps on you stops working. I have seen what you turn into. I showed you the way and that was my part. Do not call.',
 squads:[['page','page2'],['page','page2'],['page','page2','herald'],['bailiff','marks'],['lectern','bailiff'],['page','page2','marks'],['herald','bailiff'],['marks','lectern']],
 minis:{glusher:{k:'bailiff',n:'The Usher',line:'All rise.',trick:'wave'},glcrier:{k:'herald',n:'The Crier',line:'It has your name. It will say it now.',trick:'brood'}},
 keeps:{glsummons:['Summons','The date is filled in. The name has been cut out.'],glticket:['Queue ticket','Number nine hundred and something. Never called.'],glreserved:['Brass plate','Reserved.'],glribbon:['Seal ribbon','Red, still knotted. Nothing left on the end of it.'],glglasses:['Reading glasses','Folded on top of a list. The list is very long.'],glgavel:['Small mallet','The head is worn flat on one side only.']},
 step:glStep,layer:glLayer,enter(){glUnstamp();const D_=glS();D_.pp=[];D_.pr=[];glPair();glHall()},
 lay(M){S.gl=null;const F=FL.GLMARBLE,R=FL.GLCARPET,put=(k,l)=>{for(const[x,y]of l)M.put(k,x,y)},lamps=l=>{for(const[x,y]of l)M.lm.push({k:'wall',x,y})},masts=l=>{for(const[x,y]of l)M.mast(x,y)},ban=l=>{for(const[x,y]of l)M.st.push({k:'glban',x,y,v:0})};
  M.shelter(DEP,[[DEP.w-1,3,1,4]]);
  // the portico: two rows of columns
  M.beat('hall','The Portico',15,23,22,19);M.pave(15,23,22,19,F);M.lane([[14,HALF],[37,HALF]],4,R);put('glcol',[[19,27],[24,27],[29,27],[34,27],[19,37],[24,37],[29,37],[34,37]]);M.add('hall',20,23,15,7,'lane');M.add('hall',20,35,15,7,'lane');
  put('glbench',[[17,24],[31,40]]);ban([[22,23],[32,23]]);masts([[16,24],[35,24],[16,40],[35,40]]);lamps([[27,23]]);M.find('keep',26,40);M.find('chest',33,24);
  // eight statues and a ninth place
  M.beat('set','The Hall of Statues',38,28,35,13);M.fill(38,27,35,1,HULL);M.pave(37,30,1,4,F);M.pave(38,28,35,13,F);M.lane([[37,HALF],[76,HALF]],4,R);
  put('glplinth',[[43,35],[49,35],[55,35],[61,35],[67,35]]);put('glcol',[[46,39],[58,39],[70,39]]);M.add('hall',44,28,11,4,'lane');M.add('hall',56,34,15,7,'lane');
  lamps([[40,27],[48,27],[56,27],[64,27],[71,27]]);masts([[39,40],[52,40],[64,40],[72,40]]);M.find('keep',68,29);
  // the registry: stacks to roam, a den under them
  M.fill(73,4,2,26,HULL);M.fill(73,34,2,24,HULL);M.pave(73,30,2,4,F);M.beat('roam','The Registry',75,6,28,50);M.pave(75,8,28,35,F);
  const den=M.box('den',84,43,14,12,'house');M.pave(89,43,4,1,FL.ROOM);M.wallLamps(den,3);M.shut(den);put('glfiles',[[85,52],[95,52]]);put('gldesk',[[89,50]]);M.find('cache',91,53);M.find('keep',86,45);M.find('plate',95,45);
  M.lane([[75,HALF],[88,HALF],[88,10],[103,10]],4,F);M.lane([[88,HALF],[91,HALF],[91,44]],3,F);
  M.add('room',76,13,11,9,'field');M.add('room',91,13,11,10,'field');M.add('room',76,35,11,8,'field');M.add('room',92,28,10,12,'field');M.add('side',76,23,10,7,'field');
  for(const y of[14,19,24,37])for(const x of[77,81,93,97])M.put('glfiles',x,y);for(const y of[27,32])put('glfiles',[[95,y],[99,y]]);put('gldesk',[[79,27],[93,9]]);put('crateS',[[75,42],[101,42],[76,9]]);
  masts([[76,8],[100,8],[86,24],[101,26],[76,41],[101,40],[86,37]]);M.find('chest',101,15);M.find('chest',76,38);
  // the long gallery: one straight sight line
  M.beat('hall','The Long Gallery',103,8,44,7);M.pave(103,8,44,6,F);M.lane([[101,10],[145,10]],3,R);for(let x=108;x<143;x+=7){M.put('glcol',x,8);M.put('glplinth',x+3,13)}
  M.add('hall',116,8,18,6,'lane');M.add('hall',132,8,12,6,'lane');ban([[111,8],[125,8],[139,8]]);lamps([[105,7],[115,7],[129,7],[143,7]]);masts([[110,13],[124,13],[138,13]]);M.find('keep',146,8);
  // the court: nine high seats, empty
  M.fill(103,16,39,2,HULL);M.pave(143,14,4,9,F);M.lane([[144,11],[144,24]],3,R);M.beat('set','The Court',114,22,34,15);M.fill(115,21,28,1,HULL);M.pave(114,22,34,15,F);M.fill(148,15,2,31,HULL);
  M.lane([[145,23],[145,28],[118,28],[118,42]],3,R);for(const y of[31,34])for(const x of[123,128,135,140])M.put('glbench',x,y);put('gldesk',[[127,24]]);put('glcol',[[121,25],[139,25]]);
  M.add('hall',122,29,22,8,'lane');M.add('side',121,23,18,5,'lane');lamps([[117,21],[123,21],[129,21],[135,21],[141,21]]);masts([[115,35],[146,35],[132,36]]);M.find('keep',130,24);M.find('chest',115,24);
  // the waiting benches
  M.fill(121,38,27,2,HULL);M.pave(116,37,4,4,F);M.beat('arena','The Waiting Room',112,41,34,16);M.pave(112,41,34,16,F);M.lane([[118,41],[118,48],[146,48]],3,R);M.add('arena',122,42,23,14,'yard');
  for(const y of[44,52])for(const x of[124,129,135,140])M.put('glbench',x,y);put('glcol',[[121,43],[121,54],[143,43],[143,54]]);ban([[126,41],[138,41]]);masts([[113,42],[113,55],[145,42],[145,55],[132,55]]);M.find('cache',133,54);M.find('plate',114,54);
  // the last stretch
  M.beat('hall','The Back Stairs',150,30,7,23);M.pave(150,30,7,23,F);M.pave(146,47,4,3,F);M.lane([[146,48],[153,48],[153,HALF],[END.x+2,HALF]],3,R);M.add('hall',150,35,7,10,'lane');put('glcol',[[150,38],[156,42]]);masts([[150,31],[156,51]]);M.find('keep',156,31);
  M.shelter(END,[[0,3,1,4],[END.w-1,3,1,4]]);M.lane([[END.x+END.w-1,HALF],[AR.x-1,HALF]],4,R)}});
