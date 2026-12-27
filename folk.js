// ===== FOLK: everybody on the Landing. What they look like, how they stand, the talk box, what they want from you and what it gets you. Their words are in lore.js =====

// ---- bodies: the same shapes as every other machine, worn a lot longer ----
FACES.hound1=FACES.hound.replaceAll('1.....3','1......').replaceAll('12...23','12....3'); // the one with one ear
const WORN={
 mags:{sz:1,tw:13,th:9,ll:14,lw:4,W:9,sw:6,sh:3,al:13,aw:3,fw:4,main:'tan',jt:'dark',eye:'#e8b45a',hd:'bunker',ch:'cask',wst:'full',hp:'skirt',pd:'dome',fa:'tube',lg:'pillar',arm:'palm',pack:'box'},
 ansel:{tw:10,th:8,ll:16,lw:3,W:7,sw:5,sh:3,al:14,aw:3,fw:3,main:'slate',hr:'bone',cr:'rust',lr:'olive',pr:['orange','sea'],jt:'joint',eye:'#e8b45a',hd:'vents',ch:'vest',wst:'full',hp:'skirt',pd:'cube',fa:'cuffs',lg:'boot',arm:'palm',pack:'box'},
 tove:{tw:8,th:8,ll:20,lw:2,W:5,sw:4,sh:2,al:14,aw:2,fw:2,main:'bone',jt:'joint',eye:'#9fc6c2',hd:'hood',ch:'smooth',wst:'cord',hp:'tails',pd:'rag',fa:'wrap',lg:'slim',arm:'palm',pack:'plug'},
 halden:{tw:11,th:8,ll:17,lw:3,W:7,sw:5,sh:3,al:14,aw:3,fw:3,main:'slate',jt:'joint',eye:'#7fc9c6',hd:'lantern',ch:'collar',hp:'pouch',pd:'cube',fa:'cuffs',lg:'boot',arm:'palm',pack:'box'},
 brandt:{sz:.4,tw:11,th:9,ll:17,lw:4,W:7,sw:5,sh:3,al:14,aw:3,fw:4,main:'matte',jt:'joint',eye:'#e08a34',bl:'bone',wp:'cleaver',hd:'cap',ch:'collar',wst:'full',hp:'belt',pd:'mantle',fa:'shackle',lg:'shackled',pack:'box'},
 pim:{sz:-2.5,tw:7,th:6,ll:10,lw:2,W:4,sw:3,sh:2,al:9,aw:2,fw:2,main:'pearl',jt:'haz',eye:'#ffd86a',hd:'lens',ch:'smooth',wst:'full',hp:'belt',pd:'none',fa:'plain',lg:'plain',arm:'palm',pack:'plug'},
 esk:{tw:8,th:8,ll:20,lw:3,W:5,sw:4,sh:3,al:15,aw:3,fw:3,main:'olive',jt:'joint',eye:'#a9cc6a',hd:'prong',ch:'vest',wst:'cord',hp:'skirt',pd:'rag',fa:'wrap',lg:'long',arm:'palm',pack:'plug'},
 corrin:{...MECH.mule,main:'rust',jt:'dark',eye:'#e8b45a',b:{...MECH.mule.b,load:1}},
 biscuit:{...MECH.hound,main:'tan',jt:'pale',eye:'#f0a24a',hd:'hound1'}};
for(const k in WORN){MECH[k]=roomFor(WORN[k]);FOES[k]={name:FOLK[k]?.name||'Biscuit',hp:1,dmg:0,spd:20,r:k==='corrin'?8:5,mass:9,xp:0,sight:0,folk:1};NOLIMB[k]=1}
// two of them fight: Brandt in the pen, and the hound once he is yours
const BRANDTS=[MECH.brandt,roomFor({...WORN.brandt,ll:18,fa:'sinew',lt:'meat',seam:3,cords:1,pr:['matte','hide'],pds:['mantle','bare']})];MECH['headsman~brandt']=MECH.brandt;
// he is back in his frame, and not the same. Tove sits up with him for the first nights
function brandtIs(){const q=BRANDTS[+turnt()];if(MECH.brandt!==q){MECH.brandt=MECH['headsman~brandt']=q;delete SHOTS.brandt;for(const n in mechCache)if(n.includes('brandt'))delete mechCache[n]}SPOTS.tove=turnt()&&(tale().nights||0)<4?TOVES[1]:TOVES[0]}
MECH['hound~biscuit']=MECH.biscuit;
// what Brandt keeps in the pen. Nobody is in these, so nothing runs out of them
MECH.post=roomFor({tw:10,th:8,ll:15,lw:3,W:6,sw:5,sh:3,al:13,aw:2,fw:3,main:'tan',jt:'dark',eye:'#4a4336',hd:'egg',ch:'slab',wst:'bare',hp:'belt',pd:'none',fa:'stick',lg:'stick',pack:'plug'});FOES.post={name:'Practice frame',hp:1e7,dmg:0,spd:0,r:5,mass:1e5,xp:0,sight:0,dry:1,post:1};NOLIMB.post=1;

