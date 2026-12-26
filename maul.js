// ===== MAUL: how the things in flesh.js move, and how they hurt you. What each move looks like, reaches and costs is in the table FLESH there =====
const NOPART={drag:'lr',bloom:'LRlr',pillar:'LRlrH',sac:'LRlr'}; // what can't come off them, because it is not there or there is too much of it
const HANG=46;                                                 // how high a Chandelier hangs over the street
const STRIDEF={chair:42,drag:30,bloom:17,twoup:20,neck:19,pillar:15,crawler:18}; // pixels it covers in one round of steps
const REDCUE={kettle:1,bloom:1,sac:1};                          // attacks no guard can turn aside: their star is red
const moveOf=e=>FLESH[e.k]?.moves[e.mi||0],sizeF=e=>mechOf(e).b.k||1,noGuard=e=>!!REDCUE[e.k]||e.st==='maul'&&!!moveOf(e).red;
const paceF=e=>PACE.tempo*(e.el==='fast'?1.25:1)*(FOES[e.k].boss?e.mad?1.42:1.18:1); // how fast its moves go by

// ---- what it looks like it is doing ----
// The pose is a row of whole numbers (see beastArt). A move that was cut short runs back the way it came, or on to its end, so nothing ever jumps
function fleshNow(e,R,now){const F=FLESH[e.k],k=sizeF(e),dt=R.seen===undefined?0:clamp(now-R.seen,0,.05),dx=e.x-R.x,dy=e.y-R.y,go=hypot(dx,dy),st=e.st,stun=e.stun>0||e.rk>0||st==='daze',y0=R.yaw,ez=q=>1-Math.exp(-dt*q);R.seen=now;R.x=e.x;R.y=e.y;
 if(dt&&go<20)R.v+=(go/dt-R.v)*min(1,dt*12);
 const on=!stun&&(st==='walk'||FOES[e.k].boss&&st==='rest'&&!(e.mw>0))&&R.v>4&&!(e.up>0),dash=st==='maul'&&!!moveOf(e).run&&R.v>30;R.yaw+=angDiff(e.dir,R.yaw)*ez(st==='maul'?20:8);
 if(on||dash)R.ph=(R.ph+go/((STRIDEF[e.k]||18)*k*(dash?1.9:1))*(dx*cos(e.dir)+dy*sin(e.dir)<-.4*go?-1:1)+1)%1;R.am+=((on?1:0)-R.am)*ez(9);
 // the mass is late on every turn, swings past, and settles
 if(dt){const w=(R.yaw-y0)/dt;R.lv=(R.lv||0)+(-(R.la||0)*80-(R.lv||0)*8-w*44)*dt;if((e.ht||0)>(R.ht||0)+.03)R.lv+=(random()<.5?-1:1)*(e.ht>.2?26:15);R.ht=max(0,e.ht||0);R.la=clamp((R.la||0)+R.lv*dt,-3,3)}
 if(st==='maul'||st==='rest'&&e.mw>0){R.mi=e.mi;R.mt=e.mw+since()*paceF(e)}else if(R.mt>0){const m=F.moves[R.mi];R.mt+=(R.mt<m.hit?-4:3)*dt;if(R.mt>=m.end)R.mt=0}
 R.cr+=((st==='dead'?.6:stun?.8:st==='idle'||st==='intro'?1:0)-R.cr)*ez(stun?14:7);
 const m=R.mt>0,sway=sin(R.ph*PI*2)*.9*R.am,br=on||m?0:[0,1,2,3,2,1][floor((clock*(stun?1.4:.42)+(e.br??(e.br=random()*4)))*6)%6],hangs=e.k==='sac'&&e.up>7;
 R.fc=[((round(R.yaw/(PI*2)*YAWS)%YAWS)+YAWS)%YAWS,on||dash||R.am>.17?floor(R.ph*PHASES)%PHASES:hangs?floor((clock*.3+(e.br||0))%1*PHASES):0,0,round(R.am*3),round(clamp(R.cr,0,1)*4),e.k==='sac'?hangs&&st==='maul'?2:0:m?max(1,round(R.mt*FT)):0,br,e.k==='sac'?hangs?0:1:m?R.mi:0,round(clamp((R.la||0)+sway,-2,2))];return R}
