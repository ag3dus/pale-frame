// ===== THE BOARD, TURNING AND MOVING: it faces you from front, three quarters, side, three quarters back and back, it walks on its legs, breathes, and leans into its blows. Loaded after cdraw.js =====
// What it is made of, so you can see the five chairs in it: four's pyramid and claws, five's spire seam in gold and swept vanes, six's block shoulders and brow in wine, seven's cream chest and barrel arms, eight's horns and teal lines
// views: 0 front, 1 three quarters, 2 side, 3 three quarters from behind, 4 back. s = which way it turns (1 = to your right)
const BV={turn:2.6,lean:.35};
const bvView=(G)=>{const a=abs(angDiff(G.fq??PI/2,PI/2)),o=G.bv??0,h=.08,c=[.45,1.15,1.95,2.7];let v=0;while(v<4&&a>c[v]+(v<o?h:-h))v++;G.bv=v;return v};
// a kit bent for a turned view: across is pressed by c, and what sits nearer you slides toward the way it turns by d
const bvK=(K,c,d)=>{if(c===1&&!d)return K;const R=cpWrap(K.R,([x,y])=>[x*c+d,y]),L=cpWrap(K.L,([x,y])=>[x*c-d,y]);return{...R,R,L,two:f=>{f(L);f(R)}}};
// ---- the legs. ph = where it is in its stride, gm = how much it is walking, L = how far the hips have sunk ----
function bv2Legs(X,Y,L,v,s,ph,gm){const K=cKit(X,Y,BDS),k=s>0?K.R:K.L;
 if(v===2){for(const i of[1,0]){const q=ph+i*PI,sx=sin(q)*26*gm,lf=max(0,cos(q))*11*gm,dark=i===1;cLeg(k,[2,-112+L],[sx*.5+12,-60+L*.5-lf*.4],[sx,-4-lf],12,dark?cN:cB,dark?cN:cN,{f:1.05});if(!dark)k.S_([[sx*.5+12,-66+L*.5-lf*.4],[sx*.5+18,-60+L*.5-lf*.4],[sx*.5+14,-52+L*.5-lf*.4],[sx*.5+9,-58+L*.5-lf*.4]],cPink)}return}
 const c=v===1||v===3?.8:1,back=v>=3,KK=bvK(K,c,0);for(const m of[-1,1]){const kk=m>0?KK.R:KK.L,q=ph+(m>0?0:PI),lf=max(0,sin(q))*8*gm,st=(v===1||v===3)?cos(q)*8*gm*s*m:0;cLeg(kk,[15,-112+L],[30+L*.4,-60+L*.5-lf*.5],[27+st,-4-lf],13,back?cN:cB,cN,{f:1.1});if(!back)kk.S_([[31,-108+L],[36,-100+L],[35,-80+L],[30,-74+L]],cPink)}}
// ---- the coat that hangs from the hips: chair four's tails ----
function bv2Coat(X,Y,v,s,sw){const K=cKit(X,Y,BDS);
 if(v===2){const k=s>0?K.R:K.L,b=-sw*6;k.S_([[-6,-130],[6,-126],[2,-70],[-14+b,-12],[-40+b,2],[-30+b*.6,-52]],cN);k.S_([[-4,-128],[4,-124],[-2,-74],[-18+b,-20],[-30+b,-12],[-22+b*.6,-58]],cB);k.ln(cS,1,[-2,-120],[-10,-70],[-24+b,-18]);return}
 const c=v===1||v===3?.8:1,KK=bvK(K,c,0),{S_,ln}=KK,b=sw*5;
 KK.two(k=>{const bb=b*k.m;k.S_([[18,-128],[34,-116],[60+bb,-66],[90+bb,-14],[78+bb,2],[48+bb*.6,-46]],cN);k.S_([[14,-130],[28,-122],[48+bb,-78],[66+bb,-26],[56+bb,-8],[32+bb*.6,-54]],cB);k.S_([[56+bb,-56],[72+bb,-36],[82+bb,-12],[74+bb,-10],[60+bb*.6,-34]],cG);k.ln(cS,1,[26,-116],[45+bb*.5,-74],[61+bb,-26])});
 if(v>=3){S_([[-26,-128],[26,-128],[30,-60],[18,-10],[0,-2],[-18,-10],[-30,-60]],cN);S_([[-18,-122],[18,-122],[20,-66],[0,-14],[-20,-66]],cB);ln(cS,1,[0,-124],[0,-16]);cHips(KK,-126,12,cB,cN);return}
 S_([[-10,-124],[10,-124],[14,-60],[10,-38],[0,-14],[-10,-38],[-14,-60]],cB);S_([[-5,-114],[5,-114],[8,-66],[0,-46],[-8,-66]],cN);ln(cD,1,[-8,-118],[-11,-60],[-8,-40],[0,-22],[8,-40],[11,-60],[8,-118]);cHips(KK,-126,12,cB,cE)}
