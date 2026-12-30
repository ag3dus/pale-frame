// ===== FLESH: what walks the streets of Concession Nine. The plates came from the same factories as everybody else's. What is between them did not =====
// Drawn like the beasts (x = forward, y = to its right, z = up), out of three things: lumps, cords, and the scraps of armour that still ride on top.
// Nobody in the game ever says what it is.
const PULP=['#bb8377','#8a4b48','#5c2a2d','#351a1f'],CORD=['#87302b','#5e1c1c','#3d1214','#250b0d'],HOSE=['#6a6c67','#34362f','#1d1e1c','#0f100e'],WET='#e6cabd',HUSK=['#c9c6ba','#9a978c','#6b6960','#434139'];
const bez=(P,C,Q,u)=>[0,1,2].map(i=>(1-u)*(1-u)*P[i]+2*u*(1-u)*C[i]+u*u*Q[i]),near3=(P,Q,u)=>[0,1,2].map(i=>mix(P[i],Q[i],u));
// the brushes, for one picture
function gore(K){const{at,put,dotAt,B,bar,n,c,q}=K,{dot,S}=B;
 // a lump of raw muscle: strands that all pull one way, an uneven edge, light on its top left and a wet spot
 let nth=0;const ball=(v,r,R=PULP,dry,round)=>{const[a,b]=at(v),sd=++nth*1.7+r;r*=q;const N=ceil(r*1.24),big=r>3&&!round,f=sd*2.1%PI,cf=cos(f),sf=sin(f),st=r>7?3:2.4;for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++){const h=atan2(j,i),e=big?1+.13*sin(h*3+sd)+.09*sin(h*5+sd*2.3):1,d=sqrt(i*i+j*j)/(r*e);if(d>1)continue;let s=(i*.55+j*.83)/r;
  if(big){const t=(i*sf-j*cf+sin((i*cf+j*sf)*.34+sd)*1.3)/st,u=t-floor(t);s+=u<.34?.5:u>.8?-.3:0;if(d>.86&&s>-.2)s+=.3}dot(a+i,b+j,s<-.46?R[0]:s<.2?R[1]:s<.7?R[2]:R[3])}if(!dry&&r>2.6){dot(a-r*.36,b-r*.52,WET);if(r>4.4)dot(a-r*.36+1,b-r*.52,WET)}};
 const cord=(L,w0,w1=1,R=CORD)=>{for(let i=0;i<L.length-1;i++){const u=i/(L.length-1),a=at(L[i]),b=at(L[i+1]);S(a[0],a[1],b[0],b[1],max(1,mix(w0,w1,u)*q),max(1,mix(w0,w1,u+1/(L.length-1))*q),R,{clean:1})}};
 const way=(P,C,Q,k=6)=>Array.from({length:k+1},(_,i)=>bez(P,C,Q,i/k));
 // a limb gone bad: lumps along a curve, each a little off it, with cords wound round
 const limb=(P,C,Q,r0,r1,o={})=>{const N=o.n||5,s=o.s||0;for(let i=0;i<=N;i++){const u=i/N,v=bez(P,C,Q,u),r=mix(r0,r1,u)*(1+.16*sin(i*2.3+s)+(o.mid||0)*sin(u*PI)),k=(i&1?1:-1)*r*.2;ball([v[0]+k*.6,v[1]+k,v[2]+k*.3],r,o.R||PULP,i&1)}
  if(!o.bare)for(const f of[0,2.6]){const L=[];for(let i=0;i<=8;i++){const u=i/8,v=bez(P,C,Q,u),r=mix(r0,r1,u)*.72,a=u*5.6+f+s;L.push([v[0]+cos(a)*r*.6,v[1]+sin(a)*r,v[2]+cos(a)*r*.5])}cord(L,1.2,1)}};
 // a scrap of the old armour. N = which way it faces: from behind you see its edge
 const scrap=(v,w,h,N,R=K.husk||HUSK)=>{const f=N[0]*n+N[1]*c+N[2]*.55;if(f<-.12)return;const a=at(v),W_=max(2,round(w*q*min(1,.4+abs(f)*.75))),H_=max(2,round(h*q));if(W_<4||H_<4)B.R(a[0]-W_/2,a[1]-H_/2,W_,H_,R);else cutPoly([[-.5,-.28],[.12,-.56],[.56,-.2],[.4,.4],[-.06,.62],[-.42,.3]].map(([x,y])=>[a[0]+(N[1]*c<0?-x:x)*W_*1.15,a[1]+y*H_*1.15]),(x,y,k)=>dot(x,y,R[k]))};
 // a ribbed hose hanging out and back in
 const hose=(P,C,Q)=>{const L=way(P,C,Q,9).map(at);for(let i=0;i<9;i++)S(L[i][0],L[i][1],L[i+1][0],L[i+1][1],2,2,i&1?HOSE:[HOSE[1],HOSE[2],HOSE[3],HOSE[3]],{clean:1})};
 // a leg of the old machine, still in its plates. hip, foot, bend: 1 forward, -1 back
 const leg=(P,F,len,way_,s,o={})=>{const A_=o.A||HUSK,Kn=joint2(P,[F[0],F[1],F[2]+1.4],len*.52,len*.54,way_);put(at([(P[0]+F[0])/2,(P[1]+F[1])/2,0])[2]+(o.d||0),()=>{bar(P,Kn,3.2,2.6,K.J,{clean:1});bar(near3(P,Kn,.08),near3(P,Kn,.86),o.w||4.6,3.6,A_);bar(Kn,[F[0],F[1],F[2]+1.6],2.4,2,K.J,{clean:1});bar(near3(Kn,F,.14),near3(Kn,F,.82),3.8,4.4,A_);bar([F[0]-1.8,F[1],F[2]+.7],[F[0]+3.2,F[1],F[2]+.5],2.2,2,A_,{clean:1});
   if(!o.clean){const L=[];for(let i=0;i<=7;i++){const u=i/7,v=u<.5?near3(P,Kn,u*2):near3(Kn,F,u*2-1);L.push([v[0]+cos(u*9+s)*1.9,v[1]+sin(u*9+s)*2,v[2]])}cord(L,1.2,1);cord([[F[0],F[1],F[2]+1],[F[0]-2,F[1]+s*2,.4],[F[0]-5,F[1]+s*3.4,0]],1.2,1)}});K.cast(P,Kn,3.4);K.cast(Kn,F,3);return Kn};
 // a hand: a palm and fat fingers. D = which way the fingers point, w = how far they spread
 const hand=(F,D,r,o={})=>{const L=hypot(D[0],D[1])||1,px=-D[1]/L,py=D[0]/L;ball(F,r);for(let i=0;i<(o.n||4);i++){const k=(i/((o.n||4)-1)-.5)*2,t=[F[0]+D[0]*r*1.7+px*k*r*(o.w||.9),F[1]+D[1]*r*1.7+py*k*r*(o.w||.9),max(.6,F[2]+D[2]*r*1.7)];bar([F[0]+px*k*r*.6,F[1]+py*k*r*.6,F[2]],t,r*.62,r*.46,PULP,{clean:1});dotAt(t,PULP[0])}};
 // the same hand, shut
 const fist=(F,r)=>{ball(F,r);for(let i=0;i<4;i++){const k=(i-1.5)*r*.46,v=[F[0]+r*.62,F[1]+k,F[2]+r*.5];ball(v,r*.36,PULP,1);dotAt([v[0]+1,v[1],v[2]+1],PULP[0])}};
 return{ball,cord,way,limb,scrap,hose,leg,hand,fist}}
// How far a move has come, as two numbers. w = how much of the body is in it (0 to 1). v = where the swingF is: -1 drawn back, 1 through. m = its row in FLESH
function swingF(m,t){const e=u=>u<=0?0:u>=1?1:u*u*(3-2*u),w=e(t/(m.wind*.5))*(1-e((t-m.hit-.22)/max(.1,m.end-m.hit-.22)));
 const v=t<m.wind?-e(t/(m.wind*.72))*(1+.14*sin(min(1,max(0,t/m.wind-.72)/.28)*PI*.5)):t<m.hit?mix(-1.14,1,((t-m.wind)/(m.hit-m.wind))**1.7):1+.12*sin(min(1,(t-m.hit)/.3)*PI);return[w,v]}
const FT=30; // pictures per second of a move
const stepOfF=(ph,o,am,z,k=1)=>{const u=(ph+o)%1,d=.6,s=u<d?.5-u/d:-.5+ease((u-d)/(1-d),0,1),h=u<d?0:sin((u-d)/(1-d)*PI);return[am*z*k*s,am*z*.3*h]};

