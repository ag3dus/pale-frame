// ===== RIG: how the machines use their bodies. They have the joints you have (pose.js) and throw the same blows, sized to whoever is moving =====
// What each one knows. A blade swings the moves of pose.js, an arm throws the punches of fists.js. They work through the list, so two in a row are never the same.
const BLOWS={longblade:['fall','sweep'],hare:['sweep','fall'],twinblade:['fall','fall','shear'],
 headsman:['flat','sweep'],mower:['reap','sweep'],shade:['stab'],conductor:['cross'],bastion:['slam'],
 welder:['hay','hook','cross'],breacher:['slam'],bulwark:['cross','hay'],foreman:['slam'],
 one:['hay','cross'],none:['boot'],stumps:['lunge']};
const STRIKES={jab:'L',hook:'L',cross:'R',gut:'R',upper:'R',hay:'R',lunge:'R',slam:'both',kick:'leg',boot:'leg'}; // the limb that does it
const TWOHAND={longblade:-5,headsman:-5,mower:-9}; // both hands on one weapon: how far along it the other one holds
const TOOL={blade:15,ram:4,claw:4,fist:4,gun:9,drill:15}; // how far whatever an arm ends in sticks out past the wrist
const EDGES={blade:{L:29},cleaver:{L:28},knife:{L:15},reaper:{L:28,b:19,w:6}}; // how far the tip of what they hold is from the grip. b = and how long the blade across its end is, w = how far that bends back
// A blow is wound up, lets fly, meets you STROKE seconds later, and takes FOLLOW seconds to swing through and come back. WOUND = how far into the move the wind-up goes.
const STROKE=.1,FOLLOW=.5,WOUND=.74;
const strokeT=s=>s<STROKE?WOUND+(1-WOUND)*s/STROKE:1+(s-STROKE)/FOLLOW;
// left = seconds until it lands, all = how long the whole thing takes. Up fast, hangs there while you read it, then it comes
const windT=(left,all,up=.72)=>{if(left<=STROKE)return 1-(1-WOUND)*max(0,left)/STROKE;const u=1-(left-STROKE)/max(.01,all-STROKE);return WOUND*(u<up?.92*ease(u/up,0,1):.92+.08*(u-up)/(1-up))}; // up = the share of it that goes into getting there

// ---- the rules side: which blow, with which arm, and what it touches ----
// every attack starts here
function windUp(e,t,dir,st='wind',kind){e.st=st;e.cq=0;e.tm=e.tw=t;e.dir=dir;if(!man(e))return;const o=mechOf(e),n=e.bn=(e.bn||0)+1,R=!lost(e,'R'),L=!lost(e,'L'),r=R&&!!EDGES[o.wp],l=L&&!!EDGES[o.wp2];let k,m=0,b=0;
 if(r||l){b=1;const c=3-(e.n||1),B=BLOWS[e.k];if(o.wp2&&r&&l&&!kind){k=B[c%3];m=c===1?1:0}else{const Q=o.wp2||!B?['fall','sweep']:B;k=kind||Q[n%Q.length];m=r?0:1}}
 else{const B=R&&L&&BLOWS[e.k]||(R||L?BLOWS.one:legsLost(e)?BLOWS.stumps:BLOWS.none);k=B[n%B.length];m=L&&!R?1:0}
 e.wu={k,m,n,b}}
// a blow leaves the shoulder. From here on it is dangerous until it lands or has gone past
function letFly(e,pw){e.sw=e.wu;e.sc=0;e.sc0=(e.sc0||0)+1;e.hitT=.34;e.lv=BLOW.live;e.lp=pw;e.fell=0}
const sliceT=e=>(e.sc??9)+since(); // seconds since it let fly
// the pose of a blow at one moment of it. m = done with the other hand
const swapped=P=>({...P,g:flip3(P.l),l:flip3(P.g),d:P.ld?flip3(P.ld):[1,0,0],ld:flip3(P.d),e:P.le&&flip3(P.le),le:P.e&&flip3(P.e),tw:-P.tw,ft:P.ft&&[P.ft[1],P.ft[0],P.ft[3],P.ft[2]],spin:-(P.spin||0)});
function blowPose(e,w,t){t=min(t,2);const Q=w.b?keyAt(w.k,t):punchAt(w.k,t),P={g:Q.g,l:Q.l,d:Q.d,e:Q.e,tw:Q.tw,ln:Q.ln,cr:Q.cr,ft:Q.ft,spin:Q.spin||0},o=mechOf(e);
 if(w.b){if(w.k==='shear')Object.assign(P,{l:flip3(Q.g),ld:flip3(Q.d),le:flip3(Q.e)});else if(o.wp2)Object.assign(P,{l:CARRY.idle[0],ld:CARRY.idle[1]});else if(TWOHAND[e.k]&&!lost(e,'L'))P.hold=TWOHAND[e.k];else P.l=[5,-9,-3]}
 return w.m?swapped(P):P}
// your pose on a body of another size: longer arms reach further, wider shoulders carry the hands further out, longer legs take longer steps
function fitted(o,P){const z=o.al/13,w=o.W-6*z,f=o.ll/17,v=h=>[h[0]*z,h[1]*z+Math.sign(h[1])*w*min(1,abs(h[1])/6),h[2]*z],g_=v(P.g),q={...P,g:g_,b:[P.tw||0,P.ln||0,P.cr||0],ft:P.ft&&P.ft.map(c=>c*f)};q.l=P.hold?g_.map((c,i)=>c+P.d[i]*P.hold*z):v(P.l);return q}
// how far it is off the floor, and where the middle of its chest is on the screen in this pose
const liftOf=e=>{const f=FOES[e.k];if(e.up>0)return e.up;return f.fly?f.boss&&armless(e)?0:(f.boss?10:15)+sin(clock*3+e.x)*1.5:e.st==='leap'?sin(clamp(1-(e.tm-since())/.42,0,1)*PI)*22:e.st==='pounce'?sin(clamp(1-(e.tm-since())/(e.tw||.34),0,1)*PI)*9:!man(e)?0:legsLost(e)===1&&e.mv?abs(sin(e.wk*1.4))*3:hopOf(e)};
function chestAtOf(e,k,V,fr,lift=0){const q=skel(k,V.dir,fr);return[e.x+q.U*(V.dir===2?V.m:1),e.y+FOES[e.k].r+2+sinkOf(e)-lift-q.h+q.top+(q.z>1?q.o.sh:4)]}
const boneOf=o=>o.al/13;
// what a blow is touching at moment t: a line on the screen for each limb, from the grip (or the elbow) out to the tip.
// The picture is drawn from the same pose, so what you see pass through you is what hits you
function edgesOf(e,w,t){const o=mechOf(e),P=fitted(o,blowPose(e,w,t)),V=viewOf(faced(e),P.spin),[X,Y]=chestAtOf(e,skin(e),V,bodyCode(P,V,false)),at_=v=>{const q=see3(V,v);return[X+q[0],Y+q[1]]},z=boneOf(o),out=[],lim=STRIKES[w.k];
 if(!w.b&&lim==='leg'){const F=at_([P.ft[0]+2,2.5,(-19+P.ft[2])*o.ll/17]),H=at_([0,2.5,-8*z]);return[[mix(H[0],F[0],.4),mix(H[1],F[1],.4),F[0],F[1]]]}
 const hands=w.b?w.k==='shear'?[0,1]:[w.m?1:0]:lim==='both'?[0,1]:[(lim==='L')!==!!w.m?1:0];
 for(const i of hands){if(lost(e,i?'L':'R')){if(!w.b)out.push([X,Y,...at_([15*z,0,-2])]);continue}const h=i?P.l:P.g,a=at_(h);
  if(w.b){const K=EDGES[i?o.wp2:o.wp]||EDGES.blade,tip_=h.map((c,j)=>c+(i?P.ld:P.d)[j]*K.L),b=at_(tip_);out.push([...a,...b]);if(K.b){const q=i?P.le:P.e;out.push([...b,...at_(tip_.map((c,j)=>c+q[j]*K.b-(i?P.ld:P.d)[j]*K.w))])}}
  else{const E=at_(elbow(V,P.b[0],o.W,h,i,0,z)),n=hypot(a[0]-E[0],a[1]-E[1])||1,L=(TOOL[o.arm]||4)*(z>1.6?1.6:1);out.push([...E,a[0]+(a[0]-E[0])/n*L,a[1]+(a[1]-E[1])/n*L])}}
 return out}
