// ===== GIANTS: machines too big for one body. Each one is a set of pieces with health of their own, drawn from one moving skeleton =====
// ---- the drawing kit: plates, limbs and cords in hard pixels ----
const MUST=['#a8925c','#7d673c','#554628','#342b19'],GUNM=['#85877e','#575952','#3b3d38','#272925'],PALE=['#dcd8c8','#aeaa9b','#7c796d','#4c4a42'],SINW=['#a8483a','#7a2e26','#561e1a','#381312'];
// a plate between points, one run of pixels to a row, so keep it roughly convex. It is cut the way the plates of the small machines are: a lit edge, a face, and a second face turned away from the light.
// o.s = seed for the wear, o.bare = no dark edge, o.flat = one tone, o.m = -1 when the far face is on the left, o.cut = where the two faces meet at the top (0 to 1), o.run = how far that line leans
function slabOf(P,r,o={}){let y0=1e9,y1=-1e9;for(const p of P){y0=min(y0,p[1]);y1=max(y1,p[1])}y0=round(y0);y1=max(y0+1,round(y1));const R=[];
 for(let y=y0;y<y1;y++){let a=1e9,b=-1e9;const Y=y+.5;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];if((p[1]<=Y)===(q[1]<=Y))continue;const x=p[0]+(Y-p[1])/(q[1]-p[1])*(q[0]-p[0]);a=min(a,x);b=max(b,x)}if(b>=a)R.push([round(a),max(1,round(b)-round(a)),y])}
 const n=R.length;if(!n)return;if(!o.bare){g.fillStyle=LINE;for(const[x,w,y]of R){g.fillRect(x-1,y,w+2,1);g.fillRect(x,y-1,w,3)}}
 g.fillStyle=r[1];for(const[x,w,y]of R)g.fillRect(x,y,w,1);if(o.flat)return;const far=o.m<0;let W_=0,X0=1e9,X1=-1e9,A=0;for(const q of R){W_=max(W_,q[1]);X0=min(X0,q[0]);X1=max(X1,q[0]+q[1]);A+=q[1]}
 if(W_>7&&n>4){const cut_=o.cut??.8,run=o.run??.5;g.fillStyle=r[2];R.forEach(([x,w,y],k)=>{const u=cut_-run*k/n;if(far){const X=round(X1-(X1-X0)*u);if(X>x)g.fillRect(x,y,min(w,X-x),1)}else{const X=round(X0+(X1-X0)*u);if(X<x+w)g.fillRect(max(x,X),y,min(w,x+w-X),1)}})}
 for(let k=0;k<n;k++){const[x,w,y]=R[k],p=R[k-1],q=R[k+1];g.fillStyle=W_>7&&r[3]?r[3]:r[2];if(!q)g.fillRect(x,y,w,1);else{if(q[0]>x)g.fillRect(x,y,min(w,q[0]-x),1);if(q[0]+q[1]<x+w)g.fillRect(max(x,q[0]+q[1]),y,min(w,x+w-q[0]-q[1]),1)}
  g.fillStyle=r[0];if(w>2)g.fillRect(far?x+w-1:x,y,1,1);if(!p)g.fillRect(x,y,w,1);else{if(p[0]>x)g.fillRect(x,y,min(w,p[0]-x),1);if(p[0]+p[1]<x+w-1)g.fillRect(max(x,p[0]+p[1]),y,min(w,x+w-p[0]-p[1]),1)}}
 if(o.s!==undefined)for(let i=0,N=min(9,A/150);i<N;i++){const q=R[floor(rnd(i,o.s,1)*n)],x=q[0]+1+floor(rnd(i,o.s,2)*max(1,q[1]-2)),u=rnd(i,o.s,3);g.fillStyle=u<.55?RUST[0]:u<.8?RUST[2]:r[0];g.fillRect(x,q[2],1,1);if(u<.18)g.fillRect(x,q[2],1,2+(u*20|0))}}
// a giant never goes see-through. When you stand behind it, your outline shows on top of it
function seeMe(L,y){L.push([y,()=>{if(!stood||S.p.over>0)return;g.save();g.globalAlpha=.3;drawRig(stood.x,stood.y+3,stood.V,stood.fr,stood.H,true);g.restore()}])}
// the same for a giant whose pieces find out while they are drawn that one of them covers you
let covered=0;
function peek(L){const T_=[];seeMe(T_,1e6);covered=0;L.push([1e6,()=>{if(covered)T_[0][1]();covered=0}])}
function strokeOf(x0,y0,x1,y1,c,w=1){g.fillStyle=c;const n=max(1,ceil(max(abs(x1-x0),abs(y1-y0))));for(let k=0;k<=n;k++)g.fillRect(round(x0+(x1-x0)*k/n-(w-1)/2),round(y0+(y1-y0)*k/n-(w-1)/2),w,w)}
// a hose or a tendon: dark edge, light along the top
function cord(x0,y0,x1,y1,sag,r,w=3){const n=max(2,ceil(hypot(x1-x0,y1-y0)/1.5)),P=[];for(let k=0;k<=n;k++){const u=k/n;P.push([round(x0+(x1-x0)*u),round(y0+(y1-y0)*u+sin(u*PI)*sag)])}g.fillStyle=LINE;for(const[x,y]of P)g.fillRect(x-(w>>1)-1,y-(w>>1)-1,w+2,w+2);g.fillStyle=r[1];for(const[x,y]of P)g.fillRect(x-(w>>1),y-(w>>1),w,w);g.fillStyle=r[0];P.forEach(([x,y],i)=>{if(i%5<4)g.fillRect(x-(w>>1),y-(w>>1),1,1)})}
function hub(x,y,r,c,bolt=1){x=round(x);y=round(y);g.fillStyle=LINE;for(let j=-r-1;j<=r+1;j++){const w=round(sqrt(max(0,(r+1.4)**2-j*j)));g.fillRect(x-w,y+j,w*2+1,1)}for(let j=-r;j<=r;j++){const w=round(sqrt(max(0,(r+.3)**2-j*j)));g.fillStyle=j<-r*.35?c[0]:j>r*.45?c[2]:c[1];g.fillRect(x-w,y+j,w*2+1,1)}if(bolt){g.fillStyle=LINE;g.fillRect(x-1,y-1,3,3);g.fillStyle=c[0];g.fillRect(x-1,y-1,2,1)}}
// a frame that lies along a limb: at(u, v) = u pixels down it, v pixels off to its side
function alongOf(a,b){const L=hypot(b[0]-a[0],b[1]-a[1])||1,c=(b[0]-a[0])/L,s=(b[1]-a[1])/L;return{L,at:(u,v)=>[a[0]+c*u-s*v,a[1]+s*u+c*v]}}
const plateOn=(F,m,Q,r,o)=>slabOf(Q.map(([u,v])=>F.at(u<=1&&u>=0&&!o?.px?u*F.L:u,v*m)),r,o);
const stripes=(F,m,u0,u1,v0,v1)=>{for(let u=u0;u<u1;u+=6)for(let k=0;k<3;k++){const a=F.at(u+k,v0*m),b=F.at(min(u1,u+k+3),v1*m);strokeOf(...a,...b,k<2?'#1d1c16':'#2a271c')}};
const giantPics=new Map;
// a picture worked out once: draw(w/2, h) is its bottom middle
function giantPic(id,w,h,draw){let c=giantPics.get(id);if(c)return c;if(giantPics.size>160)giantPics.clear();c=mk(w,h);const G=g;g=c.getContext('2d');g.imageSmoothingEnabled=false;g.translate(w>>1,h);try{draw()}finally{g=G}giantPics.set(id,c);return c}

// ---- Gantry Two: a freight crane on four legs. Two eyes, two sets of controls ----
const GLEG={thigh:52,shin:102};
const mirP=P=>P.map(([x,y])=>[-x,y]),pairOf=(P,r,o)=>{slabOf(P,r,{...o,m:-1});slabOf(mirP(P),r,{...o,m:1,s:o?.s===undefined?undefined:o.s+7})}; // P = the left one
// a small bright block, as the machines have at the elbow
const cube=(x,y,n,r=MUST)=>{x=round(x);y=round(y);box(LINE,x-n-1,y-n-1,n*2+2,n*2+2);box(r[1],x-n,y-n,n*2,n*2);box(r[0],x-n,y-n,n*2,1);box(r[0],x-n,y-n,1,n*2);box(r[2],x-n,y+n-1,n*2,1)};
// what a joint shows between two plates
const sinew=(F,m,u0,u1,w,s=0)=>{plateOn(F,1,[[u0,-w],[u1,-w],[u1,w],[u0,w]],SINW,{cut:.7,run:.2});const n=max(1,round((u1-u0)*F.L/4));for(let i=1;i<n;i++){const u=u0+(u1-u0)*i/n;strokeOf(...F.at(F.L*u,-w+1),...F.at(F.L*u,w-1),SINW[2])}};
// one leg. H, K, F = hip, knee and foot on the screen. m = side, q = how whole it still is, back = the far pair
function gantryLeg(H,K,F,m,q,back,s=0,cl=0){const d_=r=>back?deep(r):r,r=d_(GUNM),dk=d_(RAMP.soot),pl=d_(PALE),gd=d_(MUST),T_=alongOf(H,K),A=[F[0],F[1]-13],N=alongOf(K,A);
 // thigh: a bare red root, then one long plate with a groove down it
 plateOn(T_,m,[[0,-6],[1,-5],[1,5],[0,6]],dk);sinew(T_,m,.02,.2,6);cord(...T_.at(4,8*m),...T_.at(T_.L-4,8*m),3,SINW,2);
 plateOn(T_,m,[[.2,-9],[.6,-12],[.93,-8],[.97,4],[.72,9],[.24,8]],r,{s:s+1,cut:.72,run:.35});strokeOf(...T_.at(T_.L*.3,-1*m),...T_.at(T_.L*.84,-2*m),r[3]);
 // shin: thin at the knee, wide and heavy at the bottom, and a pale block that it stamps with
 plateOn(N,1,[[0,-5],[1,-5],[1,5],[0,5]],dk);sinew(N,m,.05,q>.34?.2:.7,5);if(q<=.67)sinew(N,m,.42,.78,6);
 if(q>.34)plateOn(N,m,[[.12,-6],[.2,-9],q>.67?[.68,-15]:[.44,-12],q>.67?[.74,-15]:[.36,-3],q>.67?[.74,14]:[.46,4],q>.67?[.68,14]:[.4,11],[.2,9],[.12,6]],r,{s:s+2,cut:.74,run:.3});
 if(q>.67){strokeOf(...N.at(N.L*.24,-3*m),...N.at(N.L*.66,-5*m),r[3]);strokeOf(...N.at(N.L*.5,-13*m),...N.at(N.L*.5,12*m),r[3]);const[x,y]=N.at(N.L*.36,5*m);box(r[3],x-1,y-1,3,3)}
 // a blade of plate that stands off the back of the shin, and the pale greave over the front of it
 if(q>.34)plateOn(N,m,[[.36,-8],[.44,-22],[.62,-24],[.9,-15]],dk,{s:s+8});
 plateOn(N,m,[[.5,-1],[.72,-14],[.98,-16],[.98,15],[.74,12]],pl,{s:s+3,cut:.8,run:.3});strokeOf(...N.at(N.L*.62,-1*m),...N.at(N.L*.95,-1*m),pl[2]);strokeOf(...N.at(N.L*.9,-14*m),...N.at(N.L*.9,13*m),pl[3]);
 // the knee stands up past the thigh like the shoulder of a small one
 plateOn(alongOf(K,[K[0]+m*13,K[1]-25]),m,[[-.2,-8],[.5,-6],[1,-1],[1,1],[.4,8],[-.2,9]],r,{s:s+4});hub(...K,8,dk,0);cube(K[0],K[1],4,gd);
 // the foot: a block that takes the weight, and three claws
 {const[x,y]=F,w=cl*7,e=cl*5;for(const k of[-1,1])slabOf([[x+k*5,y-10],[x+k*(14-w*.3),y-11],[x+k*(18-w*.6),y-2+e*.4],[x+k*(17-w),y+7+e],[x+k*(14-w),y+7+e],[x+k*(7-w*.3),y-1]],pl,{m:k,cut:.65,run:.1});slabOf([[x-13,y-15],[x+13,y-15],[x+16,y-7],[x+9,y-3],[x-9,y-3],[x-16,y-7]],r,{s:s+5,cut:.7,run:.2});slabOf([[x-5,y-9],[x+5,y-9],[x+5,y+3],[x+1.5,y+9+e*.5],[x-1.5,y+9+e*.5],[x-5,y+3]],pl,{cut:.65,run:.2});box(gd[1],x-10,y-13,20,1)}}
