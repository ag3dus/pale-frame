// ===== FIGHT: parrying, warnings before an attack lands, and weak spots. The numbers are PARRY, CUE and SPOT in data.js =====
// ---- parry: a short guard in front of you. Catch a blow in it and the attacker is thrown open; catch a round and it goes back ----
const parryOpen=()=>{const p=S.p;return p.par>PARRY.t-D.par||p.pg>0};
function parry(){const p=S.p;if(p.over||rip||cut||p.jump>0||p.dash>0||p.par>0||p.fx>0||!fresh())return false;
 if(p.sw>=0&&D.w.kind!=='gun'&&p.sw>hitAt(p)-.2&&p.sw<.78)return false; // committed to a swing
 p.sw=-1;p.cbt=0;p.kt=0;p.pf=0;p.gd=0;p.lnd=0;p.par=PARRY.t;spend(PARRY.cost);snd('guard');return true}
// ---- guard: keep holding after the parry and the weapon stays up. It eats most of a blow and pays for it in stamina ----
const guardHeld=()=>!!(key.par||btns&4);
function guardStep(){const p=S.p,on=guardHeld()&&!p.over;if(!on){p.gd=0;return}
 if(p.par>0&&PARRY.t-p.par>=D.par){p.par=0;p.gd=1} // the parry window is over: it becomes a guard
 else if(!p.gd&&!want.par&&!(p.par>0)&&!(p.pf>0)&&!(p.sw>=0)&&!(p.dash>0)&&!(p.fx>0)&&!(p.jump>0)&&!(p.kt>0)&&!(p.ct>0)&&!rip&&!cut&&fresh())p.gd=1}
// what a blocked blow does. Returns the share of it that still gets through
function block(d,x,y,by,blast){const p=S.p,a=atan2(y-p.y,x-p.x),X=p.x+cos(a)*13,Y=p.y-GUNZ-2+sin(a)*10,soak=blast?GUARD.blast:GUARD.soak;p.sta=(p.sta??D.sta)-d*GUARD.sta;p.sr=PACE.sta.rest;p.gh=GUARD.jolt;p.inv_t=max(p.inv_t,.22);S.blocks=(S.blocks||0)+1;
 fx.sparks(X,Y,a,7);fx.dust(p.x-cos(a)*4,p.y+4,3);if(by){const f=FOES[by.k];if(!f.boss){by.vx+=cos(a)*70/f.mass;by.vy+=sin(a)*70/f.mass}by.rs=sideOn(by)}
 if(p.sta<=0){p.gd=0;p.sta=0;p.fx=GUARD.broke;p.inv_t=.5;p.vx-=cos(a)*170;p.vy-=sin(a)*170;fx.stop(.1);fx.shake(7);fx.kick(a+PI,6);snd('broke');fx.num(p.x,p.y-30,'Guard broken','#ff5a4a');return.6}
 p.vx-=cos(a)*75;p.vy-=sin(a)*75;fx.stop(.045);fx.kick(a+PI,3);snd('block');return 1-soak}

// ---- sprint: hold Shift, or keep holding dodge. It burns stamina, and running it dry stops you ----
function sprintStep(m,dt){const p=S.p,on=key.run&&m>.5&&!p.over&&!(p.sw>=0&&D.w.kind!=='gun')&&!(p.gd>0)&&!(p.par>0)&&!(p.pf>0)&&!(p.fx>0)&&!(p.kt>0)&&!(p.jump>0)&&!(p.ct>0)&&!rip&&!cut;
 if(!on){p.run=0;return}if(p.dash>0)return;if(!(p.run>0)){if((p.sta??D.sta)<SPRINT.min)return;fx.dust(p.x,p.y+3,4)}p.run=1;p.sta=(p.sta??D.sta)-SPRINT.sta*dt;p.sr=max(p.sr||0,.25);if(p.sta<=0){p.sta=0;p.run=0;p.sr=PACE.sta.rest*1.6;key.run=0}}