// ---- where they stand. u, v = tiles from the corner of the hall, d = which way. to = the spots one of them walks between, rest = how long at each. at = where you stand to talk, if that isn't next to them ----
const UP=-PI/2,FRONT=PI/2;
const SPOTS={mags:{u:11,v:4.55,d:FRONT,at:[11,6.55]},ansel:{u:26.3,v:6.55,d:UP},tove:{u:31.4,v:4.05,d:UP,to:[[31.4,4.05],[34.2,4.05],[29.6,4.05]],rest:[7,14]},halden:{u:21.5,v:4.55,d:UP},brandt:{u:13.9,v:19.4,d:FRONT},pim:{u:22,v:13.6,d:FRONT,to:[[22,13.6],[26.4,13.6],[18,13.6]],rest:[2,6]},esk:{u:36,v:18.05,d:UP,to:[[36,18.05],[40.2,18.05],[33,18.05]],rest:[8,16]},corrin:{u:32.6,v:13.4,d:0},oda:{u:17,v:2.2,at:[17.1,4.7]}};
const TOVES=[SPOTS.tove,{u:15.7,v:18.9,d:PI,by:1}];
const SIGNAT={pipe:[41,3.7],note:[19,3.6],card:[27,3.6],car:[38,12.6]};
const spot=(u,v)=>({x:(TX0+u)*T,y:(TY0+v)*T});
// the Board kept more minutes than six: somebody who had heard them all has some left to hear
const tapesIn=t=>{if(t.tv>1)return;if(t.q.tapes?.step){t.q.tapes.step=0;t.played=min(t.played,t.tv?7:5)}t.tv=2};
let folk=[];
const person=(k,u,v,d)=>({...foe(k,(TX0+u)*T,(TY0+v)*T,1,0,''),folk:1,st:'walk',dir:d,d0:d,br:rnd(u,v,3)*4,w:rr(2,6),n:0});
function folkIn(){cityIn();ZONES[S.zone].enter?.();airT=null;hangUp();folk=[];mites=[];duel=null;chat=null;$('talk').classList.remove('on');$('hud').classList.remove('talking');const t=tale();tapesIn(t);
 if(S.zone===TOWN){brandtIs();for(const k in SPOTS){const s=SPOTS[k];if(WORN[k])folk.push(person(k,s.u,s.v,s.d))}if(gone(t))folk.find(e=>e.k==='brandt').st='idle';mitesIn();if(t.dog||t.got.dog){const e=person('biscuit',5.6,8.4,0);e.pet=1;folk.push(e)}}
 else for(const o of S.props)if(o.q==='dog'&&!o.done){const e=person('biscuit',o.x/T-TX0,o.y/T-TY0,FRONT);e.shy=o;folk.push(e)}}
// every tick of the world: they walk to where they were going, turn to whoever is talking to them, and nobody walks through anybody
function folkStep(dt){if(!folk.length)return;const p=S.p;mitesStep(dt);if(S.zone===TOWN)glassStep();
 for(const e of folk){const s=SPOTS[e.k],d=hypot(p.x-e.x,p.y-e.y),me=atan2(p.y-e.y,p.x-e.x);
  if(e.st!=='idle'){
   if(e.shy){e.dir=me;if(d<120&&los.path&&shown(e)&&once('dogs'))hear(RADIO.dogs,6);if(d<30&&(e.near=(e.near||0)+dt)>1.1){foundDog(e);return}if(d>=30)e.near=0}
   else if(e.pet){if(d>34){const v=min(96,20+d);e.dir=me;move(e,cos(me)*v*dt,sin(me)*v*dt,4)}else e.dir=me}
   else if(chat?.e===e){if(s.to||['halden','brandt','corrin','ansel'].includes(e.k))e.dir=me;e.w=max(e.w,2)}
   else if(s?.to){const q=spot(...s.to[e.n]),X=q.x-e.x,Y=q.y-e.y,L=hypot(X,Y);if(L>1.5){if(d>21||cos(me-atan2(Y,X))<0){const v=min(L,(e.k==='pim'?34:19)*dt);e.dir=atan2(Y,X);e.x+=X/L*v;e.y+=Y/L*v;e.wk+=v*gaitRate(e)}}else{e.dir=e.d0;if((e.w-=dt)<0){e.w=rr(...s.rest);e.n=(e.n+1)%s.to.length}}}
   else e.dir=e.d0;
   if(e.k==='halden'&&chat?.e!==e&&random()<dt*1.5){fx.sparks(e.x+rr(-2,4),e.y-13,-PI/2,2);if(flares.length)flares[flares.length-1].s=3}}
  settle(e,dt);const R=FOES[e.k].r+(e.pet?1:5);if(d<R&&d>.01&&!e.pet)move(p,(p.x-e.x)/d*(R-d),(p.y-e.y)/d*(R-d),4.5)}}
