// ===== THE FIRST CHAIR, REMADE: black and gold, a throne's back rising behind a crowned mask, a red ember in the empty collar, talons on the hands. It turns to face you from five sides, breathes, sways, leans after its hands, and the ember flares when it means it. Loaded after board2.js =====
const cR=['#a8322a','#76201b','#4a1411','#280a08'],cGd=['#c9a95c','#9a7a3c','#64502a','#382c16'],FCV={turn:2.2};
// ---- the throne's back: a tall slab behind it, notched for the nine ----
function fv2Back(X,Y,v,s){const K=cKit(X,Y,1);
 if(v===2){const k=s>0?K.R:K.L;k.S_([[-14,-150],[-4,-152],[-6,-262],[-14,-306],[-22,-262]],cN);k.ln(cGd[1],1,[-6,-156],[-7,-258],[-14,-300]);return}
 const c=v===1||v===3?.8:1,KK=bvK(K,c,v===1?-6*s:v===3?6*s:0),{S_,ln,two}=KK;S_([[-26,-150],[26,-150],[31,-258],[20,-298],[0,-314],[-20,-298],[-31,-258]],cN);S_([[-18,-158],[18,-158],[22,-254],[14,-288],[0,-300],[-14,-288],[-22,-254]],cB);
 two(k=>{k.ln(cGd[1],1,[26,-152],[31,-258],[20,-298],[0,-314]);k.ln(cGd[2],1,[18,-160],[22,-254],[14,-288])});for(let i=0;i<4;i++)ln(cN[3],1,[-14,-180-i*24],[14,-180-i*24]);ln(cR[1],2,[0,-290],[0,-262])}
// ---- the column: a black front leaf over two side leaves, cut into tongues that sway. Open, it shows the empty seat ----
function fv2Coat(X,Y,v,s,open,sw){const K=cKit(X,Y,1);
 if(v===2){const k=s>0?K.R:K.L,b=-sw*7;k.S_([[-8,-126],[8,-126],[12,-70],[6,-20],[-2,6],[-14+b,-8],[-20+b*.5,-60]],cB);k.S_([[-14,-120],[-4,-120],[-10,-60],[-26+b,-4],[-34+b,2],[-24+b*.6,-56]],cN);k.ln(cGd[1],1,[9,-120],[10,-70],[4,-20]);for(let i=0;i<3;i++)k.ln(cN[3],1,[-12+b*.3,-40+i*14],[4,-44+i*14]);return}
 const c=v===1||v===3?.8:1,KK=bvK(K,c,0),{S_,ln,two}=KK,back=v>=3,b=sw*6;
 two(k=>{const bb=b*k.m;k.S_([[2,-126],[10,-126],[16,-74],[13,-56],[4,-66]],cB);k.S_([[8,-66],[16,-74],[22+bb*.4,-28],[26+bb,4],[17+bb,8],[12+bb*.3,-20]],cN);k.S_([[18+bb*.4,-34],[24+bb*.6,-22],[36+bb,3],[26+bb,8],[20+bb*.5,-8]],cB);k.ln(cGd[2],1,[10,-124],[15,-76],[21+bb*.4,-30])});
 S_([[-6,-124],[6,-124],[10,-62],[13,-22],[7,8],[0,16],[-7,8],[-13,-22],[-10,-62]],back?cN:cB);S_([[-3,-116],[3,-116],[5,-76],[0,-66],[-5,-76]],cN);ln(cGd[1],1,[0,-122],[0,-70]);
 for(let i=0;i<4;i++){const y=-46+i*12,w=7+i*1.2;two(k=>{k.ln(cN[3],1,[0,y+w*.8],[w*.8,y]);k.ln(cGd[3],1,[w*.8,y],[w*.8,y+6])})}
 if(open&&!back){S_([[-9,-104],[9,-104],[10,-58],[0,-50],[-10,-58]],['#141418','#0e0e11','#0a0a0c','#060607'],{flat:1});ln(TB_AU[1],1,[-5,-98],[5,-98]);ln(TB_AU[2],1,[-5,-98],[-5,-74]);ln(TB_AU[2],1,[5,-98],[5,-74]);ln(TB_AU[1],1,[-6,-74],[6,-74])}}
