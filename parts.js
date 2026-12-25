// ===== PARTS: tearing limbs off machines, grafting them on, and running every arm the rig carries =====
// str = how hard the arm hits, rt = how fast it works. aff = bonus the whole rig gets. Boss parts are listed last.
const ARMS={
 tick:{name:'Scout Foreleg',str:.85,rt:1.3,aff:['spd',4]},welder:{name:'Butcher Arm',str:1,rt:1.08,aff:['tear',15]},riveter:{name:'Gunner Arm',str:.95,rt:1.05,aff:['gun',10]},
 breacher:{name:'Ram Arm',str:1.25,rt:.82,aff:['demo',25]},bulwark:{name:'Guard Arm',str:1.08,rt:.95,aff:['guard',5]},drone:{name:'Lineman Pod Arm',str:.9,rt:1.12,aff:['reload',12]},
 longblade:{name:'Long Arm',str:1.12,rt:1,aff:['crit',5]},twinblade:{name:'Twin Arm',str:.92,rt:1.22,aff:['rate',7]},hare:{name:'Shield Forearm',str:1,rt:1.1,aff:['tear',18]},whitehare:{name:'Steady Arm',str:1.02,rt:1,aff:['gun',14]},
 foreman:{name:"Foreman's Arm",str:1.35,rt:.85,aff:['demo',50]},governor:{name:"Governor's Arm",str:1.15,rt:1.12,aff:['gun',22]},deepwell:{name:"Deepwell's Arm",str:1.45,rt:.82,aff:['hp',12]}};
const HEADS={
 welder:{name:'Butcher Head',aff:['tear',18]},riveter:{name:'Gunner Eye',aff:['gun',12]},breacher:{name:'Ram Skull',aff:['hp',10]},bulwark:{name:'Guard Mask',aff:['guard',7]},
 longblade:{name:'Round Lens',aff:['crit',7]},twinblade:{name:'Narrow Lens',aff:['rate',9]},hare:{name:'Hare Ears',aff:['spd',8]},whitehare:{name:'White Hare Ears',aff:['gun',15]},
 foreman:{name:"Foreman's Faceplate",aff:['dmg',14]},governor:{name:"Governor's Faceplate",aff:['crit',11]},deepwell:{name:"Deepwell's Faceplate",aff:['skill',20]}};
const LEGS={
 welder:{name:'Butcher Legs',aff:['spd',5]},riveter:{name:'Gunner Legs',aff:['reload',14]},breacher:{name:'Ram Legs',aff:['hp',9]},bulwark:{name:'Guard Legs',aff:['guard',6]},
 longblade:{name:'Duelist Legs',aff:['dmg',9]},twinblade:{name:'Dancer Legs',aff:['spd',9]},hare:{name:'Hare Legs',aff:['spd',12]},whitehare:{name:'White Hare Legs',aff:['spd',10]}};
const PARTS={arm:ARMS,head:HEADS,leg:LEGS},baseOf=k=>k.split('+')[0]; // 'welder+fast' is a marked machine's own colours
// where things fit on the rig
const SOCK={weapon:'Right hand',weapon2:'Left hand',weapon3:'Right back hand',weapon4:'Left back hand',arm1:'Right arm',arm2:'Left arm',arm3:'Right back arm',arm4:'Left back arm',head:'Head',legs:'Legs',plating:'Plating',boiler:'Battery',module:'Module'};
const FITS={weapon:['weapon','weapon2','weapon3','weapon4'],arm:['arm3','arm4','arm2','arm1'],head:['head'],leg:['legs'],plating:['plating'],boiler:['boiler'],module:['module']};
const HANDS=['weapon','weapon2','weapon3','weapon4'],OFF=[1,.35,.28,.28];  // damage share of each hand
const hasArm=k=>k==='weapon3'?!!S.p.eq.arm3:k==='weapon4'?!!S.p.eq.arm4:true;
const sockets=it=>FITS[it.slot].filter(hasArm),bestSock=it=>{const l=sockets(it);return l.find(k=>!S.p.eq[k])||l[0]};
function mkPart(slot,from,lvl,rar){const P=PARTS[slot][baseOf(from)],it={id:++S.id,slot,from,rar,lvl,aff:[]};finish(it,rar);it.name=P.name;const q=1+.07*rar;
 if(slot==='arm'){it.str=+(P.str*q).toFixed(2);it.rt=P.rt;it.val=round(10*RAR[rar].m*pow(lvl))}else it.val=0;
 it.aff=[[P.aff[0],round(P.aff[1]*q)],...it.aff.filter(a=>a[0]!==P.aff[0])];return it}
