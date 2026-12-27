// ===== THE LANDING: the village between the stages. Its map, its houses, and everybody in it =====
ZONES[TOWN]={name:'The Landing',job:'The lift was never meant to stop here. Everybody who got off wants something, and pays for it.',amb:'#0c0a0a',dark:.56,song:'town',
 floor:['#55524a','#5b584f','#4e4b44'],joint:'#383630',hi:'#6a665b',ground:['#46423a','#4d4940','#3e3a33'],rock:['#5e5850','#756e63','#3a3631'],panel:['#8a8578','#a39d8e','#504c43','#726d61'],accent:'#96622f'};
LOOKS[TOWN]={room:'slab',open:'dirt',rock:'brick'};LAMPC[TOWN]='238,170,96';
Object.assign(LAMPK,{bulb:{r:104},fire:{r:138,c:'240,128,52'},cool:{r:92,c:'120,196,190'},grow:{r:96,c:'188,206,150'},small:{r:30,c:'244,190,110'}});
const TX0=19,TY0=14; // where its top left corner is on the map

// ---- the houses. Same kind of picture as everything else in place.js, only tall enough to have doors ----
const GLOW=['#f6d79a','#e0a552','#9a642c','#4a2f17'],TEAL=['#b9e4dc','#62aaa2','#2f5f5c','#17302f'];
// a window: lit from inside, or not
function paneArt(P,x,y,w,h,on,c=GLOW,k=CK.iron){P.q(INK,x-2,y-2,w+4,h+4);P.q(k[1],x-1,y-1,w+2,1,0,-.4);P.q(k[2],x-1,y+h,w+2,1,0,.6);P.q(on?c[1]:'#14171a',x,y,w,h,0,.3);if(on){P.q(c[0],x+1,y+1,max(2,w-5),ceil(h*.45));P.q(c[2],x,y+h-2,w,2);P.q(c[2],x+w-2,y,2,h)}else{P.q('#2b3236',x+1,y+1,3,1);P.q('#2b3236',x+2,y+2,2,1)}P.q(INK,x+(w>>1),y,1,h);if(h>9)P.q(INK,x,y+(h>>1),w,1)}
// a doorway with a leaf of steel in it, or a blanket
function doorArt(P,x,y,w,h,k,cloth){P.q(INK,x-2,y-2,w+4,h+2);P.q(k[1],x-1,y-1,w+2,1,0,-.4);if(cloth){P.q('#171310',x,y,w,h);const c=CK[cloth];for(let i=0;i<w-5;i++){const u=sin(i*.9)*.6;P.q(u>.2?c[1]:u<-.3?c[2]:c[0],x+i,y,1,h-3-(i*7%4),u*.7,.5)}P.q(c[2],x,y+floor(h*.3),w-5,1);P.q(c[1],x,y+floor(h*.3)+4,w-5,1);P.q(GLOW[3],x+w-4,y+2,3,h-4)}
 else{P.q(k[0],x,y,w,h,0,.7);P.q(k[1],x,y,w,1);P.q(k[1],x,y,1,h,-.5,.5);P.q(k[2],x+w-1,y,1,h);for(const j of[.34,.68]){P.q(k[2],x+2,y+floor(h*j),w-4,1);P.q(k[1],x+2,y+floor(h*j)+1,w-4,1)}P.q(INK,x+w-6,y+floor(h*.52),3,2);P.q(CK.bone[1],x+w-6,y+floor(h*.52),2,1);P.q(INK,x+5,y+4,w-10,6);P.q(GLOW[1],x+6,y+5,w-12,4);P.q(GLOW[0],x+6,y+5,4,2)}P.q(k[2],x-2,y+h-2,w+4,2,0,.8)}