const facingIt=(x,y)=>{const p=S.p;return hypot(x-p.x,y-p.y)<12||abs(angDiff(atan2(y-p.y,x-p.x),p.face))<PARRY.arc};
function caught(x,y,e,kind){const p=S.p,a=atan2(y-p.y,x-p.x),n=impDue(kind)?2:kind==='shot'?0:1,X=p.x+cos(a)*15,Y=p.y-GUNZ-3+sin(a)*12; // n = how much of a show it gets
 p.sta=min(D.sta,(p.sta??0)+PARRY.cost+PARRY.back);p.inv_t=max(p.inv_t,.35);if(p.par>0){p.pg=.32;p.par=0}if(!(p.pf>PARRY.beat*.55))p.pf=PARRY.beat; // a second round caught mid-swing rides on the same swing
 p.pa=a;p.prt=BEAT.counter;S.parries=(S.parries||0)+1;const v=[20,50,75][n];p.vx-=cos(a)*v;p.vy-=sin(a)*v;clash(X,Y,a,n);fx.dust(p.x+cos(a)*4,p.y+4,[2,5,9][n]);
 fx.stop([.06,.12,.21][n]);if(n===2){fx.slow(kind==='break'?.6:.4);if(!still)impact={x:X,y:Y,a,e,t:0,im:null}}
 fx.punch([.02,.045,.1][n]);fx.kick(a+PI,[2,5,8][n]);if(n)fx.shake([0,3,7][n]);snd(['ping','parry','clash'][n]);return n}
// a blow met by the guard
function parryBlow(e){const p=S.p,f=FOES[e.k],a=atan2(e.y-p.y,e.x-p.x);e.rs=sideOn(e);const n=caught(e.x,e.y,e,f.boss&&(e.pos||0)+1>=PARRY.boss?'break':'blow'),v=f.boss?45:170/f.mass;e.vx+=cos(a)*v;e.vy+=sin(a)*v;e.hitT=0;e.cq=0;e.gl=0;e.rk=PARRY.reel;if(!f.boss)move(e,cos(a)*4,sin(a)*4,f.r,f.fly);move(p,-cos(a)*2,-sin(a)*2,4.5);
 if(!f.boss){e.stun=D.open/(e.el?1.5:1);e.op=e.stun+.3;e.st='walk';e.wait=max(e.wait,.7);fx.num(e.x,min(e.y,p.y)-38,'Parried','#e9e6d8');return}
 e.lock=0;e.aimed=0;e.n=0;e.pos=(e.pos||0)+1;if(e.pos>=PARRY.boss){e.pos=0;e.st='daze';e.tm=PARRY.daze;e.op=PARRY.daze;fx.shake(8);snd('growl');toast(f.name+' is off balance. Get in there','boss')}
 else{e.st='rest';e.tm=1.2;e.op=1;fx.num(e.x,e.y-52,`Parry ${e.pos} of ${PARRY.boss}`,'#e9e6d8')}}
// a round met by the guard flies back at whoever is nearest its line
function parryShot(s){const p=S.p;if(!parryOpen()||!facingIt(s.x-s.vx*.05,s.y-s.vy*.05))return false;const back=atan2(-s.vy,-s.vx);let a=back,m=.6,boss=0;
 for(const e of S.E){if(e.dead||e.st==='idle'||e.st==='under')continue;const t=atan2(e.y-p.y,e.x-p.x),q=abs(angDiff(t,back));if(q<m&&hypot(e.x-p.x,e.y-p.y)<280){m=q;a=t;boss=FOES[e.k].boss}}
 const at_=S.E.find(e=>!e.dead&&!FOES[e.k].boss&&abs(angDiff(atan2(e.y-p.y,e.x-p.x),a))<.01&&hypot(e.x-p.x,e.y-p.y)<150);caught(p.x+cos(back)*20,p.y+sin(back)*20,at_,'shot');Object.assign(s,{x:p.x+cos(a)*11,y:p.y+sin(a)*11,vx:cos(a)*330,vy:sin(a)*330,foe:0,life:1,d:D.dmg*(p.pow||1)*(boss?PARRY.shotBoss:PARRY.shot),kb:90,tear:.9,b:.5,pc:0,ghost:0,ty:'rifle',id:++shotId});return true}

