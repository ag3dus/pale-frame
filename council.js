// ===== THE COUNCIL: chairs four to eight. After Oda they come into the hall one at a time; when the last one falls, the five pull together into the Board. Loaded after first.js =====
// pause = seconds between one chair falling and the next walking in, pull = how long the five take to come together
const CN={keys:['cn4','cn5','cn6','cn7','cn8'],pause:3.4,pull:2.6,reach:120};
Object.assign(FACES,{
 // chair four: a stepped pyramid, one face lit and one in shadow, a capstone, the eye slit low in its base
 tb_c4:cutFace(15,10,[[0,[[0,0],[7.5,10],[-7.5,10]],1],[1,[[0,0],[7.5,10],[.5,10],[.5,1]],1]],[['k',[[-4,7],[4,7],[4.5,8],[-4.5,8]],1],['e',[[-3,7.3],[3,7.3],[3,7.8],[-3,7.8]],1],['t',[[-.5,0],[.5,0],[1,1.4],[-1,1.4]],1],[3,[[-2.5,3.4],[2.5,3.4],[2.8,3.9],[-2.8,3.9]],1],[3,[[-5,6.6],[5,6.6],[5.2,6.8],[-5.2,6.8]],1]],[[2,[[0,0],[7.5,10],[0,10]]],[3,[[-2.5,3.4],[2.5,3.4],[2.8,3.9],[-2.8,3.9]],1]]),
 // chair six: a wide low block, all brow
 // chair five: a tall spire with one gold seam down it
 tb_c5:cutFace(11,17,[[1,[[0,0],[2,4],[4.5,12],[3,17],[-3,17],[-4.5,12],[-2,4]],1]],[['t',[[-.5,3],[.5,3],[.5,14],[-.5,14]],1],['k',[[-3,10],[3,10],[3,12],[-3,12]],1],['e',[[-2,10.5],[2,10.5],[2,11.5],[-2,11.5]],1]],[[2,[[.5,4],[3.5,12],[2.5,16],[.5,16]]]]),
 // chair eight: a narrow mask between two horns swept back
 tb_c8:cutFace(17,13,[[1,[[-2.5,3],[2.5,3],[4,8],[2.5,13],[-2.5,13],[-4,8]],1],[2,[[3,6],[5.5,2],[8.5,0],[6.5,5],[4,9]]]],[...slitOf(2,7),['t',[[-.5,3],[.5,3],[.5,6],[-.5,6]],1]],[[2,[[.5,4],[3,4],[3.5,9],[.5,12]]]]),
 // chair seven: hardly a head, a cap over the gun mounts with one hot eye
 tb_c7:cutFace(11,7,[[1,[[-3,0],[3,0],[5.5,3],[4,7],[-4,7],[-5.5,3]],1]],[['k',[[-1.5,2],[1.5,2],[1.5,5],[-1.5,5]],1],['e',[[-.5,3],[.5,3],[.5,4],[-.5,4]],1]],[[2,[[.5,1],[3,1],[4.5,3],[3,6],[.5,6]]]]),
 tb_c6:cutFace(13,8,[[1,[[-6,0],[6,0],[6.5,8],[-6.5,8]],1]],[['t',[[-6,0],[6,0],[6,1],[-6,1]],1],...slitOf(3,3)],[[1,[[.5,1],[5.5,1],[5.5,7],[.5,7]]]])});
