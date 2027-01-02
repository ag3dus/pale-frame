// ===== SHAPES: what sets one machine's body apart from the next. The machines are built from these, and so are you once you wear their parts =====
// Heads, letter by letter: from the front, from behind, and turned three quarters to the right.
// 1-4 = armour, light to deep. e = the eye, E = its bright core, k = the socket round it, t = trim, j = joint, o = a hole, b = bone, m = muscle
const FACES={
 mask:`
111111222 111111222 ..1112.11
122222223 122222223 .112231kk
1kkkkkkk3 122222223 .122231kk
1keEeeek3 144444443 .144431eE
1kkkkkkk3 122222223 .122231kk
.1222223. .1222223. .122231.2
.1222233. .1222233. ..12233.2
..12233.. ..12233.. ...1233.3
...233... ...233... ....23...`,
 lantern:`
...2... ...2... ...2...
.11223. .11223. .11223.
1122233 1122233 1122233
.k2E2k. .12323. .12kE2.
.keEek. .12323. .12keE.
.keeek. .12323. .12kee.
1122233 1122233 1122233
.23333. .23333. .23333.`,
 bunker:`
...11122... ...11122... ...11122...
.111222223. .111222223. .111222223.
11222222233 11222222233 11222222233
4kkkeEkkkk4 12244444223 12224kkkeEk
11222222233 12222222233 11222222233
12222222333 12224442333 12222222333
.13.333.33. .133333333. .1333.33.3.`,
 barbute:`
....t.... ....t.... ..tttt...
....t.... ....t.... .tttttt..
...1t2... ...1t2... tttttttt.
..11t22.. ..11t22.. ttt444444
.1112223. .111t223. tt4112222
.1122223. .112t223. t.1122222
.eeeEeee. .122t223. ..1222eEe
.12kek23. .1224223. ..1222kek
.12kek33. .1224233. ..1222kek
..2kek3.. .1224233. ..1222kek
..12k23.. ..12233.. ..1222k3.`,
 beak:`
.1...1...3. .1...1...3. 11.........
.11.112.23. .11.112.23. .1122......
..1112223.. ..1112223.. 1..112222..
.112222233. .112222233. 11122222222
.1eE212Ee3. .122222223. ..1222keE2.
..1ee2ee3.. ..1222223.. 111222kee22
...12223... ...12223... ..122222122
...12223... ...12223... ...1223..12
....123.... ...12223... ...1223...2
....122.... ...12333... ...1233...3
.....3..... ...23333... ...233.....`,
 // a mask broken down the middle, and what it was covering
 split:`
.11...22. .11...22. ..111.22.
111.m.223 112.m.223 .1112m.23
112.e.223 122.m.223 11122e.23
11.mEm.23 122.m.223 11222E.23
12.mem.23 122.m.233 12222e.23
12.meb.33 122.m.233 12222eb33
112.e.233 122.m.233 .1222e.33
.12.m.33. .12.m.33. .1222m33.
..2...3.. ..2...3.. ..222.3..`,
 // four plates peeled back from an eye
 petal:`
11.......22 11.......22 .11....22..
111.....222 111.....222 .111..222..
.112.m.223. .112.2.223. ..112m23...
..1mkkkm3.. ..1122233.. ...1mmkkk..
...keEek... ...12223... ...2mkkeE..
..1keeek3.. ..1122233.. ...2mkeee..
.11mkkkm33. .122.2.333. ..223mkkk..
112..m..333 122..3..333 .222..333..
12.......33 12.......33 .22....33..`,
 // two faces grown into one, and one of them has slipped
 twins:`
..111...... ..111...... ..111......
.11223.112. .11223.112. .11222.112.
.1eE231122. .122231122. .1122311222
.1ee2312eE3 .1222312223 .12223122eE
.12223.1ee3 .12223.1223 .12223.12ee
..123m.1223 ..123m.1223 ..123m.1223
...mmm..23. ...mmm..23. ...mmm..23.
....m...... ....m...... ....m......`,
 // the skull of something with a long jaw, hanging open
 skull:`
..11223.. ..11223.. .1122....
.1122223. .1122223. 112222...
.1eE2Ee3. .1222223. 122eE22..
.1ke2ek3. .1222223. 122ee222.
..12223.. ..12223.. .1222k223
..1k2k3.. ..12223.. ..m122223
..12223.. ..12233.. ..m.b.b.3
..b.b.b.. ..m...m.. ..mm.....
..m...m.. ..m...m.. ..mmm....
..mmmmm.. ..mmmmm.. ...mmmm..
...b3b... ...233... .....b.b.`,
 // a slab with a keyhole in it
 door:`
111111112 111111112 .11111112
122222223 122222223 .12222223
122222223 124444423 .12222223
122kkk223 124222423 .12222kkk
122eEe223 124222423 .12222eEe
122kek223 124222423 .12222kek
1222e2223 124444423 .122222e2
1222e2223 122222223 .122222e3
122222223 122222223 .12222223
12m222m23 12m222m23 .1m222m23
.mm...mm. .mm...mm. ..mm..mm.`,
 // a flat skull over far too many teeth
 grin:`
..1122233.. ..1122233.. ...1122233.
.112222233. .112222233. ..112222233
11eE222Ee33 11222222233 .1122222eE3
12222222233 12222222233 .1222222233
mb.b.b.b.bm m122222223m .mm.b.b.b.b
mmb.b.b.bmm mmm22222mmm .mmmb.b.b.b
.mmmmmmmmm. .mmmmmmmmm. ..mmmmmmmm.`,
 // a face set into the back of a chair
 seat:`
1.......3 1.......3 1........
12.....23 12.....23 12....1..
121111223 121111223 1211112..
12.222.23 12.222.23 12.22223.
121122223 124444423 121222223
121kkk223 12.222.23 12122kkkk
121EEe223 124444423 12122kEEe
121Eee223 12.222.23 12122kEee
121kkk233 124444433 12122kkkk
121222323 121222323 121222223
..12233.. ..12233.. ..122223.
...233... ...233... ...2333..`,
 // a lamp with the candle arms still on it
 sconce:`
.....2..... .....2..... .....2.....
b....2....b b....2....b ..b..2..b..
1...112...2 1...112...2 ..1.112.2..
2..12223..3 2..12223..3 ..2122233..
21.1eEe3.33 21.12223.33 ..21222eE..
.221eee133. .221222133. ..2122eee..
..22eee33.. ..2212233.. ...212eee..
...12223... ...12223... ....2223...
.....b..... .....b..... .....b.....`,
 slit:`
...1... ...1... ...11..
..112.. ..112.. ..1122.
.11e22. .11222. .1122e3
112e223 1122223 11222e3
122e223 1224223 12222e3
122e233 1224233 12222e3
.12e23. .12423. .1222e3
..233.. ..233.. ..2333.`,
 egg:`
..1.2.. ..1.2.. ..1.2..
.11222. .11222. .112222
112ee23 1122223 11222ee
12eEe23 1233323 12222Ee
12eee33 1224223 12222ee
122ee33 1222233 12222ee
.12233. .12233. .122233
..333.. ..333.. ...333.`,
 vents:`
1.....3 1.....3 .1...3.
12...23 12...23 .12..23
1222223 1222223 1122223
12eEe23 1244423 122eEe3
1222233 1222233 1222233
.1eee3. .14443. .12eee3
.12223. .12223. .122233
..1e3.. ..123.. ..12e3.
..233.. ..233.. ...233.`,
 bolt:`
11.222.23 11.222.23 .11.222.3
112222233 112222233 .112222233
.12kkk23. .1222223. ..122kkk3
.12kEk23. .1244423. ..122kEk3
.12kek23. .1242423. ..122kek3
.12kek33. .1244433. ..122kek3
112kkk233 112222233 .1122kkk3
11.333.33 11.333.33 .11.3333.`,
 dome:`
..1112.. ..1112.. ..1112..
.1112222 .1112222 .1112222
11222223 11222223 11222223
12ke2223 12222223 122222ke
12eE2223 12222223 122222Ee
12ke2233 12222233 122222ke
.1222233 .1222333 .1222233
..13333. ..13333. ..13333.`,
 lens:`
..112.. ..112.. ..112..
.11222. .11222. .112222
1122223 1122223 1122223
12eEe23 1222223 1222eE3
12eee23 1223223 1222eee
12eee33 1223233 1222eee
.12233. .12233. .122233
..133.. ..133.. ...133.`,
 hood:`
...1... ...1... ...1...
..112.. ..112.. ..1122.
.11222. .11222. .112222
1122223 1122223 1122222
1444443 1222223 1122444
12kEk23 1232323 1122kEk
.1kkk3. .12223. .122kkk
.12223. .12223. .122223
..233.. ..233.. ..2333.`,
 hare:`
1.....2 1.....2 .1...2.
12...23 12...23 .12..23
12...23 12...23 .12..23
12...23 12...23 .12..23
.12.23. .12.23. ..12.23
.12.23. .12.23. ..12.23
1122223 1122223 .112222
1kkkkk3 1222223 11222kk
12eEe23 1234323 1222eEe
.1eee3. .12423. .122eee
..233.. ..233.. ...233.`,
 hare2:`
1....23 1....23 .1...23
12...23 12...23 .12..23
12...23 12...23 .12..23
12...23 12...23 .12..23
12...23 12...23 .12..23
12...2. 12...2. .12..2.
.12.23. .12.23. ..12223
.12223. .12223. .112222
112e223 1122223 11222e2
12kEk23 1234323 1222kEk
12kek33 1224233 1222kek
.12e33. .12233. .1222e3
..233.. ..233.. ...233.`,
 lamp:`
.1122. .1122. .1122.
112223 112223 112223
1eee23 122223 122eee
1eEe23 123423 122eEe
1eee33 122233 122eee
.1233. .1233. ..1233`,
 prong:`
12...23 12...23 .12..23
12...23 12...23 .12..23
12...23 12...23 .12..23
1222223 1222223 1122223
12kkk23 1222223 1222kkk
12kEk23 1244423 1222kEk
12kek23 1242423 1222kek
12kek33 1244433 1222kek
.12223. .12223. .122233
..233.. ..233.. ...233.`,
 cap:`
.1111122. .1111122. .111122...
112222223 112222223 1122222233
122222223 122222223 1222222223
.4444444. .1222223. .444444444
..1kEk3.. .1244423. ..122kE3..
..1kek3.. .1222223. ..122ke3..
..12e33.. ..12223.. ..122ke3..
...233... ...233... ...2333...`,
 notch:`
.12...23. .12...23. ..12..23.
112...223 112...223 .112..223
1122.2223 1122.2223 .11222223
112222223 112222223 .11222223
.122e223. .1222223. .1222ke3.
.12eEe23. .1224223. .122eEe3.
.12eee33. .1224233. .122eee3.
.122e233. .1222233. .1222e33.
..12233.. ..12233.. ..122333.`,
 cat:`
11.....23 11.....23 .11...23
112...223 112...223 .112.223
122222223 122222223 .1222223
122222223 122222223 .1222222
.12kee23. .1222223. .122kee3
.12eEe33. .1233323. .122eEe3
.122ee33. .1222233. .122ee33
..12233.. ..12233.. ..12233.`,
 foreman:`
...11122... ...11122... ...11122...
.112222223. .112222223. .112222222.
11222222233 11222222233 11222222233
.4444444443 .122222223. .1224444444
..kEEeeek3. .124444423. .1222kEEeek
..keeeeek3. .122222223. .1222keeeek
1..12223..3 .122222223. .12222223.3
12b2b2b2b33 11222222233 112222b2b2b
12222222233 12244422333 12222222233
.1222222333 .1222222333 .1222222233
..3333333.. ..3333333.. ..33333333.`,
 governor:`
....1.... ....1.... ....1....
1...1...3 1...1...3 1...1...3
1.1.2.2.3 1.1.2.2.3 1.1.2.2.3
1.1.2.2.3 1.1.2.2.3 1.1.2.2.3
121122233 121122233 121122233
.1122233. .1122233. .1122223.
.1ekeke3. .1222223. .122ekeke
.1EkEkE3. .1244423. .122EkEkE
.1ekeke3. .1222223. .122ekeke
.12e2e33. .1244423. .1222e2e.
..12233.. ..12233.. ..12223..
...233... ...233... ...233...`,
 // a bit in its chuck, point down. The long one is what the boss wears
 deepwell:`
..11.111.22. ..11.111.22. .11.111.22..
.11112222333 .11112222333 1111222233..
.1kkkkkkkkk3 .12222222223 112kkkkkkkk.
.1kEek2kEek3 .12444444423 112kEekkEek.
.1keek2keek3 .12222222223 112keekkeek.
..112222233. ..112222233. .112222333..
...111kb33.. ...111kb33.. ...bb122kk..
...1kkb233.. ...1kkb233.. ....111kk3..
....bb223... ....bb223... .....kkbb3..
....112kk... ....112kk... ......b1223.
....11k33... ....11k33... .......112k.
.....kb3.... .....kb3.... ........kk3.
.....b23.... .....b23.... ..........2.
......2..... ......2..... ............`,
 deepbit:`
..111..111..222. ..111..111..222. ..111..111..22..
.11112222222233. .11112222222233. .1111222222223..
1111222222222333 1111222222222333 1111222222222333
11kkkkkkkkkkk333 1122222222222333 11122kkkkkkkkkkk
11kEEek2kEEek333 1124444444442333 11122kEEekkEEek.
11keeek2keeek333 1122222222222333 11122keeekkeeek.
111222222222233. 111222222222233. .11122222222333.
..k4k4k4k4k4k... ..k4k4k4k4k4k... ..k4k4k4k4k4kk..
...1111kkb3333.. ...1111kkb3333.. ...kbb11222kkk..
....1kkbb2333... ....1kkbb2333... ....111112kk33..
....kkb22233k... ....kkb22233k... .....111kkbb33..
....bb1222kk.... ....bb1222kk.... ......kkkbb233..
.....1122kk3.... .....1122kk3.... .......bb11223..
.....11kkb33.... .....11kkb33.... ........11122kk.
.....kkbb23..... .....kkbb23..... ..........1kkb3.
......b1233..... ......b1233..... ...........kbb3.
......1123k..... ......1123k..... ............123.
.......12k...... .......12k...... .............12.
.......kk3...... .......kk3...... ..............k.
.......bb....... .......bb....... ................
........2....... ........2....... ................`,
 hound:`
..1.....3.. ..1.....3.. .1.........
..12...23.. ..12...23.. .112.......
..1222223.. ..1222223.. .11222.....
..1k212k3.. ..1222223.. 11222221...
..1eE2Ee3.. ..1233323.. 122kEe2211.
...k121k... ...12223... 12222222223
...b121b... ...12223... .1223kbkbk.
....k3k.... ....233.... ...2333.33.`,
 mule:`
.1112222. .1112222. ..1112222
111222233 111222233 .11122222
12kkkkk23 122222223 1222kkkkk
12kkkkk23 124444423 1222kkkkk
112222233 122222223 112222222
eE14k43Ee 124444423 12222eE4k
ee14k43ee 122222233 12222ee4k
.1333333. .13333333 .33333333`,
 insul:`
...1... ...1... ...1...
.11223. .11223. .11223.
..121.. ..121.. ..121..
1122223 1122223 1122223
.12223. .12223. .122223
.1kkk3. .12223. .122kkk
.1eEe3. .12423. .122eEe
.12k33. .12233. .122k33
..233.. ..233.. ..2333.`,
 lens2:`
1.....3 1.....3 .1....3
.12.23. .12.23. .12..23
.1kkk3. .12223. .122kkk
1kEEek3 1222223 122kEEk
1keeek3 1233323 122keek
.1kkk3. .12333. .122kkk`,
 tower:`
.1.12.3. .1.12.3. ..1.12.3
.1212223 .1212223 .12.1223
.1222223 .1222223 .1222223
.1212223 .1212223 .1212223
11222223 11222223 11222223
1444444k 12222223 11224444
12kEEk23 12344323 1222kEEk
12kEEk23 12344323 1222kEEk
.1kkkk3. .122223. .122kkkk
..1233.. ..1233.. ..12333.`};

