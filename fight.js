// ===== FIGHT: parrying, warnings before an attack lands, and weak spots. The numbers are PARRY, CUE and SPOT in data.js =====
// ---- parry: a short guard in front of you. Catch a blow in it and the attacker is thrown open; catch a round and it goes back ----
const parryOpen=()=>{const p=S.p;return p.par>PARRY.t-D.par||p.pg>0};
function parry(){const p=S.p;if(p.over||rip||cut||locked()||p.dash>0||p.par>0||p.fx>0||!fresh())return false;
 if(p.sw>=0&&D.w.kind!=='gun'&&p.sw>hitAt(p)-.2&&p.sw<.78)return false; // committed to a swing
 p.sw=-1;p.cbt=0;p.kt=0;p.pf=0;p.gd=0;p.lnd=0;p.par=PARRY.t;spend(PARRY.cost);snd('guard');return true}
// ---- guard: keep holding after the parry and the weapon stays up. It eats most of a blow and pays for it in stamina ----
const guardHeld=()=>!!key.par;
function guardStep(){const p=S.p,on=guardHeld()&&!p.over;if(!on){p.gd=0;return}
 if(p.par>0&&PARRY.t-p.par>=D.par){p.par=0;p.gd=1} // the parry window is over: it becomes a guard
 else if(!p.gd&&!want.par&&!(p.par>0)&&!(p.pf>0)&&!(p.sw>=0)&&!(p.dash>0)&&!(p.fx>0)&&!locked()&&!(p.kt>0)&&!(p.ct>0)&&!rip&&!cut&&fresh())p.gd=1}
// what a blocked blow does. Returns the share of it that still gets through
function block(d,x,y,by,blast){const p=S.p,a=atan2(y-p.y,x-p.x),X=p.x+cos(a)*13,Y=p.y-GUNZ-2+sin(a)*10,soak=blast?GUARD.blast:GUARD.soak;p.sta=(p.sta??D.sta)-d*GUARD.sta*(1-.18*rank('immov'));p.sr=PACE.sta.rest;p.gh=GUARD.jolt;p.inv_t=max(p.inv_t,.22);S.blocks=(S.blocks||0)+1;
 fx.sparks(X,Y,a,7);fx.dust(p.x-cos(a)*4,p.y+4,3);if(by){const f=FOES[by.k];if(!f.boss){by.vx+=cos(a)*70/f.mass;by.vy+=sin(a)*70/f.mass}by.rs=sideOn(by)}
 if(p.sta<=0){p.gd=0;p.sta=0;p.fx=GUARD.broke;p.inv_t=.5;p.vx-=cos(a)*170;p.vy-=sin(a)*170;fx.stop(.1);fx.shake(7);fx.kick(a+PI,6);snd('broke');fx.num(p.x,p.y-30,'Guard broken','#ff5a4a');return.6}
 p.vx-=cos(a)*75;p.vy-=sin(a)*75;fx.stop(.045);fx.kick(a+PI,3);snd('block');return 1-soak}

// ---- sprint: hold Shift, or keep holding dodge. It burns stamina, and running it dry stops you ----
function sprintStep(m,dt){const p=S.p,on=key.run&&m>.5&&!p.over&&!(p.sw>=0&&D.w.kind!=='gun')&&!(p.gd>0)&&!(p.par>0)&&!(p.pf>0)&&!(p.fx>0)&&!(p.kt>0)&&!locked()&&!(p.dig>0)&&!(p.ct>0)&&!rip&&!cut;
 if(!on){p.run=0;return}if(p.dash>0)return;if(!(p.run>0)){if((p.sta??D.sta)<(p.wind?SPRINT.again:SPRINT.min))return;p.wind=0;fx.dust(p.x,p.y+3,4)}p.run=1;p.sta=(p.sta??D.sta)-SPRINT.sta*dt;p.sr=max(p.sr||0,.25);if(p.sta<=0){p.sta=0;p.run=0;p.sr=PACE.sta.rest*1.6;p.wind=1}}

