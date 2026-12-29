// ===== TURN: what each step of the change does (change.js says how it looks). Loaded after guise.js =====
// Steps follow changeOf(): 2 slow healing (mend, change.js), 3 a torn arm grows back, 4 bare hands hit like a weapon, 5 longer reach and a longer, cheaper roll.
// Looks never change what a part does; these follow the step alone.
const TURN={grow:3,fists:4,reach:5,eat:2,back:18,cool:30,stump:.85,fk:.9,fmax:3,rk:1.15,far:1.12,roll:.85};

// ---- a torn arm. S.p.gone = {k:'arm1', it, w, wi, t}: the arm and what its hand held, kept until it grows back ----
let goneCd=0;
const goneHand=()=>S.p.gone?HANDS[+S.p.gone.k[3]-1]:'';
// The First Chair's grasp calls this when it lands. Never the last thing you can fight with
function tearArm(by){const p=S.p;if(p.gone||goneCd>0||p.over)return false;const arms=HANDS.filter(q=>p.eq[q]).length+[0,1,2,3].filter(j=>builtIn(j)).length,ok=j=>!((p.eq[HANDS[j]]||builtIn(j))&&arms<2),
  ks=['arm1','arm2'].filter(q=>ok(+q[3]-1));if(!ks.length)return false;const k=pick(ks),i=+k[3]-1,h=HANDS[i];
 p.gone={k,it:p.eq[k]||null,w:p.eq[h]||null,t:TURN.back};p.eq[k]=null;p.eq[h]=null;rightHand();emptyBuilt();stats();
 fx.blood(p.x,p.y-14,by?atan2(p.y-by.y,p.x-by.x):0,30,14);fx.shake(7);snd('tear');snd('clank');toast('It took your '+(i?'left':'right')+' arm','boss');return true}
// it comes back: the same arm, with what it held, if nothing has taken its place
function regrow(quiet){const p=S.p,g=p.gone;if(!g)return;const i=+g.k[3]-1,h=HANDS[i];p.gone=null;goneCd=TURN.cool;
 if(g.w&&h==='weapon'&&p.eq.weapon&&!p.eq.weapon2&&hasArm('weapon2')){p.eq.weapon2=p.eq.weapon;p.eq.weapon=null} // the other hand took the blade while this one was gone: give it back
 for(const[q,it]of[[g.k,g.it],[h,g.w]])if(it){if(!p.eq[q]&&(q===g.k||hasArm(q)))p.eq[q]=it;else p.inv.push(it)}
 rightHand();emptyBuilt();stats();if(!quiet){const s=i?-1:1;fx.blood(p.x+s*6,p.y-18,-PI/2,10,4);fx.puff(p.x+s*6,p.y-18,3);snd('tear')}}
// from the third step on it grows back by itself. Before that it waits for the lift, or for you to go down
function goneStep(dt){goneCd=max(0,goneCd-dt);const g=S.p?.gone;if(!g||powerOf()<TURN.grow)return;g.t-=dt;if(g.t<=0)regrow()}
const tnTown=toTown;toTown=function(stash){regrow(1);return tnTown(stash)};
const tnDeath=onDeath;onDeath=function(lost){regrow(1);return tnDeath(lost)};
// nothing goes onto an arm that is not there
const tnEquip=equip;equip=function(it,k){const g=S.p.gone;k=k||bestSock(it);if(g&&(k===g.k||k===goneHand())){toast('That arm is not there');return}return tnEquip(it,k)};
const tnMend=mend;mend=function(dt){goneStep(dt);return tnMend(dt)};

// ---- what the steps give, laid over the stats ----
const tnStats=stats;stats=function(){tnStats();const n=powerOf(),p=S.p;
 if(p.gone){D.might*=TURN.stump;D.dmg*=TURN.stump;for(const A of D.arms)A.dmg*=TURN.stump}
 // bare hands as hard as the best weapon you carry, never softer than they were
 D.fistK=1;if(n>=TURN.fists&&D.set==='fist'){const all=[...HANDS.map(k=>p.eq[k]),...p.inv].filter(it=>it&&it.slot==='weapon'&&WEAPONS[it.type]?.kind!=='gun'),
   best=all.reduce((m,it)=>max(m,it.val*WEAPONS[it.type].dmg),0),hand=(handVal(0)+handVal(1))/2*WEAPONS.fist.dmg;
  D.fistK=clamp(best*TURN.fk/max(1,hand),1,TURN.fmax);D.melK*=D.fistK}
 if(n>=TURN.reach){D.reach*=TURN.rk;D.far*=TURN.far;D.roll*=TURN.roll}};

// ---- how it looks: the torn arm ends in a stump. Rough, until the graphics pass ----
const tnGrow=overgrow;overgrow=function(h){tnGrow(h);const g=S.p.gone;if(!g||!h.ga)return;const i=+g.k[3]-1;if(h.ga[i])h.ga[i]={...h.ga[i],fa:'torn'}};

