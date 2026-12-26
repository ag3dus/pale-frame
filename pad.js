// ===== PAD: playing with a controller =====
// Browsers number the buttons by where they sit: 0 to 3 = the four on the right (bottom, right, left, top), 4 and 5 = shoulders, 6 and 7 = triggers, 8 and 9 = the small ones in the middle,
// 10 and 11 = pressing a stick in, 12 to 15 = the cross (up, down, left, right), 17 = a touchpad. What is printed on them depends on who made it
const CROSS=['D-pad up','D-pad down','D-pad left','D-pad right'],GPADS={
 xbox:['A','B','X','Y','LB','RB','LT','RT','View','Menu','L3','R3',...CROSS],
 sony:['✕','○','□','△','L1','R1','L2','R2','Create','Options','L3','R3',...CROSS],
 nin:['B','A','Y','X','L','R','ZL','ZR','Minus','Plus','L3','R3',...CROSS]};
// what you do -> which button it is on, and which key when you play without one
const GBTN={use:0,dash:1,kit:2,cut:3,load:3,par:4,hit:5,mod:6,shot:7,map:8,pts:9,run:10,lock:11,gear:12,fist:13},GKEY={use:'E',cut:'F',kit:'Q',load:'R',foc:'Z',fist:'X',pts:'K'};
const GSKILL=[2,3,0,5,7];                // skills 1 to 5, with the left trigger held. The dodge button is focus then, so there is always a way out under your thumb
const GSET='drysteam-1-rumble';
let gpOn=false,gpSeen=false,gpShut=false, // on = the controller was the last thing you touched, shut = the browser keeps controllers from this page
 gpI=-1,gpKind='xbox',gpOdd=false,        // which one, whose names it has, odd = its buttons may not sit where they should
 gpNow=[],gpWas=[],gpFrom=[],             // buttons down now, down a frame ago, and what was on the screen when each was pressed. It only counts as held there
 gpL=[0,0,0],gpR=[0,0,0],gpPush=0,        // the sticks: x, y, how far
 gpMode='',gpTo='',gpRep=0,gpRect=null,gpItem='',gpTile=null,gpMv=0,gpTold=false,
 lockE=null,lockS='',lockT=0,softE=null,gpMark=null, // the machine you are locked on to, the part of it you push at, the one the stick points at, and where that is
 gpRun=false,gpEase=0,gpRan=false,         // sprinting is switched on, how long the stick has been at rest, and whether you were really running a frame ago
 gpFlick=false,                           // the right stick was pushed and has not come back yet
 gpShake=true,gpBuzz=0,gpBz=0;
try{gpShake=localStorage.getItem(GSET)!=='0'}catch{}
try{const q=document.permissionsPolicy||document.featurePolicy;if(q?.features?.().includes('gamepad')&&!q.allowsFeature('gamepad'))gpShut=true}catch{}

// ---- words ----
const gpNames=()=>GPADS[gpKind],btnOf=a=>!gpOn?GKEY[a]:a==='foc'?`${gpNames()[6]} + ${gpNames()[1]}`:gpNames()[GBTN[a]],btnTip=a=>TOUCH&&!gpOn?'':`  (${btnOf(a)})`;
// a line that names a key or a mouse button, said for a controller
function padWords(t){if(!gpOn)return t;const N=gpNames();return t.replace(/Left throws the left hand, right throws/g,`${N[5]} throws the left hand, ${N[7]} throws`).replace(/\bclick left\b/g,'press '+N[5]).replace(/\b[Tt]he right button\b/g,N[7]).replace(/\b[Tt]he left button\b/g,N[5]).replace(/\bHold right\b/g,'Hold '+N[7]).replace(/that is Z\b/g,'that is '+btnOf('foc')).replace(/press R\b/g,'press '+N[3]).replace(/\bClick\b/g,'Press').replace(/\bclick\b/g,'press')}
// everything on the screen that names a button changes when you pick the controller up or put it down
function gpWords(){const N=gpNames();document.body.classList.toggle('pad',gpOn);$('padl').innerHTML=[[N[0],'choose'],[N[1],'back'],[N[4]+' '+N[5],'other pages'],['Right stick','scroll']].map(([a,b])=>`<span><b>${a}</b> ${b}</span>`).join('');
 if(!S||!$('hud').classList.contains('on'))return;for(const k of['use','cutb','kn'])delete memo[k];buildBar();if(cut)cutWords();if(['menu','moves','skills'].includes(panel))render()}