// how each of them stands. [its name, the pose, how long it takes to get into it]
function folkWants(e,R,dir,fwd){const q=clock+e.br*7,side=(sd,k)=>[(dir===2?sd*-4.8:.2)+k*1.7,sd*(dir===2?5.8:7),-14.6],on=chat?.e===e;
 if(e.k==='brandt')return['planted',{g:[7.6,.9,4.6],l:[7.4,-1.4,1.4],d:unit([.05,.02,-1]),ln:.8},.4]; // both hands on the back of the blade, the point of it on the floor
 if(on&&e.k!=='mags'){const a=sin(clock*2.1),b=sin(clock*1.27);return['talk',{g:[5.8+a*1.2,6.6,-5.4+b*2.4],l:side(-1,0),tw:.12,ln:.3},.35]}
 if(e.k==='mags'){const sip=!on&&q%13<2.4;return sip?['sip',{g:[7,2.2,2.4],l:[7.6,-5.4,-7],ln:.4,cr:.6},.4]:['lean',{g:[7.6,5.4,-7+(on?max(0,sin(clock*2.3))*4:0)],l:[7.6,-5.4,-7],ln:2.2,cr:.8},.4]}
 if(R.moving)return['low',{g:side(1,-fwd),l:side(-1,fwd)},.28];
 if(e.k==='tove'&&!SPOTS.tove.by){const a=floor(q/4.6)%2,z=9+sin(q*1.1)*1.4;return['reach'+a,a?{g:[4.6,5,-4],l:[7,-3.4,z]}:{g:[7,3.4,z],l:[4.6,-5,-4]},.7]}
 if(e.k==='halden')return['bench',{g:[8.4,3.2,-4.6+sin(q*6)*.7],l:[8,-4.2,-5.4],ln:2,cr:.6},.4];
 if(e.k==='ansel'){const a=q*4.4,up=q%11<7.5;return up?['buff',{g:[8.2,3.4+cos(a)*1.8,-1+sin(a)*1.8],l:[5.4,-6.2,-9.4],ln:1.2,tw:-.08},.4]:['step',{g:side(1,0),l:[5.2,-4.2,-2.6],ln:-1.4,tw:.1},.6]} // rubs a face until it shines, then leans back to look at it
 if(e.k==='esk'){const a=sin(q*1.4);return['tend',{g:[8.4+a*1.6,3.6,-9.4],l:[7.4-a*1.2,-4,-9.8],ln:4.4,cr:3},.5]}
 if(e.k==='pim'&&hypot(S.p.x-e.x,S.p.y-e.y)<70&&q%7<2)return['wave',{g:[2.4,6,7+sin(clock*11)*1.5],l:side(-1,0),ln:-.6},.22];
 return['stand',{g:side(1,sin(q*1.2)*.3),l:side(-1,-sin(q*1.2)*.3),ln:e.k==='pim'?-1.6+sin(q*2.4)*.8:0},.35]}

// ---- what there is to do with them ----
const unread=k=>FOLK[k].story.find(([id,c])=>!tale().said[id]&&c(tale())),asksOf=k=>Object.keys(QUESTS).filter(q=>QUESTS[q].who===k);
const left=id=>QUESTS[id].need.length-(tale().q[id]?.step||0),due_=id=>QUESTS[id].need[tale().q[id]?.step||0]||0;
// how many of the thing you carry and haven't handed over
const inHand=id=>{const t=tale();return id==='tags'?t.tags.length-t.given:id==='cores'?t.cores-(t.lights||0):id==='tapes'?(t.got.tape||0)-t.played:t.got[QUESTS[id].find||id]||0};
const ready=id=>!!tale().q[id]&&left(id)>0&&(id==='tapes'?inHand(id)>0:inHand(id)>=due_(id));
const offered=id=>!tale().q[id]&&!(id==='spar'&&gone());
const news=k=>!!unread(k)||asksOf(k).some(id=>offered(id)||ready(id));
// who or what you are standing next to
const SHOPS={mags:['Open the depot','shop','What will it be.'],ansel:['Change your look','look','So. Who are we today.']}; // the two who open a page
const REACH={talk:38,sign:22};
function someone(){const p=S.p;let b=null,m=1;for(const k in SPOTS){const s=SPOTS[k],e=folk.find(q=>q.k===k);if(k==='brandt'&&gone())continue;if(!e&&k!=='oda')continue;const q=s.at?spot(...s.at):e,d=hypot(q.x-p.x,q.y-p.y)/REACH.talk;if(d<m){m=d;b={k:'talk',who:k}}}
 const L=Object.entries(SIGNAT);if(gone())L.push(['empty',[SPOTS.brandt.u,SPOTS.brandt.v+.9]]);for(const[id,at_]of L){const q=spot(...at_),d=hypot(q.x-p.x,(q.y-p.y)*1.4)/REACH.sign;if(d<m){m=d;b={k:'sign',id}}}if(!b){const e=folk.find(q=>q.pet);if(e&&hypot(e.x-p.x,e.y-p.y)<26&&p.wk===0)b={k:'sign',id:'dog'}}return b||undefined}