// Drawing one costs a few milliseconds, so no more than two new pictures are made in one go. Whoever is left out keeps the last one for a moment
const FBUDGET=6;let fleshAt=-1,fleshMs=0;
function fleshLate(R,key){if(clock!==fleshAt){fleshAt=clock;fleshMs=0}return fleshMs>FBUDGET&&!still&&R.im&&R.ik===key}

// ---- starting a move, and going through with it ----
function maul(e,i){const M=FLESH[e.k].moves[i];e.st='maul';e.mi=i;e.mw=.0001;e.mh=0;e.cq=0;e.tm=e.tw=M.hit;snd('lurch',FOES[e.k].mass);if(M.wind>.9)snd('growl')}
const hitLimb=(e,h)=>!h.by||!lost(e,h.by);
function maulStep(e,dt,d,to,pw,p){const f=FOES[e.k],F=FLESH[e.k],M=moveOf(e),k=sizeF(e),q=dt*paceF(e),a=e.mw,b=e.mw+=q;
 if(b<M.hit-.16){const t=faceTo(e,to),v=(F.turn||9)*dt;e.dir+=clamp(angDiff(t,e.dir),-v,v)}
 if(M.drop){dropStep(e,M,a,b,d,to,pw,p,q);return}
 if(M.run&&b>M.run[0]&&a<M.run[1]&&!(M.run[3]&&d<M.run[3])){const x=e.x,y=e.y,h=move(e,cos(e.dir)*M.run[2]*q,sin(e.dir)*M.run[2]*q,f.r);if(random()<dt*40){fx.dust(e.x-cos(e.dir)*8,e.y+4,1);if(e.k==='drag')fx.blood(e.x,e.y,e.dir+PI,1,3)}if(h&&M.wall&&[HULL,GATE,CONC,-1].includes(at(...h))){e.st='daze';e.tm=1.9;e.mw=0;e.nxt=null;fx.shake(11);fx.stop(.08);fx.punch(.03);fx.dust(e.x+cos(e.dir)*20,e.y+sin(e.dir)*20,26);fx.blood(e.x,e.y,e.dir+PI,24,30);snd('boom');snd('slam');snd('wail');return}
  if(h&&!(e.bmp>S.time)){e.bmp=S.time+.2;hurtTile(...h,f.mass>2?6:3);fx.shake(2)}}
 if(M.spin&&b>M.spin[0]&&a<M.spin[1]){e.dir+=PI*2*M.spin[2]*q/(M.spin[1]-M.spin[0]);if((e.wh=(e.wh||0)-dt)<=0){e.wh=.16;snd('swing');fx.dust(e.x+rr(-9,9),e.y+4,2)}}
 if(M.bare&&bareStep(e,M,b,dt,d,to,p))return;
 if(M.burst&&a<M.hit&&b>=M.hit){e.hp=0;kill(e,{env:0,burst:1});return}
 if(a<M.hit&&b>=M.hit)maulLands(e,M,k);
 M.hits.forEach((h,i)=>{const t=h.t??M.hit;if(b<t||a>=t+(h.live||.07)||e.mh>>i&1||e.st!=='maul'||!hitLimb(e,h))return;const D=hypot(p.x-e.x,p.y-e.y),F_=e.dir+(h.o||0);
  if(D<h.r*k+4&&(D<9||h.a>=PI||abs(angDiff(atan2(p.y-e.y,p.x-e.x),F_))<h.a+4/D)&&(D<18||p.fake||sees(e,p))){e.mh|=1<<i;const hp=S.p.hp;if(M.red&&!p.fake)hurtHero(pw*h.k,e.x,e.y,0);else if(meet(p,pw*h.k,e)==='p'){e.mw=0;return}if(S.p.hp<hp){fx.kick(e.dir,4);fx.stop(.05)}}});
 if(e.st!=='maul'&&e.st!=='rest'){e.mw=0;return}
 const last=max(...M.hits.map(h=>(h.t??M.hit)+(h.live||.07)),M.run?.[1]||0);
 if(e.st==='maul'&&b>last+.05){e.st='rest';e.tm=9}
 if(b>=M.end){e.st='walk';e.mw=0;e.wait=rr(...(F.gap||[.7,1.5]));if(f.boss){e.st='rest';e.tm=rr(.35,.8)/(e.mad?1.4:1);if(e.nxt!=null){const i=e.nxt;e.nxt=null;if(M_ok(e,i)&&d<80)maul(e,i)}}}}