Object.assign(KINDS,{
 // no legs left. Two arms that grew, and a trail behind it. mv 0 = brings one fist down, 1 = throws its whole self at you
 drag(K){const{b,ph,am,cr,st,hd,ex,lk,at,put,bar,hull,face,cast,out,lost}=K,G=gore(K),m=FLESH.drag.moves[ex],t=st*2/FT,[w,v]=m&&t?swingF(m,t):[0,0],br=sin(hd*PI)*.7,L_=lk*.9;
  const haul=ex===1?w:0,air=haul*max(0,v)*3,surge=am*sin(ph*PI*4)*1.1,rear=ex===0?w*(v<0?-v*3:-v*2):haul*(v<0?-2.4:2),zc=b.z*(1-.42*cr)+br*.5+air+rear*.7,X=surge+(ex===0?w*v*1.6:haul*v*3);
  for(const k of[-1,0,1]){const y=k*3.6,T=[[X-7,y*.7,zc-3],[X-13,y+sin(ph*PI*2+k)*1.2,2],[X-20,y*1.5+sin(ph*PI*2+k-1)*2.2,.4],[X-28,y*1.9+sin(ph*PI*2+k-2)*3,0]];put(at([X-12,y,0])[2]-6,()=>G.cord(T,3.4-abs(k)*.7,1.2,k?CORD:PULP));cast(T[0],T[3],1.6)}
  put(at([X-7,0,0])[2]-.5,()=>{G.ball([X-7,0,zc-2],5.2,CORD);G.ball([X-9,2,zc-3.6],3.4);G.ball([X-8.6,-2.6,zc-3],3)});
  put(at([X,0,0])[2],()=>{hull([X-6,0,zc-1.6],[X+7,0,zc+2],[4,4.6],[5,7],HUSK);bar([X+6.4,-3.4,zc+1],[X+6.4,3.4,zc+1],1.6,1.6,CORD,{clean:1})});
  // the hump, late on every turn
  put(at([X-1,0,0])[2]+(K.n<0?3:-.4),()=>{G.ball([X-4,-3-L_,zc+5+br],4.6);G.ball([X+1,4.4-L_,zc+6+br],6);G.ball([X-4.6,2.6-L_*1.2,zc+7+br],4.4);G.cord(G.way([X-7,-2,zc+3],[X-2,1-L_,zc+13],[X+5,5,zc+4]),1.5);G.scrap([X+1,6.6-L_,zc+10],7,4,[0,.5,.9]);G.scrap([X-6,-3.4-L_,zc+7.4],4,4,[-.8,-.3,.4])});
  put(at([X+4,0,0])[2]+.2,()=>G.hose([X-3,-5,zc+4],[X+3,-13,zc-2],[X+6,-4.4,zc+1]));
  const nod=(ex===0?w*v*2:0)+haul*-v*1.4;
  if(!lost.includes('H')){put(at([X+9,0,0])[2]+.2,()=>{bar([X+5,0,zc+2],[X+10,0,zc+3.4-nod-cr*3],4,3,K.J,{clean:1});G.cord([[X+4,3,zc+4],[X+8,2.4,zc+5-nod*.6],[X+11,1,zc+2-nod-cr*3]],1.4)});put(at([X+13,0,0])[2]+.6,()=>face([X+12.4,-.6,zc+5-nod-cr*3.6],K.o.hd));out.H=at([X+12.4,0,zc+5-nod-cr*3.6])}else put(at([X+8,0,0])[2]+.5,()=>{G.ball([X+7.6,0,zc+3],2.8,CORD)});
  for(const s of[-1,1]){const nm=s<0?'L':'R',P=[X+4,s*6.6,zc+3],[f,h]=stepOfF(ph,s>0?.5:0,am,20,.95);let F=[X+13+f-cr*3,s*(12.4+cr*2),h*1.5+1.6],E=[X+8+f*.4,s*(16+cr*2),max(8,zc+4+h*.9)];
   if(ex===0&&s>0){const a=mix(2.15,-.42,(v+1)/2),R=23;F=near3(F,[P[0]+cos(a)*R,mix(8,3,(v+1)/2),max(2,P[2]+sin(a)*R)],w);E=near3(E,[P[0]+cos(a+.5)*11,15,P[2]+sin(a+.75)*12],w)}
   if(ex===1){F=near3(F,v<0?[X+18,s*9,1.6]:[X-7,s*11,3+air],w*min(1,abs(v)));E=near3(E,v<0?[X+9,s*17,10]:[X-1,s*17,10+air],w*min(1,abs(v)))}
   const D=at([(P[0]+F[0])/2,(P[1]+F[1])/2,0])[2]+(K.c*s>0?1.5:-1);
   if(lost.includes(nm)){put(D,()=>{G.ball(P,4.6);G.ball([P[0]+1,P[1]+s*3,P[2]-2],2.6,CORD);G.cord([[P[0]+1,P[1]+s*3,P[2]-2],[P[0]+2,P[1]+s*5,P[2]-7]],1.6)});out[nm]=at(P);continue}
   put(D,()=>{G.limb(P,E,F,5,s>0?5:4,{n:6,s:s*2,mid:.12});G.scrap([mix(P[0],E[0],.5),mix(P[1],E[1],.7),mix(P[2],E[2],.6)+3],6,4,[0,s*.7,.7]);G.scrap([mix(E[0],F[0],.55),mix(E[1],F[1],.5)+s*2,mix(E[2],F[2],.5)+1],4,5,[.2,s,.1])});
   put(D+.8,()=>{if(s>0)G.hose([P[0]+1,P[1]+2,P[2]+1],[E[0]+5,E[1]+4,E[2]+3],[mix(E[0],F[0],.6),mix(E[1],F[1],.6)+1,mix(E[2],F[2],.6)]);G.cord([[F[0]-1,F[1]-s*3,F[2]+3],[F[0]+1,F[1]+s*2,F[2]+3.4],[F[0]+3,F[1]+s*4,F[2]]],1.5,1.1)});put(D+1.2,()=>F[2]>9?G.fist(F,s>0?5.6:4.8):G.hand(F,[1,-s*.12,F[2]>4?-.2:0],s>0?4.6:3.9));cast(P,E,7);cast(E,F,7);out[nm]=at(P);if(s>0)out.tip=at([F[0]+4,F[1],F[2]])}
  cast([X-6,0,zc],[X+8,0,zc],9)},

 // the chest has opened outward. It walks bent over backwards, the head hangs where the stomach was. mv 0 = opens all the way
 bloom(K){const{b,ph,am,cr,st,hd,ex,lk,at,put,bar,hull,face,cast,out}=K,G=gore(K),m=FLESH.bloom.moves[0],t=st*2/FT,op=t?min(1,t/m.wind):0,br=sin(hd*PI)*.6,shk=op>.55?((st*2)&1?1:-1)*.7:0,zp=(b.z*.52)*(1-.3*cr),sw=lk*.8;
  for(const s of[-1,1]){const[f,h]=stepOfF(ph,s>0?.5:0,am,14);G.leg([0,s*3.6,zp],[f-1-cr*2,s*(4.6+cr*2+op*1.4),h],zp+1.4,-1,s)}
  const C=[-5,shk,zp+10.5+br-cr*4],N_=[.34,0,.94]; // the middle of the flower, and which way it looks
  put(at([-1,0,0])[2],()=>{hull([-1,0,zp-1],[-4,0,zp+6],[3,3.6],[3,4],CORD,{clean:1});G.ball([0,0,zp+.6],3.8,HUSK,1);G.limb([-1,0,zp],[2,0,zp+6],C,4,5.4,{n:3,s:1})});
  // two arms that forgot what they are for
  for(const s of[-1,1])put(at([-7,s*7,0])[2]-1,()=>{const P=[C[0]-1,s*5,C[2]-2],F=[C[0]-6-am*2+sin(ph*PI*2+s)*am*2,s*(8+op*3),3+op*9];bar(P,near3(P,F,.5),3,2.6,K.J,{clean:1});bar(near3(P,F,.1),near3(P,F,.46),4,3.4,HUSK);bar(near3(P,F,.5),F,2.4,1.6,CORD,{clean:1});cast(P,F,2.4)});
  // the petals: a rib, the skin between, a scrap of the old chest on the tip
  const P_=[];for(let i=0;i<7;i++){const a=i/7*PI*2+.45,len=(12.6+(i%2)*2.6)*(1+op*.3),o_=mix(.86,1.42,op)+sin(ph*PI*2+i*1.7)*.05*(1+am)+br*.03,u=sin(o_),k=cos(o_);P_.push([[C[0]+N_[0]*k*len+cos(a)*u*len*.95,C[1]+sin(a)*u*len+sw*(1-op),C[2]+N_[2]*k*len+cos(a)*u*len*-.34],a])}
  P_.forEach(([T_,a],i)=>{const Q=P_[(i+1)%7][0],mid=near3(C,T_,.52),d=at([T_[0],T_[1],0])[2];put(d*.7-(T_[2]<C[2]+5?-1:2),()=>{const w=near3(C,near3(T_,Q,.5),.62);G.cord([C,w],3.4,1.4,[CORD[0],CORD[1],CORD[1],CORD[2]]);bar(C,[mid[0],mid[1],mid[2]+1.4],2.6,2,PULP,{clean:1});bar([mid[0],mid[1],mid[2]+1.4],T_,1.8,1.2,K.BN,{clean:1});G.scrap([T_[0],T_[1],T_[2]],5,5,[cos(a)*.6,sin(a)*.6,.6])});cast(C,T_,1.6)});
  put(at([C[0]+1,0,0])[2]+4,()=>{G.ball([C[0]+1,-1.6,C[2]+2],3.4+op*1.4,CORD);G.ball([C[0]+1.6,1.8,C[2]+3],3+op*2.2);G.ball([C[0]+2.4,-.4,C[2]+5+op*2],2.2+op*2.4,op>.5&&shk>0?[WET,'#f0a868',PULP[0],PULP[1]]:PULP)});
  const H=[7.4+sw*.4+op*1.4,sw,zp+3+br-cr*3+sin(ph*PI*4)*am*.8];put(at([6,0,0])[2]+.8,()=>{G.cord([[C[0]+5,0,C[2]-2],[6.4,sw*.5,zp+9],[H[0],H[1],H[2]+4]],3,2,PULP);face(H,K.o.hd,0,1);G.cord([[H[0],H[1]+1,H[2]-3],[H[0]+.6,H[1]+1.4,H[2]-7]],1.2)});
  out.H=at(H);out.tip=at([C[0]+3,0,C[2]+8]);cast([0,0,zp],C,6)},

 // two machines that stood too close. One spine, four legs that do not agree, a face at each end. mv 0 = both ends at once, 1 = round and round
 twoup(K){const{b,ph,am,cr,st,hd,ex,lk,at,put,bar,hull,face,cast,out,lost}=K,G=gore(K),m=FLESH.twoup.moves[ex],t=st*2/FT,[w,v]=m&&t?swingF(m,t):[0,0],br=sin(hd*PI)*.6,zp=b.z*.44*(1-.24*cr),bob=am*abs(sin(ph*PI*2))*.8,V=ex===1?0:v,low=ex===1?w*2.4:w*max(0,v)*2;
  [[1,-1,0],[1,1,.42],[-1,-1,.61],[-1,1,.13]].forEach(([e,s,o])=>{const[f,h]=stepOfF(ph,o,am,13);G.leg([e*3,s*4.4,zp+bob-low],[e*(6+cr*2+low)+f,s*(6.4+cr*2),h],zp+1.8,e,s,{clean:e*s<0})});
  put(at([0,0,0])[2],()=>{G.ball([0,0,zp+bob-low+1],6);hull([-4,0,zp+bob-low],[4,0,zp+bob-low],[2.4,4.6],[2.4,4.6],HUSK)});
  const zt=zp+bob-low+14+br-cr*3;
  put(at([0,0,0])[2]+(abs(K.n)>.7?-1:.4),()=>{G.ball([0,-3.4-lk*.5,zt-5],5.4);G.ball([0,3.6-lk*.5,zt-4],6);G.ball([0,-lk,zt+2.4],5.4);G.cord(G.way([-5,-3,zt],[0,-8,zt-6],[5,-3,zt-1]),1.4);G.cord(G.way([-5,4,zt+1],[0,9,zt-5],[5,4,zt]),1.4);G.scrap([0,6.6,zt-1],6,4,[0,1,.3]);G.scrap([0,-7,zt-3],5,5,[0,-1,.2])});
  for(const e of[1,-1]){const lean=e*(6+w*(ex===0?V*3:1)),C=[lean,0,zt-1+(ex===0?-w*V*1.4:0)],d=at([lean,0,0])[2];
   put(d+.3*(d>0?1:-1),()=>{hull([e*3,0,zp+bob-low+4],C,[3,3.4],[4.6,5.6],HUSK);G.cord([[e*3,2,zp+5-low],[lean*1.15,2.6,zt-3]],1.4)});
   const H=[C[0]+e*(4.4+w*V*1.4),e*.8,C[2]+6.6-w*max(0,V)*2-cr*2],nm=e>0?'R':'L';
   if(!(e>0&&lost.includes('H')))put(at([H[0],0,0])[2]+.6*(d>0?1:-1),()=>{bar(C,H,3.4,2.6,K.J,{clean:1});face([H[0],H[1],H[2]+1.6],e>0?K.o.hd:'cap',e>0?0:PI)});if(e>0)out.H=at([H[0],H[1],H[2]+1.6]);
   // its good arm: grown round the sword it was holding
   const P=[C[0],e*6.4,C[2]+2],a=ex===1?mix(-.2,.1,w):mix(1.75,-.62,(V+1)/2),R=10,sp=ex===1?0:mix(.5,-.2,(V+1)/2),rest=[C[0]+e*4.6+sin(ph*PI*2+e)*am*1.6,e*10,C[2]-9+br],F=near3(rest,[P[0]+e*cos(a)*cos(sp)*R*1.1,P[1]+e*R*(sp+.3),P[2]+sin(a)*R*1.2],w),rd=[e*.62,e*.2,-.74],D_=near3(rd,[e*cos(a-.12),e*(ex===1?.9:.1),sin(a-.12)],w),n_=hypot(...D_)||1,T_=D_.map((q,i)=>F[i]+q/n_*19);T_[2]=max(.5,T_[2]);const dd=at([F[0],F[1],0])[2]+(K.c*e>0?1.6:-1.2);
   if(lost.includes(nm))put(dd,()=>{G.ball(P,3.6);G.cord([[P[0],P[1],P[2]],[P[0]+e,P[1]+e*2,P[2]-6]],1.8)});else{put(dd,()=>{bar(near3(F,T_,-.2),near3(F,T_,.2),2.4,2.2,HOSE,{clean:1});bar(near3(F,T_,.16),near3(F,T_,.94),3.4,2.6,RAMP.steel);bar(near3(F,T_,.94),T_,2,1,RAMP.steel,{clean:1});const L=[];for(let i=0;i<=6;i++){const u=i/6;L.push([mix(F[0],T_[0],u*.7),mix(F[1],T_[1],u*.7)+sin(u*8)*1.6,mix(F[2],T_[2],u*.7)+cos(u*8)*1.4])}G.cord(L,1.6,1)});
    put(dd+.3,()=>{G.limb(P,[mix(P[0],F[0],.5),e*12.4,mix(P[2],F[2],.5)+1],F,4.4,3.6,{n:4,s:e});G.scrap([P[0],P[1]+e*2.4,P[2]+2],5,5,[0,e,.4])});cast(P,F,5);cast(F,T_,2)}
   out[nm]=at(P);if(e>0)out.tip=at(T_);
   // and the other one, thin, folded on its chest
   const p2=[C[0],-e*5.4,C[2]+1],f2=near3([C[0]+e*4,-e*4.6,C[2]-7],[C[0]+e*3,-e*9,C[2]-2],w);put(at([f2[0],f2[1],0])[2]+(K.c*-e>0?1.2:-1),()=>{bar(p2,f2,2.4,1.8,K.J,{clean:1});bar(near3(p2,f2,.1),near3(p2,f2,.6),3.4,3,HUSK)});cast(p2,f2,2)}
  cast([0,0,zp],[0,0,zt],9);cast([-6,0,zt],[6,0,zt],7)},

 // it went on growing upwards. mv 0 = the head goes round like a rope, 1 = straight out
 neck(K){const{b,ph,am,cr,st,hd,ex,lk,at,put,bar,hull,face,cast,out,lost}=K,G=gore(K),m=FLESH.neck.moves[ex],t=st*2/FT,[w,v]=m&&t?swingF(m,t):[0,0],br=sin(hd*PI)*.6,zp=b.z*.4*(1-.26*cr),bob=am*abs(sin(ph*PI*2))*.7,X=ex===1?w*v*2.6:w*v*.8;
  for(const s of[-1,1]){const[f,h]=stepOfF(ph,s>0?.5:0,am,14);G.leg([X*.4,s*3.4,zp+bob],[f+(w?-s*w*2.4:0),s*(4.2+cr*2+w*1.4),h],zp+1.5,1,s)}
  const C=[1.4+X,0,zp+12+bob+br-cr*3];put(at([0,0,0])[2],()=>{hull([X*.4,0,zp+bob+1],[X*.6,0,zp+bob+3],[2.4,2.8],[3.4,3.8],HUSK);bar([X*.5,0,zp+bob+2],[C[0],0,C[2]-6],3.4,3.4,CORD,{clean:1});hull([C[0]-.6,0,C[2]-6],C,[3.8,4.6],[4,5.8],HUSK);for(const s of[-1,1])G.cord([[C[0]+3,s*2,C[2]-6],[C[0]+4,s*3,C[2]-1],[C[0]+1,s*1.4,C[2]+4]],1.3)});
  // the shoulder it all comes out of
  put(at([C[0]-1,3,0])[2]+(K.c>0?1:-1.6),()=>{G.ball([C[0]-1,5.6-lk*.6,C[2]+1.6],5.4);G.ball([C[0]-2.6,1.6-lk*.5,C[2]+3.4],4.6);G.scrap([C[0]-1,9.4-lk*.6,C[2]+3],5,5,[0,1,.3]);G.scrap([C[0]-5,2-lk*.5,C[2]+4],5,5,[-1,0,.3])});
  for(const s of[-1,1]){const nm=s<0?'L':'R',P=[C[0],s*6.6,C[2]],F=[C[0]-1+sin(ph*PI*2+(s>0?PI:0))*am*2.6-w*3,s*(8.4+w*3),C[2]-15+w*3],d=at([F[0],F[1],0])[2]+(K.c*s>0?1:-1);if(lost.includes(nm)){put(d,()=>G.ball(P,2.8,CORD));out[nm]=at(P);continue}
   put(d,()=>{const E=[mix(P[0],F[0],.5)-1,s*9.4,mix(P[2],F[2],.5)];bar(P,E,2.6,2.2,K.J,{clean:1});bar(near3(P,E,.1),near3(P,E,.86),3.8,3.2,HUSK);bar(E,F,2.4,1.8,K.J,{clean:1});bar(near3(E,F,.14),near3(E,F,.72),3.4,3.4,HUSK);bar(F,[F[0]+.8,F[1],F[2]-2.6],2.2,1.4,K.J,{clean:1});G.cord([P,E,F,[F[0],F[1],F[2]-5]],1.2,1)});cast(P,F,3);out[nm]=at(P)}
  // the neck itself: root, two bends, head
  const s1=sin(ph*PI*2)*(1.2+am*1.4),R0=[C[0]-1,1,C[2]+3];let H=[C[0]+10,s1*1.6-lk*1.6,C[2]+13+br-cr*17],B1=[C[0]-7,s1*-1.4,C[2]+17-cr*8];
  let D_=[1,s1*.06,-.5-cr*.2];
  if(ex===0&&w){const a=mix(2.2,-1.35,(v+1)/2),r=mix(15,25,min(1,(v+1.1)/1.2)),z=v<0?mix(9,24,-v):9;H=near3(H,[C[0]+cos(a)*r,sin(a)*r,z],w);B1=near3(B1,[C[0]+cos(a+.7)*r*.55,sin(a+.7)*r*.55,C[2]+15],w);D_=near3(D_,[cos(a-.5),sin(a-.5),-.12],w)}
  if(ex===1&&w){H=near3(H,v<0?[C[0]-5,0,C[2]+15]:[C[0]+4+25*v,0,13],w*min(1,abs(v)+.2));B1=near3(B1,v<0?[C[0]-15,0,C[2]+6]:[C[0]+6,0,C[2]+13],w);D_=near3(D_,[1,0,-.14],w)}
  const top=lost.includes('H'),L=G.way(R0,B1,H,10),N_=top?6:10;
  for(let i=0;i<N_;i++){const u=i/10,v_=L[i];put(at(v_)[2]+(i>4?1.4:.2)+(v_[2]>C[2]+6?1.6:0),()=>{const r=mix(3.6,2.3,u);G.ball(v_,r*(i%3===1?1.14:.96),i%4===3?CORD:PULP,i&1);G.ball(near3(v_,L[i+1],.5),r*.9,PULP,1);if(i%4===2)G.scrap([v_[0]-1.6,v_[1],v_[2]+1],4,3,[-.8,0,.5])});if(i%3===0)cast(v_,L[min(10,i+3)],3)}
  if(!top){const l=hypot(...D_)||1,T_=D_.map((q,i)=>H[i]+q/l*21);T_[2]=max(1,T_[2]);const d=at(H)[2]+3+(H[2]>C[2]+6?1.6:0);put(d-(D_[0]*K.n+D_[1]*K.c<0?1:-.8),()=>{const A_=near3(H,T_,.12);bar([A_[0],A_[1],A_[2]-2.4],[mix(A_[0],T_[0],.94),mix(A_[1],T_[1],.94),mix(A_[2],T_[2],.94)-2.4],3.4,2.6,RAMP.steel);bar([mix(A_[0],T_[0],.94),mix(A_[1],T_[1],.94),mix(A_[2],T_[2],.94)-2.4],[T_[0],T_[1],T_[2]-2.4],2,1,RAMP.steel,{clean:1});G.cord([[H[0],H[1],H[2]-1],[mix(H[0],T_[0],.3),mix(H[1],T_[1],.3)+1.4,mix(H[2],T_[2],.3)-3],[mix(H[0],T_[0],.55),mix(H[1],T_[1],.55)-1,mix(H[2],T_[2],.55)-2]],1.6,1)});
   put(d,()=>{const tn=atan2(D_[1],D_[0]);face(H,K.o.hd,tn);G.ball([H[0]-3*D_[0]/l,H[1]-3*D_[1]/l,H[2]-1],2.6)});out.tip=at([T_[0],T_[1],T_[2]-2.4]);cast(H,T_,2)}
  out.H=at(H);cast([0,0,zp],C,7)},

 // it ate its own armour. mv 0 = the hand comes down, 1 = back of the hand, flat
 pillar(K){const{b,ph,am,cr,st,hd,ex,lk,at,put,bar,face,cast,out}=K,G=gore(K),m=FLESH.pillar.moves[ex],t=st*2/FT,[w,v]=m&&t?swingF(m,t):[0,0],br=sin(hd*PI)*.8,sg=1-.2*cr,X=w*v*1.6,roll_=am*sin(ph*PI*2)*1.2;
  for(const s of[-1,1]){const[f,h]=stepOfF(ph,s>0?.5:0,am,9);put(at([f,s*6,0])[2]-2,()=>{bar([0,s*6,9],[f,s*6.6,h+2],7,6,HUSK);bar([f-3,s*6.6,h+1],[f+5,s*6.6,h+1],3.4,3,HUSK,{clean:1});G.cord([[f+2,s*6,h+2],[f+6,s*8,.4],[f+9,s*9,0]],1.6,1)});cast([0,s*6,8],[f,s*6.6,h],6)}
  const L_=lk*1.1,Y=roll_;
  put(at([0,0,0])[2],()=>{G.ball([X*.2,Y*.4,12*sg],10.6);G.ball([X*.4-3,-5.4+Y-L_*.4,17*sg],7);G.ball([X*.4+1,5.4+Y-L_*.4,18*sg],7.4);G.ball([X*.6+1.6,Y-L_*.6,(25+br)*sg],9.6);G.ball([X*.8-3,-4+Y-L_,(33+br)*sg],6.4);G.ball([X*.8-1,4.6+Y-L_,(33+br)*sg],6);
   G.cord(G.way([4,-9,10*sg],[11,0,16*sg],[5,8,27*sg]),1.8,1.2);G.cord(G.way([3,9,9*sg],[12,3,20*sg],[4,-7,30*sg]),1.6,1.2);G.cord(G.way([-8,-6,12*sg],[-13,0,20*sg],[-7,5,29*sg]),1.6,1.2)});
  put(at([9,0,0])[2]+.2,()=>{G.scrap([9,-4.4+Y,13*sg],7,6,[1,-.4,.1]);G.scrap([8.4+X*.6,4.4+Y,20*sg],6,5,[1,.5,.2])});
  put(at([-9,0,0])[2]-.2,()=>{G.scrap([-9.6,2+Y,16*sg],8,7,[-1,.1,.1]);G.scrap([-8+X*.6,-4+Y,27*sg],6,5,[-1,-.4,.3])});
  put(at([0,-10,0])[2],()=>{G.scrap([0,-11+Y-L_*.5,20*sg],6,7,[0,-1,.1]);G.hose([-4,-7,28*sg],[-2,-18,20*sg],[2,-9,11*sg])});
  put(at([0,4,0])[2]+1+(K.n>0?0:3),()=>G.scrap([X*.8,4+Y-L_,(38+br)*sg],8,4,[0,.2,1]));
  // one eye, deep in a fold
  const H=[10.4+X*.8,-1+Y-L_*.6,(27+br)*sg-w*max(0,v)*2];if(K.n>-.35){put(at([10,0,0])[2]+1.4,()=>{const a=at(H);for(const[i,j,w_]of[[-3,-1,7],[-4,0,9],[-3,1,7]])for(let k=0;k<w_;k++)K.B.dot(a[0]+i+k,a[1]+j,'#160709');for(let i=0;i<4;i++)K.B.dot(a[0]-1.5+i,a[1],K.off?'#3a322a':i===1?coreOf(K.o.eye):K.o.eye);for(let i=-4;i<5;i++)K.B.dot(a[0]+i,a[1]-2+(abs(i)>2?1:0),PULP[0])})}out.H=at(H);
  // a small arm that never got the news
  {const P=[2+X*.6,-9.6+Y,26*sg],F=[6+sin(ph*PI*2)*am*2,-12.6+Y,14];put(at([4,-12,0])[2]+(K.c<0?1.6:-1),()=>{bar(P,F,2.6,2,K.J,{clean:1});bar(near3(P,F,.1),near3(P,F,.5),3.8,3.4,HUSK);bar(near3(P,F,.56),near3(P,F,.9),3.2,3.2,HUSK)});cast(P,F,3)}
  // the hand. It reaches the floor, so it walks on that as well
  const [hf,hh]=stepOfF(ph,.25,am,10),P=[2+X*.6,9.4+Y-L_*.5,27*sg],a=mix(1.9,-.62,(v+1)/2),base=[12+hf-cr*2,15.5-lk*.6,6+hh*2.4];let F=base,E=[4+hf*.4,20-lk*.8,19*sg];
  if(ex===0)F=near3(F,[P[0]+cos(a)*25,mix(10,2,(v+1)/2),max(5,P[2]+sin(a)*25)],w),E=near3(E,[P[0]+cos(a+.7)*12,17,P[2]+sin(a+.8)*12],w);
  if(ex===1){const f=mix(1.9,-1.25,(v+1)/2);F=near3(F,[P[0]*.4+cos(f)*23,sin(f)*23,13],w);E=near3(E,[P[0]+cos(f+.5)*9,8+sin(f+.5)*10,20*sg],w)}
  const dF=at([F[0],F[1],0])[2];
  put((dF+at([P[0],P[1],0])[2])/2+(K.c>0?1.6:-2.4),()=>{G.limb(P,E,F,7,6.4,{n:6,s:.6,mid:.1});G.hose([P[0]+2,P[1]+2,P[2]],[E[0]+9,E[1]+3,E[2]+2],[mix(E[0],F[0],.6),mix(E[1],F[1],.6)+2,mix(E[2],F[2],.6)]);G.scrap([mix(P[0],E[0],.6),mix(P[1],E[1],.8)+3,mix(P[2],E[2],.5)+4],7,6,[0,1,.5]);G.scrap([mix(E[0],F[0],.5),mix(E[1],F[1],.5)+4,mix(E[2],F[2],.5)],5,6,[.2,1,0])});
  put(dF+3,()=>{const flat=ex===0?w*max(0,v):0,air=min(1,max(0,F[2]-9)/10);G.ball([F[0],F[1],F[2]+1],7);for(let i=0;i<4;i++){const k=(i/3-.5)*2,T_=near3(near3([F[0]+7,F[1]+k*6,1.6],[F[0]+7,F[1]+k*5,F[2]-1],air),[F[0]+12-abs(k)*2,F[1]+k*7.4,2],flat),J_=[F[0]+4,F[1]+k*5,F[2]+2.4];bar([F[0],F[1]+k*4,F[2]+2],J_,4.4,4,PULP,{clean:1});bar(J_,T_,4,3,PULP,{clean:1});K.dotAt(T_,PULP[0],2,1)}G.cord([[F[0]+1,F[1]-6,F[2]+4],[F[0]+5,F[1],F[2]+5],[F[0]+2,F[1]+6,F[2]+3]],1.5,1.2);G.scrap([F[0]-1,F[1]+5,F[2]+4],6,5,[0,1,.4])});
  cast(P,E,11);cast(E,F,11);cast([0,0,4],[0,0,30],19);out.tip=at([F[0]+7,F[1],max(2,F[2]-4)])},

 // whatever was lying about, on one low back. mv 0 = gathers itself and jumps
 crawler(K){const{b,ph,am,cr,st,hd,ex,lk,at,put,bar,hull,face,cast,out,lost}=K,G=gore(K),m=FLESH.crawler.moves[0],t=st*2/FT,[w,v]=t?swingF(m,t):[0,0],br=sin(hd*PI)*.5,z=b.z*(1-.42*cr)+br-w*max(0,-v)*3.4+w*max(0,v)*5+am*abs(sin(ph*PI*4))*.5,X=w*v*2;
  // [where on its back, side, reach forward, how long, what it was, which part of the four]
  const Q=[[9,1,9,14,'arm','R'],[8,-1,11,15,'leg','L'],[3,1,4,14,'leg',''],[1,-1,1,15,'arm',''],[-4,1,-4,14,'arm',''],[-7,-1,-8,15,'leg','l'],[-8,1,-10,13,'meat','r']];
  Q.forEach(([x,s,f0,len,kind,nm],i)=>{const[f,h]=stepOfF(ph,i*.29,am,11),P=[X+x,s*4,z],F=[X*.3+f0+f+w*(v<0?-f0*.22:f0*.5),s*(12.4+(i%3)*1.4+cr*2.4-w*max(0,v)*3),h+w*max(0,v)*4],Kn=[mix(P[0],F[0],.46),s*(10.4+(i%2)),z+6.5-cr*4+h*.7+(i%2)*1.6],d=at([(P[0]+F[0])/2,(P[1]+F[1])/2,0])[2]+(K.c*s>0?.8:-.8);
   if(nm&&lost.includes(nm)){put(d,()=>{G.ball(P,2.6,CORD);G.cord([P,[P[0],P[1]+s*4,P[2]-3]],1.8,1)});out[nm]=at(P);return}
   put(d,()=>{if(kind==='meat'){G.limb(P,Kn,F,3.2,2.2,{n:5,s:i});G.hand([F[0],F[1],F[2]+1],[.6,s*.6,0],2.6,{n:3})}else{const R=i%3?HUSK:i===3?RAMP.olive:RAMP.slate;bar(P,Kn,2.6,2.2,K.J,{clean:1});bar(near3(P,Kn,.16),near3(P,Kn,.9),4.2,3.2,R);bar(Kn,F,2,1.6,K.J,{clean:1});bar(near3(Kn,F,.1),near3(Kn,F,.7),3.2,3.4,R);if(kind==='leg')bar([F[0]-1.4,F[1],F[2]+.6],[F[0]+2.8,F[1],F[2]+.6],2.2,2,R,{clean:1});else for(const u of[-1.4,0,1.4])bar([F[0],F[1],F[2]+1.6],[F[0]+1.6,F[1]+u+s,F[2]],1.2,1,K.J,{clean:1})}G.ball(P,2.8)});cast(P,Kn,2.6);cast(Kn,F,2.6);if(nm)out[nm]=at(P)});
  put(at([X,0,0])[2],()=>{G.ball([X-7,0,z+.6],5);hull([X-8,0,z],[X+8,0,z+.6],[3.6,4.4],[4,5],HUSK);G.ball([X-3,-2.4-lk*.7,z+4.4],4.4);G.ball([X+2.4,2-lk*.7,z+4.8],4.8);G.cord(G.way([X-8,2,z+3],[X-2,-1-lk,z+11],[X+7,-2,z+3]),1.5);G.scrap([X-3,1-lk*.7,z+8.6],6,4,[0,.1,1])});
  // a second head, that lolls
  put(at([X-6,3,0])[2]+(K.n<0?3:.6),()=>{G.cord([[X-4,2,z+4],[X-6,4,z+7.4],[X-8,6-lk,z+6]],2.4,2,PULP);face([X-9,6.6-lk,z+5.6],'slit',2.4)});
  const H=[X+13.4,sin(ph*PI*2)*am,z+1.6-cr*2-w*v*1.4];if(!lost.includes('H'))put(at([X+13,0,0])[2]+.8,()=>{bar([X+7,0,z+1],H,4,3.2,PULP,{clean:1});G.cord([[X+7,3,z+2],[X+10,2.6,z+3],H],1.2);face([H[0]+1.4,H[1],H[2]+.6],K.o.hd)});else put(at([X+9,0,0])[2]+.5,()=>G.ball([X+9,0,z],2.8,CORD));out.H=at([H[0]+1.4,H[1],H[2]]);out.tip=at([X+17,0,z-1]);cast([X-8,0,z],[X+10,0,z],9)},

 // It grew over its own chair, and the chair gets carried. Four arms to walk on, two to vote with. mv 0 = right fist, 1 = left fist, 2 = both, 3 = right arm flat round, 4 = it runs, 5 = it throws some of itself, 6 = the chest opens.
 // Without its fists: 7 = it stands up on its hind legs and falls on you, 8 and 9 = the cords in its right and left stump come out and go round like a whip. It never leaves the floor
 chair(K){K.husk=RAMP.ink;const{b,ph,am,cr,st,hd,ex,lk,at,put,bar,hull,face,cast,out,lost}=K,G=gore(K),m=FLESH.chair.moves[ex],t=st*2/FT,[w,v]=m&&t?swingF(m,t):[0,0],br=sin(hd*PI)*1.1,L_=lk*1.5,op=ex===6?w*min(1,t/m.wind):0,dash=ex===4?w:0,up_=ex===7?w*max(0,-v):0,dn=ex===7?w*max(0,v):0,sunk=lost.includes('l')&&lost.includes('r')?.42:0,
  zs=30*(1-.3*cr-sunk)+am*abs(sin(ph*PI*2))*1.6-dash*3-(ex===2?w*max(0,v)*5:0),X=ex<4?w*v*5:dash*4,tilt=(ex<3?w*v*5:ex===5?w*v*3:0)+dash*5-op*4;
  if(ex===7&&m)Object.assign(K.lean,{a:up_*.52-dn*.78,x:-9,z:zs,dx:dn*13-up_*5,dz:up_*6-dn*(zs-12)});const LN=K.lean.a||K.lean.dx,W=LN?K.unlean:q=>q;
  // what carries it
  [[1,-1,0],[1,1,.5],[-1,-1,.62],[-1,1,.12]].forEach(([e,s,o])=>{const nm=e<0?(s<0?'l':'r'):'',P=[e*9,s*11,zs+2],[f,h]=stepOfF(ph,o,max(am,dash),24+dash*22);let F=[e*(25+cr*6)+f,s*(28+cr*5),h*1.2+1.2],E=[e*(21+cr*4)+f*.4,s*(27+cr*4),zs+15-cr*9+h*.5];
   if(LN){const Q=K.leant(P),k=e>0?up_:0,j=e>0?dn:0;F=near3(near3(F,[Q[0]+15,s*17,Q[2]-19],k),[50,s*33,1.2],j);E=near3(near3(E,[Q[0]+17,s*22,Q[2]+3],k),[31,s*37,17],j);if(e<0)E=[E[0]-up_*3-dn*2,E[1],mix(E[2],13,dn)];F=W(F);E=W(E)}
   const D=at([(P[0]+F[0])/2,(P[1]+F[1])/2,0])[2];
   if(nm&&lost.includes(nm)){put(D,()=>{G.ball(P,5.4,CORD);G.cord([P,[P[0]+e*3,P[1]+s*5,P[2]-6],[P[0]+e*3,P[1]+s*6,P[2]-13]],2.4,1.2)});out[nm]=at(P);return}
   put(D,()=>{G.limb(P,near3(P,E,.7),E,5,4.2,{n:4,s:e+s});bar(E,F,4,3,K.J,{clean:1});bar(near3(E,F,.06),near3(E,F,.52),7,6,HUSK);bar(near3(E,F,.56),near3(E,F,.94),5.4,4.4,HUSK);G.ball(E,4.4);G.cord([near3(E,F,.02),near3(E,F,.4).map((q,i)=>i===1?q+s*3:q),near3(E,F,.9)],1.6,1)});
   put(D+.6,()=>{for(const u of[-.9,0,.9])bar([F[0],F[1],F[2]+2],LN?W([K.leant(F)[0]+e*4.6*cos(u),F[1]+s*3+u*4.4,max(.5,K.leant(F)[2])]):[F[0]+e*4.6*cos(u)-0,F[1]+s*3+u*4.4,max(.5,F[2])],2.6,1.8,K.J,{clean:1})});cast(P,E,8);cast(E,F,6);if(nm)out[nm]=at(P)});
  // under the seat: what hangs out of it
  put(at([-6,0,0])[2]-2,()=>{for(const k of[-1,0,1])G.cord([[-4,k*7,zs],[-8,k*8,zs*.55],[-13-k*k*3,k*9+sin(ph*PI*2+k)*2-L_,zs*.16],[-24,k*11+sin(ph*PI*2+k-1)*3-L_,.5]],3,1.2,k?CORD:PULP)});
  put(at([0,0,0])[2]-.5,()=>{hull([-13,0,zs],[13,0,zs],[3.4,15],[3.4,15],RAMP.ink);bar([13,-14,zs+1],[13,14,zs+1],2,2,RAMP.haz,{clean:1})});
  // the back of the chair: as tall as a door, a number on it, a lamp at each corner
  const zb=zs+58,bx=-15-tilt*.4;put(at([-15,0,0])[2]-(K.n>0?6:-6),()=>{for(const k of[-9,-3,3,9])hull([bx+4,k,zs+2],[bx,k,zb-abs(k)*.5],[2,3.4],[2,3.4],RAMP.ink,{clean:1});for(const z of[zs+18,zs+42]){bar([bx+1,-12,z],[bx+1,12,z],3,3,RAMP.steel,{clean:1});}for(const k of[-6,6])K.dotAt([bx+2,k,zb-16],RAMP.haz[1],3,2);bar([bx,-12,zb],[bx,12,zb],5,5,RAMP.ink);for(const s of[-1,1]){bar([bx,s*12,zb],[bx-1,s*14.6,zb+8],3,2,RAMP.steel,{clean:1});K.dotAt([bx+1,s*14.6,zb+9],K.off?'#3a322a':K.o.eye,3,3)}G.scrap([bx+3,0,zb-7],9,6,[1,0,0],RAMP.steel);G.scrap([bx-3,0,zb-10],13,9,[-1,0,0],RAMP.steel);
   for(const s of[-1,1])G.cord([[bx,s*9,zb-6],[bx-3,s*4,zb-20],[bx-1,s*10,zb-34]],2,1.4)});
  // the rests, still where its hands should be
  for(const s of[-1,1])put(at([4,s*17,0])[2]+.2,()=>{bar([-10,s*16,zs+14],[12,s*16,zs+14],3.4,3.4,RAMP.ink);bar([11,s*16,zs+14],[11,s*16,zs+1],2.4,2.4,RAMP.steel,{clean:1})});
  // the rest of it
  const z1=zs+15,B1=[X-1,0,z1],B2=[X+tilt,-L_*.4,zs+33+br],B3=[X-2+tilt*1.4,-L_,zs+46+br];
  put(at([0,0,0])[2],()=>{G.ball([B1[0]-5,-9,z1-2],9.4);G.ball([B1[0]-5,9.4,z1-1],10);G.ball(B1,15.4);G.ball([B1[0]+5,-9.4-L_*.3,z1-3],8);G.ball([B1[0]+4,10-L_*.3,z1-4],8.6);G.ball([B2[0]-3,-10.4-L_*.5,B2[2]-1],9.6);G.ball([B2[0]-2,11-L_*.5,B2[2]],10.4);G.ball(B2,13);G.ball([B3[0],B3[1]-6,B3[2]],8);G.ball([B3[0]-1,B3[1]+6.4,B3[2]+1],8.6);
   G.cord(G.way([X+10,-15,zs+6],[X+20,0,zs+15],[X+8,14,zs+27]),2.2,1.5);G.cord(G.way([X+11,14,zs+5],[X+20,4,zs+18],[X+8,-13,zs+31]),2,1.4)});
  put(at([14,0,0])[2]+.4,()=>{G.scrap([X+14,-7,zs+11],10,9,[1,-.4,.1]);G.scrap([X+13,8,zs+22],8,7,[1,.5,.2]);G.scrap([X+11+tilt,-6,zs+37],7,6,[1,-.4,.4])});
  put(at([X+2,-16,0])[2]+(K.c<0?3:-3),()=>{G.scrap([X,-18-L_*.4,zs+22],8,9,[0,-1,.1]);G.hose([X-6,-14,zs+36],[X-3,-31,zs+25],[X+4,-15,zs+10])});
  put(at([X+2,16,0])[2]+(K.c>0?3:-3),()=>{G.scrap([X-1,19-L_*.4,zs+16],9,8,[0,1,.1]);G.hose([X-5,14,zs+35],[X-1,30,zs+27],[X+5,16,zs+12])});
  // opened: ribs with plates on, and what they were keeping in
  if(op>.02){put(at([18,0,0])[2]+3,()=>{const C=[X+11,0,zs+24];G.ball([C[0],0,C[2]],9*op,CORD,1);K.dotAt([C[0]+7,0,C[2]],K.o.eye,round(7*op),round(7*op));K.dotAt([C[0]+8,0,C[2]],coreOf(K.o.eye),max(1,round(3*op)),max(1,round(3*op)))});
   for(let i=0;i<8;i++){const a=(i+.5)/8*PI*2,r=(8+20*op),T_=[X+15+op*7,cos(a)*r,zs+24+sin(a)*r*.9],M_=[X+17,cos(a)*r*.55,zs+24+sin(a)*r*.5];put(at([16,T_[1],0])[2]+(K.n<0?-2:2.4),()=>{G.cord([[X+11,cos(a)*6,zs+24+sin(a)*6],M_,T_],3,2,PULP);G.scrap(T_,7,7,[.7,cos(a)*.6,sin(a)*.5])})}}
  // a head. The only thing on it that never grew
  const H=[X+11+tilt*1.7+(ex<3?w*v*2:0),-L_*.6,zs+53+br*.6-cr*6-(ex<4?w*max(0,v)*4:0)+op*3];
  put(at([H[0]-3,0,0])[2]+1.4,()=>{G.limb([B3[0]+3,B3[1],B3[2]+3],[H[0]-4,0,H[2]+1],H,4.4,2.6,{n:4,s:2});G.cord([[B3[0]+4,-5,B3[2]+3],[H[0]-2,-4,H[2]-1],[H[0]+1,-1,H[2]-2]],1.6,1)});if(!lost.includes('H'))put(at([H[0]+2,0,0])[2]+2,()=>face([H[0]+4,H[1],H[2]+1],K.o.hd));out.H=at([H[0]+3,H[1],H[2]+1]);
  // the two that do the voting
  for(const s of[-1,1]){const nm=s<0?'L':'R',big=s>0?1:.92,P=[X-1+tilt,s*17,zs+42+br],on=ex===2||ex===5||ex===6?1:ex===0||ex===3?s>0:ex===1?s<0:0,wo=on?w:0,[f,h]=stepOfF(ph,s>0?.25:.75,am,14);let F=[24+f-cr*4,s*(25-lk*s*.6),5+h*1.6],E=[9+f*.4,s*37,zs+19-cr*6];
   if(on&&(ex<3||ex===5)){const u=(v+1)/2,a=mix(2.1,ex===5?.1:-.96,u),R=mix(46,ex===5?50:80,max(0,u)**1.4);F=near3(F,[P[0]+cos(a)*R,s*mix(19,ex===2?8:11,u),max(5,P[2]+sin(a)*R)],wo);E=near3(E,[P[0]+cos(a+.5)*R*.52,s*mix(34,29,u),P[2]+sin(a+.5)*R*.52],wo)}
   if(on&&ex===3){const g_=mix(1.95,-1.3,(v+1)/2);F=near3(F,[P[0]*.3+cos(g_)*51,sin(g_)*51,12],wo);E=near3(E,[P[0]*.5+cos(g_+.5)*27,sin(g_+.5)*31+5,zs+16],wo)}
   if(ex===6){F=near3(F,[6,s*46,4],w);E=near3(E,[0,s*43,zs+22],w)}
   if(ex===4){F=near3(F,[26+sin(ph*PI*2)*3,s*20,zs+8],w);E=near3(E,[14,s*34,zs+22],w)}
   const D=at([(P[0]+F[0])/2,(P[1]+F[1])/2,0])[2]+(K.c*s>0?3:-1.5);
   // torn off: what is left in there can still hit you
   if(lost.includes(nm)&&ex===(s>0?8:9)){const u_=min(1.1,(v+1)/2),g_=mix(2.35,-1.5,u_),late=sin(clamp(u_,0,1)*PI),C=k=>Array.from({length:10},(_,i)=>{const u=i/9,a=g_+u*(1.25*late+k*.16)+(1-w)*u*.8,R=u*(64+k*3)*w;return[P[0]*(1-u*.7)+cos(a)*R,s*(17*(1-u*.8)+sin(a)*R)+(1-w)*u*s*6,mix(P[2],9+k*2-u*3,1-(1-u)**1.7)-(1-w)*u*8]}),A1=C(0),A2=C(1);
    put(at([P[0]+cos(g_)*26,s*(8+sin(g_)*26),0])[2]+2,()=>{G.ball(P,8.4);G.cord(A2,4,1.6,PULP);G.cord(A1,5.2,2.4);G.ball(A1[9],4.6*w+1);G.ball(A2[9],3.4*w+.6,CORD);for(const i of[3,5,7])G.ball(A1[i],3.4-i*.2,PULP,1)});cast(A1[1],A1[5],4);cast(A1[5],A1[9],4);out[nm]=at(P);if(!out.tip)out.tip=at(A1[9]);continue}
   if(lost.includes(nm)){put(at([P[0],P[1],0])[2],()=>{G.ball(P,8);G.ball([P[0]+2,P[1]+s*5,P[2]-3],4.6,CORD);G.cord([[P[0]+2,P[1]+s*6,P[2]-4],[P[0]+3,P[1]+s*9,P[2]-12],[P[0]+3,P[1]+s*8,P[2]-19]],2.6,1.2)});out[nm]=at(P);continue}
   put(D,()=>{G.limb(P,E,F,9.4*big,7.4*big,{n:7,s:s*3,mid:.1});G.scrap([mix(P[0],E[0],.4),mix(P[1],E[1],.6)+s*2,mix(P[2],E[2],.4)+8],19,16,[0,s*.7,.7]);G.scrap([mix(P[0],E[0],.4)+1,mix(P[1],E[1],.6)+s*2,mix(P[2],E[2],.4)+8],9,8,[0,s*.7,.7],RAMP.iron);G.scrap([mix(E[0],F[0],.35),mix(E[1],F[1],.4)+s*4,mix(E[2],F[2],.35)+3],8,8,[.2,s,.2]);if(s>0)G.hose([P[0]+1,P[1]+6,P[2]+3],[E[0]+9,E[1]+8,E[2]+8],near3(E,F,.6))});
   put(D+1.4,()=>F[2]>12?G.fist(F,8.6*big):G.hand([F[0],F[1],F[2]+1],[1,-s*.1,-.1],7.6*big,{n:4,w:.95}));put(D+1.2,()=>G.cord([[F[0]-3,F[1]-s*6,F[2]+6],[F[0],F[1]+s*3,F[2]+7],[F[0]-1,F[1]+s*7,F[2]+2]],2,1.4));cast(P,E,13);cast(E,F,12);out[nm]=at(P);if(s>0||!out.tip)out.tip=at([F[0]+5,F[1],F[2]+2])}
  cast([-12,0,zs],[12,0,zs],24);cast([X-2,0,zs+8],[X,0,zs+42],22);cast([bx,-8,zs+20],[bx,-8,zb],5);cast([bx,8,zs+20],[bx,8,zb],5)},

 // it hangs from the wires over the street and lets go. ex: 0 = in the air, 1 = on the floor. st = how far it has gathered itself, 0 to 1
 sac(K){const{b,ph,cr,st,hd,ex,lk,at,put,bar,face,cast,out,lost}=K,G=gore(K),a=ex?0:sin(ph*PI*2)*1.6,br=sin(hd*PI)*.9,fl=ex?.62:1+st*.12,z=ex?9:15,x=a*.8,y=a*1.4-lk;
  for(const[i,[X,Y,l]]of[[-12,-9,0],[13,-7,1],[-9,11,2],[11,10,3]].entries()){const T_=ex?[x+X*1.3,y+Y*1.3,.6]:[x+X*.95,y+Y*.8,b.room[1]-24],P=[x+X*.3,y+Y*.3,z+6*fl];put(ex?at([X,Y,0])[2]-(Y<0?3:-3):-60+i,()=>G.cord(ex?[P,[x+X,y+Y,z],T_]:G.way(P,[x+X*.45,y+Y*.4,z+26],T_,7),2.2,1.2,i&1?CORD:PULP));if(ex)cast(P,T_,1.4)}
  put(at([x-2,y-2,0])[2]-2,()=>{G.ball([x-5,y-5,z-1],6.6*(ex?1.1:1));G.ball([x-5,y+5,z-2],6)});
  put(at([x,y,0])[2],()=>{G.ball([x,y,z+3*fl],10+br);G.ball([x+4,y-4,z-3*fl],6.6);G.ball([x+3,y+5,z-4*fl],6);if(!ex)G.ball([x,y,z-9-st*2],5.4-st)});
  put(at([x+7,y,0])[2]+.4,()=>{G.cord(G.way([x+7,y-6,z+6],[x+13,y,z],[x+6,y+6,z-6]),1.7,1.2);G.cord(G.way([x+2,y+9,z+7],[x+10,y+6,z+2],[x+8,y-3,z-7]),1.5,1.1);G.scrap([x+8,y+3,z+6],7,5,[1,.4,.3]);G.scrap([x+4,y-9,z+2],5,6,[.2,-1,.1])});
  put(at([x-8,y,0])[2]-.4,()=>{G.scrap([x-9,y+1,z+5],7,6,[-1,.1,.2]);G.hose([x-6,y-5,z+8],[x-14,y,z],[x-7,y+5,z-4])});
  put(at([x+1,y+2,0])[2]+(K.n<0?4:1),()=>G.scrap([x-1,y+1,z+12*fl],8,4,[0,0,1]));
  // what is left of who it was: a face low on the front, an arm, a leg
  const H=[x+9.4,y+.6,z-5*fl-(ex?-3:0)];if(!lost.includes('H'))put(at([H[0],0,0])[2]+1.4,()=>face(H,K.o.hd));out.H=at(H);
  put(at([x+3,y+9,0])[2]+(K.c>0?1.6:-1.6),()=>{const P=[x+2,y+8,z-1],F=[x+4+lk,y+12,ex?1:z-13+a*.5];bar(P,F,2.6,2,K.J,{clean:1});bar(near3(P,F,.12),near3(P,F,.5),3.8,3.2,HUSK);bar(near3(P,F,.56),near3(P,F,.9),3.2,3,HUSK)});
  put(at([x-3,y-9,0])[2]+(K.c<0?1.6:-1.6),()=>{const P=[x-3,y-7,z-4],F=[x-5+lk,y-10,ex?1:z-17-a*.5];bar(P,F,3.2,2.4,K.J,{clean:1});bar(near3(P,F,.1),near3(P,F,.46),4.6,3.8,HUSK);bar(near3(P,F,.52),near3(P,F,.92),3.8,4.2,HUSK)});
  cast([x-6,y,z],[x+6,y,z],18);out.tip=at([x,y,0]);if(!ex)out.ends=[[-12,-9],[13,-7],[-9,11],[11,10]].map(([X,Y])=>at([x+X*.95,y+Y*.8,b.room[1]-24]))}});

