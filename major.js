// ===== THE MAJORITY: what comes over the wall in the city once the Second Chair is down. Half of it is still a machine. The other half has been taking people in =====
// Nobody in the game ever says what it is. It picks up what is left of the Second Chair and puts it where the rest of them are
// ---- the drawing: white plates over red joints, as on everything else here, and a heap of lumps that has closed over one side ----
const BONY=['#e2decf','#b9b5a6','#858177','#524f48'],DUCT=['#5d605b','#3b3d39','#232522','#121311'],RAWR=['#7d2c27','#4e191a','#2c0f11','#170809'];
// a heap: lumps that run into each other, lit from the top left, with a dark crease wherever one goes behind another. L = [x, y, z, r, colors]
const heapZ=new Float32Array(260*220),heapN=new Int16Array(260*220);
function heap(L,o={}){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[x,y,,r]of L){x0=min(x0,x-r);y0=min(y0,y-r);x1=max(x1,x+r);y1=max(y1,y+r)}x0=floor(x0)-2;y0=floor(y0)-2;const w=min(260,ceil(x1)+3-x0),h=min(220,ceil(y1)+3-y0),n=w*h,m=mk(w,h),px=m.px,line_=inkNo(LINE),wet=inkNo(WET),s_=o.s||0;heapZ.fill(-1e9,0,n);heapN.fill(-1,0,n);
 L.forEach(([X,Y,z,r],k)=>{const a=X-x0,b=Y-y0,r2=r*r;for(let j=max(1,floor(b-r));j<=min(h-2,b+r);j++)for(let i=max(1,floor(a-r));i<=min(w-2,a+r);i++){const d=r2-(i+.5-a)**2-(j+.5-b)**2;if(d<0)continue;const q=z+sqrt(d),m_=j*w+i;if(q>heapZ[m_]){heapZ[m_]=q;heapN[m_]=k}}});
 for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){const m_=j*w+i,k=heapN[m_];if(k<0){if(heapN[m_-1]>=0||heapN[m_+1]>=0||heapN[m_-w]>=0||heapN[m_+w]>=0)px[m_]=line_;continue}const[X,Y,,r,R=PULP]=L[k],nx=(i+.5-X+x0)/r,ny=(j+.5-Y+y0)/r,z=heapZ[m_];
  const v_=sin((i+x0)*.31+sin((j+y0)*.23+s_)*2.1+k)*sin((j+y0)*.27+sin((i+x0)*.19)*1.7);let s=nx*.55+ny*.8+(rnd(i>>1,j>>1,s_+k)-.5)*.2+(r>7&&abs(v_)<.07?.34:0);for(const q of[m_-1,m_-w,m_+1,m_+w]){const u=heapN[q];if(u!==k&&u>=0&&heapZ[q]>z+.6){s+=.5;break}}
  px[m_]=r>4&&nx>-.5&&nx<-.26&&ny>-.66&&ny<-.5?wet:inkNo(s<-.5?R[0]:s<.18?R[1]:s<.72?R[2]:R[3])}
 g.drawImage(m,x0,y0)}
// lumps strung along a bent line, big ones first and small ones sitting on them. r0, r1 = how thick, n = how many, k = how many small ones on each
function strand(P,C,Q,r0,r1,n,o={}){const L=[],s=o.s||0;n=max(n,round((hypot(P[0]-C[0],P[1]-C[1])+hypot(Q[0]-C[0],Q[1]-C[1]))/(r0+r1)*1.7));for(let i=0;i<=n;i++){const u=i/n,x=(1-u)**2*P[0]+2*u*(1-u)*C[0]+u*u*Q[0],y=(1-u)**2*P[1]+2*u*(1-u)*C[1]+u*u*Q[1],r=mix(r0,r1,u)*(1+.13*sin(i*2.4+s)),w=(i&1?1:-1)*r*.18;L.push([x+w,y+w*.4,0,r]);
  for(let j=0;j<(o.k??3);j++){const a=rnd(i*7+j,s,31)*6.283,q=r*rr_(i*7+j,s,.17,.4),d=r*rr_(i*5+j,s+9,.3,.92);L.push([x+w+cos(a)*d,y+sin(a)*d*.95,sqrt(max(0,r*r-d*d))-q*.25,q,rnd(i,j,s+3)<.22?CORD:PULP])}}return L}
const rr_=(i,s,a,b)=>a+(b-a)*rnd(i,s,57);
// a cord wound round a limb: only the turns in front show
function coil(P,C,Q,r0,r1,o={}){const N=o.n||26,L=[],f=o.f||0,t=o.t||9;for(let i=0;i<=N;i++){const u=i/N,x=(1-u)**2*P[0]+2*u*(1-u)*C[0]+u*u*Q[0],y=(1-u)**2*P[1]+2*u*(1-u)*C[1]+u*u*Q[1],dx=2*(1-u)*(C[0]-P[0])+2*u*(Q[0]-C[0]),dy=2*(1-u)*(C[1]-P[1])+2*u*(Q[1]-C[1]),l=hypot(dx,dy)||1,a=u*t+f,r=mix(r0,r1,u)*sin(a);L.push([x-dy/l*r,y+dx/l*r,cos(a)])}
 const R=o.R||CORD,w=o.w||2;for(const pass of[0,1])for(let i=0;i<N;i++){const a=L[i],b=L[i+1];if(a[2]<-.15&&b[2]<-.15)continue;if(!pass)strokeOf(a[0],a[1],b[0],b[1],LINE,w+2);else{strokeOf(a[0],a[1],b[0],b[1],R[1],w);if(w>1)strokeOf(a[0],a[1]-.5,b[0],b[1]-.5,R[0],1)}}}
// a ribbed hose
function duct(P,C,Q,w=4){const N=ceil((hypot(P[0]-C[0],P[1]-C[1])+hypot(Q[0]-C[0],Q[1]-C[1]))/2.2),L=[];for(let i=0;i<=N;i++){const u=i/N;L.push([round((1-u)**2*P[0]+2*u*(1-u)*C[0]+u*u*Q[0]),round((1-u)**2*P[1]+2*u*(1-u)*C[1]+u*u*Q[1])])}g.fillStyle=LINE;for(const[x,y]of L)g.fillRect(x-(w>>1)-1,y-(w>>1)-1,w+2,w+2);L.forEach(([x,y],i)=>{g.fillStyle=i&1?DUCT[1]:DUCT[2];g.fillRect(x-(w>>1),y-(w>>1),w,w);if(i&1){g.fillStyle=DUCT[0];g.fillRect(x-(w>>1),y-(w>>1),2,1)}})}
// a scrap of somebody's armor, grown in at a slant
const chip_=(x,y,w,h,a,s=0)=>{const c=cos(a),n=sin(a),q=[[-w,-h*.7],[w*.5,-h],[w,-h*.2],[w*.8,h],[-w*.7,h*.8]].map(([u,v])=>[x+u*c-v*n,y+u*n+v*c]);slabOf(q,BONY,{s,cut:.7,run:.4});box(BONY[3],x-1,y-1,2,2)};
// a head that belonged to somebody. on = is anyone in
function lostHead(x,y,name,eye,on,flip,dark){const a=faceOf(name),A=dark?deep(BONY):BONY,X=round(x-a.w/2),Y=round(y-a.h/2),C={1:A[0],2:A[1],3:A[2],4:A[3],e:on?eye:'#3a2a25',E:on?coreOf(eye):'#2c201c',k:A[3],t:A[0],j:SINW[1],o:LINE,b:BONY[0],m:SINW[1]};
 const V=a.v[1]&&flip!==undefined?a.v[2]:a.v[0];V.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.')box(LINE,(flip?X+a.w-1-i:X+i)-1,Y+j-1,3,3)});V.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.')box(C[r[i]]||A[2],flip?X+a.w-1-i:X+i,Y+j,1,1)})}

// ---- its legs: what is left of the machine it was. H, K, F = hip, knee, foot on the screen. m = side, q = how whole ----
function majLeg(H,K,F,m,q,s=0){const r=BONY,dk=RAMP.soot,T_=alongOf(H,K),A=[F[0],F[1]-7],N=alongOf(K,A);
 plateOn(T_,m,[[-.05,-6],[1,-5],[1,5],[-.05,6]],dk);sinew(T_,m,.02,.22,6);if(q>.34)plateOn(T_,m,[[.14,-9],[.5,-12],[.92,-9],[.98,3],[.8,9],[.18,9]],r,{s:s+1,cut:.68,run:.3});else sinew(T_,m,.3,.8,7);
 plateOn(N,1,[[0,-5],[1,-4],[1,4],[0,5]],dk);sinew(N,m,.06,.3,5);plateOn(N,m,[[.16,-8],[.3,-11],[.84,-13],[.96,-9],[.96,9],[.84,12],[.3,9]],r,{s:s+2,cut:.7,run:.25});strokeOf(...N.at(N.L*.36,-3*m),...N.at(N.L*.86,-4*m),r[3]);strokeOf(...N.at(N.L*.66,-11*m),...N.at(N.L*.66,10*m),r[2]);
 slabOf([[K[0]-8,K[1]-8],[K[0]+7,K[1]-9],[K[0]+9,K[1]+2],[K[0]+3,K[1]+9],[K[0]-5,K[1]+8]],r,{s:s+4,cut:.65});box(r[3],K[0]-1,K[1]-2,3,3);
 {const[x,y]=F;for(const k of[-1,1])slabOf([[x+k*3,y-7],[x+k*11,y-6],[x+k*17,y+3],[x+k*15,y+7],[x+k*8,y+6],[x+k*2,y+1]],r,{m:k,cut:.6,run:.2});slabOf([[x-5,y-7],[x+5,y-7],[x+6,y+5],[x+3,y+10],[x-3,y+10],[x-6,y+5]],r,{cut:.65,run:.1,s:s+6});slabOf([[x-9,y-12],[x+9,y-12],[x+11,y-5],[x-11,y-5]],GUNM,{cut:.7,run:.1})}
 // what is climbing up it
 coil(H,[K[0]+m*4,K[1]],[F[0],F[1]-4],10,12,{t:q>.67?11:15,f:s*1.7,w:2,n:34});if(q<=.67)coil(H,K,F,9,11,{t:17,f:s+2,w:2,n:34});for(const k of[-1,1])cord(F[0]+k*6,F[1]+2,F[0]+k*(19+s%3*2),F[1]+7,-3,CORD,2)}
function majStump(x,y,m,r=11){heap([[x,y,0,r],[x+m*r*.5,y+r*.4,2,r*.7],[x-m*2,y+r*.7,3,r*.55,CORD],[x+m*r*.2,y-r*.4,3,r*.5]],{s:9});cord(x+m*4,y+r*.6,x+m*9,y+r*2,2,CORD,2);cord(x-m*3,y+r*.7,x-m*4,y+r*2.3,1,CORD,2)}

// ---- the arm it was built with: plates, a black elbow, a hand with three claws ----
function majPlateUpper(S,E,m,q){const F=alongOf(S,E),r=BONY;plateOn(F,1,[[0,-6],[1,-5],[1,5],[0,6]],RAMP.soot);sinew(F,m,.08,.3,6);sinew(F,m,.86,1,5);if(q>.34)plateOn(F,m,[[.22,-8],[.4,-11],[.86,-9],[.9,5],[.72,9],[.26,8]],r,{s:61,cut:.68,run:.3});else sinew(F,m,.3,.9,7);strokeOf(...F.at(F.L*.34,-2*m),...F.at(F.L*.8,-2*m),r[3]);coil(S,E,E,8,8,{t:7,f:m,w:2,n:18})}
function majPlateFore(E,W,m,q){const F=alongOf(E,W),r=BONY;plateOn(F,1,[[0,-6],[1,-5],[1,5],[0,6]],RAMP.soot);sinew(F,m,.06,.26,5);plateOn(F,m,[[.16,-7],[.32,-14],[.8,-12],[.95,-8],[.95,8],[.7,11],[.2,8]],r,{s:63,cut:.66,run:.35});if(q>.34){plateOn(F,m,[[.12,9],[-.22,17],[-.1,20],[.46,16],[.62,9]],r,{s:64,cut:.5});strokeOf(...F.at(F.L*.4,-4*m),...F.at(F.L*.86,-4*m),r[3])}strokeOf(...F.at(F.L*.72,-11*m),...F.at(F.L*.72,9*m),r[2]);hub(...E,6,RAMP.soot,0);cube(E[0],E[1],3)}
// a = the way it points, c = shut (0 to 1)
function majClaw(a,c,m){const F=(u,v)=>[cos(a)*u-sin(a)*v,sin(a)*u+cos(a)*v],dk=RAMP.soot,r=BONY;for(const[v,k]of[[-7,1],[0,.35],[7,-1]]){const s=(1-c)*v*.9,A=F(7,v),B=F(18,v+s*.7),C=F(28-c*7,v+s*.3-v*c*.6);for(const[P,Q,w]of[[A,B,6],[B,C,5]]){strokeOf(...P,...Q,LINE,w+2);strokeOf(...P,...Q,dk[1],w);strokeOf(P[0]-1,P[1]-1,Q[0]-1,Q[1]-1,dk[0],2)}const D_=alongOf(B,C);plateOn(D_,1,[[.2,-3],[.9,-2.4],[1.25,0],[.9,2.4],[.2,3]],r,{cut:.6})}
 slabOf([F(-5,-9),F(6,-11),F(12,-7),F(12,7),F(6,11),F(-5,9)],r,{s:66,cut:.6,run:.3,m});box(RAMP.soot[2],F(5,0)[0]-2,F(5,0)[1]-2,4,4)}

// ---- the arm it grew. q = how whole, on = who is in there is awake ----
const MAJH=[['dome','#5f8fe0'],['slit','#e04a2c'],['lens','#f0a24a'],['cap','#e8452e'],['egg','#4a78e0'],['lamp','#cfe05a']];
function majGrownUpper(S,E,q,on){const C=[(S[0]+E[0])/2-9,(S[1]+E[1])/2-6];heap(strand(S,C,E,19,17,4,{s:3,k:4}),{s:3});coil(S,C,E,15,14,{t:8,f:.5,w:3,n:26});if(q>.34)chip_(S[0]-13,S[1]-9,9,8,-.5,71);if(q>.6)chip_(mix(S[0],E[0],.55)-6,mix(S[1],E[1],.55)-2,7,9,.3,72);lostHead(mix(S[0],E[0],.62)+8,mix(S[1],E[1],.62)-3,...MAJH[0],on>1);
 if(q<.67)heap([[mix(S[0],E[0],.4)+4,mix(S[1],E[1],.4)+3,2,7,RAWR],[mix(S[0],E[0],.5)+7,mix(S[1],E[1],.5)+8,3,5,RAWR]],{s:5})}
