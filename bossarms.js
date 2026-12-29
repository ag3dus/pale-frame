// ===== the bosses' big held things, drawn again with more to them: the Doorman's door, the Clerk's stamp, the Gardener's shears, the Harbormaster's anchor =====
// Each keeps the size and the hold point of the picture it replaces. Light comes from the top left: lit faces up and left, shade down and right, detail as lines and bands
function baInk(w,h,fn){const c=mk(w,h),q=c.getContext('2d'),px={};
 const b=(k,x,y,W_=1,H_=1)=>{for(let j=0;j<H_;j++)for(let i=0;i<W_;i++){const X=round(x)+i,Y=round(y)+j;if(X>0&&Y>0&&X<w-1&&Y<h-1)px[Y*w+X]=k}};
 const has=(x,y)=>px[round(y)*w+round(x)]!==undefined;
 const ln=(k,x0,y0,x1,y1,t=1)=>{const n=max(1,ceil(max(abs(x1-x0),abs(y1-y0))));for(let s=0;s<=n;s++)b(k,round(x0+(x1-x0)*s/n),round(y0+(y1-y0)*s/n),t,t)};
 const inP=(p,x,y)=>{let o=0;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,c]=p[i],[d,e]=p[j];if(c>y!==e>y&&x<(d-a)*(y-c)/(e-c)+a)o=!o}return o};
 // a shape filled with its ramp: the top-left rim lit, the bottom-right rim in shade, the inside between
 const poly=(p,C)=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(inP(p,x+.5,y+.5))b(inP(p,x-.8,y-.8)?inP(p,x+2,y+2)?C[1]:C[2]:C[0],x,y)};
 // only paints over what is already there, so the outline stays where it was
 const over=(k,x,y,W_=1,H_=1)=>{for(let j=0;j<H_;j++)for(let i=0;i<W_;i++)if(has(x+i,y+j))b(k,x+i,y+j)};
 const lnOver=(k,x0,y0,x1,y1)=>{const n=max(1,ceil(max(abs(x1-x0),abs(y1-y0))));for(let s=0;s<=n;s++)over(k,round(x0+(x1-x0)*s/n),round(y0+(y1-y0)*s/n))};
 fn({b,ln,poly,over,lnOver,has});
 for(const k in px){q.fillStyle=LINE;q.fillRect(k%w-1,(k/w|0)-1,3,3)}for(const k in px){q.fillStyle=px[k];q.fillRect(k%w,k/w|0,1,1)}return c}
// a raised or sunken frame: lit on one pair of sides, shaded on the other
function baFrame(b,x,y,w,h,lit,dark,sunk){const T=sunk?dark:lit,B=sunk?lit:dark;b(T,x,y,w,1);b(T,x,y,1,h);b(B,x,y+h-1,w,1);b(B,x+w-1,y,1,h)}

// ---- the Doorman's door: stiles and rails, four sunk panels with raised fields, hinges, a brass rail, a lever, a kick plate, the slot it looks through ----
function baDoor(){const A=RAMP.wine,H=RAMP.brass,ST=RAMP.brass;return baInk(56,96,({b,ln,lnOver})=>{
 for(let y=2;y<94;y++)for(let i=0;i<50;i++)b(i<2?A[0]:i<4?A[1]:i>46?A[3]:i>43?mix2(A,y):A[2],3+i,y);
 b(A[0],3,2,50,1);b(A[1],4,3,48,1);b(A[3],3,93,50,1);
 // the four panels: a sunk frame, then a raised field inside it
 for(const[x,y,w,h]of[[9,9,16,32],[31,9,16,32],[9,51,16,35],[31,51,16,35]]){b(A[3],x,y,w,2);b(A[3],x,y,2,h);b(A[1],x,y+h-1,w,1);b(A[1],x+w-1,y,1,h);
  b(A[2],x+2,y+2,w-3,h-3);b(A[1],x+4,y+4,w-8,h-8);baFrame(b,x+4,y+4,w-8,h-8,A[0],A[3]);b(A[2],x+6,y+6,w-12,h-12);b(A[1],x+6,y+6,1,h-12)}
 // the slot it looks through, set across the middle stile
 b(ST[1],21,18,14,9);baFrame(b,21,18,14,9,ST[0],ST[3]);b(LINE,23,21,10,3);b(ST[3],23,24,10,1);b('#e6dcae',24,22,3,1);b('#e6dcae',29,22,3,1);
 // the brass rail across the middle, with its pins
 b(H[1],3,44,50,4);b(H[0],3,44,50,1);b(H[2],3,47,50,1);b(H[3],3,48,50,1);for(let x=7;x<52;x+=9){b(H[0],x,45,2,1);b(H[2],x,46,2,1)}
 // three hinges on the left stile
 for(const y of[10,40,80]){b(ST[1],3,y,5,8);b(ST[0],3,y,1,8);b(ST[0],3,y,5,1);b(ST[3],7,y,1,8);b(ST[3],3,y+7,5,1);b(ST[2],5,y+2,1,4)}
 // the lever and the plate behind it
 b(H[1],44,50,5,13);baFrame(b,44,50,5,13,H[0],H[3]);b(LINE,46,57,2,3);b(H[0],37,53,10,2);b(H[2],37,55,10,1);b(H[0],36,53,2,3);b(H[3],36,56,2,1);
 // a steel kick plate along the foot, scuffed with long strokes
 b(ST[1],4,86,48,7);b(ST[0],4,86,48,1);b(ST[2],4,91,48,1);b(ST[3],4,92,48,1);for(let x=8;x<50;x+=10){b(ST[0],x,88,2,1);b(ST[2],x,89,2,1)}
 lnOver(ST[2],14,90,22,87);lnOver(ST[2],32,90,41,87);
 // wear: long scratches on the lower panels, and a darker grime band low on the slab
 lnOver(A[3],34,62,42,74);lnOver(A[1],35,62,43,74);lnOver(A[3],12,70,16,80);b(A[3],5,82,42,1);
 // the tall shine along the right stile
 b(A[1],44,8,1,34);b(A[1],44,50,1,34)})}