// ---- shoulders that stand up like a throne's arms, spiked; the ribs; the empty collar with the ember in it. em = how hot ----
function fv2Chest(X,Y,v,s,em,br){const K=cKit(X,Y+br,1),hot=em>1.05?['#ffd2a0','#ff7a3c','#c23a22','#5a1a10']:['#ff8a4a','#c23a22','#7a1f1d','#3a0e0a'];
 if(v===2){const k=s>0?K.R:K.L;k.S_([[-10,-176],[8,-182],[24,-172],[22,-150],[4,-146],[-12,-152]],cB);k.S_([[-6,-190],[6,-200],[10,-178],[-4,-172]],cN);k.ln(cGd[1],1,[-8,-176],[8,-180],[22,-170]);k.S_([[2,-150],[14,-150],[16,-128],[4,-124]],cN);k.S_([[10,-164],[16,-164],[16,-156],[10,-156]],hot,{flat:1});return}
 const c=v===1||v===3?.8:1,d=v===1?5*s:v===3?-5*s:0,KK=bvK(K,c,d),{S_,ln,two}=KK,back=v>=3;
 two(k=>{k.S_([[1,-158],[13,-160],[17,-150],[11,-136],[1,-138]],back?cN:cB);k.S_([[1,-140],[11,-139],[14,-129],[7,-124],[1,-127]],cN);for(let i=0;i<3;i++)k.ln(cN[3],1,[2,-154+i*6],[12,-155+i*6])});
 two(k=>{k.S_([[26,-176],[44,-196],[66,-192],[58,-162],[40,-154]],cN);k.S_([[16,-174],[36,-192],[54,-180],[46,-158],[28,-151],[15,-156]],cB);k.S_([[40,-188],[48,-212],[52,-188]],cN);k.S_([[54,-180],[66,-200],[64,-176]],cN);k.ln(cGd[1],1,[24,-184],[38,-194],[58,-186]);k.ln(cGd[2],1,[18,-172],[36,-186],[50,-176]);k.S_([[1,-168],[14,-176],[26,-170],[22,-155],[8,-150],[1,-154]],cB);k.lim([47,-158],[55,-142],3,2.4,cN,{dry:1})});
 if(back){S_([[-6,-170],[6,-170],[5,-128],[-5,-128]],cN);ln(cGd[2],1,[0,-168],[0,-130]);return}
 S_([[-7,-170],[7,-170],[6,-158],[0,-152],[-6,-158]],['#141418','#0e0e11','#0a0a0c','#060607'],{flat:1});S_([[-3.5,-166],[3.5,-166],[3,-159],[0,-156],[-3,-159]],hot,{flat:1})}
// ---- the head: a narrow blank mask split down the middle by a red seam, horn blades swept down and back, a crown of blades. em > 1: the seam opens and burns ----
function fv2Head(X,Y,v,s,em){const K=cKit(X,Y,1),hot=em>1.05;
 if(v===2){const k=s>0?K.R:K.L;k.S_([[-4,-214],[-22,-206],[-40,-190],[-26,-214],[-10,-226]],cN);k.ln(cGd[1],1,[-6,-218],[-24,-208],[-36,-194]);k.S_([[-12,-238],[6,-238],[12,-222],[10,-200],[2,-180],[-10,-186],[-14,-214]],cB,{plain:1});k.S_([[6,-232],[12,-222],[10,-200],[4,-186],[6,-210]],cW,{plain:1});k.ln(hot?'#ff8a4a':cR[1],1,[10,-222],[8,-196]);
  for(let i=0;i<3;i++)k.S_([[-8+i*5,-238],[-4+i*5,-238],[-5+i*5,-256-i*3]],cN);return}
 const c=v===1||v===3?.78:1,d=v===1?8*s:v===3?-8*s:0,KK=bvK(K,c,d),{S_,ln,two}=KK,back=v>=3;
 two(k=>{k.S_([[10,-214],[26,-208],[44,-192],[30,-214],[14,-226]],cN);k.S_([[12,-216],[24,-211],[36,-198],[26,-213],[14,-222]],cB);k.ln(cGd[1],1,[12,-218],[26,-210],[40,-196])});
 for(let i=-2;i<=2;i++){const x=i*6,h=i?14-abs(i)*2:20;S_([[x-2.4,-236],[x+2.4,-236],[x,-236-h]],cN);ln(cGd[2],1,[x,-238],[x,-234-h])}
 if(back){S_([[-11,-238],[11,-238],[13,-214],[9,-196],[0,-182],[-9,-196],[-13,-214]],cN);ln(cGd[2],1,[0,-236],[0,-186]);return}
 S_([[-11,-238],[11,-238],[13,-228],[-13,-228]],cB,{plain:1});S_([[-12,-229],[12,-229],[13,-214],[9,-196],[0,-178],[-9,-196],[-13,-214]],cW,{plain:1,nb:1});
 two(k=>{k.ln(cW[3],1,[3,-209],[7,-213],[13,-213]);k.ln(cW[3],1,[8,-212],[8,-201],[5,-194]);k.S_([[2.5,-216],[8,-218],[9,-213],[3,-212]],['#1a0c0a','#120806','#0a0404','#050202'],{flat:1})});
 S_([[-1.6,-226],[1.6,-226],[1.3,-184],[-1.3,-184]],hot?['#ffd2a0','#ff7a3c','#c23a22','#5a1a10']:cR,{flat:1});if(hot)two(k=>k.ln('#ff9a5a',1,[3.5,-214],[7.5,-215]))}
