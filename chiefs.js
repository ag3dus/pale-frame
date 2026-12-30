// ===== CHIEFS: the bosses you meet before the giants, in the council's cut: narrow waists, layered plates with hard corners, mirrored seams, small blunt faces =====
Object.assign(RAMP,{ink:['#666b6e','#3f4447','#2a2e30','#181b1c'],ash:['#aaa390','#7f7969','#545045','#302e29'],iron:['#7b7f80','#53585a','#373b3d','#212425'],coal:['#53585a','#33383a','#212526','#141617'],oxide:['#8f5e48','#684332','#472c21','#2b1b15'],moss:['#767a5e','#51553f','#373a2d','#22251d'],teal:['#66807c','#435a58','#2c3f3e','#1b2928'],wine:['#7c3f36','#562723','#391a18','#221010'],brass:['#a98a4c','#7a6233','#4c3c20','#2c2313']});
// a flat shape with corners, cut into dots. put gets the place and how bright it is there: 0 the lit edge, 1 the plate, 2 its turned side, 3 the dark edge
function cutPoly(Q,put,o={}){let l=1e9,r=-1e9,t=1e9,b=-1e9;for(const[x,y]of Q){l=min(l,x);r=max(r,x);t=min(t,y);b=max(b,y)}l=floor(l);r=ceil(r);t=floor(t);b=ceil(b);
 const has=(X,Y)=>{const x=X+.5,y=Y+.5;let c=false;for(let i=0,j=Q.length-1;i<Q.length;j=i++){const[a,p]=Q[i],[d,q]=Q[j];if(p>y!==q>y&&x<(d-a)*(y-p)/(q-p)+a)c=!c}return c},W=max(1,r-l),H=max(1,b-t);
 for(let y=t;y<b;y++)for(let x=l;x<r;x++)if(has(x,y)){const u=(x-l)/W,v=(y-t)/H,up=!has(x,y-1),lf=!has(x-1,y),dn=!has(x,y+1),rt=!has(x+1,y);put(x,y,o.flat?1:o.rim&&(up||lf||dn||rt)?3:o.rim?1:up||lf&&v<.6&&W>3?0:(dn||rt)&&(W>3||H>3)?3:u*.9+v*.6>(o.cut||.86)?2:1)}}
const mirrorOf=Q=>Q.map(([x,y])=>[-x,y]);
// a rimmed panel needs room for a rim, a face and a rim again: on anything smaller than 7 pixels a side the rim swallows the face and leaves a crooked outline, so small panels are one flat paint instead
const rimRoom=Q=>{let l=1e9,r=-1e9,t=1e9,b=-1e9;for(const[x,y]of Q){l=min(l,x);r=max(r,x);t=min(t,y);b=max(b,y)}return r-l>=7&&b-t>=7};
// L = [[paint, points, one = only once (in the middle)]..], drawn on both sides of X. U, V = how long 1 is. dim = the far side is a shade darker
function cutPlates(dot,L,X,Y,U,V,pal,o={}){for(const[c,Q,one]of L){const P=pal(c);for(const s of one?[1]:[-1,1]){const Q_=(s<0?mirrorOf(Q):Q).map(([x,y])=>[X+x*U,Y+y*V]);cutPoly(Q_,(x,y,k)=>dot(x,y,P[k]),(c==='iron'||c===1)&&!rimRoom(Q_)?{flat:1}:{rim:c==='iron'||c===1})}}}
// ---- heads: one drawing, cut from the front, from behind and turned. A turned head keeps its outline and moves what is on it to the right ----
// S = the skull and what is on all sides, F = the face, K = the back of the head. The paints are the letters of FACES
function cutFace(w,h,S,F,K){const view=(L,turn)=>{const G=Array.from({length:h},()=>Array(w).fill('.')),m=w/2,wrap=x=>turn?x+(m-abs(x))*.42*(1-abs(x)/m*.35):x;
  for(const[c,Q,one]of L)for(const s of one?[1]:[-1,1])cutPoly((s<0?mirrorOf(Q):Q).map(([x,y])=>[m+wrap(x),y]),(x,y,k)=>{if(G[y]?.[x]!==undefined)G[y][x]=c==='b'?'wxyz'[k]:typeof c==='string'?c:'1234'[clamp(k+c,0,3)]});return G.map(r=>r.join(''))};
 const a=view([...S,...F],0),b=view([...S,...K],0),c=view([...S,...F],1);return a.map((r,i)=>r+' '+b[i]+' '+c[i]).join('\n')}
