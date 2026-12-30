// ===== ART: hue-shifted shading. Every 4-tone ramp keeps its 4 tones and its values; light tones lean warm, dark tones lean cool =====
// Rules taken from the style references: shadows go cooler and a little more colored, lights go warmer, the darkest tone is a deep cool dark, not a grey.
const ART={warm:18,cool:-44,satL:.016,satD:.06,lift:.012,deep:.03,hueL:80,hueD:280};
const arHex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const arLin=c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4,arGam=c=>c<=.0031308?12.92*c:1.055*c**(1/2.4)-.055;
function arLab([r,g,b]){r=arLin(r);g=arLin(g);b=arLin(b);const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
 return[.2104542553*l+.793617785*m-.0040720468*s,1.9779984951*l-2.428592205*m+.4505937099*s,.0259040371*l+.7827717662*m-.808675766*s]}
function arRgb([L,a,b]){const l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;
 return[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s].map(c=>clamp(arGam(c),0,1))}
const arOut=v=>'#'+v.map(c=>round(c*255).toString(16).padStart(2,'0')).join('');
// move a color's hue toward a target hue by up to d degrees, and add chroma
function arPull(hex,toward,d,dc,dL){const[L,a,b]=arLab(arHex(hex));let C=Math.hypot(a,b),H=Math.atan2(b,a)*180/PI;const t=toward;let diff=((t-H+540)%360)-180;const step=C<.02?diff:clamp(diff,-abs(d),abs(d));H+=step;C+=dc;const r=H*PI/180;return arOut(arRgb([L+dL,C*Math.cos(r),C*Math.sin(r)]))}
function arShift(R){if(!Array.isArray(R)||R.length<3||R.some(c=>typeof c!=='string'||c[0]!=='#'||c.length!==7))return;const n=R.length;
 for(let i=0;i<n;i++){const u=i/(n-1);R[i]=u<.5?arPull(R[i],ART.hueL,ART.warm*(1-u*2),ART.satL*(1-u*2),ART.lift*(1-u*2)):arPull(R[i],ART.hueD,ART.cool*(u*2-1),ART.satD*(u*2-1),-ART.deep*(u*2-1))}}
// ramps that make their own light (beam blades) keep their colours: light is light. Joints are shifted, and the set that glows on a surge learns the new colours
const arSkip=new Set(Object.values(MECH).map(m=>m.bl).filter(Boolean).map(k=>RAMP[k]).filter(Boolean));
const arDone=new Set;function arAll(){for(const k in RAMP){const R=RAMP[k];if(!arDone.has(R)&&!arSkip.has(R)){arDone.add(R);arShift(R)}}for(const R of[cW,cB,cG,cN,cY,cE,cM,cPink,cD,cS,cO,cI,cT].filter(Boolean))if(!arDone.has(R)){arDone.add(R);arShift(R)}}
arAll();
for(const r of['joint','flesh',...Object.values(MECH).map(m=>m.jt)])for(const c of(RAMP[r]||[]).slice(0,3)){const v=parseInt(c.slice(1),16);if(!JOINTED.has(v)){JOINTED.add(v);JOINT0.push(v)}}