const EDGELIVE=[.8,1.26]; // from when to when the edge counts
// did it cross your body since the last tick? An open parry reaches out a little to meet it
function touches(e,w,t,g,fat){const p=S.p;for(const[x0,y0,x1,y1]of edgesOf(e,w,t)){const n=ceil(hypot(x1-x0,y1-y0)/3);for(let l=1;l<=n;l++){const X=x0+(x1-x0)*l/n-p.x,Y=y0+(y1-y0)*l/n-p.y;if(abs(X)<7+g+fat&&Y>-36-g-fat&&Y<-2+fat)return true}}return false}
function crossed(e,dt){const p=S.p,g=parryOpen()?4:0,w=e.sw,a=max(EDGELIVE[0],strokeT(e.sc-dt)),b=min(EDGELIVE[1],strokeT(e.sc)),fat=w.b?0:2;
 for(let t=a;t<=b+.001;t+=.012)if(touches(e,w,t,g,fat))return true;
 return w.k==='slam'&&!w.b&&b>=1&&a<=1.06&&hypot(p.x-e.x-cos(e.dir)*SLAMAT(e),p.y-e.y-sin(e.dir)*SLAMAT(e))<SLAMR(e)}
const SLAMAT=e=>15*boneOf(mechOf(e)),SLAMR=e=>13*boneOf(mechOf(e)); // both arms into the floor: where, and how wide it shakes it
// ---- the warning on the floor. It is that same path, so standing off it is standing clear. It fills up as the blow comes ----
const pathCache={},PATHR=74;
function pathOf(e){const w=e.wu,f=faced(e),id=[e.k,e.lost||'',w.k,w.m,w.b,round(f*10)].join('.');if(pathCache[id])return pathCache[id];
 const N=PATHR*2,on=new Uint8Array(N*N),keep={x:e.x,y:e.y,sc:e.sc},put=(x0,y0,x1,y1)=>{for(let y=max(0,ceil(y0));y<=min(N-1,y1);y++)for(let x=max(0,ceil(x0));x<=min(N-1,x1);x++)on[y*N+x]=1};
 for(let t=w.k==='mow'?.44:EDGELIVE[0];t<EDGELIVE[1];t+=.012){const s=t<1?(t-WOUND)/(1-WOUND)*STROKE:STROKE+(t-1)*FOLLOW,go=w.k==='mow'?0:7*(1-.84**(s*60)),dx=PATHR+cos(f)*go-e.x,dy=PATHR+sin(f)*go-e.y;for(const[x0,y0,x1,y1]of edgesOf(e,w,t)){const n=ceil(hypot(x1-x0,y1-y0)/3);for(let l=1;l<=n;l++){const X=x0+(x1-x0)*l/n+dx,Y=y0+(y1-y0)*l/n+dy;put(X-6,Y+3,X+6,Y+35)}}}
 if(w.k==='slam'&&!w.b){const a=SLAMAT(e),r=SLAMR(e),X=PATHR+cos(f)*(a+4),Y=PATHR+sin(f)*(a+4);for(let y=-r;y<=r;y++){const q=sqrt(max(0,r*r-y*y));put(X-q,Y+y,X+q,Y+y)}}
 let far=1;const D_=(x,y)=>hypot(x-PATHR,(y-PATHR)*1.15);for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(on[y*N+x])far=max(far,D_(x,y));
 const pic=u=>{const c=mk(N,N),q=c.getContext('2d'),im=q.createImageData(N,N),p=new Uint32Array(im.data.buffer),at_=(x,y)=>x>=0&&y>=0&&x<N&&y<N&&on[y*N+x];for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(at_(x,y)){const rim=!(at_(x-1,y)&&at_(x+1,y)&&at_(x,y-1)&&at_(x,y+1));if(u===0?rim:D_(x,y)<far*u)p[y*N+x]=0xff8ac0d9}q.putImageData(im,0,0);return c};
 return pathCache[id]={pic,by:[]}}
function drawPath(e,x,y,u){const c=pathOf(e),n=clamp(ceil(u*10),1,10),im=i=>c.by[i]||(c.by[i]=c.pic(i/10));g.globalAlpha=.05;g.drawImage(im(10),x-PATHR,y-PATHR);g.globalAlpha=.06+.1*u;g.drawImage(im(n),x-PATHR,y-PATHR);g.globalAlpha=.16+.4*u*u;g.drawImage(im(0),x-PATHR,y-PATHR);g.globalAlpha=1}

// ---- what its body wants to be doing: [name, pose, seconds to get there]. Pixels on your own frame, fitted() does the rest ----
const STANCE={
 off:{g:[1,6.6,-14],l:[1.4,-6.6,-14],d:unit([.34,.2,-.92]),ld:unit([.34,-.2,-.92]),ln:3,cr:3.4},              // switched off, hanging in its own frame
 sag:{g:[3.4,6.2,-14],l:[2.6,-6.6,-14],d:unit([.6,.2,-.78]),ld:unit([.5,-.2,-.84]),tw:.2,ln:4,cr:5.4,ft:[-3,4,0,0]}, // knees gone, arms hanging
 flung:{g:[-7,11.5,7],l:[-5,-12,4.5],d:unit([-.62,.4,.68]),ld:unit([-.5,-.5,.7]),tw:.95,ln:-5.4,cr:1.2,ft:[-6,5,0,1]}, // parried: everything thrown open
 ready:{g:[7,3.4,-9],l:[9,-4.5,-2],d:unit([.86,-.12,.48]),ld:unit([.8,.1,.6]),tw:.4,ln:.4,cr:1.6,ft:[-3.5,3.5,0,0]},  // squared up to you
 drawn:{g:[-9,6.5,-6],l:[8,-6,-1],d:unit([-.94,.3,-.12]),ld:unit([.5,-.4,.76]),tw:1.35,ln:1.4,cr:6,ft:[-8,7,0,0]},    // the blade pulled back at the hip
 rush:{g:[-8,8,-5],l:[7,-6,-3],d:unit([-.95,.22,.2]),ld:unit([.5,-.4,.76]),tw:1.25,ln:6.4,cr:4.4,ft:[-10,9,2,0]},
 coil:{g:[-3,6,2],l:[5,-8,-9],d:unit([-.62,.3,.72]),ld:unit([-.4,-.5,.7]),tw:.6,ln:4,cr:8.4,ft:[-4,5,0,0]},          // all the way down, about to jump
 load:{g:[-8,9.5,-4],l:[-8,-9.5,-4],tw:0,ln:3,cr:5,ft:[-7,6,0,0]},                                                    // arms cocked, head down
 ram:{g:[11,6,-1],l:[9.5,-6,-2],tw:.45,ln:6.6,cr:2.4},
 roar:{g:[2,13.5,6],l:[2,-13.5,6],tw:0,ln:-4.6,cr:1.4,ft:[-5,5,0,0]},
 brace:{g:[12,8,-3],l:[12,-8,-3],tw:0,ln:1,cr:3.4,ft:[-6,6,0,0]},
 heave:{g:[1,8,15],l:[1,-8,15],tw:0,ln:-3.4,cr:.6,ft:[-4,4,0,0]},
 bore:{g:[7,3,-15],l:[7,-3,-15],tw:0,ln:7,cr:7,ft:[-4,4,0,0]},
 clutch:{g:[4,1.5,-3],l:[4,-1.5,-4],tw:0,ln:3.4,cr:6.4,ft:[-3,3,0,0]},
 burst:{g:[-4,12,8],l:[-4,-12,8],tw:0,ln:-5.4,cr:-.6,ft:[-4,4,0,0]},
 aim1:{g:[14,3,-1],l:[-2,-8.5,-10],d:[1,0,0],tw:-.55,ln:.6,cr:1.2,ft:[4,-4,0,0]}};
