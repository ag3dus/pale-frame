// ===== POSE: how your rig uses its body. Every attack is a handful of key poses, and the game fills in the frames between them =====
// One key: when | hand: forward, out to the weapon side, up (pixels from the middle of the chest) | weapon: turn, tilt | shoulders, lean, crouch | feet: weapon side, other side, then how high each one is | turn of the whole body
// when: 0 = the swing starts, 1 = it lands, 2 = it is over.
// turn: 0 = pointing at the target, 90 = up out of the cut, 180 = behind you, minus = past the target. tilt = the cut itself: 0 runs straight up and down, 90 is flat.
// shoulders: + = wound back, - = thrown through. lean: + = over the front foot. Every swing winds up over one leg and lands stepping onto the other.
const MOVES={
 // down across the body, from over the weapon shoulder to the far hip
 fall:[[0,-3,8,-6,150,30,.4,-.5,1,-4,4],[.45,-5,6,3,118,40,.8,-2,1,-6,5],[.72,-7,7,5,138,40,1.05,-3,1.8,-6,5],[.87,3,6,5,92,40,.5,0,2.2,-1,3,3],[1,13,1,-2,4,40,-.2,3,3,6,0,1],
  [1.1,11,-5,-7,-62,40,-.65,4,3.6,8,-3],[1.22,7,-7,-9,-112,40,-.95,4.6,3.8,8,-6,0,1],[1.42,3,-8,-10,-138,40,-1.15,4.6,3.6,8,-7,0,2],[1.74,3,-8,-9,-142,40,-1.05,3.6,2.8,8,-7,0,2],[2,5,-7,-7,-125,44,-.6,1,1.2,6,-4]],
 // back the other way, low to high, opening the chest
 sweep:[[0,5,-7,-7,-125,44,-.6,1,1.2,6,-4],[.42,1,-8,-9,-138,54,-1.1,.5,2.8,5,-5],[.7,-1,-8,-9,-152,56,-1.3,0,3.4,5,-5],[.86,7,-7,-6,-98,56,-.7,2,3.4,3,-1,0,3],[1,13,-1,-3,-4,56,0,3,3,0,6,0,1],
  [1.1,11,6,1,62,56,.55,2.6,2.6,-3,8],[1.22,6,10,3,106,55,.95,1.6,2.2,-6,8,1],[1.42,0,11,4,132,55,1.15,.8,2,-7,8,2],[1.74,-1,11,4,137,55,1.1,.2,1.6,-7,7,2],[2,-3,8,3,124,48,.8,-.5,1,-5,5]],
 // the whole machine goes round, weapon at arm's length, and lands in a deep step
 spin:[[0,-3,8,3,124,48,.8,-.5,1,-5,5],[.36,-5,9,-1,132,74,1.2,-1.5,3.4,-6,5,0,0,-24],[.5,-4,10,-2,126,80,1.2,-1,3.8,-5,4,0,0,0],[.64,6,10,-3,96,84,.8,.5,3.6,2,1,2,0,100],[.82,10,8,-3,70,86,.6,1.5,3.6,3,-1,1,0,235],[1,14,2,-4,6,84,-.1,3.6,4,7,-2,0,0,352],
  [1.1,11,-6,-6,-64,80,-.75,5,4.6,9,-6,0,1,360],[1.24,6,-9,-7,-118,76,-1.15,5.4,4.8,10,-8,0,2,360],[1.5,3,-9,-8,-142,72,-1.25,5,4.6,10,-8,0,2,360],[1.76,3,-9,-8,-144,68,-1.1,4,3.4,10,-7,0,2,360],[2,5,-7,-7,-125,50,-.6,1,1.4,6,-4,0,0,360]],
 // a sledgehammer swing: long arms, from behind the hip and round
 heave:[[0,-3,8,-8,170,58,.5,-.5,1,-4,4],[.4,-8,8,-5,150,60,1.1,-2.5,2.4,-7,5],[.74,-9,8,-2,162,58,1.35,-3.8,3,-7,6],[.88,0,10,-1,104,58,.85,-1,3,-2,4,3],[1,13,3,-4,10,58,-.1,3,3.4,6,1,1],
  [1.12,12,-5,-6,-60,58,-.7,4.6,4,9,-3],[1.28,7,-9,-6,-112,56,-1.2,5.2,4,9,-6,0,2],[1.52,3,-9,-6,-138,54,-1.3,4.6,3.6,9,-7,0,2],[1.78,3,-9,-6,-140,54,-1.2,3.6,3,9,-6,0,1],[2,5,-7,-7,-125,48,-.7,1,1.4,6,-4]],
 // straight up over the head, then the whole weight comes down with it
 slam:[[0,-3,8,-6,150,30,.3,-.5,1,-4,4],[.35,-2,5,6,112,16,.6,-1.5,.6,-5,5],[.66,-5,3,9,156,8,.5,-4,-.5,-6,5,1],[.8,-5,3,10,168,5,.5,-4.6,-1,-6,5,2],[.91,5,4,8,92,5,.2,.5,1.5,1,3,3],[1,14,5,-10,-8,5,-.1,6,5.5,8,-2],
  [1.08,14,5,-11,-15,5,-.2,6.8,6.2,9,-5,0,1],[1.3,14,5,-10,-11,5,-.2,6.4,5.8,9,-6,0,2],[1.62,13,5,-10,-12,8,-.1,5.2,5,9,-6,0,1],[1.82,9,5,-10,2,60,.2,2.6,3,6,-4],[2,4,8,-10,62,108,.5,.5,1.4,4,-3]],
 // two hands on the shaft, drive off the back leg
 stab:[[0,-3,7,-6,-2,0,.5,-.5,1.4,-4,4],[.45,-8,6,-4,3,0,1.05,-2.6,2.2,-6,5],[.78,-10,6,-4,3,0,1.25,-3.4,2.6,-6,5],[1,12,3,-3,-1,0,-.5,3.8,3.4,-6,9,1],[1.12,14,2,-3,-1,0,-.8,4.8,3.8,-7,10,2],[1.4,13,2,-3,0,0,-.7,4.4,3.6,-7,10,2],[1.74,0,5,-4,2,0,.4,1,2.2,-5,6],[2,-3,6,-4,2,0,.6,0,1.6,-4,5]],
 // over the top, stepping through
 pierce:[[0,-3,6,-4,2,0,.6,0,1.6,-4,5],[.45,-7,7,3,-6,0,1.1,-2,1.2,-5,5],[.76,-8,7,4,-7,0,1.25,-2.6,1.2,-5,5],[.88,0,5,3,-6,0,.4,.6,2,0,3,3],[1,14,2,0,-5,0,-.8,4.2,3,8,-3],[1.14,16,1,0,-5,0,-1.1,5.2,3.4,10,-6,0,2],[1.42,15,1,0,-5,0,-1,4.8,3.2,10,-7,0,2],[1.76,2,5,-3,0,0,.2,1.4,2,5,-5],[2,-2,6,-4,2,0,.5,0,1.6,4,-4]],
 // everything it has, along the floor
 lunge:[[0,-2,6,-4,2,0,.5,0,1.6,4,-4],[.4,-9,7,-5,5,0,1.2,-3,3.6,-6,5],[.8,-11,7,-5,5,0,1.4,-4,4.2,-7,5],[1,15,1,-3,-1,0,-.9,5.4,5,-7,10,1],[1.14,18,0,-3,-1,0,-1.2,6.6,5.8,-9,11,2],[1.5,17,0,-3,0,0,-1.1,6,5.4,-9,11,2],[1.82,4,4,-5,2,0,0,2,3,-6,7],[2,-2,6,-5,2,0,.5,0,1.6,-4,5]]};