const lampArt=(P,x,y)=>{P.q(INK,x-3,y-1,6,6);P.q(CK.iron[1],x-2,y,4,1);P.q(GLOW[0],x-2,y+1,4,2);P.q(GLOW[1],x-2,y+3,4,1)};
Object.assign(BUILT,{
 // the end wall of the hall: poured concrete with sixty years of cable on it
 hall_:{w:2,h:3,m:HULL,whole:1,d(P,v){const k=['#6d695f','#827d71','#3f3c36','#59564d'];P.q(k[0],0,0,32,48,0,.45);P.q(k[1],0,0,32,2,0,-.6);P.q(k[3],0,4,32,3,0,.6);for(let i=0;i<26;i++){const x=floor(rnd(i,v,3)*30),y=6+floor(rnd(i,v,4)*38);P.q(rnd(i,v,5)<.5?k[3]:'#767165',x,y,2+rnd(i,v,6)*5|0,1)}P.q(k[2],0,0,1,48,-.4,.4);P.q(k[2],0,30,32,1);P.q(k[1],0,31,32,1);P.q('#4a463f',0,40,32,8,0,.7);P.q('#2c2a25',0,46,32,2);
  if(v%4===0){for(const[y,c]of[[9,'dark'],[13,'clay'],[16,'dark']])P.tube(0,y,32,3,CK[c]);P.q(CK.iron[1],14,7,3,13)}else if(v%4===1){P.q(INK,6,10,20,14);for(let y=11;y<23;y+=3){P.q(CK.iron[0],7,y,18,1,0,-.5);P.q(CK.iron[2],7,y+1,18,1,0,.6)}}else if(v%4===2){P.run(9,8,22,2);P.run(20,4,30)}else{P.tube(12,0,5,46,CK.rust);P.q(INK,10,20,9,5);P.q(CK.rust[1],11,21,7,2)}}},
 // two bits of paper nobody has taken down: v 0 = a Board notice behind glass with chalk under it, 1 = a ration card on a nail
 paper:{w:1,h:3,m:HULL,whole:1,d(P,v){const k=['#6d695f','#827d71','#3f3c36','#59564d'];P.q(k[0],0,0,16,48,0,.45);P.q(k[1],0,0,16,2,0,-.6);P.q(k[3],0,4,16,3,0,.6);for(let i=0;i<10;i++)P.q(rnd(i,v,5)<.5?k[3]:'#767165',floor(rnd(i,v,3)*13),7+floor(rnd(i,v,4)*36),2,1);P.q('#4a463f',0,40,16,8,0,.7);P.q('#2c2a25',0,46,16,2);
  if(!v){P.q(INK,1,9,14,23);P.q(CK.iron[1],2,10,12,21);P.q('#cfc8b2',3,11,10,19,0,.3);P.q('#9a3325',3,11,10,4);for(let i=0;i<5;i++)P.q('#5c574b',4,17+i*2,[8,6,7,8,4][i],1);P.q('#eef6f2',4,12,1,6,-.2);for(const[x,y,w]of[[2,35,3],[7,35,2],[11,35,3],[3,37,1],[6,37,4],[12,37,1]])P.q('#d8d6cc',x,y,w,1)}
  else{P.q(INK,2,14,12,19);P.q('#d2c193',3,15,10,17,0,.3);P.q('#8b7a4f',3,15,10,2);for(let y=0;y<4;y++)for(let x=0;x<3;x++)P.q('#7d3324',4+x*3,19+y*3,2,2);P.q('#e6e2d4',7,13,2,2);P.q(INK,7,15,2,1)}}},
 home:{w:5,h:4,m:HULL,whole:1,d(P,v){const k=CK[['rust','olive','blue','clay'][v%4]],e=v>>2&1;P.slab(0,0,80,17,47,k);for(let x=3;x<78;x+=4){P.q(k[1],x,2,1,14,-.5,0);P.q(k[3],x+1,2,1,14,.5,0);P.q(k[2],x,20,1,43,-.4,.7);P.q(k[3],x+1,20,1,43,.4,.7)}P.q(k[3],1,17,78,2,0,.6);
  P.q(INK,42,1,34,12);P.q(CK.sick[0],43,2,32,10,0,-.2);P.q(CK.sick[1],43,2,32,1);P.q(CK.sick[2],43,9,32,2);for(const x of[43,58,73])P.q(CK.bone[1],x,3,2,2);P.drum(8,-4+4,9,13,CK.dark);
  doorArt(P,e?46:10,26,24,38,CK.steel,v%3===1?'clay':v%3===2?'wood':0);const wx=e?12:48;paneArt(P,wx,30,20,13,v%5!==3);P.q(CK.wood[1],wx-3,46,26,2,0,-.3);P.q(CK.wood[2],wx-3,48,26,2,0,.7);for(let i=0;i<3;i++){P.q(CK.clay[0],wx+i*8,43,4,3);P.q('#5f7a4a',wx+i*8+1,41-(i&1),2,2)}lampArt(P,e?58:22,20);P.word('0'+(2+v%7),e?12:49,53,'#b5ae98',.55);P.run(40,20,20);P.run(4,19,26);P.wear(16,2,20,76,40)}},
 // a passenger car that came in one winter and never left
 car_:{w:10,h:4,m:HULL,whole:1,d(P){const k=CK.sick;P.slab(0,2,160,16,38,k);P.tube(0,0,160,17,CK.dark);for(let x=10;x<156;x+=24){P.q(INK,x,3,12,5);P.q(CK.iron[1],x+1,4,10,1);P.q(CK.iron[0],x+1,5,10,2)}P.q(k[1],1,19,158,1);P.q('#8a7038',1,39,158,3,0,.8);P.q('#5d4b26',1,42,158,1);
  for(let i=0;i<8;i++){const x=7+i*15+(i>3?22:0);if(x>140)break;paneArt(P,x,23,11,12,i!==2&&i!==5,GLOW,k);if(i%3===0){P.q(CK.clay[0],x,23,3,12);P.q(CK.clay[0],x+8,23,3,12)}}
  doorArt(P,67,21,20,33,CK.cream);P.word('04',142,24,'#cfc6a8',.8);P.word('NORTH',113,44,'#cfc6a8',.5);for(const x of[10,38,102,134]){P.q(INK,x-2,55,20,8);P.q(CK.iron[1],x,56,7,1);P.q(CK.iron[0],x,57,7,3);P.q(CK.iron[1],x+9,56,7,1);P.q(CK.iron[0],x+9,57,7,3)}P.q('#171512',0,61,160,3);P.slab(64,54,26,4,6,CK.wood);P.run(30,40,14);P.run(98,20,18);P.run(150,30,20);P.wear(26,2,20,156,34)}},
 // the depot: an awning, and shelves going back into the dark
 stall:{w:6,h:4,m:HULL,whole:1,d(P){const k=CK.dark;P.q(INK,0,0,96,64);P.q('#1b1814',2,22,92,42);for(let r=0;r<3;r++){const y=33+r*11;for(let i=0;i<13;i++){const t=rnd(i,r,8),x=5+i*7,h=4+floor(rnd(i,r,9)*4),c=CK[['steel','rust','olive','cream','slate','clay'][floor(rnd(i,r,7)*6)]];if(t<.12)continue;P.q(INK,x-1,y-h-1,7,h+1);P.q(c[0],x,y-h,5,h,0,.7);P.q(c[1],x,y-h,5,1,0,-.4);if(t>.8)P.q(c[2],x+2,y-h+1,1,h-1)}P.q(CK.wood[1],3,y,90,1,0,-.4);P.q(CK.wood[2],3,y+1,90,2,0,.8)}
  for(const x of[0,46,92]){P.stack(x,20,4,44,CK.steel)}for(let x=0;x<96;x++){const s=(x>>3)&1,c=s?['#8d8672','#a49c86','#5e594c']:['#6d3b30','#874c3d','#45241d'],d=22+(sin(x*.4)*1.6|0);P.q(c[0],x,0,1,d,0,.35);P.q(c[1],x,0,1,3,0,-.5);P.q(c[2],x,d-5,1,5,0,.8);if(x%8===0)P.q(c[2],x,0,1,d)}P.q(INK,0,0,96,1);P.wear(14,0,2,96,16,'#3c332b');
  P.q(INK,28,4,40,11);P.q('#3c3a33',29,5,38,9);P.q('#5a5648',29,5,38,1);P.word('DEPOT',34,6,'#f0dca4',.98)}},
 // the booth: a glass front, a set that is always on, and a chair
 booth:{w:4,h:4,m:HULL,whole:1,d(P){const k=CK.slate;P.slab(0,0,64,16,48,k);P.q(k[2],6,4,20,8);P.q(k[1],6,4,20,1);P.drum(44,0,8,12,CK.iron);paneArt(P,5,24,32,22,1,TEAL,k);P.q('#1d3433',5,38,32,8);P.q(INK,9,33,14,7);P.q('#41524f',10,34,12,5);for(const[x,c]of[[11,'#f0a24a'],[14,'#7fe0c8'],[17,'#e04a2c'],[20,'#7fe0c8']])P.q(c,x,35,1,1);P.q('#b9e4dc',11,37,9,1);
  P.q('#12201f',27,32,6,9);P.q('#2b4a47',28,33,4,7);P.q('#12201f',26,40,8,3);doorArt(P,43,24,16,40,CK.steel);P.q(INK,4,50,34,9);P.q('#4c4a40',5,51,32,7,0,.8);P.word('SET 9',7,51,'#b9e4dc',.75);P.run(40,18,14);P.wear(9,2,18,60,40)}},
 // the workshop: open at the front. v = how many frames hang at the back, 4 = the big one is open
 work_:{w:7,h:4,m:HULL,whole:1,d(P,v){const k=CK.iron;P.slab(0,0,112,14,8,k);for(let x=4;x<108;x+=9)P.q(k[2],x,3,5,8);P.q('#16140f',0,22,112,42);P.q('#24211a',2,24,108,30);for(let x=4;x<110;x+=13)P.q('#2e2a21',x,24,1,30);
  // tools on their hooks
  for(let i=0;i<8;i++){const x=6+i*4,h=7+(i*5)%8;P.q(CK.steel[i%2],x,27,1,h);P.q(CK.steel[1],x-1,27+h,3,2)}
  // the frames out of the bosses: a seat, a headrest, four straps
  for(let i=0;i<3;i++){const x=70+i*13,on=v>i;P.q('#3a352a',x+4,24,1,4);if(!on)continue;const c=[CK.rust,CK.bone,CK.clay][i];P.q(INK,x-1,27,12,22);P.q(c[0],x,28,10,4,0,-.3);P.q(c[2],x+1,32,8,10,0,.6);P.q(c[1],x,42,10,3,0,-.5);P.q(c[2],x,45,2,3);P.q(c[2],x+8,45,2,3);for(const y of[34,39])P.q('#a08a55',x,y,10,1)}
  // the thing with nine bolts
  P.q(INK,40,24,26,40);P.q(CK.steel[3],41,25,24,38,0,.4);P.q(CK.steel[0],41,25,24,1);P.q(v>3?'#e9c98c':'#0f1010',45,30,16,26);if(v>3){P.q('#f6e3b8',47,32,12,18);P.q(CK.steel[1],36,28,5,30,-.7,.2);P.q(CK.steel[1],65,28,5,30,.7,.2)}else{P.q(CK.steel[2],46,31,14,24,0,.5);P.q(CK.steel[1],52,31,1,24)}for(const y of[27,37,47,58])for(const x of[42,63])P.q(CK.bone[0],x,y,1,1);P.q('#d9a24a',51,57,4,2);
  P.slab(4,46,30,6,12,CK.wood);P.q(CK.steel[1],8,47,9,2);P.q(CK.clay[0],20,46,5,3);P.q(INK,26,44,5,4);P.q('#7fb0c9',27,45,3,2);P.haz(0,20,112,3);P.q('#0c0b09',0,62,112,2);for(const x of[0,108])P.stack(x,20,4,44,k);P.run(34,20,9);P.run(97,20,12)}},
 // the wall of tags. v = how many of yours hang there by now
 tagw:{w:9,h:3,m:HULL,whole:1,d(P,v){const k=['#67635a','#7c776b','#3c3932','#57534a'];P.q(k[0],0,0,144,48,0,.5);P.q(k[1],0,0,144,2,0,-.6);P.q(k[2],0,46,144,2);P.q('#4a463f',0,41,144,5,0,.7);for(let i=0;i<40;i++)P.q(k[3],rnd(i,1,3)*140,4+rnd(i,2,3)*34,3+rnd(i,3,3)*7|0,1);
  for(let r=0;r<5;r++){const y=5+r*7;for(let x=3;x<141;x++){const s=sin((x%36)/36*PI)*2.4;P.q('#2a2722',x,y+s,1,1)}for(let i=0;i<34;i++){const x=5+i*4,s=sin((x%36)/36*PI)*2.4|0,mine=r*34+i>=170-v,t=rnd(i,r,4);if(!mine&&(t<.18||r===4&&i>20))continue;const c=mine?['#efe0b4','#c9a860']:t<.45?['#a6a08c','#6f6a5a']:t<.8?['#8b8779','#57544a']:['#a3794a','#6b4a2c'];P.q(INK,x-1,y+s+1,3,5);P.q(c[0],x,y+s+1,2,3,rnd(i,r,5)*.8-.4,-.3);P.q(c[1],x,y+s+3,2,1)}}
  // candles along the foot of it, in cans
  for(let i=0;i<11;i++){const x=6+i*13+(i*5)%4;P.q(INK,x-1,41,5,6);P.q(CK.steel[i%2],x,42,3,4,0,.6);if(i%4!==2){P.q(GLOW[0],x+1,40,1,2);P.q(GLOW[1],x+1,41,1,1)}}}},
 // the warm pipe, with the little doors under it. v = how many are lit
 pipew:{w:8,h:3,m:HULL,whole:1,d(P,v){const k=['#5f5b52','#746f64','#383530','#504c44'];P.q(k[0],0,0,128,48,0,.5);P.q(k[1],0,0,128,2,0,-.6);P.tube(0,5,128,17,CK.bone);for(const x of[10,46,82,116]){P.tube(x,4,4,19,CK.iron);P.q(CK.iron[1],x+1,7,1,1)}for(let i=0;i<14;i++)P.q(CK.bone[2],rnd(i,4,4)*122,8+rnd(i,5,4)*10,4,1);P.run(30,18,8);P.run(98,19,9);P.q(k[2],0,27,128,1);P.q(k[1],0,28,128,1);
  for(let i=0;i<13;i++){const x=5+i*9+(i*3)%2,on=(i*5)%13<v,c=CK[['clay','sick','blue','mustard','rust'][i%5]];P.q(INK,x-1,38,6,9);P.q(on?GLOW[0]:'#14120f',x,39,4,8);if(!on||i%3)P.q(c[0],x+(on?2:0),39,on?2:4,8,0,.7);P.q(c[1],x-1,37,6,1,0,-.5);if(on)P.q(GLOW[1],x,45,2,2);if(i%2&&i<12){P.q(INK,x+6,41,2,3);P.q(on?GLOW[1]:'#22201b',x+6,41,2,2)}}P.q('#24221d',0,47,128,1);
  // somebody's washing
  P.q('#8d8a7e',40,33,38,1);for(const[x,c]of[[43,'#b9b3a0'],[48,'#7d4a3c'],[53,'#b9b3a0'],[58,'#5d6b7a'],[64,'#a08a55'],[70,'#b9b3a0']]){P.q(c,x,34,3,3);P.q(c,x-1,34,5,1)}}},
 // boxes of dirt. v = how far along it is
 bed_:{w:3,h:2,m:STUFF,d(P,v){const s=v>>2;P.slab(0,6,48,18,8,CK.wood);P.q('#2a2018',2,8,44,14,0,-.1);for(let i=0;i<34;i++)P.q(i%3?'#3a2c20':'#4b3a2a',3+rnd(i,1,v)*41,9+rnd(i,2,v)*12,2,1,rnd(i,3,1)-.5,-.4);for(let x=4;x<46;x+=7)for(const y of[10,16]){if(!s){if((x+y)%3===0)P.q('#4a4338',x,y,1,2);continue}const g_=['#6f8f4a','#8fb05c','#46602f'];if(s===1){P.q(g_[0],x,y-1,1,3);P.q(g_[1],x-1,y-1,1,1);P.q(g_[1],x+1,y-2,1,1);continue}const h=s===2?6:11;P.q(CK.wood[1],x+1,y-h,1,h+2);for(let j=0;j<h;j+=2){P.q(g_[(j>>1)%2],x-1+(j%4?1:0),y-j,3,2,-.3,-.4);P.q(g_[2],x+(j%4?2:-1),y-j+1,1,1)}if(s===3&&(x+y)%2)P.q('#c9d08a',x+2,y-5,1,4)}P.run(9,25,6)}},
 fdrum:{w:1,h:1,m:STUFF,d(P){P.drum(2,-2+2,12,15,CK.rust);P.q('#1a0f08',4,2,8,3);P.q('#f08a34',5,3,6,1);for(const[x,y]of[[5,8],[8,10],[10,7],[6,12]]){P.q('#f0a24a',x,y,1,2)}}},
 cntr:{w:6,h:1,m:STUFF,d(P){P.q('#191510',0,2,96,14)}},
 post_:{w:1,h:1,m:STUFF,d(P){P.slab(4,6,8,4,4,CK.iron)}},
 rack_:{w:3,h:1,m:STUFF,d(P){P.q('#191510',2,6,44,9)}}});