const M_ok=(e,i)=>FLESH[e.k].moves[i].hits.some(h=>hitLimb(e,h));
// the ground takes it at the same moment you would
function maulLands(e,M,k){const h=M.hits[0]||{r:0};e.hitT=.2;if(M.throws){flingF(e,M);return}
 if(M.bare){fx.ring(e.x,e.y-30,60,'#ff4d3a');fx.blood(e.x,e.y,random()*6.3,50,20);fx.shake(9);ring(e,e.mad?14:10,96,FOES[e.k].dmg*sting(e)*.6,random());snd('tear');snd('wail');snd('boom');return}
 if(M.slam&&hitLimb(e,h))for(const o of M.hits.length>1&&e.k==='twoup'?[0,PI]:[0]){const x=e.x+cos(e.dir+o)*M.slam*k,y=e.y+sin(e.dir+o)*M.slam*k,big=FOES[e.k].mass>2.5;if(FOES[e.k].boss){fx.crater(x,y,21);fx.dust(x,y,26);fx.shake(M.wave?11:7);fx.stop(.04);snd('boom');circleTiles(x,y,24,9);if(M.wave)quake(x,y,M.wave[0],M.wave[1],FOES[e.k].dmg*sting(e)*.6)}fx.crater(x,y,big?15:10);fx.dust(x,y,big?16:9);fx.shake(big?6:3);snd('slam');circleTiles(x,y,big?16:12,big?5:3);if(e.mini)miniLands(e,x,y)}
 else{snd('swing');snd('lurch',1);const r=h.r*k*.62;circleTiles(e.x+cos(e.dir)*r,e.y+sin(e.dir)*r,12,2);if(e.mini&&!M.run)miniLands(e,e.x+cos(e.dir)*18,e.y+sin(e.dir)*18)}}
// A Chandelier drifts after you while it gathers itself, lets go, and lies there until it has climbed back up
function dropStep(e,M,a,b,d,to,pw,p,q){const h=M.hits[0];
 if(b<M.wind){const v=min(d,FOES[e.k].spd*.8*q*(1-b/M.wind));move(e,cos(to)*v,sin(to)*v,5);e.up=HANG+6*sin(b/M.wind*PI*.5)}
 else if(b<M.hit)e.up=(HANG+6)*(1-((b-M.wind)/(M.hit-M.wind))**2);
 else if(a<M.hit){e.up=0;e.hi=0;e.box=undefined;fx.crater(e.x,e.y,14);fx.dust(e.x,e.y,18);fx.blood(e.x,e.y,random()*6.3,14,4);fx.shake(6);snd('slam');snd('lurch',3);circleTiles(e.x,e.y,17,6);if(!p.fake&&d<h.r+4){hurtHero(pw*h.k,e.x,e.y,0);if(d<20){const a=d>1?to:e.dir;p.vx+=cos(a)*210;p.vy+=sin(a)*210}}else if(p.fake&&d<h.r+6)meet(p,pw*h.k,e);if(e.mini)miniLands(e,e.x,e.y)}
 else if(e.st==='maul'&&b>M.hit+.1){e.st='rest';e.tm=9}
 if(b>=M.end){e.st='walk';e.mw=0;e.wait=rr(1.2,2)}}
// once a tick, before anything else about it: where it hangs, what it takes to bring it down
function hangStep(e,dt){if(e.up===undefined){e.up=HANG;e.hh=e.hp}
 if(e.up>0&&(e.stun>0||e.rk>0||e.hp<e.hh-e.mx*.24)){if(!(e.fall>0)){e.fall=1;snd('snap');e.stun=max(e.stun||0,.5)}e.fv=(e.fv||0)+900*dt;e.up=max(0,e.up-e.fv*dt);if(!e.up){e.fall=e.fv=0;e.st='walk';e.mw=0;e.stun=max(e.stun,1.7);fx.dust(e.x,e.y,14);fx.blood(e.x,e.y,random()*6.3,18,4);fx.shake(4);snd('slam');snd('lurch',3);circleTiles(e.x,e.y,13,3);fx.num(e.x,e.y-34,'Cut down','#ffd9a0')}}
 else if(e.st==='idle')e.up=HANG;if(!(e.up>0))e.hh=e.hp;
 e.hi=e.up>20?1:0;e.z=e.up+10;e.box=e.hi?[12,-e.up-26,-e.up+4]:undefined}