// ===== what they are made of, what they do, and when it hurts =====
// moves: wind = seconds it draws back, hit = the moment it lands, end = when it is itself again. r = how far, a = half the slice of floor in front, o = turned by this much, k = times its damage
// run = [from, to, speed] it throws itself forward, slam = the floor breaks this far ahead, near and far = when it picks this one
const FLESH={
 chair:{turn:2.2,moves:[{wind:.78,hit:.94,end:1.55,near:0,far:62,hits:[{r:62,a:.46,k:1.15,by:'R'}],slam:46},{wind:.62,hit:.78,end:1.4,near:0,far:62,hits:[{r:62,a:.46,k:1.05,by:'L'}],slam:46},{wind:1.05,hit:1.22,end:2.3,near:0,far:60,hits:[{r:58,a:.95,k:1.4}],slam:44,wave:[125,120]},{wind:.78,hit:.94,end:1.6,near:0,far:58,hits:[{r:58,a:1.45,k:1,by:'R'}]},{wind:.85,hit:1,end:2.3,near:60,far:400,hits:[{r:30,a:PI,k:1.2,live:.95}],run:[.92,1.95,205],wall:1},{wind:.8,hit:.96,end:1.5,near:40,far:400,hits:[],throws:3},{wind:1.35,hit:1.45,end:3.1,near:0,far:400,hits:[{r:46,a:PI,k:1.5}],bare:1,red:1},
  {wind:1.08,hit:1.24,end:2.9,near:0,far:66,hits:[{r:62,a:.8,k:1.5}],slam:46,wave:[125,120]},{wind:.8,hit:.98,end:1.75,near:0,far:70,hits:[{r:70,a:1.5,k:1.05}],stump:'R'},{wind:.8,hit:.98,end:1.75,near:0,far:70,hits:[{r:70,a:1.5,k:1.05}],stump:'L'}]},
 drag:{turn:2.6,moves:[{wind:.78,hit:.94,end:1.85,near:0,far:34,hits:[{r:33,a:.62,k:1.25,by:'R'}],slam:21},{wind:.7,hit:.84,end:1.9,near:40,far:92,hits:[{r:19,a:PI,k:1,live:.34}],run:[.74,1.12,205]}]},
 bloom:{turn:3,moves:[{wind:1.05,hit:1.1,end:1.1,near:0,far:26,hits:[{r:40,a:PI,k:1.7}],burst:1}]},
 twoup:{turn:2,moves:[{wind:.66,hit:.8,end:1.55,near:0,far:31,hits:[{r:33,a:.6,k:1.1,by:'R'},{r:33,a:.6,o:PI,k:1.1,by:'L'}],slam:20},{wind:.8,hit:.92,end:2.1,near:0,far:40,hits:[{r:30,a:PI,k:.8},{t:1.2,r:30,a:PI,k:.8}],spin:[.86,1.44,2]}]},
 neck:{turn:2.4,moves:[{wind:.82,hit:.98,end:1.8,near:0,far:48,hits:[{r:49,a:1.15,k:1.05}]},{wind:.72,hit:.84,end:1.7,near:34,far:62,hits:[{r:60,a:.17,k:1.3}]}]},
 pillar:{turn:1.5,moves:[{wind:1,hit:1.16,end:2.5,near:0,far:36,hits:[{r:38,a:.6,k:1.6}],slam:26},{wind:.72,hit:.86,end:1.8,near:0,far:32,hits:[{r:34,a:1.5,k:1}]}]},
 crawler:{turn:6,moves:[{wind:.52,hit:.6,end:1.35,near:24,far:86,hits:[{r:18,a:PI,k:1,live:.4}],run:[.54,.94,235,9]}]},
 sac:{turn:0,moves:[{wind:.8,hit:.97,end:3,near:0,far:13,hits:[{r:23,a:PI,k:1.35}],drop:1}]}};