// ---- detail on every sleek plate (giants, bosses, the newer machines): shade bands meet in a checker, rivets sit in the corners of big plates, the lit top edge glints ----
const DT={dith:1,band:1.3,rivet:1,rv:6,glint:1};
plateRun=function(g,P,r,o){let y0=1e9,y1=-1e9;for(const p of P){y0=min(y0,p[1]);y1=max(y1,p[1])}y0=round(y0);y1=max(y0+1,round(y1));const R=[],T_={},B_={};
 for(let y=y0;y<y1;y++){let a=1e9,b=-1e9;const Y=y+.5;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];if((p[1]<=Y)===(q[1]<=Y))continue;const x=p[0]+(Y-p[1])/(q[1]-p[1])*(q[0]-p[0]);a=min(a,x);b=max(b,x)}if(b>=a)R.push([round(a),max(1,round(b)-round(a)),y])}
 const n=R.length;if(!n)return;let X0=1e9,X1=-1e9,A=0;g.fillStyle=LINE;for(const[x,w,y]of R){g.fillRect(x-1,y,w+2,1);g.fillRect(x,y-1,w,3);X0=min(X0,x);X1=max(X1,x+w);A+=w;for(let i=x;i<x+w;i++){T_[i]??=y;B_[i]=y}}
 const W=X1-X0,far=o.m<0,wide=A/n,C=[r[0],midHex(r[0],r[1]),r[1],midHex(r[1],r[2]),r[2],r[3]],sd=o.sd??round(wide*3+n*7),H_=o.sym?W/2:W,big=!o.nb&&wide>13&&n>15,mid_=wide>6&&n>12,cuts=n>90?[.2,.42,.62,.84]:n>60?[.24,.5,.77]:n>40?[.33,.68]:n>22?[.56]:[],slot=big&&!o.plain&&n>26?.5+rnd(sd,1,3)*.2:0;
 for(const[x,w,y]of R){let c0=null,x0=x;for(let i=x;i<=x+w;i++){let c=null;if(i<x+w){const e=far?X1-1-i:i-X0,u=e/W,h=o.sym?abs(i+.5-(X0+X1)/2):e,v=(y-y0)/n,dl=far?x+w-1-i:i-x,dr=far?i-x:x+w-1-i,du=y-T_[i],dd=B_[i]-y,d=min(dl,dr,du,dd),q=u+.22*(v-.5);
   let t=q<.18?1:q<.44?2:q<.74?3:4;if(DT.dith){const B=[.18,.44,.74];for(const b of B){const dq=(q-b)*W;if(dq>-DT.band&&dq<0&&((i+y)&1))t++;else if(dq>=0&&dq<DT.band&&((i+y)&1)===0)t--}t=max(1,min(4,t))}if(v>.86)t++;
   if(rnd(h>>2,(y-y0)>>1,sd)<.04)t++;else if(rnd(h>>1,(y-y0)>>2,sd+1)<.03)t--;
   if(w>3){if(big){if(d===4&&min(dl,dr)<w)t=5;else if(d===5&&(dl===5||du===5))t=max(1,t-1);else if(d<4&&d>0)t=max(1,t-(dl<4||du<4?1:0))}
    if(mid_&&!o.plain)for(let k=0;k<cuts.length;k++){const st=max(2,min(7,round(W*.2))),up=(k+(sd&1))&1?-1:1,a0=H_*.34,q_=h<a0?0:h<a0+st?floor(h-a0):st,sy=y0+round(n*cuts[k])+up*(q_-(st>>1)),z=y-sy;if(z===0)t=5;else if(z===1)t=max(1,t-1);else if(k%2===0&&abs(h-H_*.8)<.6&&z<0&&z>-round(n*.12))t=5}
    if(slot&&d>6){const z=y-y0-round(n*slot);if(z>=5&&z<13&&z%3===2&&(o.sym?h<W*.18:dl<w*.55))t=5}
    if(DT.rivet&&big&&!o.plain&&d>=DT.rv&&(dl===DT.rv||dr===DT.rv)&&(du===DT.rv||dd===DT.rv))t=0;else if(DT.rivet&&big&&!o.plain&&d>=DT.rv&&(dl===DT.rv+1||dr===DT.rv-1)&&(du===DT.rv+1||dd===DT.rv-1)&&(dl===DT.rv+1?1:0)+(du===DT.rv+1?1:0)===2)t=5;
    if(!dl||!du)t=rnd(e>>1,(y-y0)>>1,sd+4)<(DT.glint&&u<.5?.34:.16)?0:1;else if(!dr||!dd)t=5}
   else t=!dl||!du?1:t+1;
   c=C[max(0,min(5,t))];if(d<3&&rnd(e,y-y0,sd+6)<.012)c=RUST[0]}
  if(c!==c0){if(c0){g.fillStyle=c0;g.fillRect(x0,y,i-x0,1)}c0=c;x0=i}}}};

// ---- beam blades: drawn in a twin of their ramp, one step off in blue, so only the blade itself glows and armour trim of the same colour doesn't ----
const beamTwin=new Map;function twinOf(R){let T_=beamTwin.get(R);if(T_)return T_;T_=R.map(c=>{const v=parseInt(c.slice(1),16),b=v&255;return'#'+((v&0xffff00)|(b<255?b+1:b-1)).toString(16).padStart(6,'0')});beamTwin.set(R,T_);
 for(const c of T_.slice(0,2)){const v=parseInt(c.slice(1),16);BEAMC.add(v);GLOWS.add(v);GLOW0.push(v)}
 {const k=coreOf(R[0]),v=parseInt(k.slice(1),16),w=(v&0xffff00)|((v&255)<255?(v&255)+1:(v&255)-1),c='#'+w.toString(16).padStart(6,'0');T_.core=c;BEAMC.add(w);GLOWS.add(w);GLOW0.push(w)} // its hot core, lighter than the blade the way an eye's bright spot is lighter than the eye
 return T_}
const waOrig=weaponArt;weaponArt=function(x,y,a,type,hot,bl,k,e){return waOrig(x,y,a,type,hot,Array.isArray(bl)&&bl!==RAMP.bone&&bl!==RAMP.steel?twinOf(bl):bl,k,e)};