function majGrownFore(E,W,q,on){const C=[(E[0]+W[0])/2-11,(E[1]+W[1])/2];heap(strand(E,C,W,17,22,5,{s:7,k:5}),{s:7});coil(E,C,W,14,18,{t:10,f:2.2,w:3,n:32});coil(E,C,W,15,19,{t:7,f:4.6,w:2,n:28});duct([E[0]-14,E[1]-6],[C[0]-27,C[1]-8],[W[0]-17,W[1]-10]);
 if(q>.34)chip_(mix(E[0],W[0],.2)-15,mix(E[1],W[1],.2)-2,8,10,-.35,73);if(q>.6){chip_(mix(E[0],W[0],.62)+13,mix(E[1],W[1],.62)-3,7,10,.5,74);chip_(mix(E[0],W[0],.8)-19,mix(E[1],W[1],.8)-2,8,9,-.6,75)}
 lostHead(mix(E[0],W[0],.42)+4,mix(E[1],W[1],.42),...MAJH[1],on>2);lostHead(mix(E[0],W[0],.78)-4,mix(E[1],W[1],.78)-2,...MAJH[2],on>3);if(q<.67)heap([[mix(E[0],W[0],.5)-6,mix(E[1],W[1],.5)+2,2,8,RAWR],[mix(E[0],W[0],.6)-2,mix(E[1],W[1],.6)+7,3,6,RAWR]],{s:5})}
// the hand at the end of it: five fingers as thick as you. c = shut, a = how far it is turned
function majFist(c,a,q,on){const L=[[0,0,0,23],[-13,5,4,13],[12,6,4,14],[0,12,6,15]],tips=[];for(let i=0;i<5;i++){const k=(i-2)/2,x=k*21,y=10+(1-abs(k))*6,b=a+k*(.5-.3*c),l=mix(13.5,7,c);let X=x,Y=y;for(let j=0;j<3;j++){L.push([X,Y,10+j*(c>.5?3:-1),8.6-j*1.3]);if(j)L.push([X+sin(b)*l*-.45,Y-cos(b)*l*.45,14,4.4-j*.4,CORD]);X+=sin(b)*l*(c>.6?-.4*j+.3:1);Y+=cos(b)*l*(c>.6?.72:1)}if(c<.6)tips.push([X-sin(b)*l*.5,Y-cos(b)*l*.5,b])}
 for(let j=0;j<7;j++)L.push([rr_(j,81,-17,17),rr_(j,82,-13,6),17,rr_(j,83,3,5.4),j%3?PULP:CORD]);heap(L,{s:11});for(const[x,y,b]of tips)slabOf([[x-3.4,y-2],[x+3.4,y-2],[x+2.4+sin(b)*6,y+5],[x+sin(b)*10,y+11],[x-2.4+sin(b)*6,y+5]],BONY,{cut:.6});
 cord(-18,-6,16,-2,9,CORD,3);cord(-10,-14,12,8,5,CORD,2);if(q>.34)chip_(15,-10,7,7,.7,76);if(q>.6)chip_(-17,-9,8,6,-.6,77);lostHead(1,-3,...MAJH[3],on>4)}

// ---- the trunk, without the chest. got = has it taken the other one in, d = how much of the machine half is shot away, on = how many are awake, sw = how hard it breathes ----
function majTrunk(got,d,on,sw){const r=BONY,dk=RAMP.soot,gr=got?1:0;
 // hips, and what hangs between them
 slabOf([[-24,-10],[24,-10],[27,2],[14,11],[-14,11],[-27,2]],dk);slabOf([[-10,-6],[10,-6],[12,4],[5,18],[-5,18],[-12,4]],r,{s:41,cut:.66,run:.2});slabOf([[12,-8],[27,-9],[29,3],[17,8]],r,{s:42});cube(0,2,3);
 // the waist: cords down to the hips
 for(let i=-3;i<4;i++)cord(i*6,-34,i*6.5,-7,0,i%2?CORD:SINW,4);
 // the side that grew
 const S=sw*1.4,B=[[-24,-62,0,21],[-36,-76,3,17],[-19,-40,1,15],[-42,-58,2,13],[-12,-82,2,15],[-30,-92,0,15],[-46,-88,2,12],[-12,-22,1,10],[-26,-24,0,9],[4,-88,-2,13]].map(([x,y,z,q,R])=>[x-gr*(x<-20?4:1),y-S*(y<-50?1:.4),z,q+gr*2.2+S*.4,R]);for(let i=0;i<(got?26:15);i++)B.push([rr_(i,91,-54,-6)-gr*3,rr_(i,92,-98,-22),12+rr_(i,93,0,5),rr_(i,94,3.4,got?8:6),rnd(i,5,95)<.25?CORD:PULP]);heap(B,{s:21});
 // the side that did not
 slabOf([[2,-94],[30,-97],[47,-86],[44,-62],[33,-40],[16,-30],[6,-40]],d>1?GUNM:r,{s:43,cut:.62,run:.35});if(d<2)slabOf([[10,-34],[30,-38],[27,-22],[14,-16]],r,{s:44,cut:.7});strokeOf(26,-94,20,-42,r[3]);strokeOf(40,-80,24,-70,r[2]);cube(36,-88,3);box(r[3],32,-60,3,3);box(r[3],26,-48,3,3);
 if(d>0){heap([[33,-74,2,9],[40,-66,1,7],[28,-64,3,6,CORD],[36,-58,2,6]],{s:33});cord(20,-86,44,-60,4,CORD,2)}if(d>1)heap([[16,-84,2,9],[24,-90,3,7],[12,-74,2,7,CORD],[20,-54,3,8],[27,-46,2,6]],{s:34});
 coil([30,-96],[46,-66],[18,-20],9,7,{t:9,f:1,w:2,n:26});duct([-30,-104],[-4,-114],[24,-98],4);duct([-46,-70],[-62,-46],[-28,-26],4);duct([-22,-30],[-34,-12],[-20,2],4);
 chip_(-36,-98,9,7,-.4,45);chip_(-50,-74,7,9,-.2,46);chip_(-26,-50,7,6,.3,47);if(got){chip_(-14,-96,8,6,.2,48);chip_(-44,-44,7,7,.5,49)}
 lostHead(-31,-78,...MAJH[4],on>5);lostHead(-40,-60,...MAJH[5],on>1,1);if(got)lostHead(-20,-34,...MAJH[0],on>3,1);}
// ---- the chest. Shut, the ribs lock like fingers over a seam that will not heal. Then it tears: the skin peels back in flaps, the ribs fold out like legs, threads of it stretch and snap,
// and behind them is a throat with teeth, sacs that fill and empty, and guts that will not stay in. op = how far open, got = has it eaten, on = is anyone awake in there, w8 = 0 to 7, where it is in its squirming ----
const FLAPS=['#d08a7c','#a34a45','#6c2529','#3c1217'],GUTS=['#d9a08f','#a9665c','#733639','#43191f'],PUS=['#e0c592','#b07f55','#744533','#3f211c'],GUM=['#c65f58','#8c2f31','#571b20','#2e0d12'],SPIT=['#ecd3c4','#b98377'],GULLET=['#b34a45','#8f3032','#6b1e23','#4a1418','#300c10','#1c070a','#0c0304'].map(c=>c);
// where the tear runs: an oval that nobody measured. a = the way out from the middle, k = 1 on the edge
const tornAt=(a,k,w,h)=>{const q=1+.09*sin(a*3+.7)+.06*sin(a*7+2)+.045*sin(a*12+4.4);return[cos(a)*w*q*k,sin(a)*h*q*k]};
// a rib: bent, thick where it comes out, worn to a point, with a light edge along the top
function ribOf(P,C,Q,w0,w1){const N=max(6,ceil((hypot(P[0]-C[0],P[1]-C[1])+hypot(Q[0]-C[0],Q[1]-C[1]))/1.4)),L=[];for(let i=0;i<=N;i++){const u=i/N;L.push([(1-u)**2*P[0]+2*u*(1-u)*C[0]+u*u*Q[0],(1-u)**2*P[1]+2*u*(1-u)*C[1]+u*u*Q[1],mix(w0,w1,u**.8)])}
 for(const[e,c]of[[2,LINE],[0,BONY[2]]]){g.fillStyle=c;for(const[x,y,w]of L){const W_=max(1,round(w+e));g.fillRect(round(x-W_/2),round(y-W_/2),W_,W_)}}
 L.forEach(([x,y,w],i)=>{const W_=max(1,round(w)),X=round(x-W_/2),Y=round(y-W_/2);g.fillStyle=BONY[i%7===5&&W_>2?2:1];g.fillRect(X,Y,W_,max(1,W_-2));g.fillStyle=BONY[0];g.fillRect(X,Y,max(1,W_-1),1)})}
// a string of something, one pixel thick, that hangs
function thread(x0,y0,x1,y1,sag,c=SPIT){const n=max(2,ceil(hypot(x1-x0,y1-y0)));for(let k=0;k<=n;k++){const u=k/n;g.fillStyle=c[k%5===2?0:1];g.fillRect(round(x0+(x1-x0)*u),round(y0+(y1-y0)*u+sin(u*PI)*sag),1,1)}}
// a tube with rings in it, along points. r = how thick
const tubeOf=(L,r,R=GUTS,z=0)=>{const o=[];for(let i=0;i<L.length-1;i++){const[a,b]=[L[i],L[i+1]],n=max(1,round(hypot(b[0]-a[0],b[1]-a[1])/(r*.62)));for(let k=0;k<n;k++)o.push([mix(a[0],b[0],k/n),mix(a[1],b[1],k/n),z+o.length*.02,r*(1+.1*sin(o.length*1.9)),R])}return o};
const bendOf=(P,C,D_,Q,n=9)=>Array.from({length:n+1},(_,i)=>{const u=i/n,v=1-u;return[0,1].map(j=>v**3*P[j]+3*v*v*u*C[j]+3*v*u*u*D_[j]+u**3*Q[j])});
// the inside: folds that crawl down into the dark, lit at the rim
function gulletOf(w,h,cy,w8){const X=ceil(w*1.25)+2,Y=ceil(h*1.25)+2,m=mk(X*2,Y*2),px=m.px,C=GULLET.map(inkNo),wet=inkNo('#e08d7f'),line_=inkNo(LINE);for(let j=0;j<Y*2;j++)for(let i=0;i<X*2;i++){const x=i+.5-X,y=j+.5-Y,a=atan2(y/h,x/w),e=1+.09*sin(a*3+.7)+.06*sin(a*7+2)+.045*sin(a*12+4.4),t=hypot(x/w,y/h)/e;if(t>1.07)continue;if(t>1){px[j*X*2+i]=line_;continue}
  const y2=y-cy*(1-t),b=atan2(y2/h,x/w),s=hypot(x/w,y2/h),f=(s*5.4+w8/8+.32*sin(b*4+s*6)+.16*sin(b*9-s*4))%1,d=clamp((1-s)*9.5+(y<0?1.2:0)*(1-t*.6)-.6,0,6);let k=floor(d+(rnd(i>>1,j>>1,77)-.5)*.7);if(f<.2)k=min(6,k+2);else if(f>.8&&k<6)k=max(0,k-(k>3?2:1));px[j*X*2+i]=f>.86&&s>.42&&rnd(i,j>>1,78)<.2?wet:C[clamp(k,0,6)]}
 g.drawImage(m,-X,-Y)}
