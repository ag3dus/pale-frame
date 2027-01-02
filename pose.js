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
// a short straight one, from the shoulder to the floor
MOVES.chop=[[0,-3,8,-6,150,30,.4,-.5,1,-4,4],[.42,-4,6,5,132,14,.8,-2.2,.7,-5,5],[.7,-5,5,8,150,10,.85,-3,.4,-6,5,.5],[.87,4,5,6,88,9,.25,.4,1.5,-1,3,3],[1,14,3,-3,4,8,-.2,3.4,3,6,0,1],
  [1.1,13,3,-9,-26,10,-.35,4.6,4.2,8,-4],[1.24,12,3,-10,-36,12,-.4,4.8,4.2,8,-6,0,1],[1.5,12,3,-10,-36,14,-.35,4.2,3.8,8,-6,0,1],[1.78,9,4,-9,-26,20,-.1,2.4,2.6,7,-5],[2,6,5,-9,-12,30,.1,1,1.6,5,-4]];
 // up from the floor and over your head, onto the toes
MOVES.rise=[[0,6,5,-9,-12,30,.1,1,1.6,5,-4],[.4,1,6,-12,-58,20,.5,.6,4.2,-4,5],[.72,-3,6,-12,-100,16,.7,.4,5.4,-5,5],[.88,6,5,-9,-52,14,.2,1.6,3.6,-1,3,2],[1,13,3,0,6,12,-.1,2,1.6,5,0,1],
  [1.1,10,3,9,62,12,-.2,.4,-.4,6,-2],[1.22,5,3,13,104,12,-.15,-1.4,-1,6,-4,1,1],[1.46,3,3,14,122,14,-.1,-1.8,-.7,6,-5,1],[1.78,0,5,9,128,20,.2,-1,.4,4,-4],[2,-3,8,1,132,32,.5,-.5,1,-4,4]];
 // level, at the height of a neck, right across
MOVES.flat=[[0,-3,8,3,124,60,.8,-.5,1,-5,5],[.4,-7,10,5,146,78,1.25,-2.2,1.8,-6,5],[.72,-9,9,6,162,84,1.5,-3,2.2,-7,5],[.87,1,11,6,98,86,.9,-.4,2.6,-2,3,3],[1,14,2,5,4,87,-.15,3.2,3.2,7,0,1],
  [1.1,11,-7,4,-66,87,-.8,4.6,3.8,9,-4],[1.24,5,-10,3,-116,86,-1.25,5,3.8,9,-6,0,2],[1.5,2,-10,1,-142,82,-1.35,4.4,3.4,9,-7,0,2],[1.78,2,-9,-3,-142,70,-1.15,3.2,2.6,8,-6,0,1],[2,5,-7,-7,-125,48,-.6,1,1.2,6,-4]];
 // both arms wide open, then shut on whatever stands in between. Each hand mirrors the other
MOVES.shear=[[0,-2,9,-4,112,80,.3,-.5,1,-4,4],[.42,-5,12,3,128,84,.2,-2.4,1.6,-5,5],[.73,-6,13,4,146,86,.1,-3.4,1.8,-6,5],[.87,3,13,4,92,87,0,0,2.2,-1,3,3],[1,14,5,3,22,88,0,3.6,3,7,0,1],
  [1.09,14,1,2,-16,88,0,4.6,3.6,9,-4],[1.22,13,-1,1,-34,86,0,4.8,3.6,9,-6,0,2],[1.5,13,-1,0,-36,84,0,4.4,3.4,9,-6,0,2],[1.78,9,3,-4,-10,70,0,2.6,2.4,7,-5,0,1],[2,4,7,-8,40,50,0,.5,1.2,5,-4]];
 // the scythe: knees bent, low and wide, like grass
MOVES.reap=[[0,-3,8,-6,140,70,.5,-.5,1.4,-4,4],[.42,-7,10,-6,142,78,1.2,-1.6,3,-6,5],[.73,-8,10,-6,158,82,1.45,-2.2,3.6,-7,5],[.87,2,10,-7,100,83,.85,.4,3.8,-2,3,2],[1,13,3,-7,8,84,-.1,2.8,4.2,6,0,1],
  [1.1,11,-5,-7,-58,84,-.7,3.8,4.4,8,-3],[1.24,6,-9,-7,-104,82,-1.1,4.2,4.2,8,-6,0,1],[1.5,3,-9,-7,-128,78,-1.2,3.8,3.8,8,-7,0,2],[1.78,3,-8,-7,-130,66,-1.05,2.8,2.8,8,-6,0,1],[2,5,-7,-7,-122,50,-.6,1,1.2,6,-4]];
 // twice round with it at arm's length
MOVES.mow=[[0,-3,8,-2,124,60,.8,-.5,1,-5,5],[.3,-5,9,-3,136,76,1.25,-1.5,3.4,-6,5,0,0,-26],[.42,-3,10,-4,126,82,1.2,-1,3.8,-5,4],[.56,8,9,-4,92,84,.7,.5,3.4,2,1,2,0,150],[.7,11,8,-4,76,85,.5,1,3.2,1,2,0,2,330],[.85,12,6,-4,62,86,.4,1.5,3.4,3,-1,2,0,530],[1,14,2,-5,6,86,-.1,3.4,4.2,7,-2,0,0,712],
  [1.1,11,-6,-6,-62,82,-.75,4.8,4.8,9,-6,0,1,720],[1.26,6,-9,-7,-116,78,-1.15,5.2,5,10,-8,0,2,720],[1.52,3,-9,-7,-138,74,-1.25,4.8,4.8,10,-8,0,2,720],[1.78,3,-9,-7,-140,68,-1.1,3.8,3.4,10,-7,0,2,720],[2,5,-7,-7,-125,50,-.6,1,1.4,6,-4,0,0,720]];
 // reach out past them, then haul it in
MOVES.hook=[[0,-3,8,-4,110,60,.5,-.5,1.2,-4,4],[.4,-5,9,4,78,60,1,-2,1.8,-6,5],[.66,-2,9,6,50,50,.9,-1,1.6,-5,5],[.86,13,4,2,6,30,-.3,4,2.6,6,-3,2],[1,15,3,-2,0,20,-.6,5,3.4,8,-5],
  [1.14,9,4,-5,2,16,-.1,2.4,3.6,8,-5],[1.34,-3,7,-6,4,14,.8,-2.8,3.6,7,-5],[1.56,-6,8,-6,4,14,1,-3.6,3.4,7,-5],[1.8,-4,8,-5,20,20,.7,-2,2.2,5,-5],[2,-3,8,-4,60,40,.5,-.5,1.4,4,-4]];
