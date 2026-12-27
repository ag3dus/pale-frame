// ===== ROUTE: what waits for you on the long way to the yellow door. The machines in every place, the big ones with a name, things worth finding, and what happens where =====
const PLATE_UP=.025; // each spare plate you find: this much more hull, for good
// Things people carried. They do nothing, and nobody throws them away. Six in each stage
const KEEPS={
 shoe:['yards','A child\'s shoe','There is a pebble in it. Somebody kept the pebble.'],
 cup:['yards','Tin cup','Dented on one side, just where a thumb would go.'],
 ticket:['yards','Season ticket','Valid from Monday. It does not say which one.'],
 glove:['yards','Left glove','The thumb has been darned twice. The second time was better.'],
 whistle:['yards','Guard\'s whistle','It still works. Nothing came.'],
 key:['yards','House key','Number 14. The house is gone. The key is in very good order.'],
 photo:['halls','A photograph','Nine people on a step, squinting. On the back it says: everyone, before.'],
 specs:['halls','Reading glasses','You held them up to your eye. You don\'t know why you did that.'],
 tin:['halls','Lunch tin','The bread has gone to dust. The note has not. It says: don\'t be late.'],
 music:['halls','Music box','It knows four notes. You knew the fifth.'],
 thermo:['halls','Thermometer','It stopped at thirty-seven.'],
 wool:['halls','Square of blanket','Grey wool, two layers. You have seen it before, on the inside of something.'],
 tooth:['shaft','Milk tooth','In a matchbox, wrapped in cotton. Labelled.'],
 helmet:['shaft','Pit helmet','The strap is set for a very small head.'],
 page:['shaft','Page of a diary','It says the same thing eleven times. Then it says: the twelfth one went well.'],
 ring:['shaft','A ring','It doesn\'t fit anything you have.'],
 brush:['shaft','Toothbrush','Worn flat. Somebody kept to it for years.'],
 candle:['shaft','Birthday candle','It burned for about as long as it takes to sing.'],
 number:['city','Queue number','0009. They called it a long time ago.'],
 sign:['city','Inspection card','From the seal over the east gate. Good. Good. Good. Good. The last box is empty.'],
 toy:['city','Toy soldier','Somebody painted it to look like you.'],
 form:['city','A form','Signed in nine places. There is a small heart over the last i.'],
 brolly:['city','Umbrella','It has not rained in here for years. Somebody still carried it.'],
 mirror:['city','Pocket mirror','You looked in it. It is quite small. You looked in it again.']};
const kept=()=>S.kept||(S.kept={}),keptN=()=>Object.keys(kept()).filter(k=>KEEPS[k]).length;

// ---- the big ones. Each sits somewhere off the way with a name of its own ----
// k = what it is, trick: wave = its heavy blows send a shock across the floor, again = it swings once more than you expect, brood = small ones come out of it, rush = it charges three times
const MINIS={
 shunter:{z:'yards',k:'breacher',n:'Old Shunter',line:'It was told to keep the line clear.',trick:'rush'},
 rownine:{z:'yards',k:'headsman',n:'Row Nine',line:'It never put the cleaver down.',trick:'wave'},
 warden:{z:'halls',k:'bastion',n:'The Night Warden',line:'Nobody told it the shift was over.',trick:'wave'},
 pair:{z:'halls',k:'twinblade',n:'Both Of Them',line:'They answer to one name.',trick:'again'},
 harvest:{z:'shaft',k:'mower',n:'Long Harvest',line:'It has not looked up in years.',trick:'again'},
 sow:{z:'shaft',k:'mule',n:'The Sow',line:'It is still carrying.',trick:'brood'},
 porter:{z:'city',k:'pillar',n:'The Porter',line:'It held the door for all of them.',trick:'wave'},
 usher:{z:'city',k:'neck',n:'The Usher',line:'One at a time, please.',trick:'again'}};
