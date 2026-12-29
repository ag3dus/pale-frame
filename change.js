// ===== CHANGE: what you turn into. Nothing in the game ever says it is happening =====
// How far it has gone follows from who you have beaten: every name in here is one step. 0 = a machine, 6 = no plate left at all
const CHANGERS=['chair','osei','gardener','clerk','doorman','board'];
// New Game+ (a shift after the First Chair falls): the change is whole, but you pick how far it shows and how many arms you carry (S.ng). changeOf is how it looks, powerOf what it does
const ngOn=()=>!!(S&&(S.tier>0||S.tbEnd>0)),dbgTurn=()=>typeof dbg==='object'&&dbg.turn>=0;
const powerOf=()=>dbgTurn()?dbg.turn:ngOn()?6:changeOf();
const changeOf=()=>dbgTurn()?dbg.turn:ngOn()?(S.ng?.look??6):S.story?.full?6:CHANGERS.reduce((n,k,i)=>S.story?.beat[k]||S.story?.big?.[k]?i+1:n,0);
// hide = brown and grey, meat = what lies under it. Your own paint gets into the hide a little
Object.assign(RAMP,{hide:['#b3a096','#8a756b','#5f4d47','#3a2d2a'],meat:['#a8685a','#7d443c','#512a28','#2f1719'],scrap:RAMP.pearl});
const HIDE0=RAMP.hide,blendRamp=(a,b,u)=>a.map((c,i)=>'#'+[1,3,5].map(k=>round(mix(parseInt(c.slice(k,k+2),16),parseInt(b[i].slice(k,k+2),16),u)).toString(16).padStart(2,'0')).join(''));

// ---- what a body looks like where the plate has gone. Any machine can wear these ----
FACES.bare=`
..112.. ..112.. ..1122.
.11b22. .11222. .11bb2.
.1bbb2. .11223. .112bbb
11bbb23 1112233 11122bb
1eE3Ee3 1122233 .1224eE
.13b33. .12b23. .1223b3
.13b33. .12b33. .m123b.
..mbm.. ..mbm.. ..m24..
..m4m.. ..mbm.. ..mm...`;
// ribs = split open down the middle, with what is left of the plate on both sides. bare = nothing on it
CHESTS.ribs={f:[1.04,1.08,.94,.74,.56],r:'meat',d(B,c){const{x,y,w,h,z,TR}=c,K=RAMP.scrap,M=RAMP.meat;B.R(x-w*.52,y,w*.32,h*.62,K,{c:[0,0,0,z]});B.R(x+w*.26,y+z,w*.26,h*.4,deep(K),{clean:1});for(let j=2*z;j<h;j+=2*z)for(const s of[-1,1])for(let i=1;i<w*.26;i++)B.dot(x-.5+s*i,y+j+i*.3,M[3]);for(let j=0;j<h;j++)B.dot(x-.5,y+j,M[0])},bk(B,c){spineArt(B,c);B.R(c.x+c.w*.12,c.y+c.z,c.w*.36,c.h*.5,RAMP.scrap,{clean:1})}};
CHESTS.bare={f:[1.02,1.1,.98,.76,.58],r:'hide',d(B,c){const{x,y,w,h,z}=c,H_=RAMP.hide,M=RAMP.meat,cy=y+h*.62;
 for(const s of[-1,1]){for(let i=1;i<w*.44;i++)B.dot(x-.5+s*i,y+h*.36+sin(i/(w*.44)*PI)*z,H_[3]);for(let i=1;i<w*.3;i++)B.dot(x-.5+s*(i+z),y+z*.6,H_[0]);for(const u of[.6,.8])for(let i=0;i<w*.14;i++)B.dot(x-.5+s*(w*.42-u*2-i),y+h*u+i*.4,M[2])}
 const q=RAMP.core,r=1.7*z;for(let j=-3*z;j<=3*z;j++)for(let i=-3*z;i<=3*z;i++){const d=hypot(i,j);if(d<=r+z*.9)B.dot(x-.5+i,cy+j,d>r?M[3]:i+j<-z?q[0]:i+j>z?q[2]:q[1])}},bk:(B,c)=>spineArt(B,c),spine:1};