Object.assign(MATS,{
 lift_:{w:6,h:6,d(P){for(let j=0;j<6;j++)for(let i=0;i<6;i++){P.q(INK,i*16,j*16,16,16);P.q(CK.steel[3],i*16+1,j*16+1,14,14,0,0);P.q(CK.steel[0],i*16+1,j*16+1,14,1,0,-.4);for(let y=3;y<14;y+=4)for(let x=3;x<14;x+=5)P.q(CK.steel[0],i*16+x+(y%8?2:0),j*16+y,2,1)}P.haz(0,0,96,4);P.haz(0,92,96,4);for(let y=4;y<92;y++)for(const x of[0,92])for(let i=0;i<4;i++)P.q((x+i+y)%8<4?'#93793d':'#1f1f1a',x+i,y,1,1);P.c.globalAlpha=.55;P.word('MAX 9',33,44,'#cfc6a8',1);P.c.globalAlpha=1}},
 rug:{w:4,h:3,d(P,v){const k=[['#6b3630','#8a5a3e','#3c2320'],['#3f5256','#7a7458','#26343a'],['#5a5536','#8a6a3e','#36331f']][v%3];for(let y=2;y<46;y++)for(let x=2;x<62;x++){const e=min(x-2,61-x,y-2,45-y);if(rnd(x,y,v)<.06||e===0&&(x+y)%2)continue;const d=abs(x-32)+abs(y-24)*1.3;P.q(e<3?k[1]:e===4?k[2]:(d%16)<2?k[1]:(x+y)%7===0?k[2]:k[0],x,y,1,1)}}},
 plank:{w:3,h:2,d(P,v){for(let r=0;r<4;r++){const o=floor(rnd(r,v,2)*5);P.q(INK,o,r*8,45-o,8);P.q(CK.wood[3],o+1,r*8+1,43-o,6,0,0);P.q(CK.wood[0],o+1,r*8+1,43-o,1,0,-.4);P.q(CK.wood[2],o+9+r*6,r*8+3,8,1);P.dots(CK.iron[1],o+3,r*8+3,40-o,36)}}},
 squares:{w:3,h:1,d(P){P.c.globalAlpha=.6;for(let i=0;i<7;i++){const x=2+i*5,two=i%3===2;for(const y of two?[4,9]:[6]){P.q('#c9c3ae',x,y,5,1);P.q('#c9c3ae',x,y+4,5,1);P.q('#c9c3ae',x,y,1,5);P.q('#c9c3ae',x+4,y,1,5)}}P.c.globalAlpha=1}},
 line_:{w:3,h:1,d(P){P.q('#93793d',0,6,48,3);for(let x=0;x<48;x+=9)P.q('#4a4030',x+rnd(x,1,1)*4,6,3,3)}}});

