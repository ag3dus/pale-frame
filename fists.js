// ===== FISTS: fighting with bare hands. When you click decides which hit comes next. The numbers are FIST and BEAT in data.js =====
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
const armed_=()=>HANDS.some(k=>S.p.eq[k]);
const handVal=i=>{const a=S.p.eq['arm'+(i+1)];return max((a?.val||0)*.8,10*pow(S.p.lvl))*(a?.str||1)},handRate=i=>S.p.eq['arm'+(i+1)]?.rt||1;
const ofHands=(m,f)=>m.arm==='L'?f(1):m.arm==='R'?f(0):(f(0)+f(1))/2;
const fistDmg=m=>ofHands(m,handVal)*D.might*(1+.2*rank('knuck'))*WEAPONS.fist.dmg*m.dmg;
const fistDps=()=>{let d=0,t=0;for(const k of['jab','cross','hook','hay']){const m=FIST[k];d+=fistDmg(m)*(m.fin?D.fin:1);t+=m.end/ofHands(m,handRate)}return d/t*D.rate*(1+D.crit)};
// put your weapons away, or take them out again
function drawFists(){const p=S.p;if(p.over||cut||rip||p.sw>=0||p.jump>0||p.dash>0||p.fx>0)return;if(!armed_())return toast('Your hands are already empty');p.fist=p.fist?0:1;endString();stats();snd('gear');toast(p.fist?'Weapons away. Fists up':'Weapons out')}

// ---- the string. p.mv = the move you are in, p.tc = seconds since it landed (before that it is minus), p.nx = what your click picked to come next ----
const endString=()=>{const p=S.p;p.mv='';p.nx='';p.tc=9;p.heat=0};
// A click is judged against the moment the hit lands. Too early and it has to wait. On the beat it flows straight on and hits harder. After a pause it picks the other branch.
function tapped(){const p=S.p,m=FIST[p.mv];if(!m){if(p.dash>0)want.hit=max(want.hit||0,p.dash+.12);return}if(p.nx)return; // one click per hit: mashing gets you nothing
 const c=p.tc,go=m.next||'jab';
 if(c<-BEAT.early){p.nx=go;p.nq=0;p.heat=0}
 else if(c<=BEAT.clean){p.nx=go;p.nq=2;p.heat=min(BEAT.heat,(p.heat||0)+1);p.bf=.2;snd('beat',p.heat)}
 else{p.nx=c<BEAT.slow?go:m.wait||'jab';p.nq=1}}
const opener=p=>p.prt>0?'counter':p.lt>0||p.run>0?'lunge':'jab';
const bothFists=()=>!!(down.l&&down.r)&&!D.arms.some(A=>A.w.kind==='gun');
function throwIt(k,q){const p=S.p,m=FIST[k];Object.assign(p,{mv:k,cq:q,nx:'',nq:0,sw:0,hit:0,lg:0,fs:1,tc:-m.at,pf:0,gd:0,pw:0,lt:0,prt:0});p.fn=(p.fn||0)+1;p.n=(p.n||0)+1;p.cb=p.n%2;want.hit=0;
 let n=m.sta*(q===2?BEAT.thrift:1);for(const B of D.arms)if(B.i&&isMelee(B))n+=B.w.sta*.3;spend(n);snd(m.sta>14?'servo':'whip');if(!S.said.fist)say('fist')}
