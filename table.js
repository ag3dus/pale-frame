// ===== THE TABLE: the last stage. Black marble, gold trim, nine doors and nobody waiting =====
const TB_MB=['#565961','#30323a','#212329','#131418'],TB_AU=['#c2a159','#8f7238','#5a4722','#33280f'],TB_VN=['#8b8880','#5d5c5a'];
Object.assign(RAMP,{onyx:['#5d616b','#363942','#24262c','#15161a'],gilt:TB_AU});
// one vein to a slab, thin, always the same way down. seams every two tiles, a gold line every eight
const tbVein=(u,v)=>{const s=(u>>5)*7+(v>>5)*13,a=(u&31)+(v&31)*(.45+rnd(s,3,1)*.6)+sin(v*.21+s)*2.4,b=16+rnd(s,5,2)*26;return rnd(s,1,4)<.55&&abs(a-b)<.75?1:rnd(s,2,4)<.3&&abs(a-b*.6-3)<.6?2:0};
floorKind('TBLACK',(c,n,x,y,X,Y,f,put,q)=>{for(let j=0;j<16;j++)for(let i=0;i<16;i++){const u=x*16+i,v=y*16+j,k=tbVein(u,v),sx=x%2===0&&i===0,sy=y%2===0&&j===0,gx=x%8===0&&i<2,gy=y%8===0&&j<2;
 q(gx||gy?TB_AU[(gx&&i)||(gy&&j)?2:1]:sx||sy?TB_MB[3]:k?TB_VN[1]:rnd(u>>3,v>>3,6)<.16?'#2a2c33':TB_MB[2],i,j,1,1,sx?.4:0,sy?.4:-.05)}});
floorKind('TBRUN',(c,n,x,y,X,Y,f,put,q)=>{for(let j=0;j<16;j++)for(let i=0;i<16;i++){const u=(x*16+i)%32-15.5,v=(y*16+j)%32-15.5,d=abs(u)+abs(v),k=d>12.4&&d<14.6?1:d<4.6?2:0;q(k?TB_AU[k===2&&u+v>0||k===1&&v>0?2:1]:d<12.4?'#191a1f':TB_MB[2],i,j,1,1,0,-.05)}});
const tbSlab=(P,x,y,w,lid,face,trim=1)=>{P.slab(x,y,w,lid,face,TB_MB);for(let i=0;i<w*.3;i++){const a=x+3+i*3;if(a<x+w-3&&rnd(a,w,3)<.5)P.q(TB_VN[1],a,y+2+floor(rnd(a,lid,5)*(lid-4)),2,1)}if(trim){P.q(TB_AU[1],x+1,y+lid-1,w-2,1,0,.3);P.q(TB_AU[0],x+2,y+lid-1,floor(w*.3),1,0,.3);if(face>5)P.q(TB_AU[2],x+1,y+lid+face-3,w-2,1,0,.8)}};
const TB_BUILT={
 tbcol:{w:2,h:2,m:CONC,d(P,v){tbSlab(P,1,10,30,16,6);P.q(LINE,5,1,22,18);P.q(TB_MB[1],6,2,20,16,0,-.2);for(let x=8;x<25;x+=4){P.q(TB_MB[0],x,3,1,14,-.5,0);P.q(TB_MB[3],x+2,3,1,14,.5,0)}P.q(TB_AU[1],5,2,22,3,0,-.5);P.q(TB_AU[0],6,2,20,1,0,-.6);P.q(TB_AU[2],5,16,22,2,0,.6)}},
 // a chair with a back as high as a door
 tbseat:{w:1,h:2,m:STUFF,d(P,v){P.q(LINE,1,0,14,31);P.q(TB_MB[1],2,1,12,19,0,-.2);P.q(TB_AU[1],2,1,12,1,0,-.6);P.q(TB_AU[1],2,2,1,18,-.5,0);P.q(TB_AU[2],13,2,1,18,.5,0);P.q('#3a1f22',5,5,6,11,0,.2);P.q('#52292c',5,5,6,1);P.q(TB_MB[0],2,20,12,2,0,-.3);P.q(TB_MB[2],2,22,12,8,0,.7);P.q(TB_AU[2],7,24,2,3)}},
 tbdesk:{w:3,h:1,m:STUFF,d(P,v){tbSlab(P,0,0,48,10,6);P.q('#c9c2ab',9+v%5*4,3,8,5,0,-.1);P.q('#8f8a78',10+v%5*4,5,5,1);P.q(TB_AU[1],36,3,3,4)}},
 tbshelf:{w:3,h:1,m:STUFF,d(P,v){P.slab(0,0,48,5,11,TB_MB);for(let i=0;i<11;i++){const k=rnd(i,v,4);P.q(k<.3?'#4a2a28':k<.6?'#3b3f3e':'#4d4637',3+i*4,7,3,7,0,.6);P.q(TB_AU[k<.5?1:2],3+i*4,9,3,1)}P.q(TB_AU[1],0,4,48,1,0,.2)}},
 tbrope:{w:3,h:1,m:FENCE,d(P,v){for(const x of[2,42]){P.q(LINE,x-1,1,6,14);P.q(TB_AU[1],x,2,4,12,0,.4);P.q(TB_AU[0],x,2,2,3);P.q(TB_AU[2],x-1,13,6,2)}for(let x=6;x<42;x++){const y=6+round(4*(1-((x-24)/18)**2));P.q(LINE,x,y-1,1,4);P.q('#5a2a2c',x,y,1,2,0,.2)}}},
 tbbowl:{w:1,h:1,m:STEEL,d(P,v){P.q(LINE,2,1,12,14);P.q(TB_MB[2],5,8,6,6,0,.7);P.q(TB_AU[1],3,3,10,5,0,.3);P.q(TB_AU[0],3,3,10,1,0,-.5);P.q('#14110c',4,4,8,2);P.q(TB_AU[2],4,13,8,1)}}};
