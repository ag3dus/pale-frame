// ===== THE CITY: the last stage. Streets, low buildings, and everybody who lives there =====
// Everything here was built at the size of the people in it. You were not.
ZONES[3]={name:'Concession Nine',job:'The lights are on and the trains run. Nobody outside has heard from it in years.',amb:'#0d1016',dark:.6,
 floor:['#4b4c49','#50514d','#454643'],joint:'#33342f',hi:'#5d5e58',ground:['#3b3c39','#42433f','#343531'],rock:['#6b6a63','#838178','#3f3e39'],panel:['#8d8b80','#a6a397','#52504a','#73716a'],accent:'#8a7038',
 // first = who stands about in the first streets, before it gets bad
 first:{welder:3,riveter:2,longblade:2,headsman:1,hound:1,drag:2,crawler:2,bloom:1},
 foes:{drag:4,crawler:4,neck:4,twoup:3,sac:3,bloom:3,pillar:2,longblade:1,headsman:1,mower:1,conductor:1},boss:'chair'};
LOOKS[3]={room:'slab',open:'road',rock:'roofs'};LAMPC[3]='196,212,186';
Object.assign(LAMPK,{lantern:{r:104},shopfront:{r:58,c:'238,196,120'}});
const HOUSE=18;MAT[HOUSE]={hp:.9};SEEOVER.add(HOUSE); // you look right over the roofs
Object.assign(FL,{ROAD:19,WALK:20,LOT:21,PARK:22});
// the streets: where they run and how wide they are, in tiles. Everything between them is a block
const GRIDX=[15,31,47,63,79,95,111,127,143],GRIDY=[10,47],LANES=4,AVE={y:30,h:5},CITYX=END.x-1; // CITYX = where the streets end

// ---- floors ----
Object.assign(TEXTURES,{
 road(){const a=grain(201,32),b=grain(202,4),d=grain(203,16);return weave(['#26272a','#2d2e31','#343538','#3b3c3e','#434443'],(x,y)=>[b(x,y)*.3+a(x,y)*.08,a(x,y)*.4+(b(x,y)-.5)*.42+d(x,y)*.3+.14],1.3)},
 // paving, laid by somebody with small hands
 walk(){const a=grain(211,32),b=grain(212,4);return weave(['#4a4a45','#585852','#64645c','#6f6e66','#7a7970'],(x,y)=>{const i=(x+((y>>2)&1)*2)>>2,j=y>>2,e=((x+((y>>2)&1)*2)&3)===3||(y&3)===3,t=rnd(i,j,213);return e?[.42,.3+a(x,y)*.12]:[.5+(t-.5)*.06,.4+(t-.5)*.12+a(x,y)*.34+(b(x,y)-.5)*.12]},.8)},
 // what a house is standing on, once it is not standing any more
 rubble(){const s=stones(221,8),q=stones(222,4),b=grain(223,16);return weave(['#2b2a27','#34332f','#3f3d39','#4a4842','#55524a','#615e54'],(x,y)=>{const[h,t]=s(x,y),[u,v]=q(x,y);return[h*.7+u*.3,h<.16?.06:.16+t*.4+h*.18+v*.14+(b(x,y)-.5)*.2]},1.3)},
 lawn(){const a=grain(231,16),b=grain(232,4),d=grain(233,32);return weave(['#2a2c22','#34372a','#3f4232','#4a4c3a','#585742'],(x,y)=>[b(x,y)*.5+a(x,y)*.3,a(x,y)*.36+(b(x,y)-.5)*.4+d(x,y)*.42+.08],1.5)},
 // house against house as far as you can see, from above
 roofs(){const b=grain(241,4),P_=[];for(let j=0;j<8;j++)for(let i=0;i<8;i++)P_.push(rnd(i,j,242));
  return weave(['#1b1b1a','#2f2f2c','#403f3a','#504e48','#625f57','#767268'],(x,y)=>{const j=y>>4,o=(j&1)*8,X=(x+o)%TX,i=X>>4,u=X&15,v=y&15,t=P_[j*8+i],n=t<.4;if(u===15||v===15)return[0,.02];const w=n?0:t>.7?7:0,lid=w&&u<w?t*.7:t,k=min(u,14-u,v,14-v);
   if(v>10&&!(k<1))return[.35,(u&1)&&(v&1)?rnd(x>>1,y>>1,243)<.4?.86:.1:.24];return[.5+(k<1?.16:0)+(rnd(i*3+(u>>2),j*3+(v>>2),244)<.14?.2:0),.38+(lid-.5)*.44+(k<1?.12:0)+(b(x,y)-.5)*.1]},1.7)}});
// which way a piece of street runs, and what is painted on it
function streetPaint(q,x,y){const vi=GRIDX.findIndex(a=>x>=a&&x<a+LANES),av=y>=AVE.y&&y<AVE.y+AVE.h,hi=av?9:GRIDY.findIndex(b=>y>=b&&y<b+LANES),V=vi>=0,H=hi>=0,W_='#a3a08f',worn=(a,b)=>rnd(x*16+a,y*16+b,251)>.16,dot=(c,a,b,w,h)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(worn(a+i,b+j))q(c,a+i,b+j,1,1)};
 if(V&&H){if((x+y*3)%23===5){q('#1c1d1e',5,5,6,5);q('#4c4d4b',6,6,4,3,0,-.3)}return}
 const near=(X,Y)=>flAt(X,Y)===FL.ROAD&&GRIDX.some(a=>X>=a&&X<a+LANES)&&(Y>=AVE.y&&Y<AVE.y+AVE.h||GRIDY.some(b=>Y>=b&&Y<b+LANES));
 if(V){const u=x-GRIDX[vi];if(near(x,y+1)||near(x,y-1)){for(let k=1;k<16;k+=4)dot(W_,k,4,2,8);return}if(u===1)dot('#a08a4c',15,0,1,16);if(u===2)dot('#a08a4c',1,0,1,16);if(u===0)dot(W_,2,0,1,y%2?7:0);if(u===3)dot(W_,13,0,1,y%2?7:0)}
 else if(H){const b0=av?AVE.y:GRIDY[hi],n=av?AVE.h:LANES,u=y-b0;if(near(x+1,y)||near(x-1,y)){for(let k=1;k<16;k+=4)dot(W_,4,k,8,2);return}if(av){if(u===2){q('#4a4a45',0,5,16,6,0,0);q('#6f6e66',0,5,16,1,0,-.5);q('#23231f',0,11,16,1,0,.6);if(x%3===0)q('#3f4a35',4,6,7,4,0,-.2)}else if(u===1||u===3)dot(W_,x%2?3:0,u===1?1:14,8,1)}else{if(u===1)dot('#a08a4c',0,15,16,1);if(u===2)dot('#a08a4c',0,1,16,1);if(u===0||u===3)dot(W_,0,u?13:2,x%2?7:0,1)}}}