const facingIt=(x,y)=>{const p=S.p;return hypot(x-p.x,y-p.y)<12||abs(angDiff(atan2(y-p.y,x-p.x),p.face))<PARRY.arc};
function caught(x,y,e,kind){const p=S.p,a=atan2(y-p.y,x-p.x),n=impDue(kind)?2:kind==='shot'?0:1,X=p.x+cos(a)*15,Y=p.y-GUNZ-3+sin(a)*12; // n = how much of a show it gets
 p.sta=min(D.sta,(p.sta??0)+PARRY.cost+PARRY.back);p.inv_t=max(p.inv_t,.35);if(p.par>0){p.pg=.32;p.par=0}if(!(p.pf>PARRY.beat*.55))p.pf=PARRY.beat; // a second round caught mid-swing rides on the same swing
 onCatch();if(D.uniq.salute)p.sal=S.time+3;p.pa=a;p.prt=BEAT.counter;S.parries=(S.parries||0)+1;const v=[20,50,75][n];p.vx-=cos(a)*v;p.vy-=sin(a)*v;clash(X,Y,a,n);fx.dust(p.x+cos(a)*4,p.y+4,[2,5,9][n]);
 fx.stop([.06,.12,.21][n]);if(n===2){fx.slow(kind==='break'?.6:.4);if(!still)impact={x:X,y:Y,a,e,t:0,im:null}}
 fx.punch([.02,.045,.1][n]);fx.kick(a+PI,[2,5,8][n]);if(n)fx.shake([0,3,7][n]);snd(['ping','parry','clash'][n]);return n}
// a blow met by the guard
function parryBlow(e){if(FOES[e.k].giant){const[x,y]=e.at_||[e.x,e.y];caught(x,y,e,(e.pos||0)+1>=PARRY.boss?'break':'blow');e.gl=0;GIANTS[e.k].parried(e);return}const p=S.p,f=FOES[e.k],a=atan2(e.y-p.y,e.x-p.x);e.rs=sideOn(e);const n=caught(e.x,e.y,e,f.boss&&(e.pos||0)+1>=PARRY.boss?'break':'blow'),v=f.boss?45:170/f.mass;e.vx+=cos(a)*v;e.vy+=sin(a)*v;e.hitT=0;e.cq=0;e.gl=0;e.rk=PARRY.reel;if(!f.boss)move(e,cos(a)*4,sin(a)*4,f.r,f.fly);move(p,-cos(a)*2,-sin(a)*2,4.5);
 heatUp(HEATM.parry);if(!f.boss){sgAdd(e,SG.parry);e.stun=max(e.stun||0,D.open/(e.el?1.5:1));e.op=e.stun+.3;e.st='walk';e.wait=max(e.wait,.7);fx.num(e.x,min(e.y,p.y)-38,'Parried','#e9e6d8');return}
 e.lock=0;e.aimed=0;e.n=0;e.pos=(e.pos||0)+1;if(e.pos>=PARRY.boss){e.pos=0;e.st='daze';e.tm=PARRY.daze;e.op=PARRY.daze;fx.shake(8);snd('growl');toast(f.name+' is off balance. Get in there','boss')}
 else{e.st='rest';e.tm=1.2;e.op=1;fx.num(e.x,e.y-52,`Parry ${e.pos} of ${PARRY.boss}`,'#e9e6d8')}}
// a round met by the guard flies back at whoever is nearest its line
function parryShot(s){const p=S.p;if(!parryOpen()||!facingIt(s.x-s.vx*.05,s.y-s.vy*.05))return false;const back=atan2(-s.vy,-s.vx);let a=back,m=.6,boss=0;
 let up=null;for(const e of S.E){if(!aimable(e)||e.st==='idle')continue;const t=atan2(e.y-p.y,e.x-p.x),q=abs(angDiff(t,back));if(q<m&&hypot(e.x-p.x,e.y-p.y)<280){m=q;a=t;boss=FOES[e.k].boss;up=e.box?e:null}}
 const at_=S.E.find(e=>!e.dead&&!FOES[e.k].boss&&abs(angDiff(atan2(e.y-p.y,e.x-p.x),a))<.01&&hypot(e.x-p.x,e.y-p.y)<150);caught(p.x+cos(back)*20,p.y+sin(back)*20,at_,'shot');Object.assign(s,{x:p.x+cos(a)*11,y:p.y+sin(a)*11,vx:cos(a)*330,vy:sin(a)*330,foe:0,life:1,d:D.dmg*(p.pow||1)*(boss?PARRY.shotBoss:PARRY.shot),kb:90,tear:.9,b:.5,pc:0,ghost:0,ty:'rifle',id:++shotId});if(up)lockShot(s,{e:up,part:null,z:-(up.box[1]+up.box[2])/2,tx:up.x});else s.D=0;return true}