const slitOf=(x,y,q=1)=>[['k',[[-x-1,y-1],[x+1,y-1],[x+1,y+q],[-x-1,y+q]],1],['e',[[-x,y],[x,y],[x,y+q],[-x,y+q]],1],['E',[[-1,y],[1,y],[1,y+q],[-1,y+q]],1]];
Object.assign(FACES,{
 // a block with a brow. One slit, level
 c_foreman:cutFace(15,11,[[1,[[-4,0],[4,0],[7.5,3],[7.5,7],[5,11],[-5,11],[-7.5,7],[-7.5,3]],1]],[[0,[[.5,0],[4,0],[7.5,3],[7.5,4],[.5,4]]],...slitOf(5,5),[0,[[1.5,7],[6,7],[4.5,11],[1.5,10]]],['t',[[-1,7],[1,7],[1,11],[-1,11]],1]],[[0,[[.5,1],[4,1],[6,4],[4,6],[.5,6]]],[2,[[1,7],[5,7],[4,10],[1,10]]]]),
 // a blunt mask between two cheek blades, one lens standing up
 c_governor:cutFace(13,14,[[2,[[3,1],[6.5,0],[6.5,8],[4,13],[3,10]]],[0,[[-3,0],[3,0],[5,4],[4.5,9],[2.5,14],[-2.5,14],[-4.5,9],[-5,4]],1]],[[1,[[1.5,1],[3,1],[4.5,4],[3.5,6],[1.5,5]]],[1,[[1.5,9],[4,8],[2.5,13],[1.5,13]]],['k',[[-1.5,3],[1.5,3],[1.5,10],[-1.5,10]],1],['e',[[-.5,4],[.5,4],[.5,9],[-.5,9]],1]],[[2,[[.5,2],[3,2],[4,5],[3,9],[.5,11]]]]),
 // the wedge of a drill bit, cut off short
 c_deepwell:cutFace(15,12,[[2,[[-5,0],[5,0],[7.5,4],[6,7],[-6,7],[-7.5,4]],1],[1,[[-5.5,5],[5.5,5],[3,12],[-3,12]],1]],[[0,[[.5,0],[5,0],[7.5,3],[.5,3]]],...slitOf(4,4),[0,[[.5,6],[5,6],[2.5,12],[.5,12]]],['4',[[1,8],[4,7],[3.5,8.2],[1,9.2]]]],[[1,[[.5,1],[4.5,1],[6,4],[.5,5]]],[2,[[.5,7],[4,7],[2.5,11],[.5,11]]]]),
 // a peaked cap over a plain mask
 c_harbor:cutFace(17,15,[[1,[[-5,0],[5,0],[7.5,3],[6.5,6],[-6.5,6],[-7.5,3]],1],['b',[[-5,6],[5,6],[5.5,10],[3,15],[-3,15],[-5.5,10]],1]],[[0,[[.5,0],[5,0],[7.5,3],[.5,4]]],['t',[[-1,1],[1,1],[1,4],[-1,4]],1],[1,[[-8.5,5],[8.5,5],[6,8],[-6,8]],1],...slitOf(3,9),['y',[[2,12],[4.5,11.5],[3,14],[2,14]]],['z',[[-.5,12],[.5,12],[.5,15],[-.5,15]],1]],[[2,[[-5,7],[5,7],[5.5,10],[3,15],[-3,15],[-5.5,10]],1],[1,[[-7,5],[7,5],[6,8],[-6,8]],1],[1,[[1,9],[4,9],[2.5,13],[1,13]]]]),
 // a surgeon's hood over a smooth plate
 c_osei:cutFace(13,14,[[1,[[-3,0],[3,0],[6.5,4],[6,10],[3,14],[-3,14],[-6,10],[-6.5,4]],1]],[[0,[[.5,0],[3,0],[6,4],[4.5,5],[.5,3]]],['b',[[-3.5,4],[3.5,4],[4.5,8],[2.5,13],[-2.5,13],[-4.5,8]],1],...slitOf(2.5,6),['y',[[1.5,10],[3.5,9.5],[2.5,12],[1.5,12]]],['z',[[-.5,9],[.5,9],[.5,13],[-.5,13]],1]],[[0,[[.5,1],[3,1],[5,5],[3,8],[.5,7]]],[2,[[.5,8],[4,8],[2.5,13],[.5,13]]]]),
 // a flat hat of plate, its rim cut in corners
 c_gardener:cutFace(17,14,[['b',[[-4.5,5],[4.5,5],[5,9],[3,14],[-3,14],[-5,9]],1],[1,[[-4,0],[4,0],[5.5,4],[-5.5,4]],1]],[[0,[[.5,0],[4,0],[5,3],[.5,3]]],...slitOf(2.5,8),['y',[[1.5,11.5],[3.5,11],[2.5,13],[1.5,13]]],['z',[[-.5,11],[.5,11],[.5,14],[-.5,14]],1],[2,[[-6,3],[6,3],[8.5,6],[4,7],[-4,7],[-8.5,6]],1],[0,[[.5,3],[6,3],[8.5,5],[.5,5]]]],[[2,[[-5,7],[5,7],[5,10],[3,14],[-3,14],[-5,10]],1],[2,[[-6,3],[6,3],[8.5,6],[4,8],[-4,8],[-8.5,6]],1],[1,[[.5,3],[6,3],[7.5,5],[.5,6]]]]),
 // a tall plate with a ledger's back: narrow, square, one slit
 c_clerk:cutFace(13,15,[[2,[[-3.5,0],[3.5,0],[6.5,3],[6,11],[3.5,15],[-3.5,15],[-6,11],[-6.5,3]],1]],[[1,[[.5,0],[3.5,0],[6,3],[5,6],[.5,6]]],['b',[[-3.5,5],[3.5,5],[4,10],[2.5,14],[-2.5,14],[-4,10]],1],...slitOf(2.5,7),['y',[[1.5,11],[3.5,10.5],[2.5,13],[1.5,13]]],['t',[[-.5,0],[.5,0],[.5,5],[-.5,5]],1]],[[1,[[.5,1],[3.5,1],[5.5,4],[4.5,9],[.5,9]]],[3,[[.5,10],[4,10],[3,14],[.5,14]]]]),
 // what is left of a council face: a plate and one slit
 c_seat:cutFace(13,12,[['x',[[-4,0],[4,0],[6.5,3],[5.5,8],[3,12],[-3,12],[-5.5,8],[-6.5,3]],1]],[['b',[[.5,0],[4,0],[6,3],[5,4.5],[.5,4]]],...slitOf(3.5,5),['y',[[1.5,8],[4.5,7.5],[3,11],[1.5,11]]],['z',[[-.5,7],[.5,7],[.5,12],[-.5,12]],1]],[['y',[[.5,1],[4,1],[4.5,7],[.5,9]]]]),
 // a great helm with a cross of seams
 c_doorman:cutFace(15,15,[[1,[[-4,0],[4,0],[7,3],[7.5,9],[4.5,15],[-4.5,15],[-7.5,9],[-7,3]],1]],[[0,[[1,0],[4,0],[6.5,3],[6.5,6],[1,6]]],...slitOf(5,7),[1,[[1,9],[6.5,9],[4.5,14],[1,14]]],['t',[[-1,0],[1,0],[1,6],[-1,6]],1],['t',[[-1,9],[1,9],[1,15],[-1,15]],1]],[[0,[[1,1],[4,1],[6,4],[6,7],[1,7]]],[2,[[1,8],[6,8],[4,14],[1,14]]]])});
