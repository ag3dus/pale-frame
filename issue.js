// ===== ISSUE: gear made for one class. It drops for the class you play and it is what the depot stocks =====
// Anyone can wear it, but what it does on top of its numbers only works for the class it was made for.
// share = how much of what drops is yours. name = how often a One-off weapon is the one with a name. plus = how often a piece adds a rank to one of your skills, by how rare it is
const ISSUE={share:.75,name:.55,plus:[0,.35,.7,1]};
// w = what your hands get, from = whose limbs suit you, aff = the bonuses that are any use to you, one = the weapon with a name
// The three pieces: v = what it is worth, by how rare it is
const FIT={
 gunner:{w:['rivet','chain','scatter','rifle','shell','smg','cannon','needle','harpoon','rail'],from:['riveter','whitehare','mule','drone'],aff:['gun','reload','crit','rate','hp','guard','spd','scrap'],
  one:{type:'rifle',name:'Last Word',uniq:'lastword',text:'The last round in it hits three times as hard.'},
  plating:['Firing Jacket','jacket',[8,11,14,18],v=>`${v}% less damage while one of your guns is firing or reloading`],
  boiler:['Feed Cell','feed',[3,4,5,7],v=>`Rounds that hit give you energy back, up to ${v} a second`],
  module:['Fire Control','control',[12,16,20,28],v=>`The magazine after a perfect reload hits another ${v}% harder`]},
 blade:{w:['blade','blade','spear','scythe','twinscythe','longscythe','cutter','knife'],from:['longblade','twinblade','headsman','mower'],aff:['dmg','crit','rate','leech','spd','hp','tear','guard'],
  one:{type:'blade',name:'Long Goodbye',uniq:'goodbye',text:'Finishers send the cut on ahead of you.'},
  plating:['Fencing Coat','coat',[3,4,5,7],v=>`A swing on the beat gives you ${v} stamina back`],
  boiler:['Pulse Cell','pulse',[10,13,16,22],v=>`Every parry gives you ${v} energy`],
  module:['Metronome','metro',[15,20,25,35],v=>`The bright part of the beat is ${v}% wider`]},
 tank:{w:['hammer','hammer','cutter','longscythe','cannon','scatter','spear'],from:['bastion','breacher','bulwark','mule'],aff:['hp','guard','dmg','demo','leech','regen','tear','skill'],
  one:{type:'hammer',name:'Doorstop',uniq:'doorstop',text:'Every blow you block goes back out through the floor.'},
  plating:['Siege Plate','siege',[15,19,24,32],v=>`The closer you are to scrap, the less gets through: up to ${v}% less`],
  boiler:['Ballast Cell','ballast',[5,7,9,12],v=>`Every blow you block or take gives you ${v} energy`],
  module:['Grudge Box','grudge',[15,20,25,35],v=>`Payback hits ${v}% harder and reaches ${v}% further`]},
 mage:{w:['knife','blade','spear','spear','scythe'],from:['conductor','conductor','deepwell','shade'],aff:['skill','skill','regen','hp','spd','guard','leech','crit'],
  one:{type:'spear',name:'Tuning Fork',uniq:'fork',text:'What you hit with it leaves a charge in everything standing close.'},
  plating:['Grounded Coat','ground',[50,65,80,110],v=>`Whatever hits you by hand takes a bolt for it: ${v}% damage, and a charge`],
  boiler:['Storm Cell','storm',[2,2.5,3,4],v=>`Every charge that goes off gives you ${v} energy`],
  module:['Coil Stack','coil',[12,16,20,28],v=>`Charges go off ${v}% harder and jump ${v}% further`]},
 ghost:{w:['knife','knife','needle','needle','rifle','harpoon','twinscythe'],from:['shade','shade','longblade','drone'],aff:['crit','dmg','tear','spd','regen','gun','leech','rate'],
  one:{type:'knife',name:'Nobody',uniq:'nobody',text:'Scrap something with it and you are gone again. Once every five seconds.'},
  plating:['Felt Plate','felt',[25,30,36,45],v=>`${v}% less damage for three seconds after your camo ends`],
  boiler:['Cold Cell','cold',[4,5,6,8],v=>`A blindside hit gives you ${v} energy`],
  module:['Dead Key','key',[12,16,20,28],v=>`Blindside hits do ${v}% more`]},
 runner:{w:['knife','twinscythe','blade','smg','smg','scatter'],from:['hare','whitehare','twinblade','hound'],aff:['spd','spd','rate','dmg','crit','leech','hp','gun'],
  one:{type:'twinscythe',name:'Overtake',uniq:'overtake',text:'Shifting up into third gear cuts everything around you.'},
  plating:['Race Shell','race',[4,5,6,8],v=>`${v}% less damage for every gear you are in`],
  boiler:['Flywheel','fly',[10,13,16,22],v=>`A clean miss gives you ${v} energy`],
  module:['Shift Box','shift',[6,8,10,14],v=>`Every gear comes ${v}% sooner`]}};