// ---- the staff: thin, black, trimmed ----
Object.assign(FACES,{
 tb_guard:cutFace(9,11,[[1,[[-2,0],[2,0],[4.5,4],[3.5,9],[1,11],[-1,11],[-3.5,9],[-4.5,4]],1]],[[0,[[.5,0],[2,0],[4,4],[.5,3]]],['k',[[-1,3],[1,3],[1,9],[-1,9]],1],['e',[[0,4],[1,4],[1,8],[0,8]],1],['t',[[2.5,4],[4.5,3],[3.5,8],[2.5,9]]]],[[0,[[.5,1],[2,1],[3.5,4],[.5,8]]]]),
 tb_cup:cutFace(9,9,[[1,[[-3,0],[3,0],[4,3],[2.5,9],[-2.5,9],[-4,3]],1]],[['b',[[-2.5,2],[2.5,2],[2.5,6],[1.5,9],[-1.5,9],[-2.5,6]],1],...slitOf(2,4),['t',[[-3,0],[3,0],[3,1],[-3,1]],1]],[[0,[[.5,1],[3,1],[2,6],[.5,7]]]]),
 tb_scribe:cutFace(11,10,[[2,[[-4,0],[4,0],[5.5,4],[3,10],[-3,10],[-5.5,4]],1]],[[1,[[.5,0],[4,0],[5,3],[.5,3]]],...slitOf(3,4),['b',[[-2,6],[2,6],[1.5,10],[-1.5,10]],1],['t',[[-.5,0],[.5,0],[.5,4],[-.5,4]],1]],[[1,[[.5,1],[4,1],[3,8],[.5,8]]]])});
const tbParts=(n,a)=>({arm:{name:n+' Arm',str:a[0],rt:a[1],aff:a[2]},head:{name:n+' Mask',aff:a[3]},legs:{name:n+' Legs',aff:a[4]},hull:{name:n+' Plate',aff:a[5]}}),
 tbLook=o=>({sz:1.2,tw:12,th:13,ll:24,lw:4,W:9,sw:7,sh:5,al:23,aw:3,fw:4,main:'onyx',jt:'joint',tr:'gilt',eye:'#e6c27a',wst:'bare',pack:'none',...o});
// the guard keeps you at the end of its spear, and walks
machine('tbguard',{foe:{name:'Chair Guard',hp:92,dmg:14,spd:27,r:7,mass:3,xp:32,sight:150},look:tbLook({tw:13,th:13,W:10,sw:9,wp:'spear',hd:'tb_guard',ch:'cclerk',hp:'clong',pd:'csail',fa:'csabre',lg:'csabre'}),
 parts:tbParts('Guard',[1.2,.92,['guard',7],['crit',7],['guard',6],['hp',15]]),blows:['stab','sweep'],
 think(e,c){const{d,to,chase}=c;if(d<38&&e.wait<0){windUp(e,.7,to);e.wait=1.7;warn(e,1)}else if(d>30)chase();else e.dir=turn(e,to)}});