// what they are for right now: the whole of it for the talk box and the map, one line for the button
const busy=k=>{const id=asksOf(k)[0];if(k==='brandt')return true;return!id||left(id)>0&&!(id==='spar'&&gone())};
const jobOf=k=>{const D_=DEALS[k],id=asksOf(k)[0];if(!id)return D_.job;if(!busy(k)||left(id)<1)return D_.rest;return`${D_.job} ${D_.deal[tale().q[id]?.step||0]}.${QUESTS[id].find==='dog'||id==='spar'?'':` You have ${inHand(id)}.`}`};
const dealOf=k=>{const D_=DEALS[k],id=asksOf(k)[0];if(!busy(k)||id&&left(id)<1)return'';return id&&ready(id)&&D_.hand?D_.hand:D_.deal[id?tale().q[id]?.step||0:0].split(':')[0]};
const labelOf=o=>o.k==='core'?'Take it out':o.k==='talk'?(o.who==='oda'?'Listen to the set':'Talk to '+FOLK[o.who].name):o.k==='sign'?(o.id==='dog'?'Scratch the dog':o.id==='empty'?'Step up to the empty frame':'Look closer'):o.k==='find'?{fuse:'Take the fuses',tin:'Take the tin'}[o.q]||'':o.k==='ride'?S.away?'Ride back to '+ZONES[S.away.zone].name:S.next?.up||S.next?.z===WAY[0]?'Start a deeper shift':'Ride down to '+ZONES[S.next?.z??WAY[0]].name:'';

// ---- the talk box. One line at a time, whatever they have to say, then what they want ----
let chat=null; // {k: who, e: their machine, L: lines, i: which one, n: letters shown so far, end: what happens after, pick: buttons, at: where to look}
function speak(k){airT=null;hangUp();const e=folk.find(q=>q.k===k),s=SPOTS[k];letGo();cardT=0;$('card').classList.remove('on');chat={k,e,L:[],i:0,n:0,at:e?[e.x,e.y-16]:Object.values(spot(s.u,s.v))};$('talk').classList.add('on');$('hud').classList.add('talking');$('talk').classList.remove('plain');portrait($('tkf'),k);if(ac&&MOUTHS[k])gab(pickUp(MOUTHS[k]),.05*MOUTHS[k].v);next(1);chat.wait=.2}
// their name, their place, and what they are for. That line stays up the whole time
const whoIs=()=>{if(chat.k)$('talk').querySelector('h3').innerHTML=`${FOLK[chat.k].name}<small>${FOLK[chat.k].post}</small><span>${jobOf(chat.k)}</span>`};
function readSign(id){const at_=SIGNAT[id]?Object.values(spot(...SIGNAT[id])):[S.p.x,S.p.y-20];letGo();chat={k:'',L:[],i:0,n:0,at:at_};$('talk').classList.add('on','plain');$('hud').classList.add('talking');$('talk').querySelector('h3').innerHTML='';if(id==='dog')snd('beat');tell_(SIGNS[id](tale()),stopTalk,id==='empty'?penPick():null)}
// L = lines, or [title, page]. end = what to do when the last one has been read
function tell_(L,end,pick){Object.assign(chat,{L,i:0,n:0,end,pick:pick||null,z:-1});whoIs();showLine()}
const lineOf=()=>{const q=chat.L[chat.i];return Array.isArray(q)?q[1]:q};
function showLine(){const q=chat.L[chat.i],T_=$('talk');T_.querySelector('h4').textContent=Array.isArray(q)?q[0]:'';T_.classList.toggle('page',Array.isArray(q));T_.querySelector('.row').innerHTML='';T_.classList.remove('full');chat.n=0;chat.z=-1;chat.wait=0;typeOut()}
function typeOut(){const t=lineOf(),n=floor(chat.n);if(n===chat.z)return;chat.z=n;const p=$('talk').querySelector('p');p.innerHTML='<span></span><span class="h"></span>';p.firstChild.textContent=t.slice(0,n);p.lastChild.textContent=t.slice(n)}
// The letters come out at the speed this person talks, with a breath at every comma and stop, and each word is heard as its first letter lands
// q = whoever is talking: n = letters out so far, wait = seconds of silence left
function talkOn(q,t,M,dt,cps,v){if(q.wait>0){q.wait-=dt;return}const a=ceil(q.n);q.n=min(t.length,q.n+dt*cps);
 for(let i=a;i<q.n;i++){const c=t[i],o=t[i-1]||' ';if(M&&ac&&!mute&&/[a-z0-9]/i.test(c)&&!/[a-z0-9']/i.test(o)){const w=t.slice(i).match(/^[a-z0-9']+/i)[0];gab(mumble(M,w,...tune_(t,i,w.length,M),cps),v*M.v)}
  if(c===' '&&/[.?!,:]/.test(o)){q.n=i+.01;q.wait=/[,:]/.test(o)?.1:.24;break}}}
function talkStep(dt){if(airT&&!chat){talkOn(airT,airT.t,MOUTHS.oda,dt,40,.045);if(airT.n>=airT.t.length)airT=null}
 if(!chat)return;const t=lineOf(),M=MOUTHS[chat.k];if(chat.n>=t.length)return;talkOn(chat,t,M,dt,(M?.cps||62)*(chat.L[chat.i][0]?.length>1?1.5:1),.07);typeOut();if(chat.n>=t.length)lineDone()}
