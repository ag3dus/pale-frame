// ===== THE FIRST CHAIR: comes down the moment the Board falls. A blank mask over an empty collar, nine marks round its head, the ninth dark. Nothing holds the pieces together: its hands leave the body to reach you. Take the hands and the rest comes down to you =====
const FC={hover:18,low:40,home:[[-58,4,108],[58,4,108]],raise:.75,drop:.1,stuck:1,clap:.9,meet:.18,shard:.24,lie:1.8}; // hover = how high the body floats, low = how far it can come down, home = where each wrist hangs (x, y, height); seconds of its moves
const fcHands=G=>[0,1].filter(i=>G.on[i]);
// after the Board, the stage's giant is the First Chair, also after a death
Object.defineProperty(ZONES.table,'giant',{get:()=>S.tbFirst?'first':'board',configurable:true});
FOES.board.then=1; // another fight comes after the Board, so its death opens no exit and wins nothing yet
{const gd=giantDies;giantDies=function(G){gd(G);if(G.k==='first'){S.tbFirst=0;tbEnding();return}if(G.k!=='board')return;const p=S.p;S.props=S.props.filter(o=>o.k!=='lift');S.tbFirst=1;S.boss=3;S.cleared=0;S.gw=PAUSE.late;S.trg=0;p.kits=max(p.kits,D.kits);toast('One chair is still standing','boss')}}
// the end of the shift: a few cards, nothing explained. The lift still comes, and past the last stage it starts the next shift, as it always did
// PLACEHOLDER words: the ending in the story doc is only a suggestion, not agreed yet
const TB_END=[['The ninth chair','Nobody stands up to stop you.'],['You sit','It fits the way it always did.'],['','Below you, one shell after another goes quiet.'],['Chair Nine','The shift starts over.']];
function tbEnding(){S.tbEnd=(S.tbEnd||0)+1;TB_END.forEach(([h,t],i)=>setTimeout(()=>card(h,t,3.6),2500+i*4200))}
giant('first',{foe:{name:'The First Chair',hp:4700,dmg:11,xp:720,line:'Good evening. Your seat is where you left it.'},radio:'',
 sections:{fchand:{name:'Hand',aim:5,r:16,sect:{hp:.16,take:.65,bust:.04,plate:.9}},fcmask:{name:'Mask',aim:6,r:14,sect:{hp:9,take:.95,open:1.65,tag:'Mask'}},fcchest:{name:'Chest',aim:4,r:18,sect:{hp:9,take:.6,open:1.6,tag:'Chest'}}},
 rules:{tall:250,rest:'walk',foot:[52,16],says:['Every changed thing you met has killed someone','It asks whether you can promise otherwise'],hand:30,
  make(G){Object.assign(G,{at:0,h:340,low:0,hx:0,hy:0,dia:8,stk:[0,0],on:[1,1],F:FC.home.map(([x,y,z])=>[G.x+x,G.y+y,340+z]),R:[],last:''});for(const i of[0,1])section(G,'fchand',i);section(G,'fcmask',0);section(G,'fcchest',0);this.place(G)},
  vec:G=>[G.x,G.y,G.h,G.low,G.hx,G.hy,...G.F.flatMap(f=>[f[0],f[1],f[2]])],
  lift:G=>FC.hover*(1-G.low)-G.low*FC.low*0, // how far off the floor the body floats
  place(G){const L=G.low*FC.low-this.lift(G)-G.h,down=G.low>.6&&G.h<14;for(const e of partsOf(G)){if(e.k==='fchand'){const f=G.F[e.part];e.x=f[0];e.y=f[1]+4;e.z=f[2];e.hi=f[2]-52>30?1:0;e.stuck=G.stk[e.part];e.box=[18,-f[2]-44,-f[2]+52]}
    else if(e.k==='fcmask'){e.x=G.x+G.hx*18;e.y=G.y+12;e.hi=down?0:1;e.z=down?30:200-L;e.box=[22,-240+L+G.hy,-176+L+G.hy]}else{e.x=G.x;e.y=G.y+10;e.hi=down?0:1;e.z=down?20:130-L;e.box=[28,-160+L,-60+L]}}},
  solid:G=>G.h>20?[]:[[G.x,G.y-4,30,12]],
  frame(G){return[clamp((G.x-eye.x)*.4,80-VW/2,VW/2-80),clamp((G.y-120-eye.y)*.78,40-VH/2,VH/2-46)]},
  uses:(G,e)=>e?.k==='fchand'?['grasp','clap'].includes(G.st)&&(G.st==='clap'||G.a===e.part):true,
  sink(G,t,dt,k=2){G.low+=clamp(t-G.low,-dt*k,dt*k*1.4)},nod(G,x,y,dt,k=6){G.hx=mix(G.hx,x,min(1,dt*k));G.hy=mix(G.hy,y,min(1,dt*k))},
  keep(G){G.x=clamp(G.x,(AR.x+6)*T,(AR.x+AR.w-6)*T);G.y=clamp(G.y,(AR.y+4)*T,(AR.y+AR.h-5)*T)},
  handTo(G,i,x,y,z,dt,k){const f=G.F[i],u=min(1,dt*k);f[0]=mix(f[0],x,u);f[1]=mix(f[1],y,u);f[2]=mix(f[2],z,u)},
  calm(G,t){G.st='walk';G.wait=t??rr(1.3,2);G.n=0;G.tm=0;G.hot=0;G.rep=0;G.stk=[0,0]},
  // idle hands float back to the body and bob a little apart from it; marks that were thrown come down where their shadow is
  always(G,dt){const busy=G.st==='clap'?[0,1]:G.st==='grasp'?[G.a]:[];{G.jv=G.jv||[0,0];G.ja=G.ja||[0,0];G.jp=G.jp||[];for(const i of[0,1]){const f=G.F[i],q=[f[0],f[1]-f[2]],o=G.jp[i]||q,vx=(q[0]-o[0])/max(dt,1e-3),vy=(q[1]-o[1])/max(dt,1e-3),v=busy.includes(i)&&G.on[i]?hypot(vx,vy):0;G.jv[i]=mix(G.jv[i],v,min(1,dt*14));if(v>40)G.ja[i]=atan2(-vy,-vx);G.jp[i]=q}} // how fast a thrown hand is going, for its jet
if(G.st!=='enter'){G.F.forEach((f,i)=>{if(busy.includes(i))return;const[hx,hy,hz]=FC.home[i];this.handTo(G,i,G.x+hx,G.y+hy,G.on[i]?hz+this.lift(G)-G.low*FC.low+sin(clock*1.6+i*2)*3:0,dt,G.on[i]?4:20)});
    if(!fcHands(G).length&&!['open','daze','drop'].includes(G.st))this.sink(G,.95,dt);if(G.st==='walk')this.nod(G,clamp((S.p.x-G.x)/90,-1,1)*.12,sin(clock*1.1)*1.5,dt,4)}
   const p=S.p;G.R=G.R.filter(r=>{r.t+=dt;if(r.t<r.T)return true;fx.crater(r.x,r.y,9);fx.dust(r.x,r.y+3,8);fx.bits(r.x,r.y-6,['#9a968a','#5c5a52'],12);fx.shake(3);snd('smash');circleTiles(r.x,r.y,12,99);if(!p.over&&!(p.jump>0)&&!(p.dash>0)&&hypot(p.x-r.x,(p.y-r.y)*1.15)<r.r+5){this.fling(r.x,r.y,140);hurtHero(r.d,r.x,r.y+4,0,null,1)}return false})},
  // it comes down slowly, as if it were being lowered, and the marks light round its head one at a time
  enter(G,dt){if(G.at>.4&&G.h>0){G.h=max(0,G.h-dt*900);G.F.forEach((f,i)=>f[2]=G.h+FC.home[i][2]+FC.hover);if(!G.h){fx.dust(G.x,G.y+4,18);fx.shake(6);snd('slam');gust(G.x,G.y+10,70)}}
   G.dia=min(8,floor(max(0,G.at-1)*6));this.nod(G,0,G.at<2.2?-6:0,dt);if(G.at>2.3&&!G.met){reveal(G);snd('growl');scream(.3,1,1);fx.shake(7)}if(G.at>3.4){G.dia=8;this.calm(G,.6)}},
  walk(G,dt,pw,{p,sp,dx,dy,d}){const A=fcHands(G),v=(16+A.length*5)*sp,ex=p.x-G.x,ey=p.y-96-G.y,q=hypot(ex,ey);if(q>20){G.x+=ex/q*v*dt;G.y+=ey/q*v*dt}this.keep(G);if(A.length)this.sink(G,0,dt,1);if(this.turnUp(G)||G.wait>0||p.over)return;
   const L=[];if(A.length&&d<260)L.push('grasp','grasp');if(A.length>1&&d<220)L.push('clap');if(G.ph>0||!A.length)L.push('nine');if(!A.length)L.push('drop','drop');
   const s=pick(new Set(L).size>1?L.filter(x=>x!==G.last):L.length?L:['nine']);G.last=s;const a=A.includes(dx<0?0:1)?(dx<0?0:1):A[0]??0;
   this.goto(G,s,{grasp:FC.raise,clap:FC.clap,nine:.8,drop:.7}[s],{a,hit:0,rep:s==='grasp'&&G.ph>1&&A.length>1?1:0,tx:p.x,ty:p.y,nk:0});snd(s==='nine'?'creak':'servo')},
  // one hand leaves the body, follows you through the air, and comes down flat
  grasp(G,dt,pw,{p}){const i=G.a,f=G.F[i];if(!G.on[i])return this.calm(G);
   if(G.n===0){if(G.tm>.2){G.tx=clamp(p.x,G.x-200,G.x+200);G.ty=clamp(p.y,G.y-10,G.y+150)}this.handTo(G,i,G.tx,G.ty,120,dt,7);this.nod(G,clamp((G.tx-G.x)/80,-1,1)*.18,-3,dt);if(!G.hot&&G.tm<.38){G.hot=1;this.warnAt(G,f[0],f[1],f[2]+20,0)}if(G.tm<=0){G.n=1;G.tm=FC.drop;G.z0=f[2]}}
   else if(G.n===1){f[2]=G.z0*max(0,G.tm/FC.drop)**.7;if(G.tm<=0){f[2]=0;const h0=p.hp;this.pound(G,f[0],f[1],pw,{hit:28,s:9,R:G.ph>0?95:0,q:pw*.45});if(p.hp<h0-1&&hypot(p.x-f[0],p.y-f[1])<30)typeof tearArm==='function'&&tearArm(G);G.n=2;G.tm=G.rep>0?.3:FC.stuck;G.stk[i]=1;if(!G.rep)G.open=.5}}
   else if(G.tm<=0){if(G.rep>0&&G.on[1-i]){G.stk=[0,0];this.goto(G,'grasp',.45,{a:1-i,rep:0,tx:p.x,ty:p.y})}else this.calm(G)}},
  // both hands go out to either side of you and meet where you stand. It can be parried
  clap(G,dt,pw,{p}){const F=G.F;if(fcHands(G).length<2)return this.calm(G);
   if(G.n===0){if(G.tm>.25){G.tx=p.x;G.ty=p.y}F.forEach((f,i)=>this.handTo(G,i,G.tx+(i?96:-96),G.ty,30,dt,8));this.nod(G,0,-6,dt);if(!G.hot&&G.tm<.4){G.hot=1;this.warnAt(G,G.tx,G.ty,40,1)}if(G.tm<=0){G.n=1;G.tm=FC.meet;G.hit=0;snd('whip')}}
   else if(G.n===1){const u=ease(1-max(0,G.tm)/FC.meet,0,1);F.forEach((f,i)=>{f[0]=G.tx+(i?1:-1)*96*(1-u);f[1]=G.ty;f[2]=30});
     if(!G.hit&&!p.over&&!(p.dash>0)&&!(p.jump>0)&&abs(p.y-G.ty)<22&&abs(p.x-G.tx)<96*(1-u)+10&&u>.6){if(parryOpen()&&facingIt(G.tx,G.ty))return this.parried(G);G.hit=1;hurtHero(pw*1.05,G.tx,G.ty,0,null,1);this.fling(G.tx,G.ty-40,200)}
     if(G.tm<=0){fx.shake(6);snd('slam');fx.dust(G.tx,G.ty,10);G.n=2;G.tm=.9;G.open=.9;G.stk=[1,1]}}
   else if(G.tm<=0)this.calm(G)},
  // eight of the nine marks leave its head and come down on you one after another. The ninth stays
  nine(G,dt,pw,{p}){if(G.n===0){this.nod(G,0,-12,dt);if(!G.hot){G.hot=1;scream(.3,1,1)}if(G.tm<=0){G.n=1;G.tm=FC.shard;G.nk=0}}
   else if(G.n===1){if(G.tm<=0){const P=this.ringAt(G,G.nk);this.shard(G,p.x+p.vx*.35+rr(-10,10),p.y+p.vy*.35+rr(-8,8),P[0],P[1],.7,pw*.75,13);G.dia--;G.nk++;G.tm=FC.shard*(G.ph>1?.75:1);if(G.nk>=8){G.n=2;G.tm=1.6}}}
   else if(G.tm<=0){G.dia=8;this.calm(G)}},
  ringAt(G,i){const a=-2.72+i*.29;return[G.x+cos(a)*46,G.y-this.lift(G)+G.low*FC.low-200+sin(a)*49]},
  shard(G,x,y,sx,sy,T_,d,r=13){G.R.push({x:clamp(x,(AR.x+2)*T,(AR.x+AR.w-2)*T),y:clamp(y,(AR.y+2)*T,(AR.y+AR.h-2)*T),sx,sy,t:0,T:T_,d,r})},
  // no hands left: it comes down on you with all of itself
  drop(G,dt,pw){if(G.n===0){this.nod(G,0,-10,dt);if(!G.hot&&G.tm<.45){G.hot=1;this.warnAt(G,G.x,G.y+20,60,0)}if(G.tm<=0){G.n=1;G.tm=.2}}
   else if(G.n===1){this.sink(G,1.1,dt,9);if(G.tm<=0){this.pound(G,G.x,G.y+20,pw,{hit:48,s:12,r:28,R:140,q:pw*.5});G.n=2;G.tm=FC.lie;G.open=FC.lie}}else{this.sink(G,1,dt);if(G.tm<=0)this.calm(G)}},
  still(G,dt){G.h=max(0,G.h-dt*600);G.stk=[0,0];this.sink(G,G.st==='roar'?0:1,dt);this.nod(G,G.st==='open'?.4:0,G.st==='roar'?-12:12,dt,5)},
  bust(G,e){fx.stop(.1);fx.shake(10);snd('smash');const f=G.F[e.part];G.on[e.part]=0;fx.blast(f[0],f[1]-f[2],16);fx.bits(f[0],f[1]-f[2],['#9a968a','#5c5a52'],24);if(G.st!=='open'){this.goto(G,'daze',1.7);G.open=1.7}if(!fcHands(G).length)toast('Nothing holds it up now','boss')},
  secs(G){const E=partsOf(G),s=i=>{const e=E.find(e=>e.k==='fchand'&&e.part===i);return!e?'x':S.time-(e.hc??-9)<.16?'h':''+(e.crk||0)};return'Hands '+s(0)+s(1)},
  metal:['#a8a18d','#7d7667','#514d43','#2f2d28'],
  floor(G){const P=this.look(G),k=clamp(1-P.h/400,.2,1);g.globalAlpha=.3;oval(P.x,P.y+4,48*k,14*k,INK,1);for(let i=0;i<2;i++)if(G.on[i])oval(P.v[6+i*3],P.v[7+i*3]+4,14*clamp(1-P.v[8+i*3]/260,.3,1),6,INK,1);for(const r of G.R){const u=clamp(r.t/r.T,0,1);g.globalAlpha=.2+.4*u;oval(r.x,r.y+2,r.r*(.45+.65*u),r.r*.5*(.45+.65*u),INK,1)}g.globalAlpha=1},
  layers(G){const P=this.look(G),v=P.v,X=v[0],Y=v[1],L=v[3]*FC.low,E={},Ly=[],p=S.p;for(const e of partsOf(G))E[e.k+e.part]=e;
   const put=sleekOn('first'),x_=round(X),b_=round(Y-v[2]-FC.hover*(1-v[3])+L-(still?0:sin(clock*1.1)*2)),open=G.st==='open';
   for(const r of G.R)Ly.push([r.y+2,()=>{const u=clamp(r.t/r.T,0,1),x=mix(r.sx,r.x,u),y=mix(r.sy,r.y,u)-sin(u*PI)*60;lit(x,y-6,()=>fcMark(x,y-6),0,14,18,null,12)}]);
   Ly.push([Y-10,()=>put('coat',E.fcchest0,x_,b_+14,40,142,8,()=>fcCoat(x_,b_,open),[],0,open?'o':'')],[Y-1,()=>put('chest',null,x_,b_-120,66,74,8,()=>fcChest(x_,b_))]);
   {const x=x_+round(v[4]*18),y=b_+round(v[5]);Ly.push([Y+10.5,()=>put('head',E.fcmask0,x,y-170,24,72,6,()=>fcHead(x,y))],[Y+10.4,()=>put('ring',null,x_,b_-148,52,104,6,()=>fcRing(x_,b_,G.dia),[],0,''+G.dia)])}
   for(const i of[0,1]){const m=i?1:-1,e=E['fchand'+i],f=v.slice(6+i*3,9+i*3);if(!G.on[i])continue;const wx=round(f[0]),wy=round(f[1]-f[2]),z=f[2]>70&&f[1]<Y+20?Y+6:max(f[1]+2,Y+6);
    const sp=G.jv?.[i]||0;if(sp>60)Ly.push([z+.01,()=>{const a=-PI/2+clamp(cos(G.ja[i]),-1,1)*.7;fcJet(wx-m*1,wy-41,a,round(clamp(sp/10,12,30)))}]);
    Ly.push([z,()=>put('hand'+i,e,wx+m*2,wy+54,24,100,8,()=>fcHand(cKit(x_,b_,1)[m>0?'R':'L'],m*(wx-x_),wy-b_),[wx-x_,wy-b_])])}
   if(!p.over&&abs(p.x-X)<70&&p.y<Y+4&&p.y-34>b_-250)seeMe(Ly,1e6);return Ly}}});

