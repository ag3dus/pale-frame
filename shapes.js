// ===== SHAPES: what sets one machine's body apart from the next. The machines are built from these, and so are you once you wear their parts =====
// Heads, letter by letter: from the front, from behind, and turned three quarters to the right.
// 1-4 = armour, light to deep. e = the eye, E = its bright core, k = the socket round it, t = trim, j = joint, o = a hole, b = bone, m = muscle
const FACES={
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
..11122.. ..11122.. ..11122..
.1111222. .1111222. .1111222.
112222223 112222223 112222223
12kkkkk23 122222223 1222kkkkk
12kEEek23 124444423 1222kEEek
12kEeek33 124222433 1222kEeek
12kkkkk33 124444433 1222kkkkk
112222233 112222233 112222233
.13.3.33. .1333333. .133.3.33`,
 governor:`
...1... ...1... ...1...
..112.. ..112.. ..1122.
.112223 .112223 .112222
11.E.23 1122223 1122.E.
12kek23 1224223 1122kek
1EkekE3 1224223 122EkeE
1ekeke3 1224223 122ekee
1ekeke3 1224233 122ekee
.k2e2k. .122233 .12k2e2
.122233 .122233 .122233
..133.. ..133.. ..2333.`,
 deepwell:`
....1.... ....1.... ....1....
...112... ...112... ...112...
.1112223. .1112223. .1112223.
112222223 112222223 112222223
1kkk2kkk3 122222223 1222kkkkk
1kEk2kEk3 124242423 1222kEkkE
1kek2kek3 124242423 1222kekke
1kkk2kkk3 124242433 1222kkkkk
.1122233. .1122233. .11222233
..1.3.3.. ..13333.. ..1.3.33.`,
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
..11122.. ..11122.. .111122..
.1222223. .1222223. .1222222.
112kkk223 112222223 1122kkkk3
12kkEkk23 122444223 122kkEek3
12kEEek33 122222233 122kEeek3
.12kkk33. .1222233. .122kkk3.
..23333.. ..23333.. ..33333..`,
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

// A head in another size: the row or column that looks most like its neighbour goes, or comes twice, so the eye stays the eye. gr = -1 light, 1 heavy, 2 on a frame that carries boss parts
const HEADSIZE=[.86,1,1.16,1.32];
function resize(rows,w,h){let P=rows.map(r=>[...r]);const flip=Q=>Q[0].map((_,i)=>Q.map(r=>r[i])),v=c=>c==='.'?3:/[eEk]/.test(c)?4:1,
  one=(Q,n)=>{let b=0,m=1e9;const W_=Q[0].length;for(let i=0;i<W_-1;i++){let t=abs(i-(W_-2)/2)*.12;for(const r of Q)if(r[i]!==r[i+1])t+=max(v(r[i]),v(r[i+1]));else if(/[eEk]/.test(r[i]))t+=1.2;if(t<m){m=t;b=i}}return Q.map(r=>n<0?[...r.slice(0,b),...r.slice(b+1)]:[...r.slice(0,b+1),...r.slice(b)])};
 while(P[0].length!==w)P=one(P,w-P[0].length);P=flip(P);while(P[0].length!==h)P=one(P,h-P[0].length);return flip(P).map(r=>r.join(''))}
const faceOf=(()=>{const C={};return(n,gr=0)=>C[n+gr]||(C[n+gr]=(()=>{const r=FACES[n].trim().split('\n').map(l=>l.split(' ')),w=max(...r.map(q=>max(...q.map(s=>s.length)))),h=r.length,v=[0,1,2].map(i=>r.map(q=>q[i].padEnd(w,'.')));if(!gr)return{w,h,v};const k=HEADSIZE[gr+1],W_=round(w*k),H_=round(h*k);return{w:W_,h:H_,v:v.map(q=>resize(q,W_,H_))}})())})();
// ---- the tools a body is drawn with: painter() in mechs.js, plus these three ----
// spine of numbers read at any point between 0 and 1
const along=(L,v)=>{v=clamp(v,0,1)*(L.length-1);const i=min(L.length-2,floor(v));return L[i]+(L[i+1]-L[i])*(v-i)};
function shaper(B){const{dot,row}=B;
 // a plate given by how wide it is from top to bottom: f = half widths, x = its middle
 B.F=(x,y,w,h,f,r,o)=>{h=max(1,round(h));const L=[],Q=[];x=round(x*2)/2;y=round(y);for(let j=0;j<h;j++){const s=max(.5,w/2*along(f,h<2?0:j/(h-1))),a=round(x-s);L.push(a);Q.push(max(a,round(x+s)-1))}B.fill(y,L,Q,r,o)};
 // a plate given column by column: how high it starts and ends, from its inner side to its outer one. s = which way out is
 B.C=(x,w,s,t,b,r)=>{w=round(w);for(let i=0;i<w;i++){const u=w<2?0:i/(w-1),X=s>0?x+i:x+w-1-i,a=round(along(t,u)),e=round(along(b,u));for(let y=a;y<e;y++)dot(X,y,y===a?r[0]:y===e-1&&e-a>2?r[3]:(s>0?i===w-1:i===0)?r[2]:u*.5+(y-a)/(e-a)*.6>.62?r[2]:r[1])}};
 return B}

// ---- chests. f = the outline, d = what is cut into it. c = {x: middle of the chest as it is turned, w, h, y, z, A: its paint, D: darker, J, eye} ----
const CHESTS={
 crop:{f:[1,1,.92,.58],d(B,c){const{x,y,w,h,z,D,J,TR}=c,q=w*.22;B.R(x-w*.28,y,w*.56,z,TR||J,{clean:1});for(const i of[-1,1])for(let j=0;j<h*.5;j++)B.dot(x-.5+i*(q*(1-j/h)),y+z+1+j,D[1]);B.R(x-q*.6,y+h*.62,q*1.2,z,D,{clean:1})}},
 block:{f:[.94,1,1,1,.94,.8],d(B,c){const{x,y,w,h,z,D,J}=c;B.R(x-w*.16,y,w*.32,z,J,{clean:1});for(let j=z;j<h-1;j++)B.dot(x-.5,y+j,D[2]);for(const i of[-1,1]){B.R(x+i*w*.27-w*.15,y+h*.56,w*.3,1,D,{clean:1});B.dot(x+i*w*.27,y+h*.28,c.A[0])}}},
 vest:{f:[.72,1,.94,.78,.6],d(B,c){const{x,y,w,h,z,D,A,J}=c;B.R(x-w*.14,y,w*.28,2*z,J,{clean:1});for(const i of[-1,1]){for(let j=1;j<h-1;j++)B.dot(x-.5+i*w*(.36-.12*j/h),y+j,D[2]);B.dot(x-.5+i*w*.33,y+h*.42,A[0])}B.R(x-w*.14,y+h*.6,w*.28,1,D,{clean:1})}},
 barrel:{f:[.96,1,1,.96,.82,.62],d(B,c){const{x,y,w,h,z,D,A}=c;for(const v of[.2,.5]){for(let i=0;i<w*.3;i++)for(const s of[-1,1]){const Y=y+h*v+i*.62;B.dot(x-.5+s*(i+.5),Y,A[0]);B.dot(x-.5+s*(i+.5),Y+1,D[2])}}for(const s of[-1,1])B.dot(x-.5+s*w*.38,y+z,D[3])}},
 round:{f:[.64,.9,1,1,.92,.66],d(B,c){const{x,y,w,h,z,A,D}=c;for(const s of[-1,1])for(let j=-2*z;j<z;j++)for(let i=0;i<z+1;i++)B.dot(x-.5+s*(w*.2+i+(z>j?0:0)),y+j,j===-2*z?A[0]:s<0?A[1]:A[2]);B.R(x-w*.12,y+h*.5,w*.24,h*.34,D,{clean:1});B.dot(x-.5,y+h*.36,A[0])}},
 keel:{f:[1,.97,.86,.66,.44],d(B,c){const{x,y,w,h,z,A,D}=c;for(let j=0;j<h;j++){B.dot(x-.5,y+j,A[0]);if(j>h*.25){B.dot(x-1.5,y+j,D[1]);B.dot(x+.5,y+j,D[2])}}for(const s of[-1,1])B.dot(x-.5+s*w*.3,y+h*.3,D[2])}},
 ribs:{f:[1,.96,.86,.76,.66],d(B,c){const{x,y,w,h,z,A,D}=c;for(let j=2*z;j<h;j+=2*z)for(let i=-w*.5*(1-.34*j/h)+1;i<w*.5*(1-.34*j/h)-1;i++)if(abs(i)>z)B.dot(x+i,y+j,D[2]);for(let j=0;j<h;j++)B.dot(x-.5,y+j,j%2?A[0]:A[1])}},
 spine:{f:[.86,1,.88,.68,.5],d(B,c){const{x,y,w,h,z,A,D}=c;B.F(x,y,w*.36,h,[1,1,.8,.5],[A[0],A[0],A[1],A[2]],{clean:1});for(const s of[-1,1])for(let j=z;j<h*.8;j++)B.dot(x-.5+s*(w*.2+1),y+j,D[2])}},
 smooth:{f:[.8,1,.96,.76,.54],d(B,c){const{x,y,w,h,z,D,J}=c;B.R(x-w*.12,y,w*.24,z,J,{clean:1});for(let j=0;j<h*.6;j++)B.dot(x+w*.3-j*.7,y+z+j,D[1])}},
 cage:{f:[.7,1,1,.9,.6],r:'flesh',d(B,c){const{x,y,w,h,z,A,eye}=c;for(let j=0;j<h;j+=2*z)for(let i=-w*.46;i<w*.46;i++)B.dot(x+i,y+j,abs(i)<w*.12?A[0]:i<0?A[1]:A[2]);for(let j=0;j<2*z;j++)for(let i=0;i<2*z;i++)B.dot(x-z+i,y+h*.42+j,i+j?eye:c.hot?'#fff':eye)}},
 panel:{f:[.84,1,1,1,1,.94],d(B,c){const{x,y,w,h,z,D,A}=c,a=max(2,round(w*.26)),b=max(2,round(h*.28));for(const s of[-1,1])for(const v of[.16,.58]){const X=round(x+s*w*.24-a/2),Y=round(y+h*v);for(let j=0;j<b;j++)for(let i=0;i<a;i++)B.dot(X+i,Y+j,j===b-1&&i?A[0]:D[2])}}},
 tac:{f:[.96,1,1,1,.92],d(B,c){const{x,y,w,h,z,D,A,J}=c;for(let j=0;j<h*.6;j++)B.dot(x-w*.34+j*1.1,y+j,J[1]);for(const s of[-1,0,1])B.R(x+s*w*.28-w*.11,y+h*.6,max(2,w*.2),max(2,h*.3),D,{clean:1});B.dot(x+w*.28,y+h*.26,A[0]);B.dot(x+w*.28,y+h*.26+1,D[3])}},
 slab:{f:[.8,1,1,.98,.9,.7],d(B,c){const{x,y,w,h,z,D,A}=c;B.F(x,y+z,w*.52,h*.62,[.7,1,1,.4],[A[0],A[1],A[2],A[3]],{clean:1});for(const s of[-1,1])for(let j=1;j<h-1;j++)B.dot(x-.5+s*w*.32,y+j,D[2])}},
 wrap:{f:[.88,.94,.84,.7,.58],d(B,c){const{x,y,w,h,z,D,A}=c;for(const o of[.5,2.9,5.3])for(let i=-w*.42;i<w*.42;i++){const Y=o*z+(i+w/2)*.42;if(Y<h-.5)B.dot(x+i,y+Y,D[2])}B.dot(x-.5,y,A[0])}}};
// ---- what the legs hang from. H = half its width, X = its middle, y = the hip line ----
const HIPS={
 belt(B,c){const{X,y,H,z,A,TR,big,dip}=c;if(dip){for(const i of[-1,1])B.R(i<0?X-H:X,y-2*z+(i*dip>0?z:0),H+.5,2*z,A,{c:i<0?[0,0,z,0]:[0,0,0,z]})}else B.R(X-H,y-2*z,H*2,2*z,A,{c:[0,0,z,z]});B.R(X-1.5*z,y-z,3*z,(big?4:3)*z,TR||A,{c:[0,0,z,z]})},
 bow(B,c){const{X,y,H,z,A,TR,dip}=c;for(const i of[-1,1])B.C(round(i<0?X-H-z:X),round(H+z),i,[y-1.4*z+(i*dip>0?z:0),y-3.6*z+(i*dip>0?z:0)],[y+z,y+.4*z],A);B.F(X,y-2*z,2.6*z,5*z,[1,.7,1,.6],TR||A,{clean:1})},
 box(B,c){const{X,y,H,z,A,D,TR}=c;B.R(X-H-.5*z,y-3*z,H*2+z,3*z,A,{c:[0,0,z,z]});B.R(X-1.5*z,y-2*z,3*z,5*z,TR||A,{c:[0,0,z,z]});for(const s of[-1,1])B.dot(X-.5+s*H*.7,y-2*z,D[2])},
 skirt(B,c){const{X,y,H,z,A,D,TR,dir}=c;HIPS.belt(B,c);if(dir!==2)for(const s of[-1,1])B.C(round(s<0?X-H-2.4*z:X+H-.6*z),round(3*z),s,[y-2.4*z,y-1.2*z],[y+3*z,y+4.6*z],s<0?A:D);else B.C(round(X-H*.8),round(H*1.3),1,[y-2.4*z,y-2*z],[y+4*z,y+2.6*z],A)},
 tails(B,c){const{X,y,H,z,A,D,dir}=c;HIPS.belt(B,c);if(dir===1)for(const s of[-1,1])B.C(round(s<0?X-H:X+.6*z),round(H-.2*z),s,[y-z,y-z],[y+6*z,y+8*z],s<0?A:D);else if(dir===2)B.C(round(X-H-1.4*z),round(2.4*z),-1,[y-2*z,y],[y+3*z,y+7*z],D)},
 pouch(B,c){const{X,y,H,z,A,D,dir}=c;HIPS.belt(B,c);for(const s of dir===2?[-.2]:[-1,1])B.R(X+s*(H+.4*z)-1.5*z,y-1.6*z,3*z,3.4*z,[A[0],A[1],A[2],A[3]],{clean:1})}};
// ---- shoulders. x = left edge, w = width, y = top, h = height, s = which way out is, C = its paint ----
const PADS={
 wedge(B,{x,y,w,h,s,C,z,TR,k3}){B.R(x,y,w,h,C,{c:s<0?[0,z,w*.5,0]:[z,0,0,w*.5]});B.R(s<0?x:x+w-ceil(w*.35),y-z+(z>1?1:0),ceil(w*.35),z,TR||C,{clean:1});if(TR)B.R(s<0?x:x+1,y,w-1,1,TR,{clean:1});if(w>3)B.dot(x+w/2,y+h*.45,k3)},
 ball(B,{x,y,w,h,s,C,z,TR}){const d=w+z*.4;B.F(x+w/2+s*z*.3,y-z,d,d+z*.4,[.5,.9,1,1,.88,.5],C);if(TR)B.R(x+1,y+d*.4,w-1,1,TR,{clean:1})},
 cube(B,{x,y,w,h,s,C,z,TR}){const D=deep(C);B.R(x,y-z,w,h+2*z,C,{c:s<0?[z,0,0,0]:[0,z,0,0]});B.R(x+z*.6,y+h*.5,w-z*1.2,1,TR||D,{clean:1});B.dot(x+w/2,y+h*.9,D[3])},
 wing(B,{x,y,w,h,s,C,z,TR}){const D=deep(C);B.C(round(s>0?x+w*.3:x+w*.7-(w*.7+2*z)),round(w*.7+2*z),s,[y,y-3*z,y-5.6*z],[y+h+2*z,y+h*.7,y-2*z],TR||C);B.R(x+(s>0?0:w*.4),y,w*.6,h,C,{c:s<0?[0,z,0,0]:[z,0,0,0]});B.dot(x+w/2,y+h*.5,D[3])},
 flare(B,{x,y,w,h,s,C,z,TR,k3}){B.C(round(s>0?x:x-2*z),round(w+2*z),s,[y,y-1.6*z,y-4*z],[y+h+1.6*z,y+h+z,y+h*.2],C);if(TR)B.C(round(s>0?x+w*.4:x-2*z),round(w*.6+2*z),s,[y-1.2*z,y-4*z],[y-.2*z,y-3*z],TR);B.dot(x+w*.45,y+h*.5,k3);B.dot(x+w*.45+s*2*z,y+h*.4,k3)},
 dome(B,{x,y,w,h,s,C,z,TR}){B.F(x+w/2+s*z*.4,y-z,w+z,h+2.6*z,[.56,.88,1,1,1,.94],C);B.R(x+(s>0?z:0),y+h+.6*z,w-z,1,TR||deep(C),{clean:1})},
 lames(B,{x,y,w,h,s,C,z,TR}){for(let r=0;r<3;r++){const q=r*z*.7;B.R(s>0?x:x+q,y-z+r*2*z,w-q,z+(z>1?1:0),r===1?C:C,{clean:1});B.R(s>0?x:x+q,y+r*2*z+(z>1?1:0),w-q,1,deep(C),{clean:1})}if(TR)B.R(x,y-z,w,1,TR,{clean:1})},
 flat(B,{x,y,w,h,s,C,z,TR}){B.R(s>0?x:x-z,y,w+z,h-z*.6,C,{c:s<0?[z,0,z,0]:[0,z,0,z]});B.R(s>0?x+w:x-2*z,y-z*.4,2*z,z,TR||C,{clean:1})},
 slab(B,{x,y,w,h,s,C,z,TR}){const v=max(3*z,w*.72),X=x+w/2-v/2+s*z*.5;B.R(X,y-z,v,h+4*z,C,{c:s<0?[z,0,0,0]:[0,z,0,0]});B.R(X+v*.4,y+z,1,h+z,TR||deep(C),{clean:1})},
 round2(B,{x,y,w,h,s,C,z,TR}){B.F(x+w/2,y-z,w+.6*z,h+3*z,[.6,1,1,1,1],C);B.R(x,y+h+.4*z,w,1,TR||deep(C),{clean:1});B.dot(x+w/2,y+h*.4,deep(C)[2])},
 plank(B,{x,y,w,h,s,C,z,TR}){B.C(round(s>0?x-z:x),round(w+z),s,[y+z*.4,y-z],[y+h+z,y+h-z*.6],C);B.R(x,y+h*.35,w,1,TR||deep(C),{clean:1})},
 rag(B,{x,y,w,h,s,C,z}){for(let i=0;i<w+z;i++){const L=h+z+round(rnd(i+3,s+5,9)*3*z);for(let j=0;j<L;j++)B.dot((s>0?x:x-z)+i,y+j-(i>0&&i<w?1:0),j===0?C[0]:i===0?C[1]:j>L-3?C[3]:(i+j)%4?C[2]:C[3])}}};
// ---- legs. t = thigh at the hip and the knee, s = shin at the knee and the ankle: how much wider than plain. cuff = [from, extra at its top, extra at the ankle], bands and slots = how far down the shin or the thigh ----
const GAMS={
 plain:{t:[1,0],s:[1,0],foot:'toes'},
 slab:{t:[1,1],s:[1,1],foot:'shoe',slot:[.3,.75],knee:'gap'},
 boot:{t:[0,0],s:[0,0],cuff:[.42,1,2],foot:'shoe',band:[.42]},
 pillar:{t:[1,1],s:[1,2],foot:'block',band:[.72],knee:'cap'},
 knee:{t:[1,1],s:[1,0],foot:'shoe',knee:'round'},
 ring:{t:[0,-1],s:[1,1],foot:'splay',band:[.28,.58],knee:'gap'},
 long:{t:[0,0],s:[1,-1],foot:'heel',knee:'spike',fin:1},
 flare:{t:[1,0],s:[0,-1],cuff:[.66,0,2],foot:'point',knee:'cap'},
 slim:{t:[0,0],s:[0,-1],foot:'point',knee:'round'},
 stick:{t:[-1,-1],s:[-1,-1],cuff:[.3,1,0],foot:'claw',bare:1},
 brick:{t:[2,1],s:[2,1],foot:'splay',knee:'gap',slot:[.4,.7],band:[.5]},
 ladder:{t:[1,1],s:[1,1],foot:'toe2',rung:1,knee:'cap'},
 digit:{t:[1,0],s:[0,-1],foot:'claw',knee:'gap',digit:1},
 strut:{t:[1,1],s:[1,2],foot:'splay',knee:'gap',band:[.3]}};
// how a foot looks from the side: [length of the toe, how thick it is, heel sticking out, last pixel]
const SOLES={toes:[3,1,1,0],shoe:[3,1,0,0],block:[2,2,1,0],splay:[4,1,2,'c'],point:[5,1,0,0],heel:[4,1,1,'h'],claw:[3,1,1,'c'],toe2:[5,1,1,0]};