const fitOf=it=>it?.cls?FIT[it.cls]:null,madeForYou=it=>!!it?.cls&&it.cls===S.p.cls,traitOf=it=>{const F=fitOf(it)?.[it.slot];return Array.isArray(F)&&F[1]?F:null};
// what your gear adds: what the three pieces are worth to you, and the ranks on top of the ones you learned
const tr=k=>D.tr?.[k]||0,rk=k=>{const n=S.p.sk[k]||0;return n?n+(D.plus?.[k]||0):0};
function issueStats(){D.tr={};D.plus={};for(const k in S.p.eq){const it=S.p.eq[k];if(!madeForYou(it))continue;const F=traitOf(it);if(F)D.tr[F[1]]=F[2][it.rar];if(it.plus)D.plus[it.plus]=(D.plus[it.plus]||0)+1}}
// what it says on it
const fitLines=it=>{if(!it.cls)return'';const F=traitOf(it),L=[];if(it.plus)L.push(`+1 rank of ${SKILLS[it.plus].name}${madeForYou(it)&&!S.p.sk[it.plus]?', once you have learned it':''}`);if(F)L.push(F[3](F[2][it.rar]));return L.map(s=>`<li><b>${s}</b></li>`).join('')};
const fitFor=it=>it.cls?`<p class="for" style="--c:${CLASSES[it.cls].c}">Made for a ${CLASSES[it.cls].name}${madeForYou(it)?'':'. On you only its plain numbers count'}</p>`:'';
// how much more it is worth to you than its numbers say, for the arrows in the pack
const fitWorth=it=>madeForYou(it)?(traitOf(it)?.07+.03*it.rar:0)+(it.plus&&S.p.sk[it.plus]?.07:0)+(it.uniq?.15:0):0;

// ---- making a piece ----
const owns=u=>[...Object.values(S.p.eq),...S.p.inv,...(S.shop||[])].some(i=>i?.uniq===u);
function mkIssue(c,lvl,slot,rar){const F=FIT[c],it={id:++S.id,slot,rar,lvl,cls:c,aff:[]};let named=0;
 if(slot==='weapon'){if(rar===3&&random()<ISSUE.name&&!owns(F.one.uniq)){named=1;Object.assign(it,F.one)}else{it.type=pick(F.w);it.name=WEAPONS[it.type].name}}else it.name=F[slot][0];
 finish(it,RAR[rar].a,F.aff);if(random()<ISSUE.plus[rar])it.plus=pick(CLASSES[c].base?[CLASSES[c].base,...CLASSES[c].skills]:CLASSES[c].skills);
 if(!named)it.name=grade(it);return it}
// what the depot has: everything on the shelf suits what you play. It keeps one shelf for each class
function stockUp(){const c=S.p.cls||'',O=S.shops||(S.shops={});if(S.shop&&S.shopFor===c)return;if(S.shop&&S.shopFor!=null)O[S.shopFor]=S.shop;S.shopFor=c;if(O[c]){S.shop=O[c];delete O[c];return}
 const l=S.p.lvl,R=()=>{const r=random()-.12-(D.luck||0);return modest(r<.05?3:r<.2?2:r<.52?1:0,l)};
 if(!c){S.shop=[...Array.from({length:5},()=>mkItem(l,.12)),mkPart('arm','welder',l,0)];return}
 const F=FIT[c],guns=F.w.filter(w=>GUNS.includes(w)),hands=F.w.filter(w=>MELEE.includes(w)),W_=l=>{const it=mkIssue(c,S.p.lvl,'weapon',R());if(l.length&&!it.uniq&&!l.includes(it.type)){it.type=pick(l);it.name=grade({...it,name:WEAPONS[it.type].name})}return it};
 S.shop=[W_(c==='blade'||c==='mage'?hands:guns),hasYoke()?W_(hands):mkYoke(l,1),mkIssue(c,l,'plating',R()),mkIssue(c,l,'boiler',R()),mkIssue(c,l,'module',max(1,R())),aPart(F.from,l)]}