// ---- how it looks: the drawing of the First (COUNCIL[1] in tools/t9/c10_art.js), cut into the pieces that move ----
// one of the nine marks, thrown
function fcMark(x,y){const K=cKit(x,y,1);K.dia(0,0,4.2,'#9a968a',0)}
// the column: a front leaf over two side leaves, cut into tongues at the bottom. Open, it shows a seat with nobody in it
function fcCoat(X,Y,open){const K=cKit(X,Y,1),{S_,two}=K;two(k=>{k.S_([[2,-126],[10,-126],[16,-74],[13,-56],[4,-66]],cW);k.S_([[8,-66],[16,-74],[22,-28],[25,4],[17,8],[12,-20]],cW);k.S_([[18,-34],[23,-22],[34,3],[25,8],[20,-8]],cM);k.S_([[12,-122],[15,-96],[16,-78],[12,-84]],cM)});
 S_([[-6,-124],[6,-124],[10,-62],[13,-22],[7,8],[0,14],[-7,8],[-13,-22],[-10,-62]],cW);S_([[-3,-116],[3,-116],[5,-76],[0,-66],[-5,-76]],cM);for(let i=0;i<4;i++){const y=-46+i*12,w=7+i*1.2;two(k=>{k.ln(cW[3],1,[0,y+w*.8],[w*.8,y]);k.ln(cW[3],1,[w*.8,y],[w*.8,y+6]);k.ln(cW[3],1,[w*.35,y+w*.45+3],[w*.35,y+w*.45+8])})}
 if(open){S_([[-9,-104],[9,-104],[10,-58],[0,-50],[-10,-58]],['#141418','#0e0e11','#0a0a0c','#060607'],{flat:1});K.ln(TB_AU[1],1,[-5,-98],[5,-98]);K.ln(TB_AU[2],1,[-5,-98],[-5,-74]);K.ln(TB_AU[2],1,[5,-98],[5,-74]);K.ln(TB_AU[1],1,[-6,-74],[6,-74]);K.ln(TB_AU[2],1,[-5,-74],[-5,-62]);K.ln(TB_AU[2],1,[5,-74],[5,-62])}}
