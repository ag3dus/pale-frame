// ===== THE PAGES BEHIND THE MENU BUTTON: skills, stats, combos, the depot, what to know. Pictures first, one box of words for the one you pick =====
const KIN={stats:'skills',moves:'skills',keys:'menu',help:'menu'},tabOf=k=>KIN[k]||k; // a page that sits behind another one's tab
const nPill=n=>n>0?` <i class="np">${n}</i>`:'';
const barPic=(v,m,c='')=>`<div class="bar ${c}"><b style="width:${clamp(v/m*100,0,100)}%"></b></div>`;
// who you are, and the three pages about it
function whoHead(){const p=S.p,c=CLASSES[p.cls],seg=[['skills','Skills',p.pts],['stats','Stats',p.sp],['moves','Combos',0]];
 return`<div class="wh">${c?`<canvas data-c3="${p.cls}"></canvas>`:''}<div class="wn"><b>${c?c.name:'No class yet'}</b><span>Level ${p.lvl}</span>${barPic(p.xp,needXp(p.lvl),'xpb')}</div><div class="segs">${seg.map(([k,t,n])=>`<button data-pg="${k}" class="${panel===k?'on':''}" aria-pressed="${panel===k}">${t}${nPill(n)}</button>`).join('')}</div></div>`}
function pageButtons(b){b.querySelectorAll('[data-pg]').forEach(q=>q.onclick=()=>{b.scrollTop=0;turnTo(q.dataset.pg)});b.querySelectorAll('canvas[data-c3]').forEach(c=>classPic(c,c.dataset.c3))}

// ---- skills ----
let node_='',five=''; // the picture you picked, and which borrowed skill you are looking at
const isSkill=k=>!!SKILLS[k],rankMax=k=>isSkill(k)?MAXRANK:UPRANK,rankIn=k=>{const p=S.p;return isSkill(k)?(!p.cls||SKILLS[k].cls===p.cls||p.sk5===k?p.sk[k]||0:0):rank(k)},ruleOf=k=>SKILLS[k]||UPGRADES[k],
 sayOf=(k,r)=>(isSkill(k)&&waysOf(k)?.[wayOf(k)]||ruleOf(k)).text(r+(r&&isSkill(k)?D.plus?.[k]||0:0)),
 canBuy=k=>S.p.pts>0&&rankIn(k)<rankMax(k)&&S.p.lvl>=(ruleOf(k).lvl||1);
function skillRows(){const p=S.p,c=CLASSES[p.cls],up=Object.keys(UPGRADES);return c?[['Skills',[...(c.base?[c.base]:[]),...c.skills,'five']],[c.name+' only',up.filter(k=>UPGRADES[k].cls===p.cls)],['For any rig',up.filter(k=>!UPGRADES[k].cls)]]:[['Skills',OLDBAR],['For any rig',up.filter(k=>!UPGRADES[k].cls)]]}
const pipRow=(r,n)=>`<span class="pips">${Array.from({length:n},(_,i)=>`<i class="${i<r?'on':''}"></i>`).join('')}</span>`;
function nodeBtn(k){const p=S.p,five_=k==='five',q=five_?p.sk5:k,r=q?rankIn(q):0,s=q&&ruleOf(q),shut=s&&p.lvl<(s.lvl||1)&&!r;
 return`<button class="nd ${node_===k?'sel':''} ${q&&canBuy(q)?'can':''} ${q&&isSkill(q)&&undecided(q)?'fork':''} ${shut?'shut':r?'has':''}" data-n="${k}" aria-pressed="${node_===k}" aria-label="${q?`${s.name}, ${r} of ${rankMax(q)}`:'Borrow a skill from another class'}">${q?`<canvas data-i="${q}"></canvas>${shut?`<small>Level ${s.lvl}</small>`:pipRow(r,rankMax(q))}`:'<b class="plus"></b><small>Borrow</small>'}</button>`}