const MINI={hp:4.6,dmg:1.12,scrap:5,wave:[150,105],brood:7}; // how much more hull and harm than a plain one, shock speed and reach, seconds between litters
function big(id,x,y,l){const m=MINIS[id],e=foe(m.k,x,y,l,'','g');e.mini=id;e.hp=e.mx=round(e.hp*MINI.hp);e.dir=PI/2;return e}
const miniNow=()=>S.E.find(e=>e.mini&&!e.dead&&(e.st!=='idle'&&hypot(e.x-S.p.x,e.y-S.p.y)<260));
// once a tick, while it is awake
function miniStep(e,dt,d){const m=MINIS[e.mini];if(e.rp&&rip?.e!==e&&(e.rq=(e.rq||0)+dt)>GRIP.rest)e.rp=e.rq=0;if(!e.met){e.met=1;card(m.n,m.line,2.4,true);snd('growl');scream(.6,0,1.4)}
 if(m.trick==='brood'&&e.st==='walk'&&(e.lit=(e.lit??3)-dt)<0){e.lit=MINI.brood;if(S.E.filter(o=>o.brd===e.mini&&!o.dead).length<4)for(const s of[-1,1]){const a=e.dir+PI+s*.6,x=e.x+cos(a)*16,y=e.y+sin(a)*12;if(blocked(x,y,4))continue;const q=foe('tick',x,y,max(1,e.lvl-2));q.st='walk';q.brd=e.mini;S.E.push(q);fx.blood(x,y,a,6,4);snd('tear')}}
 if(m.trick==='rush'&&e.st==='rest'&&e.was==='run'){e.rn=(e.rn||0)+1;if(e.rn%3){e.st='aim';e.tm=.5;e.wait=.4}}
 if(m.trick==='again'&&FLESH[e.k]){if(e.st==='walk'&&e.was==='rest'&&(e.ag=(e.ag||0)+1)%2)e.wait=0}
 else if(m.trick==='again'&&e.st==='wind'&&e.was!=='wind'&&!((e.ag=(e.ag||0)+1)%2))e.n=(e.n||1)+1;
 e.was=e.st}
// its heavy blow has just met the floor
function miniLands(e,x,y){if(MINIS[e.mini].trick!=='wave'||S.time<(e.wvT||0))return;e.wvT=S.time+1.2;quake(x,y,MINI.wave[0],MINI.wave[1],FOES[e.k].dmg*sting(e)*.55);fx.shake(6);snd('boom')}
function miniDown(e){const p=S.p,m=MINIS[e.mini];fx.slow(.7);fx.shake(9);fx.stop(.14);toast(m.n+' is scrap','boss');scream(.55,1,1.8);dropItem(mkItem(e.lvl+1,.55),e.x,e.y);dropItem(mkItem(e.lvl+1,.3),e.x,e.y);scrap(e.x,e.y,30+e.lvl*7);p.sp=(p.sp||0)+1;S.items.push({k:'heal',x:e.x+8,y:e.y+4},{k:'heal',x:e.x-9,y:e.y+6});(S.met=S.met||{})[e.mini]=1}

// ---- who is where ----
// budget: how many plain machines' worth stands in a place, before the size of the room and the stage count
const WEIGHT_={}; // how many plain machines a new kind counts for (machine in kit.js)
function settleIn(M,z,E,spot,clearAt){const t=M.t,deep=deepOf(z),lv=S.tier*HARD.shift+deep*4+1,bag_=o=>Object.entries(o).flatMap(([k,n])=>Array(n).fill(k)),bag=bag_(ZONES[z].foes),early=ZONES[z].first&&bag_(ZONES[z].first),far=x=>min(3,floor(x/(AR.x-8)*4)),weigh=k=>WEIGHT_[k]?WEIGHT_[k]:k==='bastion'||k==='pillar'?2.8:['breacher','bulwark','mule','hound','conductor','headsman','twoup','drag'].includes(k)?2:FLESH[k]?1.5:1.2,mild=(early||bag).filter(k=>weigh(k)<2);
 const place=(k,r,l,el)=>{let X,Y,g=0;do{X=ri(r.x+1,r.x+r.w-2);Y=ri(r.y+1,r.y+r.h-2)}while(!clearAt(X,Y)&&g++<60);if(clearAt(X,Y)){const e=foe(k,X*T+8,Y*T+8,l,el);E.push(e);return e}};
 const squad=()=>pick(SQUADS.filter(q=>q.z.includes(z))).who,crowd_=(r,budget,l,from)=>{let i=0;const plan=random()<.55&&!(early&&r.x<34)?squad():null;while(budget>0){const k=plan&&i<6?plan[i++%plan.length]:pick(from||(early&&r.x<34?early:bag));for(let n=k==='tick'?3:k==='hound'?2:1;n--;)place(k,r,l);budget-=weigh(k)}};
 const names=Object.keys(MINIS).filter(k=>MINIS[k].z===z).sort(()=>random()-.5);
 for(const r of M.rooms){const l=lv+far(r.x+r.w/2);
  if(r.k==='room')crowd_(r,min(8,r.w*r.h/32+1+deep*.7)*PACE.crowd,l),random()<.3&&place(pick(bag.filter(k=>k!=='tick'&&k!=='kettle'&&k!=='bastion')),r,l+1,pick(Object.keys(ELITE)));
  else if(r.k==='side')crowd_(r,rr(1.2,3)*PACE.crowd,l,mild);
  else if(r.k==='hall')crowd_(r,min(8,r.w*r.h/44+1.5+deep*.5)*PACE.crowd,l,r.x<50?mild:0);
  else if(r.k==='den'){const m=spot(r,3,3),id=names.shift();if(id)E.push(big(id,m.x,m.y,l+1));crowd_(r,2*PACE.crowd,l,mild)}
  else if(r.k==='arena'){for(let q=0;q<3+(deep>0);q++){const s=squad(),X=ri(r.x+3,r.x+r.w-8),Y=ri(r.y+2,r.y+r.h-7);for(const k of s)place(k,{x:X,y:Y,w:8,h:7},l)||place(k,r,l)}
   crowd_(r,(9+deep*1.5)*PACE.crowd,l);for(let q=0;q<2;q++)place(pick(bag.filter(k=>k!=='tick'&&k!=='kettle'&&k!=='bastion')),r,l+1,pick(Object.keys(ELITE)));
   const id=names.shift();if(id){const m=spot(r,3,3);E.push(big(id,m.x,m.y,l+1))}r.n=E.filter(e=>inRoom(r,e.x/T,e.y/T)).length}}}