const THRUST={stab:1,pierce:1,lunge:1,hook:1},ROUND={spin:1,mow:1}; // straight through, all the way round. Everything else is a cut
const UPWARD={sweep:1,rise:1}; // these go the other way, so the edge faces the other way too
// where the other hand takes hold, along the weapon from the main hand. And where it braces when you block
const HOLD={blade:-5,hammer:-4,spear:9,cutter:4.5,scythe:-9,twinscythe:-9,longscythe:-9},BRACE={blade:17,hammer:10,spear:15,cutter:13,scythe:14,twinscythe:13,longscythe:14};
// at rest a weapon hangs low from one hand, its head trailing by the heels. One entry for each view: front, back, side
const LOW=[[[.4,7.4,-12.6],[0,.9,-.44]],[[.4,7.4,-13],[-.1,.87,-.5]],[[-4,8,-9],[-.88,.1,-.46]]];
const LOWARM=[[[-2,11.4,-10],[-.3,.5,-.8]],[[1.4,11.7,-10],[.18,.58,-.79]]]; // the same for an arm that is the weapon: elbows out, the blades held clear of the legs
const unit=v=>{const n=hypot(...v)||1;return v.map(c=>c/n)};
// single poses: hand, weapon, shoulders, lean, crouch, feet, other hand (left out = on the weapon)
const HOLDS={
 raise:{g:[10,3,-6],d:unit([.5,-.72,-.4]),tw:.35,ln:-.6,cr:4,ft:[-6,5,0,0]},
 meet:{g:[13,0,-1],d:unit([.93,-.1,.34]),tw:-.15,ln:1.5,cr:3.6,ft:[-6,5,0,0]},
 wide:{g:[0,13,6],d:unit([-.42,.55,.72]),tw:1.3,ln:-3,cr:.4,ft:[-7,6,0,0],l:[7,-13,-2]},
 guard:{g:[9,6,-4],d:unit([.25,-.86,.44]),tw:.45,ln:.8,cr:2.8,ft:[-5,5,0,0]},
 cast:{g:[2,9,-7],d:unit([-.3,.7,-.6]),tw:.8,ln:-1,cr:2.4,ft:[-5,6,0,0],l:[13,-4,1]},
 hurt:{g:[-3,10,-5],d:unit([-.6,.6,-.5]),tw:.6,ln:-3.8,cr:1.6,ft:[-4,3,0,1],l:[-2,-11,-5]}};
// A dose. The free hand: when, forward, side, up | shoulders, lean, crouch | feet. Down to the hip for it, out wide, then through your own chest plate, and the empty goes over the shoulder
const DOSE=[[0,2,-7,-9,0,0,1,-3,3],[.14,-3,-7,-11,-.3,.8,2.4,-4,4],[.36,8,-13,4,-.85,-2.4,.4,-5,5],[.55,9,-13.5,6,-1.05,-3.4,0,-6,5,0,.6],[.65,5,-1.6,-1,.6,3.4,4.6,-4,6],[.7,4.4,-1.2,-1.8,.7,4.4,5.4,-4,6],[.82,4.4,-1.2,-1.4,.55,3.4,4.8,-4,6],[.9,9,-14,3,-.8,-3,.2,-5,5],[1,3,-9,-9,0,0,.6,-3,3]];
const doseU=p=>1-max(0,p.kt-between())/PACE.kit,DOSE_IN=.65,DOSE_OUT=.9; // when it goes in, and when the hand is empty again
// the same with nothing in your hands: the forearms do the work
const BAREHOLDS={...HOLDS,raise:{...HOLDS.raise,g:[8,4,4],l:[9,-4,4]},meet:{...HOLDS.meet,g:[13,1,5],l:[12,-3,4]},guard:{...HOLDS.guard,g:[8,3,3],l:[10,-3,3]}};
// a weapon in each hand: they cross to parry and to block. The second hand mirrors the first unless it is told otherwise (l, ld)
const flip3=v=>[v[0],-v[1],v[2]];
const PAIRHOLDS={...HOLDS,raise:{...HOLDS.raise,g:[10,4,-9],d:unit([.35,-.5,.8])},meet:{...HOLDS.meet,g:[13,3,-5],d:unit([.55,-.45,.7])},guard:{...HOLDS.guard,g:[9,5,-9],d:unit([.3,-.55,.78])}};
// how the second weapon is carried while it waits. from the front or behind, then from the side
const CARRY={low:[[.6,-7.8,-12.2],[.1,-.36,-.93]],lowSide:[[5,-6,-10],[.7,-.1,-.7]],back:[[-5,-8,-7],[-.9,-.22,-.36]],front:[[8,-6,-5],[.93,-.2,.3]],idle:[[-3,-9,-6],[-.62,-.45,-.64]]};
// ---- filling in: a smooth curve through the keys that never overshoots ----
const KEYN=14,SLOPES={};
function slopesOf(K,N){for(const r of K)while(r.length<N)r.push(0);return K.map((r,i)=>r.map((_,c)=>{if(!i||i===K.length-1)return 0;const a=(r[c]-K[i-1][c])/(r[0]-K[i-1][0]),b=(K[i+1][c]-r[c])/(K[i+1][0]-r[0]);return a*b<=0?0:2*a*b/(a+b)}))}
for(const k in MOVES)SLOPES[k]=slopesOf(MOVES[k],KEYN);const DOSES=slopesOf(DOSE,11);
const dirOf=(a,b)=>{a*=PI/180;b*=PI/180;return[cos(a),sin(a)*sin(b),sin(a)*cos(b)]};
function curveAt(K,M,t){let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const A=K[i],B=K[i+1],h=B[0]-A[0],s=clamp((t-A[0])/h,0,1),q=s*s,c=q*s,v=[];for(let n=1;n<A.length;n++)v.push((2*c-3*q+1)*A[n]+(c-2*q+s)*h*M[i][n]+(3*q-2*c)*B[n]+(c-q)*h*M[i+1][n]);return v}
// e = which way the edge faces: the way the weapon travels
function keyAt(k,t,fan=0){const v=curveAt(MOVES[k],SLOPES[k],t),a=(v[3]+fan)*PI/180,b=v[4]*PI/180,o=UPWARD[k]?-1:1;
 return{g:[v[0],v[1],v[2]],d:dirOf(v[3]+fan,v[4]),e:k==='hook'?[0,-.6,-.8]:[o*sin(a),-o*cos(a)*sin(b),-o*cos(a)*cos(b)],tw:v[5],ln:v[6],cr:v[7],ft:[v[8],v[9],v[10],v[11]],spin:v[12]*PI/180}}