// where the other hand takes hold, along the weapon from the main hand. And where it braces when you block
const HOLD={blade:-5,hammer:-4,spear:9,cutter:4.5},BRACE={blade:17,hammer:10,spear:15,cutter:13};
// at rest a weapon hangs low from one hand, its head trailing by the heels. One entry for each view: front, back, side
const LOW=[[[1,8,-10],[0,.9,-.44]],[[1,8,-11],[-.1,.87,-.5]],[[-4,8,-9],[-.88,.1,-.46]]];
const unit=v=>{const n=hypot(...v)||1;return v.map(c=>c/n)};
// single poses: hand, weapon, shoulders, lean, crouch, feet, other hand (left out = on the weapon)
const HOLDS={
 raise:{g:[10,3,-6],d:unit([.5,-.72,-.4]),tw:.35,ln:-.6,cr:4,ft:[-6,5,0,0]},
 meet:{g:[13,0,-1],d:unit([.93,-.1,.34]),tw:-.15,ln:1.5,cr:3.6,ft:[-6,5,0,0]},
 wide:{g:[0,13,6],d:unit([-.42,.55,.72]),tw:1.3,ln:-3,cr:.4,ft:[-7,6,0,0],l:[7,-13,-2]},
 guard:{g:[9,6,-4],d:unit([.25,-.86,.44]),tw:.45,ln:.8,cr:2.8,ft:[-5,5,0,0]},
 cast:{g:[2,9,-7],d:unit([-.3,.7,-.6]),tw:.8,ln:-1,cr:2.4,ft:[-5,6,0,0],l:[13,-4,1]},
 kit:{g:[0,9,-9],d:unit([-.6,.6,-.5]),tw:.2,ln:1.5,cr:4.6,ft:[-4,4,0,0],l:[5,-1,-3]},
 hurt:{g:[-3,10,-5],d:unit([-.6,.6,-.5]),tw:.6,ln:-3.8,cr:1.6,ft:[-4,3,0,1],l:[-2,-11,-5]}};
