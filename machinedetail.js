// ===== MACHINE DETAIL: the regular machines cleaned up and given shape, a few at a time (Andy, Dec 28: all the base models get a detail pass). No lone specks: every mark is a line or a band, and plates read by a lit face against a shadowed one =====
// ---- Welder ----
// chest: the column of stitch squares down the middle becomes one welded seam, a dark line with a lit line beside it
CHESTS.patched.d=function(B,c){const{x,y,w,h,z,A,D}=c;B.R(x-w*.4,y+z,w*.36,h*.52,[A[0],A[1],A[2],A[2]],{clean:1});B.R(x+w*.06,y+1.8*z,w*.34,h*.56,[A[1],A[2],A[2],D[2]],{clean:1});
 for(let j=z;j<h*.76;j++){B.dot(x-.5,y+j,RAMP.dark[2]);B.dot(x+.5,y+j,RAMP.iron[0])}B.R(x-w*.3,y+h*.74,w*.6,1,[D[3],D[3],D[3],D[3]],{clean:1})};
// tanks on the shoulders: a bright line down the lit side of each tank
(()=>{const b0=PADS.bottles;PADS.bottles=(B,o)=>{b0(B,o);const{x,y,w,h,z}=o;for(const i of[-1,1]){const X=Math.round(x+w/2+i*1.9*z-.9*z);for(let j=Math.round(y-3.6*z);j<y+h-z;j++)if(j<y-2*z||j>=y-z)B.dot(X,j,RAMP.pearl[1])}}})();
// ---- Riveter ----
// belt of rounds across the chest: one band with its rounds marked as short upright lines, in place of a checker of single pixels
CHESTS.bandolier.d=function(B,c){const{x,y,w,h,z}=c,n=Math.round(w),H=2*z+(z>1?1:0);for(let i=0;i<n;i++)for(let j=0;j<H;j++){const r=i%3===2;B.dot(x-w/2+i,y+j+i*(h-2*z)/n,r?RAMP.joint[2]:j===0?RAMP.haz[0]:j===H-1?RAMP.haz[2]:RAMP.haz[1])}};
// shoulder masts: the tip of the tall mast is a short bright bar, not a single square
PADS.mast=function(B,{x,y,w,h,s,C,z,TR}){const X=x+w/2;B.S(X+s*z,y,X+s*2.4*z,y-9*z,1,1,RAMP.steel,{clean:1});B.S(X-s*z,y,X-s*z*.6,y-5*z,1,1,RAMP.steel,{clean:1});B.S(X+s*2.3*z,y-8*z,X+s*2.4*z,y-10*z,1,1,RAMP.haz,{clean:1});B.R(x-z*.4,y,w+z*.8,h,C,{c:s<0?[z,0,0,0]:[0,z,0,0]});B.R(x,y+h*.5,w,1,TR||deep(C),{clean:1})};
// drum forearms: the warning mark becomes a band right round the drum
FOREARMS.drum=function(p,{r,w,z,A}){p(.08,1,w,Math.max(2,w-z),r);const c=A('dark');p(.2,.32,w+2*z,w+3.4*z,c,z);p(.32,.62,w+3.4*z,w+3.4*z,c,z);p(.62,.74,w+3.4*z,w+2*z,c,z);p(.44,.52,w+3.4*z,w+3.4*z,A('haz'),z)};
// ---- the rest of stage 1 ----
// Breacher's flared shoulders: the two loose dots are gone, a lit line runs along the flare's top edge instead
(()=>{PADS.flare=function(B,{x,y,w,h,s,C,z,TR,k3}){B.C(Math.round(s>0?x:x-3*z),Math.round(w+3*z),s,[y,y-2.4*z,y-6.4*z],[y+h+1.6*z,y+h+z,y-z],C);if(TR)B.C(Math.round(s>0?x+w*.4:x-3*z),Math.round(w*.6+3*z),s,[y-2*z,y-6.4*z],[y-z,y-5*z],TR);
 for(let i=0;i<w+2*z;i++){const X=Math.round(s>0?x+i:x-3*z+i),u=i/(w+2*z),Y=Math.round(y-(s>0?u:1-u)*5.4*z+z);B.dot(X,Y,RAMP.iron[0])}}})();
// Shade's rag shoulders: strips of cloth, each one tone with a dark fold between strips, in place of a checker
PADS.rag=function(B,{x,y,w,h,s,C,z,TR}){const n=Math.round(w+2*z);for(let i=0;i<n;i++){const L=h+2*z+Math.round(rnd(i+3,s+5,9)*5*z);for(let j=0;j<L;j++)B.dot((s>0?x:x-2*z)+i,y-z*.6+j-(i>0&&i<n-1?1:0),TR&&j<z?TR[0]:j===0?C[0]:i%3===2?C[3]:j>L-3?C[3]:i===0?C[1]:C[2])}};
// wedge shoulder plates: the single dot in the middle becomes a short seam across the plate
(()=>{PADS.wedge=function(B,{x,y,w,h,s,C,z,TR,k3}){B.R(x,y,w,h,C,{c:s<0?[0,z,w*.5,0]:[z,0,0,w*.5]});B.R(s<0?x:x+w-Math.ceil(w*.35),y-z+(z>1?1:0),Math.ceil(w*.35),z,TR||C,{clean:1});if(TR)B.R(s<0?x:x+1,y,w-1,1,TR,{clean:1});if(w>3)for(let i=1;i<w-1;i++)B.dot(x+i,Math.round(y+h*.45),deep(C)[2])}})();