// three layers of shoulder a side, the short upper arms, the collar with nothing in it
function fcChest(X,Y){const K=cKit(X,Y,1),{S_,two}=K;two(k=>{k.S_([[1,-158],[13,-160],[17,-150],[11,-136],[1,-138]],cW);k.S_([[8,-157],[15,-155],[13,-143],[9,-140]],cM);k.S_([[1,-140],[11,-139],[14,-129],[7,-124],[1,-127]],cB)});S_([[-4,-142],[4,-142],[5,-132],[0,-124],[-5,-132]],cM);
 two(k=>{k.S_([[26,-176],[44,-190],[61,-184],[56,-162],[40,-154]],cN);k.S_([[16,-174],[36,-188],[52,-176],[46,-158],[28,-151],[15,-156]],cB);k.S_([[22,-172],[37,-181],[45,-173],[38,-163],[25,-160]],cN);k.S_([[1,-168],[14,-176],[26,-170],[22,-155],[8,-150],[1,-154]],cB);k.S_([[4,-166],[14,-184],[18,-172],[11,-160]],cW);k.ln(cS,1,[24,-184],[36,-190],[55,-180]);k.lim([47,-158],[55,-142],3,2.4,cN,{dry:1})});S_([[-5,-168],[5,-168],[3,-160],[-3,-160]],cN,{flat:1})}
