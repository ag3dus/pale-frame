// ===== ROUTE: what waits for you on the long way to the yellow door. The machines in every place, the big ones with a name, things worth finding, and what happens where =====
const PLATE_UP=.025; // each spare plate you find: this much more hull, for good
// Things people carried. They do nothing, and nobody throws them away. Six in each stage
const KEEPS={
 shoe:[0,'A child\'s shoe','There is a pebble in it. Somebody kept the pebble.'],
 cup:[0,'Tin cup','Dented on one side, just where a thumb would go.'],
 ticket:[0,'Season ticket','Valid from Monday. It does not say which one.'],
 glove:[0,'Left glove','The thumb has been darned twice. The second time was better.'],
 whistle:[0,'Guard\'s whistle','It still works. Nothing came.'],
 key:[0,'House key','Number 14. The house is gone. The key is in very good order.'],
 photo:[1,'A photograph','Nine people on a step, squinting. On the back it says: everyone, before.'],
 specs:[1,'Reading glasses','You held them up to your eye. You don\'t know why you did that.'],
 tin:[1,'Lunch tin','The bread has gone to dust. The note has not. It says: don\'t be late.'],
 music:[1,'Music box','It knows four notes. You knew the fifth.'],
 thermo:[1,'Thermometer','It stopped at thirty-seven.'],
 wool:[1,'Square of blanket','Grey wool, two layers. You have seen it before, on the inside of something.'],
 tooth:[2,'Milk tooth','In a matchbox, wrapped in cotton. Labelled.'],
 helmet:[2,'Pit helmet','The strap is set for a very small head.'],
 page:[2,'Page of a diary','It says the same thing eleven times. Then it says: the twelfth one went well.'],
 ring:[2,'A ring','It doesn\'t fit anything you have.'],
 brush:[2,'Toothbrush','Worn flat. Somebody kept to it for years.'],
 candle:[2,'Birthday candle','It burned for about as long as it takes to sing.'],
 number:[3,'Queue number','0009. They called it a long time ago.'],
 sign:[3,'Door sign','BACK IN FIVE MINUTES.'],
 toy:[3,'Toy soldier','Somebody painted it to look like you.'],
 form:[3,'A form','Signed in nine places. There is a small heart over the last i.'],
 brolly:[3,'Umbrella','It has not rained in here for years. Somebody still carried it.'],
 mirror:[3,'Pocket mirror','You looked in it. It is quite small. You looked in it again.']};
const kept=()=>S.kept||(S.kept={}),keptN=()=>Object.keys(kept()).filter(k=>KEEPS[k]).length;

// ---- the big ones. Each sits somewhere off the way with a name of its own ----
// k = what it is, trick: wave = its heavy blows send a shock across the floor, again = it swings once more than you expect, brood = small ones come out of it, rush = it charges three times
const MINIS={
 shunter:{z:0,k:'breacher',n:'Old Shunter',line:'It was told to keep the line clear.',trick:'rush'},
 rownine:{z:0,k:'headsman',n:'Row Nine',line:'It never put the cleaver down.',trick:'wave'},
 warden:{z:1,k:'bastion',n:'The Night Warden',line:'Nobody told it the shift was over.',trick:'wave'},
 pair:{z:1,k:'twinblade',n:'Both Of Them',line:'They answer to one name.',trick:'again'},
 harvest:{z:2,k:'mower',n:'Long Harvest',line:'It has not looked up in years.',trick:'again'},
 sow:{z:2,k:'mule',n:'The Sow',line:'It is still carrying.',trick:'brood'},
 porter:{z:3,k:'pillar',n:'The Porter',line:'It held the door for all of them.',trick:'wave'},
 usher:{z:3,k:'neck',n:'The Usher',line:'One at a time, please.',trick:'again'}};
