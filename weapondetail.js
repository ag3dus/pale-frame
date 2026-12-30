// ===== WEAPON LOOKS: the hand weapons redrawn cleaner (Dec 28: weapons get a detail pass, and may be reworked to look better; no stray dots, the hammer redone from scratch). Each face is one flat tone with one lit edge and one shadowed edge, so the shape reads at a glance =====
// sword: a steel knob, a dark wrapped grip, a crossguard lit on top, and a blade in three clean runs (shadow side, middle ridge, bright edge) with the original slanted point. No nicks
swordArt=function(px,e,hot){const P=RAMP.pearl,st=RAMP.steel,run=(a,b,n,w,col)=>{for(let d=a;d<b;d+=.5)px(typeof col==='function'?col(d):col,d,n,w)};
 run(-9,4,0,4,LINE);run(4,30,0,5,LINE);run(30,33.5,e,3,LINE);for(let n=-4.5;n<=4.5;n+=.5)px(LINE,3,n,4);
 run(-8,-6,0,2,hot?'#fff6e6':st[1]);run(-6,2,0,2,d=>(Math.floor(d)&1)?RAMP.dark[1]:RAMP.dark[0]);
 run(5,28,-e,1,hot?'#ffe9c4':st[2]);run(5,30.5,0,1,hot?'#fff6e6':P[1]);run(5,32.5,e,1,hot?'#fff':'#e4e1d3');
 for(let n=-3.5;n<=3.5;n+=.5)px(hot?'#fff6e6':n*e>0?P[0]:st[2],3,n,2);for(let n=-3.5;n<=3.5;n+=.5)px(hot?'#fff':n*e>0?'#e4e1d3':st[1],2.5,n*.9,1)};
// knife: a dark blade with one bright edge along its whole length, clipped at the point, a steel bow over the knuckles
knifeArt=function(px,e,hot){const P=RAMP.pearl,D_=RAMP.dark,S_=RAMP.steel,run=(a,b,n,w,col)=>{for(let d=a;d<b;d+=.5)px(col,d,n,w)};
 run(-5,4,0,4,LINE);run(3,15,0,5,LINE);run(15,18,e,3,LINE);run(-4,2,0,2,D_[1]);run(-4,2,-e,1,D_[0]);for(let n=-3;n<=3;n+=.5)px(LINE,2.5,n,3);for(let n=-2;n<=2;n+=.5)px(n*e>0?P[0]:S_[1],2.5,n,1);
 run(4,14,-e,1,hot?'#ffe9c4':D_[1]);run(4,15,0,1,hot?'#fff6e6':D_[0]);run(4,17,e,1,hot?'#fff':P[0])};
// cleaver: the same outline, filled flat, with one shadow line along the spine and one bright line along the cutting edge
(()=>{const c0=cleaverArt;cleaverArt=function(px,q,hot,B){c0(px,q,hot,B);if(hot)return;const w=Math.min(1,Math.abs(q)*1.15),s=q<0?-1:1,bow=d=>s*w*((d-7)*(d-7)*.013-.8),half=d=>(d<12?2.4+(d-6)*.2:d<23?3.6+(d-12)*.05:Math.max(.5,4.2-(d-23)*.55))*(.42+.58*w);
 for(let d=6.5;d<29.5;d+=.5){const h=half(d);for(let n=-h;n<=h;n+=.5)px(B[1],d,bow(d)+n,1)}
 for(let d=6.5;d<29.5;d+=.25){const h=half(d);if(h<1.2)continue;for(let v=-.2;v<=1.1;v+=.25){px(B[2],d,bow(d)-s*(h-v),1);px(B[0],d,bow(d)+s*(h-v),1)}}}})();