const cnLook=o=>({...TB_ODA,sz:2.6,w:96,h:110,tw:13,th:17,ll:36,al:40,W:10,sw:8,sh:5,aw:3,fw:6,main:'onyx',tr:'gilt',eye:'#e6c27a',arm:0,slit:0,hr:0,cr:0,wst:'full',...o});
// moves: vote = slabs fall where you stand, gavel = one blow in front, sweep = a ring round it, lunge = a run through you, charge = a long shoulder-first run
const CN_SET={
 cn4:{name:'The Fourth Chair',line:'The question has been called.',mv:['vote','vote','sweep'],look:{hd:'tb_c4',hs:'tb_c4',tw:12,th:20,W:8,sw:7,ll:46,al:46,fw:5,arm:'claw',wp:'claw',wp2:'claw',ch:'cgovernor',hp:'coat',pd:'cvane',fa:'pincer',lg:'csabre',tr:'iron'},blows:['hook','upper','cross']},
 cn5:{name:'The Fifth Chair',line:'Seconded.',mv:['lunge','lunge','gavel'],look:{hd:'tb_c5',hs:'tb_c5',tw:12,th:21,W:8,sw:7,ll:46,fw:5,tr:'gilt',wp:'spear',ch:'cclerk',hp:'clong',pd:'cvane',fa:'csabre',lg:'csabre'},blows:['stab','sweep']},
 cn6:{name:'The Sixth Chair',line:'Order.',mv:['charge','charge','gavel'],look:{hd:'tb_c6',hs:'tb_c6',W:12,tw:17,sw:11,ll:38,lw:6,fw:8,arm:'claw',wp:'claw',wp2:'claw',ch:'cforeman',hp:'cshort',pd:'cube',fa:'thorns',lg:'cpost',tr:'wine'},blows:['slam','hay','hook']},
 cn7:{name:'The Seventh Chair',line:'All in favour.',mv:['gavel','gavel','vote'],look:{hd:'tb_c7',hs:'tb_c7',main:'bone',tr:'oxide',tw:14,W:9,ll:44,wp:'armgun',wp2:'armgun',ch:'cdeepwell',hp:'cshort',pd:'none',fa:'cbore',lg:'cpost'},blows:['cross','jab','slam']},
 cn8:{name:'The Eighth Chair',line:'Carried.',mv:['sweep','lunge','sweep'],look:{hd:'tb_c8',hs:'tb_c8',tw:13,W:8,sw:8,ll:46,arm:'claw',wp:'claw',wp2:'claw',ch:'cosei',hp:'tails',pd:'wings',fa:'pincer',lg:'csabre',tr:'teal'},blows:['hook','upper','lunge']}};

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
// the pieces on the floor fly back together, rise, and stand up as the Board
function cnPull(dt){const c=mid(AR),cy=c.y-34;
 if(!S.tbFly){const P=[];for(const h of S.E)if(h.pile&&!h.dead){for(const q of h.pile)P.push({n:q.n,i:q.i,fx:q.x,fy:q.y});h.dead=1}
  S.E=S.E.filter(e=>!e.pile);const h=foe('cn4h',c.x,cy,cnLvl());Object.assign(h,{husk:1,fly:1,hp:1e9,mx:1e9});S.E.push(h);S.tbFly={t:0,P};toast('The council sits as one','boss');snd('growl');fx.shake(4)}
 const F=S.tbFly;F.t+=dt;if(F.t>.4&&F.t<2.6&&random()<dt*6)fx.dust(c.x+rr(-40,40),cy+rr(-6,6),3);if(F.t>1.6&&F.t<2.8)fx.shake(1.6);
 if(F.t>=2.9){S.E=S.E.filter(e=>!e.fly);S.tbFly=null;fx.ring(c.x,cy-90,90,'#e6c27a');fx.puff(c.x,cy-60,30);fx.shake(10);snd('boom');snd('clank');S.tbMerged=1;S.tbCo=0;S.gw=0;S.boss=1;setGate(1);
  const G=giantComes('board');G.h=0;G.low=1;G.F.forEach((f,i)=>f[2]=BD.home[i][2])}}
// a chair's picture cut into pieces: the parts that lie on the floor once it falls
const cnCuts={};function cnPieces(n){if(cnCuts[n])return cnCuts[n];const pic=cnPic(n),out=[];for(let r=0;r<5;r++)for(let q=0;q<4;q++){const sx=q*58,sy=r*48,L=mk(58,48),g2=L.getContext();g2.drawImage(pic,sx,sy,58,48,0,0,58,48);let m=0;for(const v of L.px)if(v>>>24)m++;if(m>90)out.push({im:L,cx:sx+29,cy:sy+24})}return cnCuts[n]=out}
function cnLay(e,n){const h=foe(e.k+'h',e.x,e.y,cnLvl());Object.assign(h,{husk:1,hp:1e9,mx:1e9,st:'walk',pile:cnPieces(n).map((q,i)=>({n,i,x:e.x+(q.cx-115)*CN_S*1.25+rr(-8,8),y:e.y+rr(-10,12)}))});S.E.push(h)}
// each chair that falls is counted; the last one starts the pull
{const k0=kill;kill=function(e,o){const was=!e.dead,r=k0(e,o);if(was&&e.dead&&CN.keys.includes(e.k)&&S.zone==='table'){S.tbC=(S.tbC||0)+1;(S.tbCP=S.tbCP||[]).push([e.x,e.y]);S.gw=S.tbC<CN.keys.length?CN.pause:0;cnLay(e,CN_DRAW[e.k]);fx.bits(e.x,e.y-60,['#5b5f61','#a8a18d','#363a3c'],40)}return r}}
{const b0=buildZone;buildZone=function(){const r=b0.apply(this,arguments);if(S.zone==='table')Object.assign(S,{tbC:0,tbCP:[],tbMerged:0,tbCo:0,tbFly:null});return r}}