const FISTSUP={g:[5,4.6,2],l:[9,-4.4,2],tw:.4,ln:.6,cr:1.8,ft:[-4,4,0,0]};
const gunLen=g_=>muzzleOf(g_,0)[0];
const gunIn=e=>{const w=e.k==='riveter'?'armgun':MECH[e.k]?.wp==='pistol'?'pistol':'';return w&&!lost(e,'R')?w:''};
// what it carries as a gun, for the drawing only (gunIn is what it fights with): the Marksman holds its Long Rifle in both hands
const rigGun=e=>gunIn(e)||(e.k==='marks'&&!lost(e,'R')?'rifle':'');
// the Marksman's rifle. aim: kneeling, stock to the shoulder, left hand under the barrel. port: across the body, muzzle up and to the left. hold = how far up the barrel the left hand is
const RIFLE={aim:{g:[9,2.4,-2.6],d:[1,0,0],hold:8,tw:-.35,ln:1.4,cr:3.6,ft:[5,-5,0,0]},port:{g:[5.5,4.6,-9.5],d:unit([.42,-.5,.76]),hold:9,tw:.15,ln:.3,cr:1,ft:[-3.5,3.5,0,0]},low:{g:[7.5,2.6,-8.5],d:unit([.9,-.1,-.42]),hold:8,tw:-.2,ln:.4,cr:1,ft:[-3.5,3.5,0,0]}}; // seen from the side it walks with the muzzle low and forward
function foeWants(e,R,dir,fwd,s,d,runs){if(e.folk&&e.st!=='idle')return folkWants(e,R,dir,fwd);const o=mechOf(e),st=e.st,gun=rigGun(e),blade=!!EDGES[o.wp]&&!lost(e,'R'),side=(sd,k)=>[(dir===2?sd*-4.8:.2)+k*1.7,sd*(dir===2?5.8:7),-14.6],left=e.chg>0?e.chg:(e.tm-since())/(FOES[e.k].boss?1:PACE.tempo),all=(e.tw||.5)/(FOES[e.k].boss?1:PACE.tempo),S_=STANCE,boss=FOES[e.k].boss;
 if(st==='dead')return['dead',S_.sag,.3];
 if(st==='idle')return['off',S_.off,.3];
 if(e.rk>0)return reelT(e)<.27?['flung',S_.flung,.07]:['sag',S_.sag,.28];
 if(e.flat&&st==='daze')return['flat',{...S_.sag,ln:8.6,cr:8.4+sin(clock*3)*.3,ft:[-9,7,0,0]},.07];
 if(boss&&st==='drop')return e.n===0?['coil',S_.coil,.2]:e.n<4?['tuck',{...S_.sag,ln:-1.4,cr:3.4,ft:[-3,5,7,10]},.16]:['fall',{...S_.sag,ln:7,cr:2,ft:[-9,-6,3,2]},.06];
 if(boss&&st==='bounce')return e.n&&e.up>9?['tuck',{...S_.sag,ln:1.5,cr:2,ft:[-3,4,3,4]},.08]:['coil',S_.coil,.1];
 if(e.stun>0||st==='daze')return['sag',{...S_.sag,ln:4+sin(clock*2.2)*.7,tw:.2+sin(clock*1.7)*.12},.2];
 if(gun==='rifle'&&!(e.sw&&s<STROKE+FOLLOW)&&!(st==='wind'&&e.wu)){const k=clamp(1-(S.time-(e.glsh??-9))/.32,0,1);
  if(e.glm==='aim'||k>0){const A=RIFLE.aim,q={...A,g:[A.g[0]-2.6*k,A.g[1],A.g[2]+.8*k],d:unit([1,0,.22*k]),ln:A.ln-1*k};return['aim',levelled(q,R.gu,dir,mirrored(R.q0),0),k>0?.05:.2]}
  const P_=dir===1?RIFLE.port:RIFLE.low;return['port',{...P_,g:[P_.g[0]-fwd*.8,P_.g[1],P_.g[2]]},.26]}
 if(gun){const own=gun==='armgun',q=own?{...armAim(WEAPONS.armgun,s<.5?s*2:-1,1,1,6),l:[1,-7.4,-13]}:{...S_.aim1};
  if(!own&&s<.5){const k=ease(s,0,.06)*(1-ease(s,.07,.5));q.g=[14-5*k,3,-1+3*k];q.d=dirOf(24*k,0);q.ln=.6-3*k}
  if(st==='wind'||st==='sight'||s<.5)return['aim',levelled(q,R.gu,dir,mirrored(R.q0),own),.2];if(own&&R.near)return['up',{g:[4.6,7.4,1.6],d:dirOf(82,0),l:[2,-7,-13],tw:.3,ln:-.4,cr:1.2,ft:[-3.5,3.5,0,0]},.24]; // barrel up beside its head, waiting for a line
  return ['low',{g:side(1,-fwd),l:side(-1,fwd),d:unit([.3,.1,-.95])},.26]}
 // a blow on its way through: it has the body until it has gone past, and longer if nothing else is waiting
 const w=e.sw,busy=['wind','draw','crouch','slam','shove','slabs'].includes(st)&&!(st==='slam'&&!e.n);
 if(w&&s<STROKE+FOLLOW*(busy?.26:.92))return['a'+w.n,blowPose(e,w,strokeT(s)),.05];
 if((st==='wind'||st==='shove'||st==='slam'&&e.n||st==='slabs')&&e.wu)return['a'+e.wu.n,blowPose(e,e.wu,windT(left+(boss&&st!=='wind'?0:STROKE),all+(boss&&st!=='wind'?0:STROKE),e.k==='headsman'&&e.wu.k==='slam'?.42:.72)*(e.wu.k==='mow'&&e.wu.b?.42/WOUND:1)),.14];
 {const q=RIVALS[e.k]&&rivalWants(e,R,dir,fwd,runs,left);if(q)return q}
 if(st==='wind')return['clutch',left<.13?S_.burst:S_.clutch,left<.13?.1:.22]; // a Burster folds up round its core, then it can't hold it in
 if(st==='draw')return['drawn',S_.drawn,.3];if(st==='dash')return['rush',S_.rush,.1];
 if(st==='crouch')return['coil',S_.coil,.24];if(st==='leap')return['leap',blowPose(e,{k:'slam',b:1},mix(.4,.8,ease(1-left/.42,0,1))),.12];
 if(st==='aim')return['load',S_.load,.24];if(st==='run')return['ram',{...S_.ram,l:[9.5+fwd,-6,-2],g:[11-fwd,6,-1]},.12];
 if(e.k==='oda'&&(st==='intro'||st==='idle'))return['crossed',{g:[5,-3.4,-1.4],l:[6,3.4,-.7],d:[0,-1,0],ld:[0,1,0],tw:0,ln:-.6,cr:1,ft:[-4,4,0,0]},.3]; // Oda waits with the arms folded
 if(boss){if(st==='rain'||st==='call'||st==='intro'||e.last==='call'&&st==='rest'&&e.tm>.4)return['roar',S_.roar,.22];if(st==='fan'||st==='rings'){const k=max(0,e.hitT||0)/.2;return['brace',{...S_.brace,g:[12-4*k,8,-3],l:[12-4*k,-8,-3],ln:1-3*k},.18]}
  if(st==='beams'||st==='sweep')return['spread',{...S_.brace,g:[8,12,-2],l:[8,-12,-2]},.2];if(st==='dive')return['bore',S_.bore,.3];if(st==='burst')return['heave',left>.5?S_.heave:S_.roar,.12]}
 if(e.k==='kettle')return['reach',{g:[8+fwd*2,4.6,-1.5],l:[8-fwd*2,-4.6,-1.5],ln:2.6,cr:1},.2];
 const shield=e.k==='bulwark'&&!lost(e,'L');
 if(R.near&&!runs){const b=sin(clock*2.6+(e.br??(e.br=random()*4)))*.5;if(blade)return['ready',{...S_.ready,g:[7,3.4,-9+b],...(o.wp2&&!lost(e,'L')?{g:[7,6,-9+b],l:[8,-6,-8+b],ld:unit([.86,.12,.48])}:TWOHAND[e.k]&&!lost(e,'L')?{hold:TWOHAND[e.k]}:{})},.26];
  if(!boss)return['ready',{...FISTSUP,g:[FISTSUP.g[0],4.6,FISTSUP.g[2]+b],l:shield?[9,-4,-4]:[9,-4.4,2+b]},.26]}
 if(blade){const L=LOW[dir],two=o.wp2&&!lost(e,'L'),q=dir!==2&&two?{g:[.6-fwd*2,7.8,-12.2],d:unit([.1,.36,-.93])}:{g:[L[0][0]-fwd*2,L[0][1],L[0][2]],d:L[1]},c=two?dir===2?CARRY.lowSide:CARRY.low:null;return['low',{...q,l:c?[c[0][0]+fwd*1.8,c[0][1],c[0][2]]:side(-1,fwd),ld:c&&c[1]},.28]}
 return['low',{g:side(1,-fwd),l:shield?[8.6+fwd*.6,-4.4,-5]:side(-1,fwd)},.28]}