// ---- where everything goes. u, v = tiles from the top left corner of the hall ----
function layTown(M){const P=(u,v)=>[TX0+u,TY0+v],U=46,V_=27,put=(k,u,v,n=0)=>{const[x,y]=P(u,v),b=BUILT[k];M.fill(x,y,b.w,b.h,b.m);M.st.push({k,x,y,v:n})},mat=(k,u,v,n=0,s)=>{const[x,y]=P(u,v);M.mat(k,x,y,n,s)},lamp=(k,u,v)=>{const[x,y]=P(u,v);M.lm.push({k,x,y})},t=tale();
 M.pave(...P(0,3),U,V_-3,FL.ROOM);M.fill(...P(0,0),U,3,HULL);
 const r=M.add('town',...P(0,3),U,V_-3);
 for(let u=0;u<8;u+=2)put('hall_',u,0,(u*7)%11);
 put('hall_',14,0,14);put('paper',19,0,0);put('paper',27,0,1);
 put('stall',8,0);put('booth',15,0);put('work_',20,0,t.open?4:won(t));put('tagw',28,0,t.given||0);put('pipew',37,0,litNow(t));M.fill(...P(45,0),1,3,HULL);
 M.floor(...P(20,4),7,3,FL.HALL);M.floor(...P(8,4),6,1,FL.HALL);
 put('cntr',8,5);put('rack_',24,5);
 // the lift, and the edge of the drop next to it
 mat('lift_',1,4);M.floor(...P(0,3),1,8,FL.GRID);M.floor(...P(7,3),1,8,FL.GRID);
 // the line that used to stop here
 for(let j=0;j<3;j++)M.each(...P(15,9+j),31,1,(x,y,n)=>{M.fl[n]=5+j});put('car_',30,8);put('buffer',15,9);
 put('home',1,11,1);put('home',8,10,6);mat('plank',2,15,1);mat('plank',9,14,2);
 // the pen
 {const[x,y]=P(1,17);for(let i=0;i<12;i++){M.set(x+i,y,FENCE);M.set(x+i,y+8,FENCE)}for(let j=0;j<9;j++){M.set(x,y+j,FENCE);if(j<3||j>5)M.set(x+11,y+j,FENCE)}M.floor(x+1,y+1,10,7,FL.OPEN)}
 // the square
 put('fdrum',21,17);for(const[u,v]of[[18,15],[23,15],[17,20],[23,20]])put('seats',u,v);mat('rug',19,18,0);mat('rug',24,16,1);for(const[u,v]of[[16,13],[28,13],[16,23],[28,23]])put('post_',u,v);put('cases',19,14,3);put('cases',26,20,5);put('spool',14,22,1);
 // the garden
 for(const[u,v]of[[32,15],[36,15],[40,15],[32,19],[36,19],[40,19]])put('bed_',u,v,(t.green||0)*4+(u+v)%4);M.floor(...P(31,14),13,9,FL.OPEN);put('locker',42,13,1);
 // what gets pushed up against the walls of any place people live in
 for(const[k,u,v,n]of[['crateL',14,25,1],['crateL',17,25,3],['crateS',21,25,2],['sleepers',24,26,1],['crateL',29,25,0],['cabinet',33,26,2],['spool',36,25,2],['crateL',39,25,4],['crateS',43,25,1],['cases',28,24,2],['bunk',5,26,1],['bunk',8,26,3],['locker',1,26,0],['cases',13,16,7],['cases',29,5,4],['sleepers',42,13+10,0]])put(k,u,v,n);
 mat('squares',39,3,0);mat('drain',26,8);mat('drain',12,8);mat('oil',29,12,3);mat('oil',18,24,5);
 for(const[k,u,v]of[['bulb',11,4.2],['cool',17,4.3],['bulb',23.5,4.2],['bulb',29.5,3.3],['bulb',35.4,3.3],['small',41,3.5],['bulb',3.4,15.3],['bulb',12.4,14.3],['bulb',34.6,12.4],['fire',21,16.2],['grow',34.5,17.5],['grow',39.5,17.5],['bulb',3.5,4.2],['bulb',12.5,20],['bulb',22,12.3],['cool',6.5,18.3],['bulb',3,24.4]])lamp(k,u,v);
 if(t.bulbs)for(const[u,v]of BULBS)lamp('bulb',u,v);
 return r}