const mixV=(a,b,u)=>u===1?b.slice():a.map((v,i)=>v+(b[i]-v)*u);
// A pose is blended out of the one before it, so a single broken number would stay in it for good, and a leg at no height is not drawn at all. Nothing gets in that is not a number
const sound_=(v,w)=>v.every(Number.isFinite)?v:v.map((n,i)=>Number.isFinite(n)?n:Number.isFinite(w?.[i])?w[i]:0),FEET0=[0,0,0,0];
function whole(t,w){for(const k of['g','d','e','l','ld','b'])if(t[k])t[k]=sound_(t[k],w?.[k]);t.ft=sound_(FEET0.map((_,i)=>t.ft[i]),FEET0);if(!Number.isFinite(t.tk||0))t.tk=0;return t}
// from one direction to another, the short way round. Straight opposites go out past the weapon side
// (straight up against straight down has no weapon side to go past: then it goes out sideways, and it never halves more than 6 times)
const dotV=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function turnV(a,b,u,d=0){let c=dotV(a,b);if(c>.999)return b;if(c<-.94&&d<6){let m=unit([a[0]+b[0],a[1]+b[1]+1,a[2]+b[2]]);if(!(abs(dotV(m,a))<.99&&abs(dotV(m,b))<.99))m=unit([a[0]+b[0]+1,a[1]+b[1],a[2]+b[2]]);return u<.5?turnV(a,m,u*2,d+1):turnV(m,b,u*2-1,d+1)}const w=Math.acos(clamp(c,-1,1)),s=sin(w);if(!(s>1e-4))return u<.5?a:b;return mixV(a.map(v=>v*sin((1-u)*w)/s),b.map(v=>v*sin(u*w)/s),.5).map(v=>v*2)}

// ---- the view: how the body is drawn, and where a point in body space lands on the screen ----
// hs = which hand is nearer to you from the side, M = -1 when the whole machine is mirrored (it aims left with its weapon still nearest to you)
// y = the heading it is really drawn at, r = how far that is from the nearest of the four pictures, mu = which side the weapon is on (between 1 and -1 while it changes over)
const mirrored=q=>abs(cos(q))>.5&&cos(q)<0?-1:1;
function viewOf(q,spin=0,mu){const M=mirrored(q),n=round(spin/(PI/2)),a=q-M*n*PI/2,dir=facing(a),left=dir===2&&cos(a)<0;return{q:a,dir,M,r:spin-n*PI/2,flip:dir===2?left:M<0,m:left?-1:1,hs:dir===2?(left?-1:1)*M:1,y:q-M*spin,mu:mu??M}}
// A pose is written for the issue rig. V.s = how much bigger or smaller you are now; k = 1 for directions, which have no size
let RS=1;
const viewMe=(q,spin,mu)=>{const V=viewOf(q,spin,mu);V.s=RS;return V};
function see3(V,v,k=V.s||1){const c=cos(V.y),n=sin(V.y),x=v[0]*k,s=v[1]*V.mu*k,d=x*n+s*c;return[x*c-s*n,(.3+.5*n*n)*d-v[2]*k,d]}
// the shoulders as the picture needs them: what the pose asks for, plus whatever is left of the turn
const twist=(V,tw)=>V.dir===2?V.hs*(tw-V.r)+CHEST*(cos(2*V.r)-1):tw-V.r;
// both shoulders once the chest has turned, measured from its middle: the weapon side, then the other
const CHEST=.85; // from the side you really see a three-quarter view
const shoulders=(dir,tw,W)=>{const K=tw+(dir===2?CHEST:0),s=sin(K),c=cos(K);if(dir===2){const y=(c-.66)*W*.3;return[[-W*s,y],[W*s,-y]]}const d=dir?1:-1;return[[d*W*c,d*W*s*.5],[-d*W*c,-d*W*s*.5]]};
function anchorsAt(V,K,W){const k=V.dir===2?V.m:V.M,l=shoulders(V.dir,K,W).map(([x,y])=>[x*k,y]);return V.dir===2&&V.hs<0?[l[1],l[0]]:l} // K = the turn as twist() gives it, which is what the body code carries
// where the elbow has to be. Two bones; the joint hangs down and out, and swings in front when the arm reaches across
const BONE=[7,7.8];
const bend=(s0,H,P,z)=>{const A=BONE[0]*z,B=BONE[1]*z,v=H.map((c,n)=>c-s0[n]),L=hypot(...v)||1,n=v.map(c=>c/L),d=min(L,(A+B)*.995),a=L>d?L*A/(A+B):(A*A-B*B+d*d)/(2*d),h=L>d?0:sqrt(max(0,A*A-a*a)),k=P[0]*n[0]+P[1]*n[1]+P[2]*n[2],o=unit(P.map((c,j)=>c-k*n[j]));return s0.map((c,j)=>c+n[j]*a+o[j]*h)};
function elbow(V,tw,W,H,i,tk=0,z=1+(W-6)*.07){const K=tw+(V.dir===2?CHEST*V.hs:0),sd=i?-1:1,s0=[-sd*W*sin(K),sd*W*cos(K),0],v=H.map((c,n)=>c-s0[n]),L=hypot(...v)||1,n=v.map(c=>c/L);
 const x=clamp(.3-H[1]*sd/6,0,1),q=V.dir===2?0:clamp(abs(H[0]-.6)/4.6,0,1),T_=V.dir===2||tk<1?[n[2],sd*.1,-n[0]]:[mix(-.8,-.5,q),sd*mix(.2,.62,q),mix(-.5,-.3,q)];return bend(s0,H,[mix(mix(-.45,.5,x),T_[0],tk),mix(sd*mix(.75,.35,x),T_[1],tk),mix(-.62,T_[2],tk)],z)}
