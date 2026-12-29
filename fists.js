// ===== FISTS: fighting with bare hands. The string they are thrown in is combo.js, the numbers are FIST in data.js =====
// One key: when | right hand: forward, out to the right, up | left hand, the same | shoulders, lean, crouch | feet: right, left, then how high each one is | turn of the whole body
// when: 0 = it starts, 1 = it lands, 2 = it is over. Pixels from the middle of the chest, like the swings in pose.js. shoulders: + = the left one leads, - = the right one does.
const PUNCH={
 // straight off the front hand
 jab:[[0,5,4,3,9,-4,3,.4,.4,1.4,-4,4],[.5,5,5,4,5,-6,3,.05,-.4,1.6,-4,4],[1,4,5,4,18,-1,3,1,2.4,2,-5,7],[1.14,4,5,4,18.5,-1,3,1.05,2.6,2,-5,7],[1.5,5,4,4,12,-3,3,.7,1.2,1.7,-4,6],[2,5,4,3,9,-4,3,.4,.4,1.4,-4,4]],
 // the back hand, hips and all
 cross:[[0,5,4,3,9,-4,3,.4,.4,1.4,-4,4],[.55,1,7,3,8,-4,3,.9,-1,2.2,-5,4],[.76,0,7,3,8,-4,3,1,-1,2.4,-5,5],[1,19,0,3,4,-5,4,-1,3.4,2.4,-3,6,1],[1.15,20,-1,3,3,-6,4,-1.15,3.8,2.4,-3,6,1],[1.5,13,1,3,5,-5,4,-.6,2,2,-3,5],[2,5,4,3,9,-4,3,.4,.4,1.4,-4,4]],
 // round the side, elbow up
 hook:[[0,5,4,3,9,-4,3,.4,.4,1.4,-4,4],[.5,5,4,4,2,-11,2,-.5,-.4,2.4,-4,4],[.76,5,4,4,2,-13,2,-.75,-.4,2.8,-5,4],[.9,5,4,4,10,-10,2,.2,1,2.6,-4,5,0,1],[1,4,5,4,14,-2,3,.95,2.6,2.6,-4,6],[1.14,4,5,4,11,6,3,1.35,3,2.6,-4,6],[1.46,4,5,4,7,6,2,1.2,2,2.2,-4,6],[2,5,4,3,9,-4,3,.4,.4,1.4,-4,4]],
 // low, under the guard
 gut:[[0,5,4,3,9,-4,3,.4,.4,1.4,-4,4],[.5,-2,8,-6,8,-5,2,.8,.4,4.4,-5,4],[.78,-4,9,-8,8,-5,2,1,.4,5.4,-5,5],[1,16,1,-6,4,-6,3,-.95,3.8,4.6,-3,7,1],[1.15,18,0,-4,3,-6,3,-1.1,4.2,4.4,-3,7,1],[1.5,12,2,-5,5,-5,3,-.6,2.6,3.6,-3,6],[2,5,4,3,9,-4,3,.4,.4,1.6,-4,4]],
 // up from the floor, onto the toes
 upper:[[0,5,4,3,9,-4,3,.4,.4,1.4,-4,4],[.42,1,8,-9,7,-6,2,.8,1.2,5.4,-4,4],[.76,0,8,-12,7,-6,2,1,1.6,6.4,-4,4],[.9,9,4,-5,5,-7,2,0,1.4,3.4,-3,4],[1,13,1,9,2,-8,0,-.75,.4,.2,-2,3,1],[1.14,9,0,18,0,-9,-2,-1.1,-1.6,-.5,-2,3,2,1],[1.44,7,1,19,0,-9,-2,-1,-1.6,-.3,-2,3,1],[1.76,6,3,9,5,-6,1,-.2,-.4,1,-3,4],[2,5,4,3,9,-4,3,.4,.4,1.4,-4,4]],
 // all of it, from behind the ear
 hay:[[0,5,4,3,9,-4,3,.4,.4,1.4,-4,4],[.42,-6,11,3,10,-5,2,1.2,-2.6,2.2,-7,4],[.76,-10,10,5,10,-5,2,1.5,-4.2,2.4,-8,5,0,3],[.9,4,14,3,8,-6,2,.4,0,3,-6,8,0,1],[1,17,3,1,3,-8,1,-1.05,4.8,4.2,-6,10],[1.12,14,-8,-2,0,-9,1,-1.5,5.6,4.6,-5,10,1],[1.32,6,-11,-4,-1,-9,0,-1.65,5.4,4.6,-5,10,1],[1.72,5,-9,-4,1,-8,1,-1.3,3.6,3.6,-5,9],[2,5,4,3,9,-4,3,.4,.6,1.6,-4,5]],
 // knee up, weight back, then the whole leg through the front of you
 boot:[[0,5,4,3,9,-4,3,.3,.4,1.6,-4,4,0,0,0],[.36,3,8,-2,5,-9,-2,.2,-1.6,2.8,1,-5,7,0,0],[.74,1,9,-1,3,-10,-1,.1,-3.4,2.6,5,-6,14,0,0],[1,0,10,-3,0,-10,-3,-.1,-4.6,1.4,19,-4,11,0,0],[1.14,-1,10,-3,-1,-10,-3,-.1,-4.8,1.2,20,-4,10,0,0],[1.44,3,8,-2,5,-8,-2,.1,2.6,4.2,11,-7,0,0,0],[2,5,4,3,9,-4,3,.3,.4,1.6,-4,4,0,0,0]],
 // round on the heel, foot out
 kick:[[0,5,4,3,9,-4,3,.4,.4,1.4,-4,4,0,0,0],[.4,3,9,0,4,-9,0,.9,-.6,3,-4,4,0,0,-30],[.62,4,9,0,3,-10,0,.4,-1,2.4,3,0,4,0,70],[.82,3,11,1,1,-12,1,0,-2.4,1.4,11,-1,8,0,215],[1,1,12,2,-2,-13,0,-.5,-3.8,1,15,-2,11,0,345],[1.12,1,12,2,-3,-13,0,-.6,-3.8,1,14,-2,10,0,385],[1.4,4,8,2,4,-9,1,0,-1,2.4,4,-3,4,0,362],[1.6,5,6,3,7,-6,2,.2,.4,2.6,-3,4,0,0,360],[2,5,4,3,9,-4,3,.4,.4,1.4,-4,4,0,0,360]],
 // both fists over the head, then the floor
 slam:[[0,5,4,3,9,-4,3,.4,.4,1.4,-4,4],[.36,3,5,9,3,-5,9,.1,-1.4,.6,-4,4],[.72,-4,4,14,-4,-4,14,0,-4.4,-.5,-4,4,1,1],[.9,8,4,8,8,-4,8,0,1,1.6,-4,5],[1,14,3,-11,14,-3,-11,0,6.4,6,-6,7],[1.1,14,3,-12,14,-3,-12,0,7,6.6,-6,7],[1.46,13,3,-12,13,-3,-12,0,6.6,6.2,-6,7],[1.78,9,4,-5,9,-4,-4,.1,2.4,3.4,-5,5],[2,5,4,3,9,-4,3,.4,.4,1.6,-4,4]],
 // shoulder first, along the floor
 lunge:[[0,1,7,0,8,-5,2,.9,1,3.4,-6,5],[.6,-2,8,-1,9,-5,2,1.2,2,4,-6,6],[1,20,0,2,1,-8,0,-1.2,5.8,4.8,-9,10,1],[1.2,21,0,2,0,-9,-1,-1.3,6.4,4.8,-9,11,1],[1.55,18,1,2,2,-8,0,-1,4.8,4,-8,10],[2,5,4,3,9,-4,3,.4,.6,1.8,-4,5]]};
