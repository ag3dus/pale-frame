// ===== GUISE: how you look, apart from what you wear. The page at the body shop on the Landing =====
// S.p.look = the machine each part takes its shape from, c = the color of each part. Missing = as worn. Everything else about a part stays what it is
const LKP={all:'Everything',head:'Head',body:'Body',pad:'Shoulders',arm:'Arms',legs:'Legs'},LKD={all:['paint','trim','jnt','eyec'],head:['c','eyec']},LKA=['','Right','Left','Back right','Back left'];
let lkAt='all',lkArm=0,lkSlide=['',0],lkDye='paint',lkWas=[],lkTodo=[],lkRun=0,lkTurn=0,lkHold=0;
const lkPics=new Map,lkName=k=>k==='worn'?'As worn':k==='own'?'Standard':FOES[k].name;
// which arms there are to dress, and which of them have a shoulder of their own
const lkArms=()=>[1,2,3,4].filter(i=>i<3||S.p.eq['arm'+i]&&!(lkAt==='pad'&&S.p.eq.back));
const lkKeys=()=>lkAt==='all'?['head','body','legs','arm1','arm2','arm3','arm4','back']:lkAt==='arm'||lkAt==='pad'?(lkArm?[lkArm]:[1,2,3,4]).map(i=>lkAt+i):[lkAt];
const lkShown=()=>lkArm||!'armpad'.includes(lkAt)?lkKeys():lkArms().map(i=>lkAt+i);
// the look with one more choice in it
function lkWith(k){const L={...(S.p.look||{})};for(const n of lkKeys())if(k==='worn')delete L[n];else L[n]=k;if(lkAt==='all')for(const i of[1,2,3,4])delete L['pad'+i];return L}
const lkSame=l=>l.every(v=>v===l[0])?l[0]:null;
const lkNow=()=>{const L=S.p.look||{};if(lkAt==='all'&&[1,2,3,4].some(i=>L['pad'+i]))return null;return lkSame(lkShown().map(n=>L[n]||'worn'))};
const lkColor=()=>lkDye==='c'?lkSame(lkShown().map(n=>S.p.look?.c?.[n]||'')):S.p[lkDye]||'';
// one step back for every choice you make while the page is open
const lkState=()=>JSON.stringify({look:S.p.look||{},...Object.fromEntries(Object.keys(DYES).map(k=>[k,S.p[k]||'']))}),lkKeep=()=>{lkWas.push(lkState());if(lkWas.length>60)lkWas.shift()};
function lkPick(k){lkKeep();S.p.look=lkWith(k);stats()}
// the last choice wins: one color for the whole machine takes the ones off its parts
function lkPaint(v){const p=S.p;if(lkDye!=='c'){p[lkDye]=v;if(lkDye==='paint'&&p.look)delete p.look.c}else{const L=p.look||(p.look={}),C=L.c||(L.c={});for(const n of lkKeys())if(v)C[n]=v;else delete C[n]}stats()}
function lkAny(){const p=S.p,G=GUISES,a=pick(G),b=random()<.4?a:pick(G),c=pick(G),arm=random()<.6?a:b,L={head:random()<.5?a:c,body:a,legs:b};for(const i of[1,2,3,4])L['arm'+i]=arm;if(random()<.4){const q=pick(G);for(const i of[1,2,3,4])L['pad'+i]=q}
 lkKeep();p.look=L;p.paint=random()<.65?pick(PAINTS)[1]:'';p.trim=random()<.6?pick(PAINTS)[1]:'';p.jnt=random()<.3?pick(PAINTS)[1]:'';p.eyec=random()<.7?pick(EYES)[1]:'';stats()}
// empty hands for as long as it takes to draw, so nothing you carry is in the way
function bared(f){const p=S.p,F=p.fist,H=p.hp,Q=p.pr;p.fist=1;stats();try{f()}finally{p.fist=F;stats();p.hp=H;p.pr=Q}}
// what a tile shows: your own machine with that shape on, close up. Back arms are seen from behind
function lkBox(){const y=chestAt[1]-3,i=lkArm||1,s=(i&1?-1:1)*(i>2?-1:1),o=MECH.hero.W;if(lkAt==='all')return[11,5,52,64];const[x,t]={head:[37,y-23],body:[37,y-5],legs:[37,37],arm:[37+s*(o+(i>2?5:2)),y-6],pad:[37+s*(o+1),y-14]}[lkAt];return[round(x-14),round(t),28,28]}
const lkId=k=>lkAt+lkArm+JSON.stringify([lkWith(k),SLOTKEYS.map(n=>S.p.eq[n]?.from||0),!!S.p.eq.back,Object.keys(DYES).map(n=>S.p[n]||0)]);
const SLOTKEYS=['head','body','legs','arm1','arm2','arm3','arm4'];
const lkCopy=(c,im)=>{c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0)};
function lkTile([c,k,id]){const p=S.p,was=p.look,d=rigDir,z=mk(4,4);const A0=D.arms;p.look=lkWith(k);rigFit(p.eq);rigDir=lkArm>2?2:0;if(lkAt!=='all'&&lkArm<3)D.arms=A0.filter(A=>A.i<2);try{rigPic(z,1,lkBox)}finally{D.arms=A0;rigDir=d;p.look=was;rigFit(p.eq)}if(lkPics.size>150)lkPics.delete(lkPics.keys().next().value);lkPics.set(id,z);lkCopy(c,z)}
// it walks on the spot and turns round by itself. A click turns it by hand
function lkLoop(t){if(panel!=='look'||!$('lkc')){lkRun=0;return}lkRun=requestAnimationFrame(lkLoop);
 if(lkTodo.length){const t0=performance.now();bared(()=>{do lkTile(lkTodo.shift());while(lkTodo.length&&performance.now()-t0<9)})}
 if(still||t-(lkLoop.t||0)<30)return;lkLoop.t=t;if(!lkTurn)lkTurn=t+2200;if(t>lkTurn){lkTurn=t+2200;rigDir=(rigDir+1)%4}lkShow(t/1000)}