// The back pair is the same arm again. Its shoulders sit behind the front ones, a little wider and a little higher, and whatever the front pair does it can do from there.
// At rest the hands hang behind the hips and what they hold fans out past the front pair, clear of the body, like a hand of cards.
// REST = seen from the front, from behind, from the side: where the hand is (sideways from its own shoulder) and which way the weapon points
const REST=[[[-4,2.4,-9.4],[-.2,.8,-.56]],[[-4,2.4,-9.4],[-.2,.8,-.56]],[[-7,1.4,-6.4],[-.96,.05,-.28]]];
const FANLOW=W=>[[-1,W+2.4,-10.8],unit([-.26,.56,-.78])],fanned=()=>D.arms.some(A=>A.i>1&&A.type!=='claw'&&A.type!=='fist');
// An arm that is the weapon can't bend its wrist, so the whole forearm swings out further to clear the one in front of it
const RESTARM=[[[-4,4.6,-6.6],[-.1,.94,-.32]],[[-4,4.8,-6.4],[-.08,.95,-.3]],[[-7.6,1.4,-3.8],[-.99,0,.04]]];
const lowArm=dir=>dir===1&&fanned()?[[-1,10.4,-11.6],[-.12,.42,-.9]]:LOWARM[dir];
// with nothing in them they just hang there, a little behind and outside the other two
const RESTBARE=[[[-3,3.6,-11.8],[-.1,.2,-.97]],[[-3,3.6,-11.8],[-.1,.2,-.97]],[[-8.4,1.2,-9.4],[-.35,0,-.94]]];
// hung from the outrigger they are out at your sides, so they hang straight down
const RESTOUT={arm:[[[-2.5,4.4,-8.4],[-.1,.85,-.52]],[[-2.5,4.4,-8.4],[-.1,.82,-.57]],[[-7.2,1.2,-5],[-.96,.03,-.26]]],bare:[[[-1.6,1.8,-13.2],[0,.08,-1]],[[-1.6,1.8,-13.2],[0,.08,-1]],[[-5.4,1,-12],[-.25,0,-.97]]],held:[[[-2,2.5,-11],[-.15,.8,-.58]],[[-2,2.6,-10.8],[-.15,.84,-.53]],[[-6.4,1,-8.4],[-.94,.05,-.33]]]};
function restOf(dir,s,tw,fwd,W,A){const[h,d]=(BACK===MOUNTS.yoke?RESTOUT[A.w.built?'arm':A.type==='claw'?'bare':'held']:A.w.built?RESTARM:A.type==='claw'?RESTBARE:REST)[dir],c=cos(tw*.8),n=sin(tw*.8),turn=v=>[v[0]*c-v[1]*n,v[0]*n+v[1]*c,v[2]];return[turn([h[0]-s*fwd*1.1,s*(W+BACK.at[dir][1]+h[1]),h[2]]),turn(unit([d[0],d[1]*s,d[2]]))]}
// Two ways to carry it: bolted straight to your shoulder blades, or hung from an outrigger (yoke.js). at = its shoulders seen from the front, from behind, from the side (forward, out from the front ones, up),
// hand = how far its hands stay clear of the front pair's in a swing, turn = how far round it is when you are seen from the side
const MOUNTS={bare:{at:[[-3.4,1.8,1.6],[-3.4,1.8,1.6],[-3.4,1.8,1.6]],hand:[-2.7,1.6,2.4],turn:CHEST},yoke:{at:[[-2.5,5.8,2.6],[-2.5,5.8,5],[-4.5,5.8,4]],hand:[-2,4,2.6],turn:.45}};
let BACK=MOUNTS.bare;const FAN={spin:34,mow:34},backHand=(v,s)=>[v[0]+BACK.hand[0],v[1]+s*BACK.hand[1],v[2]+BACK.hand[2]];
function backArm(V,tw,W,v,s){const K=tw+(V.dir===2?BACK.turn*V.hs:0),c=cos(K),n=sin(K),a=BACK.at[V.dir],w=s*(W+a[1]),S0=[a[0]*c-w*n,a[0]*n+w*c,a[2]],r=clamp((-3-v[0])/2.5,0,1)*clamp(-v[2]/5,0,1),x=clamp(.3-v[1]*s/6,0,1);
 return[S0,bend(S0,v,[mix(mix(-.45,.5,x),V.dir===2?-1:-.4,r),s*mix(mix(.75,.35,x),V.dir===2?.5:1,r),mix(-.62,.1,r)],1+(W-6)*.07)]}

// An arm that ends in a weapon has no wrist to bend: the forearm and what grows out of it are one straight piece.
// Given where a hand would be and where its weapon would point, this is the closest such an arm can come: [where the forearm ends, which way it points, the elbow]
function stiff(s0,e,g,d,z){const A=BONE[0]*z*1.08,B=BONE[1]*z,n=turnV(unit(d),unit(g.map((c,j)=>c-e[j])),.3),w=g.map((c,j)=>c-n[j]*B-s0[j]),k=min(1,A/(hypot(...w)||1)),E=s0.map((c,j)=>c+w[j]*k);return[E.map((c,j)=>c+n[j]*B),n,E]}
function stiffArm(V,tw,W,i,g,d,tk=0,z=1+(W-6)*.07){if(i>1){const[s0,e]=backArm(V,tw,W,g,i&1?-1:1);return stiff(s0,e,g,d,z)}
 const K=tw+(V.dir===2?CHEST*V.hs:0),sd=i?-1:1;return stiff([-sd*W*sin(K),sd*W*cos(K),0],elbow(V,tw,W,g,i,tk,z),g,d,z)}

// Turning: how far the drawn body still has to go. Half turns go round by the front, so you see its face, and a quarter takes about a tenth of a second.
const TURNS=32;let turn_={q:null,left:0,lv:0,mu:1,mv:0,now:0};
function turning(q,now,t=turn_){const M=mirrored(q),dt=t.q===null?-1:now-t.now;t.now=now;if(dt<0||dt>.3){Object.assign(t,{q,left:0,lv:0,mu:M,mv:0});return t}
 if(q!==t.q){let d=angDiff(q,t.q);if(abs(d)>3)d=abs(cos(q))>.5?cos(t.q)>0?PI:-PI:sin(t.q)>0?-PI:PI;t.left+=d;if(abs(t.left)>4)t.left-=Math.sign(t.left)*PI*2;t.q=q}
 const e=Math.exp(-TURNS*dt),soft=(x,v)=>{const a=(v+TURNS*x)*dt;return[(x+a)*e,(v-TURNS*a)*e]};[t.left,t.lv]=soft(t.left,t.lv);const[m,v]=soft(t.mu-M,t.mv);t.mu=M+m;t.mv=v;if(abs(t.left)<.01&&abs(t.lv)<.5)t.left=t.lv=0;return t}