// two quick cuts, then it backs off again
machine('tbcup',{foe:{name:'Cupbearer',hp:54,dmg:11,spd:52,r:5,mass:1,xp:26,sight:170},look:tbLook({sz:.7,tw:10,W:8,sw:6,sh:4,main:'ash',tr:'gilt',wp:'blade',wp2:'blade',hd:'tb_cup',ch:'cosei',hp:'cblade',pd:'cfile',fa:'cedge',lg:'csabre'}),
 parts:tbParts('Bearer',[1,1.14,['rate',8],['spd',7],['spd',10],['regen',22]]),blows:['sweep','fall','shear'],
 think(e,c){const{d,to,chase,back}=c;if(e.tbb>0){e.tbb-=c.dt;back();return}if(d<28&&e.wait<0){windUp(e,.42,to);e.wait=.5;warn(e,1);if((e.tbn=(e.tbn||0)+1)%2===0){e.tbb=.9;e.wait=1.5}}else if(d>20)chase();else e.dir=turn(e,to)}});
// it writes you down from across the room: five nails, one breath
machine('tbscribe',{foe:{name:'Minute Taker',hp:66,dmg:11,spd:26,r:6,mass:2,xp:30,sight:200},look:tbLook({sz:1,main:'ink',tr:'wine',hd:'tb_scribe',ch:'cgovernor',hp:'clong',pd:'cfile',fa:'cram',lg:'csabre',arm:'claw'}),heft:2,
 parts:tbParts('Clerk',[1.05,1,['crit',8],['find',12],['spd',6],['hp',12]]),blows:['hook','slam'],
 step(e,c){const{d,to,dt,los}=c;if(e.tbv>0){const w=e.tbv;e.tbv-=dt;if(w>.95)e.dir=turn(e,to);for(let i=0;i<5;i++){const t=.8-i*.13;if(w>t&&e.tbv<=t)volley(e,{n:1,v:215,k:.62,fwd:14})}if(e.tbv<=0)e.wait=rr(2,2.8);return true}
  if(los&&d>50&&d<190&&e.wait<0){e.tbv=1.5;e.st='walk';warn(e,0);snd('servo');return true}return false},
 think(e,c){const{d,to,chase,back,los}=c;if(d<26&&e.wait<0){windUp(e,.6,to);e.wait=1.8;warn(e,1)}else if(!los||d>120)chase();else if(d<60)back();else e.dir=turn(e,to)}});
// a chair that has learned to walk. Nobody sits in it
const tbChair=K=>{const{b,ph,am,cr,st,ex,A,J,at,put,bar,hull,cast,out,lost}=K,m=FLESH.tbseatw.moves[ex],t=st*2/FT,[w,v]=m&&t?swingF(m,t):[0,0],z=b.z*(1-.35*cr)-w*2,G_=TB_AU,L_=lost||'',X=v*9-w*4,lean=w*7-v*9;
 for(const[i,x,s,k]of[[0,1,-1,'L'],[1,1,1,'R'],[2,-1,-1,'l'],[3,-1,1,'r']])if(!L_.includes(k)){const[f,h]=stepOfF(ph,(i===1||i===2)?.5:0,am,9),P=[X+x*6,s*6,z],Q=[X+x*11,s*13,z+7],F=[x*13+f,s*14,h];put(at([x*13,s*14,0])[2],()=>{bar(P,Q,3.4,2.8,J);bar(Q,F,3.4,1.4,A);bar([Q[0],Q[1],Q[2]-1],[Q[0],Q[1],Q[2]+1],3.6,3,G_,{clean:1})});cast(Q,F,3)}
 put(at([X,0,0])[2],()=>{hull([X-8,0,z+2],[X+9,0,z+2],[4,8],[4,8],A);bar([X+9,-8,z+4],[X+9,8,z+4],2,2,G_,{clean:1});for(const s of[-1,1]){bar([X-6,s*8,z+11],[X+8,s*8,z+11],3,3,A);bar([X+8,s*8,z+4],[X+8,s*8,z+11],2.4,2.4,G_,{clean:1})}});cast([X-8,0,z],[X+9,0,z],15);
 if(!L_.includes('H')){const T=[X-10-lean,0,z+44];put(at([X-8,0,0])[2]-.2,()=>{for(const s of[-6,-2,2,6])bar([X-8,s,z+3],[T[0],s*.92,T[2]-abs(s)*.5],4.6,4.4,A);bar([T[0],-8,T[2]-4],[T[0],8,T[2]-4],2.6,2.6,G_,{clean:1});for(const s of[-1,1])bar([X-8,s*8.6,z+3],[T[0],s*8.2,T[2]-3],2.4,2.4,G_,{clean:1})});
  // the red pad sits on the front of the back: its own depth, so it hides behind the slats when the seat walks away from you
  put(at([X-5,0,0])[2]-.1,()=>bar([X-6-lean*.3,0,z+12],[T[0]+2.4,0,T[2]-13],6,5,RAMP.wine,{clean:1}))}
 out.H=at([X-9,0,z+36]);out.tip=at([X+14,0,z+6]);out.R=at([X+11,13,z+7]);out.L=at([X+11,-13,z+7])};