// hammer: rebuilt. A steel block on a dark haft: the head has a lit side, a shadowed side, a bright striking face at its end, and a dark iron collar round its middle where the haft goes through
(()=>{const w0=weaponArt;weaponArt=function(x,y,a,type,hot,bl,k=1,e){if(type!=='hammer'){w0.apply(this,arguments);return wExtra(x,y,a,type,hot,k)}
 const c=Math.cos(a),s=Math.sin(a),f=c>=0?1:-1,px=(col,d,n,w=1)=>{if(wcut&&(d<wcut[0]||d>wcut[1]))return;d*=k;box(wdim?dimmed(col):col,x+c*d-s*n-w/2,y+s*d+c*n-w/2,w,w)},st=RAMP.steel,dk=RAMP.dark,H=hot?['#fff','#fff6e6','#ece7d2','#d6d3c2']:null;
 if(Math.sin(a)>.6&&castW.length<6)castW.push([x,y,a]);
 for(let d=-6;d<15;d+=.5)px(LINE,d,0,4);for(let d=13;d<=23;d+=.5)for(let n=-7.5;n<=7.5;n+=.5)px(LINE,d,n,2);
 for(let d=-5;d<15;d+=.5)px(H?H[2]:(Math.floor(d/2)&1?dk[0]:dk[1]),d,0,2);px(H?H[1]:st[1],-5.5,0,2);
 for(let d=14;d<=22;d+=.5)for(let n=-6.5;n<=6.5;n+=.5){const lit=n*f<-4,dark=n*f>4;px(H?H[lit?0:dark?2:1]:lit?st[0]:dark?st[2]:st[1],d,n,1)}
 for(let n=-6.5;n<=6.5;n+=.5){px(H?H[0]:'#d9d6c8',22,n,1);px(H?H[2]:st[3],14,n,1)}
 for(let d=17;d<=19;d+=.5)for(let n=-6.5;n<=6.5;n+=.5)px(H?H[3]:n*f<-4?dk[0]:dk[2],d,n,1)}})();
// spear and chain cutter keep their shape; the spear head is split down its ridge, lit on one side, and the cutter's housing gets a lit edge
function wExtra(x,y,a,type,hot,k){if(hot||!(type==='spear'||type==='cutter'))return;const c=Math.cos(a),s=Math.sin(a),f=c>=0?1:-1,px=(col,d,n,w=1)=>{if(wcut&&(d<wcut[0]||d>wcut[1]))return;d*=k;box(wdim?dimmed(col):col,x+c*d-s*n-w/2,y+s*d+c*n-w/2,w,w)},st=RAMP.steel;
 if(type==='spear'){for(let d=23;d<31;d+=.5){const h=Math.max(.5,(5-(d-22)*.45)/2);for(let n=.5;n<h;n+=.5)px(st[2],d,n*f,1);px(st[0],d,-.5*f,1)}}
 else for(let d=-2.5;d<6.5;d+=.5)px(st[0],d,-1.5*f,1)}