// the list on the menu page
function padList(){const N=gpNames();return`<dl><dt>Left stick</dt><dd>Move</dd><dt>${N[5]}</dt><dd>Melee. Hold to keep swinging</dd><dt>${N[7]}</dt><dd>Shoot. Without a gun it's the other half of your combos. A Conductor throws lightning with it</dd><dt>${N[5]} and ${N[7]}, held</dt><dd>Power attack, when you carry no gun. A Conductor brings lightning down on whatever you aim at</dd><dt>${N[4]}</dt><dd>Parry. Keep holding to guard</dd><dt>${N[1]}</dt><dd>Dodge</dd><dt>${N[10]}</dt><dd>Sprint. Press the left stick in to start, and again to stop. It also ends when you let go of the stick, attack, block or run out of stamina</dd><dt>Right stick</dt><dd>Aim. Leave it alone and you go for whatever is nearest</dd><dt>${N[11]}</dt><dd>Lock on to a machine, or let go of it. While you are locked on, push the right stick towards its head, an arm or a leg to go for that</dd><dt>D-pad left, right</dt><dd>Lock on to the next machine</dd><dt>${N[0]}</dt><dd>Rip a part off a hurt or stunned machine. Also talk, read, breakers, lockers, depot, lift</dd><dt>${N[3]}</dt><dd>Slice a nearly dead machine apart. With none around it reloads, and a Gunner presses it again as the bar crosses the bright mark</dd><dt>${N[2]}</dt><dd>Dose</dd><dt>${N[6]} with ${N[1]}</dt><dd>Focus. Everything slows down except you</dd><dt>${N[6]} with ${GSKILL.map(i=>N[i]).join(', ')}</dt><dd>Skills 1 to 5</dd><dt>D-pad down</dt><dd>Put your weapons away, or take them out</dd><dt>D-pad up, ${N[8]}, ${N[9]}</dt><dd>Gear, map, menu. With points to spend, ${N[9]} goes to the Level up page first</dd><dt>While you slice</dt><dd>Flick the right stick and it cuts that way. The left stick moves the point it cuts through. ${N[5]} cuts by itself, ${N[1]} ends it</dd></dl>`}

// ---- reading it ----
// a stick at rest is never quite at zero, and never quite reaches the edge
const gpStick=(x=0,y=0)=>{const m=hypot(x,y);if(!(m>.2))return[0,0,0];const u=min(1,(m-.2)/.72);return[x/m*u,y/m*u,u]};
function gpRead(){let l=[];try{l=[...(navigator.getGamepads?.()||[])].filter(q=>q&&q.connected!==false&&q.buttons.length>3)}catch{gpShut=true}
 if(!l.length)return null;const down_=(q,i)=>{const b=q.buttons[i];return!!b&&(i===6||i===7?b.value>(q.index===gpI&&gpNow[i]?.25:.45)||b.pressed&&!b.value:b.pressed)},stir=q=>q.buttons.some((b,i)=>down_(q,i));
 const c=l.find(q=>q.index===gpI),q=c&&stir(c)?c:l.find(stir)||c||l[0]; // with more than one plugged in, the one you press counts
 if(q.index!==gpI){gpI=q.index;gpNow=[];gpPush=1; // some things that call themselves a controller report a stick that never moves
  gpOdd=q.mapping!=='standard';gpKind=/054c|dual ?sense|dual ?shock|playstation|sony|^wireless controller/i.test(q.id)?'sony':/057e|nintendo|joy-?con|^pro controller/i.test(q.id)?'nin':'xbox'}
 const n=Array.from({length:18},(_,i)=>down_(q,i));gpWas=gpNow;gpNow=n;gpL=gpStick(q.axes[0],q.axes[1]);gpR=gpStick(q.axes[2],q.axes[3]);return q}