// Oda on the radio: heard for the first sentence or two, and after that only read
let airT=null;
function onAir_(t){t=t.replace(/<[^>]*>/g,'');const m=t.slice(30).search(/[.?!]/);hangUp();airT={t:m<0?t:t.slice(0,min(120,31+m)),n:0,wait:.15};if(ac)gab(pickUp(MOUTHS.oda),.025)}
function lineDone(){const T_=$('talk');T_.classList.add('full');if(chat.i===chat.L.length-1&&chat.pick){const r=T_.querySelector('.row');r.innerHTML=chat.pick.map(([l],i)=>`<button class="${i?'':'go'}">${l}</button>`).join('');[...r.children].forEach((b,i)=>b.onclick=e=>{e.stopPropagation();chat?.pick?.[i][1]()});if(!TOUCH||gpOn)r.firstChild.focus()}}
// a click, a tap, E, space or enter
function onward(){if(!chat)return;const t=lineOf();if(chat.n<t.length){chat.n=t.length;hangUp();typeOut();lineDone();return}hangUp();if(chat.i<chat.L.length-1){chat.i++;showLine();return}if(chat.pick)return;const f=chat.end;chat.end=null;f?f():stopTalk()}
function stopTalk(){if(!chat)return;chat=null;hangUp();$('talk').classList.remove('on');$('hud').classList.remove('talking');document.activeElement?.blur?.();want.use=want.dash=0;save()}
// what they say next. first = you have only just walked up
function next(first){const t=tale(),k=chat.k,s=unread(k),more=()=>next();
 if(s){t.said[s[0]]=1;if(s[0]==='h5'&&!t.q.spar?.step)return tell_(s[2],()=>{t.q.spar={step:1};pay('spar',0,'Brandt left this for you: ');more()});return tell_(s[2],more)}
 for(const id of asksOf(k)){const Q=QUESTS[id],q=t.q[id];
  if(id==='tapes'&&q&&inHand('tapes')>0){const T_=TAPES[t.played++];if(t.played>=TAPES.length)q.step=1;return tell_([T_],()=>{S.p.sp=(S.p.sp||0)+1;toast('+1 stat point','up');snd('level');more()})}
  if(q&&ready(id)&&id!=='tapes'){const n=q.step++,m=Q.need[n];if(id==='tags')t.given+=m;if(id==='cores')t.lights=(t.lights||0)+m;return tell_(id==='cores'&&turnt()?Q.late:Q.done[n],()=>{pay(id,n);const f=chat.then;chat.then=null;f?f():more()})}
  if(offered(id)){t.q[id]={step:0};return tell_(Q.ask,()=>{toast(`${FOLK[k].name}: ${DEALS[k].deal[0].split(':')[0]}`,'up');snd('gear');if(S.zone===TOWN&&Q.now){choose();return}more()})}}
 if(!first)return SHOPS[k]?tell_([SHOPS[k][2]],0,shopPick(k)):k==='brandt'?choose():stopTalk();
 // nothing new. What they are waiting for, or whatever is on their mind
 const w=asksOf(k).find(id=>t.q[id]&&left(id)>0),F=t.said['n_'+k]=(t.said['n_'+k]??-1)+1;
 if(w&&(F%2===0||QUESTS[w].now))return tell_([QUESTS[w].wait],QUESTS[w].now?0:stopTalk,QUESTS[w].now?penPick():null);
 const I=turnt()&&FOLK[k].late||FOLK[k].idle;tell_([I[(w?F>>1:F)%I.length]],stopTalk,SHOPS[k]?shopPick(k):k==='brandt'?penPick():null)}
const shopPick=k=>[[SHOPS[k][0],()=>{stopTalk();openPanel(SHOPS[k][1])}],['Leave',stopTalk]],penPick=()=>[[QUESTS.spar.now,startDuel],['Not now',stopTalk]],choose=()=>tell_([QUESTS.spar.wait],0,penPick());

// ---- faces for the talk box, out of the same renderer ----
const SHOTS={},FACEPX=28;
function portrait(c,k){const N=FACEPX;c.width=c.height=N;const x=c.getContext('2d');x.imageSmoothingEnabled=false;if(SHOTS[k]){x.drawImage(SHOTS[k],0,0);return}
 const z=mk(N,N),q=z.getContext('2d'),b=(col,a,b_,w,h)=>{q.fillStyle=col;q.fillRect(a,b_,w,h)};q.imageSmoothingEnabled=false;b('#25261e',0,0,N,N);for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(rnd(i,j,5)<.1+j/N*.16)b('#1d1e17',i,j,1,1);
 if(k==='oda'){b(INK,1,6,26,20);b(CK.slate[0],2,7,24,18);b(CK.slate[1],2,7,24,1);b(CK.slate[2],2,23,24,2);b('#0f1a19',4,10,12,8);b('#2f5f5c',5,11,10,6);for(let i=0;i<10;i++)b('#b9e4dc',5+i,14+round(sin(i*1.3)*2),1,1);for(let j=0;j<4;j++)b(INK,18,10+j*2,6,1);for(const[i,c_]of[[0,'#f0a24a'],[1,'#7fe0c8'],[2,'#e04a2c']])b(c_,18+i*2+i%2,18,1,2);for(const X of[5,10]){b(INK,X,19,4,4);b(CK.bone[0],X+1,20,2,2)}b(INK,21,0,1,6);b(CK.steel[1],22,0,1,6)}
 else{const s=SPOTS[k],e=person(k,s.u,s.v,k==='corrin'?.5:FRONT),X=round(e.x),Y=round(e.y),M=man(e),G=g,R=(M?foeNow:beastNow)(e),r=FOES[e.k].r-1;R.seen=undefined;(M?foeNow:beastNow)(e);const off=desk(140,140),o=off.getContext('2d');o.imageSmoothingEnabled=false;o.translate(70-X,100-Y);
  g=o;try{lit(X,Y,()=>M?foeBody(e,X,Y+r,R,0,false):beastBody(e,X,Y+r,R,0,false),0,60,80,null,30)}finally{g=G}
  const h=R.head||[0,-34],D_=o.getImageData(0,0,140,140),d=D_.data;let sum=0,n_=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>200&&d[i]+d[i+1]+d[i+2]>60){sum+=d[i]+d[i+1]+d[i+2];n_++}const up=clamp(330/(sum/(n_||1)),1,2.1);if(up>1.03){for(let i=0;i<d.length;i+=4)for(let c_=0;c_<3;c_++)if(d[i+3]>200)d[i+c_]=min(255,d[i+c_]*up);o.putImageData(D_,0,0)}q.drawImage(off,-round(70+h[0]*(M?.7:.8)-N/2),-round(100+r+h[1]-(M?9:12)))}
 SHOTS[k]=z;x.drawImage(z,0,0)}