// scythes: the same shape, cleaned. The pole is one dark tone with a lit line down one side and a wrapped grip where the hands go, in place of yellow specks along its length; the rust speck on the edge is gone
// a scythe blade cut from a beam colour (bRed and the like) glows like any beam blade: it is drawn in that colour's glowing twin
// a scythe seen edge-on (its blade pointing at you) still shows most of its blade, so it never reads as a bare pole with a lump on top
scytheArt=function(x,y,a,k,e,hot,type='scythe'){const Q=SCY[type],c=cos(a),s=sin(a),bm=r=>/^b[A-Z]/.test(r)&&typeof twinOf==='function'?twinOf(RAMP[r]):RAMP[r],P=bm(Q.r),G_=bm(Q.edge||Q.r),st=RAMP.steel,dk_=RAMP[Q.pole],dot=(col,X,Y,w)=>box(wdim?dimmed(col):col,X-w/2,Y-w/2,w,w),at_=d=>[x+c*d*k,y+s*d*k],[ex,ey]=(()=>{const L_=hypot(e[0],e[1]);if(L_>=.72)return e;const d_=L_>.05?[e[0]/L_,e[1]/L_]:[-s,c];return[d_[0]*.72,d_[1]*.72]})(),el=hypot(ex,ey),
  // a blade: out from the head the way the edge faces, its tip bent back towards you
  bl=(d,u)=>[x+c*d*k+ex*Q.L*u-c*k*Q.bow*u*u,y+s*d*k+ey*Q.L*u-s*k*Q.bow*u*u],n=ceil(Q.L*1.2*max(.3,el)),f=clamp(.3+el*1.1,.3,1),two=!!Q.block,top=Q.at[0]+3,up=c>=0?-1:1,
  slab=(H_,a,b,col)=>{for(let d=a;d<=b;d+=.6)for(let n=-H_;n<=H_;n+=.6){if(abs(n)>H_-max(0,2.4-min(d-a,b-d)))continue;const q=at_(d);dot(col(d,n),q[0]-s*n*up,q[1]+c*n*up,1)}};
 const A_=wcut?max(-15,wcut[0]):-15,B_=wcut?min(Q.end,wcut[1]):Q.end+4;for(let d=A_;d<B_;d+=.8){const q=at_(d);dot(LINE,...q,4)}
 if(!wcut){for(const b of Q.at)for(let j=-4;j<=n;j++){const u=j/n,q=bl(b,u*.98);dot(LINE,...q,max(3,((j<0?Q.fat+1.6:Q.fat+2.6)-(Q.fat+.6)*max(0,u))*f))}if(two)slab(5.4,Q.end-1.6,top+1,()=>LINE);else for(let d=Q.end-2;d<=top;d+=.8)dot(LINE,...at_(d),7)}
 for(let d=A_;d<min(Q.end,B_);d+=.5){const q=at_(d),gr=d>-5&&d<3;dot(gr?(floor(d)&1?RAMP.haz[2]:RAMP.haz[1]):dk_[1],...q,2);if(!gr)dot(dk_[0],q[0]+s*up*.5,q[1]-c*up*.5,1)}
 if(wcut)return;
 if(two)slab(4.2,Q.end-.4,top-.2,(d,n)=>n>2.6?st[0]:n<-2.6?st[3]:d>top-1.8?st[0]:st[1]); // a slab of a head, its corners knocked off
 else{for(let d=Q.end-1;d<=top-1;d+=.8){const q=at_(d);dot(d<Q.end+1?st[2]:st[1],...q,d<Q.end+2?4:5)}const[hx,hy]=at_(Q.at[0]);for(let j=0;j<=4;j++)dot(st[2],hx-ex*(3+j),hy-ey*(3+j),max(1,4-j))} // the head, and the spur on its back
 for(const b of Q.at){for(let j=2;j<=n;j++){const u=j/n,q=bl(b,u),w=max(1,(Q.fat-(Q.fat-.8)*u)*f);dot(hot?'#ffe9c4':P[Q.dark],...q,w)}
  for(let j=2;j<=n;j++){const u=j/n,q=bl(b,u),w=max(.6,1.7-1.3*u)*f;dot(hot?'#fff':G_.core||G_[0],q[0]+c*k*w,q[1]+s*k*w,1)}}}
// twin scythe: thicker blades (Dec 28: they read too thin)
SCY.twinscythe.fat=4.8;
// guns: the barrels read as one solid piece. The gaps between ribs under a barrel are closed, so they stop showing as a row of specks, and the barrel's top row is bright steel, so each barrel has one lit edge along its whole length
(()=>{const fix=t=>{if(!t)return t;const R=t.split('\n');let lit=false;return R.map(r=>{let s=r;for(let i=0;i<3;i++)s=s.replace(/([5678])\.(?=\1)/g,'$1$1');if(!lit&&/5{4,}/.test(s)){lit=true;s=s.replace(/5{4,}/g,m=>'s'.repeat(m.length))}return s}).join('\n')};
 for(const k in GUNART){const G=GUNART[k];G.side=fix(G.side);if(G.top)G.top=fix(G.top)}if(typeof gunPics!=='undefined')gunPics.clear()})();