// the gem in a bare chest is lit by itself, like your eye
const tnOwn=ownLight;ownLight=function(e,j){tnOwn(e,j);if(changeOf()>5)for(const c of RAMP.core.slice(0,2))GLOWS.add(parseInt(c.slice(1),16))};
// ---- eating a part: from the second step on a part you take off a machine is eaten, not fitted ----
const eats=it=>powerOf()>=TURN.eat&&it&&it.slot!=='weapon'&&!!it.from;
// once the change is done (step 6) a part you eat only feeds the arms you have: no back arms are offered any more
// fully changed, the yoke on your back is not drawn. New Game+ with four arms brings it back (S.ng.arms)
// two arms only: fully changed before New Game+, or New Game+ with two picked
const backOff=()=>ngOn()?S.ng?.arms!==4:changeOf()>=6;
const yokeShows=()=>changeOf()<6||ngOn()&&S.ng?.arms===4;
const ARM_FITS=FITS.arm;Object.defineProperty(FITS,'arm',{get:()=>backOff()?ARM_FITS.filter(k=>k!=='arm3'&&k!=='arm4'):ARM_FITS,configurable:true});
const EAT_LINE={arm:'Eat it and it is gone for good, but every bonus on it adds to yours and stays. Wear it and it takes the old arm\'s place.',head:'Eat it and it is gone for good, but every bonus on it adds to yours and stays. Wear it and it goes over your face.',body:'Eat it and it is gone for good, but every bonus on it adds to yours and stays. Wear it and it takes the old one\'s place.',leg:'Eat it and it is gone for good, but every bonus on it adds to yours and stays. Wear it and you stand up in it.'};
// eating: the part is used up and its bonuses stack onto you for good (S.p.fed). The slot keeps what it had
function eat(it){const p=S.p,i=p.inv.indexOf(it);if(i<0||!eats(it))return;p.inv.splice(i,1);const F=p.fed||(p.fed={aff:{},uniq:{},n:0});for(const[a,v]of it.aff||[])F.aff[a]=(F.aff[a]||0)+v;if(it.uniq)F.uniq[it.uniq]=1;F.n++;const h=D.hp;stats();p.hp=min(D.hp,p.hp+max(0,D.hp-h));fx.num(p.x,p.y-40,'Eaten','#c58a7a');snd('gear')}
const fedLine=()=>{const F=S.p.fed;if(!F?.n)return'';const l=Object.entries(F.aff).map(([a,v])=>'+'+v+'% '+(AFFIX[a]?AFFIX[a][0]:a));return`Eaten ${F.n}: ${l.join(', ')}`};
const tnRender=render;render=function(){tnRender();const b=typeof sel==='object'&&sel,q=$('deq');if(!q||!eats(b))return;q.textContent='Wear it';q.classList.remove('go');
 const e=document.createElement('button');e.className='go';e.id='deat';e.textContent='Eat it';e.onclick=()=>{eat(sel);sel=null;slotOn='';render()};q.before(e);
 const c=q.closest('.row');if(c&&!c.previousElementSibling?.classList?.contains('eat')){const t=document.createElement('p');t.className='eat';t.textContent=EAT_LINE[b.slot]||EAT_LINE.body;c.before(t);const f=fedLine();if(f){const g=document.createElement('p');g.className='eat';g.textContent=f;c.before(g)}}};

// ---- Ansel's page: which slots have turned. He says it the way he would ----
const TURNED=[[3,'arm','Arms'],[4,'head','Jaw'],[5,'body','Body'],[5,'pad','Shoulders'],[5,'legs','Legs'],[6,'head','Head']];
const turnedNow=()=>{const n=changeOf(),o={};for(const[s,k,w]of TURNED)if(n>=s)o[k]=w;return o};
const tnLook=lookPage;lookPage=function(b){tnLook(b);const T_=turnedNow(),ks=Object.keys(T_);if(!ks.length)return;
 b.querySelectorAll('[data-lp]').forEach(q=>{const k=q.dataset.lp;if(T_[k]){q.classList.add('turned');q.title='Grown over: it shows through any shape'}});
 const h=b.querySelector('.lkb>p');if(h){const e=document.createElement('p');e.className='lkn turned';e.textContent=`Ansel: "${ks.map(k=>T_[k]).join(', ')}. I can paint those, and I can give them any shape you like. What is under it comes through anyway."`;h.after(e)}};
{const s=document.createElement('style');s.textContent='.lkp button.turned::after{content:" \\2022";color:#c58a7a}.lkn.turned{color:#c9a99f}.eat{margin:8px 0 0;color:#c9a99f}';document.head.appendChild(s)}

// ---- the Table: whoever gets to stage 10 gets there fully changed. Back arms come off then, unless New Game+ chose four (S.ng.arms) ----
{const tb=buildZone;buildZone=function(){const r=tb.apply(this,arguments);if(S.zone==='table'&&!S.story?.full){tale().full=1;stats()}return r}}
{const st=stats;stats=function(){const p=S?.p;if(p&&backOff())for(const k of['weapon3','weapon4','arm3','arm4']){const it=p.eq[k];if(!it)continue;p.eq[k]=null;if(p.inv.length<INV)p.inv.push(it);else p.scrap=(p.scrap||0)+(typeof forScrap==='function'?forScrap(it):0)}return st.apply(this,arguments)}}