// the same with nothing in your hands: the forearms do the work
const BAREHOLDS={...HOLDS,raise:{...HOLDS.raise,g:[8,4,4],l:[9,-4,4]},meet:{...HOLDS.meet,g:[13,1,5],l:[12,-3,4]},guard:{...HOLDS.guard,g:[8,3,3],l:[10,-3,3]}};
// a weapon in each hand: they cross to parry and to block. The second hand mirrors the first unless it is told otherwise (l, ld)
const flip3=v=>[v[0],-v[1],v[2]];
const PAIRHOLDS={...HOLDS,raise:{...HOLDS.raise,g:[10,4,-9],d:unit([.35,-.5,.8])},meet:{...HOLDS.meet,g:[13,3,-5],d:unit([.55,-.45,.7])},guard:{...HOLDS.guard,g:[9,5,-9],d:unit([.3,-.55,.78])}};
// how the second weapon is carried while it waits. from the front or behind, then from the side
const CARRY={low:[[1,-8.5,-10],[.1,-.36,-.93]],lowSide:[[5,-6,-10],[.7,-.1,-.7]],back:[[-5,-8,-7],[-.9,-.22,-.36]],front:[[8,-6,-5],[.93,-.2,.3]],idle:[[-3,-9,-6],[-.62,-.45,-.64]]};
// ---- filling in: a smooth curve through the keys that never overshoots ----
const KEYN=14,SLOPES={};
function slopesOf(K,N){for(const r of K)while(r.length<N)r.push(0);return K.map((r,i)=>r.map((_,c)=>{if(!i||i===K.length-1)return 0;const a=(r[c]-K[i-1][c])/(r[0]-K[i-1][0]),b=(K[i+1][c]-r[c])/(K[i+1][0]-r[0]);return a*b<=0?0:2*a*b/(a+b)}))}
for(const k in MOVES)SLOPES[k]=slopesOf(MOVES[k],KEYN);
const dirOf=(a,b)=>{a*=PI/180;b*=PI/180;return[cos(a),sin(a)*sin(b),sin(a)*cos(b)]};
function curveAt(K,M,t){let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const A=K[i],B=K[i+1],h=B[0]-A[0],s=clamp((t-A[0])/h,0,1),q=s*s,c=q*s,v=[];for(let n=1;n<A.length;n++)v.push((2*c-3*q+1)*A[n]+(c-2*q+s)*h*M[i][n]+(3*q-2*c)*B[n]+(c-q)*h*M[i+1][n]);return v}
function keyAt(k,t){const v=curveAt(MOVES[k],SLOPES[k],t);
 return{g:[v[0],v[1],v[2]],d:dirOf(v[3],v[4]),tw:v[5],ln:v[6],cr:v[7],ft:[v[8],v[9],v[10],v[11]],spin:v[12]*PI/180}}
const mixV=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u);
// from one direction to another, the short way round. Straight opposites go out past the weapon side
function turnV(a,b,u){let c=a[0]*b[0]+a[1]*b[1]+a[2]*b[2];if(c>.999)return b;if(c<-.94){const m=unit([a[0]+b[0],a[1]+b[1]+1,a[2]+b[2]]);return u<.5?turnV(a,m,u*2):turnV(m,b,u*2-1)}const w=Math.acos(c),s=sin(w);return mixV(a.map(v=>v*sin((1-u)*w)/s),b.map(v=>v*sin(u*w)/s),.5).map(v=>v*2)}