function fistStep(fire,dt){const p=S.p,boost=D.rate*(p.ov?1.3:1);p.bf=max(0,(p.bf||0)-dt);p.prt=max(0,(p.prt||0)-dt);p.lt=p.dash>0?BEAT.lunge:max(0,(p.lt||0)-dt);
 if(p.fs&&p.sw<0){p.fs=0;endString()} // knocked out of it, or you dodged
 if(want.tap){want.tap=0;tapped()}
 const ok=fresh()&&!(p.kt>0)&&!(p.par>0)&&!(p.dash>0)&&!(p.fx>0)&&!(p.jump>0);
 if(p.sw<0){if(p.mv&&(p.tc+=dt)>BEAT.end)endString();if(ok){if(p.mv&&p.nx)throwIt(p.nx,p.nq);else if(fire&&(!p.mv||held&&!p.nx))throwIt(bothFists()?'smash':p.mv?FIST[p.mv].next||'jab':opener(p),0)}return}
 // both buttons down while the arm is still going back: it becomes the big one
 if(p.mv!=='smash'&&!p.lg&&p.sw<hitAt(p)*.6&&bothFists()){const u=p.sw;throwIt('smash',0);p.sw=u*.3}
 const m=FIST[p.mv],h=m.at/m.end,len=m.end/(boost*ofHands(m,handRate));p.sw+=dt/len;p.tc=(p.sw-h)*len;
 if(p.sw>h*.72&&!p.lg){p.lg=1;stepIn(m.step*(p.rs?1.4:1))}
 if(p.mv==='smash'&&!p.cue&&p.sw>h*.7){p.cue=1;snd('peak')}
 if(p.sw>h&&!p.hit){p.hit=1;p.cue=0;landIt(m,p.cq)}
 // on the beat, or late: the next one cuts this one short. A finisher always plays out
 if(p.nx&&p.hit&&p.nq&&m.next&&p.tc>.05&&ok){throwIt(p.nx,p.nq);return}
 if(p.sw>=1){p.sw=-1;p.fs=0;p.cbt=1.1;if(ok&&(p.nx||held))throwIt(p.nx||m.next||'jab',p.nx?p.nq:0)}}

// does the fist (or the foot) on the screen touch this machine as it lands?
function fistMeets(p,m,e){const k=poseOf(p.mv),H=quad(p.face,heroQ),[w,y0,y1]=bodyBox(e);if(hypot(e.x-p.x,e.y-p.y)>60)return false;
 for(let t=.9;t<1.13;t+=.05){const K=punchAt(k,t),U=viewOf(H,K.spin),z=skel('hero',U.dir,bodyCode({b:[K.tw,K.ln,K.cr],ft:K.ft},U,false));for(const v of limbsOf(m,K)){const q=see3(U,v),X=p.x+z.U*(U.dir===2?U.m:1)+q[0]-e.x,Y=p.y+10-z.h+z.top+q[1]-e.y;if(abs(X)<w+4&&Y>y0-3&&Y<y1+3)return true}}return false}
function landIt(m,q){const p=S.p,a=p.face,w=WEAPONS.fist,big=!!m.big,reach=m.reach*(m.fin?D.reach:1),d_=fistDmg(m)*(p.pow||1)*(q===2?BEAT.bonus:1)*(1+BEAT.gain*(p.heat||0))*(m.fin?D.fin:1),bd=w.demo*D.demo*(m.demo||1),o={from:p,kb:m.kb,heavy:big,stun:m.stun,tear:w.tear,fin:!!m.fin};if(m.head)o.part='H';let hits=0,any=0;
 fx.dust(p.x+cos(a)*7,p.y+4+sin(a)*5,big?6:2);
 const hurt_=(e,k=1)=>{const n={...o};if(n.part==='H'&&(lost(e,'H')||!LIMBS(e)||FOES[e.k].boss))delete n.part;hurtFoe(e,d_*k,n);hits++;any=1};
 if(m.slam){const x=p.x+cos(a)*17,y=p.y+sin(a)*17,R=m.slam*D.reach;fx.crater(x,y,R*.5);fx.ring(x,y,R+4,'#d8d2bb');fx.dust(x,y,16);circleTiles(x,y,R*.55,bd,1);any=1;for(const e of S.E)if(!e.dead&&e.st!=='under'&&hypot(e.x-x,e.y-y)<R+FOES[e.k].r)hurt_(e)}
 else{const seen=new Set,N=m.all?9:1,sp=m.all?PI/9:.3;for(let s=-N;s<=N;s++)for(let d=4;d<=reach;d+=3){const x=floor((p.x+cos(a+s*sp)*d)/T),y=floor((p.y+sin(a+s*sp)*d)/T);if(solid(x,y)){const id=y*W+x;if(!seen.has(id)){seen.add(id);if(hurtTile(x,y,bd,1)){any=1;fx.sparks(x*T+8,y*T+8,a+PI,2)}}break}}
  const l=[];for(const e of S.E){if(e.dead||e.st==='under')continue;const r=FOES[e.k].r,dx=e.x-p.x,dy=e.y-p.y,d=hypot(dx,dy);if((d<=reach+r+3&&(m.all||d<r+7||abs(angDiff(atan2(dy,dx),a))<m.arc+r/max(d,1))||fistMeets(p,m,e))&&clearTo(p,e))l.push([d,e])}
  l.sort((q,z)=>q[0]-z[0]);for(const[,e]of m.all||m.wide?l:l.slice(0,1))hurt_(e)}
 if(any){fx.shake(m.shake);fx.kick(a,m.shake*1.2);fx.stop(m.stop*(hits?1:.6));if(big)fx.punch(.03);snd('punch',m.fin||m.sta>14?3:big?2:1);if(m.slam||p.mv==='smash')snd('slam');if(hits){snd('flesh');if(m.fin&&m.name)fx.num(p.x,p.y-46,m.name,'#e8b45a')}}else if(big)snd('whoosh')}