// the bodies, for everything that asks how big, how tall and in what colors. Their limbs fit you like anybody else's
{const g_=o=>({sz:1,tw:11,th:8,ll:16,lw:3,W:7,sw:6,sh:4,al:15,aw:3,fw:5,main:'pearl',jt:'red',bl:'bRed',arm:'claw',ch:'cage',wst:'cord',hp:'bow',pd:'cap',fa:'bell',lg:'plain',pack:'plug',flesh:1,...o});
 Object.assign(MECH,{
  drag:g_({eye:'#e04a2c',hd:'split',b:{kind:'drag',z:11,L:18,w:6,lie:6,room:[118,96,34],long:18,top:20}}),
  bloom:g_({sz:0,eye:'#f0a24a',hd:'petal',b:{kind:'bloom',z:22,L:10,w:5,lie:6,room:[92,92,28],long:12,top:22}}),
  twoup:g_({eye:'#5f8fe0',hd:'twins',b:{kind:'twoup',z:30,L:16,w:6,lie:7,room:[116,112,34],long:15,top:20}}),
  neck:g_({eye:'#4a78e0',hd:'skull',b:{kind:'neck',z:30,L:10,w:5,lie:6,room:[148,124,42],long:13,top:26}}),
  pillar:g_({sz:2,eye:'#e8452e',hd:'door',b:{kind:'pillar',z:26,L:18,w:10,lie:12,room:[116,112,36],long:17,top:22}}),
  crawler:g_({sz:0,eye:'#e8452e',hd:'grin',b:{kind:'crawler',z:8,L:20,w:5,lie:5,room:[92,72,28],long:19,top:12}}),
  chair:g_({sz:2,eye:'#ff4d3a',hd:'seat',lw:4,W:9,tw:14,th:10,ll:18,b:{kind:'chair',z:46,L:40,w:20,lie:20,room:[196,186,58],long:32,top:50}}),
  sac:g_({sz:1,eye:'#cfe05a',hd:'sconce',b:{kind:'sac',z:14,L:18,w:9,lie:12,room:[84,140,28],long:13,top:16}})});
 for(const k in FLESH){roomFor(MECH[k]);threeBuilds(k);for(const v of[k,k+'~s',k+'~b',k+'~g'])markedOnes(v);MOOD[k]={idle:[1,0,1],stun:[.8,0,1],near:[0,0,0],far:[0,0,0],dead:[.6,0,1]}}}