// The picture of it holds only the first stretch of what it hangs from. The rest goes on up, past the edge of the screen, and trails a little behind when it moves
function ropesUp(e,R,x,y){const O=R.im?.out.ends;if(!O||e.fall>0||e.st==='dead')return;const E=O.map(q=>[q[0]-R.im.ox,max(1,q[1])-R.im.oy-SOLE]),top=cam.y-6,q=min(1,cutDt*5);R.tx=(R.tx||0)+(((R.px===undefined?0:(e.x-R.px)/max(cutDt,.004))-(R.tx||0))*q);R.px=e.x;const lag=still?0:clamp(R.tx,-60,60)*.32,Y1=y+max(...E.map(p=>p[1]))+3;
 for(let yb=Y1;yb>top;yb-=140)lit(x,yb,()=>{E.forEach(([a,b],i)=>{const C=i&1?CORD:PULP;for(let v=round(min(yb,y+b+3)),v1=max(floor(top),round(yb-140));v>v1;v--){const h=max(0,y+b-v),X=round(x+a+a*h*.0035-lag*(h/130)**2+sin(clock*1.1+i*1.7+h*.02)*min(1,h/90));box(LINE,X-1,v,3,1);box(C[(v+i*3)%11<1?1:0],X,v,1,1)}})},0,62,146,{ly:e.y},4)}

// ---- when it lands, for the star, and where, for the floor ----
function maulDue(e,d){const M=moveOf(e),q=paceF(e);if(e.st!=='maul')return null;let m=1e9;M.hits.forEach((h,i)=>{const t=h.t??M.hit;if(e.mw<t+(h.live||0)&&!(e.mh>>i&1)&&hitLimb(e,h))m=min(m,max(0,(M.run?max(t,M.run[0]+max(0,d-h.r*sizeF(e)-4)/M.run[2]):t)-e.mw)/q)});return m>9?null:m}
function maulZone(e,x,y){const M=moveOf(e),k=sizeF(e),u=clamp(e.mw/M.hit,0,1),c=noGuard(e)?'#d8452e':'#d9c08a',go=M.run,A=.16+.4*u*u;if(!M.hits.length||e.mw>max(...M.hits.map(h=>h.t??M.hit))+.02)return;
 if(go){const L=go[2]*(go[1]-go[0]),w=M.hits[0].r*.62*k,C=cos(e.dir),S_=sin(e.dir);if(e.mw>go[0]+.1)return;g.globalAlpha=A;for(const s of[-1,1])for(let q=8;q<L;q+=3)box(c,x+C*q-S_*s*w,y+S_*q+C*s*w,2,1);g.globalAlpha=.07+.1*u;for(let q=8;q<L*u;q+=2)for(let s=-w+2;s<w-1;s+=2)box(c,x+C*q-S_*s,y+S_*q+C*s,2,2);g.globalAlpha=1;return}
 for(const h of M.hits){if(!hitLimb(e,h)||(h.t??M.hit)>M.hit&&e.mw<M.hit)continue;const r=h.r*k,F=e.dir+(h.o||0);if(h.a>=PI){g.globalAlpha=.06+.1*u;disk(x,y,r*u,c);g.globalAlpha=A;circ(x,y,r,c)}else{g.globalAlpha=.06+.1*u;wedge(x,y,F,h.a,max(4,r*u),0,c);g.globalAlpha=A;wedge(x,y,F,h.a,r,1,c)}}g.globalAlpha=1}

