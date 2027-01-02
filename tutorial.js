// ===== TRAINING: a bare room apart from the run, where each move is shown one at a time and checked before the next. Offered on a first run and always in the menu; leave it any time. Loaded last =====
// n = how many times to do it. spawn: dummy = a practice machine that stands still and can't be killed, spar = one that swings at you but barely hurts, weak = one you can finish, big = a Bulwark
const TUT=[
 {k:'move',t:'Move',d:'Walk around the room.',n:240},
 {k:'dash',t:'Dodge',d:'Press Dodge to roll. A roll slips through hits. Roll 3 times.',n:3},
 {k:'light',t:'Quick hits',d:'Tap melee to hit the practice machine. Land 5 quick hits.',n:5,spawn:'dummy'},
 {k:'heavy',t:'Heavy',d:'Hold melee for about a third of a second and let go: a heavy swing. It fills the gold stagger bar faster. Land 3.',n:3,spawn:'dummy'},
 {k:'beat',t:'On the beat',d:'After a hit lands, a bar appears under you. Tap melee again while the marker is in the white part for an on-beat hit. Land 3.',n:3,spawn:'dummy'},
 {k:'parry',t:'Parry',d:'Press Parry just as the machine\'s blow lands. A parry staggers it and builds heat. Parry 3 times.',n:3,spawn:'spar'},
 {k:'stag',t:'Stagger',d:'Keep hitting until the gold bar under its health fills. A staggered machine takes more damage. Break one stagger.',n:1,spawn:'dummy'},
 {k:'cut',t:'Cut',d:'Bring the machine low. When it shows "Open", press Cut to finish it.',n:1,spawn:'weak'},
 {k:'launch',t:'Launch',d:'Hold melee and keep holding until "Launch" shows over you. The swing throws light machines into the air. Launch 3 times.',n:3,spawn:'dummy'},
 {k:'air',t:'Air combo',d:'Hold even longer, until "Follow" shows: you jump after what you launch. Then tap melee in the air. Land 4 air hits.',n:4,spawn:'dummy'},
 {k:'spike',t:'Spike',d:'While in the air, hold melee to drive the machine into the floor. The landing hits everything near you. Spike once.',n:1,spawn:'dummy'},
 {k:'shoot',t:'Shoot',d:'Fire your gun with Shoot. Shoot 3 times.',n:3,gun:1},
 {k:'big',t:'Big machines',d:'Big machines only go up while staggered. Stagger the Breacher, then launch it while the gold bar is flashing.',n:1,spawn:'big'}];
const TUTKEY='chair-nine-training',TUTBACK='chair-nine-training-back';
let tut=null; // {i, n, ms:[machines], fn, x, y, dash}
const inTut=()=>!!S?.drill;
function tutRoom(){const M=mapKit(),cx=floor(W/2),cy=floor(H/2),w=30,h=18;M.room(M.add('room',cx-w/2,cy-h/2,w,h),HULL,FL.ROOM);
 Object.assign(S,{drill:1,t:M.t,fl:M.fl,hp:M.t.map(q=>q?Infinity:0),seen:Array(W*H).fill(1),rooms:M.rooms||[],E:[],props:[],items:[],gate:0,valves:0,boss:0,tries:0,trg:0,gw:0,cleared:1,arena:[],camp:0,beats:null,dark:null,pit:0,hulk:null,said:{},st:M.st,lm:M.lm||[],train:null,falls:[],live:null,jobs:[]});
 Object.assign(S.p,{x:cx*T,y:cy*T+T/2});for(const k of['shots','clouds','marks','booms','jets'])S[k]=[];quakes=[];backs=[];for(const k of['wrecks','pools','gibs','crumbs'])try{(0,eval)(k+'=[]')}catch{}classOff()}
function startTraining(){const had=S&&!S.drill;if(had)save();try{sessionStorage.setItem(TUTBACK,had?'run':'title')}catch{}
 const cls=S?.p?.cls||'blade';newGame();S.drill=1;pickClass(cls);picking=false;if(panel)closePanel();tutRoom();tut={i:0,n:0,ms:[]};try{audio()}catch{}$('title').classList.remove('on','cold');$('hud').classList.add('on');paused=false;keysNow();try{wipeFx()}catch{}mapOld=true;try{see()}catch{}card('Training room','Each move, one at a time.');$('radio').style.display='none';if($('quest'))$('quest').style.visibility='hidden';$('tutbox')?.remove();tutBox();tutSpawn();try{localStorage.setItem(TUTKEY,'1')}catch{}}
function leaveTraining(){let back='title';try{back=sessionStorage.getItem(TUTBACK)||'title';sessionStorage.removeItem(TUTBACK)}catch{}$('tutbox')?.remove();tut=null;if($('quest'))$('quest').style.visibility='';
 if(back==='run'&&stored()){S=null;if(load(stored())){stats();begin();return}}S=null;location.reload()} // back into the run you left, right where you saved; from the title, back to the title