const mix2=(A,y)=>y%24<12?A[2]:A[3];

// ---- the Clerk's stamp: a turned knob and grip, brass collars, a stepped block with its seal cut in the front, the inked rubber face ----
function baStamp(){const R=RAMP.ink,H=RAMP.teal,A=RAMP.ink,ST=RAMP.teal,RD=RAMP.teal;return baInk(40,96,({b,ln,over})=>{
 const col=(x,y,w,h,r)=>{for(let i=0;i<w;i++)b(r[i<w*.22?0:i<w*.6?1:i<w*.86?2:3],x+i,y,1,h)};
 // the knob, rounded at the top
 col(14,4,12,9,R);col(15,3,10,1,R);b(R[0],15,3,9,1);b(R[0],14,4,1,6);b(R[3],25,5,1,7);b(R[0],17,5,3,1);
 b(H[1],13,12,14,3);b(H[0],13,12,14,1);b(H[2],13,14,14,1);b(H[0],13,12,2,3);b(H[3],25,12,2,3);
 // the grip: turned wood, wrapped in leather between two collars
 col(16,15,8,44,R);
 for(let y=27;y<47;y+=4){b(R[3],16,y,8,1);b(R[0],16,y+1,3,1);ln(R[2],17,y+3,22,y+1)}
 for(const y of[23,47]){b(H[1],14,y,12,3);b(H[0],14,y,12,1);b(H[2],14,y+2,12,1);b(H[0],14,y,2,3);b(H[3],24,y,2,3)}
 // the steel ferrule that flares into the block
 for(let y=53;y<59;y++){const w=8+(y-53);col(20-w/2|0,y,w,1,ST)}b(ST[0],16,53,8,1);
 // the neck block
 col(9,59,22,10,A);b(A[0],9,59,22,1);b(A[3],9,68,22,1);b(H[1],14,62,12,4);baFrame(b,14,62,12,4,H[0],H[3]);b(H[3],16,63,8,1);b(H[3],17,64,6,1);
 // the base, stepped at the top
 col(3,69,34,16,A);b(A[0],3,69,34,1);b(A[1],4,70,32,1);b(A[0],3,70,1,15);b(A[3],36,70,1,15);b(A[3],3,84,34,1);
 // the seal cut in the front: a sunk ring with a bar through it
 for(let a=0;a<6.28;a+=.06){const x=20+cos(a)*6,y=77+sin(a)*4.6;over(sin(a+.8)<0?A[3]:A[0],round(x),round(y))}
 b(A[3],16,77,9,1);b(A[0],16,78,9,1);
 for(const x of[6,32]){b(A[0],x,73,2,1);b(A[3],x,74,2,1);b(A[0],x,80,2,1);b(A[3],x,81,2,1)}
 // the rubber face and its inked letters, raised in short bars
 col(4,85,32,6,RD);b(RD[0],4,85,32,1);b(RD[3],4,90,32,1);for(let x=7;x<34;x+=4)b(RD[3],x,87,2,3);b(RD[2],6,86,28,1)})}