Object.assign(FOES,{
 drag:{name:'Dockhand',hp:62,dmg:16,spd:40,r:7,mass:3,xp:26,sight:150},
 bloom:{name:'Florist',hp:26,dmg:20,spd:58,r:5,mass:.9,xp:16,sight:150},
 twoup:{name:'Tenants',hp:66,dmg:14,spd:42,r:7,mass:2.4,xp:28,sight:150},
 neck:{name:'Onlooker',hp:44,dmg:16,spd:44,r:5,mass:1.3,xp:22,sight:180},
 pillar:{name:'Landlord',hp:112,dmg:20,spd:24,r:8,mass:5,xp:36,sight:140},
 crawler:{name:'Lost Property',hp:32,dmg:13,spd:72,r:6,mass:1,xp:18,sight:170},
 sac:{name:'Chandelier',hp:42,dmg:18,spd:46,r:7,mass:2.6,xp:22,sight:120}});
Object.assign(ARMS,{drag:{name:'Dockhand Arm',str:1.3,rt:.84,aff:['tear',20]},twoup:{name:"Tenants' Arm",str:1.12,rt:1.1,aff:['rate',8]},neck:{name:'Onlooker Arm',str:.94,rt:1.2,aff:['crit',7]},crawler:{name:'Borrowed Arm',str:1.04,rt:1.12,aff:['regen',18]},pillar:{name:"Landlord's Arm",str:1.36,rt:.8,aff:['hp',9]}});
Object.assign(HEADS,{drag:{name:'Dockhand Split',aff:['tear',17]},twoup:{name:"Tenants' Faces",aff:['crit',8]},neck:{name:"Onlooker's Jaw",aff:['crit',9]},crawler:{name:'Lost Grin',aff:['spd',9]},bloom:{name:"Florist's Petals",aff:['skill',16]},sac:{name:'Chandelier Sconce',aff:['skill',17]}});
Object.assign(LEGS,{twoup:{name:"Tenants' Legs",aff:['hp',9]},neck:{name:'Onlooker Stilts',aff:['spd',11]},crawler:{name:'Borrowed Legs',aff:['spd',13]}});
Object.assign(BODIES,{drag:{name:'Dockhand Hull',aff:['tear',18]},bloom:{name:"Florist's Ribs",aff:['skill',17]},twoup:{name:"Tenants' Keel",aff:['rate',8]},neck:{name:'Onlooker Keel',aff:['crit',8]},pillar:{name:"Landlord's Hull",aff:['hp',15]},crawler:{name:'Borrowed Ribs',aff:['regen',26]},sac:{name:'Chandelier Shell',aff:['guard',8]}});
FOES.chair={name:'The Second Chair',hp:1350,dmg:12,spd:33,r:15,mass:60,xp:430,boss:1,line:'It kept its seat.'};
ARMS.chair={name:"Second's Arm",str:1.5,rt:.84,aff:['tear',28]};HEADS.chair={name:"Second's Eye",aff:['crit',13]};BODIES.chair={name:"Second's Hull",aff:['hp',20]};LEGS.chair={name:"Second's Legs",aff:['guard',10]};
UNIQ.chair={slot:'module',name:'Quorum',uniq:'quorum',text:'You do 6 percent more damage for every machine standing near you, up to 48.'};