const PUNCHN=15,PUNCHS={};for(const k in PUNCH)PUNCHS[k]=slopesOf(PUNCH[k],PUNCHN);
function punchAt(k,t){const v=curveAt(PUNCH[k],PUNCHS[k],t);return{g:[v[0],v[1],v[2]],l:[v[3],v[4],v[5]],d:[1,0,0],tw:v[6],ln:v[7],cr:v[8],ft:[v[9],v[10],v[11],v[12]],spin:v[13]*PI/180}}
const GUARDUP={g:[5,4,3],l:[9,-4,3],d:[1,0,0],tw:.4,ln:.4,cr:1.4,ft:[-4,4,0,0]}; // hands up, between hits
const poseOf=k=>FIST[k].pose||k;

// ---- which hands, and how hard they hit. A bare hand is as strong as the arm it is on, so grafting a better arm on is how you upgrade it ----
const handsOnly=()=>D.arms?.[0]?.type==='fist'; // both hands empty, or your weapons are put away
const armed_=()=>HANDS.some((k,i)=>S.p.eq[k]||builtIn(i));
const handVal=i=>{const a=S.p.eq['arm'+(i+1)];return max((a?.val||0)*.8,10*pow(S.p.lvl))*(a?.str||1)},handRate=i=>S.p.eq['arm'+(i+1)]?.rt||1;
const ofHands=(m,f)=>m.arm==='L'?f(1):m.arm==='R'?f(0):(f(0)+f(1))/2;
const fistDmg=m=>ofHands(m,handVal)*D.might*D.melK*(1+.2*rank('knuck'))*WEAPONS.fist.dmg*m.dmg;
const fistDps=()=>{let d=0,t=0;for(const m of leftString('fist')){d+=fistDmg(m)*(m.fin?D.fin:1);t+=m.end/ofHands(m,handRate)}return d/t*D.rate*(1+D.crit)};
// put your weapons away, or take them out again
function drawFists(){const p=S.p;if(p.over||cut||rip||p.sw>=0||locked()||lent||p.dash>0||p.fx>0)return;if(truce())return toast('Weapons stay down here. The pen is at the bottom left');if(!armed_())return toast('Your hands are already empty');p.fist=p.fist?0:1;endString();stats();snd('gear');toast(p.fist?'Weapons away. Fists up':'Weapons out')}