// one of the nine, a blade of black and gold, point out
function fv2Blade(K,x,y,a,col){const c=cos(a),s=sin(a),P=(u,v)=>[x+c*u-s*v,y+s*u+c*v];K.S_([P(-6,0),P(3,-3.4),P(14,0),P(3,3.4)],col===1?['#5c1f1d','#3a1210','#260a08','#140504']:cN);K.ln(col===1?cR[0]:cGd[1],1,P(-4,0),P(12,0))}
fcRing=function(X,Y,n){const K=cKit(X,Y,1);for(let i=0;i<9;i++){if(i<8&&i>=n)continue;const a=-2.72+i*.29;fv2Blade(K,cos(a)*46,-200+sin(a)*49,a,i===8?1:0)}};
fcMark=function(x,y){const K=cKit(x,y,1);fv2Blade(K,0,0,PI/2,0)};
// the forearm shell in black and gold, and talons past the fingers
fcHand=function(k,wx,wy){const o=(x,y)=>[wx+x-58,wy+y+108],S_=(Q,r)=>k.S_(Q.map(([x,y])=>o(x,y)),r),L_=(c,...Q)=>k.ln(c,1,...Q.map(([x,y])=>o(x,y)));
 S_([[44,-146],[52,-152],[68,-146],[71,-126],[64,-116],[52,-116],[46,-128]],cB);S_([[62,-150],[74,-140],[76,-118],[68,-108],[66,-126]],cN);S_([[50,-143],[60,-144],[63,-130],[57,-122],[50,-130]],cN);S_([[49,-119],[66,-120],[67,-112],[58,-107],[50,-111]],cGd);
 L_(cN[3],[46,-131],[58,-133],[70,-131]);L_(cGd[1],[47,-129],[58,-131],[69,-129]);L_(cGd[2],[64,-146],[70,-138],[72,-124]);S_([[49,-149],[56,-152],[65,-150],[67,-146],[58,-144],[50,-145]],cN);S_([[53,-149],[58,-150],[63,-149],[58,-147]],['#ffd2a0','#ff7a3c','#c23a22','#5a1a10']);
 cPalm(k,wx,wy,cB,cN,.95);const p=Q=>Q.map(([a,b])=>[wx+a*.95,wy+b*.95]);for(const[a,b,l]of[[-5,-7,27],[-1.6,-2,32],[2,3,30],[5.4,8,24]]){const tx=b*.93,ty=21+l;k.S_(p([[tx-1.3,ty-1],[tx+1.3,ty-1],[tx+.2,ty+7]]),['#d8d0bc','#a89e88','#6e6858','#3a3630']);k.ln(cR[1],1,...p([[tx,ty],[tx+.1,ty+4]]))}};