const bigMag=w=>w.mag&&rank('mag')?{...w,mag:ceil(w.mag*(1+.2*rank('mag')))}:w; // Deep Magazines
// everything about each hand, worked out once per gear change
function armStats(g){const p=S.p,two=!p.eq.weapon2;D.two=two;D.arms=[];
 HANDS.forEach((k,i)=>{const it=p.eq[k],arm=p.eq['arm'+(i+1)];if(i===1&&two||i>1&&!arm)return;const type=it?it.type:'claw',w=bigMag(WEAPONS[type]),gun=w.kind==='gun';
  D.arms.push({i,type,w,from:arm?.from,rate:arm?.rt||1,dmg:(it?it.val:arm.val)*D.might*(gun?1+g('gun'):1)*(arm?.str||1)*OFF[i]*(i===0&&two?1.2:1)})});
 rigFit(p.eq.head?.from,p.eq.legs?.from,[1,2,3,4].map(i=>p.eq['arm'+i]?.from))}
const cycle=A=>A.w.swing+(A.w.mag?A.w.rl/A.w.mag/D.reload:0),armDps=A=>A.dmg*A.w.dmg*(A.w.n||1)*(A.i?1:(2+A.w.fin*D.fin)/3)*D.rate*A.rate/cycle(A)*(1+D.crit),dps=()=>D.arms.reduce((n,A)=>n+armDps(A),0);

// ---- the arms at work. Hand 0 keeps its swing on the hero itself, the others in p.ar ----
const armState=i=>i?((S.p.ar||(S.p.ar={}))[i]||(S.p.ar[i]={sw:-1,hit:0,cb:0,cbt:0,ct:0,face:0})):S.p;
function reload(st,A){if(A.w.mag&&!(st.rl>0)&&st.am<A.w.mag){st.rl=A.w.rl;snd('mag')}}
function armStep(A,fire,dt){const p=S.p,st=armState(A.i),w=A.w,gun=w.kind==='gun',rate=D.rate*A.rate*(p.ov?1.3:1),main=!A.i;
 if(st.ty!==A.type){st.ty=A.type;st.am=w.mag||0;st.rl=0;st.sw=-1}
 if(st.rl>0&&(st.rl-=dt*D.reload)<=0){st.rl=0;st.am=w.mag;snd('mag')}
 if(!main){st.ct=max(0,st.ct-dt);
  if(A.i>1){const t=target(gun?w.v*w.life*.9:w.reach+8),wish=t?atan2(t.y-p.y,t.x-p.x):p.face;st.face+=angDiff(wish,st.face)*min(1,dt*14);st.t=!!t;if(fire&&!gun&&!t&&!ray(p.x,p.y,p.face,w.reach))fire=false}else st.face=p.face}
 st.act=st.sw>=0||fire&&!(st.rl>0)?.5:max(0,(st.act||0)-dt); // how long the weapon stays up after use
 if(gun&&st.am<=0)reload(st,A);
 if(fire&&st.sw<0&&fresh()&&!(p.kt>0)&&!(p.par>0)&&!(p.dash>0)&&!(p.fx>0)&&!(p.jump>0)&&!(gun&&st.rl>0)){st.cb=main&&!gun&&p.cbt>0?((p.cb||0)+1)%3:main||gun?0:1-(st.cb||0);if(main){p.sa=p.pf>0?1-p.pf/PARRY.beat:null;p.pf=0}st.sw=0;st.hit=0;st.lg=0;spend(w.sta*(A.i>1?.3:A.i&&!gun?.7:1));if(main)want.hit=0;if(!gun)snd(A.type==='hammer'?'servo':'swing')}
 if(st.sw>=0){const fin=main&&!gun&&st.cb===2;st.sw+=dt*rate/(w.swing*(fin?1.25:1));
  if(main&&st.sw>w.hit-.12&&!st.lg){st.lg=1;const L=w.step*(fin?1.7:1);p.vx+=cos(p.face)*L;p.vy+=sin(p.face)*L}
  if(st.sw>w.hit&&!st.hit){st.hit=1;if(gun)st.am--;strike(A,st)}
  if(st.sw>=1){st.sw=gun&&fire&&st.am>0&&!(st.rl>0)?-.001:-1;if(main)p.cbt=.5}}}