const MINI={hp:4.6,dmg:1.12,scrap:5,wave:[150,105],brood:7}; // how much more hull and harm than a plain one, shock speed and reach, seconds between litters
function big(id,x,y,l){const m=MINIS[id],e=foe(m.k,x,y,l,'','g');e.mini=id;e.hp=e.mx=round(e.hp*MINI.hp);e.dir=PI/2;return e}
const miniNow=()=>S.E.find(e=>e.mini&&!e.dead&&(e.st!=='idle'&&hypot(e.x-S.p.x,e.y-S.p.y)<260));
// once a tick, while it is awake
function miniStep(e,dt,d){const m=MINIS[e.mini];if(!e.met){e.met=1;card(m.n,m.line,2.4,true);snd('growl');scream(.6,0,1.4)}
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
function settleIn(M,z,E,spot,clearAt){const t=M.t,lv=S.tier*HARD.shift+z*4+1,bag_=o=>Object.entries(o).flatMap(([k,n])=>Array(n).fill(k)),bag=bag_(ZONES[z].foes),early=ZONES[z].first&&bag_(ZONES[z].first),far=x=>min(3,floor(x/(AR.x-8)*4)),weigh=k=>k==='bastion'||k==='pillar'?2.8:['breacher','bulwark','mule','hound','conductor','headsman','twoup','drag'].includes(k)?2:FLESH[k]?1.5:1.2,mild=(early||bag).filter(k=>weigh(k)<2);
 const place=(k,r,l,el)=>{let X,Y,g=0;do{X=ri(r.x+1,r.x+r.w-2);Y=ri(r.y+1,r.y+r.h-2)}while(!clearAt(X,Y)&&g++<60);if(clearAt(X,Y)){const e=foe(k,X*T+8,Y*T+8,l,el);E.push(e);return e}};
 const squad=()=>pick(SQUADS.filter(q=>q.z.includes(z))).who,crowd_=(r,budget,l,from)=>{let i=0;const plan=random()<.55&&!(early&&r.x<34)?squad():null;while(budget>0){const k=plan&&i<6?plan[i++%plan.length]:pick(from||(early&&r.x<34?early:bag));for(let n=k==='tick'?3:k==='hound'?2:1;n--;)place(k,r,l);budget-=weigh(k)}};
 const names=Object.keys(MINIS).filter(k=>MINIS[k].z===z).sort(()=>random()-.5);
 for(const r of M.rooms){const l=lv+far(r.x+r.w/2);
  if(r.k==='room')crowd_(r,min(8,r.w*r.h/32+1+z*.7)*PACE.crowd,l),random()<.3&&place(pick(bag.filter(k=>k!=='tick'&&k!=='kettle'&&k!=='bastion')),r,l+1,pick(Object.keys(ELITE)));
  else if(r.k==='side')crowd_(r,rr(1.2,3)*PACE.crowd,l,mild);
  else if(r.k==='hall')crowd_(r,min(8,r.w*r.h/44+1.5+z*.5)*PACE.crowd,l,r.x<50?mild:0);
  else if(r.k==='den'){const m=spot(r,3,3),id=names.shift();if(id)E.push(big(id,m.x,m.y,l+1));crowd_(r,2*PACE.crowd,l,mild)}
  else if(r.k==='arena'){for(let q=0;q<3+(z>0);q++){const s=squad(),X=ri(r.x+3,r.x+r.w-8),Y=ri(r.y+2,r.y+r.h-7);for(const k of s)place(k,{x:X,y:Y,w:8,h:7},l)||place(k,r,l)}
   crowd_(r,(9+z*1.5)*PACE.crowd,l);for(let q=0;q<2;q++)place(pick(bag.filter(k=>k!=='tick'&&k!=='kettle'&&k!=='bastion')),r,l+1,pick(Object.keys(ELITE)));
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
const ROUTE={cut:[9,13],dark:21,spill:[4.6,1.2,2.6],burn:2.1,sort:1.9,fall:.62}; // seconds: between trains in the cut, without light, between cables (and warning, and how long the water stays live), between eruptions, between strokes, between rocks
const beatAt=p=>(S.beats||[]).filter(b=>inRoom(b,p.x/T,p.y/T)).sort((a,b)=>a.w*a.h-b.w*b.h)[0]; // the smallest one, where two share ground
let gloom=0; // how dark the lamps are right now, 0 to 1
const lampDim=l=>gloom>0&&S.dark&&inRoom(S.beats[S.dark.b],l.x/T,l.y/T)?1-gloom:1;
function routeStep(dt){if(S.zone===TOWN||!S.beats)return;const p=S.p,b=p.over?undefined:beatAt(p),i=S.beats.indexOf(b);campStep(p);
 if(b&&!b.met&&!unveil()&&S.boss!==1){b.met=1;if(cardT<=0)card(b.n,'',2.2,true)}
 // the arena is empty: say so once
 for(const r of S.rooms)if(r.k==='arena'&&r.n&&!r.won&&inRoom(r,p.x/T,p.y/T)&&!stillUp(r).length){r.won=1;toast('The floor is yours','boss');snd('gate');job('arena');save()}
 if(S.dark){const q=S.dark;q.t-=dt;gloom=q.t>ROUTE.dark-.5?1:q.t<1.6?max(0,sin(q.t*23)>.1?q.t/1.6:0):1;if(q.t<=0){S.dark=null;gloom=0;snd('valve')}}else gloom=0;
 const ev=b?.ev;if(!ev||p.over||S.boss===1)return;const x=p.x/T,y=p.y/T,pw=S.tier*HARD.shift+S.zone*4+2;
 if(ev==='train'){const R=S.train;if(R&&!R.on&&R.t>ROUTE.cut[1])R.t=rr(...ROUTE.cut)}
 else if(ev==='dark'){if(!b.done&&x>b.at){b.done=1;S.dark={b:i,t:ROUTE.dark};snd('uncloak');snd('buzz');fx.shake(3);say('dark');for(const o of S.E)if(!o.dead&&o.st==='idle'&&inRoom(b,o.x/T,o.y/T)&&hypot(o.x-p.x,o.y-p.y)<230)o.st='walk';
   for(const s of[-1,1,2]){const q=nearTo(p.x+s*92,p.y+rr(-20,20));if(q){const e=foe('shade',q[0],q[1],pw,'','');e.st='walk';e.wait=1+s*.4;S.E.push(e)}}}}
 else if(ev==='spill'){const [every,warn_,live]=ROUTE.spill;b.t=(b.t??every)-dt;if(b.t<=warn_&&!b.c){for(let g=0;g<40&&!b.c;g++){const X=floor(x)+ri(-7,7),Y=floor(y)+ri(-5,5);if(inRoom(b,X,Y)&&flAt(X,Y)===FL.WATER&&!solid(X,Y))b.c=[X,Y]}snd('cue');say('spill')}
   if(b.c){const[X,Y]=b.c,q=[X*T+8,Y*T+8];if(random()<dt*40)fx.arc(q[0]+rr(-7,7),q[1]-rr(50,80),q[0]+rr(-10,10),q[1]-rr(4,20));if(b.t<=0){electrify(X,Y,live);snd('snap');fx.shake(3);for(let k=0;k<6;k++)fx.arc(q[0],q[1]-70,q[0]+rr(-20,20),q[1]);b.c=null}}if(b.t<=0)b.t=every}
 else if(ev==='burn'){if((b.t=(b.t??1)-dt)<0){b.t=ROUTE.burn*rr(.7,1.3);say('burn');for(let g=0;g<30;g++){const X=floor(x)+ri(-7,7),Y=floor(y)+ri(-5,5);if(flAt(X,Y)!==FL.LAVA)continue;const a=random()*6.3,d=random()<.55?rr(4,18):rr(20,60),tx=p.x+(p.ux||0)*.6+cos(a)*d,ty=p.y+(p.uy||0)*.6+sin(a)*d*.8;mark(tx,ty,15,1.25,FOES.kettle.dmg*pow(pw)*1.1,{b:1,arc:1,sx:X*T+8,sy:Y*T+4,hot:1});fx.sparks(X*T+8,Y*T+6,-PI/2,14);snd('thump');break}}}
 else if(ev==='sort'){b.t=(b.t??1)-dt;if(b.t<0){b.t=ROUTE.sort;say('sort');for(const[X,Y]of hammers(b)){fx.dust(X,Y+4,7);fx.shake(1.8);snd('slam');for(const o of[p,...S.E]){const me=o===p;if(!me&&(o.dead||!onFloor(o)))continue;if(abs(o.x-X)<17&&abs(o.y-Y)<15){if(me){if(!(p.dash>0))hurtHero(D.hp*.24,X,Y,0,0,1)}else hurtFoe(o,o.mx*.5,{env:1,blast:1,heavy:1,tear:.9,stun:.8,from:{x:X,y:Y}})}}}}}
 else if(ev==='fall'){if((b.t=(b.t??.4)-dt)<0){b.t=ROUTE.fall*rr(.6,1.4);say('fall');const a=random()*6.3,d=random()<.5?rr(0,14):rr(18,66);const X=p.x+(p.ux||0)*.9+cos(a)*d,Y=p.y+(p.uy||0)*.9+sin(a)*d*.8;if(inRoom(b,X/T,Y/T)&&!sheltered({x:X,y:Y}))mark(X,Y,14,1.05,FOES.kettle.dmg*pow(pw)*1.1,{b:1,arc:1,sx:X,sy:Y-150})}}}
// where the hammers of a sorting line come down
const hammers=b=>S.st.filter(s=>s.k==='crusher'&&!s.gone&&inRoom(b,s.x,s.y)&&solid(s.x+1,s.y)).map(s=>[(s.x<b.x+5?s.x+4:s.x-1)*T+8,(s.y+1)*T]);
function drawHammers(){const b=S.zone!==TOWN&&beatAt(S.p);if(b?.ev!=='sort'||!(b.t<.8))return;const u=1-b.t/.8;for(const[X,Y]of hammers(b)){g.globalAlpha=.16+.3*u;g.fillStyle='#d8442a';g.fillRect(X-15,Y-13,30,26);g.globalAlpha=.9;g.strokeStyle='#f0b23c';g.lineWidth=1;g.strokeRect(round(X-15*u)+.5,round(Y-13*u)+.5,round(30*u),round(26*u))}g.globalAlpha=1}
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
