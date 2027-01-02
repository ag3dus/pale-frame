// ===== HEAT: the meter every class fills by playing well. The numbers are HEATM in sim.js. Loaded last =====
// each class feeds it with its own move: Gunner a hot reload, Juggernaut letting Payback out, Conductor a charge going off, Runner a new gear. Duelist and Ghost feed it in sim.js (on-beat hits, blindsides)
{const h=hotReload;hotReload=function(st){const was=st.hot||0;h.apply(this,arguments);if((st.hot||0)>was)heatUp(HEATM.cls)}}
{const f=payBack;payBack=function(){heatUp(HEATM.cls);return f.apply(this,arguments)}}
{const f=setOff;setOff=function(){heatUp(HEATM.cls*.5);return f.apply(this,arguments)}}
// getting hurt knocks a chunk off
{const f=hurtHero;hurtHero=function(){const p=S.p,was=p.hp;const r=f.apply(this,arguments);if(S.p===p&&p.hp<was)heatUp(-HEATM.hit);return r}}
// a swing of the main arm that hits nothing costs a little
{const f=strike;strike=function(A,st){const r=f.apply(this,arguments);if(A&&A.w&&A.w.kind!=='gun'&&(A.i===0||A===D.lead)&&st?.blow&&!st.blow.got.size&&!st.blow.heatSeen){st.blow.heatSeen=1;heatUp(-HEATM.whiff)}return r}}
// it drains when you stop landing anything; a Runner's new gear feeds it
{const cs=classStep;classStep=function(dt){cs.apply(this,arguments);const p=S.p;if(!p||p.over||paused)return;if(p.hm>0&&S.time-(p.hmT||0)>HEATM.wait)p.hm=max(0,p.hm-HEATM.drain*dt);
 if(isA('runner')){const g=momGear();if(g>(p.hmG||0))heatUp(HEATM.cls);p.hmG=g}}}
// on screen: under the class meter
{const h=hud;hud=function(dt){h.apply(this,arguments);const p=S.p,el=$('heat');if(!el||!p)return;const u=p.hm||0;put('hmv',round(u*100),v=>el.querySelector('b').style.width=v+'%');put('hml',u>=.999,v=>el.classList.toggle('lit',v));put('hmt','Heat x'+heatK().toFixed(1),v=>el.firstChild.textContent=v)}}
