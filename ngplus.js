// ===== NEW GAME+: once the run is finished, the lift starts over a shift later (S.tier). From then on the change is whole in what it does (powerOf in change.js),
// and you choose how far it shows (S.ng.look, 0 to 6) and whether you carry two arms or four (S.ng.arms). Ansel's look page holds both, and they can be changed at any time =====
const NG_STEPS=['Mecha','Step 1','Step 2','Step 3','Step 4','Step 5','Evolved'];
const ngState=()=>S.ng||(S.ng={look:6,arms:2});
// the first time a shift starts with the First Chair beaten, say what is new
{const ez=enterZone;enterZone=function(){const r=ez.apply(this,arguments);if(ngOn()&&!S.ng){ngState();setTimeout(()=>card('New Game+','The change stays whole. Ansel can set how far it shows, and whether you carry two arms or four.',5),3600)}return r}}
function ngSet(k,v){const N=ngState();if(N[k]===v)return;N[k]=v;
 // four arms: the back arms in your pack go straight back on
 if(k==='arms'&&v===4){const p=S.p;for(const q of['arm3','arm4']){if(p.eq[q])continue;const i=p.inv.findIndex(it=>it&&it.slot==='arm');if(i>=0)p.eq[q]=p.inv.splice(i,1)[0]}}
 stats();save()}
// Ansel's page: a block at the top of the right side, only in New Game+
{const lp=lookPage;lookPage=function(b){lp(b);if(!ngOn())return;const N=ngState(),h=b.querySelector('.lkb>p');if(!h)return;
 const d=document.createElement('div');d.className='ngp';
 d.innerHTML=`<h3>New Game+: mecha or evolved</h3><p class="lkn">How far the change shows on you, from the plain mecha to fully evolved. What it does stays whole either way.</p><div class="row ngl">${NG_STEPS.map((n,i)=>`<button data-ngl="${i}" class="${i===N.look?'on':''}" aria-pressed="${i===N.look}">${n}</button>`).join('')}</div>
  <div class="row nga">${[2,4].map(n=>`<button data-nga="${n}" class="${n===N.arms?'on':''}" aria-pressed="${n===N.arms}">${n===2?'Two arms':'Four arms'}</button>`).join('')}</div>`;
 h.after(d);
 d.querySelectorAll('[data-ngl]').forEach(e=>e.onclick=()=>{ngSet('look',+e.dataset.ngl);snd('gear');render()});
 d.querySelectorAll('[data-nga]').forEach(e=>e.onclick=()=>{ngSet('arms',+e.dataset.nga);snd('gear');toast(+e.dataset.nga===4?'Four arms. The back arms in your pack went back on':'Back to two arms. What was on the back is in your pack');render()})}}
{const s=document.createElement('style');s.textContent='.ngp{margin:6px 0 10px;padding:8px;border:1px solid #6b5a4a;border-radius:6px}.ngp h3{margin:0 0 4px;color:#c9a99f}.ngp .row{flex-wrap:wrap;gap:4px;margin-top:6px}.ngp button.on{outline:2px solid #c58a7a}';document.head.appendChild(s)}
// the moment the First Chair is beaten, after the ending's cards: New Game+ is open from here, Ansel's page included
if(typeof tbEnding==='function'){const te=tbEnding;tbEnding=function(){const r=te.apply(this,arguments);if(!S.ng){ngState();setTimeout(()=>card('New Game+','The change stays whole. Ansel can set how far it shows, and whether you carry two arms or four.',5),2500+(typeof TB_END!=='undefined'?TB_END.length:4)*4200+800)}return r}}