// where the string lights hang once there are fuses for them
const BULBS=[[19,13.4],[25,13.4],[16.4,18],[28.4,18],[22,22.6]];
LAYOUTS[TOWN]=layTown;
const won=t=>Object.keys(t.beat).length;
// everything that has happened, in one place. It is part of the save
const tale=()=>S.story||(S.story={beat:{},slain:{},q:{},said:{},tags:[],given:0,cores:0,got:{},played:0,visits:0});
// After the city it starts on the people who were let out. gone = Brandt is out of his frame and well. litNow = the little doors with a light on: half of them the first night, then one, then none
const turnt=(t=tale())=>!!(t.open&&t.beat.chair),gone=(t=tale())=>!!t.open&&!turnt(t),litNow=(t=tale())=>turnt(t)&&t.nights?[0,floor(t.lit0/2),min(1,t.lit0)][t.nights]||0:t.lights||0;
function buildTown(){S.zone=TOWN;const M=mapKit();layTown(M);const{t,fl,rooms}=M,at_=(u,v)=>({x:(TX0+u)*T,y:(TY0+v)*T});
 Object.assign(S,{t,fl,hp:t.map(q=>q?Infinity:0),seen:Array(W*H).fill(0),rooms,E:[[3.6,20],[3.6,23.2]].map(([u,v])=>({...foe('post',at_(u,v).x,at_(u,v).y,1,0,''),dir:0})),props:[{k:'depot',quiet:1,...at_(11,6.4)},{k:'ride',...at_(6.3,9)}],items:[],gate:0,valves:0,boss:0,tries:0,trg:0,gw:0,cleared:0,arena:[],camp:0,beats:null,dark:null,pit:0,hulk:null,said:{},st:M.st,lm:M.lm,train:null,falls:[],live:null,jobs:[]});
 for(let v=0;v<27;v++)for(let u=0;u<46;u++)S.seen[(TY0+v)*W+TX0+u]=1;
 const p=S.p;Object.assign(p,at_(4,7.2));for(const k of['shots','clouds','marks','booms','jets'])S[k]=[];quakes=[];backs=[];classOff()}