// ---- what the body is doing right now. Worked out once a frame, as it is drawn: wherever it was, it moves from there, so nothing ever jumps ----
const rigOf=new WeakMap;
function foeAim(e,R,q,dt,s){const u=R.gu||(R.gu={on:0,a:0,kick:0}),on=e.k==='marks'?e.glm==='aim':e.st==='wind'||e.st==='sight'||s<.5,p=quarry(e),d=max(20,hypot(p.x-e.x,p.y-e.y)),h=R.grip||[0,-20],t=on&&e.st!=='wind'?e.dir:atan2(p.y-e.y,p.x-e.x),b=atan2(sin(t)*d-GUNZ-FOES[e.k].r+1-h[1],cos(t)*d-h[0]),a=clamp(angDiff(b,q),-1.25,1.25);
 if(R.q0!==undefined&&R.q0!==q)u.a+=angDiff(R.q0,q);R.q0=q;u.a=u.on<.05?a:u.a+angDiff(a,u.a)*min(1,dt*16);u.on+=((on?1:0)-u.on)*min(1,dt*(on?12:7))}
function foeNow(e){let R=rigOf.get(e);if(!R)rigOf.set(e,R={turn:{q:null},jo:0,jv:0,near:0,ht:0,op:0});const p=S.p,o=mechOf(e),f=FOES[e.k],z=o.big?2:1,now=S.time+since(),dt=R.seen===undefined?0:clamp(now-R.seen,0,.05),d=hypot(p.x-e.x,p.y-e.y),s=sliceT(e);R.seen=now;
 const q0=e.st==='idle'?PI/2:faced(e),d0=facing(q0),runs=e.st==='run',moving=!!e.mv&&e.st!=='dead'&&!f.fly&&!!o.lw,wk=(e.pwk??e.wk)+(e.wk-(e.pwk??e.wk))*clamp(since()*60,0,1),walk=floor(((runs?wk*1.8:wk*2.6)%WALK+WALK)%WALK*2)/2%WALK,ph=moving?walk/WALK:-1,ws=ph<0?0:cos(ph*PI*2-.3),fwd=d0===2?ws:armSwing(ph,d0,1);
 R.near=e.st==='walk'&&!e.stun&&d<(R.near?92:70)?1:0;
 if(rigGun(e))foeAim(e,R,q0,dt,s);const[k,to,T]=foeWants(e,R,d0,fwd,s,d,runs),P0=fitted(o,to),G=pose(moving?(runs?'r':'w')+walk:'s'),leg=q=>strideOf(o,z,G,d0,q),b=d0===1?-1:1,own=!!P0.ft&&!moving;
 if(!own){const a=leg(-b),c=leg(b);P0.ft=moving?[a.f,c.f,a.h,c.h]:[d0===2?-1.5*z:0,d0===2?1.5*z:0,0,0]}
 const t={g:P0.g,l:P0.l,d:P0.d||[1,0,0],ld:P0.ld||[1,0,0],e:P0.e||square(P0.d||[1,0,0],[-.35,0,-1]),b:P0.b,ft:P0.ft,spin:P0.spin||0,tk:0},P={...glide(R,now,['low','ready'].includes(k)?k+d0:k,k,T,t,own?k:moving?'walk':'stand')};
 // a hit rocks it back on its heels, on top of whatever it was doing
 if((e.ht||0)>R.ht+.03)R.jv+=e.ht>.2?26:15;R.ht=max(0,e.ht||0);if(dt){R.jv+=(-R.jo*380-R.jv*26)*dt;R.jo+=R.jv*dt}if(abs(R.jo)>.02&&!f.boss){const j=R.jo;P.b=[P.b[0]+j*.3,P.b[1]-j*4.2,P.b[2]+abs(j)*1.4];P.g=[P.g[0]-j*3,P.g[1]+j,P.g[2]+j];P.l=[P.l[0]-j*3,P.l[1]-j,P.l[2]+j]}
 const tn=turning(q0,now,R.turn),V=viewOf(q0,P.spin+mirrored(q0)*tn.left,tn.mu),legs=moving&&P.legs?(runs?'r':'w')+walk:'',calm=P.legs&&abs(P.b[0]-V.r)+abs(P.b[1])+abs(P.b[2])<.2,fr=o.lw||f.boss?calm?legs||'i'+floor(clock*2.4+(e.br??(e.br=random()*4)))%4:(legs?legs+'/':'')+bodyCode(P,V,!!legs):'s';
 return Object.assign(R,{V,P,fr,k,fwd,walk,moving,runs})}

// ---- drawing ----
// one plate of armour between two joints: lit along one side, dark along the other. pass 0 = the dark edge round it
function plate(x0,y0,x1,y1,w0,w1,r,pass){const dx=x1-x0,dy=y1-y0,V_=abs(dy)>=abs(dx),n=max(1,round(V_?abs(dy):abs(dx))),s=Math.sign(V_?dy:dx)||1,p0=round(V_?y0:x0),put=(c,q,j,L)=>{g.fillStyle=c;V_?g.fillRect(q,p0+j*s,L,1):g.fillRect(p0+j*s,q,1,L)};
 for(let j=pass?0:-1;j<=n+(pass?0:1);j++){const t=clamp(j/n,0,1),h=(w0+(w1-w0)*t)/2,c=V_?x0+dx*t:y0+dy*t,a=round(c-h),w=max(1,round(c+h)-a);if(!pass){put(LINE,a-1,j,w+2);continue}
  put(j===n&&n>3?r[2]:r[1],a,j,w);if(j===0&&n>3)put(r[0],a,j,w-1);else if(w>1){put(r[0],a,j,1);put(r[2],a+w-1,j,1);if(w>5)put(r[2],a+w-2,j,1)}}}