// ---- the view: how the body is drawn, and where a point in body space lands on the screen ----
// hs = which hand is nearer to you from the side, M = -1 when the whole machine is mirrored (it aims left with its weapon still nearest to you)
function viewOf(q,spin=0){const M=abs(cos(q))>.5&&cos(q)<0?-1:1,n=round(spin/(PI/2)),a=q-M*n*PI/2,dir=facing(a),left=dir===2&&cos(a)<0;return{q:a,dir,M,r:spin-n*PI/2,flip:dir===2?left:M<0,m:left?-1:1,hs:dir===2?(left?-1:1)*M:1}}
function see3(V,v){let f=v[0],s=v[1];const u=v[2];if(V.r){const c=cos(V.r),n=sin(V.r);[f,s]=[f*c+s*n,s*c-f*n]}return V.dir===2?[V.m*f,.3*s*V.hs-u,s*V.hs]:V.dir?[V.M*s,-.82*f-u,-f]:[-V.M*s,.8*f-u,f]}
// both shoulders once the chest has turned, measured from its middle: the weapon side, then the other
const CHEST=.85; // from the side you really see a three-quarter view
const shoulders=(dir,tw,W)=>{const K=tw+(dir===2?CHEST:0),s=sin(K),c=cos(K);if(dir===2){const y=(c-.66)*W*.3;return[[-W*s,y],[W*s,-y]]}const d=dir?1:-1;return[[d*W*c,d*W*s*.5],[-d*W*c,-d*W*s*.5]]};
function anchors(V,tw,W){const a=shoulders(V.dir,V.dir===2?tw*V.hs:tw,W),k=V.dir===2?V.m:V.M,l=a.map(([x,y])=>[x*k,y]);return V.dir===2&&V.hs<0?[l[1],l[0]]:l}
// where the elbow has to be. Two bones; the joint hangs down and out, and swings in front when the arm reaches across
const BONE=[7,7.8];
function elbow(V,tw,W,H,i,tk=0){const K=tw+(V.dir===2?CHEST*V.hs:0),z=1+(W-6)*.07,sd=i?-1:1,A=BONE[0]*z,B=BONE[1]*z,s0=[-sd*W*sin(K),sd*W*cos(K),0],v=H.map((c,n)=>c-s0[n]),L=hypot(...v)||1,n=v.map(c=>c/L);
 const x=clamp(.3-H[1]*sd/6,0,1),q=V.dir===2?0:clamp(abs(H[0]-.6)/4.6,0,1),T_=V.dir===2||tk<1?[n[2],sd*.1,-n[0]]:[mix(-.8,-.5,q),sd*mix(.2,.62,q),mix(-.5,-.3,q)],P=[mix(mix(-.45,.5,x),T_[0],tk),mix(sd*mix(.75,.35,x),T_[1],tk),mix(-.62,T_[2],tk)],d=min(L,(A+B)*.995),a=L>d?L*A/(A+B):(A*A-B*B+d*d)/(2*d),h=L>d?0:sqrt(max(0,A*A-a*a)),k=P[0]*n[0]+P[1]*n[1]+P[2]*n[2],o=unit(P.map((c,j)=>c-k*n[j]));return s0.map((c,j)=>c+n[j]*a+o[j]*h)}

// ---- what the rig wants to be doing: [name, pose, seconds to get there] ----
const hitAt=(p=S.p)=>p.pw?POWER.hit:handsOnly()&&FIST[p.mv]?FIST[p.mv].at/FIST[p.mv].end:D.w.hit; // how far into its swing the main hand lands
const whenOf=(u,h)=>u<h?u/h:1+(u-h)/(1-h);
const comboOf=A=>COMBO[A.type]||COMBO.blade;
const swingOf=(p,A)=>p.pw?POWER.moves[A.type]||'slam':comboOf(A)[p.cb||0].m;
// The edge of a melee weapon on the screen at one moment of its swing: grip x, y, angle, length. It is worked out from the same pose the picture uses, so whatever you see it pass through is hit.
function edgeAt(p,A,st,t){const main=!A.i,q=keyAt(main?swingOf(p,A):comboOf(A)[st.cb||0].m,t),o=MECH.hero,s=A.i===1||A.i===3?-1:1,H=quad(p.face,heroQ),B=viewOf(H,main?q.spin:0),back=A.i>1,V=back?viewOf(quad(st.face,st.q)):B,z=skel('hero',B.dir,bodyCode({b:[q.tw,q.ln,q.cr],ft:q.ft},B,false)),d=see3(V,[q.d[0],q.d[1]*s,q.d[2]]),h=see3(V,back?[q.g[0]-2,q.g[1]*s-6*s,q.g[2]]:[q.g[0],q.g[1]*s,q.g[2]]);
 return[p.x+z.U*(B.dir===2?B.m:1)+(back?backAt(B,A.i,s,o.W-6):0)+h[0],p.y+10-z.h+z.top-(back?3:0)+h[1],atan2(d[1],d[0]),(TIP[A.type]||26)*clamp(hypot(d[0],d[1]),.22,1)]}