// ---- warnings: every attack gives the same star, the same time before it lands. Pale = you can parry it. Red = get out of the way ----
// which hand it swings with next: 0 right, 1 left, -1 when there is no blade left to swing
const handOf=e=>{const o=MECH[e.k];if(!o||!o.wp||o.wp==='pistol')return-1;const gone=h=>lost(e,h?'L':'R')||h&&!o.wp2,h=o.wp2?(e.n||0)&1:0;return!gone(h)?h:o.wp2&&!gone(h^1)?h^1:-1};
const blowOf=e=>MECH[e.k]?.wp&&handOf(e)<0||!BLOW[e.k]||LIMBS(e)&&lost(e,'L')&&lost(e,'R')?BLOW.claw:BLOW[e.k];
// how far round the blade is at this moment of its swing. view.js draws it with the same line, so it hits when and where you see it
const slashAt=t=>mix(-2.3,1.5,whip(1-t/.34,0,.4));
// a blow leaves the shoulder. From here on it is dangerous until it lands or has gone past
function letFly(e,pw){e.sh=handOf(e);e.hitT=.34;e.lv=BLOW.live;e.lp=pw}
// the blade in hand h with t seconds of its swing left: grip x, grip y, angle. view.js draws the blade from here, so what you see pass through you is what hits you
function edgeOf(e,h,t){const o=MECH[e.k],F=faced(e),side=abs(cos(F))>.5,m=side&&cos(F)<0?-1:1,a=arcAt(F,side?m:h?1:-1,slashAt(t)),w=t>.1?5*min(1,(t-.1)*6):0;
 return[e.x+cos(e.dir)*w+(side?m*(h?6:-1):(h?1:-1)*(sin(F)<0?-1:1)*(o.wp2==='blade'?o.W+1:8))+cos(a)*4,e.y+sin(e.dir)*w*.7+FOES[e.k].r+2-o.ll-o.th*.45+sinkOf(e)+sin(a)*3,a]}
// did the edge cross your body since the last tick? An open parry reaches out a little to meet it
function crossed(e,dt){const p=S.p,g=parryOpen()?4:0;for(let t=min(.34,e.hitT+dt);t>=e.hitT;t-=.004){const[x,y,a]=edgeOf(e,e.sh,t);for(let l=4;l<=31+g;l+=3){const X=x+cos(a)*l-p.x,Y=y+sin(a)*l-p.y;if(abs(X)<7+g&&Y>-36-g&&Y<-2)return true}}return false}
function blowStep(e,dt,d,to){if(!(e.lv>0))return;e.lv-=dt;const p=S.p,B=blowOf(e),off=c=>abs(angDiff(to,c));
 if(!(e.k==='tick'?d<FOES.tick.r+8:e.sh>=0?d<B.r+12&&(d<12||off(faced(e))<1.8)&&crossed(e,dt):d<B.r+5&&(d<10||off(e.dir)<B.arc+6/d)))return;
 e.lv=0;const hp=p.hp;if(hurtHero(e.lp,e.x,e.y,0,e)!=='p'&&p.hp<hp){fx.kick(e.dir,4);fx.stop(.05)}}
function incoming(e,d){const r=PACE.tempo; // seconds until it lands on you, or null
 const x=handOf(e)<0?0:BLOW.cross;switch(e.st){case'wind':return e.tm/r+x;case'sight':return e.tm/r;case'draw':return e.tm/r+max(0,d-26)/390+x;case'dash':return max(0,d-26)/390+x;case'leap':return e.tm+x;case'run':return max(0,d-19)/(FOES[e.k].boss?215:190);default:return null}}
function foresee(e,d){const t=incoming(e,d);if(t===null){e.cq=0;return}if(e.cq||t>CUE.lead)return;e.cq=1;warn(e,e.k!=='kettle')}
function warn(e,ok){e.gl=CUE.lead;e.gc=ok?1:0;snd(ok?'cue':'warn')}

