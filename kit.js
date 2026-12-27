// ===== KIT: how a new stage, a new machine and a new giant get into the game. One call each, everything else is found by name =====
// Nothing here changes the stages and machines from before it. How to use it, with an example of each: KIT.md in the project's folder

// ---- a stage ----
// It can be laid out and played (debug menu, tests) as soon as it is here. People reach it once its name is in WAY, in data.js
function stage(k,o){const{look,lamp,lay,squads=[],minis={},keeps={},radio,textures={},built={},...z}=o;
 ZONES[k]=z;LOOKS[k]=look;LAMPC[k]=lamp;LAYOUTS[k]=M=>{levelKit(M);lay(M)};Object.assign(TEXTURES,textures);Object.assign(BUILT,built);
 for(const who of squads)SQUADS.push({z:[k],who});for(const n in minis)MINIS[n]={z:k,...minis[n]};for(const n in keeps)if(KEEPS[n]?.[0]!==k&&KEEPS[n])throw Error("find id taken: "+n);else KEEPS[n]=[k,...keeps[n]];if(radio)RADIO[k]=radio}
// a kind of floor of its own. draw(c,n,x,y,X,Y,f,put,q) is what floorTile in place.js works with
function floorKind(n,draw){const f=max(22,...Object.values(FL))+1;FL[n]=f;TILES[f]=draw;return f}

// ---- a machine with a body of its own ----
const PLAIN_={sz:1,tw:11,th:8,ll:16,lw:3,W:7,sw:6,sh:4,al:15,aw:3,fw:5,main:'pearl',jt:'joint',arm:'claw',ch:'cage',wst:'cord',hp:'bow',pd:'cap',fa:'bell',lg:'plain',pack:'plug'};
// what it does on its feet when nobody wrote it anything better: the first move that is ready and reaches you, otherwise it comes nearer, or keeps its distance
const brain=(o={})=>(e,c)=>{const{d,to,los,chase,back}=c,F=FLESH[e.k];
 if(los&&e.wait<0&&squareOn(e,to)){const l=F.moves.map((m,i)=>i).filter(i=>{const m=F.moves[i];return d>=m.near&&d<=m.far&&(m.land||M_ok(e,i))&&!(e.cool?.[i]>S.time)});if(l.length){const i=pick(l);if(F.moves[i].cool)(e.cool||(e.cool={}))[i]=S.time+F.moves[i].cool;maul(e,i);return}}
 if(!los||d>(o.near||20))chase();else if(o.keep&&d<o.keep)back();else e.dir=turn(e,to)};
// No body in it = it stands like a person: look is a row of MECH, blows the ones it uses, think decides, step(e,c) runs while it is in a state of its own. boss: step(e,c) is all it does
const OWNSTEP={};
function person_(k,o){MECH[k]=roomFor(o.look);if(o.parts&&!GUISES.some(q=>FOES[q]?.name===FOES[k].name))GUISES.push(k);if(o.blows)BLOWS[k]=o.blows;if(o.think)RIVALS[k]=o.think;if(!o.look.big){threeBuilds(k);for(const v of[k,k+'~s',k+'~b'])markedOnes(v)}}
function machine(k,o){FOES[k]=o.foe;if(o.step)OWNSTEP[k]=o.step;if(!o.body){if(o.face)FACES[o.look.hd]=o.face;for(const[T_,q]of[[ARMS,'arm'],[HEADS,'head'],[LEGS,'legs'],[BODIES,'hull']])if(o.parts?.[q])T_[k]=o.parts[q];if(o.radio)RADIO[k]=o.radio;if(o.drop)UNIQ[k]=o.drop;if(o.heft)WEIGHT_[k]=o.heft;if(o.red)REDCUE[k]=1;person_(k,o);return}
 MECH[k]={...PLAIN_,...o.look,b:{kind:k,...o.body}};KINDS[k]=o.draw;FLESH[k]={turn:3,...o.fight};
 RIVALS[k]=o.think||brain(o.brain);STRIDEF[k]=o.stride||18;WEIGHT_[k]=o.heft||1.5;if(o.red)REDCUE[k]=1;if(o.keeps)NOPART[k]=o.keeps;if(o.face)FACES[o.look.hd]=o.face;if(o.radio)RADIO[k]=o.radio;if(o.drop)UNIQ[k]=o.drop;
 for(const[T_,q]of[[ARMS,'arm'],[HEADS,'head'],[LEGS,'legs'],[BODIES,'hull']])if(o.parts?.[q])T_[k]=o.parts[q];
 roomFor(MECH[k]);threeBuilds(k);for(const v of[k,k+'~s',k+'~b',k+'~g'])markedOnes(v);MOOD[k]={idle:[1,0,1],stun:[.8,0,1],near:[0,0,0],far:[0,0,0],dead:[.6,0,1]}}
// rounds out of its front, for a move's `land`: n of them, spread wide, v fast, each worth k of its harm
function volley(e,{n=1,spread=.12,v=190,k=.6,z=GUNZ,fwd=12}={}){const w=FOES[e.k].dmg*sting(e)*k;for(let i=0;i<n;i++){const a=e.dir+(n>1?(i/(n-1)-.5)*2*spread:0);shot(e.x+cos(a)*fwd,e.y+sin(a)*fwd,a,v,w,1,{life:2,r:3})}snd('rivet');fx.kick(e.dir+PI,1)}

