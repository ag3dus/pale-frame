// ===== MAIN: input, saving, title screen, loop =====
const SAVE='drysteam-1';
// 'blow' is the swing under way and points back at you, 'dev' is what your skills have left standing around. Neither belongs in the save
const frozen=()=>JSON.stringify(S,(k,v)=>k==='blow'||k==='dev'?undefined:v);
function save(){if(!S)return;try{localStorage.setItem(SAVE,frozen())}catch(e){console.warn('could not save',e)}}
// a save from when the stages were smaller: you keep everything you are and own, the stage you were in is laid out new
function relay(){if(S.zone!==TOWN&&S.cleared){S.next=nextStop(S.zone);S.zone=TOWN;S.away=null;S.arrive=1;S.t=Array(W*H).fill(0);return}const z=S.zone===TOWN?S.away?.zone:null;S.away=null;if(S.zone!==TOWN){const q=S.said;stats();buildZone();S.said=q||{};S.p.hp=1e9;S.gift7='The stages are bigger now. Yours was laid out new'}else{if(z!=null)S.next={z};S.t=Array(W*H).fill(0)}}
// saves from when the stages had numbers
const NUMBERED=['yards','halls','shaft','city','town'];
function byName(d){const n=z=>typeof z==='number'?NUMBERED[z]??WAY[0]:z,id=s=>typeof s==='string'?s.replace(/^plate(\d)\./,(_,z)=>'plate'+NUMBERED[z]+'.'):s;
 for(const o of[d,d.away])if(o){if('zone'in o)o.zone=n(o.zone);for(const q of o.props||[])if(q.id!==undefined)q.id=id(q.id)}
 if(d.next)d.next.z=n(d.next.z);if(d.p?.back)d.p.back.z=n(d.p.back.z);if(d.kept)d.kept=Object.fromEntries(Object.entries(d.kept).map(([k,v])=>[id(k),v]))}
function load(d){if(!d||d.v!==1||!d.t)return false;byName(d);S=d;for(const o of[S.p,S.items,S.shop,S.shops])mendParts(o);if(d.t.length!==W*H)relay();if(S.zone===TOWN&&(S.next?.up||S.next?.z==='city')&&!S.story?.beat?.chair&&!S.story?.beat?.master)S.next={z:'dock'};else if(S.zone===TOWN&&S.next?.up&&S.story?.beat?.chair&&!S.story.beat[ZONES[WAY.at(-1)].boss])S.next={z:WAY.slice(WAY.indexOf('city')+1).find(k=>!S.story.beat[ZONES[k].boss])}; // saved when the way was shorter: on to the first stage you have not been to
 S.hp=S.hp.map((h,i)=>S.t[i]===HULL||S.t[i]===GATE?Infinity:h??0);if(S.zone===TOWN){const{x,y}=S.p;buildTown();if(!S.arrive){S.p.x=x;S.p.y=y}S.arrive=0;penIn=false}if(S.p.over){S.p.over=0;stats();respawn()}rip=cut=null;classOff();if(S.p.cls==='mage'&&!S.p.sk.storm){S.p.sk.storm=1;S.gift4='New: hold '+btnOf('shot')+' for lightning. '+capped(askFor('sk1'))+' calls a storm'}if(!S.yoke)giveYoke();if(!S.guise){S.guise=1;S.gift6='New on the Landing: Ansel changes how you look, every shape and every color'}unsteam();emptyBuilt();if(!S.p.up)newLevels();stats();if(!S.bio)refit();if(!S.sword)handSword();if(!S.story)S.gift3='New: people live down here. Any depot takes you to the Landing';return true}