// ---- four bare arms. The second pair hangs behind you and lets the first one box. It only comes out for the big ones, and then it throws the same blow right beside the fist you know ----
// i = 2 the right one, 3 the left one
const backArms=()=>D.arms.filter(A=>A.i>1&&isMelee(A)),joins=(m,i)=>!!m&&(m.back==='both'||m.back===(i&1?'L':'R'));
const beside=(v,s)=>[v[0]-2,v[1]+s*(BACK.hand[1]+.8),v[2]+(v[2]<-6?4.5:6)];
// what the second pair adds to a hit: it goes in with the fist that lands, as one blow and one number
const backing=m=>backArms().reduce((n,A)=>n+A.dmg*A.w.dmg*(m.fin?A.w.fin*D.fin:1),0);

// does the fist (or the foot) on the screen touch this machine as it lands?
function fistMeets(p,m,e){const k=poseOf(p.mv),H=quad(p.face,heroQ),[w,y0,y1]=bodyBox(e);if(gapTo(e,p)>60)return false;
 for(let t=.9;t<1.13;t+=.05){const K=punchAt(k,t),U=viewMe(H,K.spin),z=skel('hero',U.dir,bodyCode({b:[K.tw,K.ln,K.cr],ft:K.ft},U,false));for(const v of limbsOf(m,K)){const q=see3(U,v),X=p.x+z.U*(U.dir===2?U.m:1)+q[0]-e.x,Y=p.y+10-z.h+z.top+q[1]-e.y;if(abs(X)<w+4&&Y>y0-3&&Y<y1+3)return true}}return false}
function landIt(m,q){const p=S.p,a=p.face,w=WEAPONS.fist,big=!!m.big,reach=m.reach*(m.fin?D.reach:1),d_=(fistDmg(m)*(m.fin?D.fin:1)+backing(m))*(p.pow||1)*inTime(p),bd=w.demo*D.demo*(m.demo||1),o={from:p,kb:m.kb,heavy:big,stun:m.stun,tear:max(w.tear,...backArms().filter(A=>joins(m,A.i)).map(A=>A.w.tear)),fin:!!m.fin};if(m.head)o.part='H';if(p.camo)uncloak(1);let hits=0,any=0;
 fx.dust(p.x+cos(a)*7,p.y+4+sin(a)*5,big?6:2);
 const hurt_=(e,k=1)=>{const n={...o};if(n.part==='H'&&(lost(e,'H')||!LIMBS(e)||FOES[e.k].boss))delete n.part;hurtFoe(e,d_*k,n);hits++;any=1};
 if(m.slam){const x=p.x+cos(a)*17,y=p.y+sin(a)*17,R=m.slam*D.reach;fx.crater(x,y,R*.5);fx.ring(x,y,R+4,'#d8d2bb');fx.dust(x,y,16);circleTiles(x,y,R*.55,bd,1);any=1;for(const e of S.E)if(mean(e)&&gapTo(e,{x,y})<R+FOES[e.k].r)hurt_(e);if(D.uniq.quake)ownQuake(p,d_*.45)}
 else{const seen=new Set,N=m.all?9:1,sp=m.all?PI/9:.3;for(let s=-N;s<=N;s++)for(let d=4;d<=reach;d+=3){const x=floor((p.x+cos(a+s*sp)*d)/T),y=floor((p.y+sin(a+s*sp)*d)/T);if(solid(x,y)){const id=y*W+x;if(!seen.has(id)){seen.add(id);if(hurtTile(x,y,bd,1)){any=1;fx.sparks(x*T+8,y*T+8,a+PI,2)}}break}}
  const l=[];for(const e of S.E){if(!cuttable(e))continue;const r=FOES[e.k].r,z=nearOf(e,p),dx=z.x-p.x,dy=z.y-p.y,d=hypot(dx,dy);if((!e.hi&&d<=reach+r+3&&(m.all||d<r+7||abs(angDiff(atan2(dy,dx),a))<m.arc+r/max(d,1))||fistMeets(p,m,e))&&clearTo(p,e))l.push([d,e])}
  l.sort((q,z)=>q[0]-z[0]);for(const[,e]of m.all||m.wide?l:l.slice(0,1))hurt_(e)}
 if(any){fx.shake(m.shake);fx.kick(a,m.shake*1.2);fx.stop(m.stop*(hits?1:.6));if(big)fx.punch(.03);snd('punch',m.fin||m.sta>8?3:big?2:1);if(m.slam||p.mv==='smash')snd('slam');if(hits){snd('flesh');if(m.fin&&m.name)fx.num(p.x,p.y-46,backArms().length>1&&m.four||m.name,'#e8b45a')}}else if(big)snd('whoosh');if(!hits)tooHigh()}