// ---- warnings: every attack gives the same star, the same time before it lands. Pale = you can parry it. Red = get out of the way ----
// which hand it swings with next: 0 right, 1 left, -1 when there is no blade left to swing
const handOf=e=>{const o=mechOf(e);if(!o||!o.wp||o.wp==='pistol')return-1;const gone=h=>lost(e,h?'L':'R')||h&&!o.wp2,h=o.wp2?(e.n||0)&1:0;return!gone(h)?h:o.wp2&&!gone(h^1)?h^1:-1};
// what happens when both arms, or a fist, come down: the ground takes it at the same moment you would
function touchDown(e){const w=e.sw,a=e.dir;if(e.mini)miniLands(e,e.x+cos(a)*20,e.y+sin(a)*20);const big=w.k==='slam'&&!w.b,z=boneOf(mechOf(e)),far=big?SLAMAT(e):w.b&&w.k==='slam'?34:13,x=e.x+cos(a)*far,y=e.y+sin(a)*far;if(w.b&&w.k==='slam'){fx.crater(x,y,11);fx.dust(x,y,10);fx.shake(4);snd('slam')}if(e.k==='conductor'&&!w.b){fx.ring(x,y-10,18,'#ffd9a0');for(let k=0;k<5;k++)bolts.push({P:[{x,y:y-8,g:1},{x:x+rr(-19,19),y:y-8+rr(-15,15),g:1}],t:rr(.1,.2),c:1});snd('zap')}circleTiles(x,y,e.k==='breacher'?16:e.k==='bulwark'?11:10,e.k==='breacher'?4:1);
 if(big){fx.crater(x,y,13);fx.dust(x,y,12);fx.shake(5);snd('slam')}else if(!w.b){fx.dust(x,y,3);snd(e.k==='welder'?'hit':'slam')}}
function blowStep(e,dt,d){if(e.sw&&!e.fell&&e.sc>=STROKE){e.fell=1;touchDown(e)}if(!(e.lv>0))return;e.lv-=dt;sideBlow(e);if(e.ally>0)return;const p=S.p;
 if(e.sw?!crossed(e,dt):!(hypot(p.x-e.x,p.y-e.y)<FOES[e.k].r+8))return;
 e.lv=0;const hp=p.hp;if(hurtHero(e.lp,e.x,e.y,0,e)!=='p'&&p.hp<hp){fx.kick(e.dir,4);fx.stop(.05);if(e.sw?.b&&e.sw.k==='hook'){const K=RIVAL.mower;p.vx=-cos(e.dir)*K.pull;p.vy=-sin(e.dir)*K.pull;windUp(e,K.next,e.dir,'wind','reap')}}} // hooked: it has you where it wants you
function incoming(e,d){const r=FOES[e.k].boss?1:PACE.tempo; // seconds until it lands on you, or null
 const x=man(e)&&!gunIn(e)&&e.k!=='kettle'?STROKE:0;switch(e.st){case'crouch':return e.k==='hound'?e.tm/r+max(0,d-17)/POUNCE.v:null;case'pounce':return max(0,d-17)/POUNCE.v;case'wind':return e.tm/r+x;case'sight':return e.tm/r;case'draw':case'dash':{const q=dashOf(e);return(e.st==='draw'?e.tm/r:0)+max(0,d-q.stop)/q.v+x}case'mow':return e.tm/2;case'maul':return maulDue(e,d);case'leap':return e.tm+x;case'run':return max(0,d-19)/(FOES[e.k].boss?215:190);default:return null}}
function foresee(e,d){const t=incoming(e,d);if(t===null){e.cq=0;return}if(e.cq||t>CUE.lead)return;e.cq=1;warn(e,!noGuard(e))}
function warn(e,ok){e.gl=CUE.lead;e.gc=ok?1:0;snd(ok?'cue':'warn')}