// ---- what the rig wants to be doing: [name, pose, seconds to get there] ----
const hitOf=(A,p=S.p)=>p.pw&&A===D.lead?POWER.hit:!A.i&&D.set==='fist'&&FIST[p.mv]?FIST[p.mv].at/FIST[p.mv].end:A.w.hit,hitAt=(p=S.p)=>hitOf(D.arms[0],p); // how far into its swing a hand lands
const whenOf=(u,h)=>u<h?u/h:1+(u-h)/(1-h);
const swingOf=(p,A)=>(A.i?armState(A.i).lm:p.lm)||'fall';
// An arm other than the main one at a moment of its swing: the mirror image of the other side, or, for a twin cut, right beside it and a hair behind.
// The back pair makes the same cut from its own shoulders, a hair later, its blades fanned out from the front ones like a hand of cards
function otherAt(st,i,t){const twin=st.tw&&i===1,k=st.lm||'fall',back=i>1,q=keyAt(k,twin?max(0,t-.05):back?max(0,t-.06):t,back&&!THRUST[k]?(FAN[k]||15)*(UPWARD[k]?-1:1):0),s=twin?1:i&1?-1:1,f=v=>[v[0],v[1]*s,v[2]];return{g:twin?[q.g[0]-1,q.g[1]-7.5,q.g[2]-1.5]:back?backHand(f(q.g),s):f(q.g),d:f(q.d),e:f(q.e),s}}
// the square-on vector nearest to the one you ask for: which way an edge hangs when nothing is swinging it
const square=(d,w)=>{const k=d[0]*w[0]+d[1]*w[1]+d[2]*w[2],v=w.map((c,i)=>c-k*d[i]);return hypot(...v)<.05?[0,1,0]:unit(v)};
// The edge of a melee weapon on the screen at one moment of its swing: grip x, y, angle, length. It is worked out from the same pose the picture uses, so whatever you see it pass through is hit.
// A scythe has two edges to follow, the shaft and the blade across its end: b = where that one points
function edgeAt(p,A,st,t){const o=MECH.hero,Q=keyAt(D.arms[0].w.kind==='gun'?swingOf(p,A):swingOf(p,D.arms[0]),t),q=A.i?otherAt(st,A.i,t):Q,V=viewMe(quad(p.face,heroQ),Q.spin),z=skel('hero',V.dir,bodyCode({b:[Q.tw,Q.ln,Q.cr],ft:Q.ft},V,false)),[G_,N_]=A.w.built?stiffArm(V,Q.tw,o.W/RS,A.i,q.g,q.d):[q.g,q.d],d=see3(V,N_,1),h=see3(V,G_),e=see3(V,q.e,1);
 return[p.x+z.U*(V.dir===2?V.m:1)+h[0],p.y+10-z.h+z.top+h[1],atan2(d[1],d[0]),(TIP[A.type]||26)*clamp(hypot(d[0],d[1]),.22,1),A.w.scy?e:null]}
// the body of a machine as it stands on the screen: half its width, its top and its feet
const bodyBox=e=>{if(e.box)return e.box;if(!man(e))return beastBox(e);const f=FOES[e.k],o=mechOf(e),z=f.fly?f.boss?10:15:0;return[max(5.5,o.W*.8),f.r-6-o.ll-o.th-o.hh+sinkOf(e)-z,f.r-1-z]};
function cutsThrough(p,A,st,e,a,b){const[w,y0,y1]=bodyBox(e);if(gapTo(e,p)>75)return false;for(let t=b;;t=max(a,t-.03)){const[x,y,A_,L,B]=edgeAt(p,A,st,t);const at_=(X,Y)=>abs(X-e.x)<w&&Y-e.y>y0&&Y-e.y<y1;for(let l=5;l<=L;l+=3)if(at_(x+cos(A_)*l,y+sin(A_)*l))return true;if(B)for(let l=3;l<=SCY[A.type].L;l+=3)if(at_(x+cos(A_)*L+B[0]*l,y+sin(A_)*L+B[1]*l))return true;if(t<=a)return false}}
const second=()=>D.arms.find(A=>A.i===1); // the weapon in your other hand, if it holds one
const stowed=i=>!(armState(i).act>0)&&!(i===1&&second()); // is that hand free to help the main one?
const risen=(w,u)=>ease((u-w.hit)*w.swing,-.006,.045); // how far the recoil has built up. It starts as the round leaves
function gunPose(w,u,s=1){if(w.built)return armAim(w,u,s);const pre=w.charge&&u>=0&&u<w.hit?u/w.hit:0,v=u<w.hit?-1:(u-w.hit)/(1-w.hit),k=v<0?0:risen(w,u)*(1-ease(v,.06,w.rec>60?.55:.7)),b=min(8,2+w.rec*.045)*k,j=pre?sin(mine*70)*pre*.5:0;return{g:[6-b+pre*1.5,5*s,-8+b*.3+j],d:dirOf(min(13,.13*w.rec)*k,0),tw:.35+.2*k-.12*pre,ln:-min(3,w.rec*.02)*k+2.2*pre,cr:.6+.8*k+2.4*pre,ft:pre?[-6,5,0,0]:[-3,3,0,0]}}
// A gun points where it shoots. While its hand is firing, the barrel swings off the quarter it is carried in and onto the spot you aim at, and it drops back when you stop.
// From the side the arm goes up or down, from the front and behind it goes left or right. on = how far it has come round, a = the angle from the quarter to the spot, kick = the barrel's own jump
const gunUp=[0,1,2,3].map(()=>({on:0,a:0,kick:0,far:90}));
// the spot your front guns are on, in pixels of the stage as you see it
function aimSpot(p){const L=aimLock();if(L&&hypot(L.e.x-p.x,L.e.y-p.y)>5){const m=meetAt(L.e,p.x,p.y,frontGun()?.w.v);return[m[0],m[1]-L.z]}if(aim.on){const x=aim.x+cam.x,y=aim.y+cam.y;return[x,y+(solid(floor(x/T),floor(y/T))?0:AIMZ)-GUNZ]}return[p.x+cos(p.face)*130,p.y-GUNZ+sin(p.face)*130]}
const towards=(p,o)=>{const s=aimSpot(p),q=heroQ??p.face;return q+clamp(angDiff(atan2(s[1]-p.y-o[1],s[0]-p.x-o[0]),q),-1.25,1.25)};
function levelGuns(p,q){const spot_=aimSpot(p);for(const u of gunUp)u.use=false;for(const A of D.arms){if(A.w.kind!=='gun')continue;const u=gunUp[A.i],st=armState(A.i),m=muz[A.i]||[0,-GUNZ],on=!onShow&&!cut&&!rip&&(st.sw>=0||st.act>0);u.use=true;let b=st.face??p.face;
  if(A.i<2){const x=spot_[0]-p.x-m[0],y=spot_[1]-p.y-m[1],d=hypot(x,y);u.far=d;b=p.face+angDiff(atan2(y,x),p.face)*clamp((d-20)/30,0,1)}const Q=A.i<2?q:quad(b,st.q),a=clamp(angDiff(b,Q),-1.25,1.25);if(u.q!==undefined&&u.q!==Q)u.a+=angDiff(u.q,Q);u.q=Q;
  u.a=u.on<.05?a:u.a+angDiff(a,u.a)*min(1,cutDt*40);u.on+=((on?1:0)-u.on)*min(1,cutDt*(on?32:9));if(onShow)u.on=0}for(const u of gunUp)if(!u.use)u.on=0}