// saves from before stat points: skills stay as they are, every other point comes back to spend again
function newLevels(){const p=S.p,n=LEVEL.points*(p.lvl-1);p.st={};p.up={};p.pa=null;p.sp=n;p.pts=max(0,p.lvl-Object.values(p.sk).reduce((a,b)=>a+b,0));if(n)S.gift2=`Levels give stat points now. You have ${n} saved up${TOUCH&&!gpOn?'':'. Press '+btnOf('pts')}`}
// the steam theme is gone: rename gear in older saves
const RENAMED=[['Accumulator','Cell Pack'],['Twin Flask','Twin Cell'],['Deep Flask','Deep Cell'],['Lagged Plate','Layered Plate'],['Piston Spear','Ram Spear'],['Whiteout Valve','Arc Trail'],['Long Blade','Long Sword'],["Foreman's Fist","Foreman's Maul"]];
function unsteam(){for(const it of[...S.p.inv,...Object.values(S.p.eq),...(S.shop||[]),...S.items.map(i=>i.it)]){if(!it)continue;for(const[a,b]of RENAMED)it.name=it.name.replace(a,b);if(it.uniq)it.text=Object.values(UNIQ).find(u=>u.uniq===it.uniq)?.text||it.text}}
// saves from before grafting: same rig, plus a sidearm and a first arm to try it with
function refit(){S.bio=1;const p=S.p,l=p.lvl;for(const it of[p.eq.weapon,...p.inv,...(S.shop||[])])if(it?.type==='cutter')it.name=it.name.replace('Arc Cutter','Chain Cutter');S.shop=null;S.jobs.push({id:'limbs',n:0,need:10,done:0});p.inv.push({id:++S.id,slot:'weapon',type:'chain',name:'Issue Chain Gun',rar:1,lvl:l,aff:[],val:round(11*pow(l))},mkPart('arm','welder',l,1));stats()}
// saves from when you started with a hammer. If it is still in your hand the sword takes its place, otherwise it goes in the pack
function handSword(){S.sword=1;const p=S.p,it={id:++S.id,slot:'weapon',type:'blade',name:'Issue Sword',rar:0,lvl:p.lvl,aff:[],val:round(10*pow(p.lvl))},o=p.eq.weapon;if(o?.name==='Issue Ram Hammer'){p.eq.weapon=it;p.inv.push(o)}else p.inv.push(it);stats();S.gift=o?.name==='Issue Ram Hammer'?'You carry a sword now. The hammer is in your pack':'There is a sword in your pack. Open Gear to fit it'}
// saves from before there was a backpack find one in the pack
function giveYoke(){S.yoke=1;if(hasYoke())return;S.p.inv.push(mkYoke(S.p.lvl,1));S.gift5='New: there is an Outrigger in your pack. It carries back arms out at your sides'}
const stored=()=>{try{return JSON.parse(localStorage.getItem(SAVE))}catch{return null}};
function onDeath(lost){card('Rig down',`A recovery line drags you back to the depot.${lost?` You lost ${lost} scrap.`:''}`,3.2);respawn();cam={x:S.p.x-VW/2,y:S.p.y-VH/2}}
function setMute(m){mute=m;if(bus)bus.gain.value=m?0:.8}
// A browser keeps quiet until somebody touches the page. So the first screen is the name and nothing else, and any key, click, tap or button wakes it up
const asleep=()=>$('title').classList.contains('cold');
function rouse(focus){if(!asleep())return false;audio();$('title').classList.remove('cold');if(focus)[$('cont'),$('new')].find(q=>q.offsetParent)?.focus();return true}
$('title').addEventListener('click',()=>rouse());if(TOUCH)$('wake').textContent='Tap to start';
for(const t of['pointerup','touchend'])addEventListener(t,()=>{if(ac&&ac.state!=='running'&&!document.hidden)ac.resume()},true); // a finger only counts once it lifts
function toTitle(){$('title').classList.toggle('cold',ac?.state!=='running');if(dbg.on)dbgToggle(false);paused=true;panel='';$('panel').classList.remove('on');$('hud').classList.remove('on');$('card').classList.remove('on');$('title').classList.add('on');$('cont').style.display=S||stored()?'':'none';$('new').textContent='New game';$('new').classList.toggle('go',!(S||stored()))}
function begin(){audio();$('title').classList.remove('on','cold');$('hud').classList.add('on');paused=false;keysNow();for(const k in memo)delete memo[k];enterZone();const g=['gift','gift2','gift3','gift4','gift5','gift6','gift7'].filter(k=>S[k]).map(k=>{const t=S[k];S[k]='';return t});if(g.length)setTimeout(()=>{for(const t of g)toast(t,'up',5600)},3200)} // once the name of the stage is off the screen
// a new rig picks its class first. An older one without a class is asked once
const askClass=()=>{if(S.p.cls||S.clsAsk)return;S.clsAsk=1;picking=true;openPanel('skills')};
$('cont').onclick=()=>{if(S||load(stored()))begin();else{newGame();begin()}askClass()};
$('new').onclick=()=>{if((S||stored())&&$('new').textContent==='New game'){$('new').textContent='Erase save and start over?';return}newGame();save();begin();askClass()};

