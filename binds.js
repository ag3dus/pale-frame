// ===== BINDS: what every key, mouse button and controller button does, and the page where you change it =====
// A key goes by the name the browser gives it: 'KeyW' is the key where an American keyboard has its W, whatever is printed on yours. 'Mouse0' is the left button, 1 the middle one, 2 the right one, 3 and 4 the ones on the side.
// A controller button is 'b5' = button 5 by itself, or 'm1' = button 1 while you hold the skill button.
// n = name, t = what it does, k = the keys you start with, b = the button you start with, np and tp = name and text on a controller where they differ
const ACTS={
 up:{n:'Walk up',k:['KeyW','ArrowUp']},down:{n:'Walk down',k:['KeyS','ArrowDown']},left:{n:'Walk left',k:['KeyA','ArrowLeft']},right:{n:'Walk right',k:['KeyD','ArrowRight']},
 dash:{n:'Dodge',t:'Nothing can hit you through most of it. Keep holding to sprint',tp:'Nothing can hit you through most of it',k:['Space'],b:'b1'},
 run:{n:'Sprint',t:'It burns stamina',tp:'Once to start, again to stop. It also ends when you let go of the stick, attack, block or run out of stamina',k:['ShiftLeft','ShiftRight'],b:'b10'},
 hit:{n:'Melee',t:'With everything you carry that is not a gun. Hold to keep swinging',k:['Mouse0','KeyJ'],b:'b5'},
 shot:{n:'Shoot',t:'With every gun you carry. No guns? Then it is the other half of your combos. A Conductor throws lightning with it, for as long as you hold it',k:['Mouse2','KeyL'],b:'b7'},
 par:{n:'Parry and guard',t:'Catch a blow and the machine is thrown open. Catch a round or a wave and it flies back. Keep holding to guard: blocked hits cost stamina, and an empty bar breaks the guard',k:['KeyC','KeyV','Mouse1'],b:'b4'},
 foc:{n:'Focus',t:'Everything slows to a crawl except you. It burns stamina, and it ends when that runs out',k:['KeyZ'],b:'m1'},
 kit:{n:'Dose',t:'Gets you back on your feet. Takes a second, and a hit stops it',k:['KeyQ'],b:'b2'},
 use:{n:'Use',t:'Rip a part off a hurt or stunned machine. Also talk, read, breakers, lockers, depot, lift',k:['KeyE'],b:'b0'},
 cut:{n:'Slice',t:'Take a nearly dead machine apart in slow motion. Drag across it to cut',np:'Slice, or reload',tp:'Take a nearly dead machine apart. With none around it reloads, and a Gunner presses it again as the bar crosses the bright mark',k:['KeyF'],b:'b3'},
 load:{n:'Reload',t:'A Gunner presses it again as the bar crosses the bright mark',k:['KeyR']},
 fist:{n:'Bare hands',t:'Put your weapons away and use your fists, or take them out again',k:['KeyX'],b:'b13'},
 lock:{n:'Lock on',t:'Or let go of it',b:'b11'},prev:{n:'Next machine, left',b:'b14'},next:{n:'Next machine, right',b:'b15'},
 mod:{n:'Skill button',t:'Hold it and the buttons listed with a plus do their second job',b:'b6'},
 sk1:{n:'Skill 1',k:['Digit1'],b:'m2'},sk2:{n:'Skill 2',k:['Digit2'],b:'m3'},sk3:{n:'Skill 3',k:['Digit3'],b:'m0'},sk4:{n:'Skill 4',k:['Digit4'],b:'m5'},sk5:{n:'Skill 5',k:['Digit5'],b:'m7'},
 gear:{n:'Gear',k:['KeyI','Tab'],b:'b12'},moves:{n:'Moves',k:['KeyB']},pts:{n:'Level up',np:'Menu',tp:'With points to spend it opens the Level up page first',k:['KeyK'],b:'b9'},map:{n:'Map',k:['KeyM'],b:'b8'}};
const DIRS={up:'u',down:'d',left:'l',right:'r'},PAGES={gear:'gear',moves:'moves',pts:'skills',map:'map'},
 STAY=['up','down','left','right','dash','run','par'], // these count for as long as they are held
 MAXKEYS=3,KSET='drysteam-1-keys';