// the stump that is left when a leg comes off
function gantryStump(H,m){const e=[H[0]+m*20,H[1]-9],T_=alongOf(H,e),fl=RAMP.flesh;plateOn(T_,m,[[0,-6],[1,-5],[1,5],[0,6]],RAMP.soot);sinew(T_,m,.3,1,6);cord(...e,e[0]+m*9,e[1]+15,3,fl,3);cord(e[0]-m*3,e[1]+2,e[0]+m*1,e[1]+21,2,RAMP.steel,2);for(let i=0;i<6;i++)box(fl[i%3],e[0]+m*(i%3)*2-1,e[1]-4+i,3,2);plateOn(T_,m,[[0,-8],[.6,-9],[.8,-2],[.62,7],[0,7]],GUNM,{s:3})}
// the hull, from its underside up. d = how much of it has been shot away: 0, 1 or 2
function gantryHull(d,load=3){const M=GUNM,dk=RAMP.soot,st=RAMP.steel,fl=RAMP.flesh;
 // load on its back
 const crate=(x,y,w,h,r,s)=>{slabOf([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],r,{s,cut:.8,run:.25});for(let i=6;i<w-4;i+=7)box(r[3],x+i,y+4,2,h-8);box(LINE,x,y+h-4,w,1);for(const a of[0,w-4]){box(r[0],x+a,y,4,3);box(r[3],x+a,y+3,4,1)}};
 if(load>0)crate(-42,-84,42,29,half(RAMP.rust),21);if(load>1)crate(2,-79,38,24,RAMP.slate,22);if(load>2)crate(-20,-101,34,19,half(RAMP.olive),23);
 cord(-38,-55,34,-55,-31,dk,2);
 // what everything hangs from
 slabOf([[-52,-50],[52,-50],[56,-34],[44,-8],[-44,-8],[-56,-34]],dk);
 for(const m of[-1,1])for(let i=0;i<3;i++)cord(m*(20+i*6),-12,m*(30+i*5),-30,2,i%2?dk:SINW,3);
 // shoulders: two wings that sweep up and out, one plate each, one smaller plate under it
 pairOf([[-92,-88],[-78,-70],[-52,-60],[-26,-56],[-24,-34],[-44,-24],[-70,-34],[-88,-60]],M,{s:11,cut:.62,run:.5});
 pairOf([[-66,-34],[-44,-26],[-30,-30],[-32,-16],[-46,-8],[-60,-16]],M,{s:13,cut:.7});for(const m of[-1,1]){strokeOf(m*84,-68,m*46,-46,M[3]);strokeOf(m*46,-46,m*28,-44,M[3]);box(M[3],m*60-1,-48,3,3);box(M[3],m*38-1,-52,3,3);cube(m*50,-24,3)}
 // the chest: one keel of a plate, ribs cut into it, and a red gap down the middle
 slabOf([[-30,-58],[30,-58],[34,-44],[24,-20],[12,-8],[-12,-8],[-24,-20],[-34,-44]],M,{s:5,cut:.72,run:.4});
 for(let i=0;i<3;i++)for(const m of[-1,1]){const y=-46+i*10,w=25-i*5;strokeOf(m*6,y+3,m*w*.7,y-2,M[3],2);strokeOf(m*w*.7,y-2,m*w,y+4,M[3],2);strokeOf(m*6,y+1,m*w*.7,y-4,M[0])}
 slabOf([[-5,-57],[5,-57],[4,-12],[-4,-12]],SINW,{cut:.6,run:0});for(let y=-52;y<-14;y+=6){box(SINW[3],-4,y,8,1);box(SINW[0],-4,y+1,3,1)}
 slabOf([[-11,-61],[11,-61],[8,-51],[-8,-51]],PALE,{s:9,cut:.7,run:.2});
 // the hips
 slabOf([[-26,-13],[26,-13],[14,4],[-14,4]],M,{s:6});slabOf([[-7,-11],[7,-11],[4,7],[-4,7]],dk);box(MUST[1],-20,-10,9,2);box(MUST[1],11,-10,9,2);
 if(d>0){for(let i=0;i<16;i++){const x=(i%2?1:-1)*(30+rnd(i,5,2)*28),y=-20-rnd(i,6,2)*30;box(LINE,x-1,y-1,5,4);box(fl[i%3],x,y,3,2)}slabOf([[14,-54],[30,-55],[31,-42],[20,-34]],[fl[1],fl[2],fl[3],'#1a0b0a'])}
 if(d>1){slabOf([[-31,-46],[-12,-50],[-10,-24],[-22,-22]],[fl[1],fl[2],fl[3],'#1a0b0a']);for(let i=0;i<4;i++)strokeOf(-28+i*2,-43+i*6,-12,-45+i*6,PALE[1],2)}}
// the head, low between its front legs: a helm with two slits, one for each seat, and two long plates that shut under it. eye = how bright, open = jaw
function gantryCab(eye,open,d,white){const M=GUNM,dk=RAMP.soot,fl=RAMP.flesh,j=round(open*7),k=round(open*9);
 for(let i=-2;i<3;i++)cord(i*5,-44,i*6,-34,0,i%2?dk:SINW,4);
 // inside of the mouth, and the pistons that shut it
 slabOf([[-13,-14],[13,-14],[10,9+j],[-10,9+j]],[fl[2],fl[3],'#240c0b','#140605'],{cut:.6});for(const x of[-6,0,6])strokeOf(x,-10,x*.8,5+j,x?SINW[1]:RAMP.steel[1],2);
 // the helm
 slabOf([[-15,-41],[-8,-47],[8,-47],[15,-41],[20,-26],[17,-9],[-17,-9],[-20,-26]],M,{s:32,cut:.74,run:.3});slabOf([[-10,-38],[10,-38],[11,-12],[-11,-12]],['#0d0d0b','#0d0d0b','#0d0d0b','#0d0d0b']);
 for(const m of[-1,1]){const c=eye>.05?eye>.6?['#ffd9a0','#f08a34']:['#e07a30','#b84f1f']:['#3a1f14','#241510'],x=m<0?-8:2;box(c[1],x,-36,6,22);box(c[0],x+1,-35,3,20);if(eye>.6)box('#fff4dc',x+2,-33,1,14)}
 box(M[0],-1,-38,2,26);slabOf([[-7,-47],[7,-47],[4,-39],[-4,-39]],PALE,{s:33,cut:.7,run:.1});
 // cheeks: they open like shears
 pairOf([[-22-k*.5,-33],[-13-k*.3,-28],[-12-k*.6,-8],[-7-k,10+j],[-10-k,19+j],[-17-k,13+j],[-25-k*.8,-6]],PALE,{s:31,cut:.66,run:.35});for(const m of[-1,1]){strokeOf(m*(20+k*.5),-24,m*(12+k),12+j,PALE[3]);cube(m*(19+k*.4),-27,3)}
 if(d>0)for(let i=0;i<7;i++){const x=-17+rnd(i,7,1)*34,y=-42+rnd(i,8,1)*28;box(LINE,x-1,y-1,4,3);box(fl[i%2],x,y,2,1)}
 if(d>1){strokeOf(-14,-43,-6,-28,LINE);strokeOf(-6,-28,-13,-12,LINE);strokeOf(9,-45,15,-30,LINE)}}
// the mast, thin enough to whip. b = how far its tip is bent over
function gantryMast(x,y,b){let X=x;for(let i=0;i<54;i+=2){X=round(x+b*(i/54)**2);box(LINE,X-1,y-i-2,3,2);box(RAMP.steel[1],X,y-i-2,1,2)}const on=still||clock%1.3<.9;box(LINE,X-3,y-59,7,6);box(on?'#e0492a':'#6a1e12',X-2,y-58,5,4);if(on)box('#ffb199',X-1,y-58,2,1)}
// a picture with one side lower than the other, moved by whole pixels so that nothing gets fuzzy
function rolled(im,x,y,k){const w=im.w,h=im.h,c=w/2,o=u=>round((u+.5-c)*k);let a=0;for(let u=1;u<=w;u++)if(u===w||o(u)!==o(a)){g.drawImage(im,a,0,u-a,h,x+a,y+o(a),u-a,h);a=u}}
// a chain gun on its shoulder. a = where it points
function gantryGun(x,y,a,hot,m){const c=cos(a),s=sin(a),k=max(.35,abs(c)+.25),F=(u,v)=>[x+c*u-s*v*.8,y+s*u*.8+c*v*.8];slabOf([[x-8,y-9],[x+8,y-9],[x+10,y+2],[x+5,y+8],[x-5,y+8],[x-10,y+2]],RAMP.soot);for(const v of[-3,3,0]){strokeOf(...F(4,v),...F(24*k,v),LINE,4);strokeOf(...F(4,v),...F(23*k,v),RAMP.steel[v?2:1],2)}strokeOf(...F(17*k,-4),...F(17*k,4),PALE[2],2);slabOf([[x-7,y-12],[x+7,y-12],[x+9,y-3],[x-9,y-3]],GUNM,{s:8+m,cut:.7});box(MUST[1],x-5,y-5,10,1);if(hot){const t=F(26*k,0);box('#fff3d0',t[0]-3,t[1]-3,6,6);box('#ffb25a',t[0]-1,t[1]-5,2,10)}}

