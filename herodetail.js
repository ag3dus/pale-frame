// ===== HERO DETAIL: hand-placed seams on the parts the player starts in (Dec 28: detail pass on your character at every change step). Seams are cut in other paints, a dark line with a lit line under it, because the light pass reshades each plate by its own paint =====
const HD={dk:()=>RAMP.coal[2],lt:()=>RAMP.iron[1],br:()=>RAMP.brass?RAMP.brass[1]:RAMP.iron[0]};
// chest: a seam under the chest plates, both sides of the middle line; from behind, a seam across the shoulder blades
(()=>{const c0=CHESTS.gorget,d=c0.d,bk=c0.bk;
 c0.d=function(B,c){d.call(this,B,c);const{x,y,w,h,z}=c,sy=Math.round(y+h*.58);for(const s of[-1,1])for(let i=1;i<w*.34;i++){B.dot(x-.5+s*(i+.5),sy,HD.dk());B.dot(x-.5+s*(i+.5),sy+1,HD.lt())}};
 c0.bk=function(B,c){bk.call(this,B,c);const{x,y,w,h,z}=c,sy=Math.round(y+h*.5);for(const s of[-1,1])for(let i=2;i<w*.36;i++){B.dot(x-.5+s*(i+.5),sy,HD.dk());B.dot(x-.5+s*(i+.5),sy+1,HD.lt())}}})();
// belt: a buckle with a lit frame, and a strap loop each side
(()=>{const b0=HIPS.belt;HIPS.belt=(B,c)=>{b0(B,c);const{X,y,H,z,dir}=c;if(dir!==1){for(let i=-1;i<=1;i++)B.dot(X-.5+i,y-z,HD.lt());B.dot(X-.5,y,HD.dk())}if(dir!==2)for(const s of[-1,1])B.dot(X-.5+s*Math.round(H*.6),y-1.5*z,HD.dk())}})();
// legs: a seam above the knee and one across the shin plate
GAMS.lancet.on.push([0,.62,.68,10,10,0,0,0,0,'coal'],[1,.34,.38,10,10,0,0,0,0,'coal'],[1,.38,.42,10,10,0,0,0,0,'iron']);
// forearms: a lit wrist band and a dark seam below the elbow
(()=>{const f0=FOREARMS.plain;FOREARMS.plain=(p,o)=>{f0(p,o);const{w,z,A}=o;p(.3,.34,w,w,A('coal'));p(.84,.9,w+z*.4,w+z*.4,A('iron'))}})();
// ---- the change steps 3 to 6: what shows once the plate comes off. Flesh grooves in a dark red, bone edges where the plate broke, a dark seam on what plate is left ----
const HDW=()=>RAMP.wine[2];
(()=>{const s0=FOREARMS.sinew;FOREARMS.sinew=(p,o)=>{s0(p,o);const{w,z,A}=o;p(.2,.86,z*.6,z*.6,A('wine'),-w*.22,1);p(.56,.6,w,w,A('coal'))}})();
(()=>{const t0=FOREARMS.torn;FOREARMS.torn=(p,o)=>{t0(p,o);const{w,z,A}=o;p(.38,.42,w+z*.4,w+z*.2,A('bone'));p(.5,.94,z*.6,z*.6,A('wine'),-w*.18,1)}})();
(()=>{const b0=FOREARMS.bare;FOREARMS.bare=(p,o)=>{b0(p,o);const{w,z,A}=o;p(.46,.96,z*.6,z*.6,A('wine'),-w*.2,1);p(.36,.4,w+z*.4,w+z*.4,A('wine'))}})();
GAMS.torn.on.push([0,.3,.8,1,1,-.4,-.4,0,0,'wine'],[1,.1,.14,10,10,0,0,0,0,'bone'],[1,.45,.85,1,1,-.4,-.4,0,0,'wine']);
GAMS.bare.on.push([0,.2,.85,1,1,-.4,-.4,0,0,'wine'],[1,.02,.1,10,10,0,0,0,0,'bone'],[1,.5,.9,1,1,.5,.5,0,0,'wine']);
(()=>{const c=CHESTS.ribs,d=c.d;c.d=function(B,q){d.call(this,B,q);const{x,y,w,h,z}=q,sy=Math.round(y+h*.36);for(let i=Math.round(-w*.48);i<-w*.24;i++)B.dot(x+i,sy,HD.dk());for(let i=Math.round(w*.3);i<w*.5;i++)B.dot(x+i,sy+z,HD.dk())}})();
(()=>{const c=CHESTS.bare,d=c.d;c.d=function(B,q){d.call(this,B,q);const{x,y,w,h,z}=q;for(let j=Math.round(z);j<h*.42;j++)B.dot(x-.5,y+j,HDW());for(const s of[-1,1])for(const u of[.78,.92])for(let i=1;i<w*.16;i++)B.dot(x-.5+s*i,y+h*u,HDW())}})();
(()=>{const s0=PADS.scrap;PADS.scrap=(B,o)=>{s0(B,o);const{x,y,w,h,s,z}=o,sy=Math.round(y+h*.4);for(let i=0;i<w*.5;i++)B.dot(Math.round((s<0?x:x+w*.45)+i),sy,HD.dk())}})();
(()=>{const b0=PADS.bare;PADS.bare=(B,o)=>{b0(B,o);const{x,y,w,h,s,z}=o;for(let j=Math.round(h*.3);j<h+z;j++)B.dot(Math.round(x+w/2-s*z*.6),y+j,HDW())}})();
(()=>{const h0=HIPS.bare;HIPS.bare=(B,c)=>{h0(B,c);const{X,y,H,z,dir}=c;if(dir!==1)for(let j=0;j<2*z;j++)B.dot(X-.5,y-2*z+j,HDW())}})();
// the spine on a bare back (steps 5 and 6) stops above the hips, so it never hangs between the legs like a tail, and its plates come in pairs with one dark gap, not a stripe on every row
spineArt=function(B,{x,y,h,z,H,at}){for(let j=-z;j<h+H-z*4;j+=3*z){const w=j<h*.6?1.6*z:z*.7;if(at)x=at(y+j);B.R(x-w,y+j,w*2,2*z,RAMP.bone,{clean:1});B.R(x-w,y+j+2*z,w*2,z,flat3(RAMP.hide).map(()=>RAMP.meat[3]),{clean:1})}};