// the railgun's gap between its rails: one flat dark tone when it is not charging, in place of a checker of two darks
(()=>{const g0=gunColor;gunColor=function(ch,i,j,glow,spin){if(ch==='g'&&!(glow>.02))return '#15160f';return g0(ch,i,j,glow,spin)};if(typeof gunGrids!=='undefined')for(const k in gunGrids)delete gunGrids[k];if(typeof gunPics!=='undefined')gunPics.clear()})();

// arm blade: the same blade, with a dark iron collar where it comes out of the forearm. A blade in a beam colour is drawn in its glowing twin, so it glows
// the blade's angle is snapped to the clean pixel slopes (flat, 1 in 2, 1 in 1, 2 in 1, upright), so its edges step evenly and never turn into a saw
const BLADE_SNAP=(()=>{const r=[];for(let q=0;q<4;q++)for(const t of[0,Math.atan(.5),Math.PI/4,Math.atan(2)])r.push(q*Math.PI/2+t);return r})(),snapBlade=a=>{let b=a,d=9;for(const t of BLADE_SNAP){const e=Math.abs(Math.atan2(Math.sin(a-t),Math.cos(a-t)));if(e<d){d=e;b=t}}return b};
armBlade=function(x,y,a,k,hot,B,L=28){a=snapBlade(a);if(Array.isArray(B)&&B!==RAMP.bone&&B!==RAMP.steel&&typeof twinOf==='function')B=twinOf(B);const c=cos(a),s=sin(a),V_=abs(s)>=abs(c),m=V_?abs(s):abs(c),n=max(3,round(L*k*m)),q=(V_?c:s)/m,way=Math.sign(V_?s:c)||1,w=max(3,round(3/m)),up=V_?c>=0?1:-1:-1,x0=round(x),y0=round(y),
  row=(col,j,i,l)=>{const o=round((V_?x:y)+q*j-w/2)+(up>0?i:w-i-l);g.fillStyle=wdim?dimmed(col):col;V_?g.fillRect(o,y0+way*j,l,1):g.fillRect(x0+way*j,o,1,l)},cut_=j=>j>n-5?ceil((j-n+5)/5*(w-1)):0;
 // the point narrows from both sides, so its last rows stay one solid blade and no dark seam runs beside it
 const lo_=j=>floor(cut_(j)/2),hi_=j=>w-ceil(cut_(j)/2);
 for(let j=0;j<=n+1;j++){const J=min(j,n);row(LINE,j,lo_(J)-1,hi_(J)-lo_(J)+2)}
 for(let j=0;j<=n;j++){const a_=lo_(j),b_=hi_(j);for(let i=a_;i<b_;i++)row(hot?i===b_-1?'#fff':i>a_?'#fff6e6':'#ffe9c4':j<2?(i===b_-1?RAMP.iron[0]:RAMP.iron[2]):(i===b_-1?B.core||B[0]:B[i===a_&&b_-a_>2?2:1]),j,i,1)}};
// arm drill: the same cone and turning bands, with a dark collar at its base and a solid bright point in place of the tiny bands at the tip
(()=>{const w0=weaponArt;weaponArt=function(x,y,a,type,hot,bl,k=1,e){const r=w0.apply(this,arguments);if(type!=='armdrill'||hot)return r;
 const c=Math.cos(a),s=Math.sin(a),f=c>=0?1:-1,px=(col,d,n,w=1)=>{if(wcut&&(d<wcut[0]||d>wcut[1]))return;d*=k;box(wdim?dimmed(col):col,x+c*d-s*n-w/2,y+s*d+c*n-w/2,w,w)},st=RAMP.steel,half=d=>Math.max(.5,Math.max(1,7-d*.4)/2-.5);
 for(let d=-1;d<17;d+=.5){const h=half(d);if(d>=12){for(let n=-h;n<=h;n+=.5)px(n*f>h-.6?st[1]:st[0],d,n,1);continue}
  if(d<1){for(let n=-h;n<=h;n+=.5)px(n*f<-h+.6?RAMP.iron[0]:RAMP.iron[2],d,n,1);continue}}}})();