// heads with something long in front: how much of them hangs down over the chest, and how much the body hides from behind
// small heads of the big bosses, for whoever wears them: none is wider or taller than 9
Object.assign(FACES,{foremans:`
..11222.. ..11222.. ..11222..
.1122223. .1122223. .1122222.
.4444443. .1222223. .1244444.
.kEeeek3. .1244423. .12kEeek.
.keeeek3. .1222223. .12keeek.
1.12223.3 .1222223. .1222223.
12b2b2b33 112222233 11222b2b2
122222233 122444233 122222223
.3333333. .3333333. .3333333.`,governors:`
1...1...3 1...1...3 1...1...3
1.1.2.2.3 1.1.2.2.3 1.1.2.2.3
121122233 121122233 121122233
.1122233. .1122233. .1122223.
.1ekeke3. .1222223. .122ekek.
.1EkEkE3. .1244423. .122EkEk.
.1ekeke3. .1222223. .122ekek.
.12e2e33. .1244423. .1222e2..
..12233.. ..12233.. ..12223..`,deepwells:`
.11.112.. .11.112.. .11.112..
111122233 111122233 111122233
1kkkkkkk3 122222223 .12kkkkkk
1kEk2kEk3 124444423 .12kEk2Ek
.1122223. .1122223. .1122233.
..11kb3.. ..11kb3.. ...bb2kk.
..1kb23.. ..1kb23.. ....1kb3.
...bkk... ...bkk... .....kk3.
....b.... ....b.... ......b..`});
const LONGNOSE={deepwells:[.55,.6],deepwell:[.55,.6],deepbit:[0,.6]};
const faceOf=(()=>{const C={};return n=>C[n]||(C[n]=(()=>{const r=FACES[n].trim().split('\n').map(l=>l.split(' ')),w=max(...r.map(q=>max(...q.map(s=>s.length))));return{w,h:r.length,v:[0,1,2].map(i=>r.map(q=>q[i].padEnd(w,'.')))}})())})();
// ---- the tools a body is drawn with: painter() in mechs.js, plus these three ----
// spine of numbers read at any point between 0 and 1
const along=(L,v)=>{v=clamp(v,0,1)*(L.length-1);const i=min(L.length-2,floor(v));return L[i]+(L[i+1]-L[i])*(v-i)};
function shaper(B){const{dot,row}=B;
 // a plate given by how wide it is from top to bottom: f = half widths, x = its middle
 B.F=(x,y,w,h,f,r,o)=>{h=max(1,round(h));const L=[],Q=[];x=round(x*2)/2;y=round(y);for(let j=0;j<h;j++){const s=max(.5,w/2*along(f,h<2?0:j/(h-1))),a=round(x-s);L.push(a);Q.push(max(a,round(x+s)-1))}B.fill(y,L,Q,r,o)};
 // a plate given column by column: how high it starts and ends, from its inner side to its outer one. s = which way out is
 B.C=(x,w,s,t,b,r)=>{w=round(w);for(let i=0;i<w;i++){const u=w<2?0:i/(w-1),X=s>0?x+i:x+w-1-i,a=round(along(t,u)),e=round(along(b,u));for(let y=a;y<e;y++)dot(X,y,y===a?r[0]:y===e-1&&e-a>2?r[3]:(s>0?i===w-1:i===0)?r[2]:u*.5+(y-a)/(e-a)*.6>.62?r[2]:r[1])}};
 return B}

