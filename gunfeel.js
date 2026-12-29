// ===== GUN FEEL: every gun its own kind of round, and firing one is felt. Loaded after giantfall.js =====
// v = how fast its rounds go, jit = how much that varies round to round, tr = every how many rounds one burns as a tracer, drag = how fast pellets lose speed, boost = a rocket that speeds up as it goes,
// stop = the world holds for a moment when it hits, sp = sparks where it hits, kick = extra camera knock when fired, brass = casings thrown out
const GUNFEEL={
 rivet:{v:300,pc:2,kb:70,dmg:1.95,jit:.03,stop:.02,sp:5,kick:1.4,brass:1},
 chain:{jit:.09,tr:3,sp:2,brass:1},
 scatter:{n:9,dmg:.52,jit:.22,drag:3.4,close:44,stop:.03,sp:2,kick:2,brass:1,smoke:4},
 rifle:{v:820,tr:1,stop:.04,sp:7,kick:1.6,brass:1,smoke:2},
 shell:{v:170,boost:2.1,stop:.05,kick:1.8,smoke:5},
 smg:{v:520,jit:.06,tr:3,sp:3,brass:1},
 cannon:{v:380,kb:220,jit:.02,stop:.05,sp:8,kick:2.2,brass:1,smoke:4},
 needle:{v:720,sp:1},
 harpoon:{sp:3},
 rail:{stop:.07,sp:10,kick:1.4,smoke:3},
 armgun:{v:440,jit:.05,tr:2,stop:.015,sp:4,kick:1.3,brass:1},
 armchain:{jit:.08,tr:3,sp:2,brass:1}};
for(const k in GUNFEEL){const w=WEAPONS[k],q=GUNFEEL[k];if(!w)continue;for(const s of['v','pc','kb','dmg','n'])if(q[s]!=null)w[s]=q[s]}
Object.assign(STREAK,{rivet:[11,4],armgun:[10,3],armchain:[8,2],rifle:[26,3],cannon:[12,5],needle:[9,1]});
const GF_BRASS=['#d8b464','#a9823c','#6f5424'];let gunN=0;
// each round leaves with its own speed, and some of them burn
{const sh=shot;shot=function(x,y,a,v,d,foe,o={}){const q=!foe&&GUNFEEL[o.ty];if(!q)return sh.apply(this,arguments);gunN++;const j=q.jit?1+(random()*2-1)*q.jit:1;sh.call(this,x,y,a,v*j,d,foe,o);const s=S.shots[S.shots.length-1];if(!s)return;s.gf=o.ty;s.v0=hypot(s.vx,s.vy);if(q.tr&&gunN%q.tr===0)s.hot=1;if(q.boost){s.vx*=.55;s.vy*=.55}}}
// pellets slow down, a shell lights its motor and speeds up, both leave a trail
{const fl=fly;fly=function(s,dt){fl(s,dt);const q=s.gf&&GUNFEEL[s.gf];if(!q||paused)return;
 if(q.drag){const k=max(.25,1-q.drag*dt);s.vx*=k;s.vy*=k}
 if(q.boost){const v=hypot(s.vx,s.vy)||1,top=s.v0*q.boost,k=min(top,v+top*1.6*dt)/v;s.vx*=k;s.vy*=k;if(random()<dt*40)fx.smoke(s.x-s.vx*.02,s.y-s.vy*.02,-s.vx*.05,-s.vy*.05)}
 if(s.gf==='rifle'&&random()<dt*30)fx.smoke(s.x,s.y,0,0)}}
// firing: casings out to the side, smoke at the muzzle, a harder knock for the heavy ones, and the pellets of a close shotgun blast throw harder
{const gf=fx.gunfire;fx.gunfire=function(i,a,type,m){gf.apply(this,arguments);const q=GUNFEEL[type],p=S.p;if(!q)return;const mx=p.x+cos(a)*12,my=p.y-GUNZ+sin(a)*12;
 if(q.brass&&!still){const s=a+PI/2*(cos(a)<0?-1:1);fx.bits(p.x+cos(s)*4,p.y-GUNZ+2,GF_BRASS,1)}
 if(q.smoke)for(let k=0;k<q.smoke;k++)fx.smoke(mx,my,cos(a)*rr(20,60),sin(a)*rr(20,60));
 if(q.kick){fx.kick(a+PI,q.kick*(WEAPONS[type].shake||1));fx.punch(.012*q.kick)}}}