// ---- chair five's vanes behind the shoulders, swept up. fl = how far they flare open ----
function bv2Vanes(k,fl){const R=Q=>Q.map(([x,y])=>{const dx=x-14,dy=y+182,a=-fl;return[14+dx*cos(a)-dy*sin(a),-182+dx*sin(a)+dy*cos(a)]});k.S_(R([[16,-184],[28,-214],[46,-240],[48,-208],[36,-184]]),cN);k.S_(R([[12,-180],[22,-206],[36,-228],[38,-198],[28,-178]]),cB);k.ln(cS,1,...R([[18,-184],[29,-210],[42,-232]]));k.ln(cD,1,...R([[14,-182],[24,-206],[34,-222]]))}
// ---- the chest: chair seven's cream trunk, five's gold seam, eight's teal, six's blocks and its wine. br = breath ----
function bv2Chest(X,Y,v,s,fl,br){const K=cKit(X,Y+br,BDS);
 if(v===2){const k=s>0?K.R:K.L;k.S_([[-6,-184],[-20,-212],[-36,-238],[-28,-202],[-12,-180]],cN);k.S_([[-4,-182],[-16,-206],[-28,-226],[-22,-200],[-8,-180]],cB);k.ln(cD,1,[-6,-182],[-18,-206],[-26,-220]);
  k.S_([[-16,-188],[10,-192],[22,-178],[20,-152],[12,-128],[-14,-126],[-20,-150]],cW);k.S_([[-18,-186],[-6,-188],[-8,-130],[-16,-128],[-22,-152]],cN);k.ln(cD,1,[18,-176],[16,-150],[11,-132]);k.ln(cT,1,[8,-160],[4,-140]);k.S_([[6,-186],[18,-184],[18,-172],[8,-174]],cM);cBlock(k,0,-176,1);return}
 const c=v===1||v===3?.8:1,d=v===1?5*s:v===3?-5*s:0,KK=bvK(K,c,d),KB=bvK(K,c,-d),{S_,ln,two}=KK,back=v>=3;
 if(!back)KB.two(k=>bv2Vanes(k,fl));
 two(k=>{k.lim([20,-178],[66,-186],4.4,4.4,cN);k.lim([16,-162],[40,-150],4,4,cN);k.S_([[34,-188],[50,-192],[52,-180],[36,-175]],cG)});
 if(back){cTrunk(KK,-186,-126,29,8,cN,cB,{c:cS});ln(cS,2,[0,-184],[0,-128]);for(let i=0;i<5;i++)ln(cN[3],1,[-8,-176+i*10],[8,-176+i*10]);two(k=>cBlock(k,29,-176,1.2));KB.two(k=>bv2Vanes(k,fl));return}
 cTrunk(KK,-186,-126,29,8,cW,cM,{c:cG[2]});S_([[-20,-180],[20,-180],[16,-169],[6,-164],[-6,-164],[-16,-169]],cN);for(let i=-2;i<=2;i++){const[a,b]=KK.P(i*7,-173);box(cO,round(a)-1,round(b)-1,2,2)}ln(cD,1,[0,-166],[0,-130]);ln(cY[0],1,[1,-164],[1,-132]);two(k=>{k.ln(cT,1,[10,-160],[16,-140],[12,-128])});two(k=>cBlock(k,29,-176,1.2))}