// ---- chests. Every machine has one idea you can tell it by. f = the outline, d = what is on it from the front and the side, bk = from behind, r = what it is made of if not of plate.
// c = {x: middle of the chest as it is turned, w, h, y, z, A: its paint, D: darker, J: joints, eye, H: how far it is down to the hips} ----
const INKY=Array(4).fill('#171815'),DISC=[.5,.86,1,1,1,.86,.5],flat3=r=>[r[0],r[0],r[1],r[2]];
const CHESTS={
 crop:{f:[1,1,.92,.58],d(B,c){const{x,y,w,h,z,D,J,TR}=c,q=w*.22;B.R(x-w*.28,y,w*.56,z,TR||J,{clean:1});for(const i of[-1,1])for(let j=0;j<h*.5;j++)B.dot(x-.5+i*(q*(1-j/h)),y+z+1+j,D[1]);B.R(x-q*.6,y+h*.62,q*1.2,z,D,{clean:1})}},
 // mended so often that most of it is patch: two plates side by side, one a little lower, with the weld between them
 patched:{f:[.94,1.06,1.04,.9,.72],d(B,c){const{x,y,w,h,z,A,D}=c;B.R(x-w*.4,y+z,w*.36,h*.52,[A[0],A[1],A[2],A[2]],{clean:1});B.R(x+w*.06,y+1.8*z,w*.34,h*.56,[A[1],A[2],A[2],D[2]],{clean:1});for(let j=z;j<h*.76;j+=z)B.R(x-z*.5+(floor(j/z)&1?z*.4:0),y+j,z,z,flat3(RAMP.dark),{clean:1});B.R(x-w*.3,y+h*.74,w*.6,1,[D[3],D[3],D[3],D[3]],{clean:1})}},
 // a belt of rounds, corner to corner
 bandolier:{f:[.8,1,.98,.84,.68],d(B,c){const{x,y,w,h,z}=c,n=round(w);for(let i=0;i<n;i++)for(let j=0;j<2*z+(z>1?1:0);j++)B.dot(x-w/2+i,y+j+i*(h-2*z)/n,floor(i/z)%2?RAMP.joint[2]:j<z?RAMP.haz[0]:RAMP.haz[1])}},
 // the front of a plough
 plow:{f:[1.04,1.1,.98,.76,.4],d(B,c){const{x,y,w,h,z,A,D}=c;for(let k=0;k<2;k++)for(let i=0;i<w*.46;i++)for(const s of[-1,1]){const Y=y+h*(.62+k*.4)-i*.86;if(Y<y)continue;B.dot(x-.5+s*(i+.5),Y,A[0]);for(let j=1;j<=z;j++)B.dot(x-.5+s*(i+.5),Y+j,D[2])}}},
 cage:{f:[.7,1,1,.9,.6],r:'flesh',d(B,c){const{x,y,w,h,z,A,eye}=c;for(let j=0;j<h;j+=2*z)for(let i=-w*.46;i<w*.46;i++)B.dot(x+i,y+j,abs(i)<w*.12?A[0]:i<0?A[1]:A[2]);for(let j=0;j<2*z;j++)for(let i=0;i<2*z;i++)B.dot(x-z+i,y+h*.42+j,i+j?eye:c.hot?'#fff':eye)}},
 // one flat gate with bars across it
 gate:{f:[1.08,1.1,1.1,1.1,1.08],d(B,c){const{x,y,w,h,z,A,D}=c;for(let j=1.6*z;j<h-z*.5;j+=2.4*z)B.R(x-w*.36,y+j,w*.72,z,[D[3],D[3],D[3],D[3]],{clean:1});for(const s of[-1,1])B.R(x+s*w*.45-z*.5,y,z,h,[A[0],A[0],A[0],A[1]],{clean:1})}},
 // smooth, with a ridge down the middle and a low collar that stays below the chin
 gorget:{f:[1,1.02,.9,.68,.42],d(B,c){const{x,y,w,h,z,A,D}=c;B.R(x-w*.36,y,w*.72,.6*z,A,{clean:1});B.R(x-w*.36,y+z*.6,w*.72,1,D,{clean:1});for(let j=2*z;j<h;j++){B.dot(x-.5,y+j,A[0]);B.dot(x+.5,y+j,D[2])}},bk(B,c){const{x,y,w,z,A}=c;B.R(x-w*.36,y,w*.72,.6*z,A,{clean:1})}},
 // wasp waist, laced up the middle
 corset:{f:[1,.88,.6,.46,.54],d(B,c){const{x,y,w,h,z}=c;for(let j=0;j<h;j++){const k=floor(j/z)%4,i=k<2?k:3-k;for(const s of[-1,1])B.dot(x-.5+s*i*z*.9,y+j,RAMP.joint[k===1?0:1])}}},
 // a keel: two plates that meet in a ridge and sweep back
 keel:{f:[.84,1.04,.96,.66,.38],d(B,c){const{x,y,w,h,z,A,D}=c;for(const s of[-1,1])for(const[o,q]of[[0,0],[3,1]])for(let i=0;i<w*.4;i++){const Y=o*z+z+i*.72;if(Y<h*.9-i*.2)for(let j=0;j<z;j++){B.dot(x-.5+s*(i+z*.6),y+Y+j,D[3]);if(!q)B.dot(x-.5+s*(i+z*.6),y+Y-1,A[0])}}for(let j=0;j<h*.9;j++)B.dot(x-.5,y+j,A[0])}},
 // a stiff ruff round the neck and a sash
 ruff:{f:[.62,.9,.84,.64,.46],d(B,c){const{x,y,w,h,z,TR}=c;for(let i=0;i<w*.62;i++)for(let j=0;j<1.6*z;j++)B.dot(x-w*.3+i*.96,y+h*.24+i*.62*h/w+j,(TR||RAMP.red)[j?2:1]);CHESTS.ruff.bk(B,c)},bk(B,c){const{x,y,w,z,A}=c;for(let i=0;i<w*1.1;i++){const u=abs(i/(w*1.1-1)-.5)*2;for(let j=0;j<2.6*z;j++)B.dot(x-w*.55+i,y-2.4*z+u*2*z+j,floor(i/z)%2?A[2]:A[0])}}},
 // a collar as high as the jaw, open in front
 collar:{f:[1.04,1.04,1,.94,.86],d(B,c){const{x,y,w,h,z,A,D,J}=c;for(const s of[-1,1])B.C(round(s>0?x+w*.26:x-w*.26-w*.3),round(w*.3),s,[y-2*z,y-5.4*z],[y+h*.5,y+h*.3],s<0?A:D);for(let j=z;j<h;j++)B.dot(x-.5,y+j,D[3]);B.R(x-w*.36,y+h*.66,w*.72,z,J,{clean:1})},bk(B,c){const{x,y,w,z,A}=c;B.R(x-w*.54,y-5*z,w*1.08,6*z,A,{c:[z,z,0,0]})}},
 // no front at all: two side plates and the spine behind them
 hollow:{f:[1,.94,.86,.86,.96],r:'flesh',d(B,c){const{x,y,w,h,z,A,D}=c;for(const s of[-1,1])B.R(s<0?x-w*.5:x+w*.24,y,w*.27,h,s<0?A:D,{clean:1});for(let j=0;j<h+z;j+=2*z)B.R(x-z*.75,y+j,1.5*z,z,RAMP.bone,{clean:1})}},
 // a cask with two iron hoops
 cask:{f:[.94,1.1,1.16,1.12,.96],d(B,c){const{x,y,w,h,z}=c;for(const v of[.18,.68])B.R(x-w*.54,y+h*v,w*1.08,1.3*z,RAMP.dark,{clean:1})}},
 // a breastbone of plate, and a cable down each side of it
 column:{f:[.92,1.02,.98,.84,.66],d(B,c){const{x,y,w,h,z,A,D}=c,v=max(3,round(w*.34));for(const s of[-1,1])B.R(x+s*(v/2+z*.9)-z*.5,y+z,z,h*.84,[RAMP.joint[1],RAMP.joint[1],RAMP.joint[2],RAMP.joint[2]],{clean:1});B.F(x,y,v,h*.94,[1,1,1,.8,.5],A,{clean:1});B.R(x-v*.5,y+h*.34,v,1,[D[2],D[2],D[2],D[2]],{clean:1})}},
 // rags wound round it and a scarf with one end hanging
 shroud:{f:[.9,.98,.88,.76,.64],d(B,c){const{x,y,w,h,z,D,H,TR}=c,L=TR||RAMP.rust;for(const o of[2,4.6])for(let i=-w*.42;i<w*.42;i++){const Y=o*z+(i+w/2)*.42;if(Y<h-.5)B.dot(x+i,y+Y,D[2])}B.R(x-w*.52,y-z,w*1.04,2*z,L,{clean:1});B.R(x+w*.12,y+z,2.2*z,H+z,L,{clean:1})},bk(B,c){const{x,y,w,z,TR}=c;B.R(x-w*.52,y-z,w*1.04,2*z,TR||RAMP.rust,{clean:1})}},
 // two swollen segments and a row of eyes
 thorax:{f:[.66,1.06,.98,.56,.98,.9],d(B,c){const{x,y,w,h,z,D,eye}=c;B.R(x-w*.3,y+h*.54,w*.6,z*.8,[D[3],D[3],D[3],D[3]],{clean:1});for(const i of[-1,0,1])B.R(x+i*w*.27-z*.5,y+h*.26-(i?0:z*.4),z,z,[eye,eye,eye,eye],{clean:1})}},
 // crossed safety straps and a buckle
 harness:{f:[.86,1,.94,.86,.72],d(B,c){const{x,y,w,h,z,D}=c;for(const s of[-1,1])for(let j=0;j<h;j++)for(let i=0;i<1.6*z;i++)B.dot(x-.5+s*(w*.42*(1-1.9*j/h))+i-z*.5,y+j,RAMP.haz[i?1:0]);B.R(x-z,y+h*.42,2.4*z,2.2*z,INKY,{clean:1});B.dot(x-.5,y+h*.42+z*.8,D[0])}},
 // a dog's chest: deep, bone down the middle, ribs showing
 brisket:{f:[1.06,1,.84,.56,.3],r:'flesh',d(B,c){const{x,y,w,h,z,A}=c;B.R(x-w*.53,y,w*1.06,1.6*z,A,{clean:1});for(let j=3*z;j<h*.86;j+=2*z)for(const s of[-1,1])for(let i=0;i<w*(.44-.3*j/h);i++)B.dot(x-.5+s*(z+i),y+j-i*.3,RAMP.bone[i<z?0:1]);for(let j=1.6*z;j<h;j++)B.R(x-z*.75,y+j,1.5*z,1,flat3(RAMP.bone),{clean:1})}},
 // a bedroll across the shoulders and a pouch on each side
 saddle:{f:[.96,1.06,1.06,1,.9],d(B,c){const{x,y,w,h,z,D}=c;CHESTS.saddle.bk(B,c);for(const s of[-1,1])B.R(x+s*w*.31-w*.17,y+h*.5,w*.34,h*.5,RAMP.olive,{clean:1});B.R(x-.5,y+2*z,1,h-2*z,D,{clean:1})},bk(B,c){const{x,y,w,z}=c;B.R(x-w*.44,y,w*.88,1.6*z,RAMP.olive,{clean:1});for(const s of[-1,1])B.R(x+s*w*.26-.5,y,1,1.6*z,INKY,{clean:1})}},
 // a radiator
 grille:{f:[1.02,1.08,1.08,1.02,.9],d(B,c){const{x,y,w,h,z,A}=c,v=round(w*.7),u=round(h*.66);B.R(x-v/2-z*.6,y+z*.4,v+1.2*z,u+1.2*z,flat3(RAMP.haz),{clean:1});B.R(x-v/2,y+z,v,u,INKY,{clean:1});for(let i=z;i<v-z*.5;i+=2*z)B.R(x-v/2+i,y+z,z>1?1.4:1,u,[A[0],A[0],A[0],A[1]],{clean:1})}},
 // narrow, with a stole that hangs to the knees
 stole:{f:[.74,.9,.78,.6,.5],d(B,c){const{x,y,w,h,z,H,TR}=c;for(const s of[-1,1]){const L=H+(s<0?6:4.4)*z,X=x+s*w*.2-w*.14;B.R(X,y,w*.28,L,TR||RAMP.pale,{clean:1});B.R(X,y+L-2*z,w*.28,z,RAMP.haz,{clean:1})}},bk(B,c){const{x,y,w,z,TR}=c;B.R(x-w*.18,y-z*.6,w*.36,1.8*z,TR||RAMP.pale,{clean:1})}},
 // a hull: two heavy belts of plate, bolted over a third
 hull:{f:[.9,1.1,1.14,1.08,.86],d(B,c){const{x,y,w,h,z,A,D}=c;B.F(x,y+h*.1,w*.78,h*.4,[.86,1,1,.94],A,{clean:1});B.R(x-w*.46,y+h*.56,w*.92,z*.8,[D[3],D[3],D[3],D[3]],{clean:1});B.F(x,y+h*.62,w*.62,h*.3,[1,1,.8],A,{clean:1});for(const s of[-1,1])for(const u of[.2,.38])B.R(x+s*w*.3-z*.5,y+h*u,z,z,[D[3],D[3],D[3],D[3]],{clean:1})}},
 // plain ones, for the people on the Landing
 vest:{f:[.72,1,.94,.78,.6],d(B,c){const{x,y,w,h,z,D,A,J}=c;B.R(x-w*.14,y,w*.28,2*z,J,{clean:1});for(const i of[-1,1]){for(let j=1;j<h-1;j++)B.dot(x-.5+i*w*(.36-.12*j/h),y+j,D[2]);B.dot(x-.5+i*w*.33,y+h*.42,A[0])}B.R(x-w*.14,y+h*.6,w*.28,1,D,{clean:1})}},
 smooth:{f:[.8,1,.96,.76,.54],d(B,c){const{x,y,w,h,z,D,J}=c;B.R(x-w*.12,y,w*.24,z,J,{clean:1});for(let j=0;j<h*.6;j++)B.dot(x+w*.3-j*.7,y+z+j,D[1])}},
 slab:{f:[.8,1,1,.98,.9,.7],d(B,c){const{x,y,w,h,z,D,A}=c;B.F(x,y+z,w*.52,h*.62,[.7,1,1,.4],[A[0],A[1],A[2],A[3]],{clean:1});for(const s of[-1,1])for(let j=1;j<h-1;j++)B.dot(x-.5+s*w*.32,y+j,D[2])}}};