// the forearms of shapes.js, from the elbow to the wrist. out(n) = that far off to the side away from the body
const FOREARMS={
 plain(p,{r,w,z}){p(.1,1,w,max(2,w-z),r)},
 // a gas bottle strapped along it
 bottle(p,{r,w,z,A}){p(.08,1,w,max(2,w-z),r);const n=w/2+1.6*z,c=A('olive');p(-.34,.74,3*z,3*z,c,n);p(-.46,-.36,z,z,A('steel'),n);p(.08,.2,3*z,3*z,A('haz'),n,1)},
 // a drum of rounds on its side
 drum(p,{r,w,z,A}){p(.08,1,w,max(2,w-z),r);const c=A('dark');p(.2,.32,w+2*z,w+3.4*z,c,z);p(.32,.62,w+3.4*z,w+3.4*z,c,z);p(.62,.74,w+3.4*z,w+2*z,c,z);p(.4,.54,2*z,2*z,A('haz'),z,1)},
 // a block of iron you could knock a wall down with
 gauntlet(p,{r,w,z,A}){p(0,.42,max(2,w-z),w,r);p(.4,1.16,w+3*z,w+4*z,r,.6*z);p(.56,.64,w+3*z,w+3*z,deep(r),.6*z,1);p(1.06,1.16,w+4*z,w+4*z,A('steel'),.6*z,1)},
 stick(p,{r,jt,w}){p(0,.5,2,2,jt);p(.22,1,w,max(2,w-1),r);p(.5,.58,w,w,deep(r),0,1)},
 // a long shield down the outside
 ward(p,{r,w,z}){p(.08,1,w,max(2,w-z),r);const n=w/2+z;p(-.55,1.2,3.4*z,2.6*z,r,n);p(-.25,.95,z,z,deep(r),n,1)},
 // a kite shield
 kite(p,{r,w,z}){p(.1,1,max(2,w-z),max(2,w-z),r);const n=1.6*z;p(-.5,.26,z,w+2.4*z,r,n);p(.26,1.26,w+2.4*z,z,r,n);p(-.2,1,z,z,flat3([r[0],r[0],r[0],r[0]]),n,1)},
 // a blade that sweeps back past the elbow
 backblade(p,{r,w,z,A}){p(-1.05,.4,z,3*z,A('steel'),w/2+2.6*z,0,w/2);p(.1,1,w,max(2,w-z),r)},
 // a teardrop, all elbow
 runner(p,{r,w,z}){p(-.62,-.06,z,w+z,r,1.4*z,0,.4*z);p(-.1,1,w+1.6*z,max(2,w-2*z),r,.4*z);p(.1,.6,z,z,deep(r),.4*z,1)},
 // a sleeve in one piece that opens towards the hand, and the hand comes out of the middle of it
 sleeve(p,{r,w,z}){p(.04,.42,w,w+.6*z,r);p(.42,1.1,w+.6*z,w+4*z,r,0,0,.5*z)},
 // bare to the wrist, and there an iron with the end of its chain
 shackle(p,{r,w,z,A}){p(.04,.7,max(2,w-z),max(2,w-z),A('flesh'));p(.08,.24,w,w,r);p(.58,.98,w+2.4*z,w+2.4*z,A('steel'));p(.74,.82,w+2.4*z,w+2.4*z,A('dark'),0,1);p(.98,1.7,z,z,A('steel'),w/2+1.4*z)},
 // a hook that bends round the outside of it
 hook(p,{r,w,z,A}){const c=A('bone');p(.1,1,max(2,w-z),max(2,w-z),r);p(-.1,.34,2.4*z,2*z,c,w/2,0,w/2+3*z);p(.34,.86,2*z,1.6*z,c,w/2+3*z,0,w/2+2.6*z);p(.86,1.14,1.6*z,z,c,w/2+2.6*z,0,w/2+.6*z)},
 // a tower: two stones and two teeth
 turret(p,{r,w,z}){for(const s of[-1,1])p(-.34,.06,1.6*z,1.6*z,r,s*(w/2+.2*z));p(0,.5,w+2*z,w+2*z,r);p(.5,1.06,w+3*z,w+3*z,r);p(.2,.36,z,z,deep(r),0,1)},
 // discs on a rod
 coils(p,{r,w,z,A}){p(-.1,1,w-z*.4,w-z*.4,A('dark'));for(const u of[-.12,.32,.76])p(u,u+.08,w+3*z,w+3*z,r)},
 // strips of cloth, one of them loose
 wrap(p,{r,w,z,A}){p(-.7,.3,z,1.6*z,A('rust'),w/2+2.4*z,0,w/2-.4*z);p(.08,1,w,max(2,w-z),deep(r));for(const u of[.2,.46,.72])p(u,u+.1,w,w,r,0,1)},
 // an insect's: a swollen elbow, then nothing much, and barbs
 pincer(p,{r,w,z,A}){for(const u of[.62,.92])p(u,u-.2,z,z,A('bone'),z*.6,0,w/2+2.6*z);p(.3,1,2*z,2*z,r);p(-.22,.14,w+z,w+2.6*z,r,.6*z);p(.14,.44,w+2.6*z,w-z,r,.6*z)},
 // a spool of copper between two flanges
 spool(p,{r,w,z,A}){p(.02,1,2*z,2*z,r);p(.2,.7,w+1.4*z,w+1.4*z,A('orange'));for(const u of[.12,.66])p(u,u+.12,w+3.6*z,w+3.6*z,r);p(.9,1.02,w,w,r)},
 // thorns
 thorns(p,{r,w,z,A}){for(const u of[.06,.38,.7])p(u+.14,u-.24,2*z,z,A('bone'),w/2-z*.6,0,w/2+3.4*z);p(.05,1,w+.6*z,max(2,w-z),r)},
 // a box tied to it
 crate(p,{r,w,z,A}){p(.08,1,w,w,r);const n=w/2+2*z;p(-.24,.7,4.4*z,4.4*z,A('tan'),n);p(.02,.1,4.4*z,4.4*z,A('dark'),n,1);p(.4,.48,4.4*z,4.4*z,A('dark'),n,1)},
 // a ram: the rod runs behind the elbow, the head sits on the wrist
 piston(p,{r,w,z,A}){p(-.6,.6,2*z,2*z,A('steel'),w/2+.4*z);p(.05,.5,w,w,r);p(.46,.6,w+3*z,w+3*z,A('haz'),.4*z);p(.6,1.16,w+2.4*z,w+2.4*z,r,.4*z)},
 // two lances bound to it
 lances(p,{r,w,z,A}){p(.05,1,max(2,w-z),max(2,w-z),r);p(-.9,1.2,1.6*z,z,r,w/2+1.4*z);p(-.5,1.1,1.6*z,z,r,-w/2-.6*z);for(const u of[.24,.66])p(u,u+.08,w+3.4*z,w+3.4*z,A('bone'),.4*z,1)},
 // a drill's thread all the way down
 auger(p,{r,w,z}){p(-.6,1.04,w+3*z,max(2,w-z),r);for(const u of[-.42,-.02,.36,.72]){const n=(w+3*z-(u+.6)*2.6*z)/2;p(u,u+.14,z,z,deep(r),-n,1,n)}},
 // plain ones, for the people on the Landing and for whatever sits at the end of the city
 tube(p,{r,w,z}){p(.06,1,w,w,r);for(const u of[.34,.78])p(u,u+.09,w,w,[r[0],r[0],r[0],r[1]],0,1);p(.5,.56,w,w,deep(r),0,1)},
 bell(p,{r,w,z}){p(.08,1,max(2,w-1.4*z),w+2.4*z,r);p(.84,1,w+2*z,w+2.4*z,deep(r),0,1)},
 cuffs(p,{r,w,z}){p(.1,.6,max(2,w-z),max(2,w-z),r);p(.5,.72,w+z,w+z*1.4,r);p(.78,1.02,w+z*1.6,w+z*1.8,r)},
 brick(p,{r,w,z}){p(.06,.5,w+z*.8,w+z*.8,r);p(.56,1,w+z*.4,w,r);p(.2,.38,1,1,deep(r),0,1)}};
