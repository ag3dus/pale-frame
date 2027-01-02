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
const trigOf=k=>D.trg?.[k]||0,trigLi=it=>(it.trg||[]).map(([k,v])=>`<li class="trg">${TRIG[k]?.t(v)||''}</li>`).join('');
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