let bound={},padAt={},doOf={},padDo={},sticksOver=false,   // action -> its keys, action -> its button, and both the other way around. sticksOver = the sticks have changed places
 bindTab='',asking=null,askSaid=null,askSure='',askUp=''; // which half of the page, the one waiting for a press, what came of it, a reset that wants a second click, the press to swallow until it comes up
function rebound(){doOf={};padDo={};for(const a in bound)for(const c of bound[a])doOf[c]=a;for(const a in padAt)padDo[padAt[a]]=a}
function bindReset(dev){if(dev!=='pad'){bound={};for(const a in ACTS)if(ACTS[a].k)bound[a]=[...ACTS[a].k]}if(dev!=='key'){padAt={};sticksOver=false;for(const a in ACTS)if(ACTS[a].b)padAt[a]=ACTS[a].b}rebound()}
const same=(a,b)=>a.length===b.length&&a.every((c,i)=>c===b[i]);
// only what you changed is kept, so what you left alone follows the game
function bindSave(){const o={k:{},b:{},s:sticksOver?1:0};for(const a in bound)if(!same(bound[a],ACTS[a].k))o.k[a]=bound[a];for(const a in padAt)if(padAt[a]!==ACTS[a].b)o.b[a]=padAt[a];try{localStorage.setItem(KSET,JSON.stringify(o))}catch{}}
function bindLoad(){bindReset();let o=null;try{o=JSON.parse(localStorage.getItem(KSET))}catch{}if(!o||typeof o!=='object')return;const got=new Set;
 for(const a in bound)if(Array.isArray(o.k?.[a]))bound[a]=o.k[a].filter(c=>typeof c==='string'&&/^\w+$/.test(c)&&!taken_(c)&&!got.has(c)&&got.add(c)).slice(0,MAXKEYS);
 for(const a in bound)if(!Array.isArray(o.k?.[a]))bound[a]=bound[a].filter(c=>!got.has(c));
 for(const a in padAt)if(/^(b|m)(\d|1[0-5])$/.test(o.b?.[a]))padAt[a]=o.b[a];
 if(padAt.mod[0]!=='b'||new Set(Object.values(padAt)).size<Object.keys(padAt).length||Object.values(padAt).includes('m'+padAt.mod.slice(1)))bindReset('pad'); // two on one button can't be right
 sticksOver=o.s===1;rebound()}