// ---- drawing ----
// a fist: a dark block with steel over the knuckles, in the colours of the arm it is on
// The hand goes with the forearm: wide = a block, slim = a glove, talon = a glove with two claws, taper = it comes to a point
const FISTS={gauntlet:'wide',piston:'wide',crate:'wide',turret:'wide',sleeve:'tuck',runner:'slim',coils:'slim',wrap:'slim',lances:'slim',stick:'slim',pincer:'talon',thorns:'talon',hook:'talon',auger:'taper',kite:'taper',backblade:'taper'};
// fistSide: -1 for the hand on the left of the body seen from the front or behind, so the two hands are mirror images
let fistSide=0;
function fistArt(x,y,a,r,big,hot,calm,fa){if(calm&&abs(angDiff(a,PI/2))<.3)a=PI/2;const c=cos(a),s=sin(a),z=(big?1:0)-(calm?1:0),fm=fistSide<0?-1:1,px=(col,d,n,w=2)=>box(col,x+c*d-s*n*fm-w/2,y+s*d+c*n*fm-w/2,w,w),kn=rank('knuck');
 const k=FISTS[fa],e=max(.5,1.5+z*.5+(k==='wide'?.8:k==='slim'||k==='talon'?-.6:k==='tuck'?-1:0)),E_=d=>k==='taper'?max(.5,e*(1.1-.6*(d+1)/(4+z))):e,claws=(col,w)=>{for(const n of[-1,1])for(const d of[4,5.4])px(col,d+z,n*(e+.4-(d>5?.4:0)),w)};if(k==='talon')claws(LINE,3.4);const d0=k==='tuck'?1:-1; // tuck = only the fingers come out of the sleeve
 for(let d=d0;d<=3+z;d++)for(let n=-E_(d);n<=E_(d);n++)px(LINE,d,n,4);for(let d=d0;d<=2+z;d++)for(let n=-E_(d);n<=E_(d);n++)px(n<-1?r[0]:n>1?r[2]:r[1],d,n);if(k==='talon')claws(hot?'#fff6e6':RAMP.bone[0],1.4);
 for(let n=-E_(3+z);n<=E_(3+z);n++)px(hot?'#fff6e6':n<0?RAMP.pearl[0]:kn?RAMP.pearl[1]:RAMP.steel[1],3+z,n);if(kn)for(let n=-e;n<=e;n+=1.5)px(hot?'#fff':RAMP.steel[0],4+z,n)}
// where the hitting limb is, for the streak behind it
const limbsOf=(m,K)=>m.arm==='leg'?[[K.ft[0]+1,2.5,-19+K.ft[2]]]:m.arm==='L'?[K.l]:m.arm==='R'?[K.g]:[K.g,K.l];
function fistSmear(p,P,V,X,sy){const m=FIST[p.mv],k=poseOf(p.mv),t=whenOf(p.sw,hitAt(p)),t0=swT!=null&&t>swT&&t-swT<.4?swT:t;if(t0===t||swT==null)smearN+=4;swT=t;if(t<.8||t0>1.24)return;
 const at_=u=>{const K=punchAt(k,u),U=viewMe(heroQ,K.spin),lx=(U.dir===2?U.m*K.ln*.85:0)-(P.b[1]&&V.dir===2?V.m*P.b[1]*.85:0);return[...limbsOf(m,K),...backArms().filter(A=>joins(m,A.i)).map(A=>beside(A.i&1?K.l:K.g,A.i&1?-1:1))].map(v=>{const q=see3(U,v);return[X+lx+q[0],sy+q[1]]})},w=m.big?3:2,L=m.big?.17:.11;
 for(let j=1;j<=6;j++){const u=mix(t0,t,j/6);if(u<.8||u>1.24)continue;const A=at_(u),B=at_(u-.03);A.forEach(([x,y],i)=>{const dx=x-B[i][0],dy=y-B[i][1],n=hypot(dx,dy)||1,nx=-dy/n*w,ny=dx/n*w;trail.push({x0:x-nx,y0:y-ny,x1:x+nx,y1:y+ny,t:L,L,b:m.big?2:0,n:smearN+i*.25})})}}