// ---- a giant: what every one of them does the same way. `rules` adds its own moves, and replaces whatever here does not suit it ----
const GIANT_={
 calm(G,t){G.st=this.rest||'walk';G.wait=t??rr(.9,1.5);G.n=0;G.tm=0;G.hot=0},
 goto(G,s,t,o){G.st=s;G.n=0;G.tm=t;G.hot=0;Object.assign(G,o)},
 warnAt(G,x,y,z,ok){G.gx=[x,y,z];warn(G,ok)},
 turnUp(G){if(G.ph<2&&G.hp<G.mx*[.66,.33][G.ph]){G.ph++;this.goto(G,'roar',.5);return true}return false},
 step(G,dt,pw,p=S.p){pw=min(pw,D.hp*.4);const me=S.p,sp=[1,1.12,1.25][G.ph],dx=p.x-G.x,dy=p.y-G.y;G.tm-=dt*sp;G.wait-=dt*sp;G.open=max(0,G.open-dt);G.at+=dt*(G.st==='enter'&&S.trg?HURRY:1);
  this[G.st](G,dt,pw,{p,sp,dx,dy,d:hypot(dx,dy)});this.always?.(G,dt);this.place(G);if(G.dead||me.over||G.st==='enter')return;
  for(const[x,y,rx,ry]of this.solid?.(G)||[]){const a=(me.x-x)/rx,b=(me.y-y)/ry,q=hypot(a,b);if(q<1&&q>.01)move(me,a/q*(1-q)*rx*.4,b/q*(1-q)*ry*.4,4.5)}},
 fling(x,y,v=250){const p=S.p,a=atan2(p.y-y,p.x-x);p.vx+=cos(a)*v;p.vy+=sin(a)*v},
 // something heavy meets the floor. hit = how near is too near, R = how far the shock runs, q = what the shock does
 pound(G,x,y,pw,o={}){const p=S.p;circleTiles(x,y,24,99);fx.crater(x,y,o.r||22);fx.dust(x,y+3,20);fx.bits(x,y,ZONES[S.zone].rock,16);fx.shake(o.s||9);fx.stop(o.f||.05);snd('boom');snd('slam');if(pw&&!p.over&&!(p.jump>0)&&hypot(p.x-x,(p.y-y)*1.15)<(o.hit||30)){this.fling(x,y);hurtHero(pw,x,y,0,null,1)}if(o.R)quake(x,y,150,o.R,o.q||pw*.6)},
 roar(G,dt,pw){this.still?.(G,dt);if(!G.n&&G.tm<=0){G.n=1;G.tm=1.1;scream(.5,1,2);fx.shake(9);gust(G.x,G.y+14,90);this.fling(G.x,G.y);if(this.says?.[G.ph-1])toast(this.says[G.ph-1],'boss')}else if(G.n&&G.tm<=0)this.calm(G,.4)},
 daze(G,dt){this.still?.(G,dt);if(G.tm<=0)this.calm(G,.5)},
 parried(G){G.pos=(G.pos||0)+1;const big=G.pos>=PARRY.boss,t=big?3.6:1.9;if(big)G.pos=0;this.goto(G,'daze',t);G.open=t;fx.shake(big?11:7);snd('clank');snd('growl');fx.sparks(G.x,G.y+10,PI/2,14);if(big)toast(FOES[G.k].name+' is off balance. Get in there','boss');else fx.num(S.p.x,S.p.y-58,`Parry ${G.pos} of ${PARRY.boss}`,'#e9e6d8')},
 uses:()=>true,
 crack(G,e){fx.bits(e.x,e.y-e.z,this.metal||PALE,16);fx.blood(e.x,e.y,random()*6,18,e.z);fx.stop(.05);fx.shake(4);snd('smash')},
 opens(G){G.dn=0},
 open(G,dt){this.still?.(G,dt);G.open=1;if(!G.dn){G.dn=1;this.pound(G,G.x,G.y+10,0,{s:13,f:.09})}if(!G.core){G.core=1;S.props.push({k:'core',x:G.x,y:G.y+30,g:G.id});hear(RADIO.core,6)}if(random()<dt*20)fx.blood(G.x+rr(-26,26),G.y+4,PI/2+rr(-1,1),2,10);if(doing?.k!=='pull'&&G.tm<=0)giantDies(G)},
 gaze(G){return[G.x,G.y-(this.tall||100)*.35]},lamp(G){return[G.x,G.y-(this.tall||100)*.8]},
 frame(G){return[clamp((G.x-eye.x)*.4,70-VW/2,VW/2-70),clamp((G.y-(this.tall||100)*.6-eye.y)*.52,46-VH/2,VH/2-64)]},
 look(G){const v=gMix(G,this.vec(G)),P=Object.create(G);[P.x,P.y,P.h]=v;P.v=v;return P},
 floor(G){const P=this.look(G),[rx,ry]=this.foot||[50,20];g.globalAlpha=.34;oval(P.x,P.y+4,rx,ry,INK,1);g.globalAlpha=1},
 draw(){},
 secs(G){return'Parts '+partsOf(G).map(e=>e.crk||0).join('')},
 burst(G){for(let k=0;k<3;k++)fx.blast(G.x+rr(-40,40),G.y-rr(0,40),16);fx.blood(G.x,G.y,random()*6,60,20)}};
// sections: {name:{sect:{hp,take,bust,...} as in SECT, aim: which one the cursor means where two overlap, r, name}}
function giant(k,o){FOES[k]={r:22,mass:99,spd:0,...o.foe,boss:1,giant:1};for(const n in o.sections){const q=o.sections[n];FOES[n]={name:q.name,hp:1,dmg:0,spd:0,r:q.r||12,mass:99,xp:0,boss:1,piece:1};SECT[n]=q.sect;PIECE[n]=q.aim||3}
 GIANTS[k]={...GIANT_,...o.rules};if(o.radio)RADIO[k]=o.radio;if(o.drop)UNIQ[k]=o.drop;if(o.art)GEARART[o.drop.name]=o.art}