// ---- the head: four's pyramid with five's seam, six's brow, seven's one hot eye, eight's horns ----
function bv2Head(X,Y,v,s){const K=cKit(X,Y,BDS);
 if(v===2){const k=s>0?K.R:K.L;k.S_([[-2,-200],[-16,-208],[-34,-228],[-22,-200],[-8,-188]],cN);k.ln(cT,1,[-4,-198],[-18,-206],[-30,-222]);k.S_([[-10,-196],[8,-196],[12,-188],[7,-180],[-4,-178],[-10,-186]],cW,{plain:1});k.S_([[-8,-195],[0,-195],[2,-188],[-4,-184],[-8,-188]],cN);k.S_([[8,-195],[12,-189],[10,-186]],cM);for(let i=0;i<3;i++)k.ln(cN[3],1,[6,-187+i*1.8],[10,-187+i*1.8]);k.ln(cD,1,[3,-180],[9,-181]);k.S_([[-12,-210],[12,-210],[14,-194],[-12,-194]],cN);k.ln(cPink[0],1,[-11,-209],[12,-209]);k.S_([[6,-204],[13,-204],[13,-200],[6,-200]],['#2a1a10','#1a100a','#120a06','#0a0604'],{flat:1});{const[a,b]=k.P(10,-202.5);box('#f09a4a',round(a)-1,round(b),2,max(1,round(2*BDS)))}
  k.S_([[0,-241],[20,-207],[-20,-207]],cG,{plain:1});k.S_([[0,-241],[-20,-207],[-22,-209]],cN,{plain:1});for(let i=1;i<6;i++){const yy=-207-i*5.6,w=20*(1-i*5.6/34);k.ln(cN[3],1,[-w,yy],[w,yy])}k.S_([[0,-241],[3,-236],[-3,-236]],cY,{plain:1});return}
 const c=v===1||v===3?.78:1,d=v===1?8*s:v===3?-8*s:0,KK=bvK(K,c,d),{S_,ln,two}=KK,back=v>=3;
 two(k=>{k.S_([[9,-200],[22,-208],[38,-228],[28,-202],[13,-188]],cN);k.S_([[11,-198],[22,-205],[33,-220],[25,-201],[14,-191]],cB);k.ln(cT,1,[13,-197],[23,-204],[32,-217])});
 if(back){S_([[-13,-196],[13,-196],[11,-180],[0,-172],[-11,-180]],cN);S_([[-15,-210],[15,-210],[16,-194],[-16,-194]],cN);ln(cS,1,[-14,-200],[14,-200]);cPyr(KK,-210);return}
 S_([[-10,-196],[10,-196],[12,-188],[6,-180],[0,-178],[-6,-180],[-12,-188]],cW,{plain:1});two(k=>{k.S_([[5,-196],[12,-195],[13,-188],[8,-184],[4,-188]],cN);k.ln(cG[0],1,[6,-194],[11,-193]);k.ln(cD,1,[4,-186],[8,-183])});S_([[-1.6,-196],[1.6,-196],[2,-186],[0,-184],[-2,-186]],cM);for(let i=0;i<3;i++)ln(cN[3],1,[-3.4,-186+i*1.8],[3.4,-186+i*1.8]);ln(cD,1,[-5,-180.5],[5,-180.5]);S_([[-15,-210],[15,-210],[16,-194],[-16,-194]],cN);ln(cPink[0],1,[-14,-209],[14,-209]);S_([[-11,-203],[11,-203],[11,-199],[-11,-199]],['#2a1a10','#1a100a','#120a06','#0a0604'],{flat:1});{const[a,b]=KK.P(-2,-202.5);box('#f09a4a',round(a),round(b),max(2,round(4*BDS*c)),max(1,round(2*BDS)))}cPyr(KK,-210);ln(cD,1,[0,-236],[0,-214])}
