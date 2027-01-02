// ===== LAUNCHERS, step 1: keep holding melee through the heavy hit and it pops the machine into the air. Hits keep it up, each a little less, so a juggle always ends. Loaded after heat.js =====
// v = how fast it goes up, g = how fast it comes down, pop = what a hit in the air adds, decay = each hit pops it this much less than the last, land = seconds it lies dazed after, small = machines this light always go up (heavier ones only while staggered)
const LAUNCH={v:230,g:620,pop:150,decay:.8,land:.5,small:1.3};
const canLaunch=e=>{const f=FOES[e.k];return!!f&&!e.dead&&!f.boss&&!f.giant&&!f.piece&&!f.post&&!f.fly&&e.st!=='under'&&e.st!=='idle'&&!e.air&&(f.mass<=LAUNCH.small||sgOpen(e))};
function launch(e){e.air=1;e.azv=LAUNCH.v;e.up=max(e.up||0,1);e.jn=0;e.stun=max(e.stun||0,.3);fx.dust(e.x,e.y+FOES[e.k].r,8);fx.num(e.x,e.y-52,'Launched','#ffd9a0');snd('servo')}
// the heavy hit of a press still held when it lands launches what it hits
{const f=strike;strike=function(A,st){const p=S.p,go=A&&A.w&&A.w.kind!=='gun'&&(A.i===0||A===D.lead)&&p.pw&&!!down.l&&!!chargeAt;const r=f.apply(this,arguments);if(go&&st?.blow&&!st.blow.launched){st.blow.launched=1;for(const e of st.blow.got)if(canLaunch(e))launch(e)}return r}}
// a hit in the air keeps it up
{const f=hurtFoe;hurtFoe=function(e,d,o={}){const r=f.apply(this,arguments);if(e.air&&!e.dead&&o.from===S.p&&!o.env){e.jn=(e.jn||0)+1;e.azv=max(e.azv,LAUNCH.pop*LAUNCH.decay**e.jn)}return r}}
// up and down; it can't do anything while it is up there
{const f=foeStep;foeStep=function(e,dt){const r=f.apply(this,arguments);if(e.air&&!e.dead){e.stun=max(e.stun||0,dt*2);e.up+=e.azv*dt;e.azv-=LAUNCH.g*dt;if(e.up<=0){e.up=0;e.air=0;e.azv=0;e.stun=max(e.stun,LAUNCH.land);fx.dust(e.x,e.y+FOES[e.k].r,10);snd('stomp')}}else if(e.air&&e.dead){e.air=0;e.up=0}return r}}