// ---- what it carries on its back. v = seen from the front (0, only what sticks out behind it), from behind (1) or from the side (2, its back is to the left) ----
// pw(f,w): a width near f that has the same evenness as the chest (w = how wide its widest row is), so a piece drawn round x sits on the chest's own middle and not half a pixel to one side
const pw=(f,w)=>{let n=round(f);if((n-round(w))&1)n=n<=1?2:f<n?n-1:n+1;return n};
const PACKS={
 none(){},
 plug(B,{x,y,w,h,z,J,F},v){if(v===2)for(let i=0;i<6*z;i++)B.R(x-w/2-i*.5,y+1-i*.8,2*z,1,i<2*z?J:F,{clean:1});else if(v===1)B.R(x-1.5*z,y-z,3*z,h*.7+z,F,{c:[z,z,0,0]})},
 box(B,{x,y,w,h,z,A,D},v){if(v===2)B.R(x-w/2-3*z,y+1,4*z,h*.8,A);else if(v===1)B.R(x-w*.36,y,w*.72,h*.75,D)},
 sac(B,{x,y,w,M},v){if(v===2)B.R(x-w/2-6,y-3,9,11,M,{c:[3,2,3,2]});else B.R(x-6,y-(v?4:3),12,v?12:11,M,{c:[3,3,3,3]})},
 // two upright vanes between the shoulders
 fins(B,{x,y,w,h,z,A},v){if(v===0)return;if(v===2){B.R(x-w/2-2.4*z,y,3*z,h*.8,A);return}for(const s of[-1,1])B.R(x+s*w*.22-1.2*z,y,2.4*z,h*.85,A,{clean:1})},
 // two sheaths side by side, straight down the back
 sheaths(B,{x,y,w,h,z},v){if(v===0)return;const one=X=>{B.R(X-z,y,2*z,h+z,RAMP.dark,{clean:1});B.R(X-z,y,2*z,z,RAMP.red,{clean:1})};if(v===2)one(x-w/2-1.4*z);else for(const s of[-1,1])one(x+s*1.7*z)},
 // one long sheath, straight down the back
 sheath(B,{x,y,w,h,z,pc},v){if(v===0)return;const X=v===2?x-w/2-1.6*z:x,n=v===2?2.6*z:pw(2.6*z,pc??w);B.R(X-n/2,y,n,h+2*z,RAMP.dark,{clean:1});B.R(X-n/2,y,n,1.4*z,RAMP.steel,{clean:1})},
 // a transformer: a box with three cooling discs round it
 rod(B,{x,y,w,h,z,A,D,eye,pc},v){if(v===0)return;const W=v===2?4*z:pw(w*.6,pc??w),X=v===2?x-w/2-2*z:x,Wd=v===2?W:pw(W+z,pc??w),E=v===2?z:pw(z,pc??w);B.R(X-W/2,y-z,W,h+z,D);for(const q of[.2,.5,.8])B.R(X-Wd/2,y-z+(h+z)*q-z*.5,Wd,z,RAMP.pale,{clean:1});B.R(X-E/2,y-2*z,E,z,[eye,eye,eye,eye],{clean:1})},
 // a cable reel
 reel(B,{x,y,w,h,z,A,pc},v){if(v===2){B.R(x-w/2-4*z,y,4*z,h,RAMP.orange,{clean:1});for(const q of[-4.6,-.6])B.R(x-w/2+q*z,y-1.4*z,1.2*z,h+2.8*z,A,{clean:1})}else if(v===1){const d=pw(max(8*z,min(w,h+2*z)),pc??w),k=pw(2*z,pc??w),X=x+(d&1?.5:0);B.F(X,y-z,d,d,DISC,A,{clean:1});B.F(X,y-z+1.4*z,pw(d-3*z,pc??w),d-2.8*z,DISC,RAMP.orange,{clean:1});B.R(x-k/2,y-z+d/2-z,k,2*z,INKY,{clean:1})}},
 // three bone plates down its back
 spines(B,{x,y,w,h,z,pc},v){for(let i=0;i<3;i++)if(v===2)B.S(x-w/2+z,y+i*2.6*z+z,x-w/2-(4.4-i*.6)*z,y+i*2.6*z-2*z,2*z,1,RAMP.bone,{clean:1});else if(v===1){const n=pw((4-i)*z,pc??w);B.R(x-n/2,y+z+i*2.6*z,n,1.6*z,RAMP.bone,{clean:1})}},
 // wing cases
 shell(B,{x,y,w,h,z,A,D},v){if(v===2)B.F(x-w*.42,y-2*z,w*.7,h+6*z,[.4,.8,1,1,.9,.5],A);else{B.F(x,y-2.4*z,w*1.3,h+(v?7:3)*z,[.5,.9,1,1,.94,.6],v?A:D);if(v)B.R(x-.5,y-2*z,1,h+6*z,INKY,{clean:1})}},
 // a crate and a roll on top of it, roped down
 load(B,{x,y,w,h,z,pc},v){const T=RAMP.tan,O=RAMP.olive;if(v===2){B.R(x-w/2-4.4*z,y+z,5*z,h,T);B.R(x-w/2-4*z,y-z,4.4*z,2.4*z,O,{clean:1});B.R(x-w/2-2.4*z,y-z,1,h+2*z,INKY,{clean:1})}else if(v===1){const W=pw(w*.62,pc??w),X=x-W/2,Y=y+1.6*z,H=round(h*.8),k=pw(1,pc??w);B.R(X-1,Y-1,W+2,H+2,INKY,{clean:1});B.R(X,Y,W,H,T);B.R(X,Y,W,2*z,O,{clean:1});B.R(X,Y+2*z,W,1,INKY,{clean:1});B.R(x-k/2,Y,k,H,INKY,{clean:1})}}, // it stays between the shoulders and under the head
 // two exhaust pipes
 stacks(B,{x,y,w,h,z,hw},v){const r=RAMP.dark,one=(X,Y,l)=>{B.R(X-1.4*z,Y,2.8*z,l,r,{clean:1});B.R(X-1.4*z,Y,2.8*z,z,INKY,{clean:1});B.R(X-1.4*z,Y+2.4*z,2.8*z,z,RAMP.haz,{clean:1})};if(v===2)one(x-w/2-1.4*z,y-6.6*z,h+5*z);else for(const s of[-1,1])one(x+s*max(w*.42,hw/2+1.4*z+2),y-6.6*z,h+(v?5:2)*z)},
 // a flat box with three slots, below the collar. From the front there is nothing of it to see
 nimbus(B,{x,y,w,h,z,A,D},v){if(v===0)return;if(v===2){B.R(x-w/2-2*z,y+z,3*z,h-z,A);for(const q of[.4,.65])B.R(x-w/2-2*z,y+z+(h-z)*q,1.6*z,1,INKY,{clean:1});return}const W=max(8*z,w*.8);B.F(x,y+z,W,h-z,[.7,1,1,.9,.6],D,{clean:1});for(const s of[-1,0,1])B.R(x+s*W*.26-z*.5,y+2.4*z,z,h-4.4*z,INKY,{clean:1})},
 // a pump: a steel cylinder in a housing, no higher than the collar
 derrick(B,{x,y,w,h,z,A,D},v){if(v===0)return;const r=RAMP.steel;if(v===2){B.R(x-w/2-3*z,y+z*.6,4*z,h,D);B.R(x-w/2-2.6*z,y+z*.6,1.6*z,h,r,{clean:1});return}const W=round(w*.66);B.R(x-W/2,y+z*.6,W,h,D,{c:[z,z,0,0]});B.R(x-1.5*z,y+z*.6,3*z,h,r,{clean:1});for(const q of[.36,.7])B.R(x-1.5*z,y+z*.6+h*q,3*z,z*.7,INKY,{clean:1})},
 // a beam across the shoulders, as if it had been nailed up
 beam(B,{x,y,w,h,z},v){const r=RAMP.tan;if(v===2)B.R(x-w/2-2*z,y,2.6*z,2.6*z,r,{clean:1});else B.R(x-w*.5-7*z,y+.4*z,w+14*z,2*z,r,{clean:1});if(v===1)B.R(x-z,y-4*z,2*z,h+4*z,r,{clean:1})},
 // a squat power pack with two slots in it
 block(B,{x,y,w,h,z,A,D},v){if(v===2){B.R(x-w/2-3*z,y,4*z,h+z,A);B.R(x-w/2-2.4*z,y+h*.4,2*z,z,INKY,{clean:1})}else if(v===1){B.R(x-w*.42,y-z,w*.84,h+z,D,{c:[z,z,0,0]});for(const s of[-1,1])B.R(x+s*w*.2-z,y+1.4*z,2*z,z,INKY,{clean:1})}},
 // the plate it hides behind
 wall(B,{x,y,w,h,z,A,D},v){if(v===2)B.R(x-w/2-2.6*z,y-3*z,3*z,h+7*z,A);else B.R(x-w*.66,y-3*z,w*1.32,h+(v?6:2)*z,v?A:D,{c:[2*z,2*z,v?z:0,v?z:0]})},
 // two ribbons
 ribbons(B,{x,y,w,h,z,TR,pc},v){const L=TR||RAMP.red;if(v===0)return;const e=round(pc??w)&1?0:1,X=round(x);for(const s of[-1,1])for(let j=0;j<h+9*z;j++)for(let i=0;i<1.6*z;i++)B.dot(v===2?x-w/2-j*.34-(s>0?z:0)+i:s<0?X-round(z+j*.24)-i:X-e+round(z+j*.24)+i,y+h*.4+j*(s>0&&v===2?.8:1),L[i?2:1])}};