// ---- how they look: each chair is its own drawing from the council sheet (cdraw.js), kept as a picture once and lit every frame in its own colours ----
let CN_PIC=0;const CN_DRAW={cn4:4,cn5:5,cn6:6,cn7:7,cn8:8},CN_S=.6,cnPics={};
for(const k in CN_DRAW){FOES[k].cd=CN_DRAW[k];FOES[k+'h'].cd=CN_DRAW[k];FOES[k].r=FOES[k+'h'].r=15}
function cnPic(n){if(cnPics[n])return cnPics[n];const c=mk(230,240),G=g;g=c.getContext('2d');g.imageSmoothingEnabled=false;CPOSE=null;try{CDRAW[n](115,222,CN_S)}finally{g=G}return cnPics[n]=c}
// the same chair in a pose: a = arm turn, l = leg lifts. Kept as pictures, the oldest dropped once there are many
const cnPosed=new Map;function cnPose(n,a,l0,l1){if(!a&&!l0&&!l1)return cnPic(n);const id=n+'|'+a+'|'+l0+'|'+l1;let c=cnPosed.get(id);if(c){cnPosed.delete(id);cnPosed.set(id,c);return c}c=mk(230,240);const G=g;g=c.getContext('2d');g.imageSmoothingEnabled=false;CPOSE={a:a/10,l:[l0,l1]};try{CDRAW[n](115,222,CN_S)}finally{g=G;CPOSE=null}cnPosed.set(id,c);if(cnPosed.size>90)cnPosed.delete(cnPosed.keys().next().value);return c}
// how a chair stands this frame: it walks while it moves, the arms go up in the wind-up and come down hard on the blow
function cnStance(e,t){const mv=hypot(e.x-(e._px??e.x),e.y-(e._py??e.y));e._px=e.x;e._py=e.y;if(!e.husk&&mv>.05)e._ph=(e._ph||0)+mv*.16;e._mv=mix(e._mv||0,mv>.05?1:0,.2);const ph=e._ph||0,w=e._mv,atk=e.st==='slabs'||e.st==='wind';
 let a=sin(t*1.5)*.6+sin(ph)*1.4*w;if(atk&&e.n===1){const u=clamp(1-(e.tm||0)/(e.wt||.5),0,1)||0;a=-14*u*u*(3-2*u);e._ht=0}else if(atk&&e.n>=2){if(!e._ht)e._ht=clock;const h=clock-e._ht;a=h<.07?mix(-14,5,h/.07):5*max(0,1-(h-.07)/.4)}else e._ht=0;
 const L=i=>e.husk?0:round(max(0,sin(ph+(i?PI:0)))*6*w);return[round(clamp(a,-15,6)),L(0),L(1)]}
function cnDraw(e,n){const f=FOES[e.k],dir=e.dir||PI/2,t=clock+(e.id||e.x||0)*.7,[pa,pl0,pl1]=cnStance(e,t),pic=cnPose(n,pa,pl0,pl1),atk=e.st==='slabs'||e.st==='wind',w=atk&&e.n===1?clamp(1-(e.tm||0)/(e.wt||.5),0,1)||0:0,hit=atk&&e.n>=2?1:0,
  lean=hit?7:-w*3,X=round(e.x+cos(dir)*lean),Y=round(e.y+f.r+sin(dir)*lean*.5+(e.husk?0:sin(t*2.4)*1.2)-w*3),flip=cos(dir)<-.2&&n===5,
  draw=()=>{g.globalCompositeOperation='source-over';g.globalAlpha=1;if(flip){g.save();g.translate(X,0);g.scale(-1,1);g.drawImage(pic,-115,Y-222);g.restore()}else g.drawImage(pic,X-115,Y-222);g.canvas.mark?.(0,0,LW,LH)}; // a picture laid into the light layer has to say where it went, or the layer thinks it is empty
 g.globalAlpha=.34;oval(X,Y+2,30,8,INK,1);g.globalAlpha=1;
 trueTone=1;try{lit(X,Y-132,draw,0,112,140,null,2);lit(X,Y-25,draw,0,112,105,null,39)}finally{trueTone=0}
 if(e.fl>0&&floor(clock*40)&1){g.globalAlpha=.5;g.globalCompositeOperation='lighter';g.drawImage(pic,X-115,Y-222);g.globalCompositeOperation='source-over';g.globalAlpha=1}}