function majMaw(op,got,on,w8){const a_=w8/8*PI*2,o=min(1,op),w=3+20*o+(op>1?2:0),h=22+9*o,S=(k,p=0)=>sin(a_*k+p);
 if(op>.04){
  // skin, peeled back: raw side up, veins in it
  for(const[a,l,b]of[[-2.62,25,.36],[-1.98,15,.3],[-1.05,17,.34],[-.42,24,.36],[.3,22,.34],[2.72,24,.36],[3.35,17,.28]]){const n=5,L=l*o*(1+.05*S(1,a)),V=[tornAt(a-b,.94,w,h)];for(let i=0;i<=n;i++){const u=i/n,c=a-b+2*b*u,[x,y]=tornAt(c,1,w,h),q=L*(.62+.38*sin(u*PI))*(i&1?1:.72+.2*rnd(i,round(a*9),58));V.push([x+cos(a)*q,y+sin(a)*q*.75+4*o])}V.push(tornAt(a+b,.94,w,h));slabOf(V,FLAPS,{cut:.6,run:.1,s:round(a*9)});
   if(o>.4){const[x,y]=tornAt(a,1,w,h),v=(u,k)=>[x+cos(a)*L*u-sin(a)*k,y+sin(a)*L*.75*u+cos(a)*k+4*o*u];for(const[u0,k0,u1,k1]of[[0,0,.8,1],[.3,.4,.7,-4],[.42,.6,.85,5]]){const[p0,p1]=[v(u0,k0),v(u1,k1)];strokeOf(...p0,...p1,FLAPS[2])}const[p0,p1]=[v(.1,-5),v(.6,-6)];strokeOf(...p0,...p1,FLAPS[0]);const e=v(.95,0);if(sin(a)>-.5)thread(...e,e[0],e[1]+5+3*S(1,a),0,[GUM[0],GUM[1]])}}
  gulletOf(w,h,7,w8);
  // what lives on the walls: sacs that breathe on the left, blisters on the right
  if(o>.3){const q=clamp((o-.25)/.6,0,1),i1=1+.16*S(1),i2=1+.16*S(1,2.4),L=[[-w*.62,-h*.34,2,6.4*q*i1,GUM],[-w*.44,-h*.6,1,4.6*q*i2,GUM],[-w*.7,-h*.02,1,5*q*i2,FLAPS],[w*.6,-h*.5,1,4.4*q*i1,GUM],[-w*.6,h*.36,2,5.6*q*i1,GUM],[w*.62,h*.44,1,5*q*i2,FLAPS]];for(let i=0;i<9;i++)L.push([w*(.5+.3*rnd(i,3,61))*(i<6?1:-1),h*(i<6?-.28+.09*i:.1+.12*(i-6))+rr_(i,62,-2,2),3+i*.1,(1.7+2*rnd(i,5,63))*q*(1+.14*S(1,i)),PUS]);heap(L,{s:3});
   for(const[x0,y0,x1,y1,c]of[[-w*.8,-h*.2,-3,3,4],[w*.8,-h*.12,4,2,5],[-w*.66,h*.5,-4,8,-4],[w*.6,h*.56,5,9,-3]])cord(x0,y0,x1,y1,c+S(1,x0)*1.5,CORD,2)}
  // teeth, in two rows. No two the same, and some are gone
  for(const[n,k0,l,z]of[[19,.74,5.4,1],[24,.99,8.6,0]])for(let i=0;i<n;i++){if(rnd(i,n,64)<.12)continue;const a=(i+.5*z)/n*PI*2+rr_(i,n,-.05,.05),b=tornAt(a,k0,w,h),q=l*(.6+.6*rnd(i,n,65))*min(1,o*1.5),c=[b[0]-cos(a)*q+S(1,i)*.5,b[1]-sin(a)*q*1.05],t=1.7-z*.5,dx=-sin(a)*t,dy=cos(a)*t,R=z?[BONY[1],BONY[2],BONY[3],BONY[3]]:BONY;if(q>1.6)slabOf([[b[0]-dx,b[1]-dy],[b[0]+dx,b[1]+dy],[c[0]+dx*.25,c[1]+dy*.25],[c[0]-dx*.25,c[1]-dy*.25]],R,{cut:.7})}
  if(got&&o>.3)majSecond(S(1)*1.6,-1+S(2)*.8,op,on);
  else if(o>.4){const q=1+.12*max(0,S(1)),r=5.6*min(1,o)*q;cord(-w*.7,-1,-3,7,3,CORD,2);cord(w*.7,2,3,8,3,CORD,2);cord(-2,-h*.5,0,5,2,CORD,2);heap([[-1,9,3,r,GUM],[r*.55,6.5,3,r*.62,GUM],[-r*.6,11,3,r*.55,CORD]],{s:6})}
  // the lip of it
  {const L=[],n=30;for(let i=0;i<n;i++){const a=i/n*PI*2,[x,y]=tornAt(a,1.03,w,h);if(rnd(i,7,66)<.1)continue;L.push([x,y,i&1?1:0,(1.6+1.7*rnd(i,8,67))*(.5+.5*o)*(1+.08*S(1,i)),i%3?GUM:FLAPS])}heap(L,{s:12})}
  // guts, over the edge and hanging
  if(o>.35){const q=clamp((o-.35)/.55,0,1),d=S(1)*2*q,e=S(1,1.7)*1.7*q,Y=h*.66;heap([...tubeOf(bendOf([-15,Y-9],[-31,Y+6*q],[-28+d,Y+31*q],[-13+d,Y+25*q]),3.3,GUTS,0),...tubeOf(bendOf([-13+d,Y+25*q],[-3+d,Y+21*q],[-13,Y+7*q],[-5,Y-3]),3.1,GUTS,.7),...tubeOf(bendOf([-7,Y+1],[-14+e,Y+20*q],[6+e,Y+25*q],[8+e,Y+13*q]),2.7,FLAPS,1.6),...tubeOf(bendOf([8+e,Y+13*q],[10+e,Y+5*q],[3,Y+4*q],[3,Y-4]),2.6,FLAPS,1.9),...tubeOf(bendOf([15,Y-9],[29,Y+2*q],[25+e,Y+20*q],[16+e,Y+15*q]),2.8,GUTS,1),...tubeOf(bendOf([16+e,Y+15*q],[9+e,Y+11*q],[12,Y+1*q],[9,Y-4]),2.6,GUTS,1.5)],{s:15});
   heap([[-24+d,Y+13*q,6,2.4*q+.5,PUS],[-9+d,Y+23*q,6,1.9*q+.4,PUS],[23+e,Y+9*q,6,2*q+.5,GUM]],{s:16});for(const[x,y,l]of[[-20+d,Y+27*q,9],[-1+e,Y+21*q,6],[18+e,Y+17*q,8]])thread(x,y,x,y+l*q,0,[GUM[0],GUM[1]])}}
 else{for(let i=0;i<11;i++){const y=-21+i*4.2;box(LINE,-5+(i&1),y-1,9,6);box(GUM[1+(i&1)],-4+(i&1),y,7,4);box(GUM[0],-3+(i%3),y,2,1)}}
 // ribs: six a side. Each comes out of its own hole
 for(let i=0;i<6;i++)for(const m of[-1,1]){const y=-h*.8+i*h*.3+(m>0?0:2.5),u=o*(1+.03*S(1,i+m)),b=tornAt(m>0?asin_(y/h):PI-asin_(y/h),1.06,w,h),P=[m*max(abs(b[0]),4+7*o)+m*1.5,y],Q=[mix(-m*(3.4-(i&1)),P[0]+m*(20+(i&1)*6-abs(i-2.4)*1.6),u),mix(y+4.6,y-13+i*4.6,u)],C=[mix(m*11,P[0]+m*(13+(i&1)*3),u),mix(y-3,y+(i<3?5:8)-2,u)];
  heap([[P[0],P[1],0,3.4,CORD],[P[0]+m*2.6,P[1]-1.6,.6,2.4,GUM],[P[0]+m*1.4,P[1]+2.2,.8,2.2,FLAPS]],{s:i});ribOf(P,C,Q,5,1.5);
  if(o>.5&&(i+(m>0?1:0))%3===0){const v=[mix(C[0],Q[0],.45),mix(C[1],Q[1],.45)];thread(...v,v[0]+S(1,i)*1.4,v[1]+6+3*rnd(i,m+2,68),0);box(GUM[1],v[0]-1,v[1]+1,2,3)}}
 // threads from one side to the other: they stretch, sag, and go one after another. What is left hangs from the top and drips
 if(op>.04)for(let i=0;i<9;i++){const at_=.34+.1*(i*4%9),yy=-.78+i*.19,L=tornAt(PI-asin_(yy),1,w,h),R=tornAt(asin_(yy+.08*S(0,i*2)),1,w,h);if(o<at_)thread(L[0],L[1],R[0],R[1],2+o*9+(i%3)*2,i%2?SPIT:[GUM[0],GUM[1]]);else if(i<6){const x=mix(L[0],R[0],.12+.15*i),t=tornAt(-PI/2+(i-2.5)*.33,.97,w,h),l=(5+9*rnd(i,4,69))*(.75+.25*((w8/8+i*.37)%1));thread(t[0],t[1],t[0]+S(1,i)*.9,t[1]+l,0);box(SPIT[0],t[0]+S(1,i)*.9,t[1]+l,1,2)}}}
// what holds that head when it comes out: three wet ropes twisted round a backbone that is far too long
function spineOf(P,C,Q){const l=hypot(P[0]-C[0],P[1]-C[1])+hypot(Q[0]-C[0],Q[1]-C[1]),N=max(8,round(l/2.6)),L=[],V=[],f=u=>[(1-u)**2*P[0]+2*u*(1-u)*C[0]+u*u*Q[0],(1-u)**2*P[1]+2*u*(1-u)*C[1]+u*u*Q[1]];
 for(let i=0;i<=N;i++){const u=i/N,[x,y]=f(u),[X,Y]=f(min(1,u+.02)),[X0,Y0]=f(max(0,u-.02)),d=hypot(X-X0,Y-Y0)||1,nx=-(Y-Y0)/d,ny=(X-X0)/d,R=mix(8.5,5,u);for(let k=0;k<3;k++){const a=u*l/15+k*2.094,o=sin(a)*R;L.push([x+nx*o,y+ny*o,cos(a)*R,mix(3.9,2.7,u)*(1+.14*sin(i*1.7+k)),[GUM,FLAPS,CORD][k]])}if(i%5===2)V.push([x,y,nx,ny,mix(6.5,4,u)])}
 heap(L,{s:41});for(const[x,y,nx,ny,r]of V){slabOf([[x-nx*r,y-ny*r-2],[x+nx*r,y+ny*r-2],[x+nx*r*.7,y+ny*r*.7+3],[x,y+5],[x-nx*r*.7,y-ny*r*.7+3]],BONY,{cut:.6});for(const m of[-1,1])strokeOf(x+m*nx*r,y+m*ny*r,x+m*nx*(r+4),y+m*ny*(r+4)-3,BONY[1])}
 for(const u of[.3,.55,.8]){const[x,y]=f(u);thread(x+5,y+3,x+5,y+11,0,[GUM[0],GUM[1]])}}
const asin_=v=>atan2(v,sqrt(max(1e-4,1-v*v)));
// the one it took in, from the front, as far out as the ribs let it: an egg of a head on a red neck, held by everything around it
function majSecond(x,y,op,on,out){const k=clamp(op,0,1),r=round(6+5*k);if(out){for(const[u,l,b]of[[-7,9,-2],[-3,14,2],[4,11,-2],[8,7,2]])cord(x+u,y+4,x+u*1.15,y+r+l,b,CORD,2);heap([[x-8,y+4,0,4,GUM],[x+8,y+5,0,3.6,FLAPS],[x-6,y-9,0,4,CORD],[x+7,y-8,0,3.6,GUM]],{s:4})}else heap([[x-5*k,y+18*k+2,0,6*k+1.5,GUM],[x+6*k,y+19*k+2,0,6.4*k+1.5,GUM],[x,y+13*k+3,1,5.4*k+1.5,FLAPS],[x-9*k,y+12*k,-.5,3.6*k+1,CORD],[x+10*k,y+12*k,-.5,3.4*k+1,CORD]],{s:4});
 if(!out){cord(x-7*k,y+17*k,x-1,y+5,-2,CORD,3);cord(x+8*k,y+18*k,x+2,y+5,2,CORD,3)}slabOf([[x-r*.6,y-r*1.2],[x+r*.5,y-r*1.25],[x+r,y-r*.3],[x+r*.8,y+r*.7],[x,y+r*1.3],[x-r*.85,y+r*.7],[x-r,y-r*.3]],BONY,{s:3,cut:.68,run:.2});strokeOf(x+r*.2,y-r*1.1,x+r*.45,y-r*.5,BONY[3]);box(GUM[1],x-r*.7,y-r*.9,2,4);box(GUM[0],x-r*.7,y-r*.9,1,2);box(LINE,x-4,y-5,7,8);box(on?'#ff4d3a':'#3a1a14',x-3,y-4,5,6);if(on)box('#ffb9a8',x-2,y-3,2,2);thread(x-2,y+r*1.2,x-2.5,y+r*1.2+5*k,0)}
// ---- shoulders ----
function majShoulder(m,d){if(m>0){slabOf([[-13,-10],[4,-19],[22,-17],[30,-4],[25,9],[6,11],[-9,6]],BONY,{s:51,cut:.6,run:.35});slabOf([[16,-16],[35,-26],[40,-20],[27,-3]],BONY,{s:52,cut:.5});strokeOf(-4,2,24,-3,BONY[3]);cube(8,-5,3);box(BONY[3],19,2,3,3);if(d>0)heap([[-6,3,2,7],[3,9,3,6,CORD],[-11,-4,1,6]],{s:35})}
 else{heap([[0,0,0,21],[-14,-6,2,15],[10,-9,1,14],[-7,-17,2,12],[-20,6,3,11],[4,12,4,12],[-13,-15,13,6],[-24,-4,12,6,CORD],[8,-19,10,6],[-3,6,17,6],[14,3,12,6,CORD]],{s:23});cord(-26,2,14,-14,-12,CORD,3);cord(-18,14,16,4,-10,CORD,2);chip_(-22,-15,9,7,-.7,53);chip_(4,-22,8,6,.15,54);duct([-28,4],[-34,-26],[-4,-24],4)}}
// ---- the head: the one thing on it that is still whole. A helm with one long slit. jaw = how far it has split ----
function majHead(eye,jaw,d){const r=BONY,j=round(jaw*6),k=round(jaw*8);for(let i=-2;i<3;i++)cord(i*5,14,i*3.4,0,i,i%2?RAMP.soot:CORD,4);
 if(j>0){slabOf([[-9,-18],[9,-18],[10+j*.4,2+k],[0,10+k],[-10-j*.4,2+k]],RAWR,{cut:.6});for(let i=0;i<4;i++)for(const m of[-1,1])box(BONY[1],m*(3+j*.7)-(m<0?2:0),-10+i*5,2,3)}
 for(const m of[-1,1])slabOf([[m*1,-31],[m*7,-32],[m*13,-24],[m*(14+j*.5),-8],[m*(9+j),6+k*.6],[m*(2+j),12+k],[m*(1+j),0]],r,{s:55+m,m,cut:.64,run:.3});
 strokeOf(-12,-20,-7,-27,r[3]);strokeOf(12,-20,7,-27,r[3]);box(r[3],-12,-7,3,2);box(r[3],10,-7,3,2);
 {const c=eye>.05?eye>.6?['#ff6a50','#e0301c','#ffd0c0']:['#c43a26','#8a2016','#d96a52']:['#3c1712','#2a100d','#3c1712'];slabOf([[-3,-26],[3,-26],[3.6,-14],[2.6,2],[-2.6,2],[-3.6,-14]],['#1a0c0a','#1a0c0a','#1a0c0a','#1a0c0a'],{flat:1});box(c[1],-2,-25,4,26);box(c[0],-1,-24,3,24);if(eye>.05)box(c[2],-1,-22,1,16)}
 if(d>0){strokeOf(6,-30,10,-18,LINE);strokeOf(10,-18,6,-10,LINE);heap([[10,-26,2,4],[12,-20,1,3.4,CORD]],{s:8})}if(d>1){strokeOf(-8,-28,-12,-14,LINE);heap([[-11,-12,2,5],[-9,-4,2,4,CORD]],{s:8})}
 slabOf([[-4,-35],[4,-35],[6,-29],[-6,-29]],GUNM,{cut:.6})}
// ---- the arms of the one it took in. They come out of its back, and they are not glad to be there ----
function majBack(S,E,W,m,q){const C=[(S[0]+E[0])/2+m*4,(S[1]+E[1])/2],D_=[(E[0]+W[0])/2+m*5,(E[1]+W[1])/2];heap(strand(S,C,E,13,9.4,4,{s:31+m,k:4}),{s:31});coil(S,C,E,9,7,{t:8,f:m,w:2,n:20});if(q>.34)chip_(mix(S[0],E[0],.5)+m*5,mix(S[1],E[1],.5),7,6,m*.5,85);
 heap(strand(E,D_,W,9,10,4,{s:33+m,k:4}),{s:33});coil(E,D_,W,7,8,{t:8,f:2,w:2,n:20});if(q>.6)chip_(mix(E[0],W[0],.45)+m*5,mix(E[1],W[1],.45),5,8,m*.3,86);if(q<.67)heap([[mix(E[0],W[0],.6),mix(E[1],W[1],.6),4,5,RAWR]],{s:1})}
function majPaw(a,c,m){const F=(u,v)=>[cos(a)*u-sin(a)*v,sin(a)*u+cos(a)*v],L=[[0,0,0,12]],t=[];for(let i=0;i<4;i++){const v=(i-1.5)*6.4,A=F(9,v),B=F(18-c*7,v*(1.5-c*.7)),D_=F(27-c*15,v*(1.8-c*1.1));L.push([...A,3,5.4],[...B,4,4.6],[...D_,5,3.8]);t.push([D_,F(37-c*20,v*(1.9-c*1.2))])}heap(L,{s:37});for(const[a_,b_]of t)plateOn(alongOf(a_,b_),1,[[0,-2.6],[1,0],[0,2.6]],BONY,{cut:.6});cord(...F(-6,-7),...F(5,8),2,CORD,2)}

// ===== RULES. It walks on two legs and the knuckles of the arm it grew. Sections: that arm, the claw, two legs, the head, the trunk, what is behind the ribs, and from the second third on two arms out of its back =====
const MJ={stand:48,low:12,arms:[[54,92],[50,58]],back:[62,60],leg:[31,35],v:36,far:15,gait:.6,
 slam:{raise:.8,hold:.32,fall:.11,stuck:1.35,up:122,v:235,rx:31,ry:22},sweep:{back:.85,go:.5,round:.9,gap:.42,rest:1,R:104},maw:{open:.75,T:2.6,snap:.14,rest:1.4,pull:58,rx:38,ry:26},
 charge:{back:1.05,v:330,rx:50,ry:27,lie:2.9},toss:{dip:.9,go:.2,fly:1,r:22,rest:.8},rain:{up:.46,fall:.13,n:4,r:18,stuck:1.25},lunge:{back:.7,go:.13,rest:1.4,r:22},down:4.6,rise:.9};