// ---- what stands in it: drawn with the people, so you can walk behind it ----
const DOUGH=['#8d8672','#a49c86','#5e594c'];
Object.assign(TALL,{
 // the counter: planks on top, corrugated steel in front, and everything Mags needs within reach
 cntr:{w:98,h:33,t:9,r:0,d(b){const k=CK.wood,s=CK.steel;b(INK,0,5,98,28);b(k[0],1,6,96,11);b(k[1],1,6,96,1);for(const x of[24,49,73])b(k[2],x,7,1,10);b(k[2],1,16,96,1);b(INK,1,17,96,1);
   for(let x=1;x<97;x+=6){b(s[0],x,18,6,12);b(s[1],x,18,1,12);b(s[3],x+4,18,2,12)}b('#7d3f2a',1,28,96,2);for(let x=3;x<96;x+=11)b('#8c4a2b',x,24+x%5,2,4);b(s[3],1,30,96,3);
   b(INK,11,8,15,7);b('#cfc6a8',12,8,6,6);b('#bdb393',19,8,6,6);for(let y=9;y<13;y+=2){b('#7a7360',13,y,4,1);b('#7a7360',20,y,4,1)} // the ledger
   b(INK,58,1,8,10);b('#cfcdc4',59,2,5,8);b('#ece8dc',59,2,5,1);b('#a3a093',63,3,1,6);b(INK,65,4,3,4);b('#cfcdc4',66,5,1,2);b('#2a2722',60,3,3,1); // her cup
   b(INK,78,9,14,5);b(s[0],79,10,12,3);b(INK,84,0,3,9);b(s[1],85,1,1,8);b(INK,77,2,16,3);b(CK.mustard[0],78,3,6,1);b(CK.mustard[0],87,3,5,1);b(INK,37,11,9,4);b(CK.clay[0],38,12,7,2)}},
 // the body shop: a polished plate to look at yourself in, faces on hooks, and every color there is
 rack_:{w:50,h:42,t:9,r:0,d(b){const s=CK.steel,k=CK.wood,face=(x,c,f)=>{b(INK,x-1,8,9,12);b(c[0],x,10,7,8);b(c[1],x,10,7,1);b(c[1],x,10,1,7);b(c[2],x+1,18,5,1);b(INK,x+3,7,1,3);f(x)};
   b(INK,20,3,30,4);b(k[0],21,4,28,2);b(k[1],21,4,28,1);for(const x of[21,46]){b(INK,x-1,4,5,38);b(k[0],x,5,3,36);b(k[1],x,5,1,36)}
   face(24,CK.bone,x=>{b(INK,x+3,12,1,5);b('#8f3a26',x+5,11,1,2)});face(33,CK.rust,x=>{b(INK,x+1,13,5,2);b(CK.rust[1],x-1,5,2,5);b(CK.rust[1],x+6,5,2,5)});face(42,CK.sea||CK.sick,x=>{b(INK,x+1,12,2,2);b(INK,x+4,12,2,2);b(INK,x+2,16,3,1)});
   b(INK,20,28,30,4);b(k[0],21,29,28,2);b(k[1],21,29,28,1);[['#6c2d28','#8f4038'],['#a37a30','#c99a45'],['#a9a79f','#cfcdc4'],['#3b4a63','#566a8c'],['#3e6663','#5a8a86']].forEach(([c,h],i)=>{const x=21+i*6;b(INK,x-1,21,6,8);b(s[0],x,22,4,6);b(s[1],x,22,1,6);b(c,x,22,4,3);b(h,x,22,4,1);b(c,x+1+i%2,25,1,2+i%3)});
   b(INK,24,33,20,8);b(s[3],25,34,18,6);b(s[0],25,34,18,1);b(CK.clay[0],27,32,7,3);b(CK.clay[1],27,32,7,1);b(INK,36,31,8,3);b(s[1],37,32,3,1);b(k[1],40,32,3,1);
   b(INK,0,0,21,42);b(s[0],1,1,19,40);b(s[1],1,1,19,1);b(s[1],1,1,1,40);b(s[3],19,2,1,39);b(s[2],1,40,19,1);b(INK,3,3,15,36);for(let y=0;y<34;y++)b(['#66716f','#59635f','#4c5552','#414946','#373e3b'][floor(y/7)],4,4+y,13,1);for(let y=0;y<34;y++){const x=15-floor(y*.62);if(x>3&&x<16)b('#8b9a96',x,4+y,1,1);if(x>0&&x+4<17&&x+4>3)b('#76837f',x+4,4+y,1,1)}for(const[x,y]of[[2,2],[18,2],[2,39],[18,39]])b(CK.bone[0],x,y,1,1)}},
 // a post for the lights
 post_:{w:26,h:50,t:9,r:0,d(b){const k=CK.wood,s=CK.steel;b(INK,11,2,5,48);b(k[0],12,3,3,46);b(k[1],12,3,1,46);b(k[3],14,14,1,35);b(INK,1,6,24,4);b(k[0],2,7,22,2);b(k[1],2,7,22,1);for(const x of[3,21]){b(INK,x-1,3,4,4);b(CK.bone[0],x,4,2,2)}b(s[1],11,22,5,1);b(s[1],11,36,5,1);b(INK,8,46,11,4);b(s[0],9,47,9,2);b('#8c7038',12,28,3,5);b('#5c4a24',12,30,3,1)}}});