// how far a machine leans back into its wind-up, then throws itself forward
const swayOf=e=>['wind','draw','crouch','shove'].includes(e.st)&&e.tw?-4.5*ease(1-e.tm/e.tw,0,.7):e.hitT>.1&&!FOES[e.k].fly?5*min(1,(e.hitT-.1)*6):0;
// the floor a blow is about to land on, filling up as it comes
function drawZone(e,x,y){if(e.st!=='wind')return;const u=clamp(1-e.tm/(e.tw||.5),0,1);
 if(e.k==='kettle'){g.globalAlpha=.16;disk(x,y,36*u,'#c23a2a');g.globalAlpha=.8;circ(x,y,36,'#d8452e');g.globalAlpha=1;return}
 if(e.k==='tick'||e.k==='drone'||e.k==='riveter'&&!lost(e,'R')||e.k==='whitehare'&&!lost(e,'R'))return;const B=blowOf(e),F=handOf(e)<0?e.dir:faced(e);g.globalAlpha=.1;wedge(x,y,F,B.arc,B.r+3);g.globalAlpha=.12+.14*u;wedge(x,y,F,B.arc,(B.r+3)*u);g.globalAlpha=.3+.35*u;wedge(x,y,F,B.arc,B.r+3,1);g.globalAlpha=1}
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
function headBox(e){const o=MECH[e.k],f=FOES[e.k],q=skel(e.k,0,STAND),d=faced(e),side=sideOn(e)&&facing(d)===2?(cos(d)<0?-1:1):0,lift=f.fly?10:-sinkOf(e);return{x:e.x+side*(f.boss?5:2),y:e.y+f.r+2-q.h+q.top-o.hh/2-lift,w:o.hw+1,h:o.hh+(o.ears?4:1)}}
const onHead=(e,pad=2.5)=>{const b=headBox(e);return abs(aim.x+cam.x-b.x)<b.w/2+pad&&abs(aim.y+cam.y-b.y)<b.h/2+pad};
const headAimed=e=>LIMBS(e)&&!lost(e,'H')&&!!aim.on&&!TOUCH&&onHead(e);
// what the cursor is on: the machine, the part of it, and how high off the floor that spot is. You turn to that machine and your shots climb to exactly there
function aimLock(){if(!aim.on||TOUCH)return null;const x=aim.x+cam.x,y=aim.y+cam.y;let b=null;
 for(const e of S.E){if(e.dead||e.st==='under'||abs(e.x-x)>44||y>e.y+30||y<e.y-120||!shown(e))continue;const f=FOES[e.k],o=MECH[e.k],up=e.y+f.r+(o?sinkOf(e):0)-y-(f.fly?f.boss?10:15:0),head=headAimed(e);
  if(!head&&!(abs(e.x-x)<(o?o.W+5:f.r+6)&&up>-4&&up<(o?o.ll+o.th+o.hh+8:19)))continue;if(!b||head>b.head||head===b.head&&e.y>b.e.y)b={e,head,part:head?'H':LIMBS(e)?aimedPart(e):null,z:max(2,e.y-y)}}return b}
const locks=new WeakMap; // shot -> what it was aimed at
function lockShot(s,L,one){locks.set(s,L);s.z1=L.z;s.D=max(20,hypot(L.e.x-s.x,L.e.y-s.y));s.n=0;s.z=GUNZ;s.one=one}
// a round on its way: it climbs or dips to the height of the spot, and a single round leans after a machine that keeps walking
function fly(s,dt){if(!s.D)return;const L=locks.get(s),v=hypot(s.vx,s.vy),up=s.n<s.D;s.n+=v*dt;s.z=mix(GUNZ,s.z1,min(1,s.n/s.D));s.vz=up?(s.z1-GUNZ)/s.D*v:0;
 if(up&&s.one&&L&&!L.e.dead){const w=angDiff(atan2(L.e.y-s.y,L.e.x-s.x),atan2(s.vy,s.vx));if(abs(w)<.5){const q=clamp(w,-1.8*dt,1.8*dt),c=cos(q),n=sin(q);[s.vx,s.vy]=[s.vx*c-s.vy*n,s.vx*n+s.vy*c]}}}
// what this hit landed on: {m: multiplier, tag}. No cursor to aim with: the heavy third swing goes for the head
function spotOf(e,o){if(!LIMBS(e)||o.env||o.blast||o.quiet||!o.from)return null;const boss=FOES[e.k].boss;
 const at_=o.part!==undefined; // a round knows what it was aimed at. A blade goes where the cursor is
 if((at_?o.part==='H'&&!lost(e,'H'):headAimed(e))||o.fin&&(!aim.on||TOUCH)&&!lost(e,'H'))return{m:boss?SPOT.bossHead:SPOT.head,tag:'Head'};
 if(e.st!=='idle'&&abs(angDiff(atan2(o.from.y-e.y,o.from.x-e.x),e.dir))>2.1)return{m:SPOT.back,tag:'Back'};
 const s=at_?o.part:aimedPart(e);return s==='l'||s==='r'?{m:SPOT.leg,slow:1}:null}