machine('tbseatw',{foe:{name:'Vacant Seat',hp:104,dmg:14,spd:38,r:8,mass:5,xp:34,sight:120},look:{sz:1,eye:'#e6c27a',hd:'slit',main:'onyx',jt:'joint'},body:{z:13,L:15,w:9,lie:6,room:[92,92,30],long:15,top:44},stride:13,brain:{near:24},heft:2,
 fight:{turn:3.2,moves:[{wind:.62,hit:.76,end:1.5,near:0,far:38,hits:[{r:36,a:.9,k:1.15}],slam:18},{wind:.8,hit:.95,end:1.7,near:48,far:120,cool:3.5,run:[.8,1.15,240],hits:[{r:26,a:1.2,k:1.2}]}]},draw:tbChair,
 parts:{arm:{name:'Seat Leg',str:1.25,rt:.95,aff:['tear',9]},head:{name:'High Back',aff:['guard',8]},legs:{name:'Seat Legs',aff:['spd',8]},hull:{name:'Seat Plate',aff:['hp',17]}}});
// rooms, the boss hall and the walls round it: black marble too, so nothing in the last stage is brown
const TB_TEX={
 // big slabs, one thin pale vein each, dark seams and a dull gold line every slab
 tbtile(){const a=grain(81,32),b=grain(82,4),d=grain(83,8);return weave(['#131418','#191a1f','#1e2025','#24262c','#2b2d34','#363942','#5d5c5a'],(x,y)=>{const i=x>>5,j=y>>5,t=((i*73+j*151+i*j*29)%97)/97,u=x&31,v=y&31,vn=t<.4&&abs(v*(t*2.2-.45)+sin(v*.17+t*20)*1.6+4+t*60-u)<.7;return vn?[.55,.93]:[.5+b(x,y)*.06,.3+t*.22+a(x,y)*.2+(d(x,y)-.5)*.12]},1.2,(c,n)=>seams(c,n,'#0f1013','#5a4722',32,32))},
 // the wall: dressed blocks of the same stone
 tbwall(){const a=grain(85,16),b=grain(86,4);return weave(['#101114','#17181c','#1e2025','#26282e','#30323a','#3c3f47'],(x,y)=>{const j=y>>4,X=(x+(j&1)*16)%TX,i=X>>5,e=(X&31)>30||(y&15)>14,t=rnd(i,j,87),m=min(X&31,31-(X&31),y&15,15-(y&15));return e?[.2,.02]:[.5+min(3,m)*.08+b(x,y)*.1,.28+t*.24+a(x,y)*.24+(b(x,y)-.5)*.18]},2.2)}};
// ---- Oda, in the third chair: the one who showed you the way. White, a swept visor on a long neck, sleeves that hang to the shins, thin claws inside them ----
Object.assign(FACES,{
 tb_oda:cutFace(11,9,[[1,[[-3,0],[3,0],[5.5,2],[5,6],[2,9],[-2,9],[-5,6],[-5.5,2]],1]],[[0,[[.5,0],[3,0],[5,2],[.5,2]]],...slitOf(3,4),['t',[[-5,6],[5,6],[4,7],[-4,7]],1]],[[1,[[.5,1],[3,1],[2.5,7],[.5,7]]]]),
 tb_odas:cutFace(7,6,[[1,[[-2,0],[2,0],[3.5,2],[2,6],[-2,6],[-3.5,2]],1]],[...slitOf(2,3)],[[1,[[.5,1],[2,1],[1.5,5],[.5,5]]]])});