// the same heads in your size
{const S_=(top,face,more=[],back=[])=>cutFace(9,9,[[1,top,1]],[...more,...face],back),T_=(x,y)=>[['k',[[-x-.5,y-1],[x+.5,y-1],[x+.5,y+1],[-x-.5,y+1]],1],['e',[[-x+.5,y-.5],[x-.5,y-.5],[x-.5,y+.5],[-x+.5,y+.5]],1]],B_=[[2,[[.5,3],[3.5,3],[2.5,8],[.5,8]]]];
 Object.assign(FACES,{
 c_foremans:S_([[-2.5,1],[2.5,1],[4.5,3],[4.5,6],[3,9],[-3,9],[-4.5,6],[-4.5,3]],T_(3.5,5),[[0,[[.5,1],[2.5,1],[4.5,3],[.5,3]]],[0,[[1,6],[3.5,6],[2.5,9],[1,9]]]],B_),
 c_governors:S_([[-2.5,0],[2.5,0],[3.5,3],[3,6],[1.5,9],[-1.5,9],[-3,6],[-3.5,3]],[['k',[[-1.5,2],[1.5,2],[1.5,7],[-1.5,7]],1],['e',[[-.5,3],[.5,3],[.5,6],[-.5,6]],1]],[[2,[[2.5,1],[4.5,0],[4.5,5],[2.5,8]]]],B_),
 c_deepwells:S_([[-3,0],[3,0],[4.5,3],[1.5,9],[-1.5,9],[-4.5,3]],T_(3,3),[[0,[[.5,0],[3,0],[4,2],[.5,2]]],[0,[[.5,5],[3,5],[1.5,9],[.5,9]]]],B_),
 c_harbors:S_([[-3,0],[3,0],[4.5,2],[3.5,4],[2,9],[-2,9],[-3.5,4],[-4.5,2]],T_(2.5,5),[['b',[[-3,4],[3,4],[2,9],[-2,9]],1],[0,[[-4.5,2],[4.5,2],[4,4],[-4,4]],1]],B_),
 c_oseis:S_([[-2,0],[2,0],[4.5,3],[4,6],[2,9],[-2,9],[-4,6],[-4.5,3]],T_(2.5,4),[['b',[[-3,3],[3,3],[2,8],[-2,8]],1]],B_),
 c_gardeners:S_([[-2.5,0],[2.5,0],[3.5,3],[3,6],[2,9],[-2,9],[-3,6],[-3.5,3]],T_(2.5,5),[['b',[[-3,4],[3,4],[2,9],[-2,9]],1],[0,[[-4.5,2],[4.5,2],[3.5,4],[-3.5,4]],1]],[[1,[[-4.5,2],[4.5,2],[3.5,4],[-3.5,4]],1]]),
 c_clerks:S_([[-2.5,0],[2.5,0],[4,2],[3.5,7],[2,9],[-2,9],[-3.5,7],[-4,2]],T_(2.5,4),[['b',[[-2.5,3],[2.5,3],[2,8],[-2,8]],1]],B_),
 c_doormans:S_([[-2.5,0],[2.5,0],[4.5,2],[4.5,6],[3,9],[-3,9],[-4.5,6],[-4.5,2]],T_(3.5,4),[['t',[[-.5,0],[.5,0],[.5,3],[-.5,3]],1],[0,[[1,6],[4,6],[2.5,9],[1,9]]]],B_)})}