// somebody has something new for you
const bubble=e=>{const o=mechOf(e);signOver(e.k,e.x,e.y-(o.b?34:o.h+4),e.br)};
function signOver(k,x,y,b=0){if(chat||!DEALS[k])return;const n=news(k),c=n?wordTag(DEALS[k].sign):glyphPic(DEALS[k].sign,busy(k)?'#cfc6a8':'#8f8a76');g.drawImage(c,round(x-c.width/2),round(y-c.height+2+(n&&!still?sin(clock*3+b)*1.4:0)))}
const TAGPIC={};
function wordTag(s){if(TAGPIC[s])return TAGPIC[s];const w=s.length*6+5,c=mk(w,14),q=c.getContext('2d'),b=(col,x,y,w,h)=>{q.fillStyle=col;q.fillRect(x,y,w,h)},m=w>>1;b(INK,0,0,w,11);b(INK,m-1,11,3,2);b('#e8b45a',1,1,w-2,9);b('#f3cd84',1,1,w-2,1);b('#e8b45a',m,10,1,2);[...s.toUpperCase()].forEach((ch,i)=>(SLIM[ch]||[]).forEach((r,y)=>{for(let k=0;k<5;k++)if(r>>(4-k)&1)b('#3a2a12',3+i*6+k,2+y,1,1)}));return TAGPIC[s]=c}

// ---- what it gets you ----
Object.assign(UNIQ,{names:{slot:'module',name:'Roll Call',uniq:'names',text:'You do 30% more damage to marked machines.'},soft:{slot:'module',name:'Soft Hands',uniq:'soft',text:'You get half as long again to take a machine apart.'},belt:{slot:'plating',name:"Headsman's Belt",uniq:'belt',text:'A hit no longer stops a swing you have started.'}});
const PAY={tags:[()=>points('pts',1),()=>hand(mkItem(S.p.lvl+1,0,UNIQ.names)),()=>points('sp',3)],cores:[()=>hand(mkPart(pick(['arm','head','leg','body']),pick(['longblade','twinblade','bulwark','conductor','mower']),S.p.lvl+1,2)),()=>hand(mkItem(S.p.lvl+1,0,UNIQ.soft)),()=>points('sp',3)],
 fuses:[()=>{tale().bulbs=1;for(const[u,v]of BULBS)S.lm.push({k:'bulb',x:TX0+u,y:TY0+v});return'Your energy comes back 15% faster'}],tins:[()=>{tale().green=1;S.p.kits++;return'You carry one more dose'}],dog:[()=>{tale().dog=1;return'Biscuit goes with you now'}],spar:[()=>hand(mkItem(S.p.lvl+1,0,UNIQ.belt))]};
const points=(k,n)=>{S.p[k]=(S.p[k]||0)+n;return`+${n} ${k==='pts'?'skill':'stat'} point${n>1?'s':''}`},hand=it=>{const p=S.p;if(p.inv.length<INV)p.inv.push(it);else dropItem(it,p.x,p.y+8);return it.name};
function pay(id,n,say_=''){const t=PAY[id][n]();stats();if(id==='tins')S.p.kits=D.kits;gainXp(60*(1+.25*S.p.lvl));dress();toast(say_+t,'up');snd('level')}
// the walls keep up with what you have done
function dress(){const t=tale();if(S.zone!==TOWN)return;for(const s of S.st){if(s.k==='tagw')s.v=t.given;if(s.k==='bed_')s.v=(t.green||0)*4+s.v%4}hangLamps();allDirty()}