// the kerb: a bright edge, and the drop to the road below it
function cityFloor(c,n,x,y,X,Y,f,put,q){if(f===FL.ROAD){put('road');streetPaint(q,x,y);if(rnd(x,y,252)<.05){q('#1f2022',3,6,9,5);q('#2a2b2d',3,6,9,1)}}
 else if(f===FL.WALK){put('walk');for(const[i,j,a,b,w,h]of[[-1,0,0,0,1,16],[1,0,15,0,1,16],[0,-1,0,0,16,1],[0,1,0,14,16,2]])if(flAt(x+i,y+j)===FL.ROAD){q('#8a887d',a,b,w,h>9?16:1,i*.5,j*.5);if(j>0)q('#262723',0,15,16,1,0,.8)}if(rnd(x,y,253)<.06){q('#23241f',6,6,4,3);q('#5b5b54',6,6,4,1)}}
 else if(f===FL.LOT)put('rubble');else{put('lawn');if(rnd(x,y,254)<.2)for(let k=0;k<4;k++)q('#5f5c44',3+k*3,8-(k%2)*3,1,3)}}

// ---- the houses. Three pixels to a floor. The tallest reaches you to the shoulder ----
const LITW=['#f4d592','#e3b264','#cfe0cf'];
function houseArt(P,w,h,v){const K_=[CK.cream,CK.slate,CK.steel,CK.clay,CK.blue,CK.dark,CK.olive][v%7],r=s=>rnd(v,s,w+h*3),tall=h>=48?21+floor(r(1)*10):h>=32?13+floor(r(1)*5):8,lid=h-tall,B=v%3; // B: how the windows sit
 P.slab(0,0,w,lid,tall,K_);
 // the roof: a rim, and what is on it
 P.q(K_[3],3,3,w-6,lid-5,0,0);P.q(K_[2],3,3,w-6,1,0,.5);P.q(K_[2],3,3,1,lid-5,.5,0);for(let k=0;k<w*lid/90;k++)P.q(r(k+20)<.5?K_[0]:K_[2],4+floor(r(k+30)*(w-11)),4+floor(r(k+40)*max(1,lid-8)),2+floor(r(k+50)*3),1);
 if(lid>9)for(let k=0;k<1+floor(w/26);k++){const x=4+floor(r(k+3)*(w-16)),y=2+floor(r(k+7)*max(1,lid-11)),t=floor(r(k+11)*4);if(t===0)P.slab(x,y,8,4,4,CK.steel);else if(t===1)P.drum(x,y-1,7,9,CK.clay);else if(t===2){P.q(INK,x,y,9,6);P.q(CK.iron[0],x+1,y+1,3,4,0,0);P.q(CK.iron[1],x+5,y+1,3,4,0,0);P.q(INK,x+2,y+2,1,2);P.q(INK,x+6,y+2,1,2)}else{P.q(INK,x+3,y-1,1,8);P.q(INK,x+1,y+1,5,1);P.q('#b5473a',x+3,y-1,1,1)}}
 // the front: floors of windows, more than half of them awake
 const y0=lid+2,n=floor((tall-5)/3);for(let j=0;j<n;j++)for(let x=2;x<w-3;x+=B===1?4:3){if(B===2&&x%12>8)continue;const u=rnd(x+v*7,j,255),on=u<.52,y=y0+j*3,wd=B===1?3:2;P.q(on?LITW[u<.3?0:u<.46?1:2]:'#191c1f',x,y,wd,1,0,.3);P.q(on?'#8f6a3a':'#2a2e30',x,y+1,wd,1)}
 // the ground floor: shops, and the door
 const s=['#9a3b2c','#4d6e66','#93793d','#56636e'][floor(r(60)*4)];for(let x=2;x<w-6;x+=9){const on=rnd(x,v,256)<.6;P.q(INK,x,h-4,8,3);P.q(on?'#f1cd86':'#23262a',x+1,h-3,6,2,0,.4);P.q(rnd(x,v,257)<.6?s:K_[1],x,h-5,8,1,0,.2)}P.q(INK,floor(w/2)-1,h-4,3,3);
 if(v%5===1&&h>=48){const x=w-7;P.q(INK,x,lid+1,5,min(14,tall-8));for(let j=0;j<min(12,tall-10);j+=3)P.q(s==='#4d6e66'?'#9fd6c6':'#e9886a',x+1,lid+2+j,3,2,0,.2)}
 if(v%4===2)P.run(4,lid+1,min(12,tall-4));P.wear(floor(w/10),2,2,w-4,lid)}