// ---- what it wants ----
// the one with a face at each end turns whichever is nearer
const faceTo=(e,a)=>e.k==='twoup'&&abs(angDiff(a,e.dir))>PI/2?a+PI:a;
const squareOn=(e,to,w=.55)=>abs(angDiff(faceTo(e,to),e.dir))<w;
// a Landlord walks behind its own hand
const PALM={soak:.72,arc:1.05,hits:4,mend:3.5,open:1.5};
const fleshGuard=e=>e.k==='pillar'&&e.st==='walk'&&!(e.stun>0)?PALM:null;
Object.assign(RIVALS,{
 drag(e,c){const{d,to,los,chase}=c,arm=!lost(e,'R'),dir=squareOn(e,to);if(arm&&d<35&&e.wait<0&&dir)maul(e,0);else if(los&&dir&&e.wait<0&&d<94&&(arm?d>42:1)&&(e.lpT||0)<S.time){e.lpT=S.time+4.4;maul(e,1)}else if(d>(arm?25:18))chase();else e.dir=turn(e,to)},
 bloom(e,c){const{d,to,chase}=c;if(d<25&&e.wait<0)maul(e,0);else if(d>16)chase();else e.dir=turn(e,to)},
 twoup(e,c){const{d,to,chase}=c,two=!lost(e,'L')&&!lost(e,'R');if(d<33&&e.wait<0&&(e.bn||0)%3===2&&two){e.bn++;maul(e,1)}else if(d<32&&e.wait<0&&squareOn(e,to)&&hitLimb(e,{by:abs(angDiff(to,e.dir))>PI/2?'L':'R'})){e.bn=(e.bn||0)+1;maul(e,0)}else if(d<32&&e.wait<0&&(!two)&&(lost(e,'L')!==lost(e,'R'))){e.dir=to+(lost(e,'R')?PI:0);maul(e,0)}else if(d>23)chase();else e.dir=turn(e,to)},
 neck(e,c){const{d,to,los,chase,back,lean}=c,dir=squareOn(e,to,.4);if(los&&dir&&d>37&&d<62&&e.wait<0)maul(e,1);else if(dir&&d<=40&&e.wait<0)maul(e,0);else if(!los||d>54)chase();else if(lean(33,42))back();else e.dir=turn(e,to)},
 pillar(e,c){const{d,to,chase}=c;if(d<37&&e.wait<0&&squareOn(e,to,.8)){e.bn=(e.bn||0)+1;maul(e,d<33&&(e.bn%2===0||!squareOn(e,to,.4))?1:0)}else if(d>25)chase();else e.dir=turn(e,to)},
 // it runs rings round you like the dogs do, a little closer, and never blinks
 crawler(e,c){const{d,to,s,dt,los,nl,chase,f}=c,n=e.hs||(e.hs=random()<.5?1:-1);if(los&&d>24&&d<(nl?40:88)&&e.wait<0&&!S.E.some(o=>o!==e&&!o.dead&&o.k==='crawler'&&o.st==='maul')){e.dir=to;maul(e,0);snd('growl')}
  else if(nl||!los||d>76)chase();else{const a=d<36?to+PI-n*.7:d>54?to+n*1.05:to+n*1.5,x=e.x,y=e.y;move(e,cos(a)*s,sin(a)*s,f.r);if(hypot(e.x-x,e.y-y)<s*.4&&S.time>(e.bT||0)){e.hs=-n;e.bT=S.time+.5}else e.dir+=angDiff(a,e.dir)*min(1,dt*7)}},
 sac(e,c){const{d,to,s,dt,p}=c;if(e.up<HANG){if(!(e.wait>0&&!e.up))e.up=min(HANG,e.up+dt*(14+e.up*1.6));return}if(d<13&&e.wait<0){maul(e,0);return}if(d>4){if(d<120&&sees(e,p)){move(e,cos(to)*s,sin(to)*s,FOES.sac.r);e.dir+=clamp(angDiff(to,e.dir),-dt*2,dt*2)}else c.chase()}}});

// ===== THE SECOND CHAIR: what sits at the end of the city. Its moves are the row chair in FLESH =====
// Its chest comes open and pulls you in. Hurt what is inside enough before it lets go and it shuts again, and lies there
const BARE={from:.45,pull:52,need:.045,daze:2.6};
function bareStep(e,M,b,dt,d,to,p){if(b<BARE.from){e.h0=e.hp;return false}e.op=max(e.op||0,.12);if(b>=M.hit||e.st!=='maul')return false;
 if(!p.fake&&d>24&&!(p.dash>0)&&!unveil())move(S.p,-cos(to)*BARE.pull*dt,-sin(to)*BARE.pull*dt,4.5);if(random()<dt*26){const a=random()*6.3,r=rr(40,90),x=e.x+cos(a)*r,y=e.y+sin(a)*r*.7;fx.dust(x,y,1)}
 if(e.h0-e.hp<e.mx*BARE.need)return false;e.st='daze';e.tm=BARE.daze;e.mw=0;e.op=BARE.daze;e.nxt=null;fx.stop(.12);fx.shake(8);fx.punch(.03);fx.blood(e.x,e.y+4,PI/2,50,30);snd('smash');snd('wail');fx.num(e.x,e.y-70,'Shut','#ffd9a0');return true}