// two bones between a shoulder and a hand (or a hip and a foot), bent the way `pole` points. They give a little when they have to reach
function bentTo(S,W,[t0,s0],pole){const d=[W[0]-S[0],W[1]-S[1],W[2]-S[2]],L=hypot(...d)||1,k=max(.8,L*1.03/(t0+s0)),t=t0*k,s=s0*k,a=(t*t+L*L-s*s)/(2*L),h=sqrt(max(0,t*t-a*a)),n=d.map(v=>v/L),c=pole[0]*n[0]+pole[1]*n[1]+pole[2]*n[2],q=pole.map((v,i)=>v-n[i]*c),l=hypot(...q)||1;return S.map((v,i)=>v+n[i]*a+q[i]/l*h)}
const majSide=i=>i?1:-1;

GIANTS.major={at:36,
make(G){const b=S.body||(S.body={x:HW.cx+20,y:HW.y0+124,s:1});G.x=clamp(b.x-56,HW.x0+100,HW.x1-90);G.y1=clamp(b.y-24,HW.y0+30,HW.y1-96);G.y=HW.y0-190;
 Object.assign(G,{h:70,vh:0,lean:0,bow:0,hd:[0,0],jaw:0,eye:0,op:0,sec:0,uo:0,sw:0,aw:0,got:0,has:0,in_:0,C:[.2,.2],A1:PI/2,on:[1,1],lg:[1,1],bk:[1,1],F:[[G.x-30,G.y,30],[G.x+30,G.y,30]],W:[[G.x-80,G.y1+14,330],[G.x+74,G.y,60]],U:[[G.x-30,G.y,120],[G.x+30,G.y,120]],sl:[G.x,G.y,100],P:[0,0,0],stk:[0,0],su:-1,sh:[0,0],vs:[0,0],ux:0,uy:0,at:0,down:0,hold:[0,0],lane:0});
 section(G,'mfist',0);section(G,'mclaw',1);for(const i of[0,1])section(G,'mleg',i);section(G,'mhead',0);section(G,'mbody',0);section(G,'mheart',0);for(const i of[0,1])section(G,'mback',i);this.place(G)},
vec:G=>[G.x,G.y,G.h,G.lean,G.bow,...G.hd,G.jaw,G.eye,G.op,G.sec,G.uo,G.sw,...G.C,G.A1,...G.sh,G.aw,G.in_,...G.F.flat(),...G.W.flat(),...G.U.flat(),...G.sl],
// where the trunk hangs, and from it every joint: [x, y, height]
base:P=>[P.x+P.lean,P.y+2+P.bow*26,P.h-P.bow*14],
neck(P){const b=this.base(P);return[b[0]-2+P.hd[0],b[1]+4,b[2]+92+P.hd[1]]},
chest(P){const b=this.base(P);return[b[0]-3,b[1]+3,b[2]+60]},
arm(P,i){const b=this.base(P),m=majSide(i),S_=[b[0]+(i?50:-48),b[1],b[2]+(i?76:74)+P.sh[i]],W=P.W[i],w=[W[0],W[1],W[2]+(i?0:14)];return[S_,bentTo(S_,w,MJ.arms[i],[m*.92,.2,.36]),w]},
backArm(P,i){const b=this.base(P),m=majSide(i),S_=[b[0]+m*26,b[1]-6,b[2]+86],u=P.uo,W=P.U[i],w=[mix(S_[0],W[0],u),mix(S_[1],W[1],u),mix(S_[2],W[2],u)];return[S_,bentTo(S_,w,MJ.back.map(v=>v*max(.3,u)),[m*.7,-.1,.8]),w]},
legOf(P,i){const m=majSide(i),H=[P.x+P.lean*.4+m*18,P.y+P.bow*4,P.h+2],F=P.F[i];return[H,bentTo(H,[F[0],F[1],F[2]+4],MJ.leg,[m*.8,.5,.3]),F]},
place(G){const b=this.base(G);for(const e of partsOf(G)){const i=e.part;e.st=G.st==='enter'?'under':'up';e.stuck=0;
 if(e.k==='mfist'){const W=G.W[0];e.x=W[0];e.y=W[1]+4;e.z=W[2]+14;e.hi=W[2]>30?1:0;e.box=[25,-W[2]-64,-W[2]+16];e.stuck=G.stk[0]}
 else if(e.k==='mclaw'){const W=G.W[1];e.x=W[0];e.y=W[1]+2;e.z=W[2];e.hi=W[2]>40?1:0;e.box=[17,-W[2]-40,-W[2]+26];e.stuck=G.stk[1]}
 else if(e.k==='mleg'){const F=G.F[i];e.x=F[0];e.y=F[1]+1;e.z=F[2];e.hi=F[2]>24?1:0;e.box=[13,-44-F[2],8-F[2]]}
 else if(e.k==='mhead'){const q=this.neck(G);e.x=q[0];e.y=b[1]+14;e.z=q[2];e.hi=q[2]>66?1:0;e.box=[17,q[1]-e.y-q[2]-36,q[1]-e.y-q[2]+12]}
 else if(e.k==='mheart'){const q=G.sec>.9||G.st==='lunge'?G.sl:this.chest(G),out=G.sec>.9||G.st==='lunge'&&G.n>0;e.x=q[0];e.y=out&&q[2]<30?q[1]:b[1]+13;e.z=q[2];e.hi=q[2]>70?1:0;e.box=[out?16:19,q[1]-e.y-q[2]-(out?16:28),q[1]-e.y-q[2]+(out?14:28)];if(!out&&G.op<.5)e.st='under'}
 else if(e.k==='mback'){const W=this.backArm(G,i)[2];e.x=W[0];e.y=W[1]+2;e.z=W[2];e.hi=W[2]>34?1:0;e.box=[16,-W[2]-18,-W[2]+18];e.stuck=G.su===i?1:0;if(G.uo<.6)e.st='under'}
 else{e.x=b[0];e.y=b[1]+4;e.z=b[2]+50;e.hi=G.h>28?1:0;e.box=[44,-b[2]-98,-b[2]+6]}}},
legs:G=>G.lg[0]+G.lg[1],
calm(G,t){G.st='walk';G.wait=t??rr(1.15,1.8)-.25*G.ph;this.idle(G)},
idle(G){G.n=0;G.tm=0;G.hot=0;G.stk=[0,0];G.su=-1;G.lane=0;G.hold=[0,0]},
goto(G,s,t,o){this.idle(G);G.st=s;G.tm=t;Object.assign(G,o)},
warnAt(G,x,y,z,ok){G.gx=[x,y,z];warn(G,ok)},
pose(G,dt,o,k=7){const q=1-Math.exp(-dt*k);if(G.ph>1&&G.got&&o.op!==undefined)o.op=max(o.op,.5);for(const n of['lean','bow','jaw','eye','op'])if(o[n]!==undefined)G[n]+=(o[n]-G[n])*q;if(o.h!==undefined){G.vh+=((o.h-G.h)*k*k*.9-G.vh*k*1.35)*dt;G.h+=G.vh*dt;if(G.h<MJ.low-2){G.h=MJ.low-2;G.vh*=-.3}}if(o.hd)G.hd=G.hd.map((v,i)=>v+(o.hd[i]-v)*q)},
// what is not busy goes back to where it hangs
hand(G,i,q,dt,k=8){const u=1-Math.exp(-dt*k),W=G.W[i];for(let j=0;j<3;j++)W[j]+=(q[j]-W[j])*u},
ease_(G,dt,p){if(G.on[1])this.hand(G,1,[G.x+G.lean+74+sin(G.at*1.4)*2,G.y+10+G.bow*18,max(28,G.h+4+sin(G.at*1.4+1)*2)],dt,6);G.A1+=(PI/2-G.A1)*min(1,dt*6);G.C[1]+=(.25+.15*sin(G.at*2)-G.C[1])*min(1,dt*6);G.C[0]+=((G.W[0][2]>6?.35:.85)-G.C[0])*min(1,dt*9);this.backs_(G,dt)},
backs_(G,dt){const b=this.base(G);for(const i of[0,1]){const m=majSide(i),u=1-Math.exp(-dt*5),q=[b[0]+m*(88+sin(G.at*1.1+i*2)*4),b[1]-8,b[2]+124+sin(G.at*1.7+i*3)*5];for(let j=0;j<3;j++)G.U[i][j]+=(q[j]-G.U[i][j])*u}},
hang:(G,p)=>[clamp((p.x-G.x)*.09,-9,9),sin(G.at*1.9-.8)*1.5],
glide(G,dt,x,y,v){const d=hypot(x-G.x,y-G.y),k=min(1,dt*2.8),q=d>6?min(v,d*1.8):0;G.ux+=((d?(x-G.x)/d:0)*q-G.ux)*k;G.uy+=((d?(y-G.y)/d:0)*q-G.uy)*k;[G.x,G.y]=this.keep(G.x+G.ux*dt,G.y+G.uy*dt)},
keep:(x,y)=>[clamp(x,HW.x0+66,HW.x1-66),clamp(y,HW.y0+20,HW.y1-66)],
stride(G,i,x,y,T_,up){const F=i<2?G.F[i]:G.W[0];G.P[i]={x0:F[0],y0:F[1],z0:F[2],x1:x,y1:y,t:0,T:T_,up}},
homeOf:(G,i,w=1)=>i<2?[G.x+majSide(i)*31*w,G.y+(i?3:-2)]:[G.x-82*w,G.y+16+G.bow*8],
// two feet and a fist, never two of them in the air for long
gait(G,dt,pw,lx=0,ly=0,fist=1){const K=MJ;for(let i=0;i<3;i++){const q=G.P[i];if(!q)continue;const F=i<2?G.F[i]:G.W[0];q.t+=dt;const u=min(1,q.t/q.T),e=ease(min(1,u*1.15),0,1);F[0]=mix(q.x0,q.x1,e);F[1]=mix(q.y0,q.y1,e);F[2]=(u<.42?sin(u/.42*PI/2):1-((u-.42)/.58)**2.6)*q.up+q.z0*(1-u);if(u>=1){G.P[i]=0;F[2]=0;this.tread(G,i,pw)}}
 const air=[0,1,2].filter(i=>G.P[i]);if(air.length>1||air.length&&G.P[air[0]].t<G.P[air[0]].T*.62)return;let b=-1,m=K.far;for(let i=0;i<3;i++){if(G.P[i]||i===2&&(!fist||!G.on[0]))continue;const F=i<2?G.F[i]:G.W[0],[x,y]=this.homeOf(G,i),d=hypot(F[0]-x,F[1]-y)+(i===2?F[2]*2-4:0);if(d>m){m=d;b=i}}
 if(b>=0){const[x,y]=this.homeOf(G,b),lame=b<2&&!G.lg[b];this.stride(G,b,x+lx,y+ly,K.gait*(lame?1.5:b===2?1.15:1)/(1+G.ph*.12),lame?2:b===2?24:15)}},
tread(G,i,pw){const F=i<2?G.F[i]:G.W[0],p=S.p,near=clamp(1.3-hypot(p.x-F[0],p.y-F[1])/230,.2,1),r=i===2?20:12;G.vh-=i===2?22:12;if(i===2)G.vs[0]+=60;circleTiles(F[0],F[1],r,99);if(S.zone==='city')cityHit(F[0],F[1],r-3);fx.dust(F[0],F[1]+3,i===2?10:5);snd('stomp',near);fx.shake((i===2?4:2.6)*near);if(!p.over&&!(p.jump>0)&&hypot(p.x-F[0],(p.y-F[1])*1.15)<r)hurtHero(pw*.6,F[0],F[1],0,null,1)},
fling(x,y,v=250){const p=S.p,a=atan2(p.y-y,p.x-x);p.vx+=cos(a)*v;p.vy+=sin(a)*v},
pound(G,x,y,pw,o={}){const p=S.p,near=clamp(1.3-hypot(p.x-x,p.y-y)/330,.4,1),rx=o.rx||30,ry=o.ry||21;for(const k of[-.5,0,.5])circleTiles(x+k*rx,y,rx*.55,99);if(S.zone==='city')cityHit(x,y,rx);fx.crater(x,y,rx*.75);fx.dust(x,y+3,20);fx.bits(x,y,ZONES[S.zone].rock,14);fx.shake((o.s||10)*near);fx.stop(o.f||.05);snd('boom',near);snd('slam',near);
 if(pw&&!p.over&&!(p.jump>0)&&inOval(p,x,y,rx,ry)){this.fling(x,y);hurtHero(pw*(o.d||1.3),x,y,0,null,1)}if(o.R)quake(x,y,150,o.R,pw*.72)},
weigh(G,dt){for(const i of[0,1]){const z=G.W[i][2],to_=G.on[i]?clamp((z-(i?52:0))/100,-.3,1.1)*9-majSide(i)*G.lean*.25+sin(G.at*1.9-.6)*1.4:-4;G.vs[i]+=((to_-G.sh[i])*90-G.vs[i]*9)*dt;G.sh[i]=clamp(G.sh[i]+G.vs[i]*dt,-9,12)}
 const c=this.chest(G);if(G.st!=='lunge'){const q=G.sec,w=[c[0]+sin(G.at*2.3)*4*q,c[1]+10*q,c[2]-18*q+cos(G.at*2.9)*2],u=G.ph>1&&G.st!=='enter'?min(1,dt*12):1;for(let j=0;j<3;j++)G.sl[j]+=(w[j]-G.sl[j])*u}},
step(G,dt,pw,p=S.p){const me=S.p,sp=[1,1.13,1.27][G.ph];G.tm-=dt*sp;G.wait-=dt*sp;G.open=max(0,G.open-dt);G.at+=dt*(G.st==='enter'&&S.trg?HURRY:1);G.sw=.5+.5*sin(G.at*2.1);if(G.ph>1&&G.got)G.sec+=(1-G.sec)*min(1,dt*3);if(G.st!=='enter'&&G.st!=='open')G.aw+=(clamp(G.hp/G.mx*6.4,.6,6)-G.aw)*min(1,dt*4);
 this[G.st](G,dt,pw,{p,sp,dx:p.x-G.x,dy:p.y-G.y,d:hypot(p.x-G.x,p.y-G.y)});this.weigh(G,dt);this.place(G);if(G.dead)return;
 // nobody stands inside a foot, inside the fist, or under it while it lies there
 if(!me.over&&G.st!=='enter'){const out=(x,y,rx,ry)=>{const a=(me.x-x)/rx,b=(me.y-y)/ry,q=hypot(a,b);if(q<1&&q>.01)move(me,a/q*(1-q)*rx*.4,b/q*(1-q)*ry*.4,4.5)};if(!(G.st==='charge'&&G.n===1)){for(const F of G.F)if(F[2]<16)out(F[0],F[1],14,11);if(G.on[0]&&G.W[0][2]<16)out(G.W[0][0],G.W[0][1]+2,26,17);if(G.h<24)out(G.x+G.lean,G.y+6,36,20)}}
 if(G.hp<G.mx*.5&&random()<dt*8)fx.smoke(G.x+rr(-40,40),G.y-G.h-rr(40,100));if(G.st!=='enter')for(const i of[0,1]){if(!G.on[i]&&random()<dt*7){const q=this.arm(G,i)[0];fx.blood(q[0]+majSide(i)*8,q[1],PI/2+rr(-.9,.9),1,max(2,q[2]-10))}if(G.uo>.9&&!G.bk[i]&&random()<dt*5){const q=this.backArm(G,i)[0];fx.blood(q[0],q[1]+4,random()*6,1,q[2])}}},
turnUp(G){if(G.ph<2&&G.hp<G.mx*[.66,.33][G.ph]){G.ph++;this.goto(G,'roar',.6);return true}return false},

// first a hand over the wall, then the rest of it. It has not come for you
enter(G,dt,pw,{p}){const t=G.at,b=S.body,K=MJ,q=G.W[0],c=G.W[1];
 if(t<1.1){if(random()<dt*28)fx.dust(G.x+rr(-130,130),HW.y0+rr(0,60),2);if((t%.34)<dt)fx.shake(2.4+t*3)}
 if(t<.95){q[0]=G.x-78;q[1]=G.y1+14;q[2]=t<.7?330:mix(330,0,((t-.7)/.25)**2);G.C[0]=.2}else if(!(G.down&1)){G.down|=1;q[2]=0;G.C[0]=.9;this.pound(G,q[0],q[1],pw,{d:1,s:13});G.far=1.12;snd('growl')}
 {const u=clamp((t-1.3)/.55,0,1);if(u<1){G.y=mix(HW.y0-190,G.y1,u);G.h=mix(64,K.stand,u)+sin(u*PI)*78;G.bow=.3*sin(u*PI);for(const i of[0,1])G.F[i]=[G.x+majSide(i)*(30+6*sin(u*PI)),G.y,max(0,G.h-52)];if(t<2.3)this.hand(G,1,[G.x+80,G.y+6,G.h+34],dt,14)}
  else if(!(G.down&2)){G.down|=2;G.y=G.y1;G.F=[[G.x-31,G.y-2,0],[G.x+31,G.y+3,0]];G.vh=-210;for(const F of G.F)this.pound(G,F[0],F[1],pw,{d:.8,rx:18,ry:13,s:12,f:.02});G.far=1.4;gust(G.x,G.y+10,60)}}
 if(t>1.85){const go=t<2.35?0:t<2.95?1:t<3.65?2:t<4.1?3:4;if(go===0)this.pose(G,dt,{h:K.stand,bow:.1,hd:[8,-4],jaw:0});
  // it bends down to what is left of the other one
  if(go===1){this.pose(G,dt,{h:24,bow:.95,lean:12,hd:[14,-16],jaw:.4},6);this.hand(G,1,[b.x,b.y+2,30],dt,9);G.C[1]=.05}
  if(go>1&&!(G.down&4)){G.down|=4;G.has=1;G.C[1]=.85;fx.blood(b.x,b.y,-PI/2,40,14);fx.shake(5);snd('clank');snd('flesh')}
  if(go===2){this.pose(G,dt,{h:54,bow:.05,lean:-3,hd:[10,-8],jaw:.7,op:t>3.05?1.15:0},7);this.hand(G,1,[G.x+48,G.y+30,94],dt,6);if(t>3.05&&!(G.down&8)){G.down|=8;snd('creak');snd('tear');fx.blood(G.x,G.y+20,PI/2,40,100)}if(random()<dt*30)fx.blood(c[0]+rr(-16,16),c[1],PI/2,1,max(4,c[2]-30))}
  // and puts it where the others are
  if(go===3){const u=(t-3.65)/.45,m=this.chest(G);if(G.in_===0){snd('tear');snd('flesh')}G.in_=clamp(u,.01,1);this.pose(G,dt,{h:46,bow:.2,lean:-4,hd:[2,-10],jaw:1,op:1.2},9);this.hand(G,1,[m[0]+8,m[1]+14,m[2]+6],dt,10);if(random()<dt*90)fx.blood(m[0]+rr(-14,14),m[1]+8,PI/2+rr(-1.2,1.2),2,m[2]+rr(-14,14))}
  if(go===4&&!(G.down&16)){G.down|=16;G.has=2;G.op=.12;const m=this.chest(G);fx.blood(m[0],m[1]+8,PI/2,120,m[2]);fx.pool(m[0],m[1]+26,24);fx.shake(11);fx.stop(.1);snd('snap');snd('boom');snd('tear')}
  if(go===4){this.pose(G,dt,{h:t<4.6?38:56,bow:t<4.6?.5:0,lean:0,hd:[0,t<4.6?-22:6],jaw:t<4.6?0:1,op:t<4.6?0:t<5.7?1:0},t<4.6?8:12);this.ease_(G,dt,p);
   if(t>4.6&&!G.got){G.got=1;G.eye=1;G.jaw=1;reveal(G);snd('growl');scream(.42,1,2);gust(G.x,G.y+16,80);fx.shake(8)}if(G.got){G.aw=min(6,G.aw+dt*7);G.lean=sin(t*70)*1.4*max(0,1-(t-4.6)/1.2)}if(t>6)this.calm(G,.7)}
  else this.backs_(G,dt)}},

walk(G,dt,pw,{p,sp,dx,dy,d}){const K=MJ,lame=2-this.legs(G),pull=lame<2||(G.at%1.2)<.55;this.pose(G,dt,{h:[K.stand,40,19][lame]+sin(G.at*1.9)*1.7+(lame===1?sin(G.at*3.2)*3:0),bow:[.16,.3,.8][lame],lean:clamp(G.ux*.12,-6,6)+(G.on[0]?0:6),hd:this.hang(G,p),jaw:0,op:0});
 this.glide(G,dt,p.x+(G.on[0]?14:-8),p.y-62,pull?K.v*sp*(d>150?1.75:1)*[1,.85,2][lame]:0);this.gait(G,dt,pw,G.ux*.32,G.uy*.32);this.ease_(G,dt,p);
 if(this.turnUp(G)||G.wait>0||G.P.some(q=>q)||p.over)return;const f=G.on[0],c=G.on[1],any=f||c,back=G.ph>0&&(G.bk[0]||G.bk[1]),L=[];
 if(dy<-14)L.push(...(any?['round','round']:['charge']),...(back?['rain']:[]));
 else if(d<128)L.push(...(f?['slam','slam']:[]),...(any?['sweep','sweep']:[]),'maw',...(back?['rain','rain']:[]),...(G.ph>1?['lunge','lunge']:[]),...(any?[]:['charge']));
 else L.push('charge','charge','maw',...(f?['slam']:[]),...(back?['toss','toss']:[]));this.choose(G,p,L)},
choose(G,p,l){let m,k=0;do m=pick(l);while(m===G.last&&++k<4);G.last=m;const K=MJ;
 if(m==='slam')this.goto(G,'slam',K.slam.raise,{left:G.ph});
 else if(m==='sweep'||m==='round'){const i=G.on[1]&&(!G.on[0]||random()<.6)?1:0;this.goto(G,'sweep',K.sweep.back,{si:i,all:m==='round'?1:0,sd:i?1:-1,left:m==='round'?0:G.ph?1:0})}
 else if(m==='maw')this.goto(G,'maw',K.maw.open);
 else if(m==='charge')this.goto(G,'charge',K.charge.back,{left:G.ph>1?1:0,ca:atan2(p.y-G.y,p.x-G.x)});
 else if(m==='toss')this.goto(G,'toss',K.toss.dip,{});
 else if(m==='rain')this.goto(G,'rain',K.rain.up,{left:K.rain.n+G.ph,ui:G.bk[0]&&(!G.bk[1]||p.x<G.x)?0:1,tx:p.x,ty:p.y});
 else if(m==='lunge')this.goto(G,'lunge',K.lunge.back);snd('servo')},
// the fist goes up, stands over you, and comes down
slam(G,dt,pw,{p,sp}){const K=MJ.slam,W=G.W[0];if(!G.on[0]){this.calm(G);return}G.P[2]=0;this.ease_(G,dt,p);
 if(G.n<2){const u=G.n?1:1-max(0,G.tm)/K.raise;this.pose(G,dt,{h:54,bow:.06,lean:9,hd:[-6,-6],jaw:.35,op:0});G.C[0]=mix(G.C[0],1,min(1,dt*8));W[2]+=((K.up+(G.n?6:0))-W[2])*(1-Math.exp(-dt*7));
  if(!G.n){this.glide(G,dt,p.x+66,p.y-50,86*sp);this.gait(G,dt,pw,0,0,0);const d=hypot(p.x-W[0],p.y-W[1]),m=min(d,K.v*dt*sp*min(1,u*2));if(d>1){W[0]+=(p.x-W[0])/d*m;W[1]+=(p.y-W[1])/d*m}this.leash(G,W)}
  if(G.tm<=0){if(!G.n){G.n=1;G.tm=K.hold;this.warnAt(G,W[0],W[1],K.up,0)}else{G.n=2;G.tm=K.fall;snd('whoosh')}}return}
 if(G.n===2){W[2]=max(0,K.up*max(0,G.tm)/K.fall);this.pose(G,dt,{h:36,bow:.7,lean:-6},14);if(G.tm<=0){W[2]=0;G.vh-=60;G.vs[0]-=120;this.pound(G,W[0],W[1],pw,{rx:K.rx,ry:K.ry,R:98+G.ph*18});G.n=3;G.stk[0]=1;G.tm=K.stuck*(G.left>0?.5:1.15)}return}
 this.pose(G,dt,{h:34,bow:.75,lean:-7,hd:[-4,-16],jaw:0});if(G.tm<.25)W[0]+=rr(-.6,.6);if(G.tm<=0){G.stk[0]=0;if(G.left-->0){G.n=0;G.tm=K.raise*.82}else this.calm(G)}},
leash(G,W){const x=G.x-20,y=G.y+20,d=hypot(W[0]-x,W[1]-y);if(d>118){W[0]=x+(W[0]-x)/d*118;W[1]=y+(W[1]-y)/d*118}W[0]=clamp(W[0],HW.x0+12,HW.x1-12);W[1]=clamp(W[1],HW.y0+10,HW.y1-8)},
// one arm, flat across the floor. `all` = right round it
ringAt:(G,a,R)=>[G.x+cos(a)*R,G.y+16+sin(a)*R*.74],
sweep(G,dt,pw,{p}){const K=MJ.sweep,i=G.si,W=G.W[i],m=majSide(i),a0=i?-.42:PI+.42,far=G.all?PI*2-.5:PI+.84,R=K.R-(i?0:8),z=i?20:3;if(!G.on[i]){this.calm(G);return}if(!i)G.P[2]=0;this.gait(G,dt,pw,0,0,0);
 if(G.n<2)this.pose(G,dt,{h:36,bow:.62,lean:G.n===1?cos(G.a??a0)*20:m*13,hd:[clamp((p.x-G.x)*.1,-10,10),-12],jaw:.3,op:0},9);
 const o_=G.A1;if(i){G.C[1]+=(.05-G.C[1])*min(1,dt*10)}else G.C[0]+=(1-G.C[0])*min(1,dt*10);if(!i)this.ease_(G,dt,p);else this.backs_(G,dt);
 if(G.n===0){G.a=a0;const[x,y]=this.ringAt(G,a0-m*.18,R*.9);this.hand(G,i,[x,y,z+26],dt,7);if(i)G.A1=mix(o_,a0,min(1,dt*8));if(G.tm<CUE.lead&&!G.hot){G.hot=1;this.warnAt(G,W[0],W[1],W[2]+10,1)}if(G.tm<=0){G.n=1;G.T=G.tm=G.all?K.round:K.go;G.hot=0;G.b0=a0;G.b1=a0+(i?1:-1)*far;snd('whoosh');snd('boom')}}
 else if(G.n===1){const u=1-max(0,G.tm)/G.T,o=G.a,a=G.a=mix(G.b0,G.b1,ease(u,0,1)),w=G.b1>G.b0?1:-1,[x,y]=this.ringAt(G,a,R);W[0]=x;W[1]=y;W[2]=z;if(i)G.A1=a;G.at_=[x,y];if(random()<dt*70)fx.dust(x,y+4,1);if(S.zone==='city')cityHit(x,y,15);circleTiles(x,y,12,99);
  const hits=q=>{const X=q.x-G.x,Y=(q.y-G.y-16)/.74,rp=hypot(X,Y),d0=angDiff(atan2(Y,X),o)*w,d1=angDiff(atan2(Y,X),a)*w;return d0>-.17&&d1<.2&&abs(d0)<1.4&&rp>26&&rp<R+17};if(!G.hot){const r=swat(G,p,pw*1.05,hits);if(r){G.hot=1;if(r==='p')return}}
  if(G.tm<=0){G.hot=0;if(G.left-->0){G.n=2;G.tm=K.gap}else{G.n=3;G.tm=K.rest;G.stk[i]=1}}}
 else if(G.n===2){if(G.tm<CUE.lead&&!G.hot){G.hot=1;this.warnAt(G,W[0],W[1],W[2]+10,1)}if(G.tm<=0){[G.b0,G.b1]=[G.b1,G.b0];G.a=G.b0;G.n=1;G.T=G.tm=K.go;G.hot=0;snd('whoosh')}}
 else{this.pose(G,dt,{h:32,bow:.7,lean:cos(G.a)*16,hd:[0,-18],jaw:0});W[2]+=((i?24:0)-W[2])*min(1,dt*9);if(G.tm<=0)this.calm(G)}},
// the ribs open and it breathes in: you, the people in the street, their cars. Then they shut
maw(G,dt,pw,{p}){const K=MJ.maw,cx=G.x-3+G.lean,cy=G.y+36,me=S.p;this.gait(G,dt,pw,0,0,G.n===3?1:0);this.ease_(G,dt,p);
 if(G.n===0){this.pose(G,dt,{h:17,bow:.92,lean:0,hd:[0,10],jaw:.7,op:1},6);if(G.tm<=0){G.n=1;G.tm=G.T=K.T;G.open=K.T;snd('growl');snd('wail');fx.shake(5)}}
 else if(G.n===1){this.pose(G,dt,{h:17+sin(G.at*9)*1.2,bow:.92,op:1.08,jaw:1,hd:[sin(G.at*5)*3,12]},9);G.lean=sin(G.at*31)*.8;const d=hypot(me.x-cx,me.y-cy),a=atan2(cy-me.y,cx-me.x);if(!me.over&&!(me.dash>0)&&d>6){const f=K.pull*clamp(1.35-d/240,.5,1.15);move(me,cos(a)*f*dt,sin(a)*f*dt,4.5)}
  for(let k=0;k<2;k++)if(random()<dt*60){const b=random()*6.3,r=rr(60,150),x=cx+cos(b)*r,y=cy+abs(sin(b))*r*.8;if(!solid(floor(x/T),floor(y/T)))puffs.push({x,y,vx:(cx-x)*2.1,vy:(cy-y)*2.1,t:0,l:.42,r:rr(1.5,3.5),c:ZONES[S.zone].rock[1],lo:true})}
  if(S.zone==='city'){for(const o of crowd){if(o.st==='gone')continue;const X=cx-o.x,Y=cy-o.y,r=hypot(X,Y*1.15);if(r>165)continue;const v=(150-r*.5)*dt;o.x+=X/r*v;o.y+=Y/r*v;o.st='flee';o.calm=2;o.a=atan2(-Y,-X);if(r<15){squish(o);G.ate=(G.ate||0)+1}}for(const o of cars){if(!o.on)continue;const X=cx-o.x,Y=cy-o.y,r=hypot(X,Y);if(r>140)continue;o.v=0;o.x+=X/r*62*dt;o.y+=Y/r*62*dt;if(r<22)flatten(o)}}
  if(G.tm<CUE.lead&&!G.hot){G.hot=1;this.warnAt(G,cx,cy,30,1)}if(G.tm<=0){G.n=2;G.tm=K.snap}}
 else if(G.n===2){G.op=max(0,G.tm/K.snap);if(G.tm<=0){G.op=0;G.lean=0;fx.shake(9);fx.stop(.05);snd('snap');snd('clank');snd('tear');fx.blood(cx,cy-6,PI/2,30,24);G.at_=[cx,cy];const r=swat(G,p,pw*1.45,q=>inOval(q,cx,cy,K.rx,K.ry));if(r==='p')return;if(r)this.fling(cx,cy-20,300);G.n=3;G.tm=K.rest;G.open=0;
   if(G.ph>0)for(let k=0;k<3+G.ph;k++){const x=clamp(p.x+(k?rr(-74,74):0),HW.x0+8,HW.x1-8),y=clamp(p.y+(k?rr(-50,50):0),HW.y0+8,HW.y1-8);S.marks.push({x,y,r:15,t:.95+k*.12,t0:.95+k*.12,d:pw*.8,b:2,arc:1,meat:1,sx:cx,sy:cy-46})}}}
 else{this.pose(G,dt,{h:30,bow:.6,hd:[0,-14],jaw:0,op:0});if(G.tm<=0)this.calm(G)}},
// head down, across the whole square. If it misses you it finds the wall
charge(G,dt,pw,{p,sp}){const K=MJ.charge,X0=HW.x0+58,X1=HW.x1-58,Y0=HW.y0+14,Y1=HW.y1-58;
 if(G.n===0){this.pose(G,dt,{h:28,bow:.95,lean:-cos(G.ca)*10,hd:[cos(G.ca)*8,-26],jaw:.8,op:0},7);if(G.tm>.36)G.ca=atan2(p.y-16-G.y,p.x-G.x);else if(!G.hot){G.hot=1;this.warnAt(G,G.x+G.hd[0],G.y+30,G.h+50,0)}
  G.lane=min(1,(G.lane||0)+dt*2);[G.x,G.y]=this.keep(G.x-cos(G.ca)*13*dt,G.y-sin(G.ca)*9*dt);this.gait(G,dt,pw);this.ease_(G,dt,p);if(random()<dt*30)fx.dust(G.x+rr(-60,60),G.y+rr(4,20),2);if(G.tm<=0){G.n=1;G.hot=0;G.run=0;G.stp=0;G.P=[0,0,0];snd('growl');snd('boom');fx.shake(7);fx.dust(G.x,G.y+8,24)}return}
 if(G.n===1){this.pose(G,dt,{h:32+abs(sin(G.run*.06))*8,bow:1,lean:cos(G.ca)*9,hd:[cos(G.ca)*8,-24],jaw:1},12);const v=K.v*sp*dt;let x=G.x+cos(G.ca)*v,y=G.y+sin(G.ca)*v,hit=x<X0||x>X1||y<Y0||y>Y1;G.x=clamp(x,X0,X1);G.y=clamp(y,Y0,Y1);G.run+=v;this.gallop(G);this.backs_(G,dt);
  if(floor(G.run/44)!==G.stp){G.stp=floor(G.run/44);fx.shake(4.5);snd('stomp');fx.dust(G.x+rr(-40,40),G.y+8,8);circleTiles(G.x,G.y+6,34,99);if(S.zone==='city')cityHit(G.x,G.y+8,34)}
  if(!G.hot){const me=S.p;if(p.fake&&inOval(p,G.x,G.y+10,K.rx,K.ry)){G.hot=1;meet(p,pw*1.4,G)}else if(!me.over&&!(me.jump>0)&&inOval(me,G.x,G.y+10,K.rx,K.ry)){G.hot=1;hurtHero(pw*1.35,G.x,G.y,0,null,1);const s=((me.x-G.x)*-sin(G.ca)+(me.y-G.y)*cos(G.ca))>0?1:-1;me.vx+=-sin(G.ca)*s*260;me.vy+=cos(G.ca)*s*260}}
  if(hit){G.lane=0;fx.shake(13);fx.stop(.08);fx.punch(.04);snd('boom');snd('crash');gust(G.x+cos(G.ca)*40,G.y+sin(G.ca)*20,40);fx.bits(G.x+cos(G.ca)*46,G.y+sin(G.ca)*24-10,ZONES[S.zone].rock,34);G.vh=-90;this.plant(G);if(G.left-->0&&!p.over){G.n=0;G.tm=K.back*.75;G.hot=0;G.ca=atan2(p.y-G.y,p.x-G.x)}else{G.n=2;G.tm=K.lie;G.open=K.lie;fx.blood(G.x+cos(G.ca)*30,G.y+10,PI/2,40,40)}}return}
 this.pose(G,dt,{h:MJ.low+1,bow:1,lean:cos(G.ca)*10+sin(G.at*3)*2,hd:[sin(G.at*2.6)*7,-36],jaw:.5+.3*sin(G.at*5),op:.75},8);G.eye=.5+.4*sin(G.at*15);this.gait(G,dt,pw,0,0,1);this.ease_(G,dt,p);if(G.tm<=0){G.eye=1;this.calm(G)}},
// on all threes, as fast as that goes
gallop(G){const c=cos(G.ca),s=sin(G.ca)*.7;for(let i=0;i<3;i++){if(i===2&&!G.on[0])continue;const F=i<2?G.F[i]:G.W[0],[x,y]=this.homeOf(G,i),u=G.run/62+[0,.42,.7][i],k=u*6.283,r=i===2?34:24;F[0]=x+c*sin(k)*r;F[1]=y+s*sin(k)*r;F[2]=max(0,cos(k))*(i===2?30:18)}if(G.on[1])this.hand(G,1,[G.x+70-c*26,G.y+4-s*20,G.h+16],1/60,10)},
plant(G){G.P=[0,0,0];for(const F of G.F)F[2]=0;if(G.on[0])G.W[0][2]=0},
// the arms on its back pick up whatever is standing about, and throw it
toss(G,dt,pw,{p}){const K=MJ.toss,l=[0,1].filter(i=>G.bk[i]);this.gait(G,dt,pw);if(!l.length){this.calm(G);return}
 if(G.n===0){const u=1-max(0,G.tm)/K.dip;this.pose(G,dt,{h:u<.5?34:52,bow:u<.5?.6:0,hd:this.hang(G,p),jaw:.4,op:0});for(const i of l){const m=majSide(i),q=u<.5?[G.x+m*88,G.y-4,12]:[G.x+m*66,G.y-12,G.h+126];this.reach(G,i,q,dt,u<.5?9:8);if(u>=.5&&!G.hold[i]){G.hold[i]={k:'car',l:12,w:7,d:i*2,c:pick(['#6b7378','#8a8578','#7a3b2e','#3d4a52']),...(random()<.4?{k:'truck',l:20,w:9}:{})};fx.dust(G.U[i][0],G.U[i][1],6);snd('clank')}}
  if(G.tm<.3&&!G.hot){G.hot=1;this.warnAt(G,G.x,G.y,G.h+150,0)}if(G.tm<=0){G.n=1;G.tm=K.go;G.hot=0;snd('whoosh')}}
 else if(G.n===1){this.pose(G,dt,{h:38,bow:.5},14);for(const i of l)this.reach(G,i,[G.x+majSide(i)*44,G.y+34,G.h+96],dt,20);if(G.tm<=0){G.n=2;G.tm=K.rest;fx.shake(5);snd('boom');let n=0;for(const i of l)for(let k=0;k<(G.ph>1?2:1);k++){const c=G.hold[i],U=G.U[i],x=clamp(p.x+(n?rr(-60,60):(p.ux||0)*.35),HW.x0+10,HW.x1-10),y=clamp(p.y+(n?rr(-40,40):(p.uy||0)*.35),HW.y0+10,HW.y1-10);n++;S.marks.push({x,y,r:K.r,t:K.fly+n*.16,t0:K.fly+n*.16,d:pw*1.25,b:3,arc:1,car:c,sx:U[0],sy:U[1]-U[2]})}G.hold=[0,0]}}
 else{this.pose(G,dt,{h:MJ.stand,bow:.15,hd:this.hang(G,p),jaw:0,op:0});this.backs_(G,dt);if(G.tm<=0)this.calm(G)}if(G.on[1])this.hand(G,1,[G.x+74,G.y+10,G.h+4],dt,6)},
reach(G,i,q,dt,k){const u=1-Math.exp(-dt*k);for(let j=0;j<3;j++)G.U[i][j]+=(q[j]-G.U[i][j])*u},
// left, right, left, right: the two of them stab at the floor you stand on
rain(G,dt,pw,{p,sp}){const K=MJ.rain,i=G.ui,U=G.U[i],o=1-i;if(!G.bk[i]&&!G.bk[o]){this.calm(G);return}if(!G.bk[i]){G.ui=o;return}this.gait(G,dt,pw);if(G.on[1])this.hand(G,1,[G.x+74,G.y+10,G.h+4],dt,6);
 this.pose(G,dt,{h:42,bow:.45,lean:clamp((p.x-G.x)*.08,-8,8),hd:[clamp((p.x-G.x)*.1,-9,9),-10],jaw:.3,op:0});if(G.bk[o]&&G.n<2){const b=this.base(G),m=majSide(o);this.reach(G,o,[b[0]+m*62,b[1]+10,b[2]+130],dt,8)}
 if(G.n===0){if(G.tm>.16){G.tx=p.x+(p.ux||0)*.16;G.ty=p.y+(p.uy||0)*.16;const d=hypot(G.tx-G.x,G.ty-G.y);if(d>150){G.tx=G.x+(G.tx-G.x)/d*150;G.ty=G.y+(G.ty-G.y)/d*150}}this.reach(G,i,[G.tx,G.ty-2,96],dt,13*sp);if(G.tm+K.fall<CUE.lead&&!G.hot){G.hot=1;this.warnAt(G,U[0],U[1],U[2],1)}if(G.tm<=0){G.n=1;G.tm=K.fall;G.uz=U[2];snd('swing')}}
 else if(G.n===1){const u=1-max(0,G.tm)/K.fall;U[2]=mix(G.uz,4,u*u);U[0]+=(G.tx-U[0])*min(1,dt*20);U[1]+=(G.ty-U[1])*min(1,dt*20);if(G.tm<=0){U[2]=4;circleTiles(U[0],U[1],15,99);if(S.zone==='city')cityHit(U[0],U[1],13);fx.crater(U[0],U[1],11);fx.dust(U[0],U[1]+2,9);fx.shake(5);snd('slam');G.at_=[U[0],U[1]];const r=swat(G,p,pw*.8,q=>hypot(q.x-U[0],(q.y-U[1])*1.15)<K.r);if(r==='p')return;G.hot=0;if(--G.left>0){G.n=0;G.tm=K.up;if(G.bk[o])G.ui=o}else{G.n=2;G.tm=K.stuck;G.su=i}}}
 else{if(G.tm<.3)U[0]+=rr(-.7,.7);if(G.tm<=0)this.calm(G)}},
// what it ate wants out
lunge(G,dt,pw,{p,dx,dy}){const K=MJ.lunge,c=this.chest(G),L=G.sl;this.gait(G,dt,pw);this.ease_(G,dt,p);const go=(q,k)=>{const u=1-Math.exp(-dt*k);for(let j=0;j<3;j++)L[j]+=(q[j]-L[j])*u};
 if(G.n===0){this.pose(G,dt,{h:34,bow:.5,lean:-5,hd:[-14,8],jaw:.2,op:1.1},8);go([c[0]-clamp(dx,-40,40)*.2,c[1]-2,c[2]+6],8);if(G.tm<CUE.lead&&!G.hot){G.hot=1;this.warnAt(G,L[0],L[1],L[2],1)}if(G.tm<=0){G.n=1;G.tm=K.go;G.hot=0;G.from=[...L];G.bx=[G.x+clamp(dx,-84,84),G.y+clamp(dy,34,122),5];snd('whoosh');snd('wail');fx.blood(c[0],c[1]+6,PI/2,24,c[2])}}
 else if(G.n===1){const u=1-max(0,G.tm)/K.go;for(let j=0;j<3;j++)L[j]=mix(G.from[j],G.bx[j],u);this.pose(G,dt,{bow:.95,h:26},14);G.at_=[L[0],L[1]];if(!G.hot){const r=swat(G,p,pw*1.25,q=>hypot(q.x-L[0],q.y-L[1])<K.r&&L[2]<44);if(r){G.hot=1;if(r==='p')return}}if(G.tm<=0){G.n=2;G.tm=K.rest;G.open=K.rest;circleTiles(L[0],L[1],14,99);if(S.zone==='city')cityHit(L[0],L[1],14);fx.crater(L[0],L[1],11);fx.shake(6);snd('slam');snd('flesh')}}
 else if(G.n===2){this.pose(G,dt,{h:24,bow:.95,hd:[-10,-10],op:1});L[0]+=sin(G.at*21)*.5;if(G.tm<=0){G.n=3;G.tm=.35;snd('reel')}}
 else{go([c[0],c[1]+8,c[2]-14],10);this.pose(G,dt,{h:MJ.stand,bow:.2,op:.5});if(G.tm<=0)this.calm(G)}},
roar(G,dt,pw){const p=S.p,lo=!this.legs(G);this.gait(G,dt,pw);if(!G.n){this.pose(G,dt,{h:lo?14:26,bow:.85,lean:0,hd:[0,-26],jaw:0,op:0},8);this.ease_(G,dt,p);if(G.tm<=0){G.n=1;G.tm=1.3;G.eye=1.6;scream(.42,1,2);snd('tear');fx.shake(10);gust(G.x,G.y+14,90);this.fling(G.x,G.y,260);const b=this.base(G);
   if(G.ph===1){for(const m of[-1,1])fx.blood(b[0]+m*26,b[1]+4,-PI/2+m*.6,70,b[2]+88);for(const i of[0,1])G.U[i]=[b[0]+majSide(i)*30,b[1]-4,b[2]+96]}else fx.blood(b[0],b[1]+10,PI/2,90,b[2]+60);toast(G.ph>1?'It can no longer keep its mouth shut':'The other one wants its arms back','boss')}}
 else{this.pose(G,dt,{h:lo?22:60,bow:0,hd:[0,8],jaw:1,op:G.ph>1?1:.3},9);G.lean=sin(G.at*70)*1.6;if(G.ph===1)G.uo=min(1,G.uo+dt*2.2);this.ease_(G,dt,p);if(random()<dt*24)fx.dust(G.x+rr(-60,60),G.y+rr(-10,30),2);if(G.tm<=0){G.lean=0;G.eye=1;G.uo=1;this.calm(G,.5)}}},
// something came off, and all of it comes down
down(G,dt,pw,{p}){this.ease_(G,dt,p);if(G.n===0){G.vh=min(G.vh,0)-560*dt;G.h=max(MJ.low,G.h+G.vh*dt);G.bow+=(1-G.bow)*min(1,dt*7);G.lean+=(G.fs*13-G.lean)*dt*6;G.jaw=1;if(G.h<=MJ.low){this.plant(G);this.pound(G,G.x,G.y+12,pw*.5,{rx:46,ry:22,s:12,f:.07});G.vh=30;G.n=1;G.tm=MJ.down;G.open=MJ.down+.1}}
 else if(G.n===1){this.pose(G,dt,{h:MJ.low+(random()<.04?3:0),bow:1,lean:G.fs*11,hd:[G.fs*5+sin(G.at*3)*2,-38],jaw:.35+.25*sin(G.at*4),op:.85});G.eye=.5+.4*sin(G.at*13);if(G.tm<=0){G.eye=1;G.n=2;G.tm=MJ.rise;snd('servo');snd('growl')}}
 else{this.pose(G,dt,{h:this.legs(G)?MJ.stand:20,bow:.3,lean:0,hd:[0,0],jaw:.2,op:0},5);this.gait(G,dt,pw);if(G.tm<=0)this.calm(G,.6)}},
daze(G,dt,pw,{p}){this.gait(G,dt,pw);this.ease_(G,dt,p);this.pose(G,dt,{h:18,bow:.9,lean:sin(G.at*2.4)*6,hd:[sin(G.at*3)*7,-32],jaw:.6,op:.7},8);G.eye=.35+.3*sin(G.at*20);if(G.tm<=0){G.eye=1;this.calm(G,.7)}},
// nobody left in it who wants to go on. What is behind the ribs is still lit
open(G,dt,pw,{p}){if(!G.dn){G.vh=min(G.vh,0)-420*dt;G.h=max(MJ.low,G.h+G.vh*dt);G.bow+=(1-G.bow)*min(1,dt*6);if(G.h<=MJ.low){G.dn=1;this.plant(G);G.vh=20;this.pound(G,G.x,G.y+12,0,{rx:50,ry:24,s:13,f:.09})}}else this.pose(G,dt,{h:MJ.low,bow:1,lean:(G.fs||1)*6,hd:[(G.fs||1)*20,-46],jaw:.6,op:1.1});this.ease_(G,dt,p);G.uo=max(0,G.uo);for(const i of[0,1])G.U[i][2]+=(20-G.U[i][2])*min(1,dt*2);
 G.open=1;G.sec+=(0-G.sec)*min(1,dt*4);G.eye=max(0,.4+.4*sin(G.at*17)-max(0,6-G.tm)*.1);G.aw=max(0,G.aw-dt*1.4);if(G.tm<8&&!G.core){G.core=1;S.props.push({k:'core',x:G.x+G.lean-3,y:G.y+48,g:G.id});hear(RADIO.core,6)}if(random()<dt*5){const x=G.x+rr(-50,50),y=G.y-rr(0,70);fx.sparks(x,y,-PI/2,5);if(random()<.25){fx.blast(x,y,9);snd('crack')}}if(random()<dt*30)fx.blood(G.x+rr(-30,30),G.y+10,PI/2+rr(-1,1),2,rr(20,70));
 if(!(doing?.k==='pull')&&G.tm<=0)giantDies(G)},
opens(G){this.idle(G);G.vh=0;G.dn=0;G.P=[0,0,0]},
crack(G,e){const z=e.k==='mfist'?e.z+30:e.k==='mleg'?e.z+22:e.z;fx.bits(e.x,e.y-z,[BONY[0],BONY[1],SINW[1],'#fff'],16);fx.blood(e.x,e.y,random()*6,26,z);fx.stop(.05);fx.shake(4);snd('smash');snd('tear');for(let k=0;k<3;k++)gibs.push({x:e.x+rr(-6,6),y:e.y+2,z:z+rr(-8,8),im:majBit(k),vx:rr(-80,80),vy:rr(-10,50),vz:rr(60,130),r:random()*6,vr:rr(-12,12),bit:1})},
bust(G,e){const p=S.p,i=e.part,off=(im,x,y,z,m)=>gibs.push({x,y,z,im,vx:m*rr(44,72),vy:rr(16,36),vz:rr(110,150),r:0,vr:m*rr(1.6,2.6),big:1});
 if(e.k==='mback'){G.bk[i]=0;G.hold[i]=0;const m=majSide(i);off(majOff('back',i),e.x,e.y,e.z+14,m);fx.blood(e.x,e.y,random()*6,60,e.z);fx.stop(.08);fx.shake(7);snd('tear');snd('snap');scrap(e.x,e.y+6,14+e.lvl);toast(G.bk[0]||G.bk[1]?'One of the new arms comes off':'Both new arms are gone','boss');return}
 const say_={mfist:'The big arm comes off',mclaw:'The claw comes off',mleg:G.lg[1-i]?'A leg gives out':'It is on its knees'}[e.k];if(!say_)return;const m=e.k==='mfist'?-1:e.k==='mclaw'?1:majSide(i);G.fs=m;fx.slow(.6);fx.stop(.17);fx.shake(13);fx.punch(.07);snd('snap');snd('boom');snd('tear');scream(.5,1,2);const x=e.x,y=e.y,z=e.z;fx.blood(x,y,m>0?PI*.1:PI*.9,90,z+24);fx.pool(x,y,24);
 if(e.k==='mleg')G.lg[i]=0;else{G.on[e.k==='mfist'?0:1]=0;off(majOff(e.k==='mfist'?'fist':'claw'),x,y,z+40,m)}G.P=[0,0,0];scrap(x,y+6,20+e.lvl*2);dropItem(mkItem(e.lvl,.24),x,y+8);if(random()<.6)S.items.push({k:'heal',x,y:y+12});toast(say_,'boss');this.goto(G,'down',9);G.vh=-30},
uses(G,e){return G.st==='slam'?e.k==='mfist':G.st==='sweep'?e.k===(G.si?'mclaw':'mfist'):G.st==='rain'||G.st==='toss'?e.k==='mback':G.st==='lunge'||G.st==='maw'?e.k==='mheart':e.k!=='mleg'},
parried(G){G.pos=(G.pos||0)+1;const big=G.pos>=PARRY.boss;if(big)G.pos=0;const t=big?3.6:1.9;this.goto(G,'daze',t);G.open=t;G.vh=-70;fx.shake(big?11:7);snd('clank');snd('growl');fx.blood(G.x,G.y+14,PI/2,20,60);if(big)toast('The Majority is off balance. Get in there','boss');else fx.num(G.x,G.y-90,`Parry ${G.pos} of ${PARRY.boss}`,'#e9e6d8')},

// where every joint is between two ticks
look(G){const v=gMix(G,this.vec(G)),P=Object.create(G);let i=0;const n=k=>v.slice(i,i+=k),one=()=>v[i++];P.x=one();P.y=one();P.h=one();P.lean=one();P.bow=one();P.hd=n(2);P.jaw=one();P.eye=one();P.op=one();P.sec=one();P.uo=one();P.sw=one();P.C=n(2);P.A1=one();P.sh=n(2);P.aw=one();P.in_=one();P.F=[n(3),n(3)];P.W=[n(3),n(3)];P.U=[n(3),n(3)];P.sl=n(3);return P},
// the camera: the body on the floor first, then whatever came for it
gaze(G){const b=S.body||{x:G.x,y:G.y1},u=ease(G.at,1.25,2);return[mix(b.x-22,G.x,u),mix(b.y-26,G.y1-mix(56,86,ease(G.at,2.8,4.4)),u)]},
lamp(G){const q=this.neck(G);return[q[0],q[1]-q[2]-12]},
// you step back from it by yourself, out of the way of its feet
back(G,p){const y=G.y1+74-p.y,x=p.x-G.x;return y>6?[solid(floor(p.x/T),floor((p.y+16)/T))?x>0?1:-1:0,1]:[0,0]},
frame(G){const p=S.p,top=min(G.y-172,p.y-60),bot=max(p.y+34,G.y+18);return[clamp((G.x-eye.x)*.55,64-VW/2,VW/2-64),clamp((top+bot)/2,p.y+34-VH/2,p.y-60+VH/2)-eye.y]},
floor(G){const P=this.look(G),b=this.base(P),dark=(x,y,rx,ry,a)=>{g.globalAlpha=a;oval(x,y,rx,ry,INK,1);g.globalAlpha=1};
 if(P.y>HW.y0-60)dark(b[0],P.y+5,50,17,.3);for(const F of P.F)if(F[1]>HW.y0-60)dark(F[0],F[1]+4,17,7,.42*clamp(1-F[2]/90,.25,1));
 if(G.on[0]){const W=P.W[0],u=clamp(1-W[2]/140,0,1);const sl=G.st==='slam'&&G.n<3?1:0;if(G.st!=='enter'||G.at>.25)dark(W[0],W[1]+4,(sl?23:17)+9*u,(sl?15:9)+7*u,(sl?.42:.2)+.3*u)}if(G.on[1]&&P.W[1][1]>HW.y0-40)dark(P.W[1][0],P.W[1][1]+4,15,7,.34*clamp(1-P.W[1][2]/150,.3,1));
 if(P.uo>.3)for(const i of[0,1])if(G.bk[i]){const U=P.U[i],on=G.st==='rain'&&G.ui===i,u=clamp(1-U[2]/120,0,1);dark(U[0],U[1]+3,on?13+5*u:11,on?9+3*u:6,on?.3+.4*u:.2)}
 if(G.st==='lunge'&&P.sl[2]<120)dark(P.sl[0],P.sl[1]+3,15,8,.42);
 // the way it is about to go: the ground shakes along it, all the way to the wall
 if(G.st==='charge'&&G.n===0&&G.lane>0){const c=cos(G.ca),s=sin(G.ca),L=300*G.lane,f=still?0:floor(clock*24);for(let d=34;d<L;d+=9){const x=G.x+c*d,y=G.y+10+s*d;if(solid(floor(x/T),floor(y/T)))break;g.globalAlpha=.3;oval(x,y,12+abs(s)*22,24-abs(s)*13,INK,1);for(let k=0;k<3;k++){const r=rnd(d,k,f);if(r>.5)continue;g.globalAlpha=.9;const v=(rnd(d,k,3)-.5)*46;box(k?'#a59c84':'#d9cfb2',x-s*v,y+c*v-r*9,2,2)}}g.globalAlpha=1}},
layers(G){const L=[],P=this.look(G),Y=P.y,b=this.base(P),X=b[0],B=[b[0],b[1]-b[2]],d=G.ph,on=round(P.aw),E={},me=S.p,intro=G.st==='enter';for(const e of partsOf(G))E[e.k+e.part]=e;if(intro&&G.at<.55)return L;
 const st=[d,on,G.on,G.lg,G.bk,G.got,intro?1:0].join();let nth=0;if(!bare)majN++;
 // one piece on the shelf: x, y = where it stands, R wide to each side, U up, D_ down. It is lit again only when its shape has changed (v), or every few frames
 const piece=(e,x,y,R,U,D_,draw,deep_,v='')=>{const j=!still&&e?.fl>0?floor(clock*40)&1?1:-1:0,a0=g.globalAlpha,n=nth++,k=st+(e?.crk||0)+v,K=majShelf[n]||(majShelf[n]={c:onChip(228,188),k:''});x=round(x);y=round(y);R=min(114,ceil(R));U=min(149,ceil(U));D_=min(39,ceil(D_));
  if(deep_&&!me.over&&!intro&&doing?.k!=='held'&&me.y<deep_&&abs(me.x-x)<R+3&&me.y>y-U+8&&me.y-40<y+D_)covered=1;
  if(!bare&&!(e?.fl>0)&&K.k===k&&(majN+n)%4){g.drawImage(K.c,x-114,y-149);towerPut(K.c,0,0,228,188,x-114,y-149)}
  else{lit(x+j,y,()=>{g.translate(x+j,y);draw()},0,R,U,{ly:max(y,Y+20)},D_);if(!bare){const q=K.c.getContext('2d');q.clearRect(0,0,228,188);q.drawImage(lay,LX-R,LY-U,R*2,U+D_,114-R,149-U,R*2,U+D_);K.k=e?.fl>0?'':k}}
  if(e?.fl>0&&!bare){g.save();g.globalCompositeOperation='lighter';g.globalAlpha*=.35;g.drawImage(lay,x+j-LX,y-LY);g.restore()}g.globalAlpha=a0};
 // a limb between two points, from the picture book: s, e = where it starts and ends on the screen, f(s, e) draws it
 const limb=(z,part,id,s,e,pad,f,deep=z)=>{const dx=round((e[0]-s[0])/3)*3,dy=round((e[1]-s[1])/3)*3,x0=min(0,dx)-pad,y0=min(0,dy)-pad,w=abs(dx)+pad*2,h=abs(dy)+pad*2,key=id+dx+','+dy+','+(part?.crk||0)+','+on,bx=s[0]+x0+w/2,by=s[1]+max(0,dy)+pad-14;
  L.push([z,()=>piece(part,bx,by,w/2+1,h-13,15,()=>{const im=majPic(key,w,h,-x0,-y0,()=>f([0,0],[dx,dy]));g.drawImage(im,-(w>>1),14-h)},deep,key)])};
 const spot=(z,part,id,x,y,R,U,D_,f,deep=z)=>L.push([z,()=>piece(part,x,y+D_-12,R,U+D_-12,12,()=>{const w=R*2,h=U+D_,im=majPic(id,w,h,R,U,f);g.drawImage(im,-R,12-h)},deep,id)]);
 const q_=e=>[1,.5,.2][e?.crk||0],k6=v=>round(v*6);
 // what it has out of its back
 if(P.uo>.04)for(const i of[0,1]){const m=majSide(i),[s,e,w]=this.backArm(P,i),[S_,E_,W_]=[s,e,w].map(flat_),part=E['mback'+i],front=w[1]>Y+12,z=front?max(Y+13,w[1]):Y-3;
  if(!G.bk[i]){spot(Y-3,null,'bstump'+i,S_[0]+m*4,S_[1]-4,22,26,20,()=>majStump(0,0,m,10));continue}
  const q=q_(part),c=k6(G.hold[i]?.9:G.st==='rain'&&G.ui===i&&G.n?.15:.4),a=round((front||w[2]<50?PI/2:PI/2-m*(G.hold[i]?PI*.5:.55))*6);
  {const pts=[S_,E_,W_],x0=min(...pts.map(p=>p[0]))-18,x1=max(...pts.map(p=>p[0]))+18,y0=min(...pts.map(p=>p[1]))-18,y1=max(...pts.map(p=>p[1]))+18,r3=v=>round(v/3)*3,e1=[r3(E_[0]-S_[0]),r3(E_[1]-S_[1])],w1=[r3(W_[0]-S_[0]),r3(W_[1]-S_[1])],w=ceil(x1-x0)+6,h=ceil(y1-y0)+6,key='bk'+i+[...e1,...w1]+q,ox=S_[0]-x0+3,oy=S_[1]-y0+3;
   const kx=round(ox/3)*3,ky=round(oy/3)*3;L.push([z,()=>piece(part,S_[0]-kx+w/2,S_[1]-ky+h-14,w/2+1,h-13,15,()=>{const im=majPic(key+w+','+h,w,h,kx,ky,()=>majBack([0,0],e1,w1,m,q));g.drawImage(im,-(w>>1),14-h)},front?z:0,key)])}
  if(G.hold[i])L.push([z+.1,()=>{const im=carPic(G.hold[i]);g.save();g.translate(round(W_[0]),round(W_[1]-10));g.rotate(m*.5+(still?0:sin(clock*9)*.08));g.drawImage(im,-round(im.width),-round(im.height),im.width*2,im.height*2);g.restore()}]);
  spot(z+.2,part,'paw'+i+a+c,W_[0],W_[1],44,44,46,()=>majPaw(a/6,c/6,m))}
 for(const i of[0,1]){const m=majSide(i),part=E['mleg'+i],[H,K,F]=this.legOf(P,i).map(flat_),r3=v=>round(v/2)*2,k=[r3(K[0]-H[0]),r3(K[1]-H[1])],f=[r3(F[0]-H[0]),r3(F[1]-H[1])],x0=min(0,k[0],f[0])-26,x1=max(0,k[0],f[0])+26,y0=min(0,k[1],f[1])-16,y1=max(0,k[1],f[1])+14,w=x1-x0,h=y1-y0,key='leg'+i+[...k,...f]+q_(part);
  L.push([min(P.F[i][1],Y+6)+i*.1,()=>piece(part,H[0]+x0+w/2,H[1]+y1-12,w/2+1,h-11,13,()=>{const im=majPic(key,w,h,-x0,-y0,()=>majLeg([0,0],k,f,m,G.lg[i]?q_(part):.2,m+2));g.drawImage(im,-(w>>1),12-h)},0,key)])}
 {const op=round(clamp(P.op,0,1.2)*12),sw=round(P.sw*2),out=P.sec>.35?1:0,heart=E.mheart0,part=heart?.fl>0?heart:E.mbody0,w8=op>1?floor((still?0:G.at)*(G.st==='maw'?11:7))%8:0;spot(Y+8,part,'trunk'+[sw,G.got,d,on],B[0],B[1],72,122,26,()=>majTrunk(G.got,d,on,sw/2));
  spot(Y+8.1,part,'maw'+[op,w8,out,G.got,on>0],B[0]-3,B[1]-60,58,48,76,()=>majMaw(op/12,G.got&&!out,on>0,w8))}
 // what is left of the other one, on its way in
 if(G.has===1){const c=this.chest(P),u=P.in_,w=flat_(P.W[1]),x=mix(w[0],c[0],u),y=mix(w[1]+30,c[1]-c[2],u),im=chairPic(S.body?.s).im,k=mix(.8,.34,u),a=PI/2+(still?0:sin(G.at*7)*.1*(1-u));L.push([u>0?Y+9:max(Y+9.5,P.W[1][1]-1),()=>{const put=()=>lit(x,y+40,()=>{g.translate(round(x),round(y));g.rotate(round(a*8)/8);g.drawImage(im,-round(im.width*k/2),-round(im.height*k/2),round(im.width*k),round(im.height*k))},0,80,120,{ly:Y+20},38);if(u>0){const p=new Path2D,r=21,q=34;p.ellipse(round(c[0]),round(c[1]-c[2]),r+30*(1-u),q+30*(1-u),0,0,6.3);within(p,put)}else put()}])}
 const arm=[0,1].map(i=>this.arm(P,i)),fa=arm.map(q=>q.map(flat_));
 if(G.on[1]){const[S_,E_]=fa[1],W=P.W[1],w=flat_(W),part=E.mclaw0||E.mclaw1,z=G.st==='sweep'&&W[1]<Y?W[1]:max(Y+10.4,W[1]>Y+22?W[1]:0),a=round(P.A1*6),c=k6(P.C[1]),q=q_(part);limb(Y+10,part,'pu',S_,E_,22,(s,e)=>majPlateUpper(s,e,1,q));limb(z,part,'pf',E_,w,28,(s,e)=>majPlateFore(s,e,1,q));spot(z+.2,part,'claw'+a+','+c,w[0],w[1],42,42,42,()=>majClaw(a/6,c/6,1));spot(Y+10.8,null,'shr'+d,S_[0],S_[1],46,34,26,()=>majShoulder(1,d))}
 else spot(Y+10,null,'str'+d,fa[1][0][0],fa[1][0][1],46,36,38,()=>{majStump(12,8,1,13);majShoulder(1,max(1,d))});
 if(G.on[0]){const[S_,E_]=fa[0],W=P.W[0],w=[W[0],W[1]-W[2]-14],part=E.mfist0,q=q_(part),z=G.st==='sweep'&&W[1]<Y?W[1]:max(Y+11.6,W[1]),c=k6(P.C[0]);limb(Y+11,part,'gu',S_,E_,28,(s,e)=>majGrownUpper(s,e,q,on));spot(Y+11.3,null,'shl'+d,S_[0],S_[1],48,36,30,()=>majShoulder(-1,d));limb(z,part,'gf',E_,w,34,(s,e)=>majGrownFore(s,e,q,on));spot(z+.2,part,'fist'+c+','+q+','+on,w[0],w[1],52,34,58,()=>majFist(c/6,0,q,on));
  // the air behind it as it comes down
  if(!paused&&G.st==='slam'&&(G.n===2||G.n===3&&W[2]<2&&G.hot===undefined)&&W[2]<110)L.push([W[1]-2,()=>{for(let k=0;k<72;k+=2){g.globalAlpha=.3*(1-k/72);const v=26-k*.28;box('#cfc7ab',w[0]-v,w[1]-16-k,v*2,2)}g.globalAlpha=1}])}
 else spot(Y+11,null,'stl'+d,fa[0][0][0],fa[0][0][1],50,36,40,()=>{majShoulder(-1,d);majStump(-16,12,-1,14)});
 {const n=this.neck(P),part=E.mhead0,e=P.eye>.6?2:P.eye>.05?1:0,j=k6(clamp(P.jaw,0,1));spot(Y+12,part,'head'+[e,j,d],n[0],n[1]-n[2],30,42,34,()=>majHead([0,.4,1][e],j/6,d))}
 // it does not stay in there
 if(P.sec>.2){const c=flat_(this.chest(P)),s=flat_(P.sl),part=E.mheart0,z=max(Y+13,P.sl[1]),l=G.st==='lunge'?1:0;limb(z,part,'neck',c,[s[0],s[1]+4],22,(a,b)=>{const m=[(a[0]+b[0])/2+7,(a[1]+b[1])/2-4];spineOf(a,m,b)},l?0:z);spot(z+(l?26:.2),part,'sec'+l,s[0],s[1],24,24,30,()=>{if(l)for(const m of[-1,1])slabOf([[m*2,8],[m*11,4],[m*13,15],[m*5,21]],BONY,{m,cut:.6});majSecond(0,0,1,1,1)},l?0:z)}
 if(G.gl>0&&!bare&&G.gx)glints.push([G.gx[0],G.gx[1]-G.gx[2],G.gl,G.gc]);if(!bare)peek(L);return L},
draw(G){for(const q of this.layers(G).sort((a,b)=>a[0]-b[0]))q[1]()},
secs(G){const E=partsOf(G),s=(k,i)=>{const e=E.find(e=>e.k===k&&e.part===i);return!e?'x':S.time-(e.hc??-9)<.16?'h':''+(e.crk||0)};return'Arms '+s('mfist',0)+s('mclaw',1)+'|Legs '+s('mleg',0)+s('mleg',1)+(G.ph>0?'|Back '+s('mback',0)+s('mback',1):'')},
// whoever was in there lets go of whoever was next to them
burst(G){const x=G.x+G.lean,y=G.y;S.body=null;const out=(im,a,v,z,big)=>gibs.push({x:x+cos(a)*18,y:y+10+sin(a)*10,z,im,vx:cos(a)*v,vy:sin(a)*v*.6,vz:rr(90,180),r:0,vr:rr(-7,7),...(big?{big:1}:{bit:1})});
 if(G.on[0])out(majOff('fist'),2.7,90,40,1);if(G.on[1])out(majOff('claw'),.4,90,44,1);for(const i of[0,1])if(G.bk[i]&&G.uo>.5)out(majOff('back',i),i?.9:2.2,100,60,1);out(majOff('head'),1.4,60,50,1);
 for(let k=0;k<12;k++)out(majBit(k),rr(.1,3),rr(60,160),rr(20,90));for(let k=0;k<6;k++)out(majOff('lost',k),rr(.1,3),rr(40,120),rr(20,80));for(let k=0;k<10;k++)fx.blast(x+rr(-60,60),y-rr(-10,90),rr(14,28));fx.blood(x,y+10,PI/2,200,60);for(const[a,b,r]of[[0,20,44],[-46,34,26],[50,30,24]])fx.pool(x+a,y+b,r);fx.shake(16);snd('tear');snd('boom')}};
