// ===== TRIGGER LINES: gear lines that change how you fight and feed heat, not just bigger numbers. Loaded last =====
// Rarity decides the lines: Salvage none, Machined 1 plain line, Prototype 1 plain + 1 trigger, One-off 2 plain + 1 trigger. Uniques keep their own rule and 2 plain lines
// r = the roll range of each trigger, t = how it reads on the item
const TRIG={
 shock:{r:[60,120],t:v=>`Parries send out a shockwave (${v}% damage)`},
 lift:{r:[25,50],t:v=>`On-beat finishers launch (${v}% chance)`},
 mend:{r:[2,5],t:v=>`Breaking a stagger heals ${v}% health`},
 cut:{r:[10,25],t:v=>`Cut kills give ${v}% heat`},
 slip:{r:[8,20],t:v=>`Dodging through a hit gives ${v}% heat`}};
const TRIGS={plain:[0,1,1,2],trig:[0,0,1,1],shockR:40};
{const f=finish;finish=function(it,n,from){const std=!it.uniq&&n===RAR[it.rar]?.a;if(std)arguments[1]=TRIGS.plain[it.rar];const r=f.apply(this,arguments);if(std&&TRIGS.trig[it.rar]){const k=pick(Object.keys(TRIG));it.trg=[[k,ri(TRIG[k].r[0],TRIG[k].r[1])]]}return r}}
const trigOf=k=>D.trg?.[k]||0;let trigLi=it=>(it.trg||[]).map(([k,v])=>`<li class="trg">${TRIG[k]?.t(v)||''}</li>`).join('');
// worn triggers add up like any other line
{const f=stats;stats=function(){const r=f.apply(this,arguments),t={};for(const k in S.p.eq){const it=S.p.eq[k];for(const[a,v]of it?.trg||[])t[a]=(t[a]||0)+v}D.trg=t;return r}}
{const f=linesOf;linesOf=function(it){const m=f.apply(this,arguments);for(const[k,v]of it?.trg||[])if(TRIG[k])m.set('t:'+k,{v,t:TRIG[k].t(v)});return m}}
// parry: shockwave
{const f=parryBlow;parryBlow=function(e){const r=f.apply(this,arguments),v=trigOf('shock');if(v&&!FOES[e.k].giant){const p=S.p,R=TRIGS.shockR;fx.ring(p.x,p.y,R,'#f1ead0');fx.dust(p.x,p.y+3,10);snd('boom');for(const o of S.E)if(mean(o)&&gapTo(o,p)<R+FOES[o.k].r)hurtFoe(o,D.dmg*v/100,{from:p,kb:120,stun:.3,sk:1})}return r}}
// stagger broken: heal
{const f=sgAdd;sgAdd=function(e,n){const was=sgOpen(e),r=f.apply(this,arguments),v=trigOf('mend');if(v&&!was&&sgOpen(e)){const p=S.p,h=round(D.hp*v/100);p.hp=min(D.hp,p.hp+h);fx.num(p.x,p.y-40,'+'+h,'#8fd18a')}return r}}
// a Cut kill: heat
{const f=kill;kill=function(e,o){const v=o?.sliced?trigOf('cut'):0;const r=f.apply(this,arguments);if(v)heatUp(v/100);return r}}
// dodging through a hit: heat, at most twice a second
{const f=slipped;slipped=function(){const p=S.p,v=trigOf('slip');if(v&&S.time-(p.slT||-9)>.5){p.slT=S.time;heatUp(v/100)}return f.apply(this,arguments)}}
// an on-beat finisher: a chance to launch what it hits
{const f=strike;strike=function(A,st){const p=S.p,C=!p.pw&&moveNow(p),go=A&&A.w&&A.w.kind!=='gun'&&(A.i===0||A===D.lead)&&C&&C.name&&p.cq===2&&!(p.az>0);const r=f.apply(this,arguments);const v=go?trigOf('lift'):0;if(v&&st?.blow&&!st.blow.lifted&&random()<v/100){st.blow.lifted=1;for(const e of st.blow.got)if(canLaunch(e))launch(e)}return r}}
// ===== SET BONUSES: wear parts of the same machine (arms, head, legs, body) and its trigger switches on: 2 parts for the small one, 4 for the big one =====
const MSETS={k2:1,k4:2.5,of:{bulwark:'shock',bastion:'shock',breacher:'shock',mule:'shock',foreman:'shock',welder:'mend',conductor:'mend',governor:'mend',deepwell:'mend',headsman:'lift',mower:'lift',longblade:'lift',twinblade:'lift',hare:'slip',whitehare:'slip',shade:'slip',hound:'slip',tick:'slip',drone:'slip',riveter:'cut'},at:{shock:60,mend:2,lift:20,slip:8,cut:10}};
const setName=b=>(HEADS[b]||BODIES[b]||LEGS[b]||ARMS[b])?.name.replace(/'s$/,'').split(' ')[0].replace(/'s$/,'')||b,setVal=(b,n)=>{const k=MSETS.of[b];return k&&n>=2?round(MSETS.at[k]*(n>=4?MSETS.k4:MSETS.k2)):0};
const setCount=()=>{const c={};for(const k in S.p.eq){const it=S.p.eq[k];if(it?.from&&PARTS[it.slot]){const b=baseOf(it.from);c[b]=(c[b]||0)+1}}return c};
{const f=stats;stats=function(){const r=f.apply(this,arguments),c=setCount();D.sets=c;for(const b in c){const v=setVal(b,c[b]);if(v){const k=MSETS.of[b];D.trg[k]=(D.trg[k]||0)+v}}return r}}
const setLi=it=>{if(!it?.from||!PARTS[it.slot])return'';const b=baseOf(it.from),k=MSETS.of[b];if(!k)return'';const n=D.sets?.[b]||0,T=TRIG[k].t;return`<li class="set">${setName(b)} set, ${n} worn. 2 parts: ${T(setVal(b,2))}. 4 parts: ${T(setVal(b,4))}</li>`};
{const f=trigLi;trigLi=it=>f(it)+setLi(it)}
// ===== DROPS: fewer, better, and scrap buys upgrades =====
// floor: by stage, the worst rarity that drops (first three stages anything, then no Salvage, then Prototype and up; New Game+ one better). up = scrap to raise a piece one rarity, times its worth
const DROPS={floor:i=>min(3,min(2,floor(i/3))+(S.tier?1:0)),up:1.5};
const canUp=it=>!!it&&!it.uniq&&it.rar<3&&!!RAR[it.rar+1],upCost=it=>round(worth(it)*(it.rar+1)*DROPS.up);
const upBtn=it=>canUp(it)?`<button id="dup" ${S.p.scrap<upCost(it)?'disabled':''}>Upgrade for ${upCost(it)}</button>`:'';
// one rarity up: it gains the lines that rarity has, and its main number grows with it
const GRADES=[['Worn','Yard','Spare'],['Machined','Certified','Trued'],['Prototype','Test-bed','Unlisted'],['Oda\'s','Night Shift','Last-Run']];
// a piece that goes up a rarity gets that rarity's word too, so a Prototype is never called Worn
const regrade=(it,r0)=>{const g=GRADES[r0]?.find(w=>it.name?.startsWith(w+' '));if(g){it.name=it.name.slice(g.length+1);it.name=grade(it)}};
function upgradeItem(it){if(!canUp(it))return it;const was=RAR[it.rar].m,r0=it.rar;it.rar++;regrade(it,r0);if(it.val)it.val=round(it.val*RAR[it.rar].m/was);
 const base=it.from&&PARTS[it.slot]?1:0,want=TRIGS.plain[it.rar]+base,have=new Set(it.aff.map(a=>a[0]));for(const k of Object.keys(AFFIX).filter(k=>k!=='gun'&&!have.has(k)).sort(()=>random()-.5)){if(it.aff.length>=want)break;it.aff.push([k,ri(AFFIX[k][1],AFFIX[k][2])])}
 if(TRIGS.trig[it.rar]&&!it.trg?.length){const k=pick(Object.keys(TRIG));it.trg=[[k,ri(TRIG[k].r[0],TRIG[k].r[1])]]}return it}
const stageNow=()=>max(0,WAY.indexOf(S.zone));
{const f=mkItem;mkItem=function(lvl,luck,force){const it=f.apply(this,arguments);if(!force&&it&&!it.uniq)while(it.rar<DROPS.floor(stageNow())&&canUp(it))upgradeItem(it);return it}}
{const f=mkPart;mkPart=function(){const it=f.apply(this,arguments);while(it&&it.rar<DROPS.floor(stageNow())&&canUp(it))upgradeItem(it);return it}}