// the blank mask, hard-cornered, with a flat top
function fcHead(X,Y){const K=cKit(X,Y,1),{S_,ln,two}=K;two(k=>{k.S_([[14,-230],[23,-222],[22,-206],[13,-184],[14,-204]],cN);k.S_([[8,-237],[15,-237],[20,-226],[18,-206],[11,-190],[10,-212]],cB)});S_([[-10,-238],[10,-238],[13,-228],[-13,-228]],cB,{plain:1});
 S_([[-13,-229],[13,-229],[14,-214],[10,-196],[0,-177],[-10,-196],[-14,-214]],cW,{plain:1,nb:1});two(k=>{k.ln(cW[3],1,[3,-209],[7,-213],[14,-213]);k.ln(cW[3],1,[8,-212],[8,-201],[5,-194]);k.ln(cW[3],1,[7,-228],[7,-222],[10,-219],[13,-219])});S_([[-1.5,-223],[1.5,-223],[1.2,-187],[-1.2,-187]],cN,{flat:1})}
// nine marks round the head. n of the first eight are still there; the ninth is always there, and dark
function fcRing(X,Y,n){const K=cKit(X,Y,1);for(let i=0;i<9;i++){if(i<8&&i>=n)continue;const a=-2.72+i*.29;K.dia(cos(a)*46,-200+sin(a)*49,3.2,i===8?'#5c1f1d':'#9a968a',i===8)}}
// a forearm shell and a whole hand. wx, wy = the wrist, in the side's own mirrored numbers
function fcHand(k,wx,wy){const o=(x,y)=>[wx+x-58,wy+y+108],S_=(Q,r)=>k.S_(Q.map(([x,y])=>o(x,y)),r);S_([[44,-146],[52,-152],[68,-146],[71,-126],[64,-116],[52,-116],[46,-128]],cB);S_([[62,-150],[74,-140],[76,-118],[68,-108],[66,-126]],cN);S_([[50,-143],[60,-144],[63,-130],[57,-122],[50,-130]],cM);S_([[49,-119],[66,-120],[67,-112],[58,-107],[50,-111]],cW);
 // the shell in two plates: a dark seam across with a lit lip under it, a lit ridge down the outer plate, and the open socket at the elbow end it flies from
 const L_=(c,...Q)=>k.ln(c,1,...Q.map(([x,y])=>o(x,y)));L_(cN[3],[46,-131],[58,-133],[70,-131]);L_(cW[1],[47,-129],[58,-131],[69,-129]);L_(cW[0],[64,-146],[70,-138],[72,-124]);L_(cN[3],[52,-142],[52,-134]);
 S_([[49,-149],[56,-152],[65,-150],[67,-146],[58,-144],[50,-145]],cN);S_([[53,-149],[58,-150],[63,-149],[58,-147]],['#f2ecd8','#d8ceb0','#a89e84','#6e6858'],{plain:1});cPalm(k,wx,wy,cW,cB,.95)}
// thrown: a pale jet out of the open socket, away from where the hand is going. Drawn as bands, not specks
function fcJet(x,y,a,L){g.save();const c=['#f2ecd8','#bfb390','#6e6450'],ca=cos(a),sa=sin(a);for(let j=0;j<L;j++){const u=j/L,w=max(1,round(6*(1-u)**.8+sin(clock*40+j)*.6)),px=round(x+ca*j),py=round(y+sa*j);g.globalAlpha=.85*(1-u*.7);box(c[2],px-w,py,w*2+1,1);if(w>1)box(c[1],px-w+1,py,w*2-1,1);if(w>2)box(c[0],px-1,py,3,1)}g.restore();g.globalAlpha=1}
// a stage built fresh starts with the Board again, even if you left last time with only the First Chair standing
const fcBuild=buildZone;buildZone=function(){const r=fcBuild.apply(this,arguments);if(S.zone==='table')S.tbFirst=0;return r};