function cnPile(e){const X=round(e.x),Y=round(e.y),draw=()=>{g.globalCompositeOperation='source-over';g.globalAlpha=1;for(const q of e.pile){const P=cnPieces(q.n)[q.i];if(!P)continue;const w=round(58*CN_S),h=round(48*CN_S*.55);g.drawImage(P.im,0,0,58,48,round(q.x-w/2),round(q.y-h/2),w,h)}g.canvas.mark?.(0,0,LW,LH)};
 trueTone=1;try{lit(X,Y+20,draw,0,112,80,null,40)}finally{trueTone=0}}
function cnFly(e){const F=S.tbFly;if(!F)return;const X=round(e.x),Y=round(e.y),u=clamp((F.t-.3)/2.2,0,1),k=u*u*(3-2*u),draw=()=>{g.globalCompositeOperation='source-over';g.globalAlpha=1;
 for(const q of F.P){const P=cnPieces(q.n)[q.i];if(!P)continue;const s_=mix(CN_S,1,k),w=round(58*s_),h=round(48*s_*mix(.55,1,k)),tx=X+(P.cx-115),tz=222-P.cy,x=mix(q.fx,tx,k),gy=mix(q.fy,Y,k),z=tz*k+sin(k*PI)*18;g.drawImage(P.im,0,0,58,48,round(x-w/2),round(gy-z-h/2),w,h)}g.canvas.mark?.(0,0,LW,LH)};
 trueTone=1;try{lit(X,Y-132,draw,0,112,140,null,2);lit(X,Y-25,draw,0,112,105,null,39)}finally{trueTone=0}}
{const df=drawFoe;drawFoe=function(e){if(e.pile)return cnPile(e);if(e.fly)return cnFly(e);const n=FOES[e.k]?.cd;if(n===undefined||e.st==='under'||!CN_PIC)return df(e);cnDraw(e,n)}}
// the Board in the colours it was drawn in, not the Table's gold
{const L0=GIANTS.board.layers;GIANTS.board.layers=function(G){return L0.call(this,G).map(([z,f])=>[z,()=>{trueTone=1;try{f()}finally{trueTone=0}}])}}
// ---- the pieces on the floor are cut from the chair as it was drawn when it fell, so they match the body you fought, and fly together at that size ----
cnLay=function(e,n){let pc=null;try{pc=foePic(e,0,0)}catch(x){}if(!pc)return;const out=[],W_=pc.im.width,H_=pc.im.height;for(let r=0;r*40<H_;r++)for(let q=0;q*46<W_;q++){const sx=q*46,sy=r*40,L=mk(46,40),g2=L.getContext();g2.drawImage(pc.im,sx,sy,46,40,0,0,46,40);let m=0;for(const v of L.px)if(v>>>24)m++;if(m>60)out.push({im:L,cx:sx+23-pc.ax,cy:pc.ay-(sy+20),rig:1})}
 const key=e.k+'#'+(e.id||random());cnCuts[key]=out;const h=foe(e.k+'h',e.x,e.y,cnLvl());Object.assign(h,{husk:1,hp:1e9,mx:1e9,st:'walk',pile:out.map((q,i)=>({n:key,i,x:e.x+q.cx*1.3+rr(-8,8),y:e.y+rr(-10,12)}))});S.E.push(h)};
{const pw=cnPieces;cnPieces=function(n){return typeof n==='string'?cnCuts[n]||[]:pw(n)}}
cnPile=function(e){const X=round(e.x),Y=round(e.y),draw=()=>{g.globalCompositeOperation='source-over';g.globalAlpha=1;for(const q of e.pile){const P=cnPieces(q.n)[q.i];if(!P)continue;const w=P.rig?46:round(58*CN_S),h=P.rig?22:round(48*CN_S*.55);g.drawImage(P.im,0,0,P.rig?46:58,P.rig?40:48,round(q.x-w/2),round(q.y-h/2),w,h)}g.canvas.mark?.(0,0,LW,LH)};
 trueTone=1;try{lit(X,Y+20,draw,0,112,80,null,40)}finally{trueTone=0}};