function gpUse(){gpOn=true;aim.on=0;gpRect=null;gpWords();if(S&&!gpTold&&$('hud').classList.contains('on')){gpTold=true;if(!panel)toast(`Controller on. ${gpNames()[9]} has the list of buttons`)}gpSeen=true}
function gpOff(){gpOn=gpRun=false;lockE=softE=gpMark=null;lockS='';for(const k of'lr')if(holds[k].has('pad'))press(k,0,'pad');heldK.delete('*prun');heldK.delete('*ppar');keysNow();stick.x=stick.y=aim.on=0;gpWords()}
const gpWhere=()=>$('title').classList.contains('on')?'title':!S?'':panel?'menu':cut?'cut':chat?'talk':S.p.over?'over':'play';
// which way you push the cross or the left stick: once, and then again and again for as long as you hold it
function gpWay(dt,fresh_){const sx=abs(gpL[0])>.6&&abs(gpL[0])>=abs(gpL[1])?(gpL[0]>0?1:-1):0,sy=abs(gpL[1])>.6&&!sx?(gpL[1]>0?1:-1):0,x=gpNow[15]-gpNow[14]||sx,y=x?0:gpNow[13]-gpNow[12]||sy,k=x+','+y;
 if(fresh_){gpTo=k;gpRep=.4;return null}if(k!==gpTo){gpTo=k;gpRep=.36;return x||y?[x,y]:null}if(!x&&!y)return null;if((gpRep-=dt)>0)return null;gpRep=.1;return[x,y]}
// once a frame, before anything else
function gpStep(dt){if(!gpRead()){gpI=-1;gpNow=[];if(gpOn){gpOff();if(gpWhere()==='play')openPanel('menu')}return} // it ran out of battery: wait for you
 const was=gpMode,mode=gpMode=gpWhere(),far=max(gpL[2],gpR[2]);if(gpNow.some((v,i)=>v&&!gpWas[i])||far>.5&&gpPush<=.5){if(ac&&ac.state==='suspended')ac.resume();if(!gpOn)gpUse()}gpPush=far;
 if(!gpOn)return;for(let i=0;i<18;i++)if(!gpNow[i])gpFrom[i]='';else if(!gpWas[i])gpFrom[i]=mode;
 const hit=i=>gpNow[i]&&!gpWas[i],on=i=>gpNow[i]&&gpFrom[i]===mode,play=mode==='play',keep=(k,b)=>{if(heldK.has(k)!==b){b?heldK.add(k):heldK.delete(k);keysNow()}};
 gpSprint(dt,play,hit(10));keep('*prun',gpRun);keep('*ppar',play&&on(4));stick.x=play?gpL[0]:0;stick.y=play?gpL[1]:0;for(const[k,i]of[['l',5],['r',7]])if(holds[k].has('pad')&&!(play&&on(i)))press(k,0,'pad');
 const to=gpWay(dt,mode!==was);if(mode!==was)gpRect=null;
 play?gpPlay(dt,hit,on):mode==='cut'?gpCut(dt,hit):mode==='menu'?gpMenu(dt,hit,to):mode==='talk'?gpTalk(hit,to):mode==='title'&&gpTitle(hit,to)}
// any key, click or tap, and a mouse that really moves, takes over again
for(const t of['pointerdown','keydown'])addEventListener(t,()=>{if(ac?.state==='suspended')ac.resume();if(gpOn)gpOff()},true);
addEventListener('pointermove',e=>{if(!gpOn)return;gpMv=gpMv*.8+hypot(e.movementX||0,e.movementY||0);if(gpMv>16){gpMv=0;gpOff()}},true);

// ---- in a fight ----
// Sprinting is a switch: press the left stick in to start, again to stop. Letting go of the stick ends it, and so do an attack, a block, a dose and running dry. A Runner keeps going through swings. A dodge changes nothing
function gpSprint(dt,play,hit){if(!play){gpRun=false;return}const p=S.p;if(hit){gpRun=!gpRun;gpEase=0;gpRan=false}if(!gpRun)return;gpEase=gpL[2]>0?0:gpEase+dt;
 if(gpEase>.25||gpRan&&p.wind||p.gd>0||p.par>0||p.kt>0||!isA('runner')&&(p.ct>0||!!doing||p.sw>=0&&D.w.kind!=='gun'))gpRun=false;gpRan=p.run>0}