// things worth finding: a locker, a sealed one that opens once everything around it is scrap (cache), something somebody carried (keep), a spare plate
function layFinds(M,z,props,nearest){const k=kept(),left=Object.keys(KEEPS).filter(i=>KEEPS[i][0]===z&&!k[i]).sort(()=>random()-.5);let n=0;
 for(const w of M.want){const at_=nearest(w.x,w.y);if(!at_)continue;const o={k:w.k,x:at_[0]*T+8,y:at_[1]*T+8};
  if(w.k==='keep'){if(!left.length)continue;o.id=left.shift()}else if(w.k==='plate'){o.id='plate'+z+'.'+n++;if(k[o.id])continue}
  else if(w.k==='cache'){const r=M.rooms.findIndex(r=>(r.k==='den'||r.k==='arena')&&inRoom(r,w.x,w.y));if(r<0)o.k='chest';else o.r=r}props.push(o)}}
const stillUp=r=>S.E.filter(e=>!e.dead&&!e.brd&&!(e.ally>0)&&inRoom(r,e.x/T,e.y/T)),guarded=o=>o.r!==undefined?stillUp(S.rooms[o.r]).length:0,arenaNow=()=>S.rooms.find(r=>r.k==='arena'&&r.n&&!r.won&&inRoom(r,S.p.x/T,S.p.y/T));
function takeKeep(o){const p=S.p;o.done=1;kept()[o.id]=1;snd('coin');if(o.k==='plate'){stats();p.hp=min(D.hp,p.hp+D.hp*.3);snd('gear');toast('Spare plate: a little more hull, for good','up');return}
 const K=KEEPS[o.id],n=keptN();hear(`<b>${K[1]}.</b> ${K[2]}`,8);if(n%6===0){stats();p.kits=min(D.kits,p.kits+1);toast('Six things kept: you carry one more dose','up')}else toast(`${K[1]}, ${n} of ${Object.keys(KEEPS).length} kept`)}
function openCache(o){{const n=guarded(o);if(n){fx.num(o.x,o.y-24,n+' still standing','#d8a08a');snd('empty');return}}o.done=1;const l=S.p.lvl;for(let k=0;k<3;k++)dropItem(mkItem(l+1,.3),o.x,o.y);scrap(o.x,o.y,30+l*5);snd('chest');fx.puff(o.x,o.y,8);fx.shake(3)}

// ---- shelters: the last one you walked into is where you wake up ----
const home=()=>S.rooms[S.camp||0]||S.rooms[0];
const sheltered=p=>S.rooms.find(r=>r.k==='depot'&&inRoom(r,p.x/T,p.y/T));
function campStep(p){const r=sheltered(p);if(!r)return null;const i=S.rooms.indexOf(r);if(i!==(S.camp||0)){S.camp=i;snd('valve');toast('Shelter. You come back here now','up');save()}return r}

