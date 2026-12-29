// ===== THE COUNCIL: chairs four to eight. After Oda they come into the hall one at a time; when the last one falls, the five pull together into the Board. Loaded after first.js =====
// pause = seconds between one chair falling and the next walking in, pull = how long the five take to come together
const CN={keys:['cn4','cn5','cn6','cn7','cn8'],pause:3.4,pull:2.6,reach:120};
Object.assign(FACES,{
 // chair four: one solid triangle with a slit low down
 tb_c4:cutFace(11,11,[[1,[[0,0],[5.5,10],[-5.5,10]],1]],[...slitOf(2,6),['t',[[-5,9],[5,9],[5.5,10],[-5.5,10]],1]],[[1,[[.5,2],[4.5,9],[.5,9]]]]),
 // chair six: a wide low block, all brow
 tb_c6:cutFace(13,8,[[1,[[-6,0],[6,0],[6.5,8],[-6.5,8]],1]],[['t',[[-6,0],[6,0],[6,1],[-6,1]],1],...slitOf(3,3)],[[1,[[.5,1],[5.5,1],[5.5,7],[.5,7]]]])});
const cnLook=o=>({...TB_ODA,sz:2.6,w:96,h:110,tw:13,th:17,ll:36,al:40,W:10,sw:8,sh:5,aw:3,fw:6,main:'onyx',tr:'gilt',eye:'#e6c27a',arm:0,slit:0,hr:0,cr:0,wst:'full',...o});
// moves: vote = slabs fall where you stand, gavel = one blow in front, sweep = a ring round it, lunge = a run through you, charge = a long shoulder-first run
const CN_SET={
 cn4:{name:'The Fourth Chair',line:'The question has been called.',mv:['vote','vote','sweep'],look:{hd:'tb_c4',hs:'tb_c4',wp:'scythe',ch:'cgovernor',hp:'clong',pd:'cfile',fa:'cram',lg:'csabre'},blows:['sweep','fall']},
 cn5:{name:'The Fifth Chair',line:'Seconded.',mv:['lunge','lunge','gavel'],look:{hd:'tb_scribe',hs:'tb_scribe',main:'ink',tr:'gilt',wp:'blade',wp2:'blade',ch:'cclerk',hp:'cblade',pd:'cfile',fa:'cedge',lg:'csabre'},blows:['stab','sweep']},
 cn6:{name:'The Sixth Chair',line:'Order.',mv:['charge','charge','gavel'],look:{hd:'tb_c6',hs:'tb_c6',W:11,tw:15,wp:'armdrill',ch:'cforeman',hp:'cshort',pd:'csail',fa:'cram',lg:'cpost'},blows:['slam','stab']},
 cn7:{name:'The Seventh Chair',line:'All in favour.',mv:['gavel','gavel','vote'],look:{hd:'tb_cup',hs:'tb_cup',main:'ash',tr:'gilt',wp:'hammer',ch:'cdeepwell',hp:'clong',pd:'cvane',fa:'cbore',lg:'csabre'},blows:['slam','fall']},
 cn8:{name:'The Eighth Chair',line:'Carried.',mv:['sweep','lunge','sweep'],look:{hd:'tb_odas',hs:'tb_odas',wp:'armblade',wp2:'armblade',ch:'cosei',hp:'ckeel',pd:'cthorn',fa:'cedge',lg:'csabre'},blows:['sweep','hook']}};

function cnStart(e,m,c){const{to,d,pw,sp,p}=c,W_=(m==='vote'?.55:m==='sweep'?.85:m==='charge'?.75:.7)/sp;e.m=m;e.last=m;e.n=1;e.ba=to;windUp(e,W_,to,'slabs');e.tm=e.wt=W_;
 if(m==='gavel'){warn(e,1);mark(e.x+cos(to)*28,e.y+sin(to)*28,30,W_,pw*1.15,{b:4,p:1})}
 else if(m==='sweep'){warn(e,0);mark(e.x,e.y,56,W_,pw,{b:5})}
 else if(m==='lunge'||m==='charge'){warn(e,1);const r=m==='charge'?CN.reach+30:clamp(d+18,40,CN.reach);e.lr=r;for(let k=22;k<=r;k+=18)mark(e.x+cos(to)*k,e.y+sin(to)*k,m==='charge'?14:11,W_+k/r*.12,pw*(m==='charge'?1.1:.9),{b:3,p:1})}
 else{warn(e,0);for(let i=0;i<3;i++){const a=random()*6.28,q=i?rr(16,34):0;mark(p.x+cos(a)*q,p.y+sin(a)*q,18,.9+i*.25,pw,{b:4})}e.tm=.5}
 snd('servo')}
