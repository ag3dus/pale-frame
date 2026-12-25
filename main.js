// ===== MAIN: input, saving, title screen, loop =====
const SAVE='drysteam-1';
// 'blow' is the swing under way and points back at you, so it stays out of the save
function save(){if(!S)return;try{localStorage.setItem(SAVE,JSON.stringify(S,(k,v)=>k==='blow'?undefined:v))}catch(e){console.warn('could not save',e)}}
function load(d){if(!d||d.v!==1||!d.t||d.t.length!==W*H)return false;S=d;S.hp=S.hp.map((h,i)=>S.t[i]===HULL||S.t[i]===GATE?Infinity:h??0);if(S.p.over){S.p.over=0;stats();respawn()}rip=cut=null;unsteam();if(!S.p.up)newLevels();stats();if(!S.bio)refit();if(!S.sword)handSword();return true}
// saves from before stat points: skills stay as they are, every other point comes back to spend again
function newLevels(){const p=S.p,n=LEVEL.points*(p.lvl-1);p.st={};p.up={};p.pa=null;p.sp=n;p.pts=max(0,p.lvl-Object.values(p.sk).reduce((a,b)=>a+b,0));if(n)S.gift2=`Levels give stat points now. You have ${n} saved up${TOUCH?'':'. Press K'}`}
// the steam theme is gone: rename gear in older saves
const RENAMED=[['Accumulator','Cell Pack'],['Twin Flask','Twin Cell'],['Deep Flask','Deep Cell'],['Lagged Plate','Layered Plate'],['Piston Spear','Ram Spear'],['Whiteout Valve','Arc Trail'],['Long Blade','Long Sword'],["Foreman's Fist","Foreman's Maul"]];
function unsteam(){for(const it of[...S.p.inv,...Object.values(S.p.eq),...(S.shop||[]),...S.items.map(i=>i.it)]){if(!it)continue;for(const[a,b]of RENAMED)it.name=it.name.replace(a,b);if(it.uniq)it.text=Object.values(UNIQ).find(u=>u.uniq===it.uniq)?.text||it.text}}
// saves from before grafting: same rig, plus a sidearm and a first arm to try it with
function refit(){S.bio=1;const p=S.p,l=p.lvl;for(const it of[p.eq.weapon,...p.inv,...(S.shop||[])])if(it?.type==='cutter')it.name=it.name.replace('Arc Cutter','Chain Cutter');S.shop=null;S.jobs.push({id:'limbs',n:0,need:10,done:0});p.inv.push({id:++S.id,slot:'weapon',type:'chain',name:'Issue Chain Gun',rar:1,lvl:l,aff:[],val:round(11*pow(l))},mkPart('arm','welder',l,1));stats()}
// saves from when you started with a hammer. If it is still in your hand the sword takes its place, otherwise it goes in the pack
function handSword(){S.sword=1;const p=S.p,it={id:++S.id,slot:'weapon',type:'blade',name:'Issue Sword',rar:0,lvl:p.lvl,aff:[],val:round(10*pow(p.lvl))},o=p.eq.weapon;if(o?.name==='Issue Ram Hammer'){p.eq.weapon=it;p.inv.push(o)}else p.inv.push(it);stats();S.gift=o?.name==='Issue Ram Hammer'?'You carry a sword now. The hammer is in your pack':'There is a sword in your pack. Open Gear to fit it'}
const stored=()=>{try{return JSON.parse(localStorage.getItem(SAVE))}catch{return null}};
function onDeath(lost){card('Rig down',`A recovery line drags you back to the depot.${lost?` You lost ${lost} scrap.`:''}`,3.2);respawn();cam={x:S.p.x-VW/2,y:S.p.y-VH/2}}
function setMute(m){mute=m;if(bus)bus.gain.value=m?0:.8}
function toTitle(){if(dbg.on)dbgToggle(false);paused=true;panel='';$('panel').classList.remove('on');$('hud').classList.remove('on');$('card').classList.remove('on');$('title').classList.add('on');$('cont').style.display=S||stored()?'':'none';$('new').textContent='New game';$('new').classList.toggle('go',!(S||stored()))}
function begin(){audio();$('title').classList.remove('on');$('hud').classList.add('on');paused=false;for(const k in memo)delete memo[k];enterZone();for(const k of['gift','gift2'])if(S[k]){toast(S[k],'up');S[k]=''}}
$('cont').onclick=()=>{if(S||load(stored()))begin();else{newGame();begin()}};
$('new').onclick=()=>{if((S||stored())&&$('new').textContent==='New game'){$('new').textContent='Erase save and start over?';return}newGame();save();begin()};