// Every key and mouse button that is down right now, by where it sits. What you are doing is worked out from the whole set each time it changes, so letting go of one never cancels another,
// and a direction you are still holding when a menu or a talk ends counts again at once. A star marks a thumb on the glass or on a controller. What each one does is in binds.js
const heldK=new Set,isDown=(...c)=>c.some(k=>heldK.has(k)),holdOf=a=>bound[a].some(k=>heldK.has(k));
function keysNow(){for(const a in DIRS)key[DIRS[a]]=!paused&&holdOf(a)?1:0;key.run=!paused&&(holdOf('run')||holdOf('dash')||isDown('*run','*prun'))?1:0;key.par=!paused&&(holdOf('par')||isDown('*par','*ppar'))?1:0}
// the window lost the keyboard: whatever is let go of now, nobody will tell the game
function dropKeys(){for(const k of heldK)if(k[0]!=='*')heldK.delete(k);keysNow()}
// some keyboards forget to say that Shift came up
const shifted=e=>{if(e.shiftKey===false&&isDown('ShiftLeft','ShiftRight')&&!e.code?.startsWith('Shift')){heldK.delete('ShiftLeft');heldK.delete('ShiftRight');keysNow()}};
// Tab, Space and Enter also move around a page and press what is on it. So they only close one if they opened it and nothing on it is picked
const SOFTK=['Tab','Space','Enter','NumpadEnter'];let softly='';
// what happens the moment you press something. Walking, sprinting, guarding and swinging go on for as long as it is held: heldK and holds know about that
function doAct(a,c){if(a==='hit'||a==='shot'){if(c[0]!=='M'&&ACTS[a].k.includes(c))aim.on=0;press(a==='hit'?'l':'r',1,c)}else if(a==='fist')drawFists();else if(/^sk\d$/.test(a))useSlot(a[2]-1);else if(!DIRS[a]&&a!=='run')want[a]=1}
const turnTo=k=>{panel=k;sel=null;slotOn='';render()};
addEventListener('keydown',e=>{const c=e.code,a=doOf[c],pg=PAGES[a];if(asleep()&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!/^(Escape|Shift|CapsLock|F\d+)$/.test(e.key)){e.preventDefault();rouse(1);return}if($('title').classList.contains('on')||e.metaKey)return;shifted(e);if(STAY.includes(a)&&(!e.repeat||DIRS[a])){heldK.add(c);keysNow()}if(e.key==='Alt'&&!paused)e.preventDefault();if(e.ctrlKey||e.altKey)return;
 if(cut&&!panel){if(!e.repeat){if(a==='hit')chop();else if(a==='cut'||a==='use'||c==='Escape'||c==='Enter')cut.t=0}e.preventDefault();return}
 if(chat){talkKey(e);return}
 if(panel){const soft=SOFTK.includes(c),ok=!soft||softly===c&&!$('panel').querySelector(':focus-visible');if(c==='Escape'||ok&&(pg===panel||pg==='skills'&&panel==='stats'||a==='use'&&panel==='shop')){e.preventDefault();closePanel()}else if(pg&&!soft)turnTo(pg);return}
 if(c==='Backquote'){e.preventDefault();if(!e.repeat)dbgKey();return}
 if(pg||c==='Escape'){e.preventDefault();openPanel(pg||'menu');softly=SOFTK.includes(c)?c:'';return}
 if(!a)return;if(DIRS[a]){if(aim.on&&performance.now()-aim.t>5000)aim.on=0}else if(!e.repeat)doAct(a,c);e.preventDefault()});