// ---- chests: across in half widths, down in heights. H = as far down as the hips ----
const palOf=(c,A)=>n=>typeof n==='number'?n?deep(A):A:n==='line'?['#1d1f1d','#1d1f1d','#1d1f1d','#1d1f1d']:n==='J'?c.J:n==='T'?c.TR||c.J:RAMP[n]||A;
const cutChest=(f,front,back,r)=>({f,spine:1,r,d(B,c){cutPlates(B.dot,typeof front==='function'?front(c):front,c.x,c.y,c.w/2,c.h,palOf(c,c.A))},bk(B,c){for(let j=round(c.y+c.h*.7);j<c.y+c.H;j++){const b=floor((j-c.y)/c.z)%2,X=c.at?c.at(j):c.x;B.R(X-c.z,j,2*c.z,1,(b?RAMP.coal:RAMP.iron).map(v=>v),{clean:1})}cutPlates(B.dot,back,c.x,c.y,c.w/2,c.h,palOf(c,c.A))}});
const CBACK=[[1,[[.04,.02],[.6,-.04],[1,.24],[.78,.6],[.3,.5]]],[0,[[.2,.08],[.56,.06],[.8,.26],[.62,.46],[.34,.36]]],['coal',[[.06,.52],[.62,.66],[.42,1],[.06,1]]]];
Object.assign(CHESTS,{
 cforeman:cutChest([1,1.04,.9,.66,.56],[['coal',[[-.5,.4],[.5,.4],[.42,1.04],[-.42,1.04]],1],[0,[[.1,.04],[.62,-.08],[1.06,.12],[.98,.44],[.5,.62],[.1,.46]]],['iron',[[.28,.12],[.6,.05],[.88,.18],[.82,.36],[.5,.46],[.28,.36]]],['T',[[.12,.52],[.5,.68],[.44,.76],[.12,.62]]],[0,[[.1,.68],[.42,.8],[.34,1.05],[.1,1.05]]],['ash',[[-.1,0],[.1,0],[.14,.36],[0,.6],[-.14,.36]],1]],CBACK),
 cgovernor:cutChest([.7,.9,.7,.44,.36],c=>[['coal',[[-.4,.3],[.4,.3],[.3,1.1],[-.3,1.1]],1],[0,[[.12,.02],[.62,-.12],[1.02,.1],[.74,.48],[.36,.62],[.12,.4]]],['iron',[[.3,.12],[.6,.03],[.78,.14],[.6,.38],[.36,.44]]],[0,[[.14,.52],[.4,.7],[.24,1.12],[.1,1.04]]],['coal',[[-.12,.04],[.12,.04],[.16,.5],[0,.96],[-.16,.5]],1],['T',[[-.05,.14],[.05,.14],[.05,.6],[-.05,.6]],1]],CBACK),
 cdeepwell:cutChest([1,1.04,.92,.66,.56],[['coal',[[-.56,.4],[.56,.4],[.46,1.04],[-.46,1.04]],1],[0,[[0,.12],[.5,-.06],[1.04,.1],[.92,.4],[.42,.58],[0,.72]]],[1,[[.14,.2],[.52,.08],[.86,.18],[.78,.32],[.4,.44],[.14,.52]]],['iron',[[0,.74],[.4,.62],[.6,.62],[.44,.8],[0,.92]]],[0,[[0,.94],[.4,.84],[.34,1.06],[0,1.1]]]],CBACK),
 charbor:cutChest([.84,.94,.8,.56,.5],c=>{const L=(c.H/c.h)+.5;return[['coal',[[-.46,.4],[.46,.4],[.4,1.04],[-.4,1.04]],1],[0,[[.28,.02],[.68,-.1],[1.02,.12],[.84,.48],[.44,.66],[.28,.5]]],['iron',[[.44,.12],[.68,.04],[.84,.16],[.7,.38],[.44,.46]]],[0,[[.28,.7],[.5,.76],[.42,1.05],[.28,1.05]]],['T',[[.03,.02],[.28,-.02],[.34,L-.3],[.18,L],[.03,L-.2]]],['wine',[[.1,.1],[.2,.08],[.24,L-.4],[.17,L-.26],[.1,L-.36]]],['brass',[[.03,.52],[.3,.44],[.3,.52],[.03,.6]]]]},CBACK),
 cosei:cutChest([.8,.92,.7,.44,.4],[['coal',[[-.38,.4],[.38,.4],[.32,1.08],[-.32,1.08]],1],['teal',[[.1,.02],[.66,-.1],[1,.12],[.74,.5],[.36,.66],[.1,.42]]],[0,[[.16,.02],[.56,-.08],[.76,.1],[.58,.36],[.34,.46],[.16,.3]]],['T',[[.4,.52],[.66,.46],[.38,.74],[.3,.7]]],[0,[[.08,.56],[.32,.74],[.24,1.08],[.08,1.02]]],['iron',[[-.08,.02],[.08,.02],[.1,.5],[0,.68],[-.1,.5]],1]],CBACK),
 cgarden:cutChest([.92,1,.8,.54,.48],[['coal',[[-.44,.4],[.44,.4],[.38,1.05],[-.38,1.05]],1],[0,[[.06,.04],[.6,-.08],[1.02,.1],[.9,.5],[.5,.44],[.2,.7],[.06,.56]]],[1,[[.2,.14],[.58,.04],[.84,.16],[.76,.34],[.48,.3],[.2,.5]]],['ash',[[.24,.72],[.52,.5],[.6,.58],[.3,.82]]],['ash',[[.2,.86],[.44,.68],[.5,.76],[.24,.96]]],['T',[[-.06,.06],[.06,.06],[.1,.54],[0,1.02],[-.1,.54]],1]],CBACK),
 cclerk:cutChest([.74,.86,.66,.44,.38],c=>{const L=(c.H/c.h)+.7;return[['coal',[[-.36,.4],[.36,.4],[.3,1.08],[-.3,1.08]],1],[0,[[.22,0],[.64,-.12],[1,.12],[.76,.5],[.38,.68],[.22,.5]]],['iron',[[.36,.1],[.62,.02],[.8,.15],[.62,.4],[.36,.5]]],['T',[[-.2,-.02],[.2,-.02],[.24,.5],[.18,L-.2],[0,L],[-.18,L-.2],[-.24,.5]],1],['ash',[[-.04,.08],[.04,.08],[.05,L-.5],[-.05,L-.5]],1],['ash',[[.1,.2],[.2,.17],[.21,.24],[.1,.27]]],['ash',[[.1,.36],[.21,.33],[.21,.4],[.1,.43]]]]},CBACK),
 cdoor:cutChest([.98,1.02,.88,.62,.54],[['coal',[[-.5,.4],[.5,.4],[.42,1.05],[-.42,1.05]],1],[0,[[.03,.02],[.6,-.06],[1.04,.1],[.96,.46],[.56,.66],[.03,.78]]],[1,[[.16,.12],[.56,.05],[.84,.16],[.78,.38],[.48,.52],[.16,.6]]],[0,[[.26,.2],[.52,.14],[.68,.22],[.64,.34],[.44,.42],[.26,.46]]],['T',[[-.05,0],[.05,0],[.05,.8],[-.05,.8]],1],[0,[[.03,.84],[.46,.74],[.38,1.06],[.03,1.06]]]],CBACK)});