// plates of bone, one for each turn of the spine, wider between the shoulders
function spineArt(B,{x,y,h,z,H,at}){for(let j=-z;j<h+H-z*2;j+=2*z){const w=j<h*.6?1.6*z:z*.7;if(at)x=at(y+j);B.R(x-w,y+j,w*2,z,RAMP.bone,{clean:1});B.R(x-w,y+j+z,w*2,z,flat3(RAMP.hide).map(()=>RAMP.meat[3]),{clean:1})}}
HIPS.bare=(B,{X,y,H,z})=>{const K=RAMP.hide;B.F(X,y-3*z,H*2+z*.6,4*z,[.8,1,.96,.7],K,{clean:1});for(const s of[-1,1])for(let j=0;j<3*z;j++)B.dot(X-.5+s*(H*.82-j*.8),y-2*z+j,K[3])};
PADS.bare=(B,{x,y,w,h,s,z,C})=>{const K=C[2]===C[3]?deep(RAMP.hide):RAMP.hide;B.F(x+w/2,y,w,h+1.6*z,[.62,1,1,.8,.5],K,{clean:1});B.S(x+w/2+s*z*.6,y+z,x+w/2+s*z*.2,y+h+z*.6,1,1,[K[2],K[2],K[2],K[2]],{clean:1})};
PADS.scrap=(B,o)=>{PADS.bare(B,o);const{x,y,w,h,s,z,C}=o;B.R(s<0?x-z*.5:x+w*.4,y-z*.6,w*.62,h*.7,C,{c:s<0?[z,0,0,z]:[0,z,z,0]})};
// calf high, ankle thin, long toes
GAMS.torn={t:[1,0],s:[1,-1],bare:1,foot:'claw',knee:'gap',on:[[0,.06,.5,2,1.6,1,1,1.2,1.2,'scrap'],[1,.3,.74,12,11,0,0,.7,.4,'scrap']]};GAMS.bare={t:[1.6,0],s:[1,-1],bare:1,foot:'toe2',knee:'gap',on:[[1,.08,.46,1,1,.6,.6,-1.2,-1,'meat']]};
FOREARMS.sinew=(p,{r,w,z,A})=>{p(.04,1,w,max(2,w-z),A('meat'));p(.16,.56,z,z,A('hide'),0,1);p(.34,.92,1.8*z,1.4*z,r,w/2-z*.2)};
FOREARMS.torn=(p,{w,z,A})=>{p(.02,1,w+z*.4,max(2,w-1.6*z),A('hide'));p(.14,.5,z,z,A('meat'),-w*.2,1);p(.42,.8,2*z,1.4*z,A('scrap'),w/2)};
FOREARMS.bare=(p,{w,z,A})=>{p(-.04,.4,w,w+z*.4,A('hide'));p(.4,1.02,w+z*.4,max(2,w-1.8*z),A('hide'));p(.08,.6,z,z,A('meat'),w*.16,1)};

// The bottom of the helmet has come apart. Teeth, and something red behind them
function jawArt(dot,x,y,V,h,z){const M=RAMP.meat,a=round(h*.62);V.forEach((r,j)=>{if(j<a||j>=h)return;const L=[...r].map((c,i)=>c==='.'?-1:i).filter(i=>i>=0);L.forEach((i,n)=>{const e=n<z||n>=L.length-z;dot(x+i,y+j,j<a+z?e?M[1]:floor(n/z)&1?LINE:RAMP.bone[0]:j<a+2*z?e?M[1]:floor(n/z)&1?RAMP.bone[1]:M[3]:M[e?2:1])})})}

Object.assign(FISTS,{sinew:'slim',torn:'slim',bare:'slim'});
// Something warm comes out of the helmet, once every few seconds
let sigh=0;function breathOut(){const n=floor(clock/3.4);if(changeOf()<2||n===sigh||!eyeAt)return;sigh=n;fx.puff(eyeAt[0],eyeAt[1]+4,1)}

// ---- the steps, laid over whatever you wear. A part keeps what it does and loses how it looks, arms first and the head last ----
function overgrow(h){const n=changeOf(),p=S.p;h.turn=n;if(!n)return;h.seam=n;if(n>1)h.cords=1;
 const was=RAMP[h.cr||h.main],own=p.paint?RAMP.paint:0,all=v=>[v,v,v,v];RAMP.hide=own?blendRamp(HIDE0,own,.3):HIDE0;RAMP.scrap=n>4?blendRamp(was,HIDE0,.25):was;
 RAMP.core=shadesOf(p.eyec||'#c8352a');
 if(n>2){h.ga=h.ga.map(a=>({...(a||MECH.own),fa:n>5?'bare':n>4?'torn':'sinew'}));if(n<5)h.lt='meat';else Object.assign(h,{hc:n>5?'hide':h.lr||h.main,lj:'hide',lr:'hide',lg:n>5?'bare':'torn'})}
 if(n>3)h.jaw=1;
 if(n>4){h.ch=n>5?'bare':'ribs';h.wst='full';h.cr='hide';h.pack='none';h.hp=n>5?'bare':'belt';h.pds=all(n>5?'bare':'scrap');if(n>5)h.ac=all('hide');{const l0=h.ll;h.ll+=n>5?6:3;const u=h.ll/l0;h.al=round(h.al*u);RS*=u}h.tw=max(7,h.tw-1);if(n>5)h.W=min(h.W+1,8);h.jt='meat'}
 if(n>5){h.hd='bare';h.hr='hide';h.jaw=0}}

// ---- what it gives you. From the second step on you close up again by yourself, slowly, once it has been quiet for a while ----
const MEND={from:2,wait:6,rate:.012,near:210};let mendT=0,mendHp=0;
function mend(dt){const p=S.p;const V=D.uniq?.visit,own=powerOf()>=MEND.from;if(!own&&!V||p.over)return;if(p.hp<mendHp-.01||S.boss===1||S.E.some(e=>!e.dead&&!e.ally&&e.st!=='idle'&&!FOES[e.k].post&&hypot(e.x-p.x,e.y-p.y)<MEND.near))mendT=0;else mendT+=dt;
 if(mendT>(V?3:MEND.wait)&&p.hp<D.hp)p.hp=min(D.hp,p.hp+D.hp*((own?MEND.rate:0)+(V?.01:0))*dt);mendHp=p.hp}