const KEYS={KeyW:'u',ArrowUp:'u',KeyS:'d',ArrowDown:'d',KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r'},PK={KeyI:'gear',Tab:'gear',KeyK:'skills',KeyM:'map',Escape:'menu'};
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||$('title').classList.contains('on'))return;const c=e.code;
 if(cut&&!panel){if(c==='KeyJ'&&!e.repeat)chop();else if(!e.repeat&&['KeyF','KeyE','Escape','Enter'].includes(c))cut.t=0;if(KEYS[c])key[KEYS[c]]=1;e.preventDefault();return}
 if(panel){if(c==='Escape'||PK[c]===panel&&c!=='Tab'||c==='KeyE'&&panel==='shop'){e.preventDefault();closePanel()}else if(PK[c]&&c!=='Tab'){panel=PK[c];sel=null;render()}return}
 if(c==='Backquote'){e.preventDefault();if(!e.repeat)dbgToggle();return}
 if(PK[c]){e.preventDefault();openPanel(PK[c]);return}
 if(KEYS[c]){key[KEYS[c]]=1;if(aim.on&&performance.now()-aim.t>5000)aim.on=0}
 else if(e.repeat){if(c==='Space')e.preventDefault();return}
 else if(c==='KeyJ'){aim.on=0;if(!e.repeat)press('l',1,'key')}else if(c==='Space'){want.dash=1;key.run=1}else if(c==='KeyQ')want.kit=1;else if(c==='KeyE')want.use=1;else if(c==='KeyC'||c==='KeyV'){want.par=1;key.par=1}else if(c==='ShiftLeft'||c==='ShiftRight')key.run=1;else if(c==='KeyF')want.cut=1;else if(c==='KeyR')want.load=1;else if(c==='KeyX')drawFists();else if(c==='KeyL'){aim.on=0;if(!e.repeat)press('r',1,'key')}
 else if(/^Digit[1-5]$/.test(c)){const k=Object.keys(SKILLS)[c[5]-1];S.p.sk[k]?want.cast=k:toast(`${SKILLS[k].name} is not learned yet`)}else return;e.preventDefault()});