// ---- the Gardener's shears: one blade of the pair. m = which blade. A bright ground edge, a fuller, a spine, a wrapped grip with a pommel ----
function baBlade(m){const X=15,Y=42,C=m<0?RAMP.moss:['#c9c6a6','#a3a284','#77795c','#3c4a33'],E=m<0?['#c9c6b8','#a6a397','#7c796d']:['#f0ecdc','#d2cebe','#aeaa9b'],M=RAMP.wine,GUNM=RAMP.moss,MUST=RAMP.wine;
 return baInk(30,80,({poly,b,lnOver,over})=>{
 poly([[X-2,Y],[X+2,Y],[X-m*7+3,Y+20],[X-m*7-3,Y+20]],GUNM);
 poly([[X-m*7-3,Y+18],[X-m*7+3,Y+18],[X-m*8+3,Y+36],[X-m*8-3,Y+36]],M);
 const B=m<0?[[X-6,Y+3],[X-5,Y-12],[X+1,Y-41],[X+1,Y+3]]:[[X-1,Y+3],[X-1,Y-41],[X+5,Y-12],[X+6,Y+3]];poly(B,C);
 // the ground edge: a bright band down the cutting side, widest at the heel
 const s=m<0?1:-1;for(let y=Y-38;y<=Y+2;y++){const t=(Y+3-y)/44,w=max(1,round(3-t*2));for(let i=0;i<w;i++)over(i?E[1]:E[0],X+s-s*i,y)}
 // the fuller groove and the spine
 lnOver(C[3]||C[2],X-s*3,Y-1,X-s*1,Y-26);lnOver(C[0],X-s*4,Y-1,X-s*2,Y-26);
 // the pivot boss on the blade's heel
 over(C[3]||C[2],X-1,Y-3,3,1);over(C[0],X-1,Y-5,3,1);
 // the grip: leather wraps as slanted bands, a brass cap at the end
 for(let k=0;k<4;k++){const y=Y+20+k*4,x=X-m*7.3;lnOver(M[3],x-3,y+1,x+3,y-1);lnOver(M[0],x-3,y+2,x+3,y)}
 const px=X-m*8;b(MUST[1],round(px-3),Y+36,7,3);b(MUST[0],round(px-3),Y+36,7,1);b(MUST[2],round(px-3),Y+38,7,1);
 // a ridge down the arm
 lnOver(GUNM[0],X-s,Y+2,X-m*7+s,Y+18)})}

// ---- the Harbormaster's anchor: a real ring, a banded stock with iron caps, a round shank, arms with a ridge, flukes with a ground edge, a crown bolt ----
function baAnchor(){const X=26,Y=70,G=RAMP.ink,P=['#b9b2a2','#847b6c','#534f47','#373948'],MU=RAMP.wine;return baInk(52,76,({b,poly,ln,lnOver,over})=>{
 const rect=(x0,y0,x1,y1,c)=>poly([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],c);
 for(const m of[-1,1]){poly([[X+m,Y-7],[X+m*13,Y-11],[X+m*13,Y-5],[X+m,Y+2]],G);poly([[X+m*12,Y-12],[X+m*19,Y-22],[X+m*20,Y-14],[X+m*13,Y-4]],G);poly([[X+m*11,Y-20],[X+m*21,Y-29],[X+m*23,Y-18]],P)}
 rect(X-3,Y-62,X+3,Y-4,G);rect(X-13,Y-58,X+13,Y-53,MU);
 // the ring at the top: a round loop of bar, lit on its top left
 for(let a=0;a<6.28;a+=.05)for(const r of[3.2,4.2]){const x=X+.5+cos(a)*r,y=Y-66+sin(a)*r*.95;b(r<4?(sin(a+.8)<0?G[0]:G[2]):(sin(a+.8)<0?G[1]:G[3]),round(x),round(y))}
 b(G[1],X-1,Y-62,3,2);
 // the shank: round, so a lit stripe and a shade stripe all the way down, and rope wrapped under the stock
 over(G[0],X-2,Y-52,1,46);over(G[3],X+2,Y-52,1,46);
 for(let y=Y-52;y<Y-44;y+=2){lnOver(MU[2],X-3,y+1,X+3,y-1);lnOver(MU[0],X-3,y+2,X+3,y)}
 // the stock: wood with iron caps and an iron collar round the shank
 over(MU[0],X-13,Y-58,26,1);over(MU[3],X-13,Y-53,26,1);lnOver(MU[2],X-11,Y-56,X-4,Y-56);lnOver(MU[2],X+5,Y-55,X+11,Y-55);
 for(const x of[X-14,X+11]){b(G[1],x,Y-59,4,7);b(G[0],x,Y-59,4,1);b(G[0],x,Y-59,1,7);b(G[3],x+3,Y-59,1,7);b(G[3],x,Y-53,4,1)}
 b(G[1],X-4,Y-59,9,7);baFrame(b,X-4,Y-59,9,7,G[0],G[3]);b(G[2],X-2,Y-57,5,1);
 // ridges down the arms, a ground edge on each fluke
 for(const m of[-1,1]){lnOver(G[0],X+m*2,Y-5,X+m*12,Y-8);lnOver(G[3],X+m*2,Y-1,X+m*12,Y-6);lnOver(G[0],X+m*13,Y-10,X+m*18,Y-19);
  lnOver(P[0],X+m*12,Y-21,X+m*21,Y-28);lnOver(P[3],X+m*14,Y-19,X+m*22,Y-19);lnOver(P[2],X+m*13,Y-20,X+m*21,Y-20)}
 // the crown bolt where the arms meet
 b(G[1],X-3,Y-3,7,5);baFrame(b,X-3,Y-3,7,5,G[0],G[3]);b(G[3],X-1,Y-1,3,1);b(G[0],X-1,Y-2,3,1)})}