for(const[w,h]of[[1,1],[2,2],[3,2],[4,2],[2,3],[3,3],[4,3],[5,3]])BUILT['b'+w+h]={w,h,m:HOUSE,d(P,v){houseArt(P,w*T,h*T,v)}};
Object.assign(BUILT,{
 // where the queue goes in. No windows, one wide door, and it is the best lit wall in the street
 intake:{w:6,h:4,m:HOUSE,d(P,v){const k=['#a3a195','#bdbbae','#5f5d55','#84827a'];P.slab(0,0,96,34,30,k);P.q(k[3],3,3,90,28,0,0);for(let x=8;x<90;x+=20){P.slab(x,8,12,9,5,CK.steel);P.q(INK,x+3,11,6,3)}for(const x of[14,78])P.tube(x,0,5,34,CK.dark);
   for(let x=0;x<96;x+=12)P.q(k[2],x,35,1,28);P.q(k[1],1,36,94,1);P.q(INK,34,46,28,17);P.q('#f3ead0',36,48,24,15,0,.3);P.q('#fffbea',40,50,16,13,0,.2);P.q('#c9b98c',36,62,24,1);P.haz(30,44,36,2);P.word('09',10,42,'#4b4a43',.9);P.word('IN',70,42,'#4b4a43',.9)}},
 gasometer:{w:3,h:3,m:HOUSE,d(P,v){P.drum(2,4,44,42,CK[['clay','sick','rust'][v%3]]);for(let y=22;y<44;y+=7)P.q(INK,3,y,42,1);for(let x=4;x<46;x+=7){P.q(INK,x,8,1,38);P.q(CK.steel[1],x+1,8,1,36,-.4,0)}P.run(12,20,18);P.run(33,18,22)}},
 stall:{w:1,h:1,m:HOUSE,d(P,v){const s=[['#8f3a2c','#b9b19a'],['#4d6e66','#b9b19a'],['#93793d','#5a564b']][v%3];P.q(INK,1,3,14,12);for(let x=0;x<12;x+=2)P.q(s[x%4?1:0],2+x,4,2,5,0,-.3);P.q('#f1cd86',2,10,12,2,0,.4);P.q(CK.wood[0],2,12,12,2,0,.7)}},
 tree:{w:1,h:1,m:HOUSE,d(P,v){const c=v%3?['#3d422f','#4e5439','#2a2d20']:['#5a4a35','#6f5d42','#3a2f22'];for(let j=0;j<13;j++)for(let i=0;i<14;i++){const d=hypot(i-6.5,j-5.5)+rnd(i>>1,j>>1,v)*2.4;if(d<7)P.q(d>6?INK:rnd(i,j,v+9)<.3?c[1]:j<5?c[0]:c[2],1+i,j,1,1,(i-6)/8,(j-6)/8)}P.q(INK,7,12,2,4)}},
 statue:{w:2,h:2,m:HOUSE,d(P,v){P.slab(3,18,26,8,6,CK.steel);P.slab(8,14,16,7,5,CK.steel);P.q(INK,12,0,8,17);P.q('#8a8779',13,1,6,15,-.2,.4);P.q('#b3b0a2',13,1,2,13,-.6,.2);P.q(INK,14,4,4,1);P.q(INK,9,6,3,9);P.q('#7c796d',10,7,1,7);P.q(INK,20,6,3,9);P.q('#5c5a51',21,7,1,7)}}});