// ---- names ----
// what is printed on the keys of this keyboard. Some browsers tell, the others show it as you type
const LET={},learnKey=e=>{const k=e.key,c=e.code;if(!c||k?.length!==1||e.shiftKey||e.ctrlKey||e.altKey||e.metaKey||/^(Digit|Numpad|Space)/.test(c))return;setLet(c,k)};
const setLet=(c,k)=>{const u=k.toUpperCase();LET[c]={'<':'＜','&':'＆'}[k]||(u.length===1?u:k)};
try{navigator.keyboard?.getLayoutMap?.().then(m=>{for(const[c,k]of m)if(!/^(Digit|Numpad)/.test(c))setLet(c,k)}).catch(()=>{})}catch{}
const MOUSE=['left click','middle click','right click','mouse 4','mouse 5'],KNAME={ShiftLeft:'Left Shift',ShiftRight:'Right Shift',ArrowUp:'Up arrow',ArrowDown:'Down arrow',ArrowLeft:'Left arrow',ArrowRight:'Right arrow',PageUp:'Page Up',PageDown:'Page Down',
 Minus:'-',Equal:'=',BracketLeft:'[',BracketRight:']',Backslash:'\\',IntlBackslash:'\\',Semicolon:';',Quote:"'",Comma:',',Period:'.',Slash:'/',NumpadAdd:'Num +',NumpadSubtract:'Num -',NumpadMultiply:'Num *',NumpadDivide:'Num /',NumpadDecimal:'Num .'},
 KSHORT={Space:'Spc',Enter:'Ent',ShiftLeft:'Shift',ShiftRight:'Shift',ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→',PageUp:'PgU',PageDown:'PgD',Delete:'Del',Insert:'Ins'};
const keyName=c=>!c?'no key':c.startsWith('Mouse')?MOUSE[c[5]]:LET[c]||KNAME[c]||c.replace(/^Key|^Digit/,'').replace(/^Numpad/,'Num ').replace(/([a-z])([A-Z])/g,'$1 $2'),
 keyTiny=c=>!c?'':c.startsWith('Mouse')?['LMB','MMB','RMB','M4','M5'][c[5]]:KSHORT[c]||keyName(c).replace('Num ','N').slice(0,5),
 capped=t=>t[0].toUpperCase()+t.slice(1),sticks=i=>(sticksOver?!i:i)?'right stick':'left stick', // 0 = the one you walk with, 1 = the one you aim with
 padName=e=>(e[0]==='m'?gpNames()[padAt.mod.slice(1)]+' + ':'')+gpNames()[e.slice(1)];
// the names on the glass, for a phone
const glassy_=a=>({hit:'Melee',shot:isA('mage')?'Cast':'Shoot',load:'Shoot',par:'Parry',dash:'Dodge',foc:'Focus'})[a]||ACTS[a].n;
// how the thing you play with right now calls what you do. btnTiny is for the bar, askFor for a sentence
const btnOf=a=>gpOn?padName(padAt[a==='load'?'cut':a]):TOUCH?glassy_(a):keyName(bound[a][0]),btnTip=a=>TOUCH&&!gpOn?'':`  (${btnOf(a)})`,askFor=a=>{const n=btnOf(a);return n.length>1?n:'key '+n};
const tiny=a=>gpOn?({'D-pad up':'▲','D-pad down':'▼','D-pad left':'◀','D-pad right':'▶'})[btnOf(a)]||btnOf(a).replaceAll(' ',''):keyTiny(bound[a][0]),chipOf=a=>({'left click':'Left','right click':'Right'})[btnOf(a)]||capped(btnOf(a));
// a line with {hit} or {foc} in it, said for what you play with
const padWords=t=>t.replace(/\{(\w+)\}/g,(_,a)=>btnOf(a));

// ---- changing them ----
// Ctrl with W closes the tab, F5 reloads it, Alt opens a menu: the browser never lets go of these
const NOKEY=/^(Escape|Backquote|Backspace|Delete|F\d+|Control|Alt|Meta|OS|Fn|CapsLock|NumLock|ScrollLock|ContextMenu|PrintScreen|Pause)/,taken_=c=>NOKEY.test(c)||/^Mouse[^0-4]/.test(c);
function setKey(a,i,c){const b=doOf[c],l=bound[a],old=l[i],N=capped(keyName(c)),B=b&&ACTS[b].n;if(c===old)return'';if(b===a)return N+' does that already.';
 let t='';if(b){const L=bound[b];if(old){L[L.indexOf(c)]=old;t=`${N} was ${B}. ${B} is on ${keyName(old)} now.`}else{L.splice(L.indexOf(c),1);t=`${N} was ${B}. ${L.length?`${B} still has ${L.map(keyName).join(' and ')}.`:`${B} has no key now.`}`}}
 l[min(i,l.length)]=c;rebound();bindSave();return t}
function dropKey(a,i){bound[a].splice(i,1);rebound();bindSave();return bound[a].length?'':ACTS[a].n+' has no key now.'}
// a button always changes places with whatever was on it, so nothing can end up without one
function setPad(a,e){const b=padDo[e],old=padAt[a],mod=padAt.mod.slice(1),nm=k=>ACTS[k].np||ACTS[k].n;if(e===old)return'';
 if(e==='m'+mod||b==='mod'&&old[0]==='m'||a==='mod'&&e[0]==='m')return`${gpNames()[mod]} is the skill button. Give that one another button first.`;
 padAt[a]=e;if(b)padAt[b]=old;const now=padAt.mod.slice(1);if(now!==mod)for(const k in padAt)if(padAt[k]==='m'+now)padAt[k]='m'+mod;rebound();bindSave();return b?`${padName(e)} was ${nm(b)}. ${nm(b)} is on ${padName(padAt[b])} now.`:''}
function ask(dev,a,i){asking={dev,a,i,t:7,ready:!gpOn,no:'',lt:0};askSaid=null;askSure='';render()}
// said = what came of it. Without a word nothing changed, or nothing else did
function answer(t){const a=asking?.a;asking=null;askSaid=t?{a,t}:null;keysChanged();render()}
function keysChanged(){dropKeys();letGo();for(const k of['use','cutb','kn'])delete memo[k];if(S)buildBar()}
addEventListener('keydown',e=>{learnKey(e);if(!asking)return;e.preventDefault();e.stopImmediatePropagation();const c=e.code,{dev,a,i}=asking;if(e.repeat)return;askUp=c;if(c==='Escape'){answer('');return}if(dev==='pad')return;
 if(c==='Backspace'||c==='Delete'){answer(bound[a][i]?dropKey(a,i):'');return}
 if(!c||taken_(c)){asking.no=c==='Backquote'?'That one opens debug mode. Pick another one.':'The browser keeps that one for itself. Pick another one.';render();return}answer(setKey(a,i,c))},true);
addEventListener('keyup',e=>{if(askUp&&e.code===askUp){askUp='';e.preventDefault();e.stopImmediatePropagation()}},true);
// Any mouse button counts wherever you press it, except the left one: that has to be on the spot that asks for it, anywhere else it means you changed your mind
for(const t of['mousedown','mouseup','click','auxclick','contextmenu'])addEventListener(t,e=>{const c='Mouse'+(t==='contextmenu'?2:e.button);if(t==='mousedown')askUp='';if(t==='mouseup'&&askUp)setTimeout(()=>{askUp=''},60);
 if(asking&&t==='mousedown'){const on=e.target.closest?.('.hear');if(asking.dev==='pad'||e.button>4||e.button===0&&(!on||e.sourceCapabilities?.firesTouchEvents)){if(e.button===0&&!on){asking=null;addEventListener('click',()=>{if(panel==='keys'&&!asking)render()},{once:true})}return}
  askUp=c;e.preventDefault();e.stopImmediatePropagation();answer(setKey(asking.a,asking.i,c));return}
 if(askUp===c&&t!=='mousedown'){e.preventDefault();e.stopImmediatePropagation();if(t==='click'||t==='auxclick'||t==='contextmenu')askUp='';return}
 if(e.button>2&&doOf[c])e.preventDefault()},true); // the ones on the side would leave the page
// the same for a controller, once a frame. First let go of what you opened it with. The skill button counts once it comes up again with nothing pressed on top
function askPad(dt){const k=asking,mod=+padAt.mod.slice(1);if(!k.ready){k.ready=!gpNow.some(Boolean);return}if((k.t-=dt)<0){answer('Nothing came, so it stays as it was.');return}
 for(let i=0;i<16;i++)if(gpNow[i]&&!gpWas[i]){if(i===mod&&k.a!=='mod'){k.lt=1;continue}answer(setPad(k.a,(gpNow[mod]&&k.a!=='mod'?'m':'b')+i));gpSeen=true;return}
 if(k.lt&&!gpNow[mod]){answer(setPad(k.a,'b'+mod));gpSeen=true}}

// ---- the page ----
function keysPage(b){const glassy=TOUCH&&!gpSeen,pad=!glassy&&(bindTab||(gpOn?'pad':'key'))==='pad',N=gpNames(),bar=barOf(S.p);
 const row=(n,t,keys)=>`<div class="bd"><div><b>${n}</b>${t?`<p>${t}</p>`:''}</div><div class="ks">${keys}</div></div>`,fixed=(...l)=>l.map(k=>`<kbd>${k}</kbd>`).join(''),
  one=a=>{const A=ACTS[a],i=a.startsWith('sk')?a[2]-1:-1,n=pad&&A.np||A.n,t=(i>=0?bar[i]?SKILLS[bar[i]].name:'Empty. Borrow one from another class on the Level up page':pad&&A.tp||A.t||'')+(a==='lock'?`. While you are locked on, push the ${sticks(1)} towards the head, an arm or a leg to go for that`:''),on=asking?.a===a;
   if(glassy)return row(glassy_(a)===n?n:glassy_(a),t,'');
   const say_=on?`<p class="hr">${asking.no||(pad?a==='mod'?'Press a button. Do nothing and it stays as it is.':`Press a button, or hold ${N[padAt.mod.slice(1)]} and press one. Do nothing and it stays as it is.`:'Press a key or a mouse button. For a left click, click right here. Esc leaves it as it is'+(bound[a][asking.i]?', Backspace takes it off':'')+'.')}</p>`:askSaid?.a===a?`<p class="sd">${askSaid.t}</p>`:'';
   const chips=pad?`<button class="kc" data-kb="${a}:0" aria-label="${n}: ${padName(padAt[a])}. Change it">${padName(padAt[a])}</button>`
    :bound[a].map((c,j)=>`<button class="kc" data-kb="${a}:${j}" aria-label="${n}: ${keyName(c)}. Change it">${capped(keyName(c))}</button>`).join('')+(bound[a].length<MAXKEYS?`<button class="kc ${bound[a].length?'add':'none'}" data-kb="${a}:${bound[a].length}" aria-label="${n}: add a key">${bound[a].length?'+':'No key'}</button>`:'');
   return`<div class="bd ${on?'hear':''}"><div><b>${n}</b>${t?`<p>${t}</p>`:''}</div><div class="ks">${on?`<kbd class="wt">${pad?'Waiting':'Press it now'}</kbd>`:chips}</div>${say_}</div>`},
  part=(h,l)=>`<h3>${h}</h3>${l.map(a=>ACTS[a]?one(a):a).join('')}`,both=row('Power attack',`Melee and shoot together, held, when you carry no gun. Slow, and it hits more than three times as hard. A Conductor brings lightning down on the spot you aim at instead`,glassy?'':fixed('Hold both'));
 const skills=part('Skills',[...pad?['mod']:[],'sk1','sk2','sk3','sk4','sk5']),fight=l=>part('Fighting',l);
 b.innerHTML=glassy?`<h2>Controls</h2><p>The stick on the left moves you. Plug in a controller and you can change its buttons here.</p><div class="two"><div>${fight(['hit','shot',both,'par','dash','foc','cut','kit'])}</div><div>${part('Everything else',['use','run'])}${skills}</div></div>`
  :`<div class="hd top"><h2>Controls</h2><button data-dv="key" class="${pad?'':'on'}">Keyboard and mouse</button><button data-dv="pad" class="${pad?'on':''}">Controller</button></div>
  <p>${pad?gpShut?'This page is not allowed to see a controller. The game at ag3dus.github.io/pale-frame is.':`${gpSeen?'':'Plug a controller in or pair it, then press any button on it. '}Pick what you want to change, then press the new button. In menus the buttons stay where they are: ${N[0]} to choose, ${N[1]} to go back.${gpOdd?' Yours reports its buttons in an order of its own. If one does the wrong thing, set it here.':''}`:'Click what you want to change, then press the new key or mouse button. Each one can have up to three.'}</p>
  <div class="two"><div>${pad?part('Moving',[row(capped(sticks(0)),'Walk, as fast as you push it',''),row(capped(sticks(1)),'Aim. Leave it alone and you go for whatever is nearest','<button id="twist">Swap the sticks</button>'),'dash','run']):part('Moving',['up','down','left','right','dash','run'])}${skills}${part('Pages',[...pad?['gear','map','pts']:['gear','moves','pts','map',row('Menu','It also closes any page',fixed('Esc')),row('Debug mode','',fixed('` above Tab'))]])}</div>
  <div>${fight(['hit','shot',both,'par','foc','cut',...pad?[]:['load'],'use','kit','fist',...pad?['lock','prev','next']:[]])}${pad?`<h3>While you slice</h3><p>Flick the ${sticks(1)} and it cuts that way. The ${sticks(0)} moves the point it cuts through. ${btnOf_('hit')} cuts by itself, ${btnOf_('dash')} ends it.</p>`:''}<div class="row"><button id="bkall">${askSure===(pad?'pad':'key')?'Sure? Click again':pad?'Put the controller back to normal':'Put keyboard and mouse back to normal'}</button></div></div></div>`;
 b.querySelectorAll('[data-dv]').forEach(q=>q.onclick=()=>{bindTab=q.dataset.dv;asking=askSaid=null;askSure='';render()});
 b.querySelectorAll('[data-kb]').forEach(q=>q.onclick=()=>{const[a,i]=q.dataset.kb.split(':');ask(pad?'pad':'key',a,+i)});
 if($("twist"))$("twist").onclick=()=>{sticksOver=!sticksOver;bindSave();askSaid=null;render()};
 if($('bkall'))$('bkall').onclick=()=>{const d=pad?'pad':'key';asking=askSaid=null;if(askSure!==d)askSure=d;else{askSure='';bindReset(d);bindSave();keysChanged()}render()}}
const btnOf_=a=>padName(padAt[a]);
bindLoad();