function gpPlay(dt,hit,on){const lt=on(6),n=lt?GSKILL.findIndex(hit):-1;put('lt',lt,v=>$('bar').classList.toggle('lit',!!v));
 if(n>=0)useSlot(n);else if(!lt){if(hit(5))press('l',1,'pad');if(hit(7))press('r',1,'pad');if(hit(0))want.use=1;if(hit(2))want.kit=1;if(hit(3)){if(cutTarget())want.cut=1;else want.load=1}}
 if(hit(4))want.par=1;if(hit(1))want[lt?'foc':'dash']=1;if(hit(11))gpLock();if(hit(13))drawFists();if(hit(14))gpNext(-1);if(hit(15))gpNext(1);
 if(!panel){if(hit(12))openPanel('gear');else if(hit(8)||hit(17))openPanel('map');else if(hit(9))openPanel(S.p.sp||S.p.pts?'skills':'menu')}if(!panel)gpAim(dt)}
const canLock=e=>aimable(e)&&!hidden(e)&&e.st!=='intro'&&S.E.includes(e),gpFar=e=>hypot(e.x-S.p.x,e.y-S.p.y),gpSees=(e,R)=>{const d=gpFar(e);return canLock(e)&&d<R&&(FOES[e.k].boss?S.boss===1:shown(e))&&(d<40||sees(S.p,e))};
// the nearest one, and rather one in front of you than one behind
function gpNear(R){const p=S.p,up=!!frontGun()||isA('mage');let b=null,m=1e9;for(const e of S.E){if(!gpSees(e,R))continue;const d=gpFar(e)*(e.hi&&!up?4:1)*(1+.5*abs(angDiff(atan2(e.y-p.y,e.x-p.x),p.face))/PI);if(d<m){m=d;b=e}}return b}
// the one a stick points at. The one you already had wins if it is close
function gpSoft(x,y){const p=S.p,a=atan2(y,x);let b=null,m=1e9;for(const e of S.E){if(!gpSees(e,220))continue;const d=gpFar(e),q=abs(angDiff(atan2(e.y-p.y,e.x-p.x),a));if(q>max(.3,atan2(FOES[e.k].r+7,max(12,d))))continue;const n=q*120+d*.35-(e===softE?14:0);if(n<m){m=n;b=e}}return b}
function gpLock(){if(lockE)lockE=null;else{lockE=softE||gpNear(240);lockT=0}snd('blip',lockE?620:380)}
function gpNext(d){const l=S.E.filter(e=>gpSees(e,240)).sort((a,b)=>a.x-b.x),i=l.indexOf(lockE);if(!l.length)return;lockE=i<0?gpNear(240):l[(i+d+l.length)%l.length];lockT=0;snd('blip',620)}
// the middle of a machine as it is drawn, and the parts of it you can go for
const gpMid=e=>{if(e.box)return[clamp(S.p.x,e.x-(FOES[e.k].foot?.[0]||0),e.x+(FOES[e.k].foot?.[0]||0)),e.y+(e.box[1]+e.box[2])/2];const f=FOES[e.k],o=mechOf(e);if(!o)return[e.x,e.y-10];if(man(e))return[e.x,e.y+f.r+sinkOf(e)-liftOf(e)-o.ll-o.th*.55];const[,t,b]=beastBox(e);return[e.x,e.y+(t+b)/2]};
const gpSpots=e=>!LIMBS(e)?[]:(FOES[e.k].boss?nextOff(e):['H','L','R','l','r'].filter(s=>!lost(e,s))).map(s=>{if(s==='H'){const h=headBox(e);return[s,h.x,h.y]}const[x,y]=stump(e,s);return[s,x,y+(!man(e)?4:slotOf(s)==='leg'?mechOf(e).ll*.45:1)]});
// on one piece of a giant: the next one that way
function gpSide(e,rx,ry,rm){const[X,Y]=gpMid(e),G=ownerOf(e);let b=null,m=-1e9;if(G)for(const q of partsOf(G)){if(q===e||!canLock(q))continue;const[x,y]=gpMid(q),d=hypot(x-X,y-Y)||1,k=((x-X)*rx+(y-Y)*ry)/d/rm,n=k*120-d*.4;if(k>.6&&n>m){m=n;b=q}}return b}
function gpAim(dt){const p=S.p,[rx,ry,rm]=gpR,R=lockE&&gpFar(lockE);gpMark=null;
 if(lockE&&(!canLock(lockE)||R>290)){lockE=lockE.dead||!aimable(lockE)?gpNear(170):null;lockT=0}if(lockE){if(R<40||sees(p,lockE))lockT=0;else if((lockT+=dt)>1.4)lockE=null}
 if(rm<.35)gpFlick=false;else if(lockE&&FOES[lockE.k].piece&&rm>.7&&!gpFlick){gpFlick=true;const q=gpSide(lockE,rx,ry,rm);if(q){lockE=q;lockT=0;snd('blip',620)}}
 softE=!lockE&&rm>.3?gpSoft(rx,ry):null;const e=lockE||softE;let x,y;lockS='';
 if(e){[x,y]=gpMid(e);if(lockE&&rm>.45){let m=.35;const[X,Y]=[x,y],k=man(e)?ry<-.64*rm?'H':ry>.64*rm?'leg':'arm':''; // up = the head, down = a leg, to a side = that arm
   for(const[s,a,b]of gpSpots(e)){let n=((a-X)*rx+(b-Y)*ry)/(hypot(a-X,b-Y)||1)/rm;if(n>.1&&k&&(s==='H'?s:slotOf(s))===k)n+=2;if(n>m){m=n;lockS=s;x=a;y=b}}}gpMark={e,x,y,s:lockS}}
 else if(rm>.3){const a=atan2(ry,rx),d=46+54*rm;x=p.x+cos(a)*d;y=p.y+sin(a)*d-AIMZ;if(solid(floor(x/T),floor(y/T))&&solid(floor(x/T),floor((y+AIMZ)/T)))y+=AIMZ;gpMark={x,y}}
 aim.on=gpMark?1:0;if(gpMark){aim.x=x-cam.x;aim.y=y-cam.y;aim.t=performance.now()}}