// ---- the plan of it ----
// One avenue runs the whole length. The streets, the blocks, and what each block is: first a few houses, then the square where people queue, then a whole quarter, then the big square
function layCity(M){levelKit(M);const X1=END.x-1;M.pave(1,1,W-2,H-2,FL.WALK);M.hold(1,1,X1,H-2);M.hold(AR.x-3,AR.y-1,AR.w+4,AR.h+2);M.hold(END.x-1,END.y-1,END.w+4,END.h+2);
 for(let y=1;y<H-3;y+=9)for(let x=X1+1;x<W-2;x+=8)terrace(M,x,y,7,8);for(let i=0;i<W*H;i++)M.un(i);
 for(const x of GRIDX)M.pave(x,2,LANES,H-5,FL.ROAD);for(const y of GRIDY)M.pave(2,y,X1-2,LANES,FL.ROAD);terrace(M,2,H-3,X1-2,2);M.pave(DEP.x+DEP.w,AVE.y,X1-DEP.x-DEP.w,AVE.h,FL.ROAD);
 const d=M.shelter(DEP,[[DEP.w-1,3,1,4]]);
 const cols=[[2,13],...GRIDX.slice(0,-1).map(x=>[x+LANES,12]),[GRIDX.at(-1)+LANES,X1-GRIDX.at(-1)-LANES]],rows=[[2,8],[14,15],[35,12],[51,9]],B=[];rows.forEach(([y,h],j)=>cols.forEach(([x,w],i)=>B.push({x,y:i||j!==2?y:39,w,h:i?h:[8,11,8,9][j],i,j})));
 // the big square is four blocks and the streets between them
 const Q={x:cols[7][0],y:14,w:28,h:33};for(const b of B)if(b.x>=Q.x&&b.x<Q.x+Q.w&&(b.j===1||b.j===2))b.th='out';M.pave(Q.x-1,Q.y,Q.w+2,Q.h,FL.HALL);
 const take=(th,f)=>{const b=pick(B.filter(b=>!b.th&&b.w>10&&f(b)));if(b)b.th=th;return b},near=(a,b)=>q=>q.i>=a&&q.i<=b;
 const in_=take('intake',b=>b.i===3&&b.j===1);take('square',b=>b.i===4&&b.j===1);take('works',near(1,2));take('works',b=>b.i===6&&b.h>8);take('works',b=>b.i===8&&b.j===3);take('den',b=>b.i>=5&&b.i<=6&&b.j===3);
 take('park',b=>b.i===5&&b.h>8);take('park',near(2,2));take('lot',near(4,6));take('lot',near(1,3));take('square',b=>b.i===6&&b.h>8);
 M.beat('hall','Arrivals',15,2,32,H-5);M.beat('set','The Queue',cols[3][0]-4,2,32,H-5);M.beat('roam','Low Town',cols[5][0]-4,2,Q.x-cols[5][0]+3,H-5);M.beat('arena','Assembly Square',Q.x-1,Q.y,Q.w+2,Q.h);M.beat('hall','Terminus',Q.x+Q.w+1,2,X1-Q.x-Q.w,H-5);
 for(const b of B){if(b.th==='out')continue;b.th||='houses';const{x,y,w,h}=b,X=x+1,Y=y+1,w2=w-2,h2=h-2;
  if(b.th==='houses')terrace(M,X,Y,w2,h2);
  else if(b.th==='works'){M.floor(X,Y,w2,h2,FL.LOT);terrace(M,X,Y,3,h2);terrace(M,X+w2-2,Y,2,h2);if(h2>7)M.put('gasometer',X+4,Y);M.some('trafo',{x:X+3,y:Y-1,w:w2-5,h:h2},2);M.lm.push({k:'lantern',x:X+4,y:Y+h2-2})}
  else if(b.th==='den'){M.floor(X,Y,w2,h2,FL.LOT);M.some('crateL',{x:X-1,y:Y-1,w:w2+2,h:h2+2},2);M.lm.push({k:'lantern',x:X+1,y:Y+1},{k:'lantern',x:X+w2-2,y:Y+1});M.find('cache',X+floor(w2/2),Y+h2-2)}
  else if(b.th==='intake'){M.floor(X,Y,w2,h2,FL.WALK);M.put('intake',X+floor(w2/2)-3,Y,0);b.door=[(X+floor(w2/2))*T,(Y+4)*T];terrace(M,X,Y,2,h2-2);terrace(M,X+w2-2,Y,2,h2-2);M.lm.push({k:'lantern',x:X+floor(w2/2)-1,y:Y+4},{k:'shopfront',x:X+floor(w2/2),y:Y+4})}
  else if(b.th==='square'){M.floor(X,Y,w2,h2,FL.HALL);M.put('statue',X+floor(w2/2)-1,Y+floor(h2/2)-1);for(const[a,c]of[[0,0],[w2-1,0],[0,h2-1],[w2-1,h2-1]])M.put('tree',X+a,Y+c);for(let k=0;k<6;k++)M.put('stall',X+1+ri(0,w2-3),Y+(k%2?1:h2-2),ri(0,9));M.lm.push({k:'lantern',x:X+2,y:Y+floor(h2/2)},{k:'lantern',x:X+w2-3,y:Y+floor(h2/2)})}
  else if(b.th==='park'){M.floor(X,Y,w2,h2,FL.PARK);M.each(X,Y+floor(h2/2),w2,1,(i,j,n)=>M.fl[n]=FL.WALK);M.hold(X,Y+floor(h2/2),w2,1);for(let k=0;k<11;k++)M.put('tree',X+ri(0,w2-1),Y+ri(0,h2-1),ri(0,9));M.lm.push({k:'lantern',x:X+floor(w2/2),y:Y+floor(h2/2)})}
  else if(b.th==='lot'){M.floor(X,Y,w2,h2,FL.ROAD);terrace(M,X,Y,w2,2)}
  const side=b.w<8||b.j===0||b.j===3;M.add(b.th==='den'?'den':side?'side':'room',x,y,w,h,b.th);if(b.th==='works'||b.th==='park'||b.th==='lot'&&side)M.find(b.th==='works'?'chest':'keep',X+floor(w2/2)+1,Y+h2-2)}
 for(const[k,b]of[['keep',in_],['plate',pick(B.filter(b=>b.i===6&&b.th==='houses'))||B[0]],['keep',pick(B.filter(b=>b.i===9))||B[1]],['keep',pick(B.filter(b=>b.i===2&&b.j===0))||B[2]],['keep',pick(B.filter(b=>b.i===5&&b.j===0))||B[3]],['plate',pick(B.filter(b=>b.i===3&&b.j===3))||B[4]]])M.find(k,b.x+b.w-1,b.y+b.h-1);
 // the big square: trees round the edge, a statue twice the size of the others, stalls that are still open
 const mx=Q.x+floor(Q.w/2),my=Q.y+floor(Q.h/2);for(let x=Q.x+2;x<Q.x+Q.w-1;x+=4)for(const y of[Q.y+1,Q.y+Q.h-2])if(abs(x-mx)>2)M.put('tree',x,y,ri(0,9));M.put('statue',mx-1,my-1);M.hold(mx-9,my-6,18,12);for(let k=0;k<12;k++)M.put('stall',Q.x+3+ri(0,Q.w-6),Q.y+(k%2?4:Q.h-5),ri(0,9));
 for(const[a,c]of[[3,6],[Q.w-4,6],[3,Q.h-7],[Q.w-4,Q.h-7],[floor(Q.w/2)-6,floor(Q.h/2)],[floor(Q.w/2)+5,floor(Q.h/2)]])M.lm.push({k:'lantern',x:Q.x+a,y:Q.y+c});M.add('arena',Q.x,Q.y,Q.w,Q.h,'plaza');M.find('cache',mx,my+3);
 // a lamp on two corners of every crossing
 for(const x of GRIDX)for(const y of[...GRIDY,AVE.y])if(!(x>Q.x&&x<Q.x+Q.w&&y===AVE.y))M.lm.push({k:'lantern',x:x-1,y:y-1},{k:'lantern',x:x+LANES,y:y+(y===AVE.y?AVE.h:LANES)});
 for(let x=24;x<X1;x+=16)if(x<Q.x-2||x>Q.x+Q.w)M.lm.push({k:'lantern',x,y:AVE.y-1});
 M.shelter(END,[[0,3,1,4],[END.w-1,3,1,4]]);M.lane([[END.x+END.w-1,HALF],[AR.x-1,HALF]],4,FL.ROAD);M.hold(X1-3,AVE.y,5,AVE.h)}