const letUp=c=>{heldK.delete(c);keysNow();press('l',0,c);press('r',0,c)};
addEventListener('keyup',e=>{heldK.delete(e.code);shifted(e);if(e.key==='Meta')dropKeys();letUp(e.code)}); // a Mac says nothing about keys that come up while Command is down
const point=e=>{if(gpOn)return;aim.x=e.clientX/innerWidth*VW;aim.y=e.clientY/innerHeight*VH;aim.on=1;aim.t=performance.now()};
// Left button swings every melee weapon, right button fires every gun, whichever hand holds them. Carry only one kind and both buttons use it.
// Every way of pressing (the mouse, a key, a thumb, a controller) signs in and out under its own name. What that means is worked out again every frame, so a button that is up can never keep swinging.
const down={l:0,r:0},holds={l:new Set,r:new Set};
function grip(){down.l=holds.l.size;down.r=holds.r.size;const has=g=>!!D.arms&&D.arms.some(A=>(A.w.kind==='gun')===g),m=has(false),g=has(true);held=!!(down.l&&m||down.r&&!g&&!(S&&isA('mage')));held2=!!(down.r&&g||down.l&&!m);return{m,g}}
function press(k,on,by){on?holds[k].add(by):holds[k].delete(by);const{m,g}=grip();if(k==='l'){if(on&&holds.l.size===1){chargeAt=performance.now();chargeDone=0}else if(!holds.l.size)chargeAt=0} // hold to charge (combo.js)
 if(!on||!D.w)return;if(k==='r'&&isA('mage')){want.bolt=.35;if(g)want.shot=.35;return}if(k==='r'?g:!m){want.shot=.35;want.hot=1}else{want.hit=.35;want.tap=want.side=k}}
function letGo(){holds.l.clear();holds.r.clear();grip()}
// A browser only says "pointer down" for the first mouse button. Press or let go of another one while it is held and all you get is a move, and not every browser sends that, so read the whole set from every mouse event there is.
let btns=0;
const MBIT=[0,2,1,3,4]; // the browser counts the held buttons in another order than the pressed one
function mouseIn(c,e){const a=doOf[c],pg=PAGES[a],left=c==='Mouse0';if(!a||asking||$('title').classList.contains('on'))return;if(panel){if(pg&&!left)pg===panel||pg==='skills'&&panel==='stats'?closePanel():turnTo(pg);return}if(e.target!==cv||paused)return;
 if(cut){if(!left){if(a==='hit')chop();else if(a==='cut'||a==='use')cut.t=0}return}if(chat)return;if(pg){openPanel(pg);return}if(STAY.includes(a)){heldK.add(c);keysNow()}doAct(a,c)}