function foreArt([x1,y1],[x2,y2],X,o){const L=hypot(x2-x1,y2-y1)||1,nx=(x2-x1)/L,ny=(y2-y1)/L,out=x1<X?-1:1,sd=abs(nx)>=.6?Math.sign(nx):-Math.sign(ny||1)*out,at_=(u,n)=>[x1+(x2-x1)*u-ny*n*sd,y1+(y2-y1)*u+nx*n*sd];
 // one plate: from, to (0 = the elbow, 1 = the wrist), widths, colour, how far to the side where it starts and (m) where it ends. on = it lies on the plate under it, so it gets no edge
 // A(name) = a stuff of its own, whatever the arm is painted, darker on the arm that is further away
 const dim=o.r[2]===o.r[3]&&o.r!==WHITE,A=n=>dim?deep(RAMP[n]):RAMP[n];
 // One dark edge goes round all of it together: an edge round every plate would leave more edge than plate
 const P=[];(FOREARMS[o.fa]||FOREARMS.plain)((a,b,wa,wb,c,n=0,on=0,m=n)=>{if(on&&o.r===WHITE)return;P.push([...at_(a,n),...at_(b,m),wa,wb,o.r===WHITE?WHITE:c,on])},{...o,L,A});for(const q of P)if(!q[7])plate(...q.slice(0,7),0);for(const q of P)plate(...q.slice(0,7),1);
 if(o.tr&&o.r!==WHITE)plate(...at_(.7,0),...at_(.8,0),o.w,o.w,o.tr,1)}
// an arm: muscle at the joints, armour over the bones, and at the end a hand or whatever it has instead of one. part: 1 = down to the elbow, 2 = the rest
const WHITE=['#e9e6d8','#e9e6d8','#e9e6d8','#e9e6d8'];
// hand: 1 = beyond the wrist, 2 = the last of the forearm is the hand, 0 = none
function armArt(S_,E,H,{r,jt,u,w,arm,bl,hot,z=1,hand=1,fa,X=S_[0],tr,part=0}){const[x0,y0]=S_,[x1,y1]=E,[x2,y2]=H,L=hypot(x2-x1,y2-y1)||1,nx=(x2-x1)/L,ny=(y2-y1)/L,at_=(d,n=0)=>[x2+nx*d-ny*n,y2+ny*d+nx*n],M=r===WHITE?WHITE:RAMP.joint,m_=(a,b,t)=>a+(b-a)*t;
 const J=z>1?3:2;box(LINE,x1-J/2-1,y1-J/2-1,J+2,J+2); // the edge round the joint lies under the limb, or it would cut a thin arm in two
 if(part!==2)for(const q of[0,1]){plate(x0,y0,x1,y1,max(2,u-1),max(2,u-1),M,q);if(q)plate(m_(x0,x1,.12),m_(y0,y1,.12),m_(x0,x1,.8),m_(y0,y1,.8),u,u,r,1)}
 if(part!==1){const k=hand===2?.82:1;foreArt(E,[m_(x1,x2,k),m_(y1,y2,k)],X,{r,jt,w,z,fa,tr});if(hand===2){const v=min(w,w>4?4:3);for(const q of[0,1])plate(m_(x1,x2,.86),m_(y1,y2,.86),x2+nx*.6,y2+ny*.6,v,v,jt,q)}}
 box(jt[1],x1-J/2,y1-J/2,J,J);box(jt[0],x1-J/2,y1-J/2,1,1);
 if(!hand||hand===2||part===1)return;const seg=(a,b,wa,wb,c,q)=>{const A=at_(a),B=at_(b);plate(...A,...B,wa,wb,c,q)},st=r===WHITE?WHITE:RAMP.steel;
 if(arm==='ram'){for(const q of[0,1])seg(-z,3*z,w+2*z,w+2*z,st,q);seg(0,0,w+2*z,w+2*z,RAMP.joint,1)}
 else if(arm==='blade'){armBlade(...at_(-1),atan2(ny,nx),1,hot,bl||RAMP.bone,17);for(const q of[0,1])seg(-2.5,0,w,w-.6,jt,q)}
 else if(arm==='claw'){for(const n of[-1.6,0,1.6])for(let d=0;d<=5;d++){const[X,Y]=at_(d,n*(1+d*.12));box(LINE,X-1,Y-1,3,3)}for(const n of[-1.6,0,1.6])for(let d=0;d<=4;d++){const[X,Y]=at_(d,n*(1+d*.12));box(d>2?RAMP.bone[0]:jt[1],X,Y,1,1)}}
 else if(arm==='palm'){for(const n of[-2,-.7,.7,2])for(let d=0;d<=3;d++){const[X,Y]=at_(d+1,n*(.8+d*.22));box(LINE,X-1,Y-1,3,3)}for(const q of[0,1])seg(0,1.4*z,w,w,jt,q);for(const n of[-2,-.7,.7,2])for(let d=0;d<=3;d++){const[X,Y]=at_(d+1,n*(.8+d*.22));box(jt[d>2?0:1],X,Y,1,1)}}
 else if(arm==='gun'){for(const n of[-3,0,3])for(const q of[0,1]){const A=at_(-3,n),B=at_(8,n);plate(...A,...B,2,2,q&&n?st:RAMP.dark,q)}for(const q of[0,1])seg(-4,0,w+3,w+2,RAMP.slate,q)}
 else if(arm==='drill'){for(let d=0;d<16;d++){const v=max(1,(w+3)*(1-d/16)),[X,Y]=at_(d);box(LINE,X-v/2-1,Y-v/2-1,v+2,v+2)}for(let d=0;d<16;d++){const v=max(1,(w+3)*(1-d/16)),[X,Y]=at_(d);box((d+floor(clock*(hot?40:6)))%4<2?RAMP.steel[0]:RAMP.steel[2],X-v/2,Y-v/2,v,v)}}
 else{const v=max(2,min(w-1,z>1?6:3));for(const q of[0,1])seg(0,2.4*z,v,v-(z>1?1:0),jt,q);if(hot)seg(2.4*z,2.4*z,v,v,WHITE,1)}}
// A forearm that is a weapon: a faceted block from the elbow to where the hand would be, a fin swept back past the elbow, and a collar for whatever comes out of it. X = the middle of the body
function caseArt(E,H,X,{r,jt,w,kind,z=1}){const[x1,y1]=E,[x2,y2]=H,L=hypot(x2-x1,y2-y1)||1,nx=(x2-x1)/L,ny=(y2-y1)/L,out=x1<X?-1:1,sd=abs(nx)>=.6?Math.sign(nx):-Math.sign(ny||1)*out,at_=(d,n=0)=>[x1+nx*d-ny*n*sd,y1+ny*d+nx*n*sd],gun=kind==='armgun'||kind==='armchain',v=w+(gun?2:1)*z,d_=r===WHITE?r:deep(r);
 for(const q of[0,1])plate(...at_(-(gun?5:3)*z,(gun?2.4:1.6)*z),...at_(L*.7,1.2*z),2*z,v*.8,d_,q);
 for(const q of[0,1])plate(...at_(-1.4*z),...at_(L+(gun?.4:-.4*z)),v,v-(gun?.6:1),r,q);
 for(const q of[0,1])plate(...at_(L-(gun?.6:.4)*z),...at_(L+(gun?1.4:1.2)*z),v-(gun?.4:1),v-(gun?.4:1.4),gun?d_:jt,q);
 if(L>4.5&&r!==WHITE){const[a,b]=at_(L*.42,-.4);box(LINE,a-1,b-.5,2,1);if(gun){const[c,d]=at_(L*.72,-v*.5-.2);box(RAMP.haz[1],c-.5,d-.5,1,1)}}}