// fill a plot with houses: rows with an alley between them, no two neighbours the same
function terrace(M,x,y,w,h){let Y=y,last=-1;while(h-(Y-y)>=1){const left=h-(Y-y),H_=left>=3&&left!==5?3:left>=2?2:1;let X=x;while(X<x+w){const room=x+w-X,ks=(H_===3?[2,3,4,5]:H_===2?[2,3,4]:[1]).filter(k=>k<=room&&room-k!==1||k===room);if(!ks.length||random()<.05){X++;continue}let k=pick(ks);let v=ri(0,69);while(v%7===last)v=ri(0,69);last=v%7;if(random()<.93)M.put('b'+k+H_,X,Y,v);X+=k+(random()<.25?1:0)}Y+=H_+1}}
LAYOUTS[3]=layCity;
SQUADS.push({z:[3],who:['twinblade','headsman','hound']},{z:[3],who:['longblade','riveter','longblade']},{z:[3],who:['mower','mule','hound']});

// ===== what goes on in it. None of this is saved: whoever is out there now is out there now =====
const PEOPLE={n:1700,see:84,walk:9,run:[17,38],calm:2.6,trip:.07,down:1.1}; // how many, how near you have to be before they run, how fast they walk and run (pixels a second), how long until they stop, how often they fall, for how long
const MOTOR={n:70,v:[34,52],see:78,run:92};
const COAT=['#6d7a88','#93786a','#a39a63','#6f8a7a','#a18796','#b8a283','#bd6a54','#7a9db0'],HIDE=['#dcae90','#a97c5e','#ecc9ae','#8a6248'],HAIR=['#1c1916','#3a2a1c','#6b5a44','#23201f'];
let crowd=[],cars=[],downs=[],yelpT=0,squishT=0,wadeT=0,flats=0;
const lawful=(x,y)=>{const f=flAt(floor(x/T),floor(y/T));return!solid(floor(x/T),floor(y/T))&&(f===FL.WALK||f===FL.HALL||f===FL.PARK||f===FL.LOT)},open_=(x,y)=>!solid(floor(x/T),floor(y/T));
const somebody=(x,y,st='walk')=>({x,y,st,a:floor(random()*4)*PI/2,t:rr(0,2),g:random()*4,c:pick(COAT),s:pick(HIDE),h:pick(HAIR),v:rr(...PEOPLE.run),small:random()<.14});
function cityIn(){crowd=[];cars=[];downs=[];if(S.zone!==3)return;const spots=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(lawful(x*T+8,y*T+8)&&!(S.fl[y*W+x]===FL.LOT)&&(x<CITYX||random()<.3))spots.push([x,y]);
 for(let k=0;k<PEOPLE.n&&spots.length;){const[x,y]=pick(spots);for(let n=random()<.4?1:2+floor(random()*4);n--;k++){const a=x*T+rr(-3,19),b=y*T+rr(-3,19);crowd.push(lawful(a,b)?somebody(a,b):somebody(x*T+8,y*T+8))}}
 // the queue: along the wall, out of the square and round the corner. They do not look up
 const q=S.st.find(s=>s.k==='intake');if(q&&at(q.x,q.y)===HOUSE){let x=(q.x+3)*T+4,y=(q.y+4)*T+5;for(let k=0;k<26;k++){if(open_(x,y))crowd.push({...somebody(x+rr(-.6,.6),y+rr(-.6,.6),'queue'),a:-PI/2,k});if(k<5)y+=6;else x+=k<16?6:0;if(k>=16)y+=6}}
 for(let k=0;k<MOTOR.n;k++)carIn(k)}
// a car gets a street, a side of it and a color. Everybody keeps to the right
const CARK=[{k:'car',l:12,w:7},{k:'car',l:12,w:7},{k:'car',l:12,w:7},{k:'van',l:14,w:8},{k:'bus',l:24,w:9},{k:'truck',l:20,w:9}],PAINT_=['#6b7378','#8a8578','#7a3b2e','#3d4a52','#5b5f47','#a39d8e','#8a7038'];
function carIn(k,c={}){const v=random()<.45,K_=pick(CARK),back=random()<.5;if(v){const x0=pick(GRIDX);c.d=back?3:1;c.x=(x0+(back?3:1))*T;c.y=rr(3,H-4)*T}else{const r=pick([...GRIDY,AVE.y]),av=r===AVE.y;c.d=back?2:0;c.y=(r+(back?1:av?4:3))*T;c.x=rr(av?17:3,CITYX-1)*T}
 const p=S.p;if(hypot(c.x-p.x,c.y-p.y)<(k<0?340:60)||cars.some(o=>o.on&&hypot(o.x-c.x,o.y-c.y)<30)||solid(floor(c.x/T),floor(c.y/T))||flAt(floor(c.x/T),floor(c.y/T))!==FL.ROAD)return;cars.push({...c,...K_,v:0,m:rr(...MOTOR.v),c:pick(PAINT_),t:0,on:1})}