// a round that lands is felt: sparks back the way it came and, for the heavy ones, the world holds for a blink
{const hf=hurtFoe;hurtFoe=function(e,d,o={}){const s=o&&o.me&&o.hx!=null&&o.from?S.shots.find(z=>z.gf&&abs(z.x-o.hx)<.5):null,q=s&&GUNFEEL[s.gf];
 if(q?.close&&!FOES[e.k]?.boss){const c=hypot(e.x-S.p.x,e.y-S.p.y);if(c<q.close)o={...o,kb:(o.kb||0)*(1+1.6*(1-c/q.close))}}
 const r=hf.call(this,e,d,o);if(q){const a=atan2(s.vy,s.vx)+PI;if(q.sp)fx.sparks(s.x,s.y-(s.z??GUNZ)*.2,a,q.sp);if(q.stop)fx.stop(q.stop)}return r}}
// the sounds: a crack up top, a thump you feel, grit in the middle, the action working after, and the room answering
{const sn=snd,G=(f,n)=>({
 rivet(){const o=mixer(1,.18);noise(5200,.02,.3,'highpass');tone(210*f,60,.08,.26,'sine');crunch(2200,.07,.09,o);steel(880*f,.12,.012,o,n+.05);noise(900,.18,.12)},
 chain(){const o=mixer(1,.08);noise(4800,.016,.18,'highpass');tone(170*f,55,.05,.16,'sine');crunch(2600,.04,.05,o);noise(1200,.06,.06)},
 scatter(){const o=mixer(1,.35);duck(.7,.25);noise(6000,.025,.42,'highpass');tone(110*f,30,.26,.5,'sine');crunch(1500,.18,.16,o);noise(700,.45,.3);steel(420*f,.2,.02,o,n+.18);noise(2400,.04,.12,'bandpass',n+.2)},
 rifle(){const o=mixer(1,.5);duck(.65,.3);noise(7600,.02,.5,'highpass');tone(240*f,32,.24,.42,'sine');crunch(2800,.1,.12,o);noise(500,.7,.26);steel(1240*f,.16,.016,o,n+.32);scrape(3000,600,.3,.05,2,o,n+.06)},
 shell(){const o=mixer(1,.3);noise(800,.2,.3);tone(96*f,30,.3,.4,'sine');scrape(500,2400,.6,.1,1.5,o,n+.04);crunch(1200,.12,.08,o)},
 smg(){const o=mixer(1,.1);noise(5400,.018,.22,'highpass');tone(230*f,70,.05,.18,'sine');crunch(2400,.05,.06,o);noise(1500,.07,.07)},
 cannon(){const o=mixer(1,.45);duck(.6,.3);noise(4200,.03,.48,'highpass');tone(130*f,26,.34,.55,'sine');tone(65*f,30,.4,.3,'sine');crunch(1700,.14,.14,o);noise(600,.5,.3);steel(520*f,.3,.02,o,n+.22)},
 needle(){noise(7200,.02,.1,'highpass');tone(1700*f,500,.05,.04,'triangle');scrape(8000,2500,.08,.04,3,bus,n+.01)},
 harpoon(){const o=mixer(1,.2);noise(1500,.1,.3);tone(240*f,80,.16,.24,'sine');scrape(900,4200,.32,.08,2,o,n+.03);steel(300*f,.3,.02,o,n+.08)},
 armgun(){const o=mixer(1,.16);noise(5600,.02,.36,'highpass');crunch(2000,.07,.09,o);tone(190*f,40,.14,.32,'sine');noise(900,.14,.18);steel(700*f,.1,.01,o,n+.06)},
 armchain(){const o=mixer(1,.08);noise(5000,.016,.18,'highpass');tone(150*f,52,.06,.16,'sine');crunch(2300,.04,.05,o)}});
 snd=function(k,m){if(G(1,0)[k]&&ac&&!mute&&ac.state==='running'){const n=ac.currentTime;if(n-(lastS[k]||0)<.035)return;lastS[k]=n;G(.92+random()*.16,n)[k]();return}return sn.apply(this,arguments)}}