function strike(A,st){const p=S.p,w=A.w,a=st.face,main=!A.i,fin=main&&p.cb===2,m=A.dmg*w.dmg*p.pow*(fin?w.fin*D.fin:1),bd=w.demo*D.demo*(fin?1.6:1)*(main?1:.6),heavy=A.type==='hammer'||fin,k=main?1:.45,tear=w.tear;
 if(w.kind==='gun'){const n=w.n||1;for(let q=0;q<n;q++)shot(p.x+cos(a)*8,p.y+sin(a)*8,a+(n>1?(q/(n-1)-.5)*w.sp*2+rr(-.05,.05):rr(-w.sp,w.sp)),w.v*(n>1?rr(.85,1.1):1),m,0,{life:w.life,b:bd,r:3,kb:w.kb,tear,pc:w.pc,he:w.he,ty:A.type});
  p.vx-=cos(a)*w.rec*k;p.vy-=sin(a)*w.rec*k;fx.kick(a+PI,w.shake*k);if(w.shake>3)fx.shake(w.shake*k);fx.gunfire(A.i,a,A.type);snd(A.type);return}
 const seen=new Set,spin=fin&&(A.type==='cutter'||A.type==='blade'),slam=fin&&A.type==='hammer',reach=(w.reach+(fin?A.type==='spear'?11:4:0))*(fin?D.reach:1);let any=0,hits=0;
 const o={from:p,kb:w.kb*(fin?1.5:1)*k,heavy:heavy&&main,stun:fin?.35:0,tear,fin};
 if(slam){const x=p.x+cos(a)*19,y=p.y+sin(a)*19;fx.crater(x,y,15);fx.ring(x,y,30,'#d8d2bb');fx.dust(x,y,12);circleTiles(x,y,17,bd,1);for(const e of S.E)if(!e.dead&&hypot(e.x-x,e.y-y)<25*D.reach+FOES[e.k].r){hurtFoe(e,m,{...o,stun:.45});hits++}any=1}
 else{const N=spin?9:2,sp=spin?PI/9:w.arc/2;
 for(let q=-N;q<=N;q++)for(let d=4;d<=reach;d+=3){const x=floor((p.x+cos(a+q*sp)*d)/T),y=floor((p.y+sin(a+q*sp)*d)/T);if(solid(x,y)){const id=y*W+x;if(!seen.has(id)){seen.add(id);if(hurtTile(x,y,bd,1)){any=1;fx.sparks(x*T+8,y*T+8,a+PI,3)}}break}}
 for(const e of S.E){if(e.dead)continue;const r=FOES[e.k].r,dx=e.x-p.x,dy=e.y-p.y,d=hypot(dx,dy);if(d>reach+r+3)continue;const da=abs(angDiff(atan2(dy,dx),a));
  if(spin||d<r+7||(w.kind==='thrust'?abs(sin(da)*d)<r+(fin?9:5)&&da<1.5:da<w.arc*1.9+r/max(d,1)))if(ray(p.x,p.y,atan2(dy,dx),max(0,d-r-3))===null||d<16){hurtFoe(e,m,o);any=1;hits++}}}
 if(any){fx.shake(w.shake*(fin?1.6:1)*k);fx.kick(a,w.shake*(fin?1.8:1.2)*k);if(main)fx.stop(w.stop*(fin?1.6:1)*(hits?1:.6));if(main&&(heavy||fin))fx.punch(fin?.035:.015);snd(heavy?'slam':'hit');if(hits)snd('flesh')}else if(heavy)snd('whoosh')}

// ---- taking machines apart ----
const LIMBS=e=>MECH[e.k]&&e.k!=='kettle',lost=(e,s)=>!!e.lost&&e.lost.includes(s);
const slotOf=s=>s==='H'?'head':s==='l'||s==='r'?'leg':'arm';
const legsLost=e=>lost(e,'l')+lost(e,'r'),skin=e=>e.el&&MECH[e.k]?e.k+'+'+e.el:e.k,sinkOf=e=>legsLost(e)===2?MECH[e.k].ll-4:0; // no legs: it drags itself along
const stump=(e,s)=>{const o=MECH[e.k],a=facing(e.dir),q=(s==='L'||s==='l'?-1:1)*(a===1?-1:1)*(a===2&&cos(e.dir)<0?-1:1),y=e.y+sinkOf(e);return s==='H'?[e.x,y-o.ll-o.th]:slotOf(s)==='leg'?[e.x+q*o.tw*.25,y-o.ll*.6]:[e.x+q*o.W,y-o.ll-o.th*.6]};
// the part under the cursor, if the cursor is on this machine
function aimedPart(e){if(!aim.on||TOUCH)return null;const o=MECH[e.k],x=aim.x+cam.x-e.x,up=e.y+FOES[e.k].r+sinkOf(e)-(aim.y+cam.y),boss=FOES[e.k].boss;if(abs(x)>o.W+9||up<-5||up>o.ll+o.th+o.hh+14)return null;
 const side=(a,b)=>{const l=[a,b].filter(s=>!lost(e,s));return l.length?l.sort((p,q)=>abs(stump(e,p)[0]-e.x-x)-abs(stump(e,q)[0]-e.x-x))[0]:null};return boss?side('L','R'):!lost(e,'H')&&onHead(e)?'H':up<o.ll*.85?side('l','r'):side('L','R')}