// the pose of a gun with that worked into it. Machines use it as well. dir = which side of you is seen, m = -1 facing left
function levelled(o,u,dir,m,built){const a=u.a*u.on,[x,s,z]=o.g,[f,w,h]=o.d;u.kick=atan2(h,hypot(f,w));if(abs(a)<.01)return o;
 if(dir===2){const b=a*m,S_=sin(b),C_=cos(b);return{...o,g:built?[x*C_+z*S_,s,z*C_-x*S_]:[x+.8*abs(S_),s,z-(S_<0?4.6:1.2)*S_],d:[f*C_+h*S_,w,h*C_-f*S_],ln:(o.ln||0)+1.3*S_}}
 const n=dir?-1:1,b=n*PI/2+a,v=unit([sin(b)*n/.8,-n*cos(b),0]),l=hypot(f,w);return{...o,g:built?[x*v[0],s+x*v[1],z]:[x*v[0],s+x*.75*v[1],z],d:unit([v[0]*l,v[1]*l,h]),tw:(o.tw||0)+v[1]*.4}}
let upN=0;const armUp=on=>upN+=((on||S.p.act>0?1:0)-upN)*min(1,cutDt*(on||S.p.act>0?26:8));
// up = how far the arm has come up to shoot, 0 at your side, 1 straight out
function armAim(w,u,s=1,up=u>=0?1:0,W=MECH.hero.W/RS){const k=u<w.hit?0:risen(w,u)*(1-ease((u-w.hit)/(1-w.hit),.06,.6)),b=min(5,1.5+w.rec*.045)*k;return{g:mixV([6.4,(W-.5)*s,-7.6],[14.4-b,(W-1.8)*s,-1.6+b*.5],up),d:dirOf(min(16,.2*w.rec)*k,0),tw:.35-.55*up+.25*k,ln:.4*up-min(2.4,w.rec*.03)*k,cr:.6+.7*k,ft:[-3.6,3.6,0,0]}}
// Empty hands hang at its sides and barely sway. sd = 1 for the weapon side, -1 for the other, k = 1 when that arm is all the way forward.
// Running, they pump against the legs. From the side it is a sprinter's swing: fist up in front, hand down by the thigh behind.
// From the front and behind that swing would fold away to nothing, so there the arms open up: one fist driven in at the chest, the other arm flung out and back, elbows tucked as they pass.
const hang=(dir,sd,k)=>[(dir===2?sd*-4.8:.2)+k*1.7,sd*(dir===2?5.8:MECH.hero.W/RS+1),-14.6];
// seen from the side both arms swing the same arc: fist up and out in front, hand back by the hip behind
const pump=(dir,sd,k)=>{if(dir===2)return[1.4+k*6.2,sd*6,-6.4+(k>0?k*5.6:-k*1.2)-(1-k*k)*.6];const q=abs(k)*(2-abs(k)),W=MECH.hero.W/RS;return mixV([.6,sd*(W+1.4),-9.6],k<0?[-3,sd*(W+3.4),-11]:[4.6,sd*(W-1.6),-3.4],q)};
function wantPose(p,dir,fwd){const A=D.arms[0],w=A.w,gun=w.kind==='gun',F=handsOnly(),B2=second(),pair=!!B2&&!gun&&B2.w.kind!=='gun',H_=F?BAREHOLDS:pair?PAIRHOLDS:HOLDS,down_=t=>F?punchAt('slam',t):keyAt('slam',t),lo=w.built&&dir!==2?lowArm(dir):LOW[dir],low={g:lo[0].slice(),d:lo[1],tw:0,ln:0,cr:0,ft:null,l:dir===2?[4+fwd*5,-8+max(0,fwd)*2,-14+fwd*fwd*1.5]:hang(dir,-1,fwd*1.6),tk:dir===2?0:.8};low.g[0]-=fwd*2;if(dir!==2)low.g[1]+=MECH.hero.W/RS-6;else if(bladed(A))[low.g,low.d]=behindMe(1,-fwd,0);const bare_=A.type==='claw';if(bare_)Object.assign(low,{g:hang(dir,1,-fwd),d:[.1,0,-1],tk:.7});else if(dir!==2&&!w.built&&!gun&&fanned()){const[h,d]=FANLOW(MECH.hero.W/RS);Object.assign(low,{g:[h[0]-fwd*2,h[1],h[2]],d})}else if(pair&&dir!==2&&!w.built)Object.assign(low,{g:[.6-fwd*2,MECH.hero.W/RS+1.8,-12.2],d:unit([.1,.36,-.93])});if(F)Object.assign(low,{g:hang(dir,1,-fwd),l:hang(dir,-1,fwd),d:[1,0,0],tk:.7});
 if(cut){const a=cut.last>0?cut.last-cut.t:9;if(F)return a<.4?['cut'+cut.n,punchAt(cut.n%2?'hay':'hook',min(1.4,.94+a*3.4)),.03]:['poise',GUARDUP,.2];return a<.4?['cut'+cut.n,keyAt(cut.n%2?'fall':'sweep',min(1.4,.94+a*3.4)),.03]:['poise',keyAt(cut.n%2?'sweep':'fall',.62),.2]}
 if(doing)return doPose(dir,fwd);
 if(p.pf>0){const u=1-max(0,p.pf-between())/PARRY.beat,k=1-(1-clamp(u/.2,0,1))**3,a=H_.meet,b=H_.wide;return['beat',{...b,g:mixV(a.g,b.g,k),d:turnV(a.d,b.d,k),tw:mix(a.tw,b.tw,k),ln:mix(a.ln,b.ln,k),cr:mix(a.cr,b.cr,k),l:k<.15?null:b.l,hot:u<.3},0]}
 if(p.par>0&&PARRY.t-p.par<D.par)return['raise',{...H_.raise,hot:1},.07];
 if(p.gd>0){const k=max(0,p.gh||0)/GUARD.jolt,q=H_.guard;return['guard',{...q,g:[q.g[0]-4*k,q.g[1],q.g[2]+k],...(F?{l:[q.l[0]-4*k,q.l[1],q.l[2]+k]}:{}),ln:q.ln-3*k,cr:q.cr+k,brace:1},.08]}
 if(p.jump>0){const j=1-p.jump/JUMP;return['drop',down_(j<.55?mix(.3,.8,j/.55):mix(.8,1,((j-.55)/.45)**2)),.08]}
 if(F&&p.sw>=0&&FIST[p.mv])return['f'+p.fn,punchAt(poseOf(p.mv),whenOf(p.sw,hitAt(p))),p.cq===2?.05:.08];
 if(p.sw>=0)return gun?['gun',{...levelled(w.built?armAim(w,p.sw,1,armUp(1)):gunPose(w,p.sw),gunUp[0],dir,mirrored(heroQ),w.built),l:p.ct>0&&BOLTC(p)?castPose(p,dir)[1].l:stowed(1)?null:undefined},.06]:['s'+(p.fn||0),keyAt(swingOf(p,A),whenOf(p.sw,hitAt(p))),p.pw?.16:p.cq===2?.08:.1];
 if(p.fx>0)return['hurt',HOLDS.hurt,.05];
 if(p.ct>0)return castPose(p,dir);
 if(p.kt>0){const v=curveAt(DOSE,DOSES,doseU(p));return['kit',{...(dir===2&&!gun?{g:low.g,d:low.d}:{g:[-2,9,-11],d:unit([-.55,.5,-.66])}),l:[v[0],v[1],v[2]],tw:v[3],ln:v[4],cr:v[5],ft:[v[6],v[7],v[8],v[9]]},.07]}
 if(p.lnd>0)return['drop',down_(1+(1-p.lnd/LAND)*.8),0];
 if(gun)return['gun',{...levelled(w.built?armAim(w,-1,1,armUp(0)):gunPose(w,-1),gunUp[0],dir,mirrored(heroQ),w.built),ft:null,tw:0,ln:0,cr:0},.12];
 if(F&&conducts(p))return['conduct',conduct(dir),.2];
 if(F&&(p.cbt>0||p.mv)&&!(p.dash>0))return['stance',{...GUARDUP,g:[5,4,3+sin(mine*5)*.6],l:[9,-4,3+sin(mine*5+.6)*.6]},.13];
 if(p.cbt>0&&!(p.dash>0)&&!(p.run>0))return['s'+(p.fn||0),keyAt(swingOf(p,A),2),.1];
 if(p.dash>0||p.run>0){const u=clamp(fwd/1.3,-1,1),r={...low,l:pump(dir,-1,u),tw:u*(dir===2?-.18:-.36),ln:dir===2?2.4:4.2,cr:dir===2?.6:1,tk:1};return['run',F||A.type==='claw'?{...r,g:pump(dir,1,-u)}:{...r,...(([g,d])=>({g,d}))(!bladed(A)?trailed(dir,fwd):dir===2?behindMe(1,-u,1):swept(1,-fwd)),ln:dir===2?3:2},.12]}
 return['low',low,.28]}