// a small mark on what you aim at. A head gets its corners anyway
function drawMark(){const m=gpMark;if(!gpOn||!m||m.s==='H'&&m.e.st!=='idle'||m.e&&!aimable(m.e))return;const x=round(m.x),y=round(m.y),c=m.e&&m.e===lockE?'#ffb066':'#f3e7c4';
 if(m.e&&m.e===lockE){box(INK,x-1,y-3,3,7);box(INK,x-2,y-2,5,5);box(INK,x-3,y-1,7,3);box(c,x-1,y-1,3,3);box(c,x,y-2,1,5);box(c,x-2,y,5,1)}
 else if(m.e){box(INK,x-1,y-2,3,5);box(INK,x-2,y-1,5,3);box(c,x,y-1,1,3);box(c,x-1,y,3,1)}
 else for(const[i,j]of[[0,-3],[0,3],[-3,0],[3,0]]){box(INK,x+i-1,y+j-1,3,3);box(c,x+i,y+j,1,1)}}

// ---- while you slice: the left stick moves the point, a flick of the right one cuts through it ----
function gpCut(dt,hit){const c=cut,o=c.o,w=c.ink.width,h=c.ink.height,L=mechOf(c.e).big?60:36;if(!c.pt){const a=random()*6.3;c.pt=[o.x+o.core[0]+cos(a)*9,o.y+o.core[1]+sin(a)*12];c.fl=1}
 const P=c.pt,v=dt*(mechOf(c.e).big?150:95);if(gpL[2]>0){P[0]=clamp(P[0]+gpL[0]*v,o.x,o.x+w);P[1]=clamp(P[1]+gpL[1]*v,o.y,o.y+h);c.sm=0}c.wt=max(0,(c.wt||0)-dt);
 const a=atan2(gpR[1],gpR[0]),m=gpR[2];if(m<.45)c.fl=1;else if(m>.78&&!c.wt&&(c.fl||abs(angDiff(a,c.la))>.8&&abs(angDiff(a,c.la))<2.3)){
  const n=c.la!==undefined&&abs(sin(angDiff(a,c.la)))<.35?c.sm=(c.sm||0)+1:c.sm=0,q=n?(n%2?1:-1)*ceil(n/2)*5:0,x=P[0]-sin(a)*q,y=P[1]+cos(a)*q; // the same way again lands next to the last cut, so you can take it off in slices
  c.fl=0;c.la=a;c.wt=.055;slash(x-cos(a)*L,y-sin(a)*L,x+cos(a)*L,y+sin(a)*L)}
 if([5,7,0,2,3].some(hit))chop();else if(hit(1)||hit(9))c.t=0}