// ===== RULES. The giant itself is one entry in S.E that nothing can hit. Its sections are entries of their own that point back at it by number (own) =====
// Whatever a section takes also comes off the one health bar, so every hit counts. A section that runs out comes off.
const SECT={gleg:{hp:.17,take:.62,bust:.045,plate:.85},gcab:{hp:9,take:1.05,open:1.75,tag:'Head'},ggun:{hp:.07,take:.7,bust:.03},ghull:{hp:9,take:.7,open:1},
 chand:{hp:.1,take:.62,bust:.04},cfore:{hp:.13,take:.62,bust:.05,plate:.85},cface:{hp:9,take:1,open:1.7,tag:'Head'},cheart:{hp:9,take:1,open:1.9,tag:'Heart'},cbody:{hp:9,take:.45},
 rseg:{hp:.06,take:.62,bust:.045,many:.45},rhead:{hp:9,take:1,open:1.75,tag:'Head'}};
const PIECE={gcab:5,gleg:4,ggun:3,ghull:2,cheart:7,cface:6,chand:5,cfore:4,cbody:2,rhead:6,rseg:4}; // which one the cursor means where two of them overlap
// what Counterweight does: a ring of broken floor round you
function ownQuake(p,d){fx.ring(p.x,p.y+4,58,'#d8d2bb');fx.dust(p.x,p.y+4,14);fx.shake(3);circleTiles(p.x,p.y,30,1,1);for(const e of S.E)if(mean(e)&&gapTo(e,p)<56+FOES[e.k].r)hurtFoe(e,d,{from:p,sk:1,kb:90,stun:.3})}
const giantNow=()=>S.E.find(e=>FOES[e.k].giant&&!e.dead),partsOf=G=>S.E.filter(e=>e.own===G.id&&!e.dead),ownerOf=e=>S.E.find(q=>q.id===e.own&&!q.dead);
const inHall=p=>!p.over&&p.x>(AR.x+3.2)*T&&inRoom(AR,p.x/T,p.y/T);
function section(G,k,part,o={}){const e=foe(k,G.x,G.y,G.lvl),h=round(G.mx*SECT[k].hp);Object.assign(e,{id:++S.id,own:G.id,part,hp:h,mx:h,st:'up',dir:PI/2,hi:0,z:0,box:[10,-40,4],...o});S.E.push(e);return e}
// the pause between the boss of the stage and what comes after it
const PAUSE={first:8,back:5,late:2.5};
function giantWait(dt){const p=S.p,k=dbg.boss||ZONES[S.zone].giant;if(!inHall(p)){S.gw=max(S.gw,PAUSE.late);return}const t0=S.gw;S.gw-=dt;
 if(t0<6.2&&floor(t0/.9)!==floor(S.gw/.9)){fx.shake(2.5+(6.2-S.gw)*.7);snd('stomp');for(let i=0;i<7;i++){const x=p.x+rr(-150,150),y=p.y+rr(-80,80);if(!solid(floor(x/T),floor(y/T)))fx.dust(x,y,2)}}
 if(t0>5.8&&S.gw<=5.8&&!S.trg)hear(RADIO[k]||'',7);
 if(S.gw<=0){S.boss=1;setGate(1);dbg.boss='';const G=giantComes(k);if(S.trg)G.hp=round(G.mx*(1-min(.5,.1*S.trg)))}}
// The introduction. The camera leaves you and looks at what has come in, and until it is back nothing can touch you and nothing you press counts. A second try runs through it faster
const unveil=()=>{if(S.boss!==1)return null;const G=giantNow();return G?.st==='enter'?G:null},HURRY=1.7;
// stand where it comes down and you walk out from under it, with your eyes on it
function standBack(G,p){for(const k of['bolt','hit','shot','cast','cut','load','hot','par','dash','kit','use','foc'])want[k]=0;held=held2=false;key.par=0;if(inFocus)focusing(false);if(GIANTS[G.k].back)return GIANTS[G.k].back(G,p);const c=mid(AR),x=p.x-c.x,y=(p.y-c.y)*1.3,d=hypot(x,y);return d>108?[0,0]:d>1?[x/d,y/d/1.3]:[0,1]}
// the light comes on: its name, one frame in black and white and the first beat of its music, all at once
function reveal(G){G.met=1;const[x,y]=GIANTS[G.k].lamp(G);bossIntro(FOES[G.k],S.trg);fx.stop(.17);fx.punch(.07);if(!still)impact={x,y,a:.35,e:G,t:0,im:null}}
function giantComes(k){const c=mid(AR),G=foe(k,c.x,c.y-34,S.tier*HARD.shift+deepOf()*4+5);Object.assign(G,{id:++S.id,dir:PI/2,st:'enter',n:0,ph:0,wait:1.6,open:0});S.E.push(G);GIANTS[k].make(G);return G}
// what a hit on a section is worth. One blow across a whole row of pieces (`many`) counts in full only on the first
function sectSpot(e){const G=ownerOf(e),K=SECT[e.k];if(!G)return null;if(K.tag)return{m:G.open>0?K.open:1,tag:G.open>0?K.tag:''};if(e.stuck)return{m:1.4,tag:'Open'};return K.plate&&e.hp>e.mx*.67?{m:K.plate}:null}
function sectionHurt(e,d,o){const G=ownerOf(e),K=SECT[e.k];if(!G||G.st==='open')return;if(K.hp<1)d=max(0,d+min(0,e.hp));else e.hp=e.mx;const again=o.z===undefined&&G.tp!==e.id&&mine-G.tk<(K.many?.1:1e-9);if(!again){G.tk=mine;G.tp=e.id}else if(K.many)e.hp+=d*(1-K.many);G.hp-=dulled(G,d*K.take*(again?.35:1));G.hc=S.time;const q=e.hp/e.mx,s=q>.67?0:q>.34?1:2;
 if(s>(e.crk||0)&&e.hp>0&&K.hp<1){e.crk=s;GIANTS[G.k].crack?.(G,e)}
 if(e.hp<=0&&!e.dead){e.dead=1;G.hp-=G.mx*(K.bust||0);GIANTS[G.k].bust(G,e,o)}
 if(G.hp<=0)giantOpens(G)}
// nothing left in it. It comes down for good, its chest falls open, and it lies there until you take its heart (HEART in sim.js)
function giantOpens(G){G.hp=0;G.st='open';G.tm=8.5;G.lay=0;heartT=0;G.n=0;G.open=1;S.shots=S.shots.filter(s=>!s.foe);S.marks=[];quakes=[];backs=[];GIANTS[G.k].opens(G);fx.slow(1);fx.stop(.2);fx.shake(12);fx.punch(.06);snd('boom');scream(.5,1,2)}
function giantDies(G){const p=S.p,x=G.x,y=G.y;S.props=S.props.filter(o=>o.k!=='core');GIANTS[G.k].burst(G);for(const e of partsOf(G))e.dead=1;kill(G,{from:p})}
function giantStep(G,dt,pw){G.gl=(G.gl||0)-dt;G.vx=G.vy=0;gOld=[G.id,GIANTS[G.k].vec(G)];quakeStep(dt);if(G.st==='open'&&(G.lay=(G.lay||0)+dt)<HEART.wait)G.tm=max(G.tm,1.5);if(!G.dead&&(!dbg.freeze||G.st==='open'))GIANTS[G.k].step(G,dt,pw,quarry(G))}
// A shock that runs out across the floor. Dodge through it, be off the ground, or parry it: that breaks a hole in it, and the piece you caught runs back to where it came from (backs)
let quakes=[],backs=[],gOld=null;
const HITBACK={v:1.7,far:300,w:.6,giant:4,small:4}; // how much faster it goes back, how far, how wide to each side, and what it does to a giant and to anything else
const quake=(x,y,v,R,d)=>quakes.push({x,y,r:14,v,R,d,hit:0});
// the way from one spot on the floor to another. The floor is seen at an angle, so a wave is flatter than it is wide
const along_=(x,y,X,Y)=>[hypot(X-x,(Y-y)/.8),atan2((Y-y)/.8,X-x)];
function quakeStep(dt){const p=S.p;quakes=quakes.filter(q=>{q.r+=q.v*dt;const[D_,a]=along_(q.x,q.y,p.x,p.y),t=(D_-8-q.r)/q.v;
  if(!q.hit&&!q.cue&&!p.over&&t>0&&t<CUE.lead&&D_<q.R){q.cue=CUE.lead;q.ca=a;snd('cue')}if(q.cue>0)q.cue=max(.001,q.cue-dt);
  if(!q.hit&&!p.over&&abs(D_-q.r)<8){q.hit=1;if(p.dash>0||p.jump>0||p.inv_t>.3);else if(parryOpen()&&facingIt(q.x,q.y))sendBack(q,a);else hurtHero(q.d*(1-.4*q.r/q.R),q.x,q.y,0,null,1)}
  if(random()<dt*70)churnUp(q,random()*6.3);return q.r<q.R});
 backs=backs.filter(q=>{q.r+=q.v*dt;for(let k=0;k<3;k++)if(random()<dt*40)churnUp(q,q.a+rr(-q.w,q.w));backHits(q);return q.r<q.R&&q.w>.05})}
// what a wave throws up as it goes
function churnUp(q,a){if(inGap(q,a))return;const x=q.x+cos(a)*q.r,y=q.y+sin(a)*q.r*.8;if(!solid(floor(x/T),floor(y/T))&&!(S.pit&&y<pitY()+lipOf(x)+2))parts.push({x,y,z:1,vx:cos(a)*30,vy:sin(a)*24,vz:rr(40,90),c:pick(ZONES[S.zone].rock),s:random()<.4?3:2})}
const inGap=(q,a)=>q.w?abs(angDiff(a,q.a))>q.w:q.ga!==undefined&&abs(angDiff(a,q.ga))<HITBACK.w*.9;
function sendBack(q,a){const p=S.p;caught(q.x,q.y,null,'blow');q.ga=a;q.cue=0;fx.num(p.x,p.y-46,'Sent back','#e9e6d8');backs.push({x:p.x,y:p.y,r:10,v:q.v*HITBACK.v,R:HITBACK.far,a:a+PI,w:HITBACK.w,got:[]});fx.dust(p.x,p.y+4,8)}
// it hits each thing it runs into once, and stops at the first piece of a giant. What stands on the floor comes first, what hangs above it only if nothing does
function backHits(q){const p=S.p,on=e=>{if(!aimable(e)||q.got.includes(e.id)||FOES[e.k].giant)return false;const[d,a]=along_(q.x,q.y,e.x,e.y);return d-(FOES[e.k].foot?.[0]||FOES[e.k].r)<q.r&&d+20>q.r&&abs(angDiff(a,q.a))<q.w+.12},l=S.E.filter(on);if(!l.length)return;
 for(const e of l)if(!FOES[e.k].piece){q.got.push(e.id);hurtFoe(e,D.dmg*(p.pow||1)*(FOES[e.k].boss?HITBACK.giant:HITBACK.small),{from:p,sk:1,kb:120,stun:.5})}
 const o=l.filter(e=>FOES[e.k].piece).sort((a,b)=>!!a.hi-!!b.hi||gapTo(a,p)-gapTo(b,p))[0];if(o){hurtFoe(o,D.dmg*(p.pow||1)*HITBACK.giant,{from:p,sk:1,stun:.3});fx.shake(5);fx.stop(.05);fx.dust(o.x,o.y+4,10);fx.sparks(o.x,o.y-8,-PI/2,8);snd('slam');q.w=0}}