const NEED={H:1.1,L:.6,R:.6,l:.6,r:.6}; // damage to one part, as a share of the hull, before it goes
function wound(e,d,o){ // each part takes its own damage, apart from hull; blades take parts off clean, hammers just ruin them
 if(!LIMBS(e)||o.quiet)return;const boss=FOES[e.k].boss,t=d*(o.tear||.4)*(1+D.tear),left=(boss?['L','R']:['L','R','l','r',...(e.hp<e.mx*.5?['H']:[])]).filter(s=>!lost(e,s));let s=o.env||o.blast?null:aimedPart(e);
 if(!s){if(!e.lim||lost(e,e.lim))e.lim=left.length?pick(left):null;s=e.lim}if(!s)return;
 const w=e.pw||(e.pw={});w[s]=(w[s]||0)+t;if(w[s]>e.mx*(boss?.3:NEED[s])){w[s]=0;sever(e,s,(o.tear||0)<.8?'crush':'cut',o.from)}}
function dropPart(e,slot,rar,a){if(!PARTS[slot][e.k])slot='arm';if(!PARTS[slot][e.k])return;S.items.push({k:'item',it:mkPart(slot,skin(e),e.lvl,rar),x:e.x,y:e.y,t:.55,vx:cos(a)*rr(40,80),vy:sin(a)*rr(30,60)})}
function sever(e,s,how,from){if(lost(e,s))return;const[x,y]=stump(e,s);e.lost=(e.lost||'')+s;e.lim=null;e.bl=how==='rip'?3.2:2.4;e.bs=s;const boss=FOES[e.k].boss,a=from?atan2(e.y-from.y,e.x-from.x):random()*6.3,slot=slotOf(s);
 fx.blood(x,e.y,a,how==='rip'?46:s==='H'?44:30,e.y-y);fx.blood(x,e.y,a+PI,10,e.y-y);snd('tear');fx.stop(.06);fx.punch(.03);if(!boss)e.stun=max(e.stun,slot==='leg'?.9:.5);
 if(how==='rip'||boss||how==='cut'&&random()<.4)dropPart(e,slot,boss?how==='rip'?3:2:min(3,(e.el?1:0)+(how==='rip'?1:0)+(random()<.18?1:0)),a);else fx.gib(x,e.y,e.y-y,slot,skin(e),a);
 if(s==='H'||how==='rip')fx.num(e.x,e.y-34,s==='H'?'Head off':'Ripped off','#e8b45a');S.p.torn=(S.p.torn||0)+1;job('limbs');
 if(s==='H'&&!boss){e.hp=0;if(!e.dead)kill(e,{from})}}
let rip=null; // {e, s, t} while the hero has hold of a machine
const canRip=e=>!e.dead&&LIMBS(e)&&e.st!=='under'&&e.st!=='idle'&&(FOES[e.k].boss?e.st==='daze'&&!(lost(e,'L')&&lost(e,'R')):e.stun>0||e.hp<e.mx*.35);
const ripTarget=()=>{if(rip||cut||S.p.over||S.p.jump>0)return null;let b=null,m=1e9;for(const e of S.E){if(!canRip(e))continue;const d=hypot(e.x-S.p.x,e.y-S.p.y);if(d<FOES[e.k].r+26&&d<m){m=d;b=e}}return b};
function startRip(e){const ok=s=>s&&!lost(e,s)&&!(FOES[e.k].boss&&s!=='L'&&s!=='R'),s=[aimedPart(e),'R','L','H','l','r'].find(ok);if(!s)return;const a=atan2(S.p.y-e.y,S.p.x-e.x);rip={e,s,t:0,a};S.p.sw=-1;S.p.dash=0;snd('servo');snd('growl')}
function ripStep(dt){const p=S.p,{e,s}=rip,f=FOES[e.k];rip.t+=dt*D.rip;p.inv_t=max(p.inv_t,.25);p.face=rip.a+PI;const R=f.r+9,tx=e.x+cos(rip.a)*R,ty=e.y+sin(rip.a)*R*.8;move(p,(tx-p.x)*min(1,dt*16),(ty-p.y)*min(1,dt*16),4.5);
 if(!rip.done){if(e.dead){rip=null;return}if(f.boss)e.tm=max(e.tm,.6);else e.stun=max(e.stun,.3);if(random()<dt*30){const[x,y]=stump(e,s);fx.blood(x,e.y,rip.a+rr(-1,1),2,e.y-y)}fx.shake(1.5+rip.t*4)}
 if(rip.t>.42&&!rip.done){rip.done=1;p.hp=min(D.hp,p.hp+D.hp*.04);p.pr=min(D.pr,p.pr+12);sever(e,s,'rip',p);if(!e.dead)hurtFoe(e,e.mx*(f.boss?.07:.25),{from:p,kb:200,env:1});fx.shake(8);fx.kick(p.face+PI,6);p.vx+=cos(rip.a)*150;p.vy+=sin(rip.a)*150}
 if(rip.t>.6)rip=null}