// ---- out in the stages ----
const once=k=>{const t=tale();if(t.said['r_'+k])return false;t.said['r_'+k]=1;return true};
// a machine is down. The marked ones wear a tag
function tallied(e){const t=tale();t.slain[e.k]=(t.slain[e.k]||0)+1;if(FOES[e.k].giant){(t.big=t.big||{})[e.k]=1;return}if(FOES[e.k].boss){t.beat[e.k]=1;return}if(e.el&&t.tags.length+S.items.filter(i=>i.k==='tag').length<TAGS.length)S.items.push({k:'tag',x:e.x+rr(-7,7),y:e.y+rr(-5,5),t:.5})}
function tagUp(){const t=tale(),T_=TAGS[t.tags.length];if(!T_)return;t.tags.push(t.tags.length);snd('beat',3);hear(`<b>${T_[0]}</b> ${T_[1]}. ${T_[2]}`,7);if(once('tag'))hear(RADIO.tag,8,1)}
function coreUp(){tale().cores++;if(once('core'))hear(RADIO.core,8)}
function tapeUp(){const g_=tale().got,n=g_.tape||0;if(n>=TAPES.length)return;g_.tape=n+1;toast(`Board tape ${n+1} of ${TAPES.length}`,'up');if(once('tape'))hear(RADIO.tape,8)}
const FINDS={dog:'dog',fuse:'fuses',tin:'tins'},MOST={fuse:2,tin:2,dog:1};
// what somebody asked you to look for, put away in the far corners of this stage. Only what is still missing, and never all of it in one place
function placeFinds(){if(S.zone===TOWN)return;const t=tale(),m0=mid(S.rooms[0]);S.hid=S.hid||{};for(const q in FINDS){const id=FINDS[q];if(!t.q[id]||left(id)<1)continue;let n=min(MOST[q]-(S.hid[q]||0),due_(id)-inHand(id)-S.props.filter(o=>o.k==='find'&&o.q===q&&!o.done).length);
  const R=S.rooms.filter(r=>(r.k==='room'||r.k==='side')&&!S.props.some(o=>o.k==='find'&&inRoom(r,o.x/T,o.y/T))).sort((a,b)=>hypot(mid(b).x-m0.x,mid(b).y-m0.y)-hypot(mid(a).x-m0.x,mid(a).y-m0.y)).slice(0,6).sort(()=>random()-.5);
  for(const r of R){if(n<1)break;for(let k=0;k<60;k++){const x=r.x+1+floor(random()*(r.w-2)),y=r.y+1+floor(random()*(r.h-2)),f=S.fl[y*W+x];if(solid(x,y)||[FL.WATER,FL.LAVA,FL.EDGE].includes(f)||f>=FL.RAIL&&f<=FL.RAIL+2||S.props.some(o=>hypot(o.x-x*T-8,o.y-y*T-8)<22))continue;S.props.push({k:'find',q,x:x*T+8,y:y*T+8});S.hid[q]=(S.hid[q]||0)+1;n--;break}}}}
function takeFind(o){const t=tale(),id=FINDS[o.q];o.done=1;t.got[o.q]=(t.got[o.q]||0)+1;snd('chest');fx.puff(o.x,o.y,3);toast(`${{fuse:'Fuse box',tin:'Seed tin'}[o.q]} ${t.got[o.q]} of ${due_(id)}`,'up')}
function drawFind(o,x,y){if(o.q==='fuse'){shadow(x,y+6,16);box(INK,x-7,y-8,14,15);box('#80837c',x-6,y-7,12,13);box('#a3a69d',x-6,y-7,12,1);box('#5c5f58',x+4,y-6,2,12);box('#d9b03a',x-6,y-1,12,3);box(INK,x-3,y-5,2,2);box(INK,x+1,y-5,2,2)}
 else if(o.q==='tin'){shadow(x,y+4,14);box(INK,x-6,y-4,13,9);box('#b9b3a0',x-5,y-3,11,2);box('#7f8b52',x-5,y-1,11,4);box('#d8d2b4',x-3,y,4,2);box('#8b8577',x-5,y+3,11,1)}
 if(o.q!=='dog'&&!still&&sin(clock*2.6+x)>.93)box('#fff6dc',x-3,y-6,1,1)}
// the hound, once he has decided about you
const pup=()=>S.E.find(e=>e.dog);
function fetchDog(x,y){const e=foe('hound',x,y,max(1,S.p.lvl),0,'biscuit');Object.assign(e,{dog:1,ally:1e9,st:'walk',hp:e.mx*3,mx:e.mx*3});S.E.push(e);return e}
function foundDog(e){const o=e.shy,t=tale();o.done=1;t.got.dog=1;folk=folk.filter(q=>q!==e);fetchDog(e.x,e.y);fx.ring(e.x,e.y,18,'#e8b45a');snd('level');toast('He has decided about you','up')}
// he never dies. He lies down, nothing touches him there, and he gets up again
function dogDown(e){e.hp=1;e.stun=16;e.lie=16;fx.num(e.x,e.y-20,'Down','#d8a08a')}
function dogIn(){S.E=S.E.filter(e=>!e.dog);const t=tale();if(S.zone!==TOWN&&(t.dog||t.got.dog))fetchDog(S.p.x-16,S.p.y+6)}
// the list on the right. In a stage: what you can still find here. On the Landing: everything somebody waits for
function questLines(){const t=tale(),out=S.zone!==TOWN,L=[];for(const id in t.q){const Q=QUESTS[id];if(left(id)<1||id==='spar'&&(out||gone(t)))continue;const r=ready(id),n=inHand(id),m=id==='tapes'?TAPES.length:due_(id);
  const g_=`${FOLK[Q.who].name}: ${Q.goal}`;if(r)L.push([out?2:0,DEALS[Q.who].give,'']);else if(id==='spar')L.push([1,g_,'']);else if(id==='tapes')L.push([3,g_,(t.got.tape||0)+'\u00a0/\u00a0'+m]);else L.push([out&&Q.find&&!S.props.some(o=>o.k==='find'&&FINDS[o.q]===id&&!o.done)?4:1,g_,n+'\u00a0/\u00a0'+m])}
 return L.sort((a,b)=>a[0]-b[0])}