// ---- what happens where ----
const ROUTE={cut:[9,13],dark:21,spill:[4.6,1.2,2.6],burn:2.1,sort:2.6,fall:.62}; // seconds: between trains in the cut, without light, between cables (and warning, and how long the water stays live), between eruptions, between strokes, between rocks
const beatAt=p=>(S.beats||[]).filter(b=>inRoom(b,p.x/T,p.y/T)).sort((a,b)=>a.w*a.h-b.w*b.h)[0]; // the smallest one, where two share ground
let gloom=0; // how dark the lamps are right now, 0 to 1
const lampDim=l=>gloom>0&&S.dark&&inRoom(S.beats[S.dark.b],l.x/T,l.y/T)?1-gloom:1;
function routeStep(dt){if(S.zone===TOWN||!S.beats)return;const p=S.p,b=p.over?undefined:beatAt(p),i=S.beats.indexOf(b);campStep(p);
 if(b&&!b.met&&!unveil()&&S.boss!==1){b.met=1;if(cardT<=0)card(b.n,'',2.2,true)}
 // the arena is empty: say so once
 for(const r of S.rooms)if(r.k==='arena'&&r.n&&!r.won&&inRoom(r,p.x/T,p.y/T)&&!stillUp(r).length){r.won=1;toast('The floor is yours','boss');snd('gate');job('arena');save()}
 if(S.dark){const q=S.dark;q.t-=dt;gloom=q.t>ROUTE.dark-.5?1:q.t<1.6?max(0,sin(q.t*23)>.1?q.t/1.6:0):1;if(q.t<=0){S.dark=null;gloom=0;snd('valve')}}else gloom=0;
 const ev=b?.ev;if(!ev||p.over||S.boss===1)return;const x=p.x/T,y=p.y/T,pw=S.tier*HARD.shift+deepOf()*4+2;
 if(ZONES[S.zone].events?.[ev]){ZONES[S.zone].events[ev](b,dt,pw);return}
 if(ev==='train'){const R=S.train;if(R&&!R.on&&R.t>ROUTE.cut[1])R.t=rr(...ROUTE.cut)}
 else if(ev==='dark'){if(!b.done&&x>b.at){b.done=1;S.dark={b:i,t:ROUTE.dark};snd('uncloak');snd('buzz');fx.shake(3);say('dark');for(const o of S.E)if(!o.dead&&o.st==='idle'&&inRoom(b,o.x/T,o.y/T)&&hypot(o.x-p.x,o.y-p.y)<230)o.st='walk';
   for(const s of[-1,1,2]){const q=nearTo(p.x+s*92,p.y+rr(-20,20));if(q){const e=foe('shade',q[0],q[1],pw,'','');e.st='walk';e.wait=1+s*.4;S.E.push(e)}}}}
 else if(ev==='spill'){const [every,warn_,live]=ROUTE.spill;b.t=(b.t??every)-dt;if(b.t<=warn_&&!b.c){for(let g=0;g<40&&!b.c;g++){const X=floor(x)+ri(-7,7),Y=floor(y)+ri(-5,5);if(inRoom(b,X,Y)&&flAt(X,Y)===FL.WATER&&!solid(X,Y))b.c=[X,Y]}snd('cue');say('spill')}
   if(b.c){const[X,Y]=b.c,q=[X*T+8,Y*T+8];if(random()<dt*40)fx.arc(q[0]+rr(-7,7),q[1]-rr(50,80),q[0]+rr(-10,10),q[1]-rr(4,20));if(b.t<=0){electrify(X,Y,live);snd('snap');fx.shake(3);for(let k=0;k<6;k++)fx.arc(q[0],q[1]-70,q[0]+rr(-20,20),q[1]);b.c=null}}if(b.t<=0)b.t=every}
 else if(ev==='burn'){if((b.t=(b.t??1)-dt)<0){b.t=ROUTE.burn*rr(.7,1.3);say('burn');for(let g=0;g<30;g++){const X=floor(x)+ri(-7,7),Y=floor(y)+ri(-5,5);if(flAt(X,Y)!==FL.LAVA)continue;const a=random()*6.3,d=random()<.55?rr(4,18):rr(20,60),tx=p.x+(p.ux||0)*.6+cos(a)*d,ty=p.y+(p.uy||0)*.6+sin(a)*d*.8;mark(tx,ty,15,1.25,FOES.kettle.dmg*pow(pw)*1.1,{b:1,arc:1,sx:X*T+8,sy:Y*T+4,hot:1});fx.sparks(X*T+8,Y*T+6,-PI/2,14);snd('thump');break}}}
 else if(ev==='fall'){if((b.t=(b.t??.4)-dt)<0){b.t=ROUTE.fall*rr(.6,1.4);say('fall');const a=random()*6.3,d=random()<.5?rr(0,14):rr(18,66);const X=p.x+(p.ux||0)*.9+cos(a)*d,Y=p.y+(p.uy||0)*.9+sin(a)*d*.8;if(inRoom(b,X/T,Y/T)&&!sheltered({x:X,y:Y}))mark(X,Y,14,1.05,FOES.kettle.dmg*pow(pw)*1.1,{b:1,arc:1,sx:X,sy:Y-150})}}}