function drawPoint(){const c=cut,P=c.pt;if(!gpOn||!P)return;const x=round(P[0]*2)/2,y=round(P[1]*2)/2,m=gpR[2],a=atan2(gpR[1],gpR[0]);if(m>.08&&c.fl){g.globalAlpha=.55;for(let d=-44;d<=44;d+=3)box('#e9e6d8',P[0]+cos(a)*d,P[1]+sin(a)*d,1,1);g.globalAlpha=1}for(const[i,j,w,h]of[[0,-6,1,4],[0,3,1,4],[-6,0,4,1],[3,0,4,1]]){box(INK,x+i-.5,y+j-.5,w+1,h+1);box('#fff8e0',x+i,y+j,w,h)}}

// ---- talking, and the title ----
function gpTalk(hit,to){const B=[...$('talk').querySelectorAll('.row button')],i=B.indexOf(document.activeElement);if(hit(0))B.length?(B[i]||B[0]).click():onward();else if(hit(1))stopTalk();else if(to&&B.length)B[(i+(to[0]||to[1])+B.length)%B.length].focus()}
function gpTitle(hit,to){if(asleep()){if(gpNow.some((v,i)=>v&&!gpWas[i]))rouse();return}const l=[$('cont'),$('new')].filter(q=>q.offsetParent);let i=l.indexOf(document.activeElement);if(i<0){i=max(0,l.findIndex(q=>q.classList.contains('go')));l[i].focus()}if(to)l[(i+(to[0]||to[1])+l.length)%l.length].focus();else if(hit(0)||hit(9))l[i].click()}

// ---- in the menus: the cross goes to the next thing that way, like it looks on the screen ----
const gpList=()=>[...$('pb').querySelectorAll('button,input')].filter(q=>!q.disabled&&q.type!=='color'&&q.getClientRects().length);
const gpInV=q=>{const a=$('pb').getBoundingClientRect(),r=q.getBoundingClientRect(),y=(r.top+r.bottom)/2;return y>a.top&&y<a.bottom};
const gpTo_=q=>{q.focus({preventScroll:true});q.scrollIntoView({block:'nearest',inline:'nearest'});gpRect=q.getBoundingClientRect()},gpCtr=r=>[(r.left+r.right)/2,(r.top+r.bottom)/2];
function gpClose(l,r){const[x,y]=gpCtr(r);let b=null,m=1e9;for(const q of l){const[a,c]=gpCtr(q.getBoundingClientRect()),d=hypot(a-x,c-y);if(d<m){m=d;b=q}}return b}
// where you start on a page, or carry on if what you were on is gone
function gpHome(l){l=l.filter(gpInV);const f=$('pb').querySelector({look:'.lko.on',menu:'#mr',shop:'.it',gear:'.pack .tile'}[panel]||'button.go:not(:disabled)'),q=gpRect&&l.length?gpClose(l,gpRect):l.includes(f)?f:l[0];if(q)gpTo_(q);return q||null}
function gpGo([dx,dy],l,c){if(!c){$('pb').scrollTop+=dy*110;return}if(c.type==='range'&&dx){c.value=+c.value+dx;c.dispatchEvent(new Event('input',{bubbles:true}));return}
 const r=c.getBoundingClientRect(),[cx,cy]=gpCtr(r);let b=null,m=1e9;const far=dy>0?r.bottom+innerHeight*.45:r.top-innerHeight*.45;for(const q of l){if(q===c)continue;const s=q.getBoundingClientRect();if(dy&&!gpInV(q)&&(dy>0?s.top>far:s.bottom<far))continue;const[x,y]=gpCtr(s),f=(x-cx)*dx+(y-cy)*dy,gap=dx?dx>0?s.left-r.right:r.left-s.right:dy>0?s.top-r.bottom:r.top-s.bottom;if(f<3||gap<-.5*min(dx?r.width:r.height,dx?s.width:s.height))continue;
  const off=dx?max(0,s.top-r.bottom,r.top-s.bottom)*3+abs(y-cy)*.4:max(0,s.left-r.right,r.left-s.right)*3+abs(x-cx)*.4,n=max(0,gap)+off;if(n<m){m=n;b=q}}
 if(b){gpTo_(b);snd('blip',300)}else if(dy)$('pb').scrollTop+=dy*110}