// ---- down to a quarter ----
// As often as you like, and always an even fight: he is measured against what you wear, know and hold at the moment you step in
let duel=null; // {e, t}
const strength=()=>{const of=f=>D.arms.filter(f).reduce((n,A)=>n+armDps(A),0);return max(of(isMelee),of(A=>!isMelee(A))*SPAR.gun,isA('mage')?D.dmg*D.skill*SPAR.bolt:0)}; // nobody swings and shoots at once, and no gun lands every round
const matched=()=>{const hp=round(max(60,strength()*SPAR.t));return{hp,mx:hp,bite:SPAR.hit*D.hp/(FOES.headsman.dmg*D.guard),brisk:clamp(D.spd/PACE.hero*D.rate**.5,...SPAR.brisk)}};
function startDuel(){stopTalk();const p=S.p,t=tale(),n=t.bout=(t.bout||0)+1;Object.assign(p,spot(10.4,21.5));penStep();p.hp=D.hp;p.pr=D.pr;p.sta=D.sta;p.face=PI;const e=foe('headsman',spot(4,21.5).x,spot(4,21.5).y,max(1,p.lvl),0,'brandt');Object.assign(e,{st:'walk',wait:1.4,whole:1,dir:0},matched());S.E.push(e);folk=folk.filter(q=>q.k!=='brandt');cam={x:p.x-VW/2,y:p.y-VH/2};duel={e,t:0};card(n>1?`Round ${n}`:'Down to a quarter',n>1?`You have won ${t.bouts||0}.`:'First one down to a quarter of their health stops.',2.4);snd('growl')}
const rematch=()=>[['Another round',startDuel],['Enough',()=>{stopTalk();backHome()}]];
function duelStep(dt){if(!duel)return;const p=S.p,e=duel.e;duel.t+=dt;const won=e.hp<=e.mx*.25,lose=p.hp<=D.hp*.25;if(!won&&!lose){if(!inPen(p)){const c=spot(6.5,21.5);move(p,(c.x-p.x)*.1,(c.y-p.y)*.1,4.5)}return}
 S.E=S.E.filter(q=>q!==e);duel=null;S.shots=[];const b=person('brandt',e.x/T-TX0,e.y/T-TY0,FRONT),t=tale(),first=won&&!gone(t)&&!t.got.spar;b.dir=atan2(p.y-e.y,p.x-e.x);if(gone(t))b.st='idle';folk.push(b);p.hp=D.hp;p.sw=-1;p.fx=0;fx.slow(.5);snd(won?'clash':'block');
 if(won){t.got.spar=1;t.bouts=(t.bouts||0)+1}setTimeout(()=>{if(S.zone!==TOWN||S.p!==p||chat||duel)return;const L=QUESTS.spar[won?'win':'lose'],line=[L[(won?t.bouts:t.bout)%L.length]];
  if(gone(t)){readSign('empty');tell_([won?'It lowers the blade. It waits.':'It stops with the edge a hand away from you. It always stops there.'],0,rematch());return}
  const owed=first&&ready('spar');speak('brandt');if(owed)chat.then=()=>tell_(line,0,rematch());else tell_(line,0,rematch())},won?900:600)}
function backHome(){const b=folk.find(q=>q.k==='brandt'),s=SPOTS.brandt;if(b){Object.assign(b,spot(s.u,s.v));b.dir=b.d0=s.d}}

// nothing swings and nothing fires while somebody talks to you, or anywhere on the Landing outside the pen
let shushT=0;
function hold_(){if(!chat&&!truce())return;if(!chat&&(held||held2||want.hit||want.shot||want.cast||sparking())&&mine>shushT){shushT=mine+1.6;fx.num(S.p.x,S.p.y-46,'Not in here','#d8a08a')}want.bolt=want.hit=want.shot=want.cast=want.cut=want.load=want.hot=want.par=0;held=held2=false;key.par=0;if(chat)want.dash=want.kit=want.use=0}
function talkKey(e){const c=e.code,a=doOf[c],way=DIRS[a],B=[...$('talk').querySelectorAll('.row button')],i=B.indexOf(document.activeElement);if(way&&!B.length){e.preventDefault();return}e.preventDefault();if(e.repeat)return;
 if(c==='Escape')stopTalk();else if(B.length&&(way||c==='Tab'))B[(i+(['u','l'].includes(way)||e.shiftKey?-1:1)+B.length)%B.length].focus();else if(a==='use'||['Space','Enter','NumpadEnter'].includes(c))B.length?(B[i]||B[0]).click():onward();else if(/^Digit[1-4]$/.test(c)&&B[c[5]-1])B[c[5]-1].click()}
$('talk').onclick=onward;