// a limb off the kind of machine that fights the way you do
function aPart(from,l){const s=pick(['arm','arm','head','body','leg']),L=from.filter(k=>PARTS[s][k]);const k=pick(L.length?L:Object.keys(PARTS[s]).slice(0,4)),z=pick(['','','~s','~b']);return mkPart(s,MECH[k+z]?k+z:k,l,ri(0,1))}
// a boss comes in one size. The depot used to sell light and heavy parts of one, and nothing could draw them: old saves may still hold some
function mendParts(o,n=0){if(!o||typeof o!=='object'||n>6)return;if(typeof o.from==='string'&&PARTS[o.slot]&&!MECH[o.from]&&MECH[baseOf(o.from)]){o.from=baseOf(o.from);o.name=PARTS[o.slot][o.from]?.name||o.name}for(const k in o)mendParts(o[k],n+1)}

// ---- what the pieces do. Each of these is asked at the moment it matters ----
// on what is left of a blow
function padded(d){const p=S.p;let k=1;if(D.uniq?.root&&hypot(p.vx,p.vy)<14&&!(p.dash>0))k*=.7;if(tr('jacket')&&D.arms.some(A=>{const st=A.w.mag&&armState(A.i);return st&&(st.sw>=0||st.rl>0)}))k*=1-tr('jacket')/100;
 if(tr('siege'))k*=1-tr('siege')/100*(1-clamp(p.hp/D.hp,0,1));if(tr('race'))k*=1-tr('race')/100*momGear();if(tr('felt')&&S.time<(p.feltT||0))k*=1-tr('felt')/100;return d*k}
// a blow has come in, blocked or not
function answered(by,stopped){const p=S.p;if(tr('ballast'))p.pr=min(D.pr,p.pr+tr('ballast'));if(stopped&&D.uniq.doorstop&&!(S.time<(p.drT||0))){p.drT=S.time+.7;ownQuake(p,D.dmg*D.skill)}
 if(tr('ground')&&by&&!by.dead&&FOES[by.k]&&!FOES[by.k].giant&&gapTo(by,p)<90){bolts.push({P:[p,by],t:.2,w:1.2,f:1});snd('zap');hurtFoe(by,D.dmg*D.skill*tr('ground')/100,{from:p,sk:1,stun:.3})}}
// a hit of yours has landed. gun = a round, id = which swing it was
function paidBack(e,o,melee,id){const p=S.p,gun=!o.sk&&!melee;if(gun&&tr('feed')&&!(S.time<(p.fdT||0))){p.fdT=S.time+.25;p.pr=min(D.pr,p.pr+tr('feed')*.25)}
 if(melee&&tr('coat')&&p.cq===2&&p.ctN!==id){p.ctN=id;p.sta=min(D.sta,p.sta+tr('coat'))}
 if(o.un&&tr('cold')&&p.clN!==id){p.clN=id;p.pr=min(D.pr,p.pr+tr('cold'))}
 if(melee&&D.uniq.fork&&!(S.time<(p.fkT||0))){p.fkT=S.time+.3;for(const q of S.E)if(q!==e&&mean(q)&&gapTo(q,e)<54&&!(q.own&&q.own===e.own)){charge(q);bolts.push({P:[e,q],t:.16,w:1,f:0})}}
 if(melee&&e.hp<=0&&D.uniq.nobody&&isA('ghost')&&!p.camo&&!(S.time<(p.nbT||0))){p.nbT=S.time+5;p.camo=1;p.camoT=9;p.amb=0;hold(p,'cloak',.2);snd('cloak')}}