cnFly=function(e){const F=S.tbFly;if(!F)return;const X=round(e.x),Y=round(e.y),u=clamp((F.t-.3)/2.2,0,1),k=u*u*(3-2*u),draw=()=>{g.globalCompositeOperation='source-over';g.globalAlpha=1;
 F.P.forEach((q,j)=>{const P=cnPieces(q.n)[q.i];if(!P)return;const rig=P.rig,s_=rig?1:mix(CN_S,1,k),w=round((rig?46:58)*s_),h=round((rig?40:48)*s_*mix(.55,1,k)),
  // each chair's pieces go to their own place in the Board: chair seven's to the arms, six's to the shoulders, five's and eight's to the body, four's to the head
  slot=[[0,-150],[30,-110],[-30,-110],[0,-80],[0,-40]][(q.n.charCodeAt?q.n.charCodeAt(2)-52:0)%5]||[0,-100],tx=X+(rig?slot[0]+P.cx*.8:P.cx-115),tz=rig?-slot[1]+P.cy*.6:222-P.cy,x=mix(q.fx,tx,k),gy=mix(q.fy,Y,k),z=tz*k+sin(k*PI)*(18+(j%5)*6);g.drawImage(P.im,0,0,rig?46:58,rig?40:48,round(x-w/2),round(gy-z-h/2),w,h)});g.canvas.mark?.(0,0,LW,LH)};
 trueTone=1;try{lit(X,Y-132,draw,0,112,140,null,2);lit(X,Y-25,draw,0,112,105,null,39)}finally{trueTone=0}};
// ---- each chair's own moves, on top of the ones they share ----
// four: tribunal = a pyramid of slabs round where you stand, rake = three claw lines torn along the floor
// five: edict = its spear thrown three times over, procession = two thrusts, the second turned after you
// six: quake = three rings out from it, one after the other, hurl = a slab of floor torn up and thrown where you are
// seven: filibuster = three fans of rounds, barrage = shells round you, one after another
// eight: recess = it is gone, then behind you with a hook, veto = it spins twice, the second ring wider
const CN_OWN={cn4:['tribunal','rake'],cn5:['edict','procession'],cn6:['quake','hurl'],cn7:['filibuster','barrage'],cn8:['recess','veto']};
for(const k in CN_OWN)FOES[k].mv=[...FOES[k].mv.filter((m,i,a)=>a.indexOf(m)===i),...CN_OWN[k],...CN_OWN[k]];
function cnOwnStart(e,m,c){const{to,d,pw,sp,p}=c,W_={tribunal:.6,rake:.5,edict:.5,procession:.32,quake:.55,hurl:.6,filibuster:.4,barrage:.45,recess:.3,veto:.45}[m]/sp;e.m=m;e.last=m;e.n=1;e.ba=to;e.k2=0;windUp(e,W_,to,'slabs');e.tm=e.wt=W_;snd('servo');
 if(m==='tribunal'){warn(e,0);const a0=random()*6.3;mark(p.x,p.y,20,W_+.35,pw*1.1,{b:4});for(let i=0;i<3;i++){const a=a0+i*2.094;mark(p.x+cos(a)*36,p.y+sin(a)*30,18,W_+.5+i*.12,pw,{b:4})}}
 else if(m==='rake'){warn(e,1);const nx=-sin(to),ny=cos(to);for(const o of[-18,0,18])for(let k=24;k<=130;k+=16)mark(e.x+cos(to)*k+nx*o,e.y+sin(to)*k+ny*o,9,W_+k/130*.25,pw*.8,{b:3,p:1})}
 else if(m==='quake'){warn(e,0);for(let r=0;r<3;r++)for(let i=0;i<10;i++){const a=i/10*6.283+r*.3,R=34+r*30;mark(e.x+cos(a)*R,e.y+sin(a)*R*.85,13,W_+.2+r*.28,pw*.85,{b:3})}}
 else if(m==='hurl'){warn(e,0);mark(p.x+p.vx*.35,p.y+p.vy*.35,26,W_+.55,pw*1.25,{b:5,toss:0})}
 else if(m==='barrage'){warn(e,0);for(let i=0;i<6;i++){const a=random()*6.3,q=i?rr(20,80):0;mark(p.x+cos(a)*q,p.y+sin(a)*q*.8,16,W_+.4+i*.2,pw*.8,{b:3})}}
 else if(m==='veto'){warn(e,0);mark(e.x,e.y,50,W_,pw,{b:5});mark(e.x,e.y,74,W_+.45,pw*.8,{b:4})}
 else if(m==='recess'){warn(e,1)}
 else warn(e,1)}