addEventListener('keyup',e=>{if(KEYS[e.code])key[KEYS[e.code]]=0;if(e.code==='KeyJ')press('l',0,'key');if(e.code==='KeyL')press('r',0,'key');if(e.code==='KeyC'||e.code==='KeyV')key.par=0;if(e.code==='Space'||e.code.startsWith('Shift'))key.run=0});
const point=e=>{aim.x=e.clientX/innerWidth*VW;aim.y=e.clientY/innerHeight*VH;aim.on=1;aim.t=performance.now()};
// Left button swings every melee weapon, right button fires every gun, whichever hand holds them. Carry only one kind and both buttons use it.
// Every way of pressing (the mouse, a key, a thumb, a controller) signs in and out under its own name. What that means is worked out again every frame, so a button that is up can never keep swinging.
const down={l:0,r:0},holds={l:new Set,r:new Set};
function grip(){down.l=holds.l.size;down.r=holds.r.size;const has=g=>!!D.arms&&D.arms.some(A=>(A.w.kind==='gun')===g),m=has(false),g=has(true);held=!!(down.l&&m||down.r&&!g);held2=!!(down.r&&g||down.l&&!m);return{m,g}}
function press(k,on,by='mouse'){on?holds[k].add(by):holds[k].delete(by);const{m,g}=grip();if(on&&D.w&&(k==='l'?!m:g)===(D.w.kind==='gun')){want.hit=.25;want.tap=1}}
function letGo(){holds.l.clear();holds.r.clear();grip()}
// A browser only says "pointer down" for the first mouse button. Press or let go of another one while it is held and all you get is a move, and not every browser sends that, so read the whole set from every mouse event there is.
let btns=0;
function buttons(e){if(e.pointerType!==undefined&&e.pointerType!=='mouse'||e.sourceCapabilities?.firesTouchEvents||e.buttons===btns)return;const on=e.buttons&~btns,off=btns&~e.buttons;btns=e.buttons;if(off&1)press('l',0);if(off&2)press('r',0);if(e.target!==cv||paused||cut)return;if(on&1)press('l',1);if(on&2)press('r',1);if(on&4)want.par=1}
for(const t of['pointerdown','pointermove','pointerup','pointercancel','pointerover','mousedown','mousemove','mouseup','mouseover'])addEventListener(t,buttons,true);
cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||cut)point(e);if(cut)cutMove(e)});
cv.addEventListener('pointerdown',e=>{if(paused)return;if(e.pointerType!=='mouse')e.preventDefault();document.activeElement?.blur?.();window.focus();if(cut){point(e);if(!e.button)cutDown(e);return}if(e.pointerType!=='mouse'){aim.on=0;return}point(e)});cv.addEventListener('mousedown',e=>e.preventDefault());
addEventListener('pointerup',e=>{if(cut&&cut.down){cutUp(e);if(e.pointerType!=='mouse')aim.on=0}});addEventListener('contextmenu',e=>e.preventDefault());
const st=$('stick'),nub=st.firstElementChild,mv=e=>{const r=st.getBoundingClientRect();let x=(e.clientX-r.left)/r.width*2-1,y=(e.clientY-r.top)/r.height*2-1;const m=max(1,hypot(x,y));stick.x=x/m;stick.y=y/m;nub.style.transform=`translate(${stick.x*34}px,${stick.y*34}px)`};
st.onpointerdown=e=>{aim.on=0;st.setPointerCapture(e.pointerId);mv(e)};st.onpointermove=e=>{if(st.hasPointerCapture(e.pointerId))mv(e)};st.onlostpointercapture=()=>{stick.x=stick.y=0;nub.style.transform=''};
$('thit').onpointerdown=e=>{aim.on=0;$('thit').setPointerCapture(e.pointerId);press('l',1,'thumb')};$('thit').onlostpointercapture=()=>press('l',0,'thumb');for(const[id,w,k]of[['tdash','dash','run'],['tpar','par','par']]){const b=$(id);b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);want[w]=1;key[k]=1};b.onlostpointercapture=()=>key[k]=0}$('thit2').onpointerdown=e=>{aim.on=0;$('thit2').setPointerCapture(e.pointerId);press('r',1,'thumb')};$('thit2').onlostpointercapture=()=>press('r',0,'thumb');
$('use').onpointerdown=e=>{e.stopPropagation();want.use=1};$('cutb').onpointerdown=e=>{e.stopPropagation();want.cut=1};$('mini').onclick=()=>openPanel('map');$('tabs').querySelectorAll('button').forEach(b=>b.onclick=()=>openPanel(b.dataset.p));
addEventListener('blur',()=>{for(const k in key)key[k]=0;letGo();btns=0;if(!paused&&!S.p.over)openPanel('menu')});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!$('title').classList.contains('on'))save()});