function drawQuakes(){for(const q of quakes)drawWave(q,(1-(q.r/q.R)**2)*.9,ZONES[S.zone].rock[1],'#b9b19a');for(const q of backs)drawWave(q,1-(q.r/q.R)**3,'#d9a45c','#ffeec2');
 for(const q of quakes)if(q.cue>.001&&!q.hit)glints.push([q.x+cos(q.ca)*q.r,q.y+sin(q.ca)*q.r*.8-6,q.cue,1])}
function drawWave(q,al,c1,c2){const u=q.r/q.R,n=ceil(q.r*.9);for(let i=0;i<n;i++){const a=i/n*PI*2+q.x;if(inGap(q,a))continue;const b=rnd(i,7,q.x|0),x=q.x+cos(a)*q.r,y=q.y+sin(a)*q.r*.8,h=(2+b*6)*(1-u*.7);if(solid(floor(x/T),floor(y/T))||S.pit&&y<pitY()+lipOf(x)+2)continue;g.globalAlpha=al;box(INK,x-2,y-h-1,5,h+3);box(b<.5?c1:c2,x-1,y-h,3,h);g.globalAlpha=1}}
// corners round the piece you aim at. They burn while a hit there counts for more
function pieceMark(){const L=paused||cut||rip||S.p.over?null:aimLock(),e=L?.e;if(!e||!FOES[e.k].piece)return;const G=ownerOf(e);if(!G||G.st==='open'||G.st==='enter')return;const hot=e.stuck||SECT[e.k].tag&&G.open>0,[w,a,b]=e.box,x=round(e.x),W_=w+(hot?2+(floor(clock*7)&1):3),y0=round(e.y+a)-1,y1=round(e.y+b)+1,c=hot?'#ff9a4a':'#d9c9a0';
 for(const i of[-1,1])for(const j of[0,1]){const X=x+i*W_,Y=j?y1:y0,s=j?-1:1;box(INK,X-(i>0?4:1),Y-1,6,3);box(INK,X-1,Y-(j?4:1),3,6);box(c,X-(i>0?3:0),Y,4,1);box(c,X,Y-(j?3:0),1,4)}}
let highT=-9;
function tooHigh(){const L=aimLock(),p=S.p;if(!L?.e.hi||!FOES[L.e.k].piece||gapTo(L.e,p)>64||abs(mine-highT)<2.5)return;highT=mine;fx.num(p.x,p.y-46,'Too high','#d8a08a')}
// the pose between two ticks
const gMix=(G,v)=>{const k=freeze>0||cut?1:clamp(since()*60,0,1),o=gOld&&gOld[0]===G.id&&gOld[1].length===v.length?gOld[1]:v;return v.map((a,i)=>abs(a-o[i])>40?a:mix(o[i],a,k))};
// two bones between a joint and a foot, bent upward
function kneeOf(H,F,t,s){const dx=F[0]-H[0],dy=F[1]-H[1],D_=hypot(dx,dy)||1,dz=F[2]-H[2],L=clamp(hypot(D_,dz),abs(s-t)+2,s+t-1),a=Math.acos(clamp((t*t+L*L-s*s)/(2*t*L),-1,1)),b=atan2(dz,D_)+a;return[H[0]+dx/D_*cos(b)*t,H[1]+dy/D_*cos(b)*t,H[2]+sin(b)*t]}
const swat=(G,p,d,hits)=>{const me=S.p;if(p.fake&&hits(p))meet(p,d,G);return!me.over&&!(me.jump>0)&&hits(me)?meet(me,d,G)||'h':''};
// air pushed out over the floor in every direction: grit in front, dust behind it
function gust(x,y,n){for(let i=0;i<n;i++){const a=i/n*6.283+rr(-.05,.05),v=rr(150,330),X=x+cos(a)*rr(26,44),Y=y+sin(a)*rr(14,26);parts.push({x:X,y:Y,z:rr(1,5),vx:cos(a)*v,vy:sin(a)*v*.75,vz:rr(10,70),c:pick(ZONES[S.zone].rock),s:random()<.3?3:2});if(i%2)puffs.push({x:X,y:Y,vx:cos(a)*v*.55,vy:sin(a)*v*.4,t:0,l:rr(.35,.8),r:rr(2,6),c:ZONES[S.zone].rock[1],lo:true})}}
const flat_=q=>[q[0],q[1]-q[2]]; // where a point in the room is on the screen

// ===== GANTRY TWO =====
const GAN={home:[[-88,27],[88,27],[-76,-31],[76,-31]],hip:[[-42,10],[42,10],[-36,-14],[36,-14]],stand:56,low:8,v:30,far:15,gait:.5,down:4.8,rise:1,reach:116,
 stomp:{v:185,up:72,raise:.68,hold:.32,fall:.1,stuck:1,r:21},drop:{rise:.95,fall:.13,lie:2.6,rx:58,ry:28},sweep:{back:.85,go:.4,R:80,gap:.42},toss:{dip:.8,buck:.17,fly:.9,r:26},
 guns:{spin:.75,T:1.7,gap:.12},bite:{back:.66,go:.13,rest:.9},heave:{dip:.66,up:.4,fall:.16,rx:60,ry:36,lie:1.8},hop:{T:.46,v:135,up:26,n:6,lie:2.2}};