// ---- the presses of a sorting line: a block of steel on four columns over the end of the belt. Its shadow on the belt is the warning, what is under it when it lands is flat ----
// up = how high it hangs, down = seconds it stays on the belt, lift = seconds to get back up, warn = seconds of blinking lamps, drop = seconds it falls
const PRESS={up:34,down:.42,lift:.95,warn:.8,drop:.14,half:17,lo:-15,hi:14};
const hammers=b=>S.st.filter(s=>s.k==='crusher'&&!s.gone&&inRoom(b,s.x,s.y)&&solid(s.x+1,s.y)).map(s=>{const q=s.x<b.x+5?1:-1;return[q>0?(s.x+3)*T+22:s.x*T-22,(s.y+1)*T,q]});
const sorting=()=>S.zone!==TOWN&&S.beats?S.beats.find(b=>b.ev==='sort'):null;
function pressUp(b){const a=ROUTE.sort-b.t,h=PRESS.up,t=b.t;if(a<PRESS.down)return a<.07?0:a<.13?1.5:0;if(a<PRESS.down+PRESS.lift){const u=(a-PRESS.down)/PRESS.lift;return h*u*u*(3-2*u)}if(t<PRESS.drop){const u=1-t/PRESS.drop;return(h+4)*(1-u*u)}return t<.5?h+4*min(1,(.5-t)/.18):h}
function pressStep(dt){const b=sorting(),p=S.p;if(!b||p.over)return;const H=hammers(b),here=beatAt(p)===b;
 // the machine that carries it is gone: the whole press comes down in pieces
 for(const s of S.st)if(s.k==='crusher'&&inRoom(b,s.x,s.y)){const up=!s.gone&&solid(s.x+1,s.y);if(up)s.pr=1;else if(s.pr){s.pr=0;const q=s.x<b.x+5?1:-1;pressBurst(q>0?(s.x+3)*T+22:s.x*T-22,(s.y+1)*T)}}
 if(!H.length||!H.some(([X,Y])=>hypot(X-p.x,Y-p.y)<420))return;
 b.t=(b.t??1)-dt;if(b.wet>0)b.wet-=dt;
 if(b.t<0){b.t+=ROUTE.sort;if(here)say('sort');for(const[X,Y,q]of H){const d=hypot(X-p.x,Y-p.y);fx.dust(X-17,Y+10,5);fx.dust(X+17,Y+10,5);fx.sparks(X-16,Y+13,PI,5);fx.sparks(X+16,Y+13,0,5);if(d<240){fx.shake(d<110?3:1.2);snd('slam')}if(!here)continue;
   for(const o of[p,...S.E]){const me=o===p;if(!me&&(o.dead||!onFloor(o)||FOES[o.k].giant||FOES[o.k].piece)||abs(o.x-X)>=PRESS.half||o.y-Y<=PRESS.lo||o.y-Y>=PRESS.hi)continue;if(me&&p.dash>0)continue;
    b.wet=7;for(const s of[-1,1])fx.blood(X+s*15,Y+8,s>0?0:PI,me?7:16,4);if(!me)fx.pool(X,Y+4,13);me?hurtHero(D.hp*.24,X,Y,0,0,1):hurtFoe(o,o.mx*.5,{env:1,blast:1,heavy:1,tear:.9,stun:.8,from:{x:X,y:Y}});fx.kick(PI/2,4)}}}
 const h=pressUp(b);for(const[X,Y,q]of H)for(const o of[p,...S.E]){const me=o===p;if(!me&&(o.dead||!onFloor(o)||FOES[o.k].giant||FOES[o.k].piece))continue;const r=me?4.5:FOES[o.k].r,x=o.x-X,y=o.y-Y;if(abs(x)>40||abs(y)>40)continue;
  if(h<14&&abs(x)<PRESS.half+r*.5&&y>PRESS.lo&&y<PRESS.hi)move(o,q*230*dt,0,r); // nobody stands where the block is
  else for(const i of[-20,20])for(const j of[-16,18]){const u=x-i,v=y-j,d=hypot(u,v),R=r+2.5;if(d<R&&d>.01)move(o,u/d*(R-d),v/d*(R-d),r)}}}