const topOf=(u,v)=>[(TX0+u+.5)*T,(TY0+v+1)*T-5-46],POSTS=[[16,13],[28,13],[16,23],[28,23]],STRINGS=[[0,1,15],[2,3,15],[0,2,3],[1,3,3]];
const strung=(a,b,sag,step,f)=>{const n=max(1,ceil(hypot(b[0]-a[0],b[1]-a[1])/step));for(let i=0;i<=n;i++){const u=i/n;f(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u+sin(u*PI)*sag,i,n)}};
let bulbPic=null;const warmth=()=>bulbPic||(bulbPic=(c=>{const x=c.getContext('2d'),q=x.createRadialGradient(12,12,1,12,12,12);q.addColorStop(0,'rgba(246,215,154,.55)');q.addColorStop(.4,'rgba(224,165,82,.2)');q.addColorStop(1,'rgba(224,165,82,0)');x.fillStyle=q;x.fillRect(0,0,24,24);return c})(sheet(24,24)));
// over everybody's head: Pim's wire and its sockets, and the washing
const swing=(a,b,y)=>a[0]===b[0]?sin((y-a[1])/(b[1]-a[1])*PI)*(5+(still?0:sin(clock*.7)*1.2)):0;
const strings=(vis,f)=>{for(const[i,j,sag]of STRINGS){const a=topOf(...POSTS[i]),b=topOf(...POSTS[j]);if(vis((a[0]+b[0])/2,(a[1]+b[1])/2,190))f(a,b,sag,i*3+j)}};
// the bulbs themselves, on top of the light once there are fuses for them
function bulbs(vis){const t=tale();strings(vis,(a,b,sag,s)=>strung(a,b,sag,17,(x,y,k,n)=>{if(!k||k===n)return;x=round(x+swing(a,b,y));y=round(y);box(INK,x-1,y,3,2);if(!t.bulbs){box('#3a3d3c',x-1,y+2,3,3);box('#6b706c',x-1,y+2,1,2);return}const f=still||sin(clock*3+k*7+s)>-.985;box(f?GLOW[0]:GLOW[2],x-1,y+2,3,3);box(f?'#fff6dc':GLOW[1],x,y+2,1,2);if(f){g.globalCompositeOperation='lighter';g.drawImage(warmth(),x-12,y-8);g.globalCompositeOperation='source-over'}}))}
function townSky(vis){if(S.zone!==TOWN)return;strings(vis,(a,b,sag)=>{g.fillStyle=INK;g.globalAlpha=.8;strung(a,b,sag,1,(x,y)=>g.fillRect(round(x+swing(a,b,y)),round(y),1,1));g.globalAlpha=1});
 const a=[(TX0+13)*T,(TY0+11.6)*T],b=topOf(16,13);if(vis(a[0]+26,a[1],60)){box(CK.iron[1],a[0]-2,a[1]-1,3,3);g.fillStyle=INK;strung(a,b,7,1,(x,y)=>g.fillRect(round(x),round(y),1,1));[['#7d4a3c',9],['#8d8a7e',7],['#5d6b7a',10],['#a08a55',6]].forEach(([c,h],i)=>{const u=(i+.7)/4.4,x=round(a[0]+(b[0]-a[0])*u),y=round(a[1]+(b[1]-a[1])*u+sin(u*PI)*7),w=8,s=round(sin(clock*1.1+i)*(still?0:1));box(INK,x-1,y,w+2,h+1);box(c,x,y,w,h-2);box(c,x+s,y+h-2,w,2);box('rgba(0,0,0,.25)',x+w-2,y,2,h-1);box(CK.bone[0],x+1,y-1,1,2);box(CK.bone[0],x+w-2,y-1,1,2)})}}

// ---- the neighbours: whoever it is that lives behind the little doors. You only ever see them leaving ----
let mites=[];
const COATS=['#3b4148','#4a3b36','#54502f','#39443c','#5a4a52'];
const doorX=i=>(TX0+37)*T+7+i*9+(i*3)%2,DOORY=(TY0+3)*T+1; // the doors as pipew draws them
function mitesIn(){const n=min(5,litNow()),lit=[];for(let i=0;i<13;i++)if((i*5)%13<litNow())lit.push(i);mites=Array.from({length:n},(_,k)=>{const x=doorX(lit[k%lit.length]);return{home:x,x:x+rr(-14,14),y:DOORY+rr(9,30),tx:x,ty:DOORY+14,w:rr(0,3),c:COATS[k%5],in:0,small:k===3}})}
function mitesStep(dt){const p=S.p;for(const m of mites){const d=hypot(p.x-m.x,p.y-m.y);if(m.in>0){if(hypot(p.x-m.home,p.y-DOORY)>92)m.in-=dt;if(m.in<=0){m.x=m.home;m.y=DOORY+2;m.w=.4}continue}
  if(d<58&&!m.run){m.run=1;m.tx=m.home;m.ty=DOORY}
  const dx=m.tx-m.x,dy=m.ty-m.y,q=hypot(dx,dy);if(q>1.5){const v=m.run?62:9;m.x+=dx/q*min(q,v*dt);m.y+=dy/q*min(q,v*dt);m.g=(m.g||0)+dt*(m.run?16:6);continue}
  if(m.run){m.run=0;m.in=rr(2.5,6);continue}
  if((m.w-=dt)<0){m.w=rr(1,4);m.tx=m.home+rr(-26,26);m.ty=DOORY+rr(7,30)}}}
function drawMite(m){const x=round(m.x),y=round(m.y),h=m.small?3:4,s=m.g&&floor(m.g)%2;g.globalAlpha=.35;box('#000',x-1,y,3,1);g.globalAlpha=1;box(INK,x-1,y-h-1,3,h+1);box(m.c,x,y-h+1,1,h-1);box('#b98d72',x,y-h,1,1);if(s)box(INK,x-1,y,1,1);else box(INK,x+1,y,1,1)}

// everything of the village that has a place among the people
function townLayer(L,vis){cityLayer(L,vis);ZONES[S.zone].layer?.(L,vis);for(const e of folk)if(vis(e.x,e.y,60))L.push([e.y+(e.k==='mags'?-6:0),()=>drawFoe(e)]);if(S.zone!==TOWN)return;for(const m of mites)if(!(m.in>0)&&vis(m.x,m.y))L.push([m.y,()=>drawMite(m)]);
 const x=(TX0+21.5)*T,y=(TY0+18)*T-7;if(vis(x,y))L.push([y+3,()=>{for(let k=0;k<5;k++){const h=still?6:4+abs(sin(clock*(7+k)+k*2))*(k===2?9:6),X=x-6+k*3;box('#7a2a12',X,y-h,3,h);box('#f08a34',X,y-h*.7,2,h*.7);if(k%2===0)box(GLOW[0],X+1,y-h*.4,1,h*.4)}if(!still&&!paused&&random()<cutDt*2.2)puffs.push({x:x+rr(-4,4),y:y-12,vx:rr(-3,5),vy:-rr(10,20),t:0,l:rr(1.4,2.4),r:rr(1.5,3),c:'#4d4b44'});if(!still&&!paused&&random()<cutDt*3)parts.push({x:x+rr(-4,4),y:y+6,z:14,vx:rr(-9,9),vy:rr(-3,3),vz:rr(30,70),c:pick(['#f0a24a','#f08a34','#7a2a12']),s:1})}])}