const LAND=.36; // seconds the rig stays down after Drop Hammer lands
// The pose on screen. Whatever it was doing, it moves from there into the next thing: nothing ever jumps.
let rigNow=null;
const planted=p=>p.sw>=0&&D.w.kind!=='gun'&&(q=>q>.2&&q<1.72)(whenOf(p.sw,hitAt(p)))||p.par>0||p.pf>0||p.lnd>0||p.jump>0||p.fx>0||!!cut||!!doing&&doing.k!=='rush'&&doing.k!=='whirl'&&!(doing.k==='flash'&&doing.t<RULES.flash.hit); // the attack is placing the feet, not the walk
// Where the other hand and its weapon go while they wait their turn: down by the leg, out in front at a run (behind, when the main hand holds a gun), crossed with the first to parry and block
const trailed=(dir,fwd)=>dir?[[-5-fwd*1.5,8,-7],unit([-.92,.2,-.3])]:[[-2-fwd*1.2,MECH.hero.W/RS+2,-9.5],unit([-.5,.46,-.74])]; // a weapon held behind you at a run
// Arms that are blades, at a run and seen from the front or from behind: both swept back and out, clear of the legs. sd = 1 for the weapon side, -1 for the other, k = how far forward that arm is
const bladed=A=>A.w.built&&A.w.kind!=='gun',swept=(sd,k)=>[[-5+k*2.2,sd*(MECH.hero.W/RS+4.6),-11.6+k*.4],unit([-.36+k*.1,sd*.42,-.78])];
// The same arms from the side, at a walk and at a run: shoulder to tip is one line going back, never an elbow bent the wrong way, and the two blades stay low and nearly level with each other.
// weapon side, then the other: the elbow (forward of its shoulder, out, up), how far it swings | which way the blade points in degrees (180 = straight back), how much that swings
const BLADES=[[[-2.4,1,-7.1,1.6,214,5],[-1.6,1,-7.3,1.6,222,5]],[[-5.2,1,-5.2,2,202,6],[-4.8,1,-5.6,2,208,6]]];
const behindMe=(sd,k,run)=>{const[f,s,u,m,b,t]=BLADES[run][sd>0?0:1],W=MECH.hero.W/RS,a=(b+k*t)*PI/180,n=unit([cos(a),sd*.05,sin(a)]);return[[-sd*W*sin(CHEST)+f+k*m,sd*(W*cos(CHEST)+s),u].map((c,j)=>c+n[j]*BONE[1]),n]};
function carried(k,to,B,dir,fwd){const g1=D.w.kind==='gun',g2=B.w.kind==='gun';
 if(k==='raise'||k==='guard'||k==='beat'&&!to.l)return g1||g2?[to.l||[6,-7,-7],unit([.6,-.3,.7])]:[flip3(to.g),flip3(to.d)];
 if(k==='beat')return[to.l,unit([-.3,-.6,.74])];if(/^(ct|do)/.test(k))return[to.l||flip3(to.g),to.ld||(to.l?unit([.3,-.35,.9]):flip3(to.d))];if(k==='drop')return[flip3(to.g),flip3(to.d)];
 if(k==='run'||k==='gun'&&(S.p.run>0||S.p.dash>0)){if(bladed(B))return dir===2?behindMe(-1,clamp(fwd*1.15,-1,1),1):swept(-1,fwd);if(D.arms[0].type==='claw'||fanned())return trailed(dir,-fwd).map(flip3);const[h,d]=g1&&!g2?CARRY.back:CARRY.front;return[[h[0]+fwd*1.6,h[1],h[2]],d]}
 if(k==='low'||k==='gun'){if(dir===2&&bladed(B))return behindMe(-1,fwd,0);const own=B.w.built,[h,d]=own?g2?[[1.5,-7.8,-13.4],[.22,-.12,-.97]]:lowArm(dir).map(flip3):g2?[[5,-6,-9],[.72,-.12,-.68]]:dir===2?CARRY.lowSide:fanned()?FANLOW(MECH.hero.W/RS).map(flip3):CARRY.low;return[[h[0]+fwd*1.8,h[1],h[2]],d]}
 return CARRY.idle}