const HEAD_=[[1,0],[0,1],[-1,0],[0,-1]];
// ---- fear ----
// everything that could step on somebody: you, and whatever else is awake and heavy
const feet=()=>{const p=S.p,L=p.over||p.jump>0?[]:[{x:p.x,y:p.y+3,rx:p.dash>0?13:11,ry:p.dash>0?8:7,see:PEOPLE.see+(p.dash>0?30:0),me:1}];for(const e of S.E)if(!e.dead&&e.st!=='idle'&&e.st!=='under'&&!FOES[e.k].fly&&!FOES[e.k].piece&&abs(e.x-p.x)<330&&abs(e.y-p.y)<230){const r=FOES[e.k].r;L.push({x:e.x,y:e.y+3,rx:r+3,ry:r*.7+1.5,see:54+r*3})}return L};
function squish(o,by){o.st='gone';if(by){S.trod=(S.trod||0)+1;const k='trod'+S.trod;if(RADIO[k])say(k)}const x=o.x,y=o.y;fx.blood(x,y,random()*6.3,4,3);if(pools.length<34)fx.pool(x,y,rr(2,3.4));redden(x,y);if(clock>squishT){squishT=clock+.07;snd('squish')}}
function redden(x,y){const w=1+floor(random()*3);jg.globalAlpha=.8;jg.fillStyle=pick(['#4a0f0d','#5e1512','#360b0a']);jg.fillRect(round(x)-w,round(y)-1,w*2+1,2);jg.fillRect(round(x)-1,round(y)-2,2,4);jg.globalAlpha=1}
function flatten(c,by){c.on=0;c.st='flat';flats++;snd('crunch_');fx.bits(c.x,c.y,[c.c,'#a9a89c','#23262a'],7);fx.dust(c.x,c.y,3);if(by)fx.shake(1.1);S.p.smashed+=by?1:0;layDown({im:carPic(c,1),x:c.x,y:c.y,r:rr(-.12,.12)});if(random()<.3){fx.blast(c.x,c.y,9);fx.smoke(c.x,c.y-3)}if(random()<.7)redden(c.x+rr(-3,3),c.y+rr(-2,2))}
// a blow that reaches the floor
function cityHit(x,y,r){if(S.zone!==3)return;for(const o of crowd)if(o.st!=='gone'&&hypot(o.x-x,(o.y-y)*1.2)<r+2)squish(o,1);for(const c of cars)if(c.on&&hypot(c.x-x,c.y-y)<r+5)flatten(c,1)}
let close_=[]; // everybody near enough to matter this tick
function crowdStep(dt,F){const p=S.p;let near_=0;close_=[];for(const o of crowd){if(o.st==='gone')continue;const dx0=o.x-p.x,dy0=o.y-p.y;if(abs(dx0)>300||abs(dy0)>210)continue;close_.push(o);o.t-=dt;
  let fx0=0,fy0=0,scare=0;for(const f of F){const dx=o.x-f.x,dy=o.y-f.y;if((dx/f.rx)**2+(dy/f.ry)**2<1){squish(o,f.me);break}const d=hypot(dx,dy);if(d<f.see){const w=1-d/f.see;fx0+=dx/max(1,d)*w;fy0+=dy/max(1,d)*w;scare=max(scare,w)}}
  if(o.st==='gone')continue;if(o.st==='queue'){if(o.t<0){o.t=rr(2,7);o.look=random()<.12}continue}
  if(scare>.02&&o.st!=='down'){if(o.st==='froze'){if(o.t<0)o.st='flee';continue}if(o.st!=='flee'){if(o.st!=='froze'&&random()<.24&&scare<.7){o.st='froze';o.t=rr(.9,2.6);continue}o.st='flee';if(random()<.3&&clock>yelpT){yelpT=clock+rr(.12,.4);snd('yelp')}}o.calm=PEOPLE.calm;o.a=atan2(fy0,fx0)+sin(o.x*.31+clock*1.7)*.5}
  if(o.st==='down'){if(o.t<0){o.st='flee';o.calm=PEOPLE.calm}continue}
  if(o.st==='flee'){near_++;o.g+=dt*15;if((o.calm-=dt)<0){o.st='walk';o.a=round(o.a/(PI/2))*PI/2;o.t=1;continue}if(random()<PEOPLE.trip*dt*4){o.st='down';o.t=PEOPLE.down;continue}
   const v=o.v*(o.small?.8:1)*dt;let go=0;for(const q of[0,.5,-.5,1.1,-1.1,1.8,-1.8]){const c=cos(o.a+q),s=sin(o.a+q);if(open_(o.x+c*5,o.y+s*5)){o.x+=c*v;o.y+=s*v*.85;o.f=c<0;go=1;break}}
   // into the nearest door
   if(random()<dt*.9&&at(floor(o.x/T),floor((o.y-6)/T))===HOUSE){const s=builtOn(floor(o.x/T),floor((o.y-6)/T));if(s){s.in=min(9,(s.in||0)+1);o.st='gone'}}continue}
  // nobody is after them: along the pavement, and over the road where it is painted
  o.g+=dt*6;const c=cos(o.a),s=sin(o.a);if(o.t<0||!lawful(o.x+c*6,o.y+s*6)){const X=o.x+c*6,Y=o.y+s*6;if(o.cross>0&&open_(X,Y))o.cross-=dt;else if(!lawful(X,Y)&&open_(X,Y)&&!o.cross&&random()<.35)o.cross=9;else{o.cross=0;const l=[0,1,2,3].map(k=>k*PI/2).filter(a=>lawful(o.x+cos(a)*7,o.y+sin(a)*7));o.a=l.length?pick(l):random()*6.3;if(!l.length){o.x+=cos(o.a)*3;o.y+=sin(o.a)*3}}o.t=rr(1.5,6)}else if(o.cross&&lawful(o.x,o.y)&&lawful(o.x-c*8,o.y-s*8))o.cross=0;
  o.x+=c*PEOPLE.walk*dt;o.y+=s*PEOPLE.walk*dt;if(abs(c)>.3)o.f=c<0}
 if(crowd.length>2100)crowd=crowd.filter(o=>o.st!=='gone');return near_}