// The Bulwark's shield stands as tall as it does: a carrying loop on top, a wide plate with its corners cut and four slits in it, and a narrower tongue down to the floor.
// It has a front and an edge like anything else, so it narrows as it turns. n = which way it faces
const TOWER=j=>j<2?.36+j*.07:j<7?.5:j<10?.6+(j-6)*.13:j<22?1:j<24?.9-(j-22)*.12:j<35?.64:.58-(j-35)*.1,towers={};
function towerPic(W_,k,r,H_){const id=W_+'|'+k+'|'+r[1]+'|'+H_;if(towers[id])return towers[id];const TW=j=>TOWER(j*38/H_),lean=ceil(abs(k)*W_),w=W_*2+5,h=H_+lean*2+4,P=painter(w,h),c=W_+2,flat=W_>4,at_=(i,j,col)=>P.dot(c+i,2+lean+j+round(i*k),col);
 for(let j=0;j<H_;j++){const m=round(W_*TW(j)),up=round(W_*TW(max(0,j-1))),dn=j<H_-1?round(W_*TW(j+1)):-1;for(let i=-m;i<=m;i++){const a=abs(i);if(flat&&j>1&&j<4&&a<m-1)continue; // the loop to carry it by
   let v=i===-m||a>up||!j?0:i>=m-(flat?1:0)?3:a>dn?3:i>m*.45?2:1;if(flat){if(j>8&&i===-round(W_*.16))v=0;if(j>8&&i===1-round(W_*.16))v=2;if(j>25&&j<36&&a<=m-2)v=j===26||i===-m+2?3:i>m*.3?3:2;if(j===4)v=0}at_(i,j,r[v])}}
 if(flat)for(const s of[-1,1])for(let q=0;q<4;q++){const x=round(s*W_*(.34+q*.11));at_(x,14-q,LINE);at_(x,17+q,LINE)}
 return towers[id]=Object.assign(P.done(),{ox:c,oy:2+lean})}
function shieldArt(X,Y,n,V,q,H_=38){const w=H_*.24,a=see3(V,[-n[1]*w,n[0]*w,0]),W_=max(2,round(abs(a[0]))),k=clamp(round(a[1]/max(1,abs(a[0]))*Math.sign(a[0]||1)*8)/8,-1,1),im=towerPic(W_,W_>2?k:0,q,H_);g.drawImage(im,round(X)-im.ox,round(Y)-im.oy)}
// ---- holding something that is drawn on its own (an anchor, a saw, a door). want = up to two places on the screen, one for each hand. It gives back where the hands really get to: an arm is only so long
const carryOf=new WeakMap,armLen=o=>o.al*1.12;
function carry(e,want,stretch=1.12){const o=MECH[skin(e)],R=rigOf.get(e),f=FOES[e.k].r;let q=carryOf.get(e);if(!q)carryOf.set(e,q={});q.at=S.time;const sh=R?.sh||[[-o.W,-o.ll-o.th],[o.W,-o.ll-o.th]],has=[0,1].filter(i=>!lost(e,i?'L':'R')),near=(i,w)=>hypot(w[0]-e.x-sh[i][0],w[1]-e.y-f-sh[i][1]);
 let use=has;if(want.length===1&&has.length>1){const a=near(0,want[0]),b=near(1,want[0]),k=q.one;use=[k!=null&&abs(a-b)<16?k:a<=b?0:1];q.one=use[0]}else if(want.length>1&&has.length>1){const a=near(0,want[0])+near(1,want[1]),b=near(0,want[1])+near(1,want[0]);let w=a<=b;if(q.two!=null&&abs(a-b)<14)w=q.two;q.two=w;if(!w)want=[want[1],want[0]]}
 q.g=[null,null];const out=[];let off=null;use.forEach((i,n)=>{const w=want[min(n,want.length-1)],X=e.x+sh[i][0],Y=e.y+f+sh[i][1],dx=w[0]-X,dy=w[1]-Y,d=hypot(dx,dy)||1,m=armLen(o)*stretch;if(!off){const k=min(1,m/d);off=[X+dx*k-w[0],Y+dy*k-w[1]]}});off=off||[0,0];
 use.forEach((i,n)=>{const w=want[min(n,want.length-1)];q.g[i]=[w[0]+off[0],w[1]+off[1]];out.push(q.g[i])});return{off,at:out}}
function armsOut(e,H,sh,X,sy,x,y,dir,o){const q=carryOf.get(e);if(!q||S.time-q.at>.12)return;const f=FOES[e.k].r;for(const i of[0,1]){const w=q.g[i],h=H[i];if(!w||!h)continue;const hx=w[0]-e.x+x,hy=w[1]-e.y-f+y,ax=X+sh[i][0],ay=sy+sh[i][1],dx=hx-ax,dy=hy-ay,d=hypot(dx,dy)||1,L=max(armLen(o)/2,d/2+.1),b=sqrt(max(0,L*L-d*d/4)),s=(ax<X?-1:1)*(dy>=-4?1:-1)*(dir===2&&dx<0?-1:1);
  // the elbow points out and down
  let E=[ax+dx/2+dy/d*b,ay+dy/2-dx/d*b],F=[ax+dx/2-dy/d*b,ay+dy/2+dx/d*b];const ow=v=>(v[0]-X)*(ax<X?-1:1)*.7+v[1]*.6;h.E=ow(E)>ow(F)?E:F;h.x=hx;h.y=hy;h.z=dir===1?-6:6}}