{const f=save;save=function(){if(inTut())return;return f.apply(this,arguments)}}
function tutBox(){const d=document.createElement('div');d.id='tutbox';document.body.appendChild(d);d.onclick=e=>{if(e.target.id==='tutskip')tutNext(1);if(e.target.id==='tutleave')leaveTraining()};tutDraw()}
function tutDraw(){const d=$('tutbox');if(!d||!tut)return;const s=TUT[tut.i];if(!s){d.innerHTML=`<b>Training done</b><p>That's every move. Leave whenever you're ready.</p><div class="row"><button id="tutleave" class="go">Leave training</button></div>`;return}
 d.innerHTML=`<small>${tut.i+1} of ${TUT.length}</small><b>${s.t}</b><p>${s.d}</p><div class="tbar"><i style="width:${round(100*min(1,tut.n/s.n))}%"></i></div><div class="row"><button id="tutskip">Skip this step</button><button id="tutleave">Leave training</button></div>`}
function tutClear(){for(const e of tut.ms)e.dead=1;S.E=S.E.filter(e=>!e.dead);tut.ms=[]}
function tutSpawn(){const s=TUT[tut.i];if(!s)return;if(s.gun&&!D.arms.some(A=>A.w.kind==='gun')){tutNext(1);return}tutClear();if(!s.spawn)return;const p=S.p,[x,y]=tutSpot(s.spawn==='big'?14:6);
 const mk=(k,hp,calm)=>{const e=foe(k,x,y,1,'','');e.tut=calm===2?'weak':calm?'dummy':'spar';if(hp){e.hp=e.mx=hp}S.E.push(e);wake(e);tut.ms.push(e);return e};
 if(s.spawn==='dummy')mk('welder',99999,1);else if(s.spawn==='spar')mk('welder',99999,0);else if(s.spawn==='weak')mk('welder',0,2);else if(s.spawn==='big')mk('breacher',99999,1)}
// where a machine goes: 40 px from you on whichever side has open floor inside the room, so one never lands in the wall when you stand against it
function tutSpot(r){const p=S.p,R=S.rooms[0],ok=(x,y)=>R&&x>(R.x+1)*T+r&&x<(R.x+R.w-1)*T-r&&y>(R.y+1)*T+r&&y<(R.y+R.h-1)*T-r&&!blocked(x,y,r);
 for(const[dx,dy]of[[40,0],[-40,0],[0,40],[0,-40],[28,28],[-28,28],[28,-28],[-28,-28]])if(ok(p.x+dx,p.y+dy))return[p.x+dx,p.y+dy];const c=R?mid(R):{x:p.x+40,y:p.y};return[c.x,c.y]}