function gpPress(c){if(c.type==='range')return;const k=handle(c),r=c.getBoundingClientRect(),b=$('pb'),f=q=>{const e=b.querySelector(q);if(!e||e.disabled)return false;gpTo_(e);return true};c.click();if(!panel)return;gpRect=r;if(panel!=='gear'&&panel!=='shop')return;
 if(k.startsWith('[data-e=')&&sel){gpItem=k;gpTile=r;f('#deq')||f('#dby')||f('#duf')||f('#dsc')}
 else if(k.startsWith('[data-s=')&&slotOn){gpItem=k;gpTile=r;f('.pack .tile:not(.dim)')}
 else if(['#deq','#duf','#dsc','#dby'].includes(k)){sel=null;slotOn='';render();const l=[...b.querySelectorAll('.pack .tile,.shop .it')];if(gpTile&&l.length)gpTo_(gpClose(l,gpTile))}}
// one step back: out of the thing you picked, or out of the menu
function gpBack(){if((panel==='gear'||panel==='shop')&&(sel||slotOn)){sel=null;slotOn='';render();const q=gpItem&&$('pb').querySelector(gpItem);if(q)gpTo_(q)}else if(picking&&$('cback'))$('cback').click();else closePanel()}
function gpMenu(dt,hit,to){const b=$('pb'),tab=k=>{$('pt').querySelector(`[data-t="${k}"]`)?.click();gpRect=null;document.activeElement?.blur?.()};
 if(hit(1)){gpBack();return}if(hit(9)||hit(8)&&panel==='map'){closePanel();return}if(hit(8)||hit(17)){tab('map');return}
 if(hit(4)||hit(5)){const l=[...$('pt').querySelectorAll('[data-t]')].map(q=>q.dataset.t).filter(Boolean),i=l.indexOf(panel);tab(l[(i+(hit(5)?1:-1)+l.length)%l.length]);snd('gear');return}
 if(gpR[2]>0){b.scrollTop+=gpR[1]*dt*1300;const s=b.querySelector('.lks');if(s)s.scrollLeft+=gpR[0]*dt*1100}
 const l=gpList();let c=l.includes(document.activeElement)&&gpInV(document.activeElement)?document.activeElement:null;if(!c&&l.length)c=gpHome(l);if(to)gpGo(to,l,c);else if(hit(0)&&c)gpPress(c)}

// ---- rumble: as hard as the picture shakes ----
function buzz(n){if(!gpOn||!gpShake||n<1.4)return;const t=performance.now(),k=min(1,n/11);if(t<gpBuzz&&k<=gpBz+.08)return;const ms=round(70+k*230);gpBuzz=t+ms*.7;gpBz=k;
 try{navigator.getGamepads()[gpI]?.vibrationActuator?.playEffect?.('dual-rumble',{startDelay:0,duration:ms,strongMagnitude:k,weakMagnitude:min(1,k*.6+.15)})?.catch?.(()=>{})}catch{}}
function setShake(v){gpShake=!!v;try{localStorage.setItem(GSET,v?'1':'0')}catch{}if(v)buzz(8)}