const TB_ODA={sz:3.8,w:112,h:122,tw:15,th:21,ll:44,lw:4,W:11,sw:9,sh:6,al:48,aw:3,fw:7,hw:15,hh:13,hs:'tb_odas',main:'onyx',jt:'coal',tr:'teal',eye:'#9fc3c8',pack:'none',arm:'claw',slit:2,big:1,hd:'tb_oda',ch:'cgovernor',wst:'full',hp:'clong',pd:'cfile',fa:'cram',lg:'csabre',hr:'bone',cr:'dark'};
const OD={cross:.5,lunge:.55,quick:.34,ward:.8,reach:132}; // seconds of each wind-up, how far a lunge carries
function odStart(e,m,c){const{to,sp}=c;e.m=m;e.last=m;e.n=0;e.got=0;e.ba=to;e.st='slabs';e.tm=4;if(m==='nine'){e.chain=3;e.m='lunge'}if(e.m!=='cross')odWind(e,c)}
function odWind(e,c){const{to,d,pw,sp}=c,m=e.m,W_=(m==='lunge'&&e.chain>0?OD.quick:OD[m])/sp;windUp(e,W_,to,'slabs');e.tm=e.wt=W_;e.ba=to;e.n=1;
 if(m==='cross'){warn(e,1);mark(e.x+cos(to)*30,e.y+sin(to)*30,34,W_,pw*1.1,{b:4,p:1})}
 else if(m==='lunge'){warn(e,1);const r=clamp(d+18,40,OD.reach);e.lr=r;for(let k=22;k<=r;k+=18)mark(e.x+cos(to)*k,e.y+sin(to)*k,11,W_+k/r*.12,pw*.9,{b:3,p:1})}
 else{warn(e,0);mark(e.x,e.y,66,W_,pw*1.25,{b:6})}
 snd('servo')}
function odBoss(e,c){const{dt,d,to,pw,p,sp,mad,go,rest}=c;
 if(e.st==='rest'){e.dir=to;e.m='';if(d>42)go(to,FOES.oda.spd*sp);if(e.tm<0){
   const L=['cross','cross','lunge','ward'];if(d>90)L.push('lunge','lunge');if(mad&&(e.nT||0)<S.time)L.push('nine');let m,n=0;do m=pick(L);while(m===e.last&&n++<9);if(m==='nine')e.nT=S.time+7;odStart(e,m,c)}return}
 if(e.st!=='slabs'){rest(.6);return}
 const lock=()=>{if(e.tm>.3){e.ba=to;e.dir=to}else e.dir=e.ba};
 if(e.m==='cross'){if(!e.n){e.dir=to;if(d>40&&e.tm>2.6){go(to,FOES.oda.spd*2*sp);return}odWind(e,c);return}
  if(e.n===1){e.dir=e.ba;if(e.tm<0){e.n=2;e.tm=.9;hitNow(e);snd('swing');snd('whip')}}else{e.dir=e.ba;if(e.tm<0)rest(1.2)}return}
 if(e.m==='lunge'){if(e.n===1){e.dir=e.ba;if(e.tm<0){e.n=2;e.tm=e.wt=.2;hitNow(e);snd('lance')}}
  else if(e.n===2){e.dir=e.ba;move(e,cos(e.ba)*(e.lr-14)/.2*dt,sin(e.ba)*(e.lr-14)/.2*dt,FOES.oda.r);if(random()<dt*50)fx.dust(e.x,e.y,2);if(e.tm<0){e.n=3;e.tm=.55}}
  else if(e.tm<0){if(e.chain>1){e.chain--;e.n=0;e.ba=to;odWind(e,c)}else{e.chain=0;rest(1.4)}}return}
 if(e.m==='ward'){lock();if(e.n===1){if(e.tm<0){e.n=2;e.tm=.8;hitNow(e);fx.ring(e.x,e.y,66,'#9fc3c8');fx.shake(6);fx.dust(e.x,e.y,14);snd('slam')}}else if(e.tm<0)rest(1.6);return}
 rest(.6)}
machine('oda',{foe:{name:'Oda',hp:1100,dmg:7,spd:64,r:12,mass:40,xp:560,boss:1,line:'I showed you the way. That was my part. Sit down.'},
 look:TB_ODA,blows:['slam'],step:odBoss,
 parts:{arm:{name:'Oda Sleeve',str:1.2,rt:1.08,aff:['rate',12]},head:{name:'Oda Visor',aff:['crit',12]},legs:{name:'Oda Stride',aff:['spd',11]},hull:{name:'Oda Plate',aff:['guard',14]}}});