// your reflection in Ansel's plate. The picture is made between frames, and again when you look different
let glass=null,glassOf='';
const glassAt=()=>spot(24.6,6);
function glassStep(){const m=glassAt(),p=S.p;if(abs(p.x-m.x)>30||p.y-m.y>52||p.y<m.y||glassOf===headOn)return;glass=mk(74,80);const d=rigDir,G=g;rigDir=0;try{bared(()=>rigPic(glass,1))}finally{rigDir=d;g=G}glassOf=headOn}
// x, y = the foot of the plate
function reflect(x,y){const p=S.p,dx=p.x-x,dy=p.y-y;if(!glass||glassOf!==headOn||dy<0)return;const a=min(1,(34-abs(dx))/12,(56-dy)/18);if(a<=0)return;g.save();g.beginPath();g.rect(x-6,y-38,13,34);g.clip();g.globalAlpha=a*.8;g.drawImage(glass,round(x-37+dx*.55),round(y-52-dy*.12));g.restore()}

// ---- coming and going ----
// what a stage is made of: put away while you are on the Landing, so you come back to the same holes in the same walls
const STAGE=['zone','t','fl','hp','seen','rooms','E','props','items','gate','valves','boss','tries','trg','gw','cleared','arena','door','dgo','shop','said','st','lm','train','falls','live','jobs','hid','pit','hulk','camp','beats','dark','crane'];
const inPen=p=>{const x=p.x/T-TX0,y=p.y/T-TY0;return x>2&&x<12&&y>18&&y<25};
// weapons stay down past the line
const truce=()=>S.zone===TOWN&&!inPen(S.p);
let penIn=false;
function penStep(){const p=S.p,i=S.zone===TOWN&&inPen(p);if(S.zone!==TOWN||i===penIn)return;penIn=i;if(i){p.fist=p.f0||0;p.f0=0}else{p.f0=p.fist||0;p.fist=1}p.sw=-1;stats();if(!i&&p.f0||i&&!p.fist)snd('gear')}
const wipeStage=()=>{for(const k of['shots','clouds','marks','booms','jets'])S[k]=[];quakes=[];backs=[];classOff()};
function toTown(stash){const p=S.p,t=tale();S.away=stash?Object.fromEntries(STAGE.map(k=>[k,S[k]])):null;t.visits++;if(turnt(t)){t.lit0??=t.lights||0;t.nights=(t.nights||0)+1}if(!t.open&&t.said.h4&&won(t)>2)t.open=1;if(t.green)t.green=min(3,t.green+(t.visits>1?1:0));buildTown();S.shop=null;S.hid=null;p.f0=p.fist||0;p.fist=1;penIn=false;p.kits=max(p.kits,D.kits);p.hp=D.hp;p.pr=D.pr;stats();enterZone();save()}
function leaveTown(){const p=S.p;if(!penIn)p.fist=p.f0||0;p.f0=0;if(S.away){Object.assign(S,S.away);S.away=null;S.hp=S.hp.map((h,i)=>S.t[i]===HULL||S.t[i]===GATE?Infinity:h??0);const m=mid(home());p.x=m.x;p.y=m.y+14;S.E=S.E.filter(e=>!e.dead);wipeStage()}else{const n=S.next||{z:WAY[0]};if(n.up)S.tier++;S.zone=n.z;S.next=null;buildZone()}stats();enterZone();save()}
// the lever at the edge of the platform
function drawRide(x,y){shadow(x,y+7,18);box(INK,x-8,y-13,16,21);box('#8d8c7e',x-7,y-12,14,2);box('#6f7065',x-7,y-10,14,13);box('#4c4e45',x-7,y+3,14,4);box('#93793d',x-7,y+1,14,2);for(let k=0;k<14;k+=4)box(INK,x-7+k,y+1,2,2);box(INK,x-2,y-10,4,10);const u=still?0:sin(clock*1.6)*.6;box(CK.bone[1],x-1,round(y-17+u),2,9);box(INK,x-3,round(y-20+u),6,5);box('#c26a2c',x-2,round(y-19+u),4,3);box('#e8b45a',x+3,y-8,2,2)}
// the big map: the hall alone, with a name and a word on everybody. Oda's goes over the dot, there is no room beside Halden's
const TMAP={x:TX0,y:TY0-1.5,w:44,h:27.5,s:14};
const folkAt=()=>Object.entries(SPOTS).filter(([k])=>k==='oda'||folk.some(e=>e.k===k)).map(([k,s])=>{const e=folk.find(q=>q.k===k),q=e||spot(s.u,s.v);return[q.x,q.y,k]});
function townMap(c){const M=TMAP,s=M.s;drawMap(c,s,-M.x,-M.y,1);c.imageSmoothingEnabled=false;for(const[x,y,k]of folkAt()){const a=glyphPic(FOLK[k].name,'#e8b45a'),b=glyphPic(DEALS[k].sign,'#e6e0cc'),X=(x/T-M.x)*s,Y=(y/T-M.y)*s,Z=2,put_=(p,y)=>c.drawImage(p,clamp(round(X-p.width*Z/2),2,c.canvas.width-p.width*Z-2),y,p.width*Z,p.height*Z);const up=k!=='oda'&&Y+58<c.canvas.height;c.fillStyle='rgba(11,12,8,.72)';const w=max(a.width,b.width)*Z+8,x0=clamp(round(X-w/2),0,c.canvas.width-w),y0=round(up?Y+(k==='ansel'?30:9):Y-51);c.fillRect(x0,y0,w,42);put_(a,y0+3);put_(b,y0+21)}}
// on top of the light: bulbs that are lit, and who has something to say
function townTop(vis){if(S.zone!==TOWN)return;bulbs(vis);for(const e of folk)if(e.st!=='idle'&&!e.pet&&vis(e.x,e.y))bubble(e);const q=spot(SPOTS.oda.u,SPOTS.oda.v);if(vis(q.x,q.y))signOver('oda',q.x,q.y-26)}