// ---- the moving parts: which way it faces, its stride, its breath, its lean ----
const BD_HOME0=BD.home.map(q=>q.slice());
{const R0=GIANTS.board,al=R0.always;R0.always=function(G,dt){const ps=angDiff(G.fq??PI/2,PI/2),c=cos(ps),sn=sin(ps);const ph=G.gp||0,gm=G.gm||0,fc=cos(G.fq??PI/2),fs=sin(G.fq??PI/2);BD.home=BD_HOME0.map(([x,y,z],i)=>{const sw=sin(ph+(i%2?PI:0)+(i>1?PI:0))*26*BDS*gm+abs(sn)*14*BDS;return[x*c+fc*sw,y+x*sn*.42+fs*sw*.42,z+abs(sin(ph))*3*gm]});try{al.call(this,G,dt)}finally{BD.home=BD_HOME0}const p=S.p;
 const busy=['hammer','gavel','claws','vote','slump'].includes(G.st),tx=busy&&G.tx!=null?G.tx:p.x,ty=busy&&G.ty!=null?G.ty:p.y,want=atan2(ty-G.y,tx-G.x),fq=G.fq??PI/2;
 G.fq=fq+clamp(angDiff(want,fq),-BV.turn*dt,BV.turn*dt);
 const mv=hypot(G.x-(G.gx0??G.x),G.y-(G.gy0??G.y));G.gx0=G.x;G.gy0=G.y;G.gm=mix(G.gm||0,mv>.02&&G.st==='walk'?1:0,min(1,dt*6));G.gp=(G.gp||0)+mv*.075;
G.cs=mix(G.cs||0,clamp((G.x-(G.cx0??G.x))/max(dt,1e-3)/40,-1,1),min(1,dt*3));G.cx0=G.x;
 const fl={vote:.35,gavel:-.1,hammer:.12,claws:.2,roar:.4,enter:.3}[G.st]??0;G.vf=mix(G.vf||0,fl+sin(clock*1.4)*.03,min(1,dt*5));const hi=G.st==='hammer'||G.st==='claws'?G.F[G.a]:null,lx=hi?clamp((hi[0]-G.x)/BDS*.09,-12,12):0,ly=G.st==='gavel'?(G.n===1?10:G.n===2?14:-6):G.st==='vote'?-6:0;G.lx=mix(G.lx||0,lx,min(1,dt*7));G.ly=mix(G.ly||0,ly,min(1,dt*7))}}
{const R0=GIANTS.board;R0.layers=function(G){const P=this.look(G),v_=P.v,X=v_[0],Y=v_[1],Yf=Y-v_[2],L=v_[3]*BD.low,E={},Ly=[],p=S.p;for(const e of partsOf(G))E[e.k+e.part]=e;
 const put=sleekOn('board'),view=bvView(G),s=cos(G.fq??PI/2)>=0?1:-1,ps=angDiff(G.fq??PI/2,PI/2),cps=cos(ps),sps=sin(ps),ph=(G.gp||0),gm=G.gm||0,bob=abs(sin(ph))*2.6*gm,br=still?0:sin(clock*1.6)*1.1,x_=round(X+(still?0:sin(ph)*1.4*gm)),xc=x_+round((G.lx||0)*BDS),yc=round((G.ly||0)*BDS),f_=round(Yf),b_=round(Yf+L-bob-(still?0:sin(clock*1.2)*1.2)),Lr=round(L),vk='v'+view+(s>0?'r':'l');
 for(const r of G.R)Ly.push([r.y+2,()=>{const u=clamp(r.t/r.T,0,1),y=mix(r.y-320,r.y,u);lit(r.x,y-6,()=>bdShard(r.x,y-8,r.r,r.s,u),0,r.r+8,r.r+12,null,r.r+8)}]);
 const Q=n=>round(n*BDS),q4=n=>round(n*4)/4;
 Ly.push([view===2?Y-5:Y-20,()=>put('legs',null,x_,f_+4,Q(60)+2,Q(138)+4,12,()=>bv2Legs(x_,f_,Lr/BDS,view,s,ph,gm),[Lr,q4(sin(ph)*gm*3),q4(cos(ph)*gm*3)],0,vk)],
  [Y-10,()=>put('coat',null,x_,b_,Q(100)+2,Q(140)+4,8,()=>bv2Coat(x_,b_,view,s,G.cs||0),[round((G.cs||0)*4)],0,vk)],
  [Y-1,()=>put('chest',E.bdchest0,xc,b_+yc-Q(120),Q(84)+2,Q(132)+4,8,()=>bv2Chest(xc,b_+yc,view,s,G.vf||0,round(br)),[round((G.vf||0)*10),round(br)],0,vk)]);
 {const x=xc+round((G.lx||0)*.5*BDS)+round(v_[4]*20*BDS*cps),y=b_+round(yc*1.3)+round(v_[5]*BDS);Ly.push([Y+10.5,()=>put('head',E.bdhead0,x,y-Q(200),Q(40)+2,Q(72)+4,30,()=>bv2Head(x,y,view,s),[],0,vk)])}
 // the shoulders go round with it: across shrinks as it turns, and the far ones go behind it
 for(let i=0;i<4;i++){const m=i%2?1:-1,cl=i>1,e=E[(cl?'bdclaw':'bdbarrel')+(i%2)],f=v_.slice(6+i*3,9+i*3),ox=cl?40:70,oy=cl?160:182,shx=x_+round(m*Q(ox)*cps),shd=m*ox*sps*.42,behind=shd<-8;
  if(!G.on[i]){Ly.push([behind?Y-12:Y+2,()=>put('stub'+i,null,shx,b_-Q(150),Q(24)+2,Q(40)+2,10,()=>{const K=cKit(shx,b_,BDS)[m>0?'R':'L'];if(cl)K.lim([0,-160],[10,-140],5,3,cN);else K.lim([0,-184],[12,-160],6,3.6,cN)},[],0,vk)]);continue}
  const fx_=round(f[0]),fy=round(f[1]-f[2]),sz=cl?BD.cs:BD.bs,top=cl?[fx_+m*4*sz*BDS,fy-Q(108*sz+8)]:[fx_,fy-Q(117*sz+28)],sh=[shx,b_-Q(oy)],z=behind&&f[2]>30?Y-15:f[2]>60&&f[1]<Y+20?Y+6:max(f[1]+2,Y+6);
  Ly.push([z-.01,()=>bdLink(put,'link'+i,x_,b_,m,sh,top)],[z,()=>put((cl?'claw':'bar')+i,e,fx_+m*Q(cl?8:2),fy+4,Q(cl?32:24)+2,Q(cl?118:146)+4,8,()=>{const k=cKit(x_,b_,BDS)[m>0?'R':'L'],xr=m*(fx_-x_)/BDS,yr=(fy-b_)/BDS;if(cl){cClawArm(k,xr-14*sz,yr-round(108*sz),sz);bdTines(k,xr-14*sz,yr-round(108*sz),sz)}else cBarrel(k,xr,yr-round(117*sz),sz)},[fx_-x_,fy-b_])])}
 if(!p.over&&abs(p.x-X)<88&&p.y<Y+4&&p.y-34>b_-Q(260))seeMe(Ly,1e6);return Ly}}