function cnBoss(e,c){const{dt,d,to,sp,go,rest}=c,f=FOES[e.k];
 if(e.st==='rest'){e.dir=to;e.m='';if(d>44)go(to,f.spd*sp);if(e.tm<0){const L=f.mv,m=pick(L.filter(q=>q!==e.last))||L[0];cnStart(e,m,c)}return}
 if(e.st!=='slabs'){rest(.6);return}
 if(e.m==='lunge'||e.m==='charge'){if(e.n===1){e.dir=e.ba;if(e.tm<0){e.n=2;e.tm=e.wt=e.m==='charge'?.34:.2;hitNow(e);snd('lance')}}
  else if(e.n===2){e.dir=e.ba;move(e,cos(e.ba)*(e.lr-14)/e.wt*dt,sin(e.ba)*(e.lr-14)/e.wt*dt,f.r);if(random()<dt*50)fx.dust(e.x,e.y,2);if(e.tm<0){e.n=3;e.tm=.55;if(e.m==='charge'){fx.shake(5);snd('slam')}}}
  else if(e.tm<0)rest(e.m==='charge'?1.5:1.2);return}
 if(e.n===1){if(e.m!=='vote')e.dir=e.ba;if(e.tm<0){e.n=2;e.tm=e.m==='vote'?1.1:.7;hitNow(e);
   if(e.m==='gavel'){fx.shake(5);fx.dust(e.x+cos(e.ba)*28,e.y+sin(e.ba)*28,10);snd('slam')}else if(e.m==='sweep'){fx.ring(e.x,e.y,56,'#e6c27a');snd('swing');snd('whip')}else snd('swing')}return}
 if(e.tm<0)rest(e.m==='vote'?1:1.2)}
for(const k of CN.keys){const s=CN_SET[k];
 machine(k,{foe:{name:s.name,hp:520,dmg:7,spd:34,r:10,mass:30,xp:220,boss:1,then:1,few:1,mv:s.mv,line:s.line},look:cnLook(s.look),blows:s.blows,step:cnBoss,parts:tbParts(s.name.replace('The ',''),[1.15,1.02,['rate',9],['crit',9],['spd',8],['guard',10]])});
 // the same chair as it is pulled into the others: it does nothing, nothing hurts it
 machine(k+'h',{foe:{name:s.name,hp:1,dmg:0,spd:0,r:10,mass:99,xp:0,sight:0},look:cnLook(s.look),blows:s.blows,step:()=>true})}

// ---- the order of the hall: Oda, then the chairs one at a time, then the Board out of all five ----
const cnOn=()=>S.zone==='table'&&!S.tbFirst&&!S.tbMerged&&!dbg.boss;
const cnLvl=()=>S.tier*HARD.shift+deepOf()*4+4;
{const gw=giantWait;giantWait=function(dt){if(!cnOn())return gw(dt);const p=S.p;if(!inHall(p)){S.gw=max(S.gw,PAUSE.late);return}
 if((S.tbC||0)>=CN.keys.length)return cnPull(dt);
 S.gw-=dt;if(S.gw<=0)cnCome()}}
function cnCome(){const i=S.tbC||0,k=CN.keys[i],c=mid(AR),e=foe(k,c.x+40,c.y,cnLvl());S.boss=1;S.tbCo=1;setGate(1);circleTiles(e.x,e.y,18,99);e.st='intro';e.tm=1.6;S.E.push(e);
 bossIntro(FOES[k],0);fx.puff(e.x,e.y,16);fx.shake(5);snd('growl');if(i)toast(`${CN.keys.length-i} of the council left`,'boss')}
// the five stand up again round the hall, walk in, close up, and stand up as the Board
function cnPull(dt){const c=mid(AR);if(S.tbH&&!S.E.some(e=>e.husk&&!e.dead)){S.tbH=0;S.tbM=0}
 if(!S.tbH){S.tbH=1;S.tbM=0;const P=S.tbCP||[];CN.keys.forEach((k,i)=>{const a=i/5*6.28-PI/2,x=c.x+cos(a)*130,y=c.y-30+sin(a)*85,h=foe(k+'h',x,y,cnLvl());Object.assign(h,{husk:1,hx:x,hy:y,st:'walk',hp:1e9,mx:1e9});S.E.push(h);fx.puff(x,y,8)});toast('The council sits as one','boss');snd('growl');fx.shake(4)}
 S.tbM+=dt;const u=clamp((S.tbM-.5)/CN.pull,0,1),k=u*u*(3-2*u);
 for(const h of S.E)if(h.husk&&!h.dead){const x=mix(h.hx,c.x,k),y=mix(h.hy,c.y-30,k);h.dir=atan2(c.y-30-h.y,c.x-h.x);h.wk=(h.wk||0)+hypot(x-h.x,y-h.y)*.5+dt*3;h.x=x;h.y=y;h.st='walk';if(random()<dt*8)fx.dust(h.x,h.y,2)}
 if(u>.6&&random()<dt*10)fx.blood(c.x+rr(-20,20),c.y-30+rr(-10,10),random()*6.3,8,10);if(u>.6)fx.shake(1.5);
 if(S.tbM>=CN.pull+.9){S.E=S.E.filter(e=>!e.husk);fx.ring(c.x,c.y-30,90,'#e6c27a');fx.puff(c.x,c.y-30,30);fx.shake(10);snd('boom');snd('tear');S.tbMerged=1;S.tbCo=0;S.tbH=0;S.gw=0;S.boss=1;setGate(1);giantComes('board')}}
// each chair that falls is counted; the last one starts the pull
{const k0=kill;kill=function(e,o){const was=!e.dead,r=k0(e,o);if(was&&e.dead&&CN.keys.includes(e.k)&&S.zone==='table'){S.tbC=(S.tbC||0)+1;(S.tbCP=S.tbCP||[]).push([e.x,e.y]);S.gw=S.tbC<CN.keys.length?CN.pause:0}return r}}
{const b0=buildZone;buildZone=function(){const r=b0.apply(this,arguments);if(S.zone==='table')Object.assign(S,{tbC:0,tbCP:[],tbMerged:0,tbCo:0,tbH:0,tbM:0});return r}}