const legSide=i=>i&1?1:-1,oval=(x,y,rx,ry,c,fill)=>{if(fill){g.fillStyle=c;for(let j=-round(ry);j<=ry;j++){const w=rx*sqrt(max(0,1-(j/ry)**2));g.fillRect(round(x-w),round(y+j),round(w*2),1)}return}const n=ceil((rx+ry)*2.4);for(let i=0;i<n;i++){const a=i/n*PI*2;box(c,x+cos(a)*rx,y+sin(a)*ry,1,1)}};
const inOval=(p,x,y,rx,ry)=>((p.x-x)/rx)**2+((p.y-y)/ry)**2<1;
const GIANTS={gantry:{
make(G){Object.assign(G,{on:[1,1,1,1],F:GAN.home.map(([a,b])=>[G.x+a,G.y+b,300]),P:[0,0,0,0],h:340,vh:0,lean:0,cab:[0,24,4],ux:0,uy:0,hk:[0,10,0],load:3,jaw:0,ga:[PI/2,PI/2],eye:0,stk:-1,el:'',at:0});
 for(let i=0;i<4;i++)section(G,'gleg',i);section(G,'gcab',0);section(G,'ggun',0);section(G,'ggun',1);section(G,'ghull',0);this.place(G)},
vec:G=>[G.h,G.lean,...G.cab,G.jaw,G.eye,...G.hk,...G.ga,...G.F.flat(),G.roll||0,G.bend||0],
place(G){for(const e of partsOf(G)){const i=e.part;if(e.k==='gleg'){const F=G.F[i];e.x=F[0];e.y=F[1];e.z=F[2];e.hi=F[2]>24?1:0;e.box=[11,-60-F[2],5-F[2]];e.stuck=G.stk===i?1:0}
 else if(e.k==='gcab'){const z=G.h+G.cab[2];e.x=G.x+G.lean+G.cab[0];e.y=G.y+G.cab[1];e.z=z;e.hi=z>36?1:0;e.box=[22,-z-43,-z+18]}
 else if(e.k==='ggun'){const z=G.h+46;e.x=G.x+G.lean+(i?52:-52);e.y=G.y-2;e.z=z;e.hi=z>58?1:0;e.box=[11,-z-11,-z+9]}
 else{e.x=G.x+G.lean;e.y=G.y+2;e.z=G.h+26;e.hi=G.h>26?1:0;e.box=[50,-G.h-52,-G.h+4]}}},
legs:G=>G.on[0]+G.on[1]+G.on[2]+G.on[3],
calm(G,t){const n=this.legs(G);G.st=n>2?'walk':n?'crawl':'flop';G.wait=t??rr(1.6,2.3)-.3*(G.ph||0);G.n=0;G.stk=-1;G.tm=0},
goto(G,s,t,o){G.st=s;G.n=0;G.tm=t;Object.assign(G,o)},
// height, neck and jaw drift to where the pose wants them
pose(G,dt,h,cab,jaw=0,k=9){G.vh+=((h-G.h)*k*k*.9-G.vh*k*1.35)*dt;G.h+=G.vh*dt;if(G.h<GAN.low-2){G.h=GAN.low-2;G.vh*=-.3}const q=min(1,dt*k);G.cab=G.cab.map((v,i)=>v+(cab[i]-v)*q);G.jaw+=(jaw-G.jaw)*min(1,dt*16)},
weigh(G,dt){let w=0;for(let i=0;i<4;i++){const s=legSide(i);if(!G.on[i])w+=s*.03;else if(G.h>30)w+=s*.055*clamp(G.F[i][2]/22,0,1)*(i>1?.7:1)}if(G.st==='enter')w=0;const k=G.roll||0;G.vr=(G.vr||0)+((clamp(w+(G.lean||0)*.004,-.11,.11)-k)*70-(G.vr||0)*7.5)*dt;G.roll=clamp(k+G.vr*dt,-.13,.13);
 const b=G.bend||0,X=G.x+G.lean,v=clamp((X-(G.ox??X))/dt,-90,90);G.ox=X;G.vb=(G.vb||0)+((-v*.09-b)*110-(G.vb||0)*4.5)*dt;G.bend=clamp(b+G.vb*dt,-15,15)},
hang(G,p){return[clamp((p.x-G.x)*.13,-10,10)-clamp(G.ux*.1,-4,4)+(G.roll||0)*30,24,4-sin(G.at*1.7-.9)*1.6]},
floorCab(G,p){return[clamp((p.x-G.x)*.1,-9,9),38,9]},
// one foot sets off for a spot on the floor
stride(G,i,x,y,T_,up){const F=G.F[i];G.P[i]={x0:F[0],y0:F[1],z0:F[2],x1:x,y1:y,t:0,T:T_,up}},
land(G,i,pw,big){const F=G.F[i],p=S.p,near=clamp(1.3-hypot(p.x-F[0],p.y-F[1])/230,.2,1);F[2]=0;G.vh-=big?46:17;G.vr=(G.vr||0)+legSide(i)*(big?-.5:-.17);G.vb=(G.vb||0)+legSide(i)*(big?90:26);circleTiles(F[0],F[1],big?19:13,99);fx.dust(F[0],F[1]+3,big?22:7);snd(big?'boom':'stomp',near);if(big)snd('slam',near);fx.shake((big?10:3.4)*near);if(big){fx.crater(F[0],F[1],20);fx.stop(.045);fx.bits(F[0],F[1],ZONES[S.zone].rock,16)}
 const r=big?GAN.stomp.r:12;if(!p.over&&!(p.jump>0)&&hypot(p.x-F[0],(p.y-F[1])*1.15)<r+3)hurtHero(pw*(big?1.3:.6),F[0],F[1],0,null,1)},
// the feet that hang behind take a step, never two on the same side at once
gait(G,dt,pw,lx=0,ly=0){const K=GAN,w=G.h<30?1.12:1;for(let i=0;i<4;i++){const q=G.P[i];if(!q)continue;const F=G.F[i];q.t+=dt;const u=min(1,q.t/q.T),e=ease(min(1,u*1.18),0,1);F[0]=mix(q.x0,q.x1,e);F[1]=mix(q.y0,q.y1,e);F[2]=(u<.42?sin(u/.42*PI/2):1-((u-.42)/.58)**2.6)*q.up+q.z0*(1-u);if(u>=1){G.P[i]=0;this.land(G,i,pw)}}
 const air=[0,1,2,3].filter(i=>G.P[i]);if(air.length>1||air.length&&G.P[air[0]].t<G.P[air[0]].T*.5)return;let b=-1,m=K.far;for(let i=0;i<4;i++){if(!G.on[i]||G.P[i]||i===G.leg&&G.st==='stomp'||air.length&&i!==3-air[0])continue;const[x,y]=this.homeOf(G,i,w),d=hypot(G.F[i][0]-x,G.F[i][1]-y);if(d>m){m=d;b=i}}
 if(b>=0){const[x,y]=this.homeOf(G,b,w);this.stride(G,b,clamp(x+lx,(AR.x+1)*T+12,(AR.x+AR.w-1)*T-12),clamp(y+ly,(AR.y+1)*T+10,(AR.y+AR.h-1)*T-10),K.gait/(1+G.ph*.12),G.h<30?14:26)}},
homeOf:(G,i,w=1)=>[G.x+GAN.home[i][0]*w,G.y+GAN.home[i][1]*w],
glide(G,dt,x,y,v){const d=hypot(x-G.x,y-G.y),k=min(1,dt*2.6),q=d>7?min(v,d*1.6):0;G.ux+=((d?(x-G.x)/d:0)*q-G.ux)*k;G.uy+=((d?(y-G.y)/d:0)*q-G.uy)*k;G.x=clamp(G.x+G.ux*dt,(AR.x+1)*T+100,(AR.x+AR.w-1)*T-100);G.y=clamp(G.y+G.uy*dt,(AR.y+1)*T+46,(AR.y+AR.h-1)*T-44)},
warnAt(G,x,y,z,ok){G.gx=[x,y,z];warn(G,ok)},
step(G,dt,pw,p=S.p){const K=GAN,me=S.p,n=this.legs(G),sp=[1,1.12,1.25][G.ph],dx=p.x-G.x,dy=p.y-G.y,c={p,n,sp,dx,dy,d:hypot(dx,dy)};G.tm-=dt*sp;G.wait-=dt*sp;G.open=max(0,G.open-dt);G.at+=dt*(G.st==='enter'&&S.trg?HURRY:1);
 this[G.st](G,dt,pw,c);this.weigh(G,dt);this.place(G);if(G.dead)return;
 // nothing stands inside its feet, or inside the hull while that is on the floor
 if(!me.over){for(let i=0;i<4;i++)if(G.on[i]&&G.F[i][2]<18){const F=G.F[i],a=me.x-F[0],b=me.y-F[1],q=hypot(a,b);if(q<13&&q>.01)move(me,a/q*(13-q),b/q*(13-q),4.5)}if(G.h<24&&G.st!=='enter'){const a=(me.x-G.x)/54,b=(me.y-G.y-2)/21,q=hypot(a,b);if(q<1&&q>.01)move(me,a/q*(1-q)*54*.4,b/q*(1-q)*21*.4,4.5)}}
 if(G.hp<G.mx*.5&&random()<dt*9)fx.smoke(G.x+rr(-40,40),G.y-G.h-rr(20,60));if(random()<dt*(4-n)*7)fx.blood(G.x+rr(-44,44),G.y+rr(-6,10),random()*6,1,G.h+rr(6,30))},
turnUp(G){if(G.ph<2&&G.hp<G.mx*[.66,.33][G.ph]){G.ph++;this.goto(G,'roar',.5);return true}return false},
// four feet out of the dark, then the rest of it
enter(G,dt,pw,{p}){const t=G.at,K=GAN,when=[.95,1.65,1.2,1.9];G.h=t<.95?mix(340,112,pow2(min(1,t/.95))):t<2.1?112:mix(112,K.stand,ease(min(1,(t-2.1)/.75),0,1));G.vh=0;G.cab=[0,24,4];
 for(let i=0;i<4;i++){const F=G.F[i],w=when[i],up=max(0,G.h-48);if(t<w-.12)F[2]=up;else if(F[2]>0){F[2]=max(0,up*(w-t)/.12);if(t>=w){this.land(G,i,pw,1);G.far=(G.far||1)+.055}}}
 if(t>3&&!G.eye){G.eye=1;G.jaw=1;reveal(G);snd('growl');scream(.55,1,1);fx.shake(5)}if(t>3)G.jaw=max(0,1-(t-3)*1.2);if(t>4.8)this.calm(G,.7)},
walk(G,dt,pw,{p,n,sp,dx,dy,d}){const K=GAN;this.pose(G,dt,n>3?K.stand+sin(G.at*1.7)*1.5:50+sin(G.at*2.3)*3,this.hang(G,p));G.lean+=(clamp(G.ux*.12,-5,5)-G.lean)*dt*4;this.glide(G,dt,p.x,p.y-66,K.v*sp*(d>150?1.6:1));this.gait(G,dt,pw,G.ux*.35,G.uy*.35);
 if(this.turnUp(G)||G.wait>0||G.P.some(q=>q)||p.over)return;const under=abs(dx)<46&&dy>-26&&dy<34,guns=G.ph>0&&partsOf(G).some(e=>e.k==='ggun');
 this.choose(G,p,under?['drop','drop','stomp']:dy<-22?['stomp']:d<112?['stomp','stomp','sweep','sweep']:['stomp',...(G.load?['toss','toss']:['stomp']),...(guns?['guns','guns']:[])])},
choose(G,p,l){let m,k=0;do m=pick(l);while(m===G.last&&++k<4);G.last=m;const K=GAN;
 if(m==='stomp'){this.aimLeg(G,p);this.goto(G,'stomp',K.stomp.raise,{left:G.ph})}
 else if(m==='drop')this.goto(G,'drop',K.drop.rise);
 else if(m==='sweep')this.goto(G,'sweep',K.sweep.back,{sd:p.x>G.x?1:-1,left:G.ph?1:0,hot:0});
 else if(m==='toss')this.goto(G,'toss',K.toss.dip,{tx:p.x,ty:p.y});
 else if(m==='guns')this.goto(G,'guns',K.guns.spin,{fire:0});
 else if(m==='bite')this.goto(G,'bite',K.bite.back,{});
 else if(m==='heave')this.goto(G,'heave',K.heave.dip,{});
 else if(m==='hop')this.goto(G,'hop',.6,{left:K.hop.n+G.ph,ba:atan2(p.y-G.y,p.x-G.x),up:0});snd('servo')},
aimLeg(G,p){let b=-1,m=1e9;for(let i=0;i<4;i++)if(G.on[i]){const[x,y]=this.homeOf(G,i),d=hypot(p.x-x,p.y-y)+(i===G.leg?34:0)+(i>1&&p.y>G.y-14?70:0);if(d<m){m=d;b=i}}G.leg=b},
stomp(G,dt,pw,{p,sp}){const K=GAN.stomp,i=G.leg,F=G.F[i],s=legSide(i);this.pose(G,dt,G.n===3?46:58,this.hang(G,p));G.lean+=((G.n<2?-s*6:s*5)-G.lean)*dt*6;
 if(!G.on[i]){this.calm(G);return}
 if(G.n<2){const u=G.n?1:1-max(0,G.tm)/K.raise;F[2]=K.up*ease(min(1,u*1.3),0,1)+(G.n?4:0);if(!G.n){const a=atan2(p.y-F[1],p.x-F[0]),m=min(hypot(p.x-F[0],p.y-F[1]),K.v*dt*sp*min(1,u*2.2)),hx=G.x+GAN.hip[i][0],hy=G.y+GAN.hip[i][1];let x=F[0]+cos(a)*m,y=F[1]+sin(a)*m;const q=hypot(x-hx,y-hy);if(q>GAN.reach){x=hx+(x-hx)/q*GAN.reach;y=hy+(y-hy)/q*GAN.reach}F[0]=x;F[1]=y}
  if(G.tm<=0){if(!G.n){G.n=1;G.tm=K.hold;this.warnAt(G,F[0],F[1],K.up,0)}else{G.n=2;G.tm=K.fall}}return}
 if(G.n===2){F[2]=max(0,K.up*max(0,G.tm)/K.fall);if(G.tm<=0){this.land(G,i,pw,1);quake(F[0],F[1],150,88+G.ph*18,pw*.8);G.n=3;G.stk=i;G.tm=K.stuck*(G.left>0?.55:1.15)}return}
 F[2]=G.tm<.25?rr(0,2):0;if(G.tm<=0){G.stk=-1;if(G.left-->0){this.aimLeg(G,p);G.n=0;G.tm=K.raise*.85}else this.calm(G)}},
drop(G,dt,pw,{p,n}){const K=GAN.drop;this.gait(G,dt,pw);if(G.n===0){this.pose(G,dt,72,this.hang(G,p),0,6);G.lean=sin(G.at*50)*(1-max(0,G.tm)/K.rise)*1.6;if(random()<dt*30)fx.dust(G.x+rr(-50,50),G.y+rr(-20,24),1);if(G.tm<.34&&!G.w1){G.w1=1;this.warnAt(G,G.x,G.y+20,G.h,0)}if(G.tm<=0){G.w1=0;G.n=1;G.tm=K.fall}}
 else if(G.n===1){G.h=max(GAN.low,mix(GAN.low,72,max(0,G.tm)/K.fall));G.vh=0;G.cab[1]=36;G.cab[2]=9;if(G.tm<=0)this.flat(G,pw,K,2,K.lie)}
 else if(G.n===2){this.pose(G,dt,GAN.low,this.floorCab(G,p),.25+.2*sin(G.at*5));if(G.tm<=0){G.n=3;G.tm=.8;snd('servo')}}else{this.pose(G,dt,GAN.stand,this.hang(G,p),0,6);if(G.tm<=0)this.calm(G)}},
// the hull meets the floor
flat(G,pw,K,n,lie){const p=S.p;G.h=GAN.low;G.vh=40;G.n=n;G.tm=lie;G.open=lie+.1;G.lean=0;fx.shake(12);fx.stop(.07);fx.punch(.035);snd('boom');snd('slam');fx.crater(G.x,G.y+6,34);for(const k of[-1,0,1])fx.dust(G.x+k*40,G.y+14,14);fx.bits(G.x,G.y+10,ZONES[S.zone].rock,24);circleTiles(G.x-26,G.y+4,22,99);circleTiles(G.x+26,G.y+4,22,99);
 if(!p.over&&!(p.jump>0)){if(inOval(p,G.x,G.y+6,K.rx,K.ry))hurtHero(pw*1.7,G.x,G.y,0,null,1);const a=atan2(p.y-G.y,p.x-G.x);if(hypot(p.x-G.x,p.y-G.y)<96){p.vx+=cos(a)*190;p.vy+=sin(a)*190}}},
hookAt:(G,a,R)=>[G.x+cos(a)*R,G.y+16+sin(a)*R*.8],
sweep(G,dt,pw,{p,sp}){const K=GAN.sweep,wide=PI/2+.35,a0=PI/2+G.sd*wide,a1=PI/2-G.sd*wide;this.pose(G,dt,46,this.hang(G,p));this.gait(G,dt,pw);
 if(G.n===0){const u=ease(1-max(0,G.tm)/K.back,0,.7),[x,y]=this.hookAt(G,a0,K.R*u);G.hk=[x-G.x,y-G.y,mix(-6,12-G.h,u)];G.a=a0;G.lean+=(G.sd*-5-G.lean)*dt*5;if(G.tm<CUE.lead&&!G.hot){G.hot=1;this.warnAt(G,x,y,12,1)}if(G.tm<=0){G.n=1;G.tm=K.go;G.hot=0;snd('whoosh')}}
 else if(G.n===1){const u=1-max(0,G.tm)/K.go,a=mix(a0,a1,ease(u,0,1)),o=G.a,[x,y]=this.hookAt(G,a,K.R);G.a=a;G.hk=[x-G.x,y-G.y,10-G.h];const hits=q=>{const ap=atan2((q.y-G.y-16)/.8,q.x-G.x),rp=hypot(q.x-G.x,(q.y-G.y-16)/.8),d0=angDiff(ap,o)*-G.sd,d1=angDiff(ap,a)*-G.sd;return d0>-.15&&d1<.2&&abs(d0)<1.4&&rp>14&&rp<K.R+10};G.at_=[x,y];if(random()<dt*60)fx.sparks(x,y,a-G.sd*1.5,1);
  if(!G.hot){const r=swat(G,p,pw*1.2,hits);if(r){G.hot=1;if(r==='p')return}}if(G.tm<=0){G.hot=0;if(G.left-->0){G.n=2;G.tm=K.gap}else{G.n=3;G.tm=.5}}}
 else if(G.n===2){if(G.tm<CUE.lead&&!G.hot){G.hot=1;this.warnAt(G,G.x+G.hk[0],G.y+G.hk[1],12,1)}if(G.tm<=0){G.sd=-G.sd;G.n=1;G.tm=K.go;G.hot=0;G.a=PI/2+G.sd*wide;snd('whoosh')}}
 else{G.hk=G.hk.map((v,i)=>v+([0,10,0][i]-v)*min(1,dt*8));if(G.tm<=0){G.hk=[0,10,0];this.calm(G)}}},
toss(G,dt,pw,{p,n}){const K=GAN.toss,lo=n<3;this.gait(G,dt,pw);if(G.n===0){this.pose(G,dt,lo?GAN.low:38,lo?this.floorCab(G,p):this.hang(G,p),0,7);if(G.tm>.24){G.tx=p.x+(p.ux||0)*.4;G.ty=p.y+(p.uy||0)*.4}if(G.tm<=0){G.n=1;G.tm=K.buck;this.warnAt(G,G.x,G.y,G.h+70,0);snd('thump')}}
 else if(G.n===1){G.h=mix(lo?30:70,lo?GAN.low:38,max(0,G.tm)/K.buck);G.vh=0;if(G.tm<=0){G.n=2;G.tm=.9;const s=[-21,21,-3][--G.load]||0;S.marks.push({x:clamp(G.tx,(AR.x+2)*T,(AR.x+AR.w-2)*T),y:clamp(G.ty,(AR.y+2)*T,(AR.y+AR.h-2)*T),r:K.r,t:K.fly,t0:K.fly,d:pw*1.4,toss:G.load+1,b:3,sx:G.x+s,sy:G.y-G.h-64});snd('boom');fx.shake(5)}}
 else{this.pose(G,dt,lo?GAN.low:GAN.stand,lo?this.floorCab(G,p):this.hang(G,p));const m=S.marks.find(m=>m.toss&&!m.w&&m.t<CUE.lead+.05);if(m){m.w=1;this.warnAt(G,m.x,m.y,34,0)}if(G.tm<=0)this.calm(G)}},
guns(G,dt,pw,{p,n,sp}){const K=GAN.guns,lo=n<3,l=partsOf(G).filter(e=>e.k==='ggun');this.gait(G,dt,pw);this.pose(G,dt,lo?GAN.low:GAN.stand-6,lo?this.floorCab(G,p):this.hang(G,p));if(!l.length){this.calm(G);return}
 for(const e of l){const a=atan2(p.y-e.y,p.x-e.x),q=angDiff(a,G.ga[e.part]);G.ga[e.part]+=clamp(q,-(G.n?1.15:4)*dt*sp,(G.n?1.15:4)*dt*sp)}
 if(G.n===0){if(G.tm<=0){G.n=1;G.tm=K.T;G.fire=0;this.warnAt(G,G.x,G.y,G.h+50,1)}return}
 G.fire-=dt*sp;if(G.fire<=0){G.fire=K.gap;G.sh=(G.sh||0)+1;const e=l[G.sh%l.length],a=G.ga[e.part]+rr(-.05,.05),x=e.x+cos(a)*16,y=e.y+sin(a)*12;shot(x,y,a,215,pw*.55,1,{life:2,ghost:.12,b:.5,r:3});const s=S.shots[S.shots.length-1];s.D=max(40,hypot(p.x-x,p.y-y)*.8);s.n=0;s.z1=GUNZ;s.zf=s.z=e.z;G.hot=e.part+1;fx.muzzle(x+cos(a)*8,y-e.z+sin(a)*6,a,0);snd('rifle')}else if(G.fire<K.gap*.5)G.hot=0;if(G.tm<=0){G.hot=0;this.calm(G)}},
roar(G,dt,pw,{n}){const p=S.p;const lo=n<3;this.pose(G,dt,G.n?lo?18:64:lo?GAN.low:42,lo?this.floorCab(G,p):[0,28,G.n?0:-4],G.n?1:0);if(!G.n){if(G.tm<=0){G.n=1;G.tm=1.1;G.eye=1.6;scream(.5,1,2);fx.shake(9);gust(G.x,G.y+14,90);const a=atan2(p.y-G.y,p.x-G.x);p.vx+=cos(a)*260;p.vy+=sin(a)*260;toast(G.ph>1?'It has stopped counting its steps':'It has stopped being careful','boss')}}
 else{G.lean=sin(G.at*70)*1.5;if(random()<dt*20)fx.dust(G.x+rr(-60,60),G.y+rr(-20,30),2);if(G.tm<=0){G.lean=0;this.calm(G,.5)}}},
// a leg is gone and the whole thing comes down
down(G,dt,pw,{p,n}){if(G.n===0){G.h=max(GAN.low,G.h-G.vh*dt);G.vh+=dt*520;G.lean+=(G.fs*9-G.lean)*dt*6;G.jaw=1;if(G.h<=GAN.low){this.flat(G,pw*.6,{rx:46,ry:22},1,GAN.down);G.lean=G.fs*8}this.gait(G,dt,pw)}
 else if(G.n===1){this.pose(G,dt,GAN.low+(random()<.04?3:0),[G.fs*6,40,9],.35+.25*sin(G.at*4));G.eye=.5+.4*sin(G.at*13);if(G.tm<=0){G.eye=1;G.lean=0;if(n>2){G.n=2;G.tm=GAN.rise;snd('servo');snd('growl')}else this.calm(G,.6)}}
 else{this.pose(G,dt,50,this.hang(G,p),0,5);this.gait(G,dt,pw);if(G.tm<=0)this.calm(G,.6)}},
daze(G,dt,pw,{p,n}){this.pose(G,dt,n<3?GAN.low:14,[sin(G.at*3)*8,38,9],.5);G.hk=G.hk.map((v,i)=>v+([0,10,0][i]-v)*min(1,dt*10));G.eye=.35+.3*sin(G.at*20);if(G.tm<=0){G.eye=1;this.calm(G,.7)}},
// two legs or fewer: it drags itself after you
crawl(G,dt,pw,{p,n,sp,dx,dy,d}){const K=GAN,pull=(G.at%1.25)<.5;this.pose(G,dt,K.low+(pull?5:0),this.floorCab(G,p),0,8);this.glide(G,dt,p.x,p.y-52,pull?95*sp:0);this.gait(G,dt,pw,dx*.12,dy*.12);if(pull&&random()<dt*24)fx.dust(G.x+rr(-46,46),G.y+rr(6,18),2);if((G.at%1.25)<dt)snd('stomp');
 if(this.turnUp(G)||G.wait>0||p.over)return;const guns=partsOf(G).some(e=>e.k==='ggun');this.choose(G,p,d<92&&dy>8?['bite','bite','heave']:['heave','heave',...(G.load?['toss']:[]),...(guns?['guns']:[])])},
bite(G,dt,pw,{p,dx,dy}){const K=GAN.bite;if(G.n===0){this.pose(G,dt,GAN.low+4,[clamp(dx*.2,-14,14),27,14],1,10);if(G.tm<CUE.lead&&!G.w1){G.w1=1;this.warnAt(G,G.x+G.cab[0],G.y+G.cab[1],G.h+30,1)}if(G.tm<=0){G.w1=0;G.n=1;G.tm=K.go;G.bx=[clamp(dx,-52,52),clamp(dy+4,34,92)];G.from=[...G.cab];G.hot=0;snd('whoosh')}}
 else if(G.n===1){const u=1-max(0,G.tm)/K.go;G.cab=[mix(G.from[0],G.bx[0],u),mix(G.from[1],G.bx[1],u),8];G.jaw=1-u*.3;G.at_=[G.x+G.cab[0],G.y+G.cab[1]];if(!G.hot){const r=swat(G,p,pw*1.35,q=>hypot(q.x-G.x-G.cab[0],q.y-G.y-G.cab[1])<21);if(r){G.hot=1;if(r==='p')return}}if(G.tm<=0){G.jaw=0;G.n=2;G.tm=K.rest;G.open=K.rest;snd('clank');fx.sparks(G.x+G.cab[0],G.y+G.cab[1],PI/2,7);fx.shake(5)}}
 else{G.jaw=0;if(G.tm<.4)this.pose(G,dt,GAN.low,this.floorCab(G,p));if(G.tm<=0)this.calm(G)}},
heave(G,dt,pw,{p,n,sp}){const K=GAN.heave,feet=()=>{for(let i=0;i<4;i++)if(G.on[i]){const[x,y]=this.homeOf(G,i,1.05),F=G.F[i],k=min(1,dt*14);G.P[i]=0;F[0]+=(x-F[0])*k;F[1]+=(y-F[1])*k;F[2]=max(0,G.h-26)}};
 if(G.n===0){this.pose(G,dt,GAN.low-2,[0,32,8],.3,9);G.lean=sin(G.at*55)*1.4;if(G.tm<=0){G.n=1;G.tm=K.up;G.lean=0;snd('thump');fx.dust(G.x,G.y+12,20);fx.shake(5)}}
 else if(G.n===1){const u=1-max(0,G.tm)/K.up;G.h=mix(GAN.low,96,pow2(u));G.vh=0;this.fly(G,dt,p,230*sp);feet();if(G.tm<=0){G.n=2;G.tm=.42;this.warnAt(G,G.x,G.y,G.h+10,0)}}
 else if(G.n===2){G.h=96+sin(G.at*30);if(G.tm>.2)this.fly(G,dt,p,190*sp);feet();if(G.tm<=0){G.n=3;G.tm=K.fall}}
 else if(G.n===3){G.h=max(GAN.low,mix(GAN.low,96,max(0,G.tm)/K.fall));feet();if(G.tm<=0){for(let i=0;i<4;i++)if(G.on[i])G.F[i][2]=0;this.flat(G,pw,K,4,K.lie);quake(G.x,G.y+8,150,110,pw*.7);G.cab=[0,38,9]}}
 else{this.pose(G,dt,GAN.low,this.floorCab(G,p),.3+.2*sin(G.at*5));if(G.tm<=0)this.calm(G)}},
fly(G,dt,p,v){const a=atan2(p.y-6-G.y,p.x-G.x),m=min(v*dt,hypot(p.x-G.x,p.y-6-G.y));G.x=clamp(G.x+cos(a)*m,(AR.x+1)*T+62,(AR.x+AR.w-1)*T-62);G.y=clamp(G.y+sin(a)*m,(AR.y+1)*T+30,(AR.y+AR.h-1)*T-34)},
// nothing left to stand on
flop(G,dt,pw,{p,d,dy}){this.pose(G,dt,GAN.low+abs(sin(G.at*5))*3,this.floorCab(G,p),.2);if(this.turnUp(G)||G.wait>0||p.over)return;const guns=partsOf(G).some(e=>e.k==='ggun');this.choose(G,p,d<92&&dy>8?['bite','hop','hop']:['hop','hop','heave',...(guns?['guns']:[]),...(G.load?['toss']:[])])},
hop(G,dt,pw,{p,sp}){const K=GAN.hop;if(G.n===0){this.pose(G,dt,GAN.low-2,[0,32,8],1,9);G.lean=sin(G.at*55)*1.5;if(G.tm<=0){G.n=1;G.up=0;G.lean=0;this.warnAt(G,G.x,G.y,G.h+40,0);snd('thump')}return}
 if(G.n===1){G.up+=dt/K.T*sp;G.h=GAN.low+sin(min(1,G.up)*PI)*K.up;G.vh=0;const v=K.v*sp*dt;let x=G.x+cos(G.ba)*v,y=G.y+sin(G.ba)*v;const X0=(AR.x+1)*T+60,X1=(AR.x+AR.w-1)*T-60,Y0=(AR.y+1)*T+28,Y1=(AR.y+AR.h-1)*T-30;if(x<X0||x>X1){G.ba=PI-G.ba;x=clamp(x,X0,X1);snd('clank');fx.shake(4)}if(y<Y0||y>Y1){G.ba=-G.ba;y=clamp(y,Y0,Y1);snd('clank');fx.shake(4)}G.x=x;G.y=y;G.cab=[cos(G.ba)*8,34,9];G.jaw=.8;
  if(G.h<GAN.low+17&&!(G.bt>S.time)){G.at_=[clamp(S.p.x,G.x-50,G.x+50),clamp(S.p.y,G.y-14,G.y+20)];const r=swat(G,p,pw,q=>inOval(q,G.x,G.y+6,54,28));if(r){G.bt=S.time+.7;if(r==='p')return}}
  if(G.up>=1){G.up=0;G.left--;fx.dust(G.x-30,G.y+12,8);fx.dust(G.x+30,G.y+12,8);fx.shake(5);snd('slam');circleTiles(G.x-24,G.y+4,20,99);circleTiles(G.x+24,G.y+4,20,99);fx.blood(G.x+rr(-40,40),G.y+6,random()*6,6,8);G.ba+=clamp(angDiff(atan2(p.y-G.y,p.x-G.x),G.ba),-.8,.8);if(G.left<=0){G.n=2;G.tm=K.lie;G.open=K.lie}}return}
 this.pose(G,dt,GAN.low,this.floorCab(G,p),.3+.2*sin(G.at*5));if(G.tm<=0)this.calm(G)},
// health is gone: it lies there open until you take out what drives it, or, long after, it bleeds dry
open(G,dt,pw,{p}){if(G.h>GAN.low+.5&&!G.dn){G.h=max(GAN.low,G.h-G.vh*dt);G.vh+=dt*420;if(G.h<=GAN.low){G.dn=1;this.flat(G,0,{rx:1,ry:1},0,G.tm)}}else{G.dn=1;this.pose(G,dt,GAN.low,[(G.fs||1)*36,30,5],.6)}G.open=1;G.eye=max(0,.4+.4*sin(G.at*17)-max(0,6-G.tm)*.1);G.hk=[0,10,0];
 if(G.tm<8&&!G.core){G.core=1;S.props.push({k:'core',x:G.x,y:G.y+34,g:G.id});hear(RADIO.core,6)}if(random()<dt*5){const x=G.x+rr(-50,50),y=G.y-rr(0,50);fx.sparks(x,y,-PI/2,5);if(random()<.3){fx.blast(x,y,9);snd('crack')}}if(random()<dt*24)fx.blood(G.x+rr(-26,26),G.y+4,PI/2+rr(-1,1),2,G.h+20);
 if(!(doing?.k==='pull')&&G.tm<=0)giantDies(G)},
opens(G){G.on.forEach((v,i)=>{if(v){G.P[i]=0;G.F[i][2]=0}});G.stk=-1;G.vh=30;G.dn=0},
crack(G,e){const F=e.k==='gleg'?[e.x,e.y,e.z+(e.crk>1?64:24)]:[e.x,e.y,e.z];fx.bits(F[0],F[1]-F[2],[GUNM[0],GUNM[1],PALE[1],"#fff"],16);fx.blood(F[0],F[1],random()*6,18,F[2]);fx.stop(.05);fx.shake(4);snd('smash');for(let k=0;k<3;k++)gibs.push({x:F[0]+rr(-6,6),y:F[1]+2,z:F[2]+rr(-8,8),im:plateBit(k),vx:rr(-80,80),vy:rr(-10,50),vz:rr(60,130),r:random()*6,vr:rr(-12,12),bit:1})},
bust(G,e,o){const p=S.p;if(e.k==='ggun'){const x=e.x,y=e.y;fx.blast(x,y-e.z,16);gibs.push({x,y,z:e.z,im:giantPic('gunbit',44,30,()=>gantryGun(0,-14,0,0,1)),vx:(e.part?1:-1)*rr(50,90),vy:rr(10,40),vz:rr(80,130),r:0,vr:rr(-7,7),big:1,bit:1});snd('smash');fx.shake(5);scrap(x,y+14,12+e.lvl);return}
 if(e.k!=='gleg')return;const i=e.part,F=G.F[i],m=legSide(i);G.on[i]=0;G.P[i]=0;G.stk=-1;G.fs=m;G.hk=[0,10,0];fx.slow(.6);fx.stop(.17);fx.shake(13);fx.punch(.07);snd('snap');snd('boom');scream(.6,1,2);const z=F[2]+60;fx.blood(F[0]-m*30,F[1],m>0?PI*.1:PI*.9,90,z+20);fx.pool(F[0]-m*24,F[1]-4,22);
 gibs.push({x:F[0],y:F[1],z:F[2]+58,im:giantPic('leg'+i,120,136,()=>gantryLeg([-m*34,-86],[m*4,-112],[0,-8],m,.2,i>1,i)),vx:m*rr(40,66),vy:rr(16,34),vz:rr(110,150),r:0,vr:m*rr(2.2,3),big:1});scrap(F[0],F[1]+6,20+e.lvl*2);dropItem(mkItem(e.lvl,.24),F[0],F[1]+8);if(random()<.6)S.items.push({k:'heal',x:F[0],y:F[1]+12});
 const n=this.legs(G);toast(n>2?'A leg comes off':n===2?'It can no longer stand':n?'One leg left':'Nothing left to stand on','boss');this.goto(G,'down',9);G.vh=30},
// which parts are busy with you (class.js asks for the Ghost)
uses(G,e){return G.st==='stomp'?e.k==='gleg'&&e.part===G.leg:['walk','hop','drop','roar'].includes(G.st)||e.k!=='gleg'},
parried(G){const p=S.p;G.pos=(G.pos||0)+1;const big=G.pos>=PARRY.boss;if(big)G.pos=0;const t=big?3.6:1.9;this.goto(G,'daze',t);G.open=t;G.hot=0;G.vh=-60;fx.shake(big?11:7);snd('clank');snd('growl');fx.sparks(G.x+G.cab[0],G.y-10,PI/2,14);if(big)toast('Gantry Two is off balance. Get in there','boss');else fx.num(G.x,G.y-60,`Parry ${G.pos} of ${PARRY.boss}`,'#e9e6d8')},
// where every joint is right now, in the room
look(G){const v=gMix(G,this.vec(G)),X=G.x,Y=G.y,h=v[0],l=v[1],F=[0,1,2,3].map(i=>v.slice(12+i*3,15+i*3)),rl=v[24]||0,H=GAN.hip.map(([a,b])=>[X+l+a,Y+b,h+26-a*rl]);
 return{h,l,X,Y,F,H,rl,bd:v[25]||0,K:F.map((f,i)=>kneeOf(H[i],f,GLEG.thigh,GLEG.shin)),cab:[X+l+v[2],Y+v[3],h+v[4]],jaw:v[5],eye:v[6],hk:[X+v[7],Y+v[8],h+v[9]],ga:[v[10],v[11]]}},
// how far the camera leans over to it
// where the camera looks while it comes in, and where its light is
gaze(G){return[G.x,G.y-26-28*clamp((112-G.h)/56,0,1)]},lamp(G){return[G.x+G.cab[0],G.y-G.h-G.cab[2]]},
frame(G){return[clamp((G.x-eye.x)*.34,70-VW/2,VW/2-70),clamp((G.y-min(G.h,112)*.55-36-eye.y)*.52,46-VH/2,VH/2-64)]},
// under everything that stands: its shadows, blackest where the weight comes down
floor(G){const P=this.look(G),up=clamp(P.h/140,0,1);g.globalAlpha=.4-.22*up;oval(P.X+P.l,P.Y+4,64-10*up,27-5*up,INK,1);for(const m of S.marks)if(m.toss){const u=1-m.t/m.t0;g.globalAlpha=.3+.34*u;oval(m.x,m.y+1,9+19*u,4+10*u,INK,1);g.globalAlpha=1}for(let i=0;i<4;i++)if(G.on[i]){const[x,y,z]=P.F[i],u=clamp(1-z/130,0,1);g.globalAlpha=.2+.32*u;oval(x,y+1,12+7*u,4.5+3*u,INK,1)}const[cx,cy,cz]=P.cab;g.globalAlpha=.34*clamp(1-cz/90,.15,1);oval(cx,cy+2,22,8,INK,1);g.globalAlpha=1},
// everything it is made of, each with the depth it stands at
layers(G){const P=this.look(G),E={},L=[],p=S.p,{X,Y,h,l}=P;for(const e of partsOf(G))E[e.k+e.part]=e;
 const over=(x,w,y0,y1)=>!S.p.over&&abs(p.x-x)<w&&p.y>y0&&p.y-40<y1,jit=e=>!still&&e?.fl>0?floor(clock*40)&1?1:-1:0;
 const put=(e,x,y,draw,R,U,D_)=>{const j=jit(e);lit(x+j,y,()=>{if(j)g.translate(j,0);draw()},0,min(114,ceil(R)),min(149,ceil(U)),null,min(39,ceil(D_)));if(e?.fl>0&&!bare){g.save();g.globalCompositeOperation='lighter';g.globalAlpha*=.4;g.drawImage(lay,round(x+j)-LX,round(y)-LY);g.restore()}};
 for(let i=0;i<4;i++)if(G.on[i]){const e=E['gleg'+i],H=flat_(P.H[i]),K=flat_(P.K[i]),F=flat_(P.F[i]),x=(min(H[0],K[0],F[0])+max(H[0],K[0],F[0]))/2,b=max(H[1],K[1],F[1])+9,t=min(H[1],K[1]-26,F[1]-24),y=max(b-38,min(b-20,t+148)),R=max(abs(H[0]-x),abs(K[0]-x)+10,abs(F[0]-x)+20)+14,m=legSide(i);
  L.push([i>1?min(P.F[i][1],Y+6):max(P.F[i][1],Y+9),()=>put(e,x,y,()=>gantryLeg(H,K,F,m,[1,.5,.2][e?.crk||0],i>1,i,clamp(P.F[i][2]/20,0,1)),R,y-t+4,b-y+2)])}
 const d=G.ph||0,hx=X+l,hy=Y-h,eh=E.ghull0;
 // the air behind a leg that comes down
 if(G.st==='stomp'&&!paused&&(G.n===2||G.n===3&&G.tm>GAN.stomp.stuck*(G.left>0?.55:1.15)-.09)){const[x,y,z]=P.F[G.leg];L.push([y-1,()=>{const q=G.n===2?1:.5;for(let k=0;k<58;k+=2){g.globalAlpha=.3*q*(1-k/58);const w=13-k*.16;box('#cfc7ab',x-w,y-z-20-k,w*2,2)}g.globalAlpha=1}])}
 if(over(hx,62,hy-100,hy)&&p.y<Y+8)seeMe(L,Y+9);L.push([Y+8,()=>{const im=giantPic('hull'+d+(G.load??3),150,128,()=>{g.translate(0,-8);gantryHull(d,G.load??3)});
  put(eh,hx,hy-30,()=>{gantryMast(round(hx)+45,round(hy)-54+round(45*P.rl),P.bd);rolled(im,round(hx)-75,round(hy)+8-128,P.rl);for(let i=0;i<4;i++)if(!G.on[i])gantryStump(flat_(P.H[i]),legSide(i));for(const i of[0,1]){const e=E['ggun'+i];if(e){const q=jit(e);gantryGun(hx+(i?52:-52)+q,Y-2-h-46+(i?52:-52)*P.rl,P.ga[i],G.hot===i+1&&!paused,i?1:-1)}else for(let k=0;k<5;k++)box(RAMP.flesh[k%3],hx+(i?52:-52)-5+k*2,Y-2-h-40-k%2*3,2,4)}if(G.st==='open')gantryCore(hx,hy-26,G)},92,96,38);g.globalAlpha=1}]);
 {const[cx,cy,cz]=P.cab,x=cx,y=cy-cz,e=E.gcab0,eb=P.eye>.6?2:P.eye>.05?1:0,jb=round(clamp(P.jaw,0,1)*4),im=giantPic('cab'+eb+jb+d,64,76,()=>{g.translate(0,-28);gantryCab([0,.4,1][eb],jb/4,d)});
  L.push([Y+cy-Y+4,()=>{put(e,x,y,()=>{for(const[a,b,r,w]of[[-13,-9,RAMP.flesh,3],[13,9,RAMP.flesh,3],[-5,-4,RAMP.steel,3],[5,4,RAMP.steel,3],[0,0,RAMP.soot,5]])cord(hx+a,hy-9,x+b,y-32,5,r,w);g.drawImage(im,round(x)-32,round(y)+28-76)},34,72,30);g.globalAlpha=1}])}
 // the crane hook: it hangs under the belly until it is used
 {const busy=G.st==='sweep'&&G.n<3||hypot(P.hk[0]-X,P.hk[1]-Y-10)>16;if(busy||h>38){const sway=still?0:sin(clock*2.3)*2,q=busy?P.hk:[X+l+sway,Y+10,max(8,h-20)],[x,y]=flat_(q),x0=X+l,y0=Y+4-h;
  if(G.st==='sweep'&&G.n===1&&!paused){L.push([q[1]-1,()=>{for(let k=0;k<26;k++){const a=G.a+G.sd*k*.034,[u,v]=this.hookAt(G,a,GAN.sweep.R);if((G.a-(PI/2+G.sd*(PI/2+.35)))*-G.sd<k*.034)break;g.globalAlpha=.34*(1-k/26);const w=9-k*.24;box('#cfc7ab',u-w/2,v-12-w/2,w,w)}g.globalAlpha=1}])}
  L.push([q[1]+1,()=>put(null,(x+x0)/2,(y+y0)/2,()=>{cord(x0,y0,x,y-8,busy?7:0,RAMP.steel,3);g.drawImage(giantPic('hook',34,36,gantryHook),round(x)-17,round(y)-22)},abs(x-x0)/2+20,abs(y-y0)/2+26,abs(y-y0)/2+20)])}}
 for(const m of S.marks)if(m.toss){const u=1-m.t/m.t0,x=mix(m.sx,m.x,u),y=mix(m.sy,m.y,u)-sin(u*PI)*62;L.push([m.y+80,()=>{spinPic(boxPic(m.toss),x,y-10,(u-1)*(m.sx>m.x?-1:1)*2.2)}])}
 if(G.gl>0&&G.gx&&!bare)glints.push([G.gx[0],G.gx[1]-G.gx[2],G.gl,G.gc]);return L},
draw(G){for(const q of this.layers(G).sort((a,b)=>a[0]-b[0]))q[1]()},
// for the bar at the top: how whole each section still is
secs(G){const E=partsOf(G),s=(k,i)=>{const e=E.find(e=>e.k===k&&e.part===i);return!e?'x':S.time-(e.hc??-9)<.16?'h':''+(e.crk||0)};return'Legs '+[0,1,2,3].map(i=>s('gleg',i)).join('')+'|Guns '+s('ggun',0)+s('ggun',1)},
burst(G){const x=G.x,y=G.y;for(let k=0;k<7;k++){const a=random()*6.3;gibs.push({x:x+cos(a)*30,y:y+sin(a)*14,z:rr(10,60),im:plateBit(k),vx:cos(a)*rr(60,150),vy:sin(a)*rr(40,90),vz:rr(90,190),r:random()*6,vr:rr(-12,12),bit:1})}
 for(const[k,w,h,f,z]of[['cabbit',60,70,()=>gantryCab(0,1,2),20]])gibs.push({x:x+G.cab[0],y:y+G.cab[1],z,im:giantPic(k,w,h,()=>{g.translate(0,-22);f()}),vx:rr(-40,40),vy:rr(30,60),vz:rr(100,140),r:0,vr:rr(-4,4),big:1});for(const i of[0,1,2,3])if(G.on[i])gibs.push({x:G.F[i][0],y:G.F[i][1],z:56,im:giantPic('leg'+i,120,136,()=>gantryLeg([-legSide(i)*34,-86],[legSide(i)*4,-112],[0,-8],legSide(i),.2,i>1,i)),vx:legSide(i)*rr(20,50),vy:rr(0,30),vz:rr(60,100),r:0,vr:legSide(i)*rr(2,3),big:1});
 for(let k=0;k<9;k++){fx.blast(x+rr(-54,54),y-rr(0,60),rr(16,30))}fx.blood(x,y,PI/2,160,40);fx.pool(x,y+8,46);fx.crater(x,y+4,40)}}};