// Its pictures. In all of them the middle of the bottom edge is a spot on the floor
const pressP={};
function pressPic(k){if(pressP[k])return pressP[k];const[w,h]={ram:[36,45],wet:[36,45],back:[48,56],front:[50,92]}[k],im=mk(w,h),q=im.getContext('2d'),b=(c,x,y,w,h)=>{q.fillStyle=c;q.fillRect(x,y,w,h)},I=CK.iron,Z=CK.steel,haz=(x,y,w,h)=>{for(let i=0;i<w;i++)for(let j=0;j<h;j++)b((i+j)%8<4?'#b08c3c':'#1c1b16',x+i,y+j,1,1)},
  post=(x,y,l)=>{b(INK,x-1,y,7,l);b(Z[0],x,y,5,l);b(Z[1],x,y,2,l);b(Z[2],x+4,y,1,l);b(INK,x-2,y+l-5,9,5);b(I[1],x-1,y+l-4,7,1);b(I[0],x-1,y+l-3,7,2)};
 if(k==='ram'||k==='wet'){b(INK,0,0,36,45);b(Z[1],1,1,34,25);b(Z[0],2,2,33,24);for(let j=0;j<24;j++)b(Z[3],35-min(33,j+4),2+j,min(33,j+4),1);for(const[x,y]of[[4,5],[29,5],[4,20],[29,20]]){b(INK,x,y,3,3);b(Z[1],x,y,2,1)}b(INK,12,7,12,12);b(I[1],13,8,10,10);b(I[0],14,9,9,9);
  b(I[1],1,26,34,1);b(I[0],1,27,34,17);for(let j=0;j<17;j++)b(I[3],35-min(34,j*1.4+6|0),27+j,min(34,j*1.4+6|0),1);b(I[2],1,34,34,1);for(const x of[5,29]){b(INK,x,29,2,2)}haz(1,37,34,5);b(I[2],1,42,34,2);
  if(k==='wet')for(let i=0;i<34;i++){const l=rnd(i>>1,3,5)*9|0;b(BLOOD[i%3?1:2],1+i,44-l,1,l);if(l>5)b(BLOOD[0],1+i,43-l,1,2)}}
 else if(k==='back'){post(1,0,56);post(42,0,56)}
 else{post(2,30,62);post(43,30,62);const Q=CK.dark;b(INK,0,0,50,40);b(Q[1],1,1,48,27);b(Q[0],2,2,47,26);for(let j=0;j<26;j++)b(Q[3],49-min(46,j*1.5+5|0),2+j,min(46,j*1.5+5|0),1);b(INK,14,5,22,18);b(Q[1],15,6,20,16);b(Q[0],16,7,19,15);b(Q[2],22,12,13,10);b(INK,20,9,10,9);b(Z[0],21,10,8,2);b(Z[3],21,12,8,5);
  for(const x of[5,41])for(const y of[5,20]){b(INK,x,y,4,4);b(Z[0],x,y,3,1)}b(I[1],1,28,48,1);b(I[0],1,29,48,10);for(let j=0;j<9;j++)b(I[3],49-min(48,j*3+8),30+j,min(48,j*3+8),1);haz(9,32,32,4);for(const x of[3,43]){b(INK,x-1,31,6,6);b('#5a1f16',x,32,4,4)}b('#7a4630',12,38,2,2);b('#7a4630',30,26,5,2)}
 return pressP[k]=im}