// title picture, built from the game's own machines standing in a dead city
function titleArt(t){const c=$('art').getContext('2d'),q=(col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(round(x),round(y),w,h)};c.imageSmoothingEnabled=false;
 ['#4a4a42','#56554b','#625f53','#6e6a5c','#787262'].forEach((k,i)=>q(k,0,i*26,320,60));c.globalAlpha=.5;q('#8d8571',214,34,26,26);q('#8d8571',210,38,34,18);c.globalAlpha=1;
 const tower=(x,w,top,col,lit,n)=>{for(let i=0;i<w;i++){const b=top+floor(rnd(floor(i/3),n,1)*16)+(rnd(floor(i/7),n,2)<.25?22:0);q(i<2?lit:col,x+i,b,1,150-b)}for(let r=0;r<9;r++)for(let k=0;k<w/8-1;k++)if(rnd(k,r,n+5)<.7)q('#2b2b24',x+4+k*8,top+42+r*9,4,5)};
 for(let i=0;i<9;i++)tower(i*40-14,26+i%3*5,34+(i*37)%40,'#57554a','#6a675a',i);for(let i=0;i<7;i++)tower(i*54+6,34+i%2*8,66+(i*29)%34,'#3f3e36','#514f44',i+20);
 q('#6b6a60',0,132,320,4);q('#4a4940',0,136,320,9);q('#2f2e27',0,145,320,35);q('#3d3c34',0,148,320,32);for(let i=0;i<150;i++){const x=rnd(i,1,3)*320,y=146+rnd(i,2,3)*32,w=1+floor(rnd(i,3,3)*5);q('#1f1f19',x,y+1,w+1,2);q(i%3?'#57554a':'#6b5a48',x,y,w,2)}
 q('#2b2c26',0,125,214,3);q('#4b4d45',0,125,214,1);q('#5e3a24',0,128,214,2);for(let i=0;i<7;i++){q('#a8a28d',i*34+8,123,6,9);q('#7a4d30',i*34+10,123,2,9)}
 const b=mech('deepwell',0,STAND),by=still?0:sin(t*.9)*.8,s=2;c.fillStyle='#1b1b15';c.fillRect(186,166,136,6);c.drawImage(b,254-b.width*s/2,170-base(b)*s+by,b.width*s,b.height*s);
 const h=mech('hero',2,STAND,0,0,'A'),z=2;c.fillStyle='#1b1b15';c.fillRect(144,172,44,4);c.drawImage(h,166-h.width*z/2,176-base(h)*z,h.width*z,h.height*z);
 for(let i=0;i<26;i++){const u=((still?0:t*.09)+i*.618)%1,x=(i*83)%330,y=140-u*95,r=5+u*18;c.globalAlpha=.13*(1-u);c.fillStyle='#4a4840';for(let j=-r;j<r;j++){const k=sqrt(max(0,r*r-j*j));c.fillRect(round(x+sin(i+t*.3)*6-k),round(y+j),round(k*2),1)}}
 for(let i=0;i<70;i++){c.globalAlpha=.25+i%4*.12;q(i%3?'#b5b09c':'#7d7767',(i*71.7+(still?0:t*(8+i%5*3)))%324,(i*37.1+(still?0:t*(5+i%4*3)))%182,1,1)}c.globalAlpha=1}

let last=0,acc=0,tick=0,saveT=0;
function frame(now){const t0=performance.now();requestAnimationFrame(frame); // booked first, so one bad frame can never stop the game
 const dt=min(.05,(now-last)/1000||0);last=now;clock+=paused?0:dt;tick++;
 if($('title').classList.contains('on')){if(tick%4===0)titleArt(now/1000)}
 else if(S){cutDt=dt;grip();if(freeze>0)freeze-=dt;else if(cut&&!paused){step(dt*.05);if(cut)cutStep(dt)}else if(!paused){if(slowT>0)slowT-=dt;acc+=dt*(slowT>0?.3:1)*dbg.speed;while(acc>=1/60){note();step(1/60);acc-=1/60;if(paused||freeze>0){acc=0;break}}if((saveT+=dt)>10){saveT=0;if(!S.p.over)save()}}
  if(!paused||tick%6===0)draw(paused||freeze>0?0:cut?dt*.12:slowT>0?dt*.3:dt);if(!paused){hud(dt);if(tick%10===0){see();miniMap()}}music(paused);dbgTick(dt,performance.now()-t0)}}
function start(d){size();addEventListener('resize',size);const live=d&&d.S&&load(d.S);toTitle();if(live&&d.on){begin();openPanel('menu')}requestAnimationFrame(frame)}
window.claude?.hot?.snapshot(()=>({S:S&&JSON.parse(JSON.stringify(S)),on:!!S&&!$('title').classList.contains('on')}));
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data);