// ---- the stage ----
stage('table',{name:'The Table',job:'Nine doors. They kept yours.',amb:'#3b372f',dark:.3,floor:['#30323a','#3a3d46','#212329'],joint:'#131418',hi:'#8f7238',ground:['#30323a','#292b32','#212329','#191a1f'],rock:['#363942','#4a4d57','#1c1d22'],panel:['#363942','#565961','#212329','#2b2d34'],accent:'#8f7238',clean:1,conc:['#24262c','#b08a3e','#121317','#5a4722'],hull:['#1b1c21','#8f7238','#0d0e11','#4a3a1c'],
 foes:{tbguard:3,tbcup:3,tbscribe:2,tbseatw:2},boss:'oda',giant:'board',hard:{ramp:4,chief:3.9,bite:1.6},deep:9,song:'two',look:{room:'tbtile',open:'tbtile',rock:'tbwall'},lamp:'255,214,140',textures:TB_TEX,
 squads:[['tbguard','tbcup'],['tbcup','tbcup'],['tbguard','tbguard'],['tbscribe','tbguard'],['tbseatw','tbseatw'],['tbseatw','tbscribe'],['tbcup','tbcup','tbscribe'],['tbguard','tbseatw']],
 minis:{tbsteward:{k:'tbguard',n:'The Steward',line:'It sets nine places. It has never once been told to stop.',trick:'wave'},tbfirst:{k:'tbcup',n:'First Bearer',line:'It tastes everything first.',trick:'again'}},
 keeps:{tbagenda:['Agenda','One item. It has been carried over every sitting.'],tbplace:['Place card','A nine. The ink is newer than the card.'],tbkey:['Door key','It fits. It is worn on the side your thumb goes.'],tbminutes:['Minutes','Carried, eight to nothing. One did not sign.'],tbglass:['Water glass','Full to the line. The line is dust.'],tbseal:['Gold seal','Eight marks round the edge, and a gap.']},
 enter(){tbHall()},
 lay(M){const F=FL.TBLACK,R=FL.TBRUN,put=(k,l)=>{for(const[x,y]of l)M.put(k,x,y)},lamps=l=>{for(const[x,y]of l)M.lm.push({k:'wall',x,y})},masts=l=>{for(const[x,y]of l)M.mast(x,y)};
  M.shelter(DEP,[[DEP.w-1,3,1,4]]);
  // the vestibule: columns in a diamond
  M.beat('hall','The Vestibule',15,21,25,23);M.pave(15,21,25,23,F);M.lane([[14,HALF],[42,HALF]],4,R);put('tbcol',[[26,23],[20,26],[32,26],[20,37],[32,37],[26,40]]);put('tbrope',[[24,29],[29,29],[24,35],[29,35]]);put('tbseat',[[17,22],[37,22],[17,41],[37,41]]);
  M.add('hall',19,23,18,7,'lane');M.add('hall',19,35,18,7,'lane');masts([[16,26],[38,26],[16,38],[38,38]]);lamps([[23,20],[31,20]]);M.find('keep',27,43);M.find('chest',37,24);
  // nine doors on one corridor
  M.beat('set','The Nine Doors',42,28,50,9);M.fill(40,4,2,26,HULL);M.fill(40,34,2,26,HULL);M.pave(40,30,3,4,F);M.pave(42,29,50,7,F);M.lane([[41,HALF],[94,HALF]],4,R);
  const doors=[[42,17],[52,17],[62,17],[72,17],[82,17],[42,37],[52,37],[62,37],[72,37]];
  doors.forEach(([x,y],i)=>{const up=y<30,b=M.box(i===8?'den':'side',x,y,9,11,'house');M.pave(x+3,up?y+10:y-1,3,up?2:2,FL.ROOM);M.wallLamps(b,1);put('tbdesk',[[x+3,up?y+3:y+7]]);put('tbseat',[[x+4,up?y+1:y+8]]);put('tbshelf',[[x+1,up?y+1:y+9]])});
  masts([[43,29],[57,29],[71,29],[85,29],[50,35],[64,35],[78,35]]);M.add('hall',46,30,14,4,'lane');M.add('hall',74,30,14,4,'lane');M.find('keep',85,24);M.find('cache',77,42);M.find('keep',73,40);M.find('chest',55,42);M.find('plate',65,20);
  // the cloakroom and the stores: a black yard full of chairs nobody uses
  M.fill(92,4,2,26,HULL);M.fill(92,34,2,26,HULL);M.pave(92,30,3,4,F);M.beat('roam','The Chair Store',94,8,24,49);M.pave(94,8,24,49,F);
  M.add('room',95,37,11,9,'field');M.add('room',107,40,10,10,'field');M.add('room',96,18,10,9,'field');M.add('room',107,20,10,10,'field');M.add('side',96,48,20,8,'field');M.add('side',95,9,9,8,'field');
  for(const y of[12,20,24,38,42,50])for(const x of[97,100,103])if((x+y)%5)M.put('tbseat',x,y);for(const y of[18,25,38,45,51])put('tbshelf',[[108,y],[113,y]]);put('tbcol',[[105,15],[105,34],[105,46]]);put('crateS',[[95,55],[115,55],[115,34]]);
  masts([[95,10],[116,22],[95,29],[116,32],[95,47],[106,55],[116,47]]);M.lane([[94,HALF],[111,HALF],[111,12],[118,12]],4,R);M.find('chest',116,54);M.find('keep',96,56);M.find('plate',95,14);
  // the long carpet: eight portraits have been taken down
  M.fill(118,16,2,44,HULL);M.fill(118,3,2,7,HULL);M.pave(117,10,5,5,F);M.beat('hall','The Long Carpet',120,7,37,11);M.pave(120,7,37,11,F);M.lane([[118,12],[152,12],[152,22]],4,R);
  for(const x of[124,131,138,145])put('tbcol',[[x,7],[x,16]]);for(const x of[127,134,141])put('tbbowl',[[x+1,8],[x+1,16]]);M.add('hall',126,9,12,7,'lane');M.add('hall',140,9,12,7,'lane');lamps([[122,6],[129,6],[136,6],[143,6],[150,6]]);masts([[121,16],[156,8]]);M.find('keep',156,16);
  // the anteroom
  M.fill(120,18,30,2,HULL);M.fill(154,18,4,2,HULL);M.pave(150,17,4,5,F);M.beat('arena','The Anteroom',120,21,37,20);M.pave(120,20,37,8,F);M.pave(120,27,24,31,F);M.lane([[152,20],[152,24],[126,24],[126,51],[152,51]],4,R);
  M.fill(144,28,2,21,HULL);M.add('arena',122,29,20,20,'yard');put('tbcol',[[123,28],[138,28],[123,44],[138,44]]);for(const[x,y]of[[130,33],[133,33],[136,33],[130,41],[133,41],[136,41]])M.put('tbseat',x,y);put('tbdesk',[[131,37],[134,37]]);
  masts([[121,21],[142,29],[121,40],[142,43],[136,22]]);M.find('cache',133,30);M.find('plate',121,56);M.find('keep',142,56);
  // the last stretch, up to the last shelter
  M.beat('hall','The Threshold',146,28,11,30);M.pave(142,49,6,5,F);M.pave(146,28,11,30,F);M.lane([[144,51],[152,51],[152,HALF],[END.x+2,HALF]],4,R);put('tbcol',[[147,36],[155,36],[147,44],[155,44]]);put('tbrope',[[147,30]]);M.add('hall',147,37,9,11,'lane');masts([[147,56],[156,56],[147,29]]);
  M.shelter(END,[[0,3,1,4],[END.w-1,3,1,4]]);M.lane([[END.x+END.w-1,HALF],[AR.x-1,HALF]],4,R)},
 built:TB_BUILT});

// ---- the boss hall in the stage's own stone: black marble instead of the stock arena floor, the red runner carried in from the door ----
function tbHall(){if(!S.arena)return;let any=0;
 for(let j=0;j<AR.h;j++)for(let i=0;i<AR.w;i++){const x=AR.x+i,y=AR.y+j,n=y*W+x;if(S.fl[n]===FL.ARENA||y>=HALF-1&&y<=HALF&&x<AR.x+2&&S.fl[n]!==FL.TBRUN){S.fl[n]=y>=HALF-1&&y<=HALF&&i<6?FL.TBRUN:FL.TBLACK;any=1}}
 if(any){mapBuilt();allDirty();mapOld=true}}