// the floor a blow is about to land on, filling up as it comes
function drawZone(e,x,y){if(e.st==='maul'){maulZone(e,x,y);return}if(e.st!=='wind')return;const u=clamp(1-e.tm/(e.tw||.5),0,1);
 if(e.k==='kettle'){g.globalAlpha=.16;disk(x,y,36*u,'#c23a2a');g.globalAlpha=.8;circ(x,y,36,'#d8452e');g.globalAlpha=1;return}
 if(man(e)&&!gunIn(e)&&e.wu)drawPath(e,x,y,u)}
// a slice of floor in front of something, filled in rows, or just its edge
function wedge(x,y,F,arc,r,edge,col='#d9c08a'){r=round(r);if(edge){for(let a=-arc;a<=arc;a+=.8/r)box(col,x+cos(F+a)*r,y+sin(F+a)*r,1,1);for(const k of[-1,1])for(let d=6;d<r;d++)box(col,x+cos(F+k*arc)*d,y+sin(F+k*arc)*d,1,1);return}
 for(let n=-r;n<=r;n++){const b=floor(sqrt(r*r-n*n));let l=null;for(let m=-b;m<=b+1;m++){const on=m<=b&&abs(angDiff(atan2(n,m),F))<=arc;if(on&&l===null)l=m;else if(!on&&l!==null){box(col,x+l,y+n,m-l,1);l=null}}}}
// the star itself: drawn over the dark so you never miss it
let glints=[];const tipOf=new WeakMap;
function drawGlints(){for(const[x,y,t,ok]of glints){const u=1-t/CUE.lead,L=u<.35?3+u*26:12*(1-(u-.35)/.65)+2,c=ok?'#ffeec2':'#ff5a3a';for(const[a,b]of[[1,0],[0,1]])for(let d=-L;d<=L;d++){const w=abs(d)<L*.3?3:1;box(abs(d)<L*.45?'#fff':c,x+a*d-(w>>1),y+b*d-(w>>1),a?1:w,b?1:w)}for(const i of[-1,1])for(const j of[-1,1])for(let d=1;d<L*.35;d++)box(c,x+i*d,y+j*d,1,1)}glints=[]}
// the guard: a thin arc in front while it is live
function drawGuard(p,y){if(!(p.par>PARRY.t-D.par))return;const u=.55+.45*clamp((p.par-PARRY.t+D.par)/D.par,0,1),R=18;g.globalAlpha=u;for(let k=-1;k<=1;k+=.055)for(let r=0;r<2*(1-abs(k)*.6);r++)box('#dfe5e6',p.x+cos(p.face+k)*(R-r),y+sin(p.face+k)*(R-r)*.85,1,1);g.globalAlpha=1}

// ---- weak spots ----
// the head as it is drawn, in world pixels: centre and size
function headBox(e){const o=mechOf(e),f=FOES[e.k],h=rigOf.get(e)?.head,Y=e.y+f.r-1-liftOf(e)+sinkOf(e);if(h)return{x:e.x+h[0],y:Y+h[1],w:o.hw+1,h:o.hh+1};
 if(!man(e))return{x:e.x,y:Y-o.b.z-5,w:o.hw+1,h:o.hh+1};const q=skel(skin(e),0,STAND);return{x:e.x,y:Y+3-q.h+q.top-o.hh/2,w:o.hw+1,h:o.hh+1}}