let majN=0;const majShelf=[],majPics=new Map;
function majPic(id,w,h,ax,ay,draw){let c=majPics.get(id);if(c)return c;if(majPics.size>360)majPics.clear();c=mk(w,h);const G=g;g=c.getContext('2d');g.imageSmoothingEnabled=false;g.translate(ax,ay);try{draw()}finally{g=G}majPics.set(id,c);return c}
const majBit=k=>giantPic('mbit'+k%5,20,18,()=>k%5<3?slabOf([[[-8,-13],[5,-15],[8,-5],[-4,-2]],[[-7,-9],[6,-14],[8,-4],[-5,-2]],[[-5,-14],[6,-12],[7,-6],[-2,-2],[-8,-6]]][k%5],BONY,{s:k}):heap([[-2,-8,0,6],[4,-7,1,4.4],[-5,-4,2,3.4,CORD]],{s:k}));
// a part of it as it lies on the ground
const majOff=(k,i=0)=>giantPic('moff'+k+i%6,k==='fist'?104:k==='lost'?24:72,k==='fist'?124:k==='lost'?24:k==='head'?60:104,()=>{if(k==='fist'){majGrownFore([-4,-102],[2,-54],.5,0);g.translate(2,-46);majFist(.5,0,.3,0)}else if(k==='claw'){majPlateFore([-3,-90],[2,-44],1,.5);g.translate(2,-40);majClaw(PI/2,.4,1)}else if(k==='back'){const m=majSide(i);majBack([-m*8,-86],[m*6,-64],[0,-40],m,.5);g.translate(0,-38);majPaw(PI/2,.5,m)}else if(k==='head'){g.translate(0,-20);majHead(0,.3,1)}else lostHead(0,-12,...MAJH[i%6],0)});
// what its new arms threw, on its way down to you. It turns over as it comes
function carPut(m,x,y,u){const im=carPic(m.car),k=2;g.save();g.translate(round(x),round(y));g.rotate(still?0:round(u*2.4*8)/8*(m.x<m.sx?-1:1));g.drawImage(im,-im.width,-im.height,im.width*k,im.height*k);g.restore()}
// ---- the Second Chair, dead. S.body = where it lies until somebody comes for it ----
const chairIm={};
function chairPic(m=1){if(chairIm[m])return chairIm[m];const e=foe('chair',HW.cx,AR.y*T,1,'','');e.st='dead';beastNow(e).rl=8*m;const{im,ax,ay}=foePic(e,1),w=im.width,d=pixels(im).data;let x0=w,y0=im.height,x1=0,y1=0;for(let i=3,k=0;i<d.length;i+=4,k++)if(d[i]>40){const x=k%w,y=(k-x)/w;x0=min(x0,x);x1=max(x1,x);y0=min(y0,y);y1=max(y1,y)}
 const c=mk(x1-x0+1,y1-y0+1);c.getContext('2d').drawImage(im,-x0,-y0);return chairIm[m]={im:c,ox:x0-ax,oy:y0-ay}}