function tutNext(skip){tut.i++;tut.n=0;if(!skip){snd('coin');fx.num(S.p.x,S.p.y-50,'Done','#f0d48a')}tutClear();tutSpawn();tutDraw()}
function tutGot(k,n=1){if(!tut||!inTut())return;const s=TUT[tut.i];if(!s||s.k!==k)return;tut.n+=n;tutDraw();if(tut.n>=s.n)setTimeout(()=>tut&&TUT[tut.i]===s&&tutNext(),450)}
// the checks
{const f=step;step=function(dt){const p=S.p,x0=p.x,y0=p.y,d0=p.dash>0;const r=f.apply(this,arguments);if(!inTut()||!tut)return r;
 p.hp=max(p.hp,D.hp*.35);p.kits=max(p.kits,1);{const b=$('tutbox');if(b)b.style.visibility=cut?'hidden':'visible'}tutGot('move',hypot(p.x-x0,p.y-y0));if(p.dash>0&&!d0)tutGot('dash');
 for(const e of tut.ms){if(e.dead)continue;if(e.tut==='weak')e.stun=max(e.stun||0,.3);if(e.tut==='dummy'){e.stun=max(e.stun||0,.3);if(!e.air&&FOES[e.k].mass<=LAUNCH.small&&e.hp<e.mx*.5)e.hp=e.mx}else if(e.tut==='spar'){e.bite=1;e.hp=max(e.hp,e.mx*.5)}}
 if(tut.ms.length&&tut.ms.every(e=>e.dead)&&TUT[tut.i]?.spawn&&(TUT[tut.i].k!=='cut'||tut.n<TUT[tut.i].n&&!cut))tutSpawn();return r}}
{const f=hurtFoe;hurtFoe=function(e,d,o={}){const p=S.p,r=f.apply(this,arguments);if(inTut()&&tut&&o.from===p&&!o.env&&e.tut&&r!==0){const fn=p.fn;
 if(p.az>0&&e.air)tutGot('air');else if(!o.sk&&(p.pw||p.mv==='smash')){if(tut.hf!==fn){tut.hf=fn;tutGot('heavy')}}else if(!o.sk&&p.mv){if(tut.lf!==fn){tut.lf=fn;tutGot('light');if(p.cq===2)tutGot('beat')}}}return r}}
{const f=parryBlow;parryBlow=function(e){const r=f.apply(this,arguments);tutGot('parry');return r}}
{const f=sgAdd;sgAdd=function(e,n){const was=sgOpen(e),r=f.apply(this,arguments);if(!was&&sgOpen(e))tutGot('stag');return r}}
{const f=kill;kill=function(e,o){const r=f.apply(this,arguments);if(o?.sliced&&e.tut)tutGot('cut');return r}}
{const f=launch;launch=function(e){const r=f.apply(this,arguments);if(e.tut){tutGot('launch');if(FOES[e.k].mass>LAUNCH.small)tutGot('big')}return r}}
{const f=spikeLand;spikeLand=function(){const r=f.apply(this,arguments);tutGot('spike');return r}}
{let n0=0;const f=step;step=function(dt){const r=f.apply(this,arguments);if(inTut()&&S.shots){const n=S.shots.filter(s=>!s.foe).length;if(n>n0)tutGot('shoot',1);n0=n}return r}}
// offered on a first run, right after picking a class; and always in the menu and on the title
{const f=pickClass;pickClass=function(id){const first=!!S&&!S.drill&&!S.p.cls;const r=f.apply(this,arguments);let seen='1';try{seen=localStorage.getItem(TUTKEY)}catch{}if(first&&!seen){try{localStorage.setItem(TUTKEY,'offered')}catch{}setTimeout(tutOffer,400)}return r}}
function tutOffer(){let done='';try{done=localStorage.getItem(TUTKEY)}catch{}if($('tutask')||inTut()||!S||done==='1')return;const d=document.createElement('div');d.id='tutask';d.innerHTML=`<b>New to Chair Nine?</b><p>The training room shows each move one at a time: hits, heavies, the beat, parries, Cuts, launchers and air combos. You can leave it any time.</p><div class="row"><button class="go" id="tutyes">Train first</button><button id="tutno">Skip it</button></div>`;document.body.appendChild(d);paused=true;$('tutyes').onclick=()=>{d.remove();startTraining()};$('tutno').onclick=()=>{d.remove();paused=false}}
{const f=menuPage;menuPage=function(b){const r=f.apply(this,arguments);const m=b.querySelector('.mn');if(m&&!$('mtut')){const x=document.createElement('button');x.id='mtut';x.textContent=inTut()?'Leave training':'Training room';x.onclick=()=>{closePanel();inTut()?leaveTraining():startTraining()};m.insertBefore(x,m.children[1]||null)}return r}}
addEventListener('load',()=>{const row=document.querySelector('#title .row');if(row&&!$('ttut')){const x=document.createElement('button');x.id='ttut';x.textContent='Training';x.onclick=e=>{e.stopPropagation();audio?.();startTraining()};row.appendChild(x)}});
// the offer answers keys and a controller too, not just a click: it pauses the game, so without this a player with no mouse was stuck on it.
// Train first starts with focus. Left/right (arrows, A/D, the cross or the stick) move between the two, Enter/Space/E or the controller's choose button picks, Escape or back skips
const tutPick=b=>{b=b||document.activeElement;if(b&&b.closest?.('#tutask'))b.click()},tutFlip=()=>{const a=$('tutyes'),b=$('tutno');if(a&&b)(document.activeElement===a?b:a).focus()};
{const f=tutOffer;tutOffer=function(){const r=f.apply(this,arguments);$('tutyes')?.focus();return r}}
addEventListener('keydown',e=>{if(!$('tutask'))return;const c=e.code;e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;
 if(['Enter','NumpadEnter','Space','KeyE'].includes(c))tutPick(document.activeElement?.closest?.('#tutask')?document.activeElement:$('tutyes'));else if(['Escape','Backspace'].includes(c))$('tutno')?.click();else if(['ArrowLeft','ArrowRight','KeyA','KeyD','Tab'].includes(c))tutFlip()},true);
{const f=gpStep;gpStep=function(dt){const r=f.apply(this,arguments);if(!$('tutask')||!gpNow.length)return r;const hit=i=>gpNow[i]&&!gpWas[i],sx=abs(gpL[0])>.6?1:0;
 if(!gpOn)gpUse();if(hit(0))tutPick(document.activeElement?.closest?.('#tutask')?document.activeElement:$('tutyes'));else if(hit(1))$('tutno')?.click();else if(hit(14)||hit(15)||sx&&!tut_sx)tutFlip();tut_sx=sx;return r}}
let tut_sx=0;