const nearView=(x,y)=>x>cam.x-70&&x<cam.x+VW+70&&y>cam.y-90&&y<cam.y+VH+90;
const underPress=(X,Y)=>{const p=S.p;return p.y<Y+20&&p.y>Y-62&&abs(p.x-X)<32};
// on the belt, before anybody stands on it: the two striped rails and the shadow of the block, smaller and darker the lower it hangs
function drawHammers(){const b=sorting();if(!b)return;
 for(const s of S.st)if(s.k==='crusher'&&!s.gone&&nearView(s.x*T,s.y*T)&&inRoom(b,s.x,s.y)&&[0,1,2].every(i=>solid(s.x+i,s.y))){const x=s.x*T+4,y=s.y*T+3,c=still?0:clock*16%5;box('#0f100d',x,y,40,14);for(const r of[0,1])for(let i=-1;i<9;i++){const l=max(0,round(i*5+(r?5-c:c))),e=min(40,round(i*5+(r?5-c:c))+3);if(e>l){box(CK.steel[0],x+l,y+2+r*6,e-l,4);box(CK.steel[1],x+l,y+2+r*6,e-l,1)}}}
 const u=1-min(1,pressUp(b)/PRESS.up);for(const[X,Y]of hammers(b)){if(!nearView(X,Y))continue;for(const y of[-17,14])for(let i=-18;i<18;i++)for(let j=0;j<3;j++)box((i+j+36)%8<4?'#a08038':'#1c1b16',X+i,Y+y+j,1,1);const e=round(3*(1-u));g.globalAlpha=.34+.4*u;box('#08080a',X-17-e,Y-14-e*.6,34+e*2,27+e);g.globalAlpha=.3+.3*u;box('#08080a',X-13,Y-11,26,21);g.globalAlpha=1}}
function pressLayer(L){const b=sorting();if(!b)return;const h=pressUp(b),t=b.t,j=t<.5&&t>PRESS.drop&&!still?round(sin(clock*70)*.7):0;for(const[X,Y]of hammers(b)){if(!nearView(X,Y-30)||!S.seen[(Y/T|0)*W+(X/T|0)])continue;const v=underPress(X,Y),put=(k,base,up,dx=0)=>{const im=pressPic(k);if(v)g.globalAlpha=k==='back'?1:.45;lit(X,base,()=>g.drawImage(im,X-im.width/2+dx,base-up-im.height),0,28,96,null,3);g.globalAlpha=1};
  L.push([Y-15,()=>put('back',Y-14,0)],[Y+12,()=>{put(b.wet>0?'wet':'ram',Y+13,h,j)}],[Y+21,()=>put('front',Y+21,0)])}}
// its two lamps shine through the dark, faster and faster until it falls
function pressLamps(){const b=sorting();if(!b||!beatAt(S.p))return;const t=b.t,on=t<PRESS.warn&&(still||t<PRESS.drop||sin((PRESS.warn-t)**1.6*46)>-.1);if(!on)return;for(const[X,Y]of hammers(b)){if(!nearView(X,Y-30)||!S.seen[(Y/T|0)*W+(X/T|0)])continue;for(const x of[-22,18]){box('#ff5a34',X+x,Y-39,4,4);box('#ffd9a8',X+x+1,Y-38,2,2);g.globalAlpha=.12;disk(X+x+2,Y-37,7,'#ff5a34');disk(X+x+2,Y-37,12,'#ff5a34');g.globalAlpha=1}}}
function pressBurst(X,Y){for(const[k,up,base]of[['front',0,21],['ram',PRESS.up,13]]){const im=pressPic(k),d=pixels(im).data,w=im.width,h=im.height;for(let j=0;j<h;j+=3)for(let i=0;i<w;i+=3){const o=(j*w+i)*4;if(d[o+3]<200)continue;crumb(X-w/2+i,Y+base-up-h+j,Y+base-rr(0,20),rr(-70,70),rr(-45,45),rr(20,150),pale(d[o],d[o+1],d[o+2]),3)}}fx.dust(X,Y,16);fx.shake(3);snd('slam');snd('creak')}
// the nearest spot to stand on
function nearTo(x,y,r=6){for(let d=0;d<90;d+=11)for(let k=0;k<8;k++){const X=x+cos(k*.785)*d,Y=y+sin(k*.785)*d;if(!blocked(X,Y,r)&&flAt(floor(X/T),floor(Y/T))!==FL.LAVA)return[X,Y];if(!d)break}return null}