// ---- what the legs hang from. H = half its width, X = its middle, y = the hip line ----
const HIPS={
 belt(B,c){const{X,y,H,z,A,TR,big,dip}=c;if(dip){for(const i of[-1,1])B.R(i<0?X-H:X,y-2*z+(i*dip>0?z:0),H+.5,2*z,A,{c:i<0?[0,0,z,0]:[0,0,0,z]})}else B.R(X-H,y-2*z,H*2,2*z,A,{c:[0,0,z,z]});B.R(X-1.5*z,y-z,3*z,(big?4:3)*z,TR||A,{c:[0,0,z,z]})},
 bow(B,c){const{X,y,H,z,A,TR,dip}=c;for(const i of[-1,1])B.C(round(i<0?X-H-z:X),round(H+z),i,[y-1.4*z+(i*dip>0?z:0),y-3.6*z+(i*dip>0?z:0)],[y+z,y+.4*z],A);B.F(X,y-2*z,2.6*z,5*z,[1,.7,1,.6],TR||A,{clean:1})},
 box(B,c){const{X,y,H,z,A,D,TR}=c;B.R(X-H-.5*z,y-3*z,H*2+z,3*z,A,{c:[0,0,z,z]});B.R(X-1.5*z,y-2*z,3*z,5*z,TR||A,{c:[0,0,z,z]});for(const s of[-1,1])B.dot(X-.5+s*H*.7,y-2*z,D[2])},
 skirt(B,c){const{X,y,H,z,A,D,dir}=c;HIPS.belt(B,c);if(dir!==2)for(const s of[-1,1])B.C(round(s<0?X-H-2.4*z:X+H-.6*z),round(3*z),s,[y-2.4*z,y-1.2*z],[y+3*z,y+4.6*z],s<0?A:D);else B.C(round(X-H*.8),round(H*1.3),1,[y-2.4*z,y-2*z],[y+4*z,y+2.6*z],A)},
 tails(B,c){const{X,y,H,z,A,D,dir}=c;HIPS.belt(B,c);if(dir===1)for(const s of[-1,1])B.C(round(s<0?X-H:X+.6*z),round(H-.2*z),s,[y-z,y-z],[y+6*z,y+8*z],s<0?A:D);else if(dir===2)B.C(round(X-H-1.4*z),round(2.4*z),-1,[y-2*z,y],[y+3*z,y+7*z],D)},
 // a long coat, open in front
 coat(B,c){const{X,y,H,z,A,D,dir,L}=c;HIPS.belt(B,c);if(dir===2)B.C(round(X-H-3*z),round(H+2.4*z),-1,[y-2*z,y-z],[y+L*.5,y+L],A);else for(const s of[-1,1])B.C(round(s<0?X-H-(dir?.6:3)*z:X+(dir?1:H/z-.4)*z),round(dir?H-.4*z:3.4*z),s,[y-2*z,y-z],[y+L*.82,y+L],s<0?A:D)},
 pouch(B,c){const{X,y,H,z,A,D,dir}=c;HIPS.belt(B,c);for(const s of dir===2?[-.2]:[-1,1])B.R(X+s*(H+.4*z)-1.5*z,y-1.6*z,3*z,3.4*z,[A[0],A[1],A[2],A[3]],{clean:1})},
 // plates that stand out over the thighs like a bell
 bell(B,c){const{X,y,H,z,A,D,dir}=c;HIPS.belt(B,c);if(dir===2)B.C(round(X-H*1.1),round(H*2),1,[y-2.4*z,y-2*z],[y+6*z,y+4.4*z],A);else for(const s of[-1,1])B.C(round(s<0?X-H-3.4*z:X+1.2*z),round(H+2.2*z),s,[y-2.4*z,y-z],[y+2*z,y+6.6*z],s<0?A:D)},
 // a holster and a coil of rope
 coil(B,c){const{X,y,H,z,dir}=c;HIPS.belt(B,c);const q=dir===2?-.2:dir===1?1:-1;for(const j of[0,1,2])B.R(X+q*(H+.6*z)-1.6*z,y-2*z+j*1.8*z,3.2*z,z,RAMP.orange,{clean:1})},
 // a bone girdle
 bones(B,c){const{X,y,H,z}=c;for(const s of[-1,1])B.S(X,y+z,X+s*(H+z),y-3*z,2.4*z,1.4*z,RAMP.bone,{clean:1});B.R(X-z*.75,y-z,1.5*z,4*z,RAMP.bone,{clean:1})}};
