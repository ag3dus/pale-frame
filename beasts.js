// ===== BEASTS: everything that has no body like yours. Hounds, mules, ticks and linemen, made of the same plates, muscle and bone as the rest =====
// Each one is worked out in space (x = forward, y = to its right, z = up) and then seen from wherever it is facing, in sixteen directions, so it turns without jumping.
// How four legs work: walking, the feet land hind, fore, hind, fore, a quarter of a stride apart, and each is down for 58% of it. Trotting, opposite corners move together.
// Galloping, the hind pair lands a fifth of a stride apart, the fore pair too, and there is a moment with nothing on the floor. Source: https://pmc.ncbi.nlm.nih.gov/articles/PMC4517757
const GAITS={off:[[0,0,0],[.5,.5,.2],[.25,.5,.55],[.75,1,.73]],duty:[.58,.45,.3],reach:[.62,.9,1.35],lift:[.2,.27,.34]};
const YAWS=16,PHASES=24,FLOOR=.42; // FLOOR = how much of the floor's depth you see from up here
const lerp3=(L,g_)=>g_<=1?mix(L[0],L[1],g_):mix(L[1],L[2],g_-1);
// where the joint goes when two bones of length a and b reach from P to Q. way = 1 bends it forward, -1 back
const joint2=(P,Q,a,b,way)=>{const dx=Q[0]-P[0],dz=Q[2]-P[2],d=clamp(hypot(dx,dz),.01,a+b-.01),u=(a*a-b*b+d*d)/(2*d),h=sqrt(max(0,a*a-u*u)),ux=dx/d,uz=dz/d;return[P[0]+ux*u-uz*h*way,(P[1]+Q[1])/2,P[2]+uz*u+ux*h*way]};
// one picture of one beast. code = yaw, phase of the stride, gait (0-4 in halves), how much it is moving (0-3), crouch (0-4), stretch (-2 to 2), head (0 up - 3 down), one more number each kind uses its own way
function beastArt(k,code,white,off,lost=''){
 const o=MECH[k],b=o.b,q=b.k||1,[yw,ph_,g2,am_,cr_,st_,hd_,ex,lk,rl]=code.split('.').map(Number),A_=yw/YAWS*PI*2,c=cos(A_),n=sin(A_),ph=ph_/PHASES,ga=g2/2,am=am_/3,cr=cr_/4,st=st_/2,hd=hd_/3;
 const W_=ceil(b.room[0]*q/2)*2,H_=ceil(b.room[1]*q),ox=W_/2,oy=H_-ceil(b.room[2]*q),rc=cos(rl*PI/8),rs=sin(rl*PI/8),zc=b.z*.9,zl=mix(zc,b.lie||3,min(1,abs(rl)/4)),B=shaper(painter(W_,H_)),{dot,R,S,over,done}=B,A=RAMP[o.main],J=RAMP[o.jt],M=RAMP.flesh,BN=RAMP.bone,far=v=>v<-1?deep:v=>v;
 // the whole body can lean from a point of its own: a = how far its front is up, x and z = the point, dx and dz = how far that point has moved. unlean = where a spot in the world is for something that leans
 const lean={a:0,x:0,z:0,dx:0,dz:0},leant=v=>{const C=cos(lean.a),N=sin(lean.a),X=v[0]-lean.x,Z=v[2]-lean.z;return[lean.x+lean.dx+X*C-Z*N,v[1],max(0,lean.z+lean.dz+X*N+Z*C)]},unlean=v=>{const C=cos(lean.a),N=sin(lean.a),X=v[0]-lean.x-lean.dx,Z=v[2]-lean.z-lean.dz;return[lean.x+X*C+Z*N,v[1],lean.z-X*N+Z*C]};
 const parts=[],seg=[],roll=v=>lean.a||lean.dx||lean.dz?leant(v):rl?[v[0],v[1]*rc-(v[2]-zc)*rs,max(0,zl+v[1]*rs+(v[2]-zc)*rc)]:v, // rl = how far it has fallen over, in eighths of a half turn
  at=v_=>{const v=roll(v_);return[ox+(v[0]*c-v[1]*n)*q,oy+(v[0]*n+v[1]*c)*FLOOR*q-v[2]*q,v[0]*n+v[1]*c]},put=(d,f)=>parts.push([d,f]),
  // a bone with armour on it, between two joints
  bar=(P,Q,w0,w1,r,o_)=>{const a=at(P),b=at(Q);S(a[0],a[1],b[0],b[1],max(1,w0*q),max(1,w1*q),r,o_)},cast=(P,Q,w)=>seg.push([P,Q,w*q]),
  // a barrel of armour from P to Q. [half the height, half the width] at each end
  hull=(P,Q,p,q_,r,o_)=>{const a=at(P),b=at(Q),N=max(1,ceil(hypot(a[0]-b[0],a[1]-b[1]))),L=[],Q_=[],T=[];for(let i=0;i<=N;i++){const u=i/N,h=mix(p[0],q_[0],u)*q,w=mix(p[1],q_[1],u)*q;T.push([mix(a[0],b[0],u),mix(a[1],b[1],u),abs(n)*mix(w,h,abs(rs))+abs(c)*w*.35,mix(h,w,abs(rs))*(1-.12*abs(n))])}
   const y0=round(min(...T.map(t=>t[1]-t[3]))),y1=max(y0,round(max(...T.map(t=>t[1]+t[3])))-1);for(let y=y0;y<=y1;y++){let l=1e9,e=-1e9;for(const t of T){const v=abs(y+.5-t[1])/t[3];if(v>1.05)continue;const w=t[2]*(v<.45?1:1-(v-.45)*.75);l=min(l,t[0]-w);e=max(e,t[0]+w)}if(l>e){l=L.length?L[L.length-1]:a[0];e=Q_.length?Q_[Q_.length-1]+1:a[0]+1}L.push(round(l));Q_.push(max(round(l),round(e)-1))}
   B.fill(y0,L,Q_,r,o_||{})},
  dotAt=(v,col,w=1,h=1)=>{const a=at(v);for(let j=0;j<h;j++)for(let i=0;i<w;i++)dot(a[0]-w/2+.5+i,a[1]-h/2+.5+j,col)};
 const out={H:null,L:null,R:null,l:null,r:null,tip:null},
  face=(v,name,turn=0,over_=0)=>{const n=sin(A_+turn),c=cos(A_+turn),view=n>.8?0:n<-.8?1:2,a=faceOf(name),p=at([v[0],v[1],v[2]+max(0,n)*2.4]), // coming at you, its head stands clear of its shoulders
   C={1:A[0],2:A[1],3:A[2],4:A[3],e:off?'#3a322a':o.eye,E:off?'#2c2620':coreOf(o.eye),k:RAMP.joint[3],t:A[0],j:J[1],o:LINE,b:BN[0],m:M[1],w:RAMP.ash[0],x:RAMP.ash[1],y:RAMP.ash[2],z:RAMP.ash[3]},x=round(p[0]-a.w/2),y=round(p[1]-a.h/2),fl=view===2&&c<0;a.v[view].forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.')dot(fl?x+a.w-1-i:x+i,y+(over_?a.h-1-j:j),C[r[i]])});out.H=p};
 // where foot i is: 0 left hind, 1 right hind, 2 left fore, 3 right fore. Forward of its hip, and up
 const step_=(i,z)=>{const u=(ph+lerp3(GAITS.off[i],ga))%1,d=lerp3(GAITS.duty,ga),s=u<d?.5-u/d:-.5+ease((u-d)/(1-d),0,1),h=u<d?0:sin((u-d)/(1-d)*PI);return[am*lerp3(GAITS.reach,ga)*z*s,am*lerp3(GAITS.lift,ga)*z*h]};
 const gone=i=>lost.includes('lrLR'[i]),NAME='lrLR';
 KINDS[b.kind]({o,b,ph,ga,am,cr,st,hd,ex,lk,c,n,A,J,M,BN,at,put,bar,hull,dotAt,face,cast,step:step_,gone,out,NAME,far,B,q,off,lost,lean,leant,unlean});
 parts.sort((a,b)=>a[0]-b[0]).forEach(p=>over(p[1]));
 const im=done(white);im.ox=ox;im.oy=oy;im.out=out;im.seg=seg.map(([P_,Q_,w])=>{const P=roll(P_),Q=roll(Q_),a=[(P[0]*c-P[1]*n)*q,(P[0]*n+P[1]*c)*FLOOR*q],b=[(Q[0]*c-Q[1]*n)*q,(Q[0]*n+Q[1]*c)*FLOOR*q];return[a[0],a[1],P[2]*q,b[0],b[1],Q[2]*q,w]});return im}

const KINDS={
 // lean, long legs, a spine you can count. It hunts in packs. lk = how far its head has turned to watch you
 hound({o,b,ph,ga,am,cr,st,hd,ex,lk,c,n,A,J,M,BN,at,put,bar,hull,dotAt,face,cast,step,gone,out,NAME,far,lost}){
  const Z=b.z,L=b.L*(1+.09*st),gal=max(0,ga-1),bob=am*(gal*sin(ph*PI*2+.6)*1.6+(1-gal)*abs(sin(ph*PI*2))*.7),pit=am*gal*sin(ph*PI*2-.5)*1.6,dropped=(i,j)=>gone(i)&&gone(j)?.62:gone(i)||gone(j)?.14:0,
   zs=(Z*(1-.4*cr)+bob-pit+(st>0?st*1.2:0))*(1-dropped(2,3)),zh=(Z*(1-.36*cr)+bob+pit)*(1-dropped(0,1)),sx=L/2,w=b.w;
  for(let i=0;i<4;i++){const fr=i>1,sd=i&1?1:-1,hx=fr?sx:-sx,z0=fr?zs-1:zh-.5,[f,h]=step(i,Z),P=[hx,sd*w,z0],air=max(0,st),F=[hx+f+(fr?1:-1)*st*Z*.62*(st>0?1:.35)+(fr?1.2:-1)*cr*1.6,sd*(w+.4+cr*1.6),h+air*Z*(fr?.62:.36)],D=at(P)[2]+(fr?.2:-.2),A_=far(D)(A),J_=far(D)(J);
   if(gone(i)){put(D,()=>{bar(P,[hx,sd*w,max(.5,z0-3.4)],3,2.6,M,{clean:1});dotAt([hx,sd*w,max(.4,z0-3.8)],BN[0],2,1);dotAt([hx,sd*w,max(0,z0-4.6)],BLOOD[2])});out[NAME[i]]=at(P);continue}
   let K,H=F;if(fr)K=joint2(P,F,Z*.54,Z*.54,-1);else{const m=Z*.38,t=.36+(F[0]-hx)/Z*-.5;H=[F[0]-sin(t)*m,F[1],F[2]+cos(t)*m];K=joint2(P,H,Z*.5,Z*.48,1)}
   put(D,()=>{bar(P,K,fr?3.4:4.4,2.4,M,{clean:1});bar([mix(P[0],K[0],.1),P[1],mix(P[2],K[2],.1)],[mix(P[0],K[0],.86),K[1],mix(P[2],K[2],.86)],fr?3.6:4.6,2.4,A_);
    if(fr){bar(K,F,2,1.6,J_);bar([mix(K[0],F[0],.12),K[1],mix(K[2],F[2],.12)],[mix(K[0],F[0],.62),F[1],mix(K[2],F[2],.62)],2.6,2,A_)}else{bar(K,H,2.4,1.8,A_);bar(H,F,1.8,1.6,J_)}
    dotAt(K,J_[0]);bar([F[0]-.8,F[1],F[2]+.6],[F[0]+2,F[1],F[2]+.4],1.8,1.6,A_,{clean:1});dotAt([F[0]+2.6,F[1],F[2]],BN[0])});
   cast(P,K,3);cast(K,H,2);if(!fr)cast(H,F,2);out[NAME[i]]=at(P)}
  put(at([0,0,0])[2],()=>{hull([-sx+2,0,zh-.4],[sx-5,0,zs-1],[2.3,2],[2.7,2.3],M,{clean:1});for(let i=0;i<5;i++){const u=i/4;dotAt([mix(-sx+3,sx-6,u),0,mix(zh,zs,u)+2],BN[i&1])}for(const u of[.3,.6])dotAt([mix(-sx+3,sx-6,u),0,mix(zh,zs,u)-1.6],M[2],1,2)});
  put(at([-sx,0,0])[2]+.1,()=>{hull([-sx-2.4,0,zh-1],[-sx+3,0,zh+.4],[2.4,2.3],[3.4,3],A);dotAt([-sx+.4,0,zh+1],A[3])});
  put(at([sx-2,0,0])[2]+.1,()=>{hull([sx-6,0,zs-1.2],[sx+1.6,0,zs+.2],[3.4,2.8],[4.2,3.4],A);for(let i=0;i<3;i++)bar([sx-5+i*2.6,0,zs+2.4],[sx-6.4+i*2.6,0,zs+5-i*.5],1.4,1,A)});
  const tn=lk*.36,ct=cos(tn),sn=sin(tn),nr=3.4-cr*.6,nz=zs+3.6-hd*4.4-cr*1.4,hr=nr+3.6,hz=max(3,nz+1.7-hd*1.4),N_=r=>[sx+r*ct,r*sn];
  put(at([...N_(nr),0])[2]+.2,()=>{bar([sx,0,zs+.6],[...N_(nr+.6),nz],4.6,3.4,M,{clean:1});bar([...N_(nr*.35),mix(zs+.6,nz,.35)],[...N_(nr*.7),mix(zs+.6,nz,.7)],4.8,4.2,J,{clean:1})});
  if(!lost.includes('H'))put(at([...N_(hr+3),0])[2]+.6,()=>face([...N_(hr),hz],o.hd,tn));else put(at([...N_(nr),0])[2]+.6,()=>{dotAt([...N_(nr+1),nz],BN[0],2,2);dotAt([...N_(nr+1.6),nz-1.4],BLOOD[2],1,2)});out.H=at([...N_(hr),hz]);out.tip=at([...N_(hr+5),hz-1.5]);
  const T=[[-sx-2,0,zh+1]];for(let i=1;i<6;i++){const s=sin((am?ph:ex/6)*PI*2-i*.7)*(.5+i*.42);T.push([-sx-2-i*2.4*(1-.12*cr),s,max(.5,zh+1+i*(.5+.7*max(0,cr-.3))+sin(i*.8)*1.2-(st>0?i*.4*st:0))])}
  put(at([-sx-5,0,0])[2]-.1,()=>{for(let i=0;i<5;i++)bar(T[i],T[i+1],i>3?2.4:1.6,i>3?1:1.4,i&1?BN:J,{clean:1})});
  cast([-sx-2,0,zh],[sx+2,0,zs],6);cast([sx,0,zs],[...N_(hr+2),hz],4);cast(T[0],T[5],1)},
 // a mortar that walks. ex = how far the tube has come up (0-6). st = it rears to stamp on you
 mule({o,b,ph,ga,am,cr,st,hd,ex,c,n,A,J,M,BN,at,put,bar,hull,dotAt,face,cast,step,gone,out,NAME,far,lost}){
  const bob=am*abs(sin(ph*PI*2))*.7,z=(b.z*(1-.24*cr)+bob)*(NAME.split('').every((_,i)=>gone(i))?.4:1),sx=b.L/2,w=b.w,up=max(0,st)*.42,z_=x=>z+up*(x+sx),V=(x,y,h)=>[x-(h-z)*up*.4,y,h+up*(x+sx)]; // V = a spot on the hull, tipped back with it
  for(let i=0;i<4;i++){const fr=i>1,sd=i&1?1:-1,hx=fr?sx:-sx,[f,h]=step(i,b.z*.8),P=[hx,sd*w,z_(hx)-1],lf=fr?max(0,st):0,F=[hx+f+(fr?1.6:-1.6)*(1+cr*1.4)+lf*2.4,sd*(w+1.6+cr*1.6),h+lf*(8+(i&1?1.4:0))],K=[mix(P[0],F[0],.45)+(fr?1+lf*3:-1)*(1+cr*2),sd*(w+2+cr*2),mix(P[2],F[2],.46)+h*.4+lf*1.4],D=at(P)[2]+(fr?.2:-.2)*sx,A_=far(D)(A),J_=far(D)(J);
   if(gone(i)){put(D,()=>{bar(P,[hx,sd*w,max(.5,P[2]-4)],4,3.6,M,{clean:1});dotAt([hx,sd*w,max(.4,P[2]-4.4)],BN[0],2,1);dotAt([hx,sd*w,max(0,P[2]-5.4)],BLOOD[2],1,2)});out[NAME[i]]=at(P);continue}
   put(D,()=>{bar(P,K,3.6,3.2,M,{clean:1});bar([mix(P[0],K[0],.12),mix(P[1],K[1],.12),mix(P[2],K[2],.12)],K,4.8,4,A_);bar(K,[F[0],F[1],F[2]+2],3,2.6,J_);bar([mix(K[0],F[0],.2),mix(K[1],F[1],.2),mix(K[2],F[2],.2)],[F[0],F[1],F[2]+2.2],4.2,5,A_);bar([F[0]-2,F[1],F[2]+.8],[F[0]+2.6,F[1],F[2]+.8],2.2,2.2,J_,{clean:1});dotAt(K,J_[0],2,1)});
   cast(P,K,4);cast(K,F,4);out[NAME[i]]=at(P)}
  put(at([0,0,0])[2]-.3,()=>{hull(V(-sx+1,0,z-2.6),V(sx-2,0,z-2.6),[3.2,3.4],[3.2,3.4],M,{clean:1});for(let i=0;i<4;i++)dotAt(V(mix(-sx+2,sx-3,i/3),0,z-5.6),M[i&1?0:2],1,2)});
  put(at([-sx+2,0,0])[2]+.3,()=>{hull(V(-sx-3,0,z+1),V(-1,0,z+1.6),[4.2,4.8],[4.8,5.4],A);for(const i of[0,1,2])bar(V(-sx-1+i*2.6,0,z+5.8),V(-sx-1+i*2.6,0,z+8.4),2,1,i&1?RAMP.haz:RAMP.steel,{clean:1})});
  put(at([sx-2,0,0])[2]+.3,()=>{hull(V(0,0,z+1.2),V(sx+2.6,0,z+.4),[4.8,5.4],[3.8,4.4],A);const s=n>.5?0:1;for(let i=0;i<3;i++)dotAt(V(sx-3+i*1.6,s*4,z-.6),RAMP.haz[i&1?1:3],1,2)});
  if(b.load)put(at([-1,0,0])[2]+(n<-.3?4:1.4),()=>{for(const[h,k]of[[5.6,'olive'],[9.6,'tan']]){const r=RAMP[k];hull(V(-sx-1.5,0,z+h),V(sx-1,0,z+h),[1.9,5.4],[1.9,5.4],r);for(const x of[-sx+1,0,sx-3])bar(V(x,-3.6,z+h+1.6),V(x,3.6,z+h+1.6),1,1,RAMP.dark,{clean:1})}for(const x of[-sx+2.4,sx-3.6])bar(V(x,0,z+2),V(x,0,z+12.4),1.6,1.6,RAMP.haz,{clean:1})});
  // the tube: a cradle, a breech and a long barrel. It sinks into the cradle when it fires
  const el=.42+.62*min(1,ex/4)-(ex>4?.06:0)+up,rc=ex===6?3:ex===5?1.2:0,cx=cos(el),sz=sin(el),b0=V(-3.4,0,z+6.6).map((v,i)=>v-[cx,0,sz][i]*rc),b1=[b0[0]+cx*15,0,b0[2]+sz*15],b_=u=>[mix(b0[0],b1[0],u),0,mix(b0[2],b1[2],u)];
  if(!b.load)put(at([0,0,0])[2]+(n<-.3?4:1.4),()=>{bar(V(-3,0,z+4),V(-2.4,0,z+7.6),5,4,J,{clean:1});bar(b_(-.16),b_(.26),5.4,5.4,RAMP.dark);bar(b_(.2),b_(.94),4,4,RAMP.slate);bar(b_(.5),b_(.6),5,5,RAMP.haz,{clean:1});bar(b_(.88),b_(1.02),5.4,5.4,RAMP.dark);if(n>-.4)dotAt(b1,LINE,3,2)});
  const hx=sx+5.4,hz=z-1-hd*2.4-cr;put(at([sx+3,0,0])[2]+.4,()=>bar(V(sx+1,0,z),V(hx-1,0,hz),4.4,3.6,M,{clean:1}));
  if(!lost.includes('H'))put(at([hx+2,0,0])[2]+.7,()=>face(V(hx,0,hz),o.hd));else put(at([hx,0,0])[2]+.7,()=>{dotAt(V(hx-1,0,hz),BN[0],2,2);dotAt(V(hx,0,hz-2),BLOOD[2],1,2)});out.H=at(V(hx,0,hz));out.tip=at(b1);
  cast(V(-sx-3,0,z),V(sx+3,0,z),9);if(b.load)cast(V(-sx,0,z+8),V(sx,0,z+8),9);else cast(b0,b1,5);cast(V(sx,0,z),V(hx,0,hz),5)},
 // the small scout: a flat shell slung low between four plated legs, one lens, two hooks under it. ex = the hooks working
 tick({o,b,ph,am,cr,st,ex,c,n,A,J,M,BN,at,put,bar,hull,dotAt,cast,step,out,off,far}){
  const up=max(0,st),z=b.z*(1-.45*cr)+up*1.5+am*abs(sin(ph*PI*2))*.5;
  for(let i=0;i<4;i++){const q=i>1?1:-1,sd=i&1?1:-1,[f,h]=step(i,7),P=[q*3.4,sd*3,z+.4],F=[q*(9.4+cr*1.4+up*2.4)+f*.8,sd*(7.6+cr*1.4),h+up*5],K=[mix(P[0],F[0],.46),mix(P[1],F[1],.5),max(z,F[2])+4-cr*1.4+h*.5],D=at(K)[2],J_=far(D)(J),A_=far(D)(A);
   put(D,()=>{bar(P,K,2.6,2,M,{clean:1});bar([mix(P[0],K[0],.22),mix(P[1],K[1],.22),mix(P[2],K[2],.22)],K,3.2,2.8,A_);bar(K,F,2.4,1,J_,{clean:1});bar(K,[mix(K[0],F[0],.4),mix(K[1],F[1],.4),mix(K[2],F[2],.4)],2.8,2,A_,{clean:1});dotAt(K,J[0]);dotAt(F,BN[0])});cast(P,K,3);cast(K,F,2)}
  put(at([0,0,0])[2]-.4,()=>hull([-4.4,0,z-1.2],[4,0,z-1.2],[1.8,3.2],[1.8,3.2],M,{clean:1}));
  put(at([-3,0,0])[2]+.2,()=>{hull([-6.4,0,z+.8],[-.6,0,z+1.4],[2,3.4],[3,4.6],A);bar([-5,0,z+3],[-8,0,z+6.6],1,1,J,{clean:1})});
  put(at([3,0,0])[2]+.3,()=>{hull([-1,0,z+1.4],[5.2,0,z+.8],[3,4.6],[2.2,3.6],A);bar([-3.6,0,z+4],[2.6,0,z+4.2],1.6,1.4,[A[0],A[0],A[1],A[2]],{clean:1})});
  put(at([6,0,0])[2]+(n>-.6?8:.5),()=>{for(const s of[-1,1])bar([5,s*2,z-.8],[8.4,s*(1.3+ex*.5),z-2.6],1.6,1,BN,{clean:1});if(n>-.6){const v=[6.2,0,z+.9];dotAt(v,RAMP.joint[3],5,4);dotAt(v,off?'#3a322a':o.eye,3,2);if(!off)dotAt([v[0],v[1],v[2]+.5],RAMP[o.bl][0])}});
  out.H=at([6,0,z]);out.tip=at([9,0,z-1]);cast([-6,0,z],[5,0,z],7)},
 // half a machine held up by two fans: a head, a ribcage, and the spine still hanging out of it. ex = how far round the fans are (0-5), ph = the sway of what hangs down, st = which way it leans
 lineman({o,b,ph,st,hd,ex,c,n,A,J,M,BN,at,put,bar,hull,dotAt,face,cast,out}){
  const z=b.z,lean=st*1.6,T=[[-1,0,z-3]];for(let i=1;i<6;i++)T.push([-1-lean*i*.55+sin(ph*PI*2-i*.6)*.35*i,sin(ph*PI*2+1-i*.5)*.3*i,z-3-i*2.3]);
  put(at([0,0,0])[2]-.2,()=>{for(let i=0;i<5;i++)bar(T[i],T[i+1],i<2?3:2,i<1?2.6:1.6,i&1?BN:M,{clean:1});for(const s of[-1,1])bar(T[5],[T[5][0]+1.4,s*1.8,T[5][2]-2],1.2,1,J,{clean:1})});
  put(at([0,0,0])[2],()=>{hull([-3.6,0,z-.4],[2.6,0,z+.4],[3,2.8],[3.8,3.6],A);for(const i of[0,1])dotAt([1,3*(n>0?0:1),z-1.6+i*1.7],A[3],3,1);bar([3,0,z-2.6],[9,0,z-3.2],2.4,1.8,RAMP.slate,{clean:1})});
  for(const s of[-1,1]){const y=s*9.6,zf=z+3.4,P=[0,s*3,z+1.6],D=at([0,y,0])[2];
   put(D-.1,()=>{bar(P,[0,s*6.6,zf],2.4,2,M,{clean:1});bar([0,s*3.8,z+2.2],[0,s*7,zf],2.6,2.2,J,{clean:1});hull([0,y,zf-1.6],[0,y,zf],[1.6,1.8],[1.6,1.8],A)});
   put(D+.3,()=>{for(let i=0;i<14;i++){const a=i/14*PI*2;dotAt([cos(a)*4.6,y+sin(a)*4.6,zf+1],i&1?J[1]:J[0])}for(const b of[0,1]){const a=ex/6*PI+b*PI/2;bar([cos(a)*4,y+sin(a)*4,zf+1.4],[-cos(a)*4,y-sin(a)*4,zf+1.4],1,1,BN,{clean:1})}});cast(P,[0,y,zf],2);cast([-4,y,zf],[4,y,zf],5)}
  put(at([4,0,0])[2]+.6,()=>face([4.4+lean*.3,0,z+3.6-hd*2],o.hd));out.H=at([4,0,z+3]);out.tip=at([10,0,z-3.2]);cast([-3,0,z],[4,0,z],6);cast(T[0],T[5],2)}};

// ---- what a beast's body is doing right now. Every number moves towards where it wants to be, so nothing snaps ----
// for each thing it can be doing: [crouched, drawn in (-1) or stretched out (1), head down]
const MOOD={hound:{idle:[1,0,1],stun:[.62,0,1],crouch:[.95,-.8,.7],pounce:[0,1,.1],rest:[.5,0,.5],near:[.3,0,.55],far:[.08,0,.2],dead:[.3,0,1]},
 mule:{idle:[1,0,1],stun:[.7,0,1],wind:[0,1,0],hit:[.8,-.4,.7],rest:[.3,0,.4],lob:[.85,0,.1],near:[.1,0,.3],far:[0,0,.2],dead:[.4,0,1]},
 tick:{idle:[1,0,1],stun:[.75,0,1],wind:[.95,0,0],hit:[0,1,0],rest:[.35,0,0],near:[.3,0,0],far:[.1,0,0],dead:[.2,.6,0]},
 lineman:{idle:[0,0,1],stun:[0,0,1],near:[0,0,.4],far:[0,0,.2],dead:[0,0,1]}};
function beastNow(e){let R=rigOf.get(e);const o=mechOf(e),b=o.b,K=b.kind,now=S.time+since();if(!R)rigOf.set(e,R={yaw:e.dir,ph:random(),am:0,ga:0,cr:1,st:0,hd:0,lk:0,rl:0,v:0,vx:0,vy:0,tube:0,jo:0,jv:0,ht:0,x:e.x,y:e.y});if(FLESH[e.k])return fleshNow(e,R,now);
 const p=S.p,dt=R.seen===undefined?0:clamp(now-R.seen,0,.05),dx=e.x-R.x,dy=e.y-R.y,go=hypot(dx,dy),to=(n,v,k)=>R[n]+=(v-R[n])*(1-Math.exp(-dt*k)),fly=FOES[e.k].fly,st=e.st,stun=e.stun>0||e.rk>0;R.seen=now;R.x=e.x;R.y=e.y;
 if(dt&&go<20){const k=min(1,dt*12);R.vx+=(dx/dt-R.vx)*k;R.vy+=(dy/dt-R.vy)*k;R.v=hypot(R.vx,R.vy)}
 const near=hypot(p.x-e.x,p.y-e.y)<76,back=R.vx*cos(e.dir)+R.vy*sin(e.dir)<-.4*R.v?-1:1,on=!stun&&!fly&&['walk','run','rest'].includes(st)&&R.v>6;
 R.yaw+=angDiff(e.dir,R.yaw)*(1-Math.exp(-dt*(st==='pounce'||st==='crouch'?18:9)));
 if(on)R.ph=(R.ph+go/((b.z||8)*(b.k||1)*lerp3(GAITS.reach,R.ga)/lerp3(GAITS.duty,R.ga))*back+1)%1;
 to('am',on?min(1,.45+R.v/60):0,9);to('ga',b.kind==='hound'?R.v<30?0:R.v<62?1:2:R.v<30?0:1,4);
 const m=MOOD[K],T=m[st==='dead'?'dead':stun?'stun':st==='idle'?'idle':e.hitT>0&&m.hit?'hit':m[st]?st:near?'near':'far'],q=st==='pounce'||T===m.hit?28:st==='idle'?4:12;
 to('cr',T[0],q);to('st',fly?clamp(R.v/50,0,1)*back:T[1],q);to('hd',T[2],9);to('lk',K==='hound'&&!stun&&st!=='idle'&&st!=='dead'?clamp(angDiff(atan2(p.y-e.y,p.x-e.x),R.yaw)/.36,-2,2):0,7);
 // a hit rocks it, on top of whatever it was doing
 if((e.ht||0)>R.ht+.03)R.jv+=e.ht>.2?24:14;R.ht=max(0,e.ht||0);if(dt){R.jv+=(-R.jo*360-R.jv*24)*dt;R.jo+=R.jv*dt}
 to('tube',st==='lob'?4:e.fired&&S.time-e.fired<.5?4:0,5);const sf=S.time-(e.fired??-9),br=(clock*.55+(e.br??(e.br=random()*4)))%1;
 R.sway=fly?br:R.ph;R.ex=fly?floor(clock*(stun?5:26))%6:K==='mule'?sf<.07?6:sf<.18?5:clamp(round(R.tube),0,4):K==='tick'?st==='wind'?round(sin(clock*30))+1:0:R.am<.17?floor(br*6):0;return R}
const beastCode=R=>R.fc?R.fc.concat(R.rl||0).map(v=>v||0).join('.'):[((round(R.yaw/(PI*2)*YAWS)%YAWS)+YAWS)%YAWS,floor(R.sway*PHASES)%PHASES,round(clamp(R.ga,0,2)*2),round(R.am*3),round(clamp(R.cr+abs(R.jo)*.25,0,1)*4),round(clamp(R.st-R.jo*.4,-1,1)*2),round(clamp(R.hd+R.jo*.3,0,1)*3),R.ex,round(R.lk),R.rl].map(v=>v||0).join('.');
function beastPicOf(e,R,wh,off){const k=skin(e),key=R.fc?k+(wh?'w':'')+(off?'o':'')+(e.lost||''):'',c=beastCode(R),id=k+'q'+c+(wh?'w':'')+(off?'o':'')+(e.lost||'');if(!mechCache[id]){if(R.fc&&fleshLate(R,key))return R.im;const t0=R.fc?performance.now():0;mechCache[id]=beastArt(k,c,wh,off,e.lost||'');if(R.fc)fleshMs+=performance.now()-t0;if(foePoses.push(id)>1600)for(const n of foePoses.splice(0,800))delete mechCache[n]}R.ik=key;return mechCache[id]}
const SOLE=2; // the middle of a beast stands this far above the line a two-legged one puts its feet on
// x, y = where it stands. What it leaves behind for the rest of the game: where its head and its legs are, and the thing it hurts you with
function beastBody(e,x,y,R,wh,off){const im=beastPicOf(e,R,wh,off),O=im.out,rel=p=>p&&[p[0]-im.ox,p[1]-im.oy-SOLE];g.drawImage(im,round(x-im.ox),round(y-SOLE-im.oy));R.im=im;R.j={H:rel(O.H),L:rel(O.L),R:rel(O.R),l:rel(O.l),r:rel(O.r)};R.head=R.j.H;const t=rel(O.tip);return t&&[x+t[0],y+t[1]]}
// a picture of it as it is, for cutting up and for lying where it fell. The same shape of answer as foePic() in rig.js
function beastPic(e,off,white){const b=mechOf(e).b,k=b.k||1,lo=max(30,ceil(b.room[2]*k)+4),W_=max(130,ceil(b.room[0]*k/2)*2+8),H_=max(110,ceil(b.room[1]*k)+lo-ceil(b.room[2]*k)+6),c=mk(W_,H_),x=c.getContext('2d',{willReadFrequently:true}),R=rigOf.get(e)||beastNow(e),im=beastPicOf(e,R,white,off);x.drawImage(im,W_/2-im.ox,H_-lo-SOLE-im.oy);return{im:c,ax:W_/2,ay:H_-lo,core:[W_/2,H_-lo-SOLE-b.z*k]}}
// its outline on the screen, near enough to hit: half as wide as it is long from where you stand, its top, its feet
const beastBox=e=>{const b=mechOf(e).b,a=rigOf.get(e)?.yaw??e.dir,k=b.k||1,z=FOES[e.k].fly?15:0;return[max(7,abs(cos(a))*b.long*k),FOES[e.k].r-SOLE-(b.z+(b.top?b.top-8:9))*k-z-abs(sin(a))*3,FOES[e.k].r+4-z]};
// Its shadow is its own skeleton laid out on the floor, away from the light, so every leg's shadow starts at that leg's foot
function beastShadow(x,y,im,v,air,gy){const X0=LX,Y0=LY+gy-y-1-SOLE;let l=LW,r=0,t=LH,b=0;const Q=[];for(const[x0,y0,h0,x1,y1,h1,w]of im.seg){const a=[X0+x0+(h0+air)*v[0],Y0+y0+(h0+air)*v[1]],c=[X0+x1+(h1+air)*v[0],Y0+y1+(h1+air)*v[1]],n=max(1,ceil(hypot(c[0]-a[0],c[1]-a[1])));for(let i=0;i<=n;i++){const X=round(mix(a[0],c[0],i/n)-w/2),Y=round(mix(a[1],c[1],i/n)-w*.28),W_=max(1,round(w)),H_=max(1,round(w*.56));Q.push([X,Y,W_,H_]);l=min(l,X);r=max(r,X+W_);t=min(t,Y);b=max(b,Y+H_)}}
 l=max(0,l);t=max(0,t);r=min(LW,r);b=min(LH,b);if(r<=l||b<=t)return;cg.setTransform(1,0,0,1,0,0);cg.globalCompositeOperation='source-over';cg.clearRect(l,t,r-l,b-t);cg.fillStyle='#080906';for(const q of Q)cg.fillRect(...q);
 castBox=[l,t,r-l,b-t,.46*(1-air/60)];g.globalAlpha=castBox[4];g.drawImage(fall,l,t,r-l,b-t,x-LX+l,y-LY+t,r-l,b-t);g.globalAlpha=1}