// ---- drawing ----
// a fist: a dark block with steel over the knuckles, in the colours of the arm it is on
function fistArt(x,y,a,r,big,hot,calm){if(calm&&abs(angDiff(a,PI/2))<.3)a=PI/2;const c=cos(a),s=sin(a),z=(big?1:0)-(calm?1:0),px=(col,d,n,w=2)=>box(col,x+c*d-s*n-w/2,y+s*d+c*n-w/2,w,w),kn=rank('knuck');
 const e=1.5+z*.5;for(let d=-1;d<=3+z;d++)for(let n=-e;n<=e;n++)px(LINE,d,n,4);for(let d=-1;d<=2+z;d++)for(let n=-e;n<=e;n++)px(n<-1?r[0]:n>1?r[2]:r[1],d,n);
 for(let n=-e;n<=e;n++)px(hot?'#fff6e6':n<0?RAMP.pearl[0]:kn?RAMP.pearl[1]:RAMP.steel[1],3+z,n);if(kn)for(let n=-e;n<=e;n+=1.5)px(hot?'#fff':RAMP.steel[0],4+z,n)}
// where the hitting limb is, for the streak behind it
const limbsOf=(m,K)=>m.arm==='leg'?[[K.ft[0]+1,2.5,-19+K.ft[2]]]:m.arm==='L'?[K.l]:m.arm==='R'?[K.g]:[K.g,K.l];
function fistSmear(p,P,V,X,sy){const m=FIST[p.mv],k=poseOf(p.mv),t=whenOf(p.sw,hitAt(p)),t0=swT!=null&&t>swT&&t-swT<.4?swT:t;if(t0===t||swT==null)smearN+=4;swT=t;if(t<.8||t0>1.24)return;
 const at_=u=>{const K=punchAt(k,u),U=viewOf(heroQ,K.spin),lx=(U.dir===2?U.m*K.ln*.85:0)-(P.b[1]&&V.dir===2?V.m*P.b[1]*.85:0);return limbsOf(m,K).map(v=>{const q=see3(U,v);return[X+lx+q[0],sy+q[1]]})},w=m.big?3:2,L=m.big?.17:.11;
 for(let j=1;j<=6;j++){const u=mix(t0,t,j/6);if(u<.8||u>1.24)continue;const A=at_(u),B=at_(u-.03);A.forEach(([x,y],i)=>{const dx=x-B[i][0],dy=y-B[i][1],n=hypot(dx,dy)||1,nx=-dy/n*w,ny=dx/n*w;trail.push({x0:x-nx,y0:y-ny,x1:x+nx,y1:y+ny,t:L,L,b:m.big?2:0,n:smearN+i*.25})})}}
// The beat, under your feet while a string is open. The mark runs along it: hit the bright part to flow straight on, the dull part to branch off.
function beatBar(p){if(!p.mv||p.tc>BEAT.end||p.mv==='smash')return 0;const m=FIST[p.mv],w=26,x=round(p.x-w/2),y=round(p.y+10),a=-.24,b=BEAT.end,X=t=>round(clamp((t-a)/(b-a),0,1)*w),seg=(t0,t1,c)=>{const l=X(t0);box(c,x+l,y+1,max(1,X(t1)-l),1)},on=p.bf>0;
 box(INK,x-1,y,w+2,3);if(m.next){seg(-BEAT.early,BEAT.clean,on?'#fff':'#e9e6d8');seg(BEAT.clean,BEAT.slow,'#6d6b5c');if(m.wait)seg(BEAT.slow,BEAT.end,'#b0702c')}
 if(!m.next)seg(-BEAT.early,BEAT.clean,on?'#fff':'#8a8776');box(p.nx?p.nq===2?'#fff':p.nq?'#d8d2bb':'#9c3f2c':'#fff',x+X(p.tc),y-1,1,5);
 for(let i=0;i<(p.heat||0);i++)box('#ffb35c',x+i*3,y+4,2,1);return 2}
