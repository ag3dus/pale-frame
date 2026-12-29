// ===== DEBUG: jump to any stage, scaled. Your level, everything you carry and how far the change has gone are set to what a run would have by then =====
// A stage's machines are level shift*HARD.shift + depth*4 + 1, and its boss 4 more. You arrive a little above its machines
const dbjLevel=(z,tier)=>tier*HARD.shift+deepOf(z)*4+3;
// an item at another level: the same thing, with its number moved the way the game grows it
function dbjScale(it,L){if(!it||!it.lvl||it.lvl===L)return;const o=it.lvl;
 if(it.slot==='boiler')it.val=round(it.val*(8+L*2)/(8+o*2));else if(it.slot==='back')it.val=min(60,max(1,it.val-o+L));else if(it.val)it.val=max(1,round(it.val*pow(L)/pow(o)));it.lvl=L}
// how far the change has gone on arriving there: every changer whose stage comes before this one is beaten, and the Table, or any later shift, is the whole change
function dbjChange(z,tier){const t=tale(),i=WAY.indexOf(z),zoneOf=k=>WAY.find(w=>ZONES[w].boss===k||ZONES[w].giant===k);t.big=t.big||{};
 for(const k of CHANGERS){const w=zoneOf(k),before=w&&WAY.indexOf(w)<i;if(FOES[k]?.giant){if(before)t.big[k]=1;else delete t.big[k]}else if(before)t.beat[k]=1;else delete t.beat[k]}
 if(z==='table'||tier>0)t.full=1;else delete t.full;if(tier>0)S.tbEnd=max(1,S.tbEnd||0)} // a later shift means the Table was finished: the change is whole and New Game+ is open
function dbjJump(z,tier){const p=S.p,L=max(1,dbjLevel(z,tier)),was=p.lvl;
 if(L>was){p.pts=(p.pts||0)+L-was;p.sp=(p.sp||0)+LEVEL.points*(L-was);p.lvl=L}else if(L<was){p.lvl=L;resetPoints()}p.xp=0;
 for(const it of[...Object.values(p.eq),...p.inv])dbjScale(it,L);
 S.tier=tier;dbjChange(z,tier);S.away=S.next=null;S.zone=z;buildZone();stats();p.hp=D.hp;p.pr=D.pr;p.sta=D.sta;p.kits=D.kits;enterZone();save();
 dbgSay(`Stage ${WAY.indexOf(z)+1}, shift ${tier+1}: level ${L}, gear moved to ${L}, change step ${changeOf()}${L<was?'. Your points were given back to spend again':''}`)}
{const b=dbgBuild;dbgBuild=function(){b.apply(this,arguments);const z=$('dzone')?.closest('.dr');if(!z)return;const r=document.createElement('div');r.className='dr';
 r.innerHTML=`<select id="djz" aria-label="Stage to jump to">${WAY.map((k,i)=>`<option value="${k}" ${k===S.zone?'selected':''}>${i+1}. ${ZONES[k].name}</option>`).join('')}</select><select id="djt" aria-label="Shift">${[0,1,2,3].map(t=>`<option value="${t}" ${t===(S.tier||0)?'selected':''}>Shift ${t+1}</option>`).join('')}</select><button data-d="jump">Jump, scaled</button>`;
 z.after(r);for(const i of['djz','djt'])$(i).onchange=e=>e.target.blur();r.querySelector('[data-d]').onclick=e=>{dbgDo('jump');e.currentTarget.blur()}}}
{const d=dbgDo;dbgDo=function(k){if(k!=='jump')return d.apply(this,arguments);if(S.p.over)return;S.cheat=1;dbjJump($('djz').value,+$('djt').value)}}