function carStep(dt,F){const p=S.p;if(cars.some(c=>c.off))cars=cars.filter(c=>!c.off);if(cars.length<MOTOR.n)carIn(-1);for(const c of cars){if(!c.on)continue;const far=abs(c.x-p.x)>330||abs(c.y-p.y)>230;const[hx,hy]=HEAD_[c.d];
  if(!far){for(const f of F)if(((c.x-f.x)/(f.rx+(hx?c.l*.42:c.w*.4)))**2+((c.y-f.y)/(f.ry+(hy?c.l*.42:c.w*.4)))**2<1){flatten(c,f.me);break}if(!c.on)continue}
  // brakes: somebody in front, a hole, the end of the street
  const X=c.x+hx*(c.l*.5+9),Y=c.y+hy*(c.l*.5+9);let want_=c.scared>0?MOTOR.run:c.m;c.scared=max(0,(c.scared||0)-dt);
  let scare=0;if(!far)for(const f of F){const d=hypot(c.x-f.x,c.y-f.y);if(d<MOTOR.see*(f.me?1:.7)){scare=1;const ahead=(f.x-c.x)*hx+(f.y-c.y)*hy;if(ahead>0&&!(c.turn>0)){c.turn=1.2;c.d=(c.d+2)%4;const[a,b]=HEAD_[c.d];if(a)c.ty=c.y+(a>0?1:-1)*2*T;else c.tx=c.x+(b>0?-1:1)*2*T;c.v=0}}}if(scare)c.scared=1.6;c.turn=max(0,(c.turn||0)-dt);
  if(c.ty!==undefined){const q=c.ty-c.y;c.y+=clamp(q,-60*dt,60*dt);if(abs(q)<1)c.ty=undefined}if(c.tx!==undefined){const q=c.tx-c.x;c.x+=clamp(q,-60*dt,60*dt);if(abs(q)<1)c.tx=undefined}
  if(solid(floor(X/T),floor(Y/T))||flAt(floor(X/T),floor(Y/T))!==FL.ROAD||X<30||Y<30||X>CITYX*T||Y>(H-2)*T){if(far){c.on=0;c.off=1;continue}want_=0;c.stuck=(c.stuck||0)+dt}
  else{for(const o of cars)if(o!==c&&o.on&&abs(o.x-X)<(hx?8+o.l*.4:6)&&abs(o.y-Y)<(hy?8+o.l*.4:6)){want_=min(want_,o.d===c.d?o.v*.8:0);c.stuck=(c.stuck||0)+dt*(o.v<4?1:0);break}if(want_)c.stuck=0;if(!c.scared)for(const o of close_)if(o.st!=='gone'&&abs(o.x-X)<7&&abs(o.y-Y)<7){want_=0;break}else if(0)break;if(c.scared)for(const o of close_)if(o.st!=='gone'&&o.st!=='queue'&&abs(o.x-c.x)<(hx?c.l*.5:c.w*.5)&&abs(o.y-c.y)<(hy?c.l*.5:c.w*.5))squish(o)}
  // stuck, with that behind you: get out and run
  if(c.stuck>1.1&&c.scared>0){c.on=2;c.stuck=0;c.v=0;for(let k=0;k<(c.k==='bus'?7:c.k==='car'?2:3);k++)crowd.push({...somebody(c.x+rr(-6,6),c.y+rr(4,9),'flee'),calm:3});c.left=1}
  if(c.left){c.v=0;continue}c.v+=clamp(want_-c.v,-150*dt,70*dt);c.x+=hx*c.v*dt;c.y+=hy*c.v*dt}}
// ---- the houses come down ----
function houseHit(x,y){const s=builtOn(x,y);if(!s||s.dn)return;const b=BUILT[s.k],n=b.w*b.h;let up=0;for(let j=0;j<b.h;j++)for(let i=0;i<b.w;i++)if(at(s.x+i,s.y+j)===HOUSE)up++;
 if(!s.hit){s.hit=1;if(n>1)spill(s,2+floor(random()*3)+(s.in||0))}if(n>1&&up/n<=.55){s.dn=1;downs.push({s,t:0,n:0,o:Array.from({length:n},(_,k)=>[k%b.w,floor(k/b.w)]).filter(([i,j])=>at(s.x+i,s.y+j)===HOUSE).sort((p,q)=>p[1]-q[1]+random()-.5)});snd('creak')}}
const spill=(s,n)=>{const b=BUILT[s.k];for(let k=0;k<n&&crowd.length<460;k++){const x=(s.x+rr(.2,b.w-.2))*T,y=(s.y+b.h)*T+rr(2,6);if(open_(x,y))crowd.push({...somebody(x,y,'flee'),a:PI/2+rr(-1,1),calm:rr(2,5)})}};
function houseStep(dt){if(downs.length)downs=downs.filter(d=>{const N=d.o.length,b=BUILT[d.s.k];d.t+=dt;const want_=min(N,ceil(d.t/.42*N));while(d.n<want_){const[i,j]=d.o[d.n++],X=d.s.x+i,Y=d.s.y+j;if(at(X,Y)===HOUSE)hurtTile(X,Y,99);fx.dust(X*T+8,Y*T+8,5)}if(d.n<N)return true;fx.shake(2+N*.18);snd('crash');for(let k=0;k<b.w*2;k++)fx.dust((d.s.x+rr(0,b.w))*T,(d.s.y+b.h)*T,4);spill(d.s,1+floor(random()*2));for(let k=0;k<b.w;k++)if(random()<.6)redden((d.s.x+rr(.2,b.w-.2))*T,(d.s.y+rr(.4,b.h-.2))*T);return false})}
// you do not go round a house. b = the block your legs ran into
function wade(p,b,dt){if(!b||S.zone!==3||at(b[0],b[1])!==HOUSE)return;wadeT+=dt*(p.dash>0?30:p.run>0?8:3.6);p.vx*=.8;p.vy*=.8;if(random()<dt*20)fx.dust(b[0]*T+8,b[1]*T+10,2);if(wadeT>1){wadeT=0;circleTiles(p.x+(b[0]*T+8-p.x)*.8,p.y+(b[1]*T+8-p.y)*.8,p.dash>0?13:9,99,1);fx.shake(1.4)}}
function cityStep(dt){if(S.zone!==3)return;const F=feet();for(const l of lamps)if(l.k==='lantern'&&!l.dead)for(const f of F)if(((l.x-f.x)/f.rx)**2+((l.y+4-f.y)/f.ry)**2<1){l.dead=1;snd('crunch_');fx.sparks(l.x,l.y-8,-PI/2,5);fx.bits(l.x,l.y,['#6d6f68','#23262a'],4);break}crowdStep(dt,F);carStep(dt,F);houseStep(dt)}