function cnOwnStep(e,c){const{dt,d,to,sp,pw,p,rest}=c,f=FOES[e.k],m=e.m;
 if(e.n===1){if(m!=='veto'&&m!=='quake')e.dir=to;if(e.tm>0)return;e.n=2;hitNow(e);
  if(m==='edict'||m==='filibuster'){e.k2=0;e.tm=.01}
  else if(m==='procession'){e.lr=clamp(d+10,40,CN.reach);e.ba=to;e.tm=.18;snd('lance')}
  else if(m==='recess'){fx.puff(e.x,e.y-10,14);snd('whip');const b=atan2(e.y-p.y,e.x-p.x)+PI,x=p.x+cos(b)*36,y=p.y+sin(b)*30;if(!blocked(x,y,f.r)){e.x=x;e.y=y}fx.puff(e.x,e.y-10,14);e.dir=atan2(p.y-e.y,p.x-e.x);mark(e.x+cos(e.dir)*22,e.y+sin(e.dir)*22,22,.32,pw*1.05,{b:3,p:1});e.tm=.4}
  else{e.tm=m==='veto'?1:m==='quake'?1.1:.9;if(m==='tribunal'||m==='hurl'||m==='quake'){fx.shake(4);snd('slam')}else snd('swing')}return}
 if(e.n===2){
  if(m==='edict'||m==='filibuster'){if(e.tm>0)return;const n=m==='edict'?1:5,sp_=m==='edict'?.05:.5,v=m==='edict'?380:240;for(let i=0;i<n;i++){const a=to+(n>1?(i/(n-1)-.5)*sp_:rr(-sp_,sp_));shot(e.x+cos(a)*14,e.y+sin(a)*14,a,v,pw*(m==='edict'?.8:.45),1,{r:m==='edict'?4:3,life:1.6})}snd(m==='edict'?'lance':'rivet');hitNow(e);e.k2++;e.tm=m==='edict'?.28:.3;if(e.k2>=3){e.n=3;e.tm=.6}return}
  if(m==='procession'){e.dir=e.ba;move(e,cos(e.ba)*(e.lr-14)/.18*dt,sin(e.ba)*(e.lr-14)/.18*dt,f.r);if(random()<dt*50)fx.dust(e.x,e.y,2);if(e.tm>0)return;if(!e.k2){e.k2=1;e.ba=to;e.lr=clamp(d+10,40,CN.reach);mark(e.x+cos(to)*30,e.y+sin(to)*30,14,.3,pw*.9,{b:3,p:1});e.n=1;e.tm=.3;windUp(e,.3,to,'slabs');e.n=1;return}e.n=3;e.tm=.6;return}
  if(e.tm<=0){e.n=3;e.tm=.5}return}
 if(e.tm<=0){e.m='';rest(m==='recess'?.7:1.1)}}
for(const k of CN.keys){const st=OWNSTEP[k];OWNSTEP[k]=function(e,c){if(e.st==='rest'&&e.tm<0&&!e.husk){const L=FOES[e.k].mv,m=pick(L.filter(q=>q!==e.last))||L[0];e.dir=c.to;e.m='';if(CN_OWN[e.k].includes(m))cnOwnStart(e,m,c);else cnStart(e,m,c);return}
 if(e.st==='slabs'&&CN_OWN[e.k]?.includes(e.m))return cnOwnStep(e,c);return st(e,c)}}