// the fingers, laid over what it holds
function gripHand(e,x,y,big=1){const J=RAMP.iron;x=round(x);y=round(y);box(LINE,x-5,y-5,11,10);box(J[2],x-4,y-4,9,8);box(J[1],x-4,y-4,9,3);box(J[0],x-4,y-4,8,1);for(const k of[-2,1,4])box(J[3],x+k,y-3,1,6)}
// the body and both arms, each at its own depth. x, y = where it stands, y on the sole line
function foeBody(e,x,y,R,white,off){const k=skin(e),o=MECH[k],{V,P,fr}=R,dir=V.dir,q=skel(k,dir,fr),z=boneOf(o),big=o.big?2:1,m=dir===2?V.m:1,X=x+q.U*m,sy=y+3-q.h+q.top+(q.z>1?o.sh:4),im=mech(k,dir,fr,white,off,e.lost||''),sh=anchorsAt(V,q.P.tw||0,o.W),sd=(dir===1?-1:1)*V.M,L=[],put=(d,f)=>L.push([d,f]),r=white?WHITE:RAMP[o.main],jt=white?WHITE:RAMP[o.jt],bl=o.bl?RAMP[o.bl]:null,hot=!off&&sliceT(e)<.3,gun=rigGun(e),H=[];let tip=null;
 put(0,()=>blit(im,x-im.width/2,y-base(im)+3,V.flip));
 const hand=i=>{const own=!i&&gun==='armgun',v0=i?P.l:P.g,d0=i?P.ld:P.d,[v,d,e3]=own?stiffArm(V,P.b[0],o.W,i,v0,d0,P.tk,z):[v0,d0],c=see3(V,v),E=see3(V,e3||elbow(V,P.b[0],o.W,v,i,P.tk,z)),a=see3(V,d),e_=see3(V,P.e),t=i?o.wp2:gun||o.wp;return{x:X+c[0],y:sy+c[1],z:(c[2]+E[2])/2,E:[X+E[0],sy+E[1]],a:atan2(a[1],a[0]),k:clamp(hypot(a[0],a[1]),.22,1),zw:see3(V,[v[0]+d[0]*14,v[1]+d[1]*14,0])[2],type:t&&!(i===0&&!gun&&t==='pistol')?t:'',built:own,e:[e_[0],e_[1]],zh:c[2]}};
 for(const i of[0,1])H[i]=lost(e,i?'L':'R')?null:hand(i);
 armsOut(e,H,sh,X,sy,x,y,dir,o);
 if(gun&&H[0]&&R.gu){const u=R.gu,h=H[0],b=R.q0+u.a-(abs(cos(R.q0))>.5?u.kick*(cos(R.q0)<0?-1:1):0);h.a+=angDiff(b,h.a)*u.on;R.grip=[h.x-x,h.y-y];
  // a rifle turns about the right hand, so the left hand goes round with it and stays under the barrel
  const l=H[1];if(gun==='rifle'&&l&&P.hold){const n=hypot(l.x-h.x,l.y-h.y);l.x=h.x+cos(h.a)*n;l.y=h.y+sin(h.a)*n;l.a=h.a;l.type=''}}
 for(const i of[0,1]){const h=H[i];if(!h)continue;const far=dir===2&&i===(V.hs>0?1:0),dim=far||dir!==2&&P.legs&&R.fwd*(i?1:-1)*V.M*(dir===1?-1:1)<-.35,c=dim&&!white?deep(r):r,j=dim&&!white?deep(jt):jt,S_=[X+sh[i][0],sy+sh[i][1]],
   arm=n=>{armArt(S_,h.E,[h.x,h.y],{part:n,r:c,jt:j,u:max(2,o.aw-(o.aw>4?1:0)),w:o.fw,arm:h.type?'':o.arm,bl,hot,z:big,hand:!h.type,fa:o.fa,X});if(h.built&&n!==1)caseArt(h.E,[h.x,h.y],X,{r:c,jt:j,w:o.fw,kind:'armgun',z:big})},hold=()=>weaponArt(h.x,h.y,h.a,h.type,(hot&&e.sw&&e.sw.b)||e.st==='mow',h.type==='blade'||h.type==='cleaver'?bl:0,h.k,h.e);
  frontArm(put,H,i,{dir,far,arm,hold,jt:j,w:o.fw,pad:()=>padOver(im,i,round(x-im.width/2),round(y-base(im)+3),V.flip)});if(h.type){const L_=gun?gunLen(gun):(EDGES[h.type]?.L||29)-2;h.tip=[h.x+cos(h.a)*h.k*L_,h.y+sin(h.a)*h.k*L_]}else{const n=hypot(h.x-h.E[0],h.y-h.E[1])||1,L_=(TOOL[o.arm]||4)*big*.8;h.tip=[h.x+(h.x-h.E[0])/n*L_,h.y+(h.y-h.E[1])/n*L_]}}
 {const w=e.wu,lim=w&&STRIKES[w.k],i=!w?H[0]?0:1:w.b?w.m?1:0:lim==='leg'?-1:(lim==='L')!==!!w.m?1:0,a=H[0]?.tip,b=H[1]?.tip;tip=lim==='both'&&!w.b&&a&&b?[(a[0]+b[0])/2,(a[1]+b[1])/2]:i<0?null:gun?a:(i?b:a)||a||b||null}
 // its shield rides on the left forearm, square to you, and swings out of the way when it hits
 if(e.k==='bulwark'&&H[1]){const open=R.op=R.op+((shieldUp(e)?0:1)-R.op)*.22,n=unit([1-open*.75,-open,0]),D_=see3(V,[n[0]*3,n[1]*3,0]),h=H[1];put(dir===1?-4.6:dir===2?far2(V)?3.6:5.2:4.6,()=>{const T_=o.ll+o.th+o.hh+2;shieldArt(h.x+D_[0]+(dir===2?0:Math.sign(h.x-X)*2*(1-open)),y+D_[1]-T_+2-(e.st==='wind'?3:0),n,V,e.stun>0?RAMP.soot:RAMP.dark,T_)})}
 if(e.k==='bastion'&&slabsOf(e))slabArt(e,R,V,o,put,X,sy,white);
 if((e.sw||e.st==='mow')&&!off)foeSmear(e,o,x-e.x,y-e.y-FOES[e.k].r+1);
 L.sort((a,b)=>a[0]-b[0]).forEach(q=>q[1]());R.sh=sh.map(([a,b])=>[X+a-x,sy+b-y]);R.head=[X-x,y-base(im)+3+q.top-o.hh*.5-(big>1?2:1)-y];R.tip=tip;return tip}
const far2=V=>V.hs>0; // is the left arm the far one?
// the edge leaves a streak exactly where it has been
function foeSmear(e,o,dx,dy){const mow=e.st==='mow',s=mow?0:sliceT(e);if(!mow&&(strokeT(s)<.84||s>.27))return;const w=mow?e.wu:e.sw,B=RAMP[o.bl||'bone'],seen=new Set,S_=[];for(let i=0;i<=12;i++){const t=mow?mowT(e,i*.008):strokeT(max(0,s-i*.0045));if(mow?t<=.43:t<.84||t>1.3)break;S_.push(edgesOf(e,w,t))}
 const fade=min(1,(.27-s)*12);for(let i=1;i<S_.length;i++)S_[i].forEach((b,j)=>{const a=S_[i-1][j],f=1-i/13;if(!a)return;const n=min(24,ceil(max(hypot(a[2]-b[2],a[3]-b[3]),1)*1.2));g.fillStyle=f>.72?'#f4efdc':w.b?B[0]:f>.4?'#c9c3ad':'#8d8872';g.globalAlpha=f*(w.b?.8:.55)*fade;
  for(let k=0;k<n;k++){const v=k/n,x0=mix(a[0],b[0],v),y0=mix(a[1],b[1],v),x1=mix(a[2],b[2],v),y1=mix(a[3],b[3],v),L=hypot(x1-x0,y1-y0)*(w.b?.46:.5)*f;for(let r=0;r<L;r++){const u=1-r/(hypot(x1-x0,y1-y0)||1),X=round(x0+(x1-x0)*u+dx),Y=round(y0+(y1-y0)*u+dy),id=X*8192+Y;if(!seen.has(id)){seen.add(id);g.fillRect(X,Y,1,1)}}}});g.globalAlpha=1}
// a picture of it as it stands, for cutting up and for falling over. ax, ay = where its feet are in the picture
function foePic(e,off=0,white=0){if(!man(e))return beastPic(e,off,white);const o=mechOf(e),W_=o.big?230:130,H_=o.big?170:110,c=mk(W_,H_),x=c.getContext('2d',{willReadFrequently:true}),G=g,cw=castW,R=rigOf.get(e)?.P?rigOf.get(e):foeNow(e),sw=e.sw;e.sw=null;g=x;x.imageSmoothingEnabled=false;castW=[];try{foeBody(e,W_/2,H_-30,R,white,off)}finally{g=G;castW=cw;e.sw=sw}return{im:c,ax:W_/2,ay:H_-30,core:[W_/2+(R.sh?(R.sh[0][0]+R.sh[1][0])/2:0),H_-30+(R.sh?(R.sh[0][1]+R.sh[1][1])/2:0)+o.th*.4]}}
