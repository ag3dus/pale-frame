// ===== BOSS DETAIL: hand-drawn extras on the bosses' plates (Dec 28: hand detail the bosses before the giants). Each part keeps its drawing and gets a second layer: trim strips, rivets, vent slots, grooves =====
// a rivet: one small square, drawn as a lit dot in the trim colour; a slot: a thin dark bar
const bxRv=(x,y,c='T',r=.62)=>[c,[[x-r,y-r],[x+r,y-r],[x+r,y+r],[x-r,y+r]]],bxSlot=(x0,x1,y,h=.9,c='coal')=>[c,[[x0,y],[x1,y],[x1,y+h],[x0,y+h]]];
const bxPad=(k,L)=>{const f=PADS[k];if(!f)return;const g=cutPad(L,1);PADS[k]=(B,o)=>{f(B,o);g(B,o)}};
const bxChest=(k,L)=>{const c0=CHESTS[k];if(!c0)return;const d=c0.d;c0.d=function(B,c){d.call(this,B,c);cutPlates(B.dot,L,c.x,c.y,c.w/2,c.h,palOf(c,c.A))}};
// a raised panel: drawn in the plate's own paint, so it gets the same lit top edge and dark lower edge as everything else
const bxS2=(x0,x1,y,h=.05,c='coal')=>[c,[[x0,y],[x1,y],[x1,y+h],[x0,y+h]]],bxV=(x,y0,y1,w=.9,c='coal')=>[c,[[x,y0],[x+w,y0],[x+w,y1],[x,y1]]];
// the light pass shades every plate by its own paint and its slope, so a panel in the plate's own paint melts back into it. A panel is cut out instead: a dark seam on top and left (the recess in shadow), a lit seam on the bottom and right edges
const bxSeam=(P,Q,w,c)=>{const dx=Q[0]-P[0],dy=Q[1]-P[1],L=Math.hypot(dx,dy)||1,nx=-dy/L*w,ny=dx/L*w;return[c,[P,Q,[Q[0]+nx,Q[1]+ny],[P[0]+nx,P[1]+ny]]]};
function bxP(Q,w=.75){const L=[],n=Q.length;let cx=0,cy=0;for(const[x,y]of Q){cx+=x/n;cy+=y/n}for(let i=0;i<n;i++){const P=Q[i],R=Q[(i+1)%n],mx=(P[0]+R[0])/2-cx,my=(P[1]+R[1])/2-cy,lit=mx*.6+my*.8>0;const dx=R[0]-P[0],dy=R[1]-P[1],in_=(-dy*(cx-P[0])+dx*(cy-P[1]))>0?1:-1;L.push(bxSeam(P,R,w*in_,lit?'iron':'coal'))}return L}
// panel lines the mecha way: three straight runs, open at both ends, never a closed box. Each run is a one-pixel scribe in the outline's own dark, a dark the light pass does not reshade, so it shows on any plate. They start on the panel's upper-left side, so the same panel reads the same on both shoulders
function bxPo(Q){const n=Q.length;let cx=0,cy=0;for(const[x,y]of Q){cx+=x/n;cy+=y/n}let i0=0,best=1e9;for(let i=0;i<n;i++){const P=Q[i],R=Q[(i+1)%n],v=((P[0]+R[0])/2-cx)*.6+((P[1]+R[1])/2-cy)*.8;if(v<best){best=v;i0=i}}i0=(i0+n-1)%n;const run=[];for(let q=0;q<=min(3,n-1);q++)run.push(Q[(i0+q)%n]);return[['scribe',run]]}
const bxQ=(x0,y0,x1,y1,w,sk=0)=>bxP([[x0,y0+sk],[x1,y0],[x1,y1],[x0,y1+sk]],w),bxQo=(x0,y0,x1,y1,w,sk=0)=>bxPo([[x0,y0+sk],[x1,y0],[x1,y1],[x0,y1+sk]],w);
// the Foreman: two panels on each ram head, one vent, the brass edge
bxPad('cram',[['T',[[-1.6,-4.8],[8.2,-6.6],[8.8,-5.2],[-.8,-3.4]]],...bxQo(6.2,-4.6,9,-.4,0,.3),...bxPo([[-3.6,2.8],[1.4,4.4],[1,6.6],[-3,5]]),bxSlot(6,8.6,2.2)]);
bxChest('cforeman',[...bxP([[.66,.1],[.94,.18],[.9,.4],[.64,.36]]),bxS2(.16,.34,.82),bxS2(.16,.3,.92)]);
bxPad('cvane',[['T',[[.9,-5.6],[4,-14.2],[4.6,-13.6],[1.8,-5]]],...bxPo([[-3.4,.2],[1,-2],[1.4,2.6],[-2.6,3.4]])]);
bxChest('cgovernor',[...bxP([[.66,.06],[.92,.14],[.78,.4],[.6,.34]]),bxS2(.15,.3,.76),bxS2(.15,.27,.88)]);
bxPad('cbit',[bxV(6.4,-2.4,3.2),bxV(9.6,-1.2,2.6),...bxPo([[-4,-1],[-1.6,-4.2],[1.6,-4],[1.8,0],[-3.4,1]])]);
bxChest('cdeepwell',[...bxP([[.2,.22],[.5,.14],[.74,.22],[.66,.32],[.4,.38],[.2,.42]]),bxS2(.06,.32,.78),bxS2(.06,.28,.86)]);
bxPad('csail',[['iron',[[1,-5.6],[7.6,-7.4],[7.8,-6],[1.2,-4.2]]],...bxPo([[-1.4,0],[3.6,-2],[3.8,3],[.6,3.6]]),...bxPo([[4.4,5],[6.8,1.6],[7.4,2.8],[5.6,7.6]])]);
bxChest('charbor',[...bxP([[.48,.14],[.8,.18],[.68,.4],[.48,.42]]),bxS2(.32,.44,.82),bxS2(.32,.42,.92)]);
bxPad('cleaf',[...bxPo([[-2.6,0],[.6,-2],[5.4,-1.8],[7.6,1.2],[-1,2]])]);
bxChest('cosei',[...bxP([[.2,.08],[.5,0],[.68,.12],[.52,.32],[.24,.38]]),bxS2(.12,.26,.76),bxS2(.12,.24,.88)]);
// dark plates read better: the two light tones of the bosses' own dark paints go up a step, so a dark plate's lit edge stands off the plate next to it (the darker shapes aren't well defined)
{const up=(c,d)=>{const[L,a,b]=arLab(arHex(c));return arOut(arRgb([L+d,a,b]))};for(const k of['ink','coal','iron','oxide','wine','teal','moss']){const R=RAMP[k];if(!R)continue;R[0]=up(R[0],.05);R[1]=up(R[1],.04);R[2]=up(R[2],.06);R[3]=up(R[3],.015)}}
// the arms and legs: a forearm ram gets a cap, two cut grooves and a second band; the post legs a groove and a brass knee band
{const f=FOREARMS.cram;FOREARMS.cram=(p,o)=>{f(p,o);const{w,z,A}=o;p(.62,.655,w+3*z,w+3*z,A('iron'),.3*z);p(.86,.9,w+3*z,w+3*z,A('iron'),.3*z);p(.9,.93,w+3*z,w+3*z,A('coal'),.3*z);p(.3,.34,w+z*.4,w+z*.6,A('brass'))}}
GAMS.cpost.on.push([1,.3,.35,13.4,12.8,0,0,.8,.4,'coal'],[1,.7,.76,12.8,12.2,0,0,.8,.4,'brass']);
// the Gardener: the base plate gets a raised panel, the thorns a dark vein
bxPad('cthorn',[['coal',[[3.4,-4.2],[6.2,-9.6],[6.6,-9],[4,-3.6]]],['coal',[[7,-2.4],[11.8,-5.6],[12,-4.8],[7.4,-1.6]]],...bxPo([[-4,1],[-1,-3],[3.2,-3.2],[3.6,0],[-3,2.4]])]);
bxChest('cgarden',[...bxP([[.26,.18],[.56,.1],[.78,.18],[.7,.3],[.46,.28],[.26,.42]]),bxS2(.32,.46,.6),bxS2(.32,.44,.7)]);
// the Clerk: files with ruled lines and a tab
bxPad('cfile',[['iron',[[-1.6,3.6],[8,2.4],[8.1,3],[-1.4,4.2]]],['coal',[[-1.4,4.8],[7.6,3.6],[7.7,4.2],[-1.2,5.4]]],['T',[[2,-4.6],[3.6,-5],[3.7,-3.4],[2.1,-3.1]]],...bxPo([[-3.4,.6],[.6,-1.8],[6.6,-3.4],[6.8,-1.4],[-2,1.8]])]);
bxChest('cclerk',[...bxP([[.4,.1],[.66,.04],[.74,.16],[.6,.34],[.4,.4]]),bxS2(.4,.56,.58),bxS2(.4,.54,.66)]);
// the Doorman: each door gets two raised panels in its frames, hinges and a handle
bxPad('cdoor',[...bxPo([[-.6,-2.4],[4.8,-3],[4.8,.6],[-.4,1.2]]),...bxPo([[.2,4.2],[4.8,3.8],[4.8,7.4],[1,6.6]]),['iron',[[7.4,-4.4],[8.4,-4.4],[8.4,-2.4],[7.4,-2.4]]],['iron',[[7.4,5.4],[8.4,5.4],[8.4,7.4],[7.4,7.4]]],['brass',[[5.6,1.4],[7,1.2],[7,2.2],[5.6,2.4]]]]);
bxChest('cdoor',[...bxP([[.3,.24],[.5,.2],[.62,.26],[.58,.34],[.42,.4],[.3,.42]]),bxS2(.1,.3,.9),bxS2(.1,.28,1)]);