const onHead=(e,pad=2.5)=>{const b=headBox(e);return abs(aim.x+cam.x-b.x)<b.w/2+pad&&abs(aim.y+cam.y-b.y)<b.h/2+pad};
const headAimed=e=>LIMBS(e)&&!lost(e,'H')&&(gpOn?lockE===e&&lockS==='H':!!aim.on&&!TOUCH&&onHead(e));
// what the cursor is on: the machine, the part of it, and how high off the floor that spot is. You turn to that machine and your shots climb to exactly there
function aimLock(){if(gpOn){const m=gpMark;return m?.e&&aimable(m.e)?{e:m.e,head:m.s==='H',part:m.s||null,z:max(2,m.e.y-m.y),...(FOES[m.e.k].piece?{tx:m.x}:{})}:null}if(!aim.on||TOUCH)return null;const x=aim.x+cam.x,y=aim.y+cam.y;let b=null;
 for(const e of S.E){if(FOES[e.k].piece){const q=e.box,n=PIECE[e.k]||0;if(aimable(e)&&abs(e.x-x)<q[0]+2&&y>e.y+q[1]-2&&y<e.y+q[2]+2&&(!b||n>(b.n||0)||n===b.n&&e.y>b.e.y))b={e,n,head:false,part:null,z:max(2,e.y-y),tx:clamp(x,e.x-q[0]+3,e.x+q[0]-3)};continue}
  if(!mean(e)||abs(e.x-x)>44||y>e.y+30||y<e.y-120||!shown(e)||b?.n)continue;const f=FOES[e.k],o=mechOf(e),up=e.y+f.r+(o?sinkOf(e):0)-y-(f.fly?f.boss?10:15:0),head=headAimed(e);
  if(!head){if(man(e)){if(!(abs(e.x-x)<o.W+5&&up>-4&&up<o.ll+o.th+o.hh+8))continue}else{const[w,t,b_]=beastBox(e);if(abs(e.x-x)>w+3||y<e.y+t-3||y>e.y+b_+3)continue}}if(!b||head>b.head||head===b.head&&e.y>b.e.y)b={e,head,part:head?'H':LIMBS(e)?aimedPart(e):null,z:max(2,e.y-y)}}return b}
// where a machine will be by the time a round of yours gets there. going = machine -> [x, y, how fast it moves in x, in y]
const going=new WeakMap;
function pacing(dt){const k=min(1,dt*8);for(const e of S.E){const q=going.get(e);if(!q){going.set(e,[e.x,e.y,0,0]);continue}q[2]+=((e.x-q[0])/dt-q[2])*k;q[3]+=((e.y-q[1])/dt-q[3])*k;q[0]=e.x;q[1]=e.y}}
function meetAt(e,x,y,v){const q=going.get(e);if(!q||!v)return[e.x,e.y];const t=min(.5,hypot(e.x-x,e.y-y)/v),k=t*min(1,90/(hypot(q[2],q[3])||1));return[e.x+q[2]*k,e.y+q[3]*k]}
const frontGun=()=>D.arms.find(A=>A.i<2&&A.w.kind==='gun');
const locks=new WeakMap; // shot -> what it was aimed at
function lockShot(s,L,one){locks.set(s,L);s.z1=L.z;s.D=max(20,hypot((L.tx??L.e.x)-s.x,L.e.y-s.y));s.n=0;s.z=GUNZ;s.one=one}
// a round on its way: it climbs or dips to the height of the spot, and a single round leans a hair after a machine that changes its mind
function fly(s,dt){if(!s.D)return;const L=locks.get(s),v=hypot(s.vx,s.vy),up=s.n<s.D;s.n+=v*dt;s.z=mix(GUNZ,s.z1,min(1,s.n/s.D));s.vz=up?(s.z1-GUNZ)/s.D*v:0;
 if(up&&s.one&&L&&L.tx===undefined&&!L.e.dead){const m=meetAt(L.e,s.x,s.y,v),w=angDiff(atan2(m[1]-s.y,m[0]-s.x),atan2(s.vy,s.vx));if(abs(w)<.5){const q=clamp(w,-.5*dt,.5*dt),c=cos(q),n=sin(q);[s.vx,s.vy]=[s.vx*c-s.vy*n,s.vx*n+s.vy*c]}}}
// what this hit landed on: {m: multiplier, tag}. No cursor to aim with: the heavy third swing goes for the head
function spotOf(e,o){if(!LIMBS(e)||o.env||o.blast||o.quiet||!o.from)return null;const boss=FOES[e.k].boss;
 const at_=o.part!==undefined; // a round knows what it was aimed at. A blade goes where the cursor is
 if((at_?o.part==='H'&&!lost(e,'H'):headAimed(e))||o.fin&&(!aim.on||TOUCH||gpOn&&!lockS)&&!lost(e,'H'))return{m:boss?SPOT.bossHead:SPOT.head,tag:'Head'};
 if(e.st!=='idle'&&abs(angDiff(atan2(o.from.y-e.y,o.from.x-e.x),e.dir))>2.1)return{m:SPOT.back,tag:'Back'};
 const s=at_?o.part:aimedPart(e);return s==='l'||s==='r'||!man(e)&&(s==='L'||s==='R')?{m:SPOT.leg,slow:1}:null}