// ---- shoulders: out and down, in parts, from the middle of the joint ----
// the inset panels a shoulder was first drawn with (paint 'iron' or 1) are left out: they drew as closed rimmed boxes that read as letters. The open panel lines laid over them (bossdetail.js) carry the detail. over = a layer laid over a pad, drawn whole
const SCRIBE='#1d1f1d',scribeRun=(B,P,lt)=>{const on=new Set;for(let k=0;k+1<P.length;k++){let x0=round(P[k][0]),y0=round(P[k][1]);const x1=round(P[k+1][0]),y1=round(P[k+1][1]),dx=abs(x1-x0),dy=-abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;for(;;){on.add(x0+','+y0);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}}for(const q of on){const[x,y]=q.split(',').map(Number);B.dot(x,y,SCRIBE);if(!on.has(x+','+(y+1)))B.dot(x,y+1,lt)}};
const PADK=.82,cutPad=(L,over)=>(B,{x,y,w,h,s,C,z,TR})=>{const X=x+w/2,c={J:RAMP.joint,TR};for(const[n,Q]of L){if(!over&&(n==='iron'||n===1))continue;const Q_=Q.map(([a,b])=>[X+s*a*z*PADK,y+(b*PADK+.4)*z]);if(n==='scribe'){scribeRun(B,Q_,palOf(c,C)(0)[0]);continue}cutPoly(Q_,(i,j,k)=>B.dot(i,j,palOf(c,C)(n)[k]),(n==='iron'||n===1)&&!rimRoom(Q_)?{flat:1}:{rim:n==='iron'||n===1})}};
Object.assign(PADS,{
 // the head of a ram, cut square
 cram:cutPad([['coal',[[-2,3],[5,4],[5.6,10],[2,11.6]]],[0,[[-5.4,.6],[-1,-5],[8.4,-6.6],[10.4,-3.4],[9.4,3.4],[3,7.6],[-4,4.4]]],['iron',[[-2.6,.4],[0,-3.2],[5.6,-4.2],[5.2,1.4],[2,4],[-1.8,2.6]]],['T',[[7.4,-6.2],[8.8,-5.8],[8.4,4],[7,5]]]]),
 // two blades swept up and out behind a small cap
 cvane:cutPad([['coal',[[-1,2],[5,-6],[13,-13],[8,-1],[3,5]]],[0,[[-2,1],[0,-7],[4.4,-15],[4.6,-5],[2.4,3]]],['iron',[[-.2,-1],[1.4,-6.6],[3.2,-9.6],[3.2,-4.6],[1.8,.6]]],[0,[[-4.4,-.6],[1,-3.4],[5.4,-.6],[1.6,6],[-2.6,4]]],['T',[[-2.4,.6],[3,.4],[1.6,2.6],[-1.4,2.4]]]]),
 // a drill's three steps, out to a point
 cbit:cutPad([['coal',[[-3,3],[5,3],[3,10],[-1,8]]],[0,[[4,-3.4],[8,-2.4],[14,2],[8,3.4],[4,4.4]]],[0,[[1,-5],[6,-4],[7,4.6],[1,6]]],[0,[[-5.4,0],[-2,-5.6],[2.4,-5.4],[3.4,6],[-3,4.6]]],['iron',[[-2.6,-3.6],[1,-3.6],[1.6,-2.6],[1.6,3.4],[-2.6,3.4]]]]),
 // a long plate that hangs, cut like a sail
 csail:cutPad([['coal',[[-3,2],[5,2],[7,13],[4,17],[0,9]]],[0,[[-5,0],[-1,-4.6],[8.6,-8],[8.4,3],[5,12],[1.4,6.6],[-4,4]]],['iron',[[-2.4,0],[0,-2.8],[5.6,-5],[5.4,1.6],[4,7],[1.6,3.4],[-1.8,2]]],['T',[[7,-7.4],[8.6,-8],[8.4,3],[5,12],[4.6,10.4],[6.8,2.6]]]]),
 // three blades, one over the other
 cleaf:cutPad([['coal',[[-1,5],[4,5],[10,15],[2,11]]],[0,[[-2,1],[5,1.4],[12.4,10],[3,8]]],[0,[[-4.4,-.6],[0,-4],[6,-3.6],[14,3.4],[4,4.6],[-3,3.4]]],['iron',[[-2,-.2],[.4,-2.2],[5,-1.8],[8.6,1.6],[2.4,2.6],[-1.4,1.8]]]]),
 // a wedge with thorns down its edge
 cthorn:cutPad([['ash',[[2,-4],[7,-11],[6,-3]]],['ash',[[6,-3],[13,-6.4],[8,1.4]]],['ash',[[6,1],[12,2.4],[5,6]]],['coal',[[-2,3],[5,3],[4,10],[1,12]]],[0,[[-5.4,.4],[-2,-4.4],[7.4,-5.6],[8.6,1],[3,8],[-3.6,4.4]]],['iron',[[-2.8,.2],[-.8,-2.6],[4.8,-3.2],[5.4,.4],[2,4.6],[-1.8,2.6]]]]),
 // pages of plate, squared off
 cfile:cutPad([['coal',[[-2,4],[7,3],[7.4,9],[-.6,11]]],['T',[[-3,1.4],[9,.2],[9.2,3.4],[-2,6]]],[0,[[-5,-.6],[0,-4],[9.4,-6.4],[10,-1],[-3.4,2.6]]],['iron',[[-2.4,-.6],[.8,-2.6],[7,-4.2],[7.4,-2],[-1,1]]]]),
 // a door leaf over each shoulder
 cdoor:cutPad([[0,[[-5,0],[-2,-5],[8.6,-6.4],[8.6,10],[5,12.6],[-1,9],[-3.6,4.4]]],[1,[[-1.4,-3.6],[6,-3.6],[6,1.4],[-1.4,1.4]]],[1,[[-1.4,3.2],[6,3.2],[6,7.6],[4.8,8.6],[-1.4,8.6]]],['T',[[7.2,-6.2],[8.6,-6.4],[8.6,10],[7.2,11]]]])});