// ---- how the things you find look ----
function drawKeep(o,x,y){const b=still?0:sin(clock*2.4+x)*1.5,h=y-9+b;g.globalAlpha=.12;disk(x,h,9,'#ffe2ae');g.globalAlpha=1;shadow(x,y+3,8);
 if(o.k==='plate'){box(INK,x-6,h-5,12,10);box('#a3a59b',x-5,h-4,10,8);box('#cfcdc4',x-5,h-4,10,1);box('#565950',x-5,h+3,10,1);for(const[i,j]of[[-4,-2],[3,-2],[-4,2],[3,2]])box('#383b34',x+i,h+j,1,1);box('#b8662f',x-1,h-3,2,6)}
 else{const K=KEEP_ART[o.id]||KEEP_ART.cup;box(INK,x-5,h-5,10,10);K.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.')box(KEEP_COL[r[i]],x-4+i,h-4+j,1,1)})}
 if(!still&&(clock+x*.01)%2.6<.16){box('#fff6da',x+3,h-6,1,5);box('#fff6da',x+1,h-4,5,1)}}
const KEEP_COL={a:'#c9b48a',b:'#8f6d43',c:'#5a3f28',d:'#b9cdca',e:'#6f8d8c',f:'#cfcdc4',g:'#8a8779',r:'#a84a38',y:'#e8c25a',k:'#3a352b'};
const KEEP_ART={shoe:['........','.rr.....','.rrr....','.rrrrr..','.rfrrrr.','.rrrrrrr','ffffffff','........'],cup:['........','.ffffff.','.fgggfgg','.ffffg.g','.fffgg.g','.ffgfggg','.gffffg.','..gggg..'],ticket:['........','aaaaaaaa','abbbaaya','aaaaaaya','abbaaaya','aaaaaaya','bbbbbbbb','........'],glove:['.e.e.e..','.e.e.e..','.eeeee.e','.eeeeeee','.eeeeee.','.eeeee..','.dddd...','.eeee...'],whistle:['........','........','..yyyyyy','.yyyyyyy','yykyyy..','yyyyyb..','.yyyb...','........'],key:['.yy.....','y..y....','y..y....','.yyyyyyy','.....y.y','.....y.y','........','........'],
 photo:['ffffffff','fkkkkkkf','fkgkgkgf','fkakakaf','fkkkkkkf','ffffffff','ffffffff','........'],specs:['........','........','ggg..ggg','gdg..gdg','gdggggdg','ggg..ggg','........','........'],tin:['...gg...','..g..g..','eeeeeeee','eddddeee','eeeeeeee','eeeggeee','eeeeeeee','kkkkkkkk'],music:['....y...','...yry..','....y...','bbbbbbbb','baaaaaab','bbbbbbbb','bccccccb','........'],thermo:['......ff','.....fdf','....fdf.','...frf..','..frf...','.rrf....','.rr.....','........'],wool:['ggggggg.','gegegeg.','ggggggg.','gegegegg','gggggggg','gegegege','.ggggggg','........'],
 tooth:['........','.bbbbbb.','.baaaab.','.baffab.','.baffab.','.baaaab.','.bbbbbb.','........'],helmet:['........','..yyyy..','.yyfyyy.','.yyyyyyy','yyyyyyyy','b......b','b......b','.b....b.'],page:['fffffff.','fggggff.','fffffff.','fgggggf.','fffffff.','fggggff.','fffffff.','fgggfff.'],ring:['...d....','..dfd...','..yyyy..','.y....y.','.y....y.','.y....y.','..yyyy..','........'],brush:['......ff','.....fff','....rff.','...rr...','..rr....','.rr.....','rr......','........'],candle:['...y....','...yr...','...f....','...r....','...f....','...r....','...f....','..ggg...'],
 number:['.aaaaaa.','.a.kk.a.','.akakka.','.akkaka.','.aakkaa.','.aaaaaa.','.aaaaaa.','........'],sign:['...kk...','..k..k..','ffffffff','frrrrrrf','ffffffff','frrrrf.f','ffffffff','........'],toy:['...rr...','...aa...','..rrrr..','.rfrrfr.','..rrrr..','..kkkk..','..k..k..','..g..g..'],form:['ffffffff','fkkkkkff','ffffffff','fkkkfkkf','ffffffff','fkkkkkff','ffffrkrf','ffffffff'],brolly:['...g....','.eeeee..','eeeeeee.','e.e.e.e.','...b....','...b....','.b.b....','..b.....'],mirror:['..yyyy..','.yddddy.','.ydfddy.','.yddddy.','..yyyy..','...bb...','...bb...','...bb...']};