const lkShow=(t=0)=>bared(()=>rigPic($('lkc'),1,0,t));
function lookPage(b){const p=S.p,D_=LKD[lkAt]||['c'];if(!D_.includes(lkDye))lkDye=D_[0];if((lkAt==='arm'||lkAt==='pad')&&lkArm&&!lkArms().includes(lkArm)||lkAt!=='arm'&&lkAt!=='pad')lkArm=0;
 const now=lkNow(),v=lkColor(),L=lkDye==='eyec'?EYES:PAINTS,sides=lkAt==='arm'||lkAt==='pad',plain=lkDye==='c'&&p.paint?'Same as the rest':'Own color',dot=k=>k==='c'?lkSame(lkShown().map(n=>p.look?.c?.[n]||'')):p[k];
 const colors=`<div class="colors"><h3>Color</h3>${D_.length>1?`<div class="row dy">${D_.map(k=>`<button data-dye="${k}" class="${k===lkDye?'on':''}" aria-pressed="${k===lkDye}"><i ${dot(k)?`style="background:${dot(k)}"`:'class="no"'}></i>${k==='c'?LKP[lkAt]:DYES[k]}</button>`).join('')}</div>`:''}<div class="row sw"><button data-p="" class="own ${v===''?'on':''}" aria-pressed="${v===''}">${plain}</button>${L.map(([n,c])=>`<button data-p="${c}" class="${v===c?'on':''}" aria-pressed="${v===c}" aria-label="${n}" title="${n}" style="background:${c}"></button>`).join('')}<label class="${v&&!L.some(q=>q[1]===v)?'on':''}" title="Any color">Any<input id="pick" type="color" value="${v||L[0][1]}" aria-label="Any color"></label></div></div>`;
 b.innerHTML=`<div class="lk"><div class="lkl"><div class="lkv"><button id="lturn" aria-label="Turn it round"><canvas id="lkc" width="74" height="80"></canvas></button><div class="row"><button class="go" id="lany">Surprise me</button><button id="lback" ${lkWas.length?'':'disabled'}>Undo</button><button id="lall">Reset it all</button></div></div>${colors}</div>
  <div class="lkb"><h2>Change your look</h2><p>Any shape and any color, for free. It never changes what a part does.</p><div class="row lkp">${Object.entries(LKP).map(([k,n])=>`<button data-lp="${k}" class="${k===lkAt?'on':''}" aria-pressed="${k===lkAt}">${n}</button>`).join('')}</div>
  ${sides?`<div class="row soc">${[0,...lkArms()].map(i=>`<button data-lg="${i}" class="${i===lkArm?'on':''}" aria-pressed="${i===lkArm}">${i?LKA[i]:lkArms().length>2?'All':'Both'}</button>`).join('')}</div>`:''}
  ${lkAt==='arm'&&lkShown().some(n=>builtIn(n[3]-1))?'<p class="lkn">An arm that is a weapon keeps its forearm. Its shoulder and its color do change.</p>':''}
  <div class="lks ${lkAt==='all'?'big':''}">${['worn',...GUISES].map(k=>`<button class="lko ${k===now?'on':''}" data-lk="${k}" aria-pressed="${k===now}"><canvas></canvas><span>${lkName(k)}</span></button>`).join('')}</div></div></div>`;
 const strip=b.querySelector('.lks'),place=lkAt+lkArm;if(lkSlide[0]===place)strip.scrollLeft=lkSlide[1];strip.onscroll=()=>lkSlide=[place,strip.scrollLeft]; // the strip stays where your thumb left it
 const all=q=>b.querySelectorAll(q),go=(q,f)=>all(q).forEach(e=>e.onclick=()=>{f(e.dataset);snd('gear');render()});lkTodo=[];
 all('[data-lk]').forEach(q=>{const k=q.dataset.lk,id=lkId(k),c=q.firstChild,im=lkPics.get(id);if(im)lkCopy(c,im);else lkTodo.push([c,k,id])});
 go('[data-lp]',d=>{lkAt=d.lp;lkArm=0;lkDye='c'});go('[data-lg]',d=>lkArm=+d.lg);go('[data-lk]',d=>lkPick(d.lk));go('[data-dye]',d=>lkDye=d.dye);go('[data-p]',d=>{lkKeep();lkPaint(d.p)});go('#lany',lkAny);
 go('#lall',()=>{lkKeep();p.look={};for(const k in DYES)p[k]='';stats()});go('#lback',()=>{const o=JSON.parse(lkWas.pop());p.look=o.look;for(const k in DYES)p[k]=o[k];stats()});
 let held_=0;$('pick').oninput=e=>{if(!held_++)lkKeep();lkPaint(e.target.value);lkShow()};$('pick').onchange=()=>{snd('gear');render()};
 $('lturn').onclick=()=>{rigDir=(rigDir+1)%4;lkTurn=performance.now()+7000;lkShow()};lkShow(still?0:(lkLoop.t||0)/1000);if(!lkRun)lkRun=requestAnimationFrame(lkLoop)}