// ---- what it is doing: which way it faces, its lean, its breath, its sway, the heat of the ember ----
{const R0=GIANTS.first,al=R0.always;R0.always=function(G,dt){al.call(this,G,dt);const p=S.p,busy=['grasp','clap','nine','drop'].includes(G.st),tx=busy&&G.tx!=null?G.tx:p.x,ty=busy&&G.ty!=null?G.ty:p.y,want=atan2(ty-G.y,tx-G.x),fq=G.fq??PI/2;
 G.fq=fq+clamp(angDiff(want,fq),-FCV.turn*dt,FCV.turn*dt);G.cs=mix(G.cs||0,clamp((G.x-(G.cx0??G.x))/max(dt,1e-3)/30,-1,1),min(1,dt*3));G.cx0=G.x;
 const hi=G.st==='grasp'?G.F[G.a]:null;G.lx=mix(G.lx||0,hi?clamp((hi[0]-G.x)*.08,-12,12):G.st==='clap'?0:0,min(1,dt*6));G.ly=mix(G.ly||0,G.st==='drop'?12:G.st==='nine'?-8:G.st==='clap'&&G.n===1?6:0,min(1,dt*6));
 const em=G.st==='enter'?(G.at>2.3?1.6:.6):busy?1.25:G.st==='roar'?1.7:G.st==='open'||G.st==='daze'?.3:.85;G.em=mix(G.em??.6,em,min(1,dt*4))};
 // the intro looks at its face
 R0.gaze=function(G){return this.face(G)};R0.lamp=function(G){return this.face(G)};
 R0.face=function(G){const P=this.look(G),v=P.v,L=v[3]*FC.low,b=v[1]-v[2]-FC.hover*(1-v[3])+L;return[v[0]+v[4]*18,b+v[5]-206]};
 const mk=R0.make;R0.make=function(G){mk.call(this,G);G.fq=PI/2;G.em=.4}}
{const R0=GIANTS.first;R0.layers=function(G){const P=this.look(G),v=P.v,X=v[0],Y=v[1],L=v[3]*FC.low,E={},Ly=[],p=S.p;for(const e of partsOf(G))E[e.k+e.part]=e;
 if(G.met&&G.inkTop!==null){const f=this.face(G);G.inkTop=f[1]-72} // the intro closes in until the crown is at the top of the picture
 const put=sleekOn('first'),view=bvView(G),s=cos(G.fq??PI/2)>=0?1:-1,ps=angDiff(G.fq??PI/2,PI/2),cps=cos(ps),sps=sin(ps),br=still?0:round(sin(clock*1.5)*1.2),
  x_=round(X),b_=round(Y-v[2]-FC.hover*(1-v[3])+L-(still?0:sin(clock*1.1)*2)),open=G.st==='open',xc=x_+round(G.lx||0),yc=round(G.ly||0),vk='v'+view+(s>0?'r':'l'),em=G.em??.8,ek=em>1.05?'h':'c';
 for(const r of G.R)Ly.push([r.y+2,()=>{const u=clamp(r.t/r.T,0,1),x=mix(r.sx,r.x,u),y=mix(r.sy,r.y,u)-sin(u*PI)*60;lit(x,y-6,()=>fcMark(x,y-6),0,14,18,null,12)}]);
 const backZ=view>=3?Y+10.6:Y-12;
 Ly.push([backZ,()=>put('throne',null,xc,b_+yc-165,40,149,16,()=>fv2Back(xc,b_+yc,view,s),[],0,vk)],
  [Y-10,()=>put('coat',E.fcchest0,x_,b_+14,44,142,8,()=>fv2Coat(x_,b_,view,s,open,G.cs||0),[round((G.cs||0)*4)],0,vk+(open?'o':''))],
  [Y-1,()=>put('chest',null,xc,b_+yc-120,70,96,8,()=>fv2Chest(xc,b_+yc,view,s,em,br),[br],0,vk+ek)]);
 {const x=xc+round((G.lx||0)*.4)+round(v[4]*18*cps),y=b_+round(yc*1.3)+round(v[5]);Ly.push([Y+10.5,()=>put('head',E.fcmask0,x,y-170,46,96,6,()=>fv2Head(x,y,view,s,em),[],0,vk+ek)],[Y+10.4,()=>put('ring',null,xc,b_+yc-148,56,108,6,()=>fcRing(xc,b_+yc,G.dia),[],0,''+G.dia)])}
 for(const i of[0,1]){const m=i?1:-1,e=E['fchand'+i],f=v.slice(6+i*3,9+i*3);if(!G.on[i])continue;const wx=round(f[0]),wy=round(f[1]-f[2]),z=f[2]>70&&f[1]<Y+20?Y+6:max(f[1]+2,Y+6);
  const sp=G.jv?.[i]||0;if(sp>60)Ly.push([z+.01,()=>{const a=-PI/2+clamp(cos(G.ja[i]),-1,1)*.7;fcJet(wx-m*1,wy-41,a,round(clamp(sp/10,12,30)))}]);
  Ly.push([z,()=>put('hand'+i,e,wx+m*2,wy+54,24,108,8,()=>fcHand(cKit(x_,b_,1)[m>0?'R':'L'],m*(wx-x_),wy-b_),[wx-x_,wy-b_])])}
 if(!p.over&&abs(p.x-X)<70&&p.y<Y+4&&p.y-34>b_-250)seeMe(Ly,1e6);return Ly}}
// the resting hands go round with it too
{const R0=GIANTS.first,al=R0.always,H0=FC.home.map(q=>q.slice());R0.always=function(G,dt){const ps=angDiff(G.fq??PI/2,PI/2),c=cos(ps),sn=sin(ps);FC.home.forEach((q,i)=>{q[0]=H0[i][0]*c;q[1]=H0[i][1]+H0[i][0]*sn*.42;q[2]=H0[i][2]});try{al.call(this,G,dt)}finally{FC.home.forEach((q,i)=>{q[0]=H0[i][0];q[1]=H0[i][1];q[2]=H0[i][2]})}}}