// ---- shoulders. x = left edge, w = width, y = top, h = height, s = which way out is, C = its paint ----
const PADS={
 // a plain round cap
 cap(B,{x,y,w,h,C,z,TR}){B.F(x+w/2,y-z,w+z,h+1.6*z,[.6,.92,1,1,.86],C,{clean:1});B.R(x,y+h-.4*z,w,z*.8,TR||deep(C),{clean:1})},
 wedge(B,{x,y,w,h,s,C,z,TR,k3}){B.R(x,y,w,h,C,{c:s<0?[0,z,w*.5,0]:[z,0,0,w*.5]});B.R(s<0?x:x+w-ceil(w*.35),y-z+(z>1?1:0),ceil(w*.35),z,TR||C,{clean:1});if(TR)B.R(s<0?x:x+1,y,w-1,1,TR,{clean:1});if(w>3)B.dot(x+w/2,y+h*.45,k3)},
 // two gas bottles in a rack
 bottles(B,{x,y,w,h,C,z,TR}){for(const i of[-1,1]){const X=x+w/2+i*1.9*z;B.F(X,y-5*z,3.4*z,h+6*z,[.5,.9,1,1,1,1],C,{clean:1});B.R(X-1.7*z,y-2*z,3.4*z,z,TR||RAMP.haz,{clean:1})}B.R(x-z*.6,y+h-z,w+1.2*z,1.8*z,RAMP.dark,{clean:1})},
 // a low plate with two aerials
 mast(B,{x,y,w,h,s,C,z,TR}){const X=x+w/2;B.S(X+s*z,y,X+s*2.4*z,y-9*z,1,1,RAMP.steel,{clean:1});B.S(X-s*z,y,X-s*z*.6,y-5*z,1,1,RAMP.steel,{clean:1});B.R(X+s*2.4*z-z*.5,y-9.6*z,z,z,RAMP.haz,{clean:1});B.R(x-z*.4,y,w+z*.8,h,C,{c:s<0?[z,0,0,0]:[0,z,0,0]});B.R(x,y+h*.5,w,1,TR||deep(C),{clean:1})},
 flare(B,{x,y,w,h,s,C,z,TR,k3}){B.C(round(s>0?x:x-3*z),round(w+3*z),s,[y,y-2.4*z,y-6.4*z],[y+h+1.6*z,y+h+z,y-z],C);if(TR)B.C(round(s>0?x+w*.4:x-3*z),round(w*.6+3*z),s,[y-2*z,y-6.4*z],[y-z,y-5*z],TR);B.dot(x+w*.45,y+h*.5,k3);B.dot(x+w*.45+s*2*z,y+h*.4,k3)},
 // one tall plate on the outside, from the ear to the elbow
 pylon(B,{x,y,w,h,s,C,z,TR}){const X=s>0?x+w-1.6*z:x-1.8*z;B.R(x,y,w,h,deep(C),{clean:1});B.R(X,y-6*z,3.4*z,h+11*z,C,{c:s<0?[2*z,0,z,0]:[0,2*z,0,z]});B.R(X+(s>0?1:1.4)*z,y-2*z,z,h+3*z,TR||INKY,{clean:1})},
 ball(B,{x,y,w,h,s,C,z,TR}){const d=w+2*z,X=x+w/2+s*z*.7;B.F(X,y-2*z,d,h+3.6*z,[.5,.88,1,1,1,.88,.6],C,{clean:1});B.R(X-d*.4,y+h-z*.2,d*.8,z,TR||deep(C),{clean:1})},
 // lames laced together, spreading as they go down
 lames(B,{x,y,w,h,s,C,z,TR}){for(let r=0;r<4;r++){const q=r*z*.8;B.R(s>0?x+q*.6:x-q*1.2,y-1.6*z+r*2.6*z,w+q*.6,1.7*z,C,{clean:1});if(r<3)B.R(s>0?x+q*.6:x-q*1.2,y+.1*z+r*2.6*z,w+q*.6,z*.9,TR||[RAMP.red[1],RAMP.red[1],RAMP.red[2],RAMP.red[3]],{clean:1})}},
 // swept out to a point
 dart(B,{x,y,w,h,s,C,z,TR}){const a=s>0?x:x+w;B.S(a,y+h*.4,a+s*(w+5*z),y-3*z,h+z,1,C,{clean:1});B.S(a+s*w*.5,y+h*.4,a+s*(w+3*z),y-z*.8,1,1,TR||deep(C),{clean:1})},
 // three long feathers of plate
 feathers(B,{x,y,w,h,s,C,z,TR}){const X=x+w/2-s*z;for(const[a,b,r]of[[s*3.6,8,2],[s*6,4.4,1],[s*6.6,-.6,0]])B.S(X,y+z,X+a*z,y+b*z,2.8*z,1.4*z,r?C:TR||C,{clean:1});B.R(x+z*.4,y-z*.6,w-z*.8,2.4*z,C,{clean:1})},
 // two square plates, the upper one over the lower, heavy enough to pull the shoulders down
 mantle(B,{x,y,w,h,s,C,z,TR}){const X=s>0?x-z*.4:x-1.8*z,W=w+2.2*z;B.C(round(s>0?x+z*.2:x-1.2*z),round(W-z),s,[y+z,y+1.6*z],[y+h+4.6*z,y+h+3.4*z],deep(C),{clean:1});B.C(round(X),round(W),s,[y-1.4*z,y-.6*z,y+.6*z],[y+h+1.6*z,y+h+1.8*z,y+h+z],C);B.R(X+(s>0?z*.4:z*.6),y+h+.2*z,W-z,1,TR||deep(C),{clean:1})},
 // a horn that turns up
 horn(B,{x,y,w,h,s,C,z,TR}){const X=x+w/2;B.R(x,y,w,h,C,{c:s<0?[z,0,z,0]:[0,z,0,z]});B.S(X+s*z,y+h*.3,X+s*5*z,y-1.6*z,3*z,2.4*z,RAMP.bone,{clean:1});B.S(X+s*5*z,y-1.6*z,X+s*3.6*z,y-7*z,2.4*z,1,RAMP.bone,{clean:1});B.R(x,y+h*.6,w,1,TR||deep(C),{clean:1})},
 // a tower with teeth on top
 tower(B,{x,y,w,h,C,z,TR}){const W=round(w+2.4*z),X=round(x+w/2-W/2);B.R(X,y-z,W,h+3.4*z,C);for(let i=0;i<3;i++)B.R(X+i*(W-1.8*z)/2,y-3*z,1.8*z,2.2*z,C,{clean:1});B.R(X+W/2-z*.5,y+z,z,2*z,TR||INKY,{clean:1})},
 // an insulator: discs on a rod
 insulator(B,{x,y,w,h,C,z,TR}){const X=x+w/2;B.R(X-z*.5,y-7*z,z,8*z,RAMP.joint,{clean:1});for(let i=0;i<3;i++)B.R(X-(1.6+i*.5)*z,y-6*z+i*2.2*z,(3.2+i)*z,1.2*z,TR||RAMP.pale,{clean:1});B.R(X-z*.5,y-8*z,z,z,RAMP.bTeal,{clean:1});B.F(X,y,w+z,h+z,[.8,1,1,.9],C,{clean:1})},
 rag(B,{x,y,w,h,s,C,z,TR}){const n=round(w+2*z);for(let i=0;i<n;i++){const L=h+2*z+round(rnd(i+3,s+5,9)*5*z);for(let j=0;j<L;j++)B.dot((s>0?x:x-2*z)+i,y-z*.6+j-(i>0&&i<n-1?1:0),TR&&j<z?TR[0]:j===0?C[0]:i===0?C[1]:j>L-3?C[3]:(i+j)%4?C[2]:C[3])}},
 // half a beetle
 shell(B,{x,y,w,h,s,C,z,TR}){const X=x+w/2+s*z,W=w+3*z;B.F(X,y-2.4*z,W,h+6.4*z,[.4,.8,1,1,1,.86,.5],C,{clean:1});B.S(X-s*z*.6,y-2*z,X+s*z*1.4,y+h+3*z,1,1,TR||INKY,{clean:1});B.R(X-W*.28,y-z*.4,z,z,[C[0],C[0],C[0],C[0]],{clean:1})},
 // a drum of cable, seen from its end
 reel(B,{x,y,w,h,s,C,z,TR}){const d=round(w+3*z),X=x+w/2+s*z*.6,Y=y-2.6*z;B.F(X,Y,d,d,DISC,C,{clean:1});B.F(X,Y+1.4*z,d-2.8*z,d-2.8*z,DISC,TR||RAMP.orange,{clean:1});B.R(X-z,Y+d/2-z,2*z,2*z,INKY,{clean:1})},
 // spines
 quills(B,{x,y,w,h,s,C,z,TR}){const X=x+w/2;for(const[a,b]of[[-.6,-7],[3,-6.4],[6.4,-3]])B.S(X+s*a*z*.3,y+z,X+s*a*z,y+b*z,2.2*z,1,TR||RAMP.bone,{clean:1});B.F(X,y-z*.4,w,h+z,[.7,1,1,.7],C,{clean:1})},
 // a crate, strapped on
 crate(B,{x,y,w,h,C,z,TR}){const X=round(x-z*.5),W=w+z;B.R(X,y-2*z,W,h+2*z,RAMP.tan,{clean:1});B.R(X,y-2*z,W,z,flat3(RAMP.tan),{clean:1});B.R(X,y-.4*z,W,1,INKY,{clean:1});B.R(x+w/2-z*.5,y-2*z,z,h+2*z,TR||RAMP.dark,{clean:1});B.R(x,y+h-z,w,2*z,C,{clean:1})},
 // a pipe that opens upward, on a square block
 stack(B,{x,y,w,h,s,C,z,TR}){const X=x+w/2+s*z;B.S(X,y,X+s*2.4*z,y-6*z,3*z,3*z,RAMP.dark,{clean:1});B.R(X+s*2.4*z-2*z,y-7*z,4*z,1.4*z,RAMP.steel,{clean:1});B.R(X+s*2.4*z-z,y-7*z,2*z,z*.8,INKY,{clean:1});B.R(x-z*.4,y-z,w+z*.8,h+2*z,C,{c:s<0?[z,0,0,0]:[0,z,0,0]});B.R(x-z*.4,y+h*.5,w+z*.8,z,TR||RAMP.haz,{clean:1})},
 // two blades that stand up beside the head
 wings(B,{x,y,w,h,s,C,z,TR}){const X=x+w/2;B.S(X,y+h,X+s*6*z,y-4*z,2.6*z,1,deep(C),{clean:1});B.S(X-s*z*.4,y+h,X+s*2.6*z,y-9*z,w*.9,1,C,{clean:1});B.R(x,y+h*.5,w,z,TR||C,{clean:1})},
 // a drill bit, pointing out
 cone(B,{x,y,w,h,s,C,z,TR}){const n=round(w+5*z),H=h+4.4*z,D=TR||deep(C);for(let i=0;i<n;i++){const v=max(1,round(H*(1-i/n))),X=s>0?x+i:x+w-1-i,q=floor(i/z)%3===2;for(let j=0;j<v;j++)B.dot(X,round(y+h*.42-v/2)+j,q?D[TR?1:2]:j===0?C[0]:j>v*.66?C[2]:C[1])}},
 // plain ones, for the people on the Landing
 cube(B,{x,y,w,h,s,C,z,TR}){const D=deep(C);B.R(x,y-z,w,h+2*z,C,{c:s<0?[z,0,0,0]:[0,z,0,0]});B.R(x+z*.6,y+h*.5,w-z*1.2,1,TR||D,{clean:1});B.dot(x+w/2,y+h*.9,D[3])},
 dome(B,{x,y,w,h,s,C,z,TR}){B.F(x+w/2+s*z*.4,y-z,w+z,h+2.6*z,[.56,.88,1,1,1,.94],C);B.R(x+(s>0?z:0),y+h+.6*z,w-z,1,TR||deep(C),{clean:1})}};