// ---- forearms ----
const FA_=(more)=>(p,o)=>{const{r,w,z,A}=o;p(-.5,.08,z,w,r,1.2*z,0,.3*z);p(.04,.34,w-z*.4,w+z*.8,r);p(.34,1.04,w+z*.8,max(2,w-z*1.4),r);p(.16,.8,max(2,w*.3),z,A('iron'),0,1);more?.(p,o)};
Object.assign(FOREARMS,{csabre:FA_(),
 cram:(p,{r,w,z,A})=>{p(.02,.5,w,w+z,r);p(.46,.6,w+z,w+3*z,r,.3*z);p(.6,1.0,w+3*z,w+3*z,r,.3*z);p(1.0,1.16,w+3*z,w+z,A('iron'),.3*z);p(.68,.76,w+3*z,w+3*z,A('brass'),.3*z,1)},
 clance:FA_((p,{r,w,z,A})=>{p(-.2,1.2,1.8*z,1.4*z,A('coal'),w/2+.5*z);p(.3,.42,w+3.4*z,w+3.4*z,A('iron'),.6*z,1)}),
 cbore:(p,{r,w,z,A})=>{p(-.4,.06,z,w+2.6*z,r,.4*z);p(.04,.36,w+3.4*z,w+2.4*z,r);p(.36,.7,w+2.6*z,w+1.2*z,A('iron'));p(.7,1.04,w+1.6*z,w-z*.4,r)},
 cedge:FA_((p,{w,z,A})=>{p(-.4,.9,z,2.2*z,A('iron'),w/2+1.2*z,0,w/2+.2*z)})});