const backAt=(V,i,s,w)=>V.dir===2?V.m*(i===2?-7-w*.5:2):s*(V.dir===1?-1:1)*-V.M*(11+w); // where a back arm is bolted on
// the body of a machine as it stands on the screen: half its width, its top and its feet
const bodyBox=e=>{const f=FOES[e.k],o=MECH[e.k],z=f.fly?f.boss?10:15:0;return o?[max(5.5,o.W*.8),f.r-6-o.ll-o.th-o.hh+sinkOf(e)-z,f.r-1-z]:[7,-9-z,4-z]};
function cutsThrough(p,A,st,e,a,b){const[w,y0,y1]=bodyBox(e);if(hypot(e.x-p.x,e.y-p.y)>75)return false;for(let t=b;;t=max(a,t-.03)){const[x,y,A_,L]=edgeAt(p,A,st,t);for(let l=5;l<=L;l+=3){const X=x+cos(A_)*l-e.x,Y=y+sin(A_)*l-e.y;if(abs(X)<w&&Y>y0&&Y<y1)return true}if(t<=a)return false}}
const second=()=>D.arms.find(A=>A.i===1); // the weapon in your other hand, if it holds one
const stowed=i=>!(armState(i).act>0)&&!(i===1&&second()); // is that hand free to help the main one?
function gunPose(w,u,s=1){const k=u<0?0:1-ease(u,.05,.7),b=min(8,2+w.rec*.045)*k;return{g:[6-b,5*s,-8+b*.3],d:dirOf(.13*w.rec*k,0),tw:.35+.2*k,ln:-min(3,w.rec*.02)*k,cr:.6+.8*k,ft:[-3,3,0,0]}}
// Empty hands hang at its sides and barely sway. sd = 1 for the weapon side, -1 for the other, k = 1 when that arm is all the way forward.
// Running, they pump against the legs. From the side it is a sprinter's swing: fist up in front, hand down by the thigh behind.
// From the front and behind that swing would fold away to nothing, so there the arms open up: one fist driven in at the chest, the other arm flung out and back, elbows tucked as they pass.
const hang=(dir,sd,k)=>[(dir===2?sd*-4.8:.2)+k*1.7,sd*(dir===2?5.8:MECH.hero.W+1),-14.6];
const pump=(dir,sd,k)=>{if(dir===2)return[(sd>0?-1:4.6)+k*(sd>0?5.6:4.2),sd*6,-6.4+k*4.4];const q=abs(k)*(2-abs(k)),W=MECH.hero.W;return mixV([.6,sd*(W+1.4),-9.6],k<0?[-3,sd*(W+3.4),-11]:[4.6,sd*(W-1.6),-3.4],q)};
function wantPose(p,dir,fwd){const A=D.arms[0],w=A.w,gun=w.kind==='gun',F=handsOnly(),B2=second(),pair=!!B2&&!gun&&B2.w.kind!=='gun',H_=F?BAREHOLDS:pair?PAIRHOLDS:HOLDS,down_=t=>F?punchAt('slam',t):keyAt('slam',t),low={g:LOW[dir][0].slice(),d:LOW[dir][1],tw:0,ln:0,cr:0,ft:null,l:[(dir===2?4:1)+fwd*5,-8+max(0,fwd)*2,(dir===2?-14:-11.3)+fwd*fwd*1.5]};low.g[0]-=fwd*2;if(pair&&dir!==2)Object.assign(low,{g:[1-fwd*2,9,-10.5],d:unit([.1,.36,-.93])});if(F)Object.assign(low,{g:hang(dir,1,-fwd),l:hang(dir,-1,fwd),d:[1,0,0],tk:.7});
 if(cut){const a=cut.last>0?cut.last-cut.t:9;if(F)return a<.4?['cut'+cut.n,punchAt(cut.n%2?'hay':'hook',min(1.4,.94+a*3.4)),.03]:['poise',GUARDUP,.2];return a<.4?['cut'+cut.n,keyAt(cut.n%2?'fall':'sweep',min(1.4,.94+a*3.4)),.03]:['poise',keyAt(cut.n%2?'sweep':'fall',.62),.2]}
 if(p.pf>0){const u=1-max(0,p.pf-between())/PARRY.beat,k=1-(1-clamp(u/.2,0,1))**3,a=H_.meet,b=H_.wide;return['beat',{...b,g:mixV(a.g,b.g,k),d:turnV(a.d,b.d,k),tw:mix(a.tw,b.tw,k),ln:mix(a.ln,b.ln,k),cr:mix(a.cr,b.cr,k),l:k<.15?null:b.l,hot:u<.3},0]}
 if(p.par>0&&PARRY.t-p.par<D.par)return['raise',{...H_.raise,hot:1},.05];
 if(p.gd>0){const k=max(0,p.gh||0)/GUARD.jolt,q=H_.guard;return['guard',{...q,g:[q.g[0]-4*k,q.g[1],q.g[2]+k],...(F?{l:[q.l[0]-4*k,q.l[1],q.l[2]+k]}:{}),ln:q.ln-3*k,cr:q.cr+k,brace:1},.08]}
 if(p.jump>0){const j=1-p.jump/JUMP;return['drop',down_(j<.55?mix(.3,.8,j/.55):mix(.8,1,((j-.55)/.45)**2)),.08]}
 if(F&&p.sw>=0&&FIST[p.mv])return['f'+p.fn,punchAt(poseOf(p.mv),whenOf(p.sw,hitAt(p))),p.cq===2?.05:.08];
 if(p.sw>=0)return gun?['gun',{...gunPose(w,p.sw),l:stowed(1)?null:undefined},.06]:['swing'+(p.pw?'P':p.cb||0),keyAt(swingOf(p,A),whenOf(p.sw,hitAt(p))),p.pw?.16:.1];
 if(p.fx>0)return['hurt',HOLDS.hurt,.05];
 if(p.ct>0){const q=HOLDS.cast;return['cast',{...q,ln:q.ln-9*p.ct},.05]}
 if(p.kt>0)return['kit',HOLDS.kit,.16];
 if(p.lnd>0)return['drop',down_(1+(1-p.lnd/LAND)*.8),0];
 if(gun)return['gun',{...gunPose(w,-1),ft:null,tw:0,ln:0,cr:0},.12];
 if(F&&(p.cbt>0||p.mv)&&!(p.dash>0))return['stance',{...GUARDUP,g:[5,4,3+sin(clock*5)*.6],l:[9,-4,3+sin(clock*5+.6)*.6]},.13];
 if(p.cbt>0&&!(p.dash>0))return['swing'+(p.pw?'P':p.cb||0),keyAt(swingOf(p,A),2),.1];
 if(p.dash>0||p.run>0){const u=clamp(fwd*1.15,-1,1),r={...low,l:pump(dir,-1,u),tw:u*(dir===2?-.18:-.36),ln:dir===2?2.4:4.2,cr:dir===2?.6:1,tk:1};return['run',F?{...r,g:pump(dir,1,-u)}:{...r,...(dir?{g:[-5-fwd*1.5,8,-7],d:unit([-.92,.2,-.3])}:{g:[-2-fwd*1.2,MECH.hero.W+2,-9.5],d:unit([-.5,.46,-.74])}),ln:dir===2?3:2},.12]}
 return['low',low,.28]}