// Overtake: the moment third gear goes in
function overtaken(){const p=S.p;if(!D.uniq.overtake||S.time<(p.otT||0))return;p.otT=S.time+1.2;fx.ring(p.x,p.y-8,46,'#ffb27a');fx.dust(p.x,p.y+4,14);snd('whoosh');fx.shake(3);circleTiles(p.x,p.y,30,1,1);for(const e of S.E)if(mean(e)&&gapTo(e,p)<50)hurtFoe(e,D.dmg*D.skill*1.6,{from:p,sk:1,heavy:1,kb:110,stun:.3,tear:1})}
// Long Goodbye: the cut leaves the blade and keeps going
function sentOn(a,m){const p=S.p;devs().push({k:'crest',own:1,x:p.x+cos(a)*16,y:p.y+sin(a)*13,a,t:0,L:.42,v:330,d:m*.6,n:p.crN=(p.crN||0)+1})}
Object.assign(DEV,{crest(o,dt){o.t+=dt;const s=o.v*dt*(1-.5*o.t/o.L),x=o.x+cos(o.a)*s,y=o.y+sin(o.a)*s;if(solid(floor(x/T),floor(y/T))){circleTiles(x,y,11,2.4,1);fx.sparks(o.x,o.y-10,o.a+PI,8);return false}o.x=x;o.y=y;
 for(const e of S.E)if(mean(e)&&e.crN!==o.n&&hypot(e.x-x,e.y-y)<15+FOES[e.k].r){e.crN=o.n;hurtFoe(e,o.d,{from:S.p,sk:1,heavy:1,kb:60,tear:1.3})}return o.t<o.L}});
function drawCrest(o){const u=1-o.t/o.L,c=cos(o.a),s=sin(o.a);for(let i=-10;i<=10;i++){const q=i/10,b=(1-q*q)*9,w=max(1,(1-q*q)*4*u+.6),x=o.x+c*b-s*q*17,y=o.y-13+s*b*.8+c*q*15;g.globalAlpha=(.35+.65*u)*(1-abs(q)*.35);box('#fff7e6',x-w/2,y-w/2,w,w);g.globalAlpha*=.35;box('#d8d2bb',x-c*5-w/2,y-s*4-w/2,w,w)}g.globalAlpha=1}

// ---- pictures: 24 letters square, in the letters of guns.js and pics.js, put together out of plates, dark windows and small marks ----
function stamped(draw){const R=Array.from({length:24},()=>Array(24).fill('.')),set=(x,y,c)=>{if(x>=0&&y>=0&&x<24&&y<24)R[y][x]=c};
 const q={px:set,row:(x,y,s)=>{[...s].forEach((c,i)=>c!==' '&&set(x+i,y,c))},rect:(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)set(x+i,y+j,c)},
  // any outline, filled, with the light coming from the top left. set of four letters: light, face, shade, deep
  shape(P,L='1234'){const on=(x,y)=>{let n=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[c,d]=P[j];if(b>y!==d>y&&x<(c-a)*(y-b)/(d-b)+a)n=!n}return n},O=(i,j)=>on(i+.5,j+.5);for(let j=0;j<24;j++)for(let i=0;i<24;i++)if(O(i,j))set(i,j,!O(i-1,j)||!O(i,j-1)?L[0]:!O(i+1,j)||!O(i,j+1)?L[3]:!O(i+2,j)||!O(i,j+2)?L[2]:L[1])},
  plate:(x,y,w,h,L)=>q.shape([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],L),disc:(x,y,r,L)=>q.shape(Array.from({length:20},(_,i)=>[x+r*cos(i*PI/10+.1),y+r*sin(i*PI/10+.1)]),L),
  line(x0,y0,x1,y1,c){const n=max(abs(x1-x0),abs(y1-y0),1);for(let i=0;i<=n;i++)set(round(x0+(x1-x0)*i/n),round(y0+(y1-y0)*i/n),c)},haz:(x,y,w)=>{for(let i=0;i<w;i++)set(x+i,y,i&1?'N':'M')}};draw(q);return'\n'+R.map(r=>r.join('')).join('\n')}