function bodyLayer(L){const b=S.body;if(!b||S.zone!=='city'||giantNow()?.has)return;const{im,ox,oy}=chairPic(b.s),x=round(b.x),y=round(b.y);L.push([y-6,()=>lit(x,y,()=>g.drawImage(im,x+ox,y+oy),0,112,146,{ly:y+10},39)])}

// ---- what it is made of, in numbers ----
ZONES.city.giant='major';
FOES.major={name:'The Majority',hp:9800,dmg:14.5,spd:0,r:24,mass:99,xp:600,boss:1,giant:1,line:'The motion carries.'};
for(const[k,name,r,foot]of[['mfist','Arm',16,[20,11]],['mclaw','Claw',15,[10,7]],['mleg','Leg',11],['mhead','Head',15,[5,3]],['mbody','Body',14,[36,10]],['mheart','Heart',15],['mback','Back arm',11]])FOES[k]={name,hp:1,dmg:0,spd:0,r,mass:99,xp:0,boss:1,piece:1,...(foot?{foot}:{})};
Object.assign(SECT,{mfist:{hp:.15,take:.62,bust:.05,plate:.85},mclaw:{hp:.11,take:.62,bust:.045,plate:.85},mleg:{hp:.11,take:.62,bust:.04,plate:.85},mhead:{hp:9,take:1,open:1.7,tag:'Head'},mheart:{hp:9,take:1,open:1.9,tag:'Heart'},mbody:{hp:9,take:.5},mback:{hp:.07,take:.6,bust:.03}});
Object.assign(PIECE,{mheart:7,mhead:6,mfist:5,mclaw:5,mback:4.5,mleg:4,mbody:2});
RADIO.major='Second is down. Stay away from the body. Something is coming over the roofs, and it has not come for you.';
UNIQ.major={slot:'plating',name:'Casting Vote',uniq:'absorb',text:'Every machine you scrap adds 1 percent to your health, up to 30. Going down starts the count over.'};
GEARART['Casting Vote']=`
........................
.........222222.........
.......2211111122.......
......211122221112......
.....21122xxxx22112.....
.....2112xLLLLx2112.....
......2112xLLx2112......
.......21122221112......
..22....211111112...22..
.2112....3333333...2112.
.21112..11111111..21112.
..21112.1xxxxxx1.21112..
...2111211111111211122..
....21111111111111122...
.....211122222211122....
......2112xxxx2112......
......2112xLLx2112......
......2112xLLx2112......
......2112xxxx2112......
.......21122221122......
........211111122.......
.........3333333........
........................
........................`;