const LAND=.36; // seconds the rig stays down after Drop Hammer lands
// The pose on screen. Whatever it was doing, it moves from there into the next thing: nothing ever jumps.
let rigNow=null;
const planted=p=>p.sw>=0&&D.w.kind!=='gun'&&(q=>q>.2&&q<1.72)(whenOf(p.sw,hitAt(p)))||p.par>0||p.pf>0||p.lnd>0||p.jump>0||p.fx>0||!!cut; // the attack is placing the feet, not the walk
// Where the other hand and its weapon go while they wait their turn: down by the leg, out in front at a run (behind, when the main hand holds a gun), crossed with the first to parry and block
function carried(k,to,B,dir,fwd){const g1=D.w.kind==='gun',g2=B.w.kind==='gun';
 if(k==='raise'||k==='guard'||k==='beat'&&!to.l)return g1||g2?[to.l||[6,-7,-7],unit([.6,-.3,.7])]:[flip3(to.g),flip3(to.d)];
 if(k==='beat')return[to.l,unit([-.3,-.6,.74])];if(k==='cast')return[to.l,unit([.3,-.35,.9])];if(k==='drop')return[flip3(to.g),flip3(to.d)];
 if(k==='run'||k==='gun'&&(S.p.run>0||S.p.dash>0)){const[h,d]=g1&&!g2?CARRY.back:CARRY.front;return[[h[0]+fwd*1.6,h[1],h[2]],d]}
 if(k==='low'||k==='gun'){const[h,d]=g2?[[5,-6,-9],[.72,-.12,-.68]]:dir===2?CARRY.lowSide:CARRY.low;return[[h[0]+fwd*1.8,h[1],h[2]],d]}
 return CARRY.idle}