// ---- legs. t = thigh at the hip and the knee, s = shin at the knee and the ankle: how much wider than plain. cuff = [from, extra at its top, extra at the ankle], bands and slots = how far down the shin or the thigh.
// on = pieces bolted to it: [bone (0 thigh, 1 shin), from, to, width there, width there (10 and up = that much over 10 wider than the leg), how far out there, how far out there, how far forward there (from the side), how far forward there, what it is made of (none = its plate)]. disc = [how far down the shin, how much wider than the leg]: a wheel ----
const GAMS={
 plain:{t:[1,0],s:[1,0],foot:'toes'},
 // work boots, turned down at the top
 turned:{t:[0,0],s:[0,0],cuff:[.4,1,1],foot:'shoe',on:[[1,.24,.46,12,12,0,0,0,0,'rust']]},
 // a magazine box on each thigh
 boxed:{t:[0,0],s:[0,0],foot:'shoe',knee:'cap',on:[[1,.02,.78,3,3,2.7,2.7,-2.7,-2.7,'olive'],[1,.24,.42,3,3,2.7,2.7,-2.7,-2.7,'haz']]},
 pillar:{t:[1,1],s:[1,3],foot:'block',band:[.72],knee:'cap'},
 stick:{t:[-1,-1],s:[-1,-1],cuff:[.3,1,0],foot:'claw',bare:1},
 // greaves that stand up past the knee
 greave:{t:[0,0],s:[0,0],foot:'shoe',knee:'gap',on:[[1,-.34,1.02,12.4,11,0,0,1.2,.6],[1,-.1,.8,1,1,.4,.2,1.8,1.2,'joint']]},
 // a spike on the knee, a long toe
 lancet:{t:[1,0],s:[0,-1],foot:'point',knee:'gap',on:[[1,.5,-.02,3,1,.8,5,1,4.6],[1,-.1,.3,12,10,0,0,.6,.4]]},
 // blades down the calf
 bladed:{t:[0,0],s:[0,-1],foot:'heel',knee:'round',on:[[1,.98,.04,2,1,1.4,5,-1,-5,'steel']]},
 // the legs of a sprinter: heavy thigh, no calf, a sprung blade for a foot
 sprung:{t:[2,0],s:[-1,-1],foot:'skate',knee:'cap',digit:1,on:[[1,0,1,1,1,1.4,.8,-2,-1,'red']]},
 // wide trousers of plate
 hakama:{t:[0,0],s:[-1,-1],cuff:[.18,0,3],foot:'point',knee:'gap'},
 // irons, and the end of a chain
 shackled:{t:[1,0],s:[0,0],foot:'splay',knee:'gap',on:[[1,.5,.8,12,12,0,0,0,0,'steel'],[1,.8,1.1,1,1,3,3.4,-2.4,-3,'steel']]},
 // stilts
 stilt:{t:[-1,-1],s:[-1,-1],foot:'spike',knee:'ball'},
 // stacked blocks
 bastion:{t:[2,2],s:[2,2],foot:'block',knee:'gap',band:[.46],slot:[.4,.7]},
 // discs on a rod
 insulated:{t:[0,0],s:[-1,-1],foot:'toe2',knee:'cap',on:[[1,.14,.2,14,14,0,0,0,0],[1,.46,.52,13,13,0,0,0,0],[1,.78,.84,12,12,0,0,0,0]]},
 // rags
 ragged:{t:[0,0],s:[0,-1],foot:'point',knee:'gap',on:[[1,-.1,1,3,1,2.2,3.8,-2,-4.4,'rust'],[1,.3,.4,11,11,0,0,0,0,'rust']]},
 // an insect's: thin, spurred, the knees out
 spurred:{t:[-1,-1],s:[-1,-2],foot:'claw',knee:'round',digit:1,on:[[1,.56,.16,2,1,.8,4.8,-1,-4.8,'bone'],[1,.96,.66,2,1,.8,4,-1,-4,'bone']]},
 // climbing irons
 spiked:{t:[1,0],s:[0,0],foot:'shoe',knee:'gap',on:[[0,.3,.62,12,12,0,0,0,0,'orange'],[1,.55,.96,2,1,1.4,4.4,1,4.4,'steel']]},
 digit:{t:[3,0],s:[0,-1],foot:'claw',knee:'gap',digit:1},
 // short and thick, on hooves
 hoofed:{t:[2,1],s:[0,1],cuff:[.5,1,3],foot:'hoof',knee:'gap',on:[[1,.44,.56,13,13,0,0,0,0,'tan']]},
 // a ram behind each shin
 ram:{t:[2,1],s:[1,1],foot:'block',knee:'cap',on:[[1,-.36,.8,2,2,3,3,-3,-3,'steel'],[1,.3,.52,12,12,0,0,0,0,'haz']]},
 // a wheel on the outside of each shin
 wheel:{t:[0,0],s:[0,0],foot:'splay',knee:'cap',disc:[.56,4.6]},
 slim:{t:[0,0],s:[0,-1],foot:'point',knee:'round'},
 boot:{t:[0,0],s:[0,0],cuff:[.42,1,2],foot:'shoe',band:[.42]},
 brick:{t:[2,1],s:[2,1],foot:'splay',knee:'gap',slot:[.4,.7],band:[.5]},
 long:{t:[0,0],s:[1,-1],foot:'heel',knee:'spike',fin:1}};
// how a foot looks from the side: [length of the toe, how thick it is, heel sticking out, last pixel]
const SOLES={toes:[3,1,1,0],shoe:[3,1,0,0],block:[2,2,1,0],splay:[4,1,2,'c'],point:[5,1,0,0],heel:[4,1,1,'h'],claw:[3,1,1,'c'],toe2:[5,1,1,0],hoof:[1,2,0,0],spike:[0,1,0,0],skate:[7,1,2,0]};