// ---- how they look: three pixels wide, five high ----
function drawSomebody(o){const x=round(o.x),y=round(o.y),h=o.small?3:4;if(o.st==='down'){box(INK,x-2,y-2,6,3);box(o.c,x-1,y-1,3,1);box(o.s,x+2,y-1,1,1);return}
 g.globalAlpha=.35;box('#000',x-1,y,4,1);g.globalAlpha=1;const run=o.st==='flee',s=floor(o.g)&1,hop=run&&s?1:0;box(INK,x-1,y-h-1-hop,3,h+1);box(o.c,x-1+(o.f?0:0),y-h+1-hop,2,h-2);box(o.s,x,y-h-hop,1,1);box(o.h,x-1,y-h-hop,1,1);if(run){box(o.s,s?x+1:x-2,y-h-hop,1,1);box(o.s,s?x-2:x+1,y-h+1-hop,1,1)}
 if(o.st==='walk'||run){box(o.c,x-1+s,y-1,1,1);box(INK,x+(s?-1:0),y-1,1,1)}else box(INK,x-1,y-1,2,1);if(o.look)box('#fff',x,y-h,1,1)}
// a car from above and a little in front, one picture for each way it can face
const carC={};
function carPic(c,flat){const id=c.k+c.c+c.d+(flat?'f':'');let m=carC[id];if(m)return m;const side=c.d%2===0,W_=side?c.l+2:c.w+2,H_=side?c.w+3:c.l+1;m=mk(W_,H_);const q=m.getContext('2d'),b=(k,x,y,w,h)=>{q.fillStyle=k;q.fillRect(x,y,w,h)},k=tones(c.c),G_=flat?'#17191b':'#23303a';
 b(INK,0,0,W_,H_);b(k[0],1,1,W_-2,H_-3);b(k[1],1,1,W_-2,1);b(k[2],1,H_-3,W_-2,1);
 if(c.k==='bus'||c.k==='truck'){if(side){const f=c.d===0;b(k[1],f?1:7,2,W_-8,2);for(let x=3;x<W_-3;x+=3)b(c.k==='bus'?'#e3c98a':k[2],x,H_-4,2,1);b(G_,f?W_-4:2,2,2,H_-5);if(c.k==='truck')b(INK,f?W_-7:6,1,1,H_-3)}else{const f=c.d===1;b(k[1],2,f?1:6,W_-4,H_-8);b(G_,2,f?H_-5:2,W_-4,2);if(c.k==='truck')b(INK,1,f?H_-7:5,W_-2,1)}}
 else if(side){const f=c.d===0,x=f?4:3;b(G_,x,2,W_-7,H_-5);b(k[1],x+2,2,W_-11>1?W_-11:2,2);b(k[0],x+2,4,W_-11>1?W_-11:2,1)}else{const f=c.d===1,y=f?4:3;b(G_,2,y,W_-4,H_-7);b(k[1],2,y+2,W_-4,max(2,H_-11))}
 if(flat){for(let i=0;i<14;i++){b(i%3?k[2]:INK,1+floor(random()*(W_-3)),1+floor(random()*(H_-4)),2,1)}b('#a9a89c',2+floor(random()*4),2,2,1)}
 else{if(side){b('#f2e3b0',c.d===0?W_-2:1,2,1,1);b('#f2e3b0',c.d===0?W_-2:1,H_-4,1,1);b('#a5382a',c.d===0?1:W_-2,2,1,1);b('#a5382a',c.d===0?1:W_-2,H_-4,1,1)}else{const y0=c.d===1?H_-3:1,y1=c.d===1?1:H_-3;b('#f2e3b0',1,y0,1,1);b('#f2e3b0',W_-2,y0,1,1);b('#a5382a',1,y1,1,1);b('#a5382a',W_-2,y1,1,1)}}
 return carC[id]=m}
const toneC={},tones=c=>toneC[c]||(toneC[c]=[0,.32,-.42].map(k=>{const v=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return'#'+v.map(n=>clamp(round(k<0?n*(1+k):n+(255-n)*k),0,255).toString(16).padStart(2,'0')).join('')}));
function drawCar(c){const m=carPic(c),x=round(c.x-m.width/2),y=round(c.y-m.height/2);g.globalAlpha=.4;box('#000',x+1,y+m.height-1,m.width,2);g.globalAlpha=1;g.drawImage(m,x,y);if(c.left||c.d%2&&0)return;
 // its lights on the road
 const[hx,hy]=HEAD_[c.d];g.globalAlpha=.13;for(let k=0;k<3;k++){const d=c.l/2+3+k*4,w=5+k*2;if(hx)box('#f2e3b0',c.x+hx*d-(hx<0?4:0),c.y-w/2,4,w);else box('#f2e3b0',c.x-w/2,c.y+hy*d-(hy<0?4:0),w,4)}g.globalAlpha=1}
// a lamp post, as tall as three of them
function drawPost(l){if(l.dead){box(INK,l.x-6,l.y+2,13,3);box('#6d6f68',l.x-5,l.y+3,11,1);return}const x=round(l.x),y=round(l.y)+4;box(INK,x-1,y-13,3,14);box('#6d6f68',x,y-12,1,12);box(INK,x-3,y-15,7,3);box(l.dead?'#33342f':'#e4efd8',x-2,y-14,5,1)}
function cityLayer(L,vis){if(S.zone!==3)return;for(const o of crowd)if(o.st!=='gone'&&vis(o.x,o.y))L.push([o.y,()=>drawSomebody(o)]);for(const c of cars)if(c.on&&vis(c.x,c.y,30))L.push([c.y+2,()=>drawCar(c)]);for(const l of lamps)if(l.k==='lantern'&&vis(l.x,l.y))L.push([l.y+4,()=>drawPost(l)])}