// an extra arm glides into whatever it does next, like the main one
const rigs=[];
function reach(i,k,h,d,T){const now=cut?clock:S.time+between();d=unit(d);let R=rigs[i];const dt=R?now-R.now:-1;if(!R||dt<0||dt>.3)R=rigs[i]={k,t:9,h,d,a:[h,d]};R.now=now;if(k!==R.k){R.k=k;R.a=[R.h,R.d];R.t=0}R.t+=dt>0&&dt<.3?dt:0;const u=ease(R.t/T,0,1);R.h=mixV(R.a[0],h,u);R.d=turnV(R.a[1],d,u);return[R.h,R.d]}
function posing(p,dir,fwd,feet,walking){const now=cut?clock:S.time+between(),[k,to,T]=wantPose(p,dir,fwd),free=stowed(1),brace=to.brace,h=D.arms[0].type;if(walking)to.ft=null;
 // the other hand: on the weapon, or wherever the pose puts it. A weapon of its own takes it away
 if(to.l===undefined&&free&&HOLD[h]!==undefined)to.l=null;const B2=second(),c2=B2&&!handsOnly()?carried(k,to,B2,dir,fwd):null,l=c2?c2[0]:to.l===null?to.g.map((c,i)=>c+to.d[i]*(brace?BRACE[h]??HOLD[h]:HOLD[h]??6)):to.l||[4,-9,-6];
 const t={g:to.g,d:to.d,l,ld:unit(c2?c2[1]:[-.6,-.5,-.6]),b:[to.tw,to.ln,to.cr],ft:to.ft||feet,spin:to.spin||0,hot:to.hot,tk:to.tk||0,k},leg=to.ft?k:'legs';
 let R=rigNow;const dt=R?now-R.now:0;if(!R||dt<0||dt>.3)R=rigNow={k,leg,t:9,u:9,T:0,a:t,q:t.ft,on:t};R.now=now;
 if(k!==R.k){R.k=k;R.a=R.on;R.t=0;R.T=T}if(leg!==R.leg){R.leg=leg;R.q=R.on.ft;R.u=0}R.t+=dt;R.u+=dt;
 const u=R.T?ease(R.t/R.T,0,1):1,v=ease(R.u/.11,0,1),a=R.a;return R.on={...t,g:mixV(a.g,t.g,u),d:turnV(a.d,t.d,u),l:mixV(a.l,t.l,u),ld:turnV(a.ld||t.ld,t.ld,u),b:mixV(a.b,t.b,u),tk:mix(a.tk||0,t.tk,u),ft:mixV(R.q,t.ft,v),legs:!to.ft&&v>=1,done:u>=1}} // legs = the feet are back under the walk
// the body frame that goes with a pose, as a short code for mechs.js: crouch, lean, shoulders, then the feet
function bodyCode(P,V,walking){const s=V.dir===2&&V.hs<0,f=s?[P.ft[1],P.ft[0],P.ft[3],P.ft[2]]:P.ft;return'b'+[round(P.b[2]*2),round(P.b[1]*2),round(P.b[0]*(s?-6:6)),...(walking?[]:f.map(round))].join('.')}