// ---- Dr. Osei's bone saw: a broad blade with a ground edge and teeth, a hanging hole, a riveted spine, a fuller, old stains along the cut, a wrapped grip ----
function baSaw(){const X=10,Y=68,M=RAMP.wine,ST='#6e2a26',ST2='#4a1c1c',PALE=RAMP.ash,GUNM=RAMP.wine,MUST=RAMP.wine;return baInk(28,72,({poly,b,lnOver,over})=>{
 const rect=(x0,y0,x1,y1,c)=>poly([[X+x0,Y+y0],[X+x1,Y+y0],[X+x1,Y+y1],[X+x0,Y+y1]],c);
 rect(-3,-62,3,-44,M);rect(-8,-66,5,-61,GUNM);poly([[X-7,Y-45],[X+7,Y-45],[X+15,Y-6],[X+10,Y+2],[X-7,Y+2]],PALE);rect(-8,-46,-3,3,GUNM);
 for(let i=0;i<8;i++)poly([[X+7+i,Y-42+i*5],[X+13+i,Y-40+i*5],[X+8+i,Y-37+i*5]],PALE);
 // the ground edge down the toothed side, then old stains just inside it
 for(let y=Y-43;y<=Y-5;y++){const x=X+7+(y-(Y-45))*8/39;over('#f0ecdc',round(x)-1,y);over(PALE[1],round(x)-2,y)}
 lnOver(ST,X+4,Y-30,X+8,Y-12);lnOver(ST2,X+5,Y-29,X+9,Y-11);lnOver(ST,X+6,Y-8,X+10,Y-3);
 // the fuller groove: a shade line with a lit line beside it
 lnOver(PALE[3],X+1,Y-38,X+3,Y-10);lnOver(PALE[0],X+2,Y-38,X+4,Y-10);
 // the hanging hole near the heel
 for(let a=0;a<6.28;a+=.1)over(sin(a+.8)<0?PALE[3]:PALE[0],round(X+3+cos(a)*2.6),round(Y-6+sin(a)*2.6));over(LINE,X+2,Y-7,3,3);
 // rivets down the spine as short bars, a lit stripe along it
 over(GUNM[0],X-7,Y-44,1,46);for(let y=Y-40;y<Y;y+=8){over(GUNM[0],X-6,y,2,1);over(GUNM[3],X-6,y+1,2,1)}
 // the bolster and the wrapped grip
 over(GUNM[0],X-8,Y-66,13,1);over(GUNM[3],X-8,Y-62,13,1);
 for(let y=Y-59;y<Y-45;y+=4){lnOver(M[3],X-3,y+1,X+3,y-1);lnOver(M[0],X-3,y+2,X+3,y)}
 b(MUST[1],X-4,Y-48,9,3);b(MUST[0],X-4,Y-48,9,1);b(MUST[2],X-4,Y-46,9,1)})}

// the pivot bolt the Gardener's shears turn on, in its trim
function gdShears(x,y,a,o){gdBlade(x,y,a-o,-1);gdBlade(x,y,a+o,1);const W_=RAMP.wine;box(LINE,x-3,y-3,7,7);box(W_[1],x-2,y-2,5,5);box(W_[0],x-2,y-2,2,2)}
// swap the new pictures into each picture's cache, so every place that draws the old one draws these
srDoorIm=baDoor();glMemo.stamp=baStamp();gdBladeC[-1]=baBlade(-1);gdBladeC[1]=baBlade(1);dkAnchorIm=baAnchor();ikSawIm=baSaw();