const PEARL='aabc',BRASS='MMNO',DARK='4566';
Object.entries({
 'Firing Jacket':q=>{q.shape([[3,3],[9,2],[11,5],[14,5],[16,2],[21,3],[22,9],[19,11],[19,21],[6,21],[6,11],[2,9]]);q.shape([[9,2],[16,2],[13,8],[12,8]],DARK);for(let i=0;i<6;i++){const x=6+i*2,y=9+i*1.7|0;q.rect(x,y,2,4,i%2?'N':'M');q.row(x,y,'bb')}q.haz(8,20,9)},
 'Feed Cell':q=>{q.plate(9,4,13,17);q.rect(11,7,9,8,'x');q.rect(12,8,7,2,'A');q.rect(12,11,7,1,'B');q.rect(12,13,4,1,'C');q.haz(11,17,9);q.plate(12,2,3,2,PEARL);q.plate(17,2,3,2,PEARL);for(let i=0;i<5;i++){q.rect(3+(i>2?1:0)*(i-2),4+i*3,6,2,'M');q.rect(2+(i>2?1:0)*(i-2),4+i*3,2,2,'b')}},
 'Fire Control':q=>{q.plate(2,7,20,12);q.disc(9,12.5,6.6,PEARL);q.disc(9,12.5,4.6,'xxxx');q.line(9,8,9,16,'L');q.line(5,12,13,12,'L');q.px(9,12,'x');q.rect(17,9,3,3,'L');q.rect(17,13,3,1,'G');q.rect(17,15,3,1,'G');q.haz(4,18,16);q.plate(5,4,3,3);q.plate(11,4,3,3)},
 'Fencing Coat':q=>{q.shape([[2,6],[6,2],[11,3],[12,7],[18,5],[21,8],[19,13],[17,21],[8,21],[7,13],[3,11]],PEARL);q.line(8,19,18,8,'x');q.line(9,19,19,8,'4');q.shape([[2,6],[6,2],[10,3],[8,9],[3,11]]);q.haz(9,20,8)},
 'Pulse Cell':q=>{q.plate(4,4,16,17);q.plate(6,2,4,2,PEARL);q.plate(14,2,4,2,PEARL);q.rect(6,7,12,9,'x');[[6,12],[9,12],[10,8],[12,15],[13,10],[14,12],[17,12]].forEach((a,i,P)=>i&&q.line(P[i-1][0],P[i-1][1],a[0],a[1],i>1&&i<6?'A':'B'));q.haz(6,18,12)},
 'Metronome':q=>{q.shape([[9,2],[15,2],[20,21],[4,21]],BRASS);q.shape([[10,5],[14,5],[16,16],[8,16]],'xxxx');q.line(12,16,16,4,'b');q.rect(14,7,3,3,'L');q.rect(6,18,12,1,'O');q.rect(11,16,2,2,'b')},
 'Siege Plate':q=>{q.shape([[3,2],[21,2],[22,5],[21,17],[12,22],[3,17],[2,5]]);q.shape([[5,4],[19,4],[19,15],[12,19],[5,15]],'2334');q.rect(7,8,10,2,'x');q.rect(6,7,12,1,'a');for(const[x,y]of[[4,4],[19,4],[4,15],[19,15]])q.px(x,y,'a');q.line(12,11,12,18,'4');q.line(8,12,10,15,'r');q.haz(8,5,8)},
 'Ballast Cell':q=>{q.plate(2,8,20,13,BRASS);q.plate(5,11,14,7);q.rect(7,12,10,4,'x');q.rect(8,13,3,2,'A');q.rect(12,13,3,2,'B');q.rect(8,3,8,2,'4');q.rect(7,4,2,4,'4');q.rect(15,4,2,4,'4');q.haz(4,19,16)},
 'Grudge Box':q=>{q.shape([[7,3],[17,3],[17,9],[15,9],[15,5],[9,5],[9,9],[7,9]],PEARL);q.plate(3,9,18,12);q.rect(6,12,12,6,'x');q.rect(8,14,2,2,'R');q.rect(14,14,2,2,'R');q.line(10,17,14,17,'R');q.line(4,19,7,16,'r');q.haz(5,20,14)},
 'Grounded Coat':q=>{q.shape([[3,4],[8,2],[16,2],[21,4],[20,10],[18,16],[6,16],[4,10]]);q.shape([[8,5],[16,5],[15,12],[9,12]],PEARL);q.rect(11,7,2,3,'A');[[7,16,6,22],[12,16,12,23],[17,16,18,22]].forEach(([a,b,c,d])=>q.line(a,b,c,d,'M'));q.row(4,22,'BAB');q.row(11,22,'BA');q.row(17,22,'ABB');q.haz(7,14,10)},
 'Storm Cell':q=>{q.shape([[7,5],[17,5],[20,9],[20,20],[4,20],[4,9]],'DCDD');q.plate(7,2,10,3,PEARL);q.plate(4,19,16,3);[[12,6],[9,11],[13,12],[8,18]].forEach((a,i,P)=>i&&q.line(P[i-1][0],P[i-1][1],a[0],a[1],'A'));[[13,12],[17,15],[15,18]].forEach((a,i,P)=>i&&q.line(P[i-1][0],P[i-1][1],a[0],a[1],'B'));q.line(6,10,6,16,'a')},
 'Coil Stack':q=>{q.plate(4,19,16,3);q.rect(10,4,4,15,'4');for(let i=0;i<5;i++){q.rect(6+(i<1),6+i*3-(i>3?1:0)*0,12-2*(i<1),2,i%2?'N':'M');q.row(6+(i<1),6+i*3,'M')}q.disc(12,3.6,2.8,'AABC');q.haz(6,20,12)},
 'Felt Plate':q=>{q.shape([[4,3],[10,2],[14,2],[20,3],[21,12],[18,20],[12,22],[6,20],[3,12]],DARK);q.shape([[7,5],[17,5],[17,14],[12,19],[7,14]],'5667');for(let i=0;i<5;i++){q.px(6,6+i*2,'c');q.px(18,6+i*2,'c')}q.rect(10,9,4,1,'c');q.px(11,12,'c');q.px(13,12,'c')},
 'Cold Cell':q=>{q.plate(5,4,14,17,DARK);q.plate(8,2,8,2);q.rect(7,7,10,10,'D');[[12,8,12,16],[8,12,16,12],[9,9,15,15],[15,9,9,15]].forEach(l=>q.line(...l,'B'));q.rect(11,11,3,3,'A');q.row(5,20,'a.a..a.aa..a');q.row(5,21,'a....a..a')},
 'Dead Key':q=>{q.disc(8,8,6.4,PEARL);q.disc(8,8,3.2,'xxxx');q.shape([[11,12],[13,10],[22,19],[20,21]],PEARL);q.rect(17,20,2,3,'c');q.rect(14,17,2,3,'c');q.rect(6,7,1,2,'R');q.rect(9,7,1,2,'R')},
 'Race Shell':q=>{q.shape([[2,13],[7,5],[16,3],[22,5],[21,11],[16,18],[5,20]],PEARL);q.shape([[3,14],[17,7],[21,7],[20,11],[6,18]],['L','L','L','N'].join(''));q.rect(11,10,1,4,'x');q.rect(12,10,1,1,'x');q.rect(15,8,1,4,'x');q.line(8,6,16,4,'b')},
 'Flywheel':q=>{q.disc(12,12,10,'1234');q.disc(12,12,7,'xxxx');for(let i=0;i<3;i++){const a=i*PI/3+.3;q.line(12-7*cos(a),12-7*sin(a),12+7*cos(a),12+7*sin(a),'2')}q.disc(12,12,3,PEARL);q.rect(11,11,2,2,'L');q.px(4,6,'a');q.px(19,17,'M');q.px(18,18,'M')},
 'Shift Box':q=>{q.plate(3,9,18,13);q.rect(6,12,12,7,'x');for(const x of[7,12,17])q.line(x-(x>16?1:0),12,x-(x>16?1:0),18,'3');q.line(7,15,16,15,'3');q.line(12,15,14,5,'b');q.line(13,15,15,5,'c');q.disc(14.5,3.8,2.7,'LLNN');q.haz(5,20,14)}
}).forEach(([n,f])=>GEARART[n]=stamped(f));