// what it runs on: a lit glass, and something in it that is folded up small
function gantryCore(x,y,G){const u=still?.7:.6+.4*sin(clock*5.3)*sin(clock*2.1);x=round(x);y=round(y);box(LINE,x-9,y-13,18,26);box(RAMP.steel[1],x-8,y-12,16,3);box(RAMP.steel[2],x-8,y+9,16,3);box(u>.7?'#ffd08a':'#e8a24e',x-7,y-9,14,18);box('#fff1cf',x-6,y-8,2,15);
 for(const[a,b,w,h]of[[0,-6,4,4],[-2,-3,6,4],[-4,0,8,4],[-3,4,7,3],[2,-1,3,4]])box('#8a4a24',x+a,y+b,w,h);if(!bare&&random()<.3)fx.sparks(x+rr(-7,7),y,-PI/2,1)}
function gantryHook(){g.translate(0,-14);slabOf([[-8,-20],[8,-20],[9,-6],[-9,-6]],MUST,{s:41});for(let k=-6;k<8;k+=5)strokeOf(k,-8,k+3,-18,'#1d1c16',2);strokeOf(0,-6,0,0,LINE,6);strokeOf(0,-6,0,0,RAMP.steel[1],3);const P=[[0,0],[5,3],[7,8],[3,12],[-3,12],[-7,8],[-7,4]];for(let i=1;i<P.length;i++)strokeOf(...P[i-1],...P[i],LINE,6);for(let i=1;i<P.length;i++)strokeOf(...P[i-1],...P[i],RAMP.steel[i<3?1:0],3)}
const boxPic=n=>giantPic('box'+n,44,30,()=>{const r=[RAMP.rust,RAMP.slate,RAMP.olive][n-1],w=[21,19,17][n-1],h=[28,24,20][n-1];slabOf([[-w,-h-1],[w,-h-1],[w,-1],[-w,-1]],r,{s:20+n});for(let i=3-w;i<w-2;i+=4){box(r[3],i,2-h,1,h-5);box(r[0],i+1,2-h,1,h-5)}for(const x of[-w,w-3])for(const y of[-h-1,-4])box(RAMP.steel[2],x,y,3,3)});
const plateBit=k=>giantPic('bit'+k%4,18,14,()=>slabOf([[[-8,-11],[3,-13],[8,-4],[-3,-1]],[[-7,-8],[6,-12],[7,-3],[-6,-2]],[[-5,-12],[5,-11],[8,-6],[-2,-1],[-8,-5]],[[-8,-6],[0,-12],[7,-8],[2,-2]]][k%4],GUNM,{s:k}));
// a freight box comes down: cover for whoever stands behind it, until somebody breaks it
function crateLand(m){const i=floor(m.x/T),j=floor(m.y/T),p=S.p;for(let a=-1;a<2;a++)for(let b=0;b<2;b++){const x=i+a,y=j-b,X=x*T+8,Y=y*T+8;if(at(x,y)!==0||hypot(p.x-X,p.y-Y)<13)continue;S.t[y*W+x]=CRATE;S.hp[y*W+x]=MAT[CRATE].hp;redraw(x,y)}pathOld=true}