// it pulls lumps off itself and throws them where you will be
function flingF(e,M){const p=quarry(e),n=M.throws+(e.mad?2:0),m=tipOf.get(e),pw=FOES[e.k].dmg*sting(e);snd('tear');snd('whip');fx.blood(e.x,e.y,e.dir,20,60);for(let i=0;i<n;i++){const L=.5+i*.16,x=p.x+(p.ux||0)*L+(i?rr(-46,46):0),y=p.y+(p.uy||0)*L+(i?rr(-40,40):0);mark(x,y,20,.85+i*.13,pw*.8,{b:4,arc:1,meat:1,sx:m?m[0]:e.x,sy:m?m[1]:e.y-70})}}
function chairStep(e,dt,d,to,pw,p,sp,mad,go,rest){
 if(e.st==='maul'||e.st==='rest'&&e.mw>0){maulStep(e,dt,d,to,pw,p);return}
 if(e.st==='drop'||e.st==='bounce'){maimStep(e,dt,d,to,pw,sp,mad,go,rest);return} // its fists are gone: it throws its weight around
 if(e.st!=='rest'){rest(.4);return}
 if(d<27&&!p.fake&&!(p.dash>0)&&!p.over)move(S.p,cos(to)*(27-d)*.18,sin(to)*(27-d)*.18,4.5); // you can't stand inside it
 const v=FLESH.chair.turn*dt*(mad?1.3:1);e.dir+=clamp(angDiff(to,e.dir),-v,v);
 if(d>44){const x=e.x,y=e.y;go(to,FOES.chair.spd*sp*(d>120?1.35:1));e.stp=(e.stp||0)+hypot(e.x-x,e.y-y);if(e.stp>21){e.stp=0;snd('stomp');fx.shake(1.6);const a=random()*6.3;fx.dust(e.x+cos(a)*24,e.y+12+sin(a)*14,3)}}
 if(e.tm>=0||abs(angDiff(to,e.dir))>.6)return;
 if(armless(e)&&e.last!==9&&random()<.62){e.last=9;if(!legsOf(e)&&random()<.5){e.st='bounce';e.n=0;e.tm=e.tw=.6/sp;e.ba=to;snd('servo');snd('growl')}else dropStart(e,sp);return}
 const L=[],near_=d<66;if(near_){L.push(0,1,2,3);if(d<40)L.push(3,2)}else if(d<115)L.push(5,4,5);else L.push(4,5);if(!M_ok(e,0)&&!M_ok(e,1)||!near_)L.push(4);
 if((mad||e.hp<e.mx*.75)&&d<130&&(e.opT||0)<S.time){e.opT=S.time+(mad?13:19);e.n=6}else{let i,q=0;do i=pick(L);while((i===e.last||FLESH.chair.moves[i].hits.length&&!M_ok(e,i))&&q++<12);e.n=i}
 e.last=e.n;e.nxt=e.n===0&&random()<(mad?.8:.45)?1:e.n===1&&mad&&random()<.6?2:e.n===3&&mad&&random()<.5?0:null;maul(e,e.n)}
// something this big gets thin when you are behind it, so you never lose yourself
function thinOut(e,R){const p=S.p,b=mechOf(e).b,k=b.k||1,hid=p.y<e.y+2&&p.y>e.y-(b.z+b.top)*k*.95&&abs(p.x-e.x)<b.long*k+4;return R.ve=(R.ve??1)+((hid?.42:1)-(R.ve??1))*(1-Math.exp(-(cutDt||.016)*9))}
// a lump in the air: round, wet, a cord trailing off it
function lumpPut(x,y,a){x=round(x);y=round(y);for(let i=0;i<5;i++)box(CORD[i&1],x-cos(a)*(6+i*2)-1,y-sin(a)*(6+i*2)-1,2,2);disk(x,y,6.4,INK);disk(x,y,5.4,PULP[2]);disk(x-.8,y-1,4.2,PULP[1]);disk(x-1.6,y-2,2.4,PULP[0]);box(WET,x-3,y-4,2,1)}
// the view leans towards it, and up, because it is taller than you
const seated=()=>S.boss===1?S.E.find(e=>e.k==='chair'&&!e.dead):null,sitIn=e=>{const p=S.p,k=e.st==='intro'?.8:.44;return[clamp((e.x-p.x)*k,-min(110,VW*.27),min(110,VW*.27)),clamp((e.y-p.y)*k-26,-80,34)]};