FISTS.cram='wide';FISTS.cbore='taper';FISTS.csabre=FISTS.cedge=FISTS.clance='slim';
// ---- hips: plates that hang over the thighs and come to a point. l = how long ----
const cutHips=(l,mid)=>(B,c)=>{const{X,y,H,z,A,D,TR,dir}=c,q={J:RAMP.joint,TR},P=(n,Q,s)=>cutPoly(Q.map(([a,b])=>[X+s*a*z,y+b*z]),(i,j,k)=>B.dot(i,j,palOf(q,A)(n)[k])),h=H/z;
 for(const s of[-1,1]){if(dir!==2)P(s<0?0:0,[[h*.5,-3],[h+1,-3.6],[h+3.4,l*.4],[h+2,l],[h*.75,l*.4]],s)}if(dir===2)P(0,[[-h*1.1,-2.4],[h*.7,-2.6],[h*.6,l*.3],[-h*.4,l],[-h*1.4,l*.6]],1);
 for(const s of[-1,1])P('coal',[[0,-3],[h*.8,-3.4],[h*.5,-.6],[0,3.4]],s);if(mid&&dir!==1)P(mid,[[-1.6,-2.4],[1.6,-2.4],[1.8,1.4],[0,4],[-1.8,1.4]],1)};
HIPS.cblade=cutHips(7,0);HIPS.clong=cutHips(15,0);HIPS.cshort=cutHips(4.4,0);
// it has no legs: a keel of blades hangs where they would be
HIPS.ckeel=(B,{X,y,z,A,TR})=>{const c={J:RAMP.joint,TR};for(const s of[-1,1])for(let j=0;j<9*z;j++)B.dot(X+s*(3+j*.12)*z+sin(j*.35)*z*.7,y+2*z+j,RAMP.flesh[j%5?1:0]);cutPlates(B.dot,[['coal',[[-2.4,-3],[2.4,-3],[1.6,6],[0,15],[-1.6,6]],1],[0,[[.4,-3.4],[4,-4.4],[4.8,-.6],[2.6,3.6],[.4,.6]]],['iron',[[1.4,-2.6],[3,-3],[3.4,-.8],[2.2,1.4]]],[0,[[.4,2.4],[2.4,4.6],[1.8,8.4],[.4,6.6]]],[0,[[.4,8],[1.7,9.6],[.4,15]]],['T',[[-.5,-2],[.5,-2],[.5,1.6],[-.5,1.6]],1]],X,y,z,z,palOf(c,A))};
SOLES.cfoot=[2.8,2,1,0];
Object.assign(GAMS,{csabre:{t:[1,0],s:[0,-1],foot:'cfoot',knee:'gap',on:[[1,-.24,.86,12.4,10,0,0,1,.4],[1,.04,.6,2,1,0,0,1.6,.8,'iron']]},cpost:{t:[1,1],s:[1,1],foot:'block',knee:'gap',on:[[1,-.24,.9,13,12,0,0,.8,.4],[1,.06,.66,3,2,0,0,1.6,1,'iron']]}});
{const C=(k,o)=>{const m=MECH[k];Object.assign(m,o);roomFor(m)};
C('foreman',{eye:'#e08a34',hd:'c_foreman',hs:'c_foremans',main:'ink',jt:'joint',tr:'brass',pack:'none',ch:'cforeman',hp:'cshort',pd:'cram',fa:'cram',lg:'cpost',wst:'bare'});
C('governor',{eye:'#e0a24a',hd:'c_governor',hs:'c_governors',main:'ash',jt:'joint',tr:'brass',pack:'none',ch:'cgovernor',hp:'ckeel',pd:'cvane',fa:'clance',wst:'bare'});
C('deepwell',{hd:'c_deepwell',hs:'c_deepwells',main:'oxide',jt:'joint',hr:'iron',tr:'brass',pack:'none',ch:'cdeepwell',hp:'cshort',pd:'cbit',fa:'cbore',lg:'cpost',wst:'bare'});delete MECH.deepwell.hb;roomFor(MECH.deepwell);
C('master',{hd:'c_harbor',hs:'c_harbors',main:'ink',hr:'ink',tr:'wine',ch:'charbor',hp:'clong',pd:'csail',fa:'csabre',lg:'csabre',wst:'bare'});
C('osei',{hd:'c_osei',hs:'c_oseis',main:'ash',hr:'teal',cr:'ash',tr:'wine',jt:'joint',ch:'cosei',hp:'cblade',pd:'cleaf',fa:'cedge',lg:'csabre',wst:'bare'});
C('gardener',{hd:'c_gardener',hs:'c_gardeners',main:'moss',hr:'moss',cr:'moss',tr:'wine',jt:'joint',ch:'cgarden',hp:'cblade',pd:'cthorn',fa:'csabre',lg:'csabre',wst:'bare'});
C('clerk',{hd:'c_clerk',hs:'c_clerks',main:'ink',hr:'ink',cr:'ink',tr:'teal',jt:'joint',ch:'cclerk',hp:'clong',pd:'cfile',fa:'csabre',lg:'csabre',wst:'bare'});
C('doorman',{hd:'c_doorman',hs:'c_doormans',main:'wine',hr:'wine',cr:'wine',tr:'brass',ch:'cdoor',hp:'cblade',pd:'cdoor',fa:'cram',lg:'cpost',lr:'ink',wst:'bare'})}
MECH.chair.hd='c_seat';MECH.chair.eye='#e0a24a';roomFor(MECH.chair);