function buttons(e){if(e.pointerType!==undefined&&e.pointerType!=='mouse'||e.sourceCapabilities?.firesTouchEvents||e.buttons===btns)return;const on=e.buttons&~btns,off=btns&~e.buttons;btns=e.buttons;for(const[i,b]of MBIT.entries())if(off>>i&1)letUp('Mouse'+b);for(const[i,b]of MBIT.entries())if(on>>i&1)mouseIn('Mouse'+b,e)}
for(const t of['pointerdown','pointermove','pointerup','pointercancel','pointerover','mousedown','mousemove','mouseup','mouseover'])addEventListener(t,buttons,true);
cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||cut)point(e);if(cut)cutMove(e)});
cv.addEventListener('pointerdown',e=>{if(paused)return;if(chat){e.preventDefault();onward();return}if(e.pointerType!=='mouse')e.preventDefault();document.activeElement?.blur?.();window.focus();if(cut){point(e);if(!e.button)cutDown(e);return}if(e.pointerType!=='mouse'){aim.on=0;return}point(e)});cv.addEventListener('mousedown',e=>e.preventDefault());
addEventListener('pointerup',e=>{if(cut&&cut.down){cutUp(e);if(e.pointerType!=='mouse')aim.on=0}});addEventListener('contextmenu',e=>e.preventDefault());
const st=$('stick'),nub=st.firstElementChild,mv=e=>{const r=st.getBoundingClientRect();let x=(e.clientX-r.left)/r.width*2-1,y=(e.clientY-r.top)/r.height*2-1;const m=max(1,hypot(x,y));stick.x=x/m;stick.y=y/m;nub.style.transform=`translate(${stick.x*34}px,${stick.y*34}px)`};
st.onpointerdown=e=>{aim.on=0;st.setPointerCapture(e.pointerId);mv(e)};st.onpointermove=e=>{if(st.hasPointerCapture(e.pointerId))mv(e)};st.onlostpointercapture=()=>{stick.x=stick.y=0;nub.style.transform=''};
$('thit').onpointerdown=e=>{aim.on=0;$('thit').setPointerCapture(e.pointerId);press('l',1,'thumb')};$('thit').onlostpointercapture=()=>press('l',0,'thumb');for(const[id,w,k]of[['tdash','dash','run'],['tpar','par','par']]){const b=$(id);b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);want[w]=1;heldK.add('*'+k);keysNow()};b.onlostpointercapture=()=>{heldK.delete('*'+k);keysNow()}}$('thit2').onpointerdown=e=>{aim.on=0;$('thit2').setPointerCapture(e.pointerId);press('r',1,'thumb')};$('thit2').onlostpointercapture=()=>press('r',0,'thumb');
$('tfoc').onpointerdown=e=>{e.stopPropagation();want.foc=1};$('use').onpointerdown=e=>{e.stopPropagation();want.use=1};$('cutb').onpointerdown=e=>{e.stopPropagation();want.cut=1};$('mini').onclick=()=>openPanel('map');$('tabs').querySelectorAll('button').forEach(b=>b.onclick=()=>openPanel(b.dataset.p));
addEventListener('blur',()=>{dropKeys();letGo();btns=0;if(!paused&&!S.p.over)openPanel('menu')});
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume();if(document.hidden)dropKeys();if(document.hidden&&!$('title').classList.contains('on'))save()});

let last=0,acc=0,tick=0,saveT=0;
const later=e=>setTimeout(()=>{throw e}),safely=f=>{try{f()}catch(e){later(e)}}; // the error still gets reported, after the frame is finished
function frame(now){const t0=performance.now();requestAnimationFrame(frame); // booked first, so one bad frame can never stop the game
 const gap=now-last,dt=min(.05,gap/1000||0);last=now;safely(()=>gpStep(dt));clock+=paused?0:dt*rateNow();tick++;
 if($('title').classList.contains('on')){if(tick%(thump()>.03?2:4)===0)titleArt(now/1000);safely(()=>music(false))}
 else if(S){if(heldK.size&&!document.hasFocus())dropKeys();cutDt=dt;grip();safely(()=>{if(freeze>0)freeze-=dt;else if(cut&&!paused){step(dt*.05);if(cut)cutStep(dt)}else if(!paused){if(slowT>0)slowT-=dt;acc+=dt*(slowT>0?.3:1)*dbg.speed;while(acc>=1/60){acc-=1/60;const w=due();note(w);step(1/60,w);if(paused||freeze>0){acc=0;break}}if((saveT+=dt)>10){saveT=0;if(!S.p.over)save()}}});
  if(!paused||tick%6===0)safely(()=>draw(paused||freeze>0?0:cut?dt*.12:slowT>0?dt*.3:dt));if(!paused)safely(()=>{hud(dt);if(tick%10===0){see();miniMap()}});safely(()=>music(paused));const ms=performance.now()-t0;gaugeFrame(gap,ms);dbgTick(dt,ms)}}
function start(d){size();addEventListener('resize',size);const live=d&&d.S&&load(d.S);toTitle();if(live&&d.on){begin();openPanel('menu')}requestAnimationFrame(frame)}
window.claude?.hot?.snapshot(()=>({S:S&&JSON.parse(frozen()),on:!!S&&!$('title').classList.contains('on')}));
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data);