// an extra arm glides into whatever it does next, like the main one
const rigs=[];
function reach(i,k,h,d,T,e=square(unit(d),[-.35,0,-1])){const now=cut?clock:mine+between();d=unit(d);let R=rigs[i];const dt=R?now-R.now:-1;if(!R||dt<0||dt>.3)R=rigs[i]={k,t:9,h,d,e,a:[h,d,e]};R.now=now;if(k!==R.k){R.k=k;R.a=[R.h,R.d,R.e];R.t=0}R.t+=dt>0&&dt<.3?dt:0;const u=ease(R.t/T,0,1);R.h=mixV(R.a[0],h,u);R.d=turnV(R.a[1],d,u);R.e=turnV(R.a[2],e,u);R.o=clamp((R.o||0)+(dt>0?dt:0)*(k==='c'?-7:9),0,1);return[R.h,R.d,R.e,R.o]}
function posing(p,dir,fwd,feet,walking){const now=cut?clock:mine+between(),[k,to,T]=wantPose(p,dir,fwd),free=stowed(1),brace=to.brace,h=D.arms[0].type;if(walking)to.ft=null;
 // the other hand: on the weapon, or wherever the pose puts it. A weapon of its own takes it away
 if(to.l===undefined&&free&&HOLD[h]!==undefined)to.l=null;const B2=second(),c2=B2&&!handsOnly()?carried(k,to,B2,dir,fwd):null,l=c2?c2[0]:to.l===null?to.g.map((c,i)=>c+to.d[i]*(brace?BRACE[h]??HOLD[h]:HOLD[h]??6)):to.l||[4,-9,-6];
 const view=k==='low'||k==='run'||k==='gun'&&!!c2,key_=view?k+dir:k,even=(D.set==='pair'||D.set==='four')&&k==='s'+(p.fn||0)&&!setNow()[p.mv]?.twin?.35:1,t={g:to.g,d:to.d,e:to.e||square(to.d,to.w||[-.35,0,-1]),l,ld:unit(c2?c2[1]:to.ld||[-.6,-.5,-.6]),b:[to.tw*even,to.ln,to.cr],ft:to.ft||feet,spin:to.spin||0,hot:to.hot,tk:to.tk||0,k},leg=to.ft?k:walking?'walk':'stand';
 return glide(rigNow||(rigNow={}),now,key_,k,T,t,leg)}
// Feet that trade places from one pose to the next pass each other, and for a moment two legs would look like one. So the one that comes forward steps over: q = where they were, f = where they go, v = how far along
const stepOver=(q,f,v)=>{const m=mixV(q,f,v);if(v<1&&(q[0]-q[1])*(f[0]-f[1])<0){const i=f[0]>f[1]?0:1,d=abs(m[0]-m[1]),h=max(0,1-d/9)*6.5;m[2+i]=max(m[2+i],h)}return m};
// From wherever the body R was, into pose t: T seconds for the arms and the trunk, a little less for the feet. leg = what is moving the feet: 'walk', 'stand', or the name of a pose that places them itself
function glide(R,now,key_,k,T,t,leg){whole(t,R.on);const dt=R.on?now-R.now:-1;if(dt<0||dt>.3)Object.assign(R,{k,key:key_,leg,t:9,u:9,T:0,a:t,q:t.ft,on:t});R.now=now;
 if(key_!==R.key){R.T=k===R.k?.15:T;R.key=key_;R.k=k;R.a=R.on;R.t=0}if(leg!==R.leg){R.leg=leg;R.q=R.on.ft;R.u=0}if(dt>0&&dt<=.3){R.t+=dt;R.u+=dt}
 const u=R.T?ease(R.t/R.T,0,1):1,v=ease(R.u/.12,0,1),a=R.a;return R.on={...t,g:mixV(a.g,t.g,u),d:turnV(a.d,t.d,u),e:turnV(a.e||t.e,t.e,u),l:mixV(a.l,t.l,u),ld:turnV(a.ld||t.ld,t.ld,u),b:mixV(a.b,t.b,u),tk:mix(a.tk||0,t.tk,u),ft:stepOver(R.q,t.ft,v),legs:(leg==='walk'||leg==='stand')&&v>=1,done:u>=1}} // legs = the feet are back under the walk
// the body frame that goes with a pose, as a short code for mechs.js: crouch, lean, shoulders, then the feet
function bodyCode(P,V,walking){const s=V.dir===2&&V.hs<0,f=s?[P.ft[1],P.ft[0],P.ft[3],P.ft[2]]:P.ft;return'b'+[round(P.b[2]*2),round(P.b[1]*2),round(twist(V,P.b[0])*6),...(walking?[]:f.map(round))].join('.')+(s?'/z1':'')}