// one column, as on a phone: nothing lies over the pictures. The words open under the one you tap, a second tap shuts them
const ONECOL=matchMedia('(max-width:900px),(max-height:520px)');ONECOL.addEventListener('change',()=>{if(paused&&panel==='skills')render()});
// brings the open words into view, but never pushes the picture they belong to off the top
function showBox(b){const q=b.querySelector('.nin');if(!q)return;const B=b.getBoundingClientRect(),low=q.getBoundingClientRect().bottom+10-B.bottom,up=b.querySelector('.nd.sel').getBoundingClientRect().top-B.top-12;if(low>0&&up>0)b.scrollBy({top:min(low,up),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
// what it says now, and what one more point would change in it
function nextText(k,r,top){const a=sayOf(k,clamp(r,1,top));if(!r||r>=top)return a;const A=a.split(' '),B=sayOf(k,r+1).split(' ');return A.length!==B.length?a:A.map((w,i)=>w===B[i]?w:`<span class="ch_">${w.replace(/[.,:]$/,'')} <em>${B[i]}</em></span>`).join(' ')}
function nodeBox(){const p=S.p,k=node_;if(k==='five'){const other=Object.keys(SKILLS).filter(q=>SKILLS[q].cls!==p.cls),q=five||p.sk5;
  return`<div class="nb"><h2>Borrow a skill</h2><p>One skill of another class goes in slot 5.</p><div class="b5s">${other.map(o=>`<button data-b5="${o}" class="${o===q?'on':''} ${o===p.sk5?'mine':''}" title="${SKILLS[o].name}" aria-label="${SKILLS[o].name}, ${CLASSES[SKILLS[o].cls].name}"><canvas data-i="${o}"></canvas></button>`).join('')}</div>${q?skillWords(q)+(p.sk5&&q!==p.sk5?`<p>It takes the place of ${SKILLS[p.sk5].name}. Those points come back.</p>`:''):''}</div>`}
 return`<div class="nb">${skillWords(k)}</div>`}
function skillWords(k){const p=S.p,s=ruleOf(k),r=rankIn(k),top=rankMax(k),can=canBuy(k),act=isSkill(k),i=barOf().indexOf(k);
 return`<div class="nt"><canvas data-i="${k}"></canvas><div><h2>${s.name}</h2><small>${act?k===CLASSES[p.cls]?.base?(p.cls==='mage'?`Hold ${btnOf('shot')}. Free`:'Always on. Free'):`${costOf(k)} energy${i>=0?', '+askFor('sk'+(i+1)):''}`:r?'Always on':'Always on, once you have it'}${act&&r&&D.plus?.[k]?`, +${D.plus[k]} from your gear`:''}</small></div></div><p class="say">${nextText(k,r,top)}${/\.$/.test(sayOf(k,max(1,r)))?'':'.'}</p>${act?wayRow(k,r):''}
  <div class="row">${r>=top?'<b class="full">Full</b>':p.lvl<(s.lvl||1)?`<b class="full">Opens at level ${s.lvl}</b>`:`<button id="buy" data-k="${k}" class="${can?'go':''}" ${can?'':'disabled'}>${r?'Upgrade':act?'Learn it':'Take it'}</button>${p.pts?`<small>${many(p.pts,'skill')} left</small>`:'<small>You get a point with every level</small>'}`}</div>`}
// the two ways it can go: shut until rank 2, then yours to pick, and yours to swap back and forth whenever you like
function wayRow(k,r){const W_=waysOf(k);if(!W_)return'';const w=wayOf(k),open=r>=WAY_AT,free=open;return`<h3 class="wh3">${w?'Tap the other one to swap, any time':open?'Pick a way':`Rank ${WAY_AT} opens one of these`}</h3><div class="wys">${Object.entries(W_).map(([id,o])=>`<button data-w="${id}" class="${w===id?'on':open&&!w?'go_':''}" ${free||w===id?'':'disabled'} aria-pressed="${w===id}"><b>${o.name}</b><span>${o.line}</span></button>`).join('')}</div>`}
function skillsPage(b){const p=S.p,slim=ONECOL.matches,rows=skillRows(),all=rows.flatMap(r=>r[1]);if(!all.includes(node_))node_=slim?'':all.find(k=>isSkill(k)&&undecided(k))||all.find(k=>k!=='five'&&canBuy(k))||all[0];
 const swap=p.cls?canSwitch()?'<button id="cpick" class="quiet">Change class</button>':'':'<button id="cpick" class="go">Pick a class</button>',grid=rows.map(([t,l])=>`<h3>${t}</h3><div class="nds">${l.map(k=>nodeBtn(k)+(slim&&node_===k?`<div class="nin">${nodeBox()}</div>`:'')).join('')}</div>`).join('');
 b.innerHTML=whoHead()+(slim?`<div class="tree slim">${p.cls?'':swap}${node_?'':'<p class="hint">Tap one to see what it does.</p>'}<div>${grid}</div>${p.cls?swap:''}</div>`:`<div class="tree"><div>${grid}</div><div>${nodeBox()}${swap}</div></div>`);
 pageButtons(b);b.querySelectorAll('[data-n]').forEach(q=>q.onclick=()=>{const k=q.dataset.n,y=q.getBoundingClientRect().top;node_=slim&&node_===k?'':k;five='';render();if(slim){b.scrollTop+=b.querySelector(`[data-n="${k}"]`).getBoundingClientRect().top-y;showBox(b)}});b.querySelectorAll('[data-b5]').forEach(q=>q.onclick=()=>{five=five===q.dataset.b5?'':q.dataset.b5;render()});
 if($('buy'))$('buy').onclick=e=>{const k=e.currentTarget.dataset.k;if(isSkill(k))learn(k);else p.up[k]=(p.up[k]||0)+1;p.pts--;p.kits+=k==='kit'?1:0;settle_()};
 b.querySelectorAll('[data-w]').forEach(q=>q.onclick=()=>{const k=node_==='five'?five||p.sk5:node_;if(wayOf(k)===q.dataset.w)return;(p.way||(p.way={}))[k]=q.dataset.w;p.gath=p.spool=0;snd('level');settle_()});
 if($('cpick'))$('cpick').onclick=()=>{picking=true;b.scrollTop=0;render()}}
// more health is yours right away
function settle_(){const p=S.p,f=p.hp/D.hp,q=p.pr/D.pr;stats();p.hp=round(D.hp*f);p.pr=round(D.pr*q);snd('gear');render()}

// ---- stats: a number, what it would be, a button ----
function statsPage(b){const p=S.p,sp=p.sp||0,see_=()=>({hp:D.hp,en:D.pr,sta:D.sta,dmg:'+'+round((D.might-1)*100)+'%',spd:'+'+round((D.rate-1)*100)+'%',def:round((1-D.guard)*1000)/10+'%',crit:round(D.crit*1000)/10+'%',luck:'+'+round((D.scrap-1)*100)+'%'}),now=see_(),next={},H=p.hp,Q=p.pr;for(const k in STATS){p.st[k]=(p.st[k]||0)+1;stats();next[k]=see_()[k];p.st[k]--}stats();p.hp=H;p.pr=Q;
 b.innerHTML=`${whoHead()}<div class="stl">${Object.entries(STATS).map(([k,s])=>`<div class="stt" title="${s.text}"><canvas data-i="${k}"></canvas><b>${s.name}</b><p><em>${now[k]}</em>${sp?`<i>${next[k]}</i>`:''}</p><button data-st="${k}" class="${sp?'go':''}" ${sp?'':'disabled'} aria-label="Put a point in ${s.name}: ${s.text}">+</button></div>`).join('')}</div>
 <div class="row foot">${sp?`<b class="on">${many(sp,'stat')} to spend</b>`:'<span>Two points with every level.</span>'}${sp>1?'<button id="spread">Spread them evenly</button>':''}<span>A depot gives you every point back for free.</span></div>`;pageButtons(b);
 const put_=k=>{p.st[k]=(p.st[k]||0)+1;p.sp--};b.querySelectorAll('[data-st]').forEach(q=>q.onclick=()=>{if(p.sp>0){put_(q.dataset.st);settle_()}});
 if($('spread'))$('spread').onclick=()=>{while(p.sp>0)put_(Object.keys(STATS).sort((a,b)=>(p.st[a]||0)-(p.st[b]||0))[0]);settle_()}}

// ---- the six classes: a face each, and one box of words ----
let clsSeen='';
function classPage(b){const p=S.p;if(!CLASSES[clsSeen])clsSeen=p.cls||'gunner';const c=CLASSES[clsSeen];
 b.innerHTML=padWords(`<h2>${p.cls?'Change class':'Pick a class'}</h2><div class="faces">${Object.entries(CLASSES).map(([id,q])=>`<button class="fc ${clsSeen===id?'sel':''}" data-cls="${id}" style="--c:${q.c}" aria-pressed="${clsSeen===id}"><canvas data-c3="${id}"></canvas><b>${q.name}</b><small>${q.role}</small></button>`).join('')}</div>
 <div class="nb cb" style="--c:${c.c}"><h2>${c.name}</h2><p class="say">${c.play}</p><p><b>${c.rule[0]}.</b> ${c.rule[1]}</p><div class="cs">${[...(c.base?[c.base]:[]),...c.skills].map(k=>`<span><canvas data-i="${k}"></canvas>${SKILLS[k].name}</span>`).join('')}</div>
 <div class="row"><button class="go" id="cgo" data-cls2="${clsSeen}">${p.cls===clsSeen?`Stay a ${c.name}`:`Play as ${c.name}`}</button>${p.cls?'<button id="cback">Back</button><small>Every point comes back to spend again.</small>':'<small>You can change it for free at any depot.</small>'}</div></div>`);
 pageButtons(b);b.querySelectorAll('[data-cls]').forEach(q=>q.onclick=()=>{clsSeen=q.dataset.cls;render()});const back=()=>{picking=false;clsSeen='';b.scrollTop=0;render()};if($('cback'))$('cback').onclick=back;
 $('cgo').onclick=()=>{const first=!p.cls;if(p.cls===clsSeen)return back();pickClass(clsSeen);picking=false;five=node_=clsSeen='';buildBar();b.scrollTop=0;if(first&&p.lvl===1)closePanel();else render()}}

// ---- the depot ----
function depotPage(b){const p=S.p,re=20+p.lvl*5;stockUp();
 b.innerHTML=`<div class="gear"><div><div class="hd top"><h2>Depot</h2>${p.cls?`<small>Fitted for a ${CLASSES[p.cls].name}</small>`:''}<b>${p.scrap} scrap</b></div><div class="shop">${S.shop.map(i=>row_(i,worth(i)*2)).join('')||'<p>Sold out.</p>'}</div><div class="row"><button id="re" ${p.scrap<re?'disabled':''}>New stock for ${re}</button><button id="rs">Take every point back</button>${S.zone===TOWN||S.boss===1?'':'<button id="land">Ride to the Landing</button>'}</div></div><div class="info">${detail(sel,'shop')||'<p class="hint">Pick something to see what it would do for you.</p>'}</div></div>`;
 if($('dx'))$('dx').onclick=()=>{sel=null;render()};b.querySelectorAll('[data-e]').forEach(q=>q.onclick=()=>{sel=S.shop.find(i=>i.id==q.dataset.e);sock='';render()});
 if($('dby'))$('dby').onclick=()=>{p.scrap-=worth(sel)*2;S.shop.splice(S.shop.indexOf(sel),1);p.inv.push(sel);sel=null;snd('coin');render()};
 if($('land'))$('land').onclick=()=>{closePanel();snd('valve');toTown(1)};$('re').onclick=()=>{p.scrap-=re;S.shop=null;sel=null;render()};$('rs').onclick=()=>{resetPoints();turnTo('skills')}}

// ---- the menu itself, and what is worth knowing ----
function menuPage(b){b.innerHTML=`<div class="mn"><button class="go" id="mr">Back to work</button><button id="mk">Controls</button><button id="mh">How it works</button><button id="ms">${mute?'Turn sound on':'Turn sound off'}</button><label class="vol">Music<input id="mv" type="range" min="0" max="10" step="1" value="${mvol}" style="--v:${mvol/10}" ${mute?'disabled':''}></label>${gpSeen?`<button id="mg">${gpShake?'Rumble off':'Rumble on'}</button>`:''}<button id="mt">Title screen</button><button id="md" class="quiet">${dbg.on?'Debug mode off':'Debug mode'}</button><p>The game saves by itself.</p></div>`;
 $('mr').onclick=closePanel;$('mk').onclick=()=>{b.scrollTop=0;turnTo('keys')};$('mh').onclick=()=>{b.scrollTop=0;turnTo('help')};if($('mg'))$('mg').onclick=()=>{setShake(!gpShake);render()};$('mv').oninput=e=>{setMusic(e.target.value);e.target.style.setProperty('--v',mvol/10)};$('ms').onclick=()=>{setMute(!mute);render()};$('mt').onclick=()=>{save();toTitle()};$('md').onclick=()=>{dbgToggle();closePanel()}}
const KNOW=()=>[['Stamina','sta','Swings, shots and dodges all use the green bar. Once a swing starts, you are committed.'],['Stars','ctr','One flashes just before every attack lands. Pale: parry or dodge. Red: get out of the way.'],['Parry','fist','A parried machine lies open and takes half again as much. A boss needs three.'],
 ['Weak spots','crit',`Heads take ${round(SPOT.head*100-100)}% more, backs ${round(SPOT.back*100-100)}%. ${gpOn?`Lock on with ${btnOf('lock')} and push the ${sticks(1)} up for the head.`:'What you point at is what you hit, so point at the head, or at the arm you want off.'}`],['Parts','rip','Rip them off by hand and they survive, and are better. Hammers ruin them.'],['Energy','en','Skills run on the blue battery. Cut a cable in the wall and stand by it to refill.'],['The Landing','kit','People live there. The lift stops there, and any depot takes you over and back.']];
function helpPage(b){b.innerHTML=`<div class="hd top"><h2>How it works</h2><button data-pg="menu">Back</button></div><div class="kn">${KNOW().map(([t,i,s])=>`<div><canvas data-i="${i}"></canvas><b>${t}</b><p>${s}</p></div>`).join('')}</div>`;pageButtons(b)}
