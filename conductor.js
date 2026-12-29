// ===== CONDUCTOR, MORE TO PICK FROM: four more perks, each a new way to play him, not a bigger number. Loaded after gunfeel.js =====
// Grounding: stand still and the floor feeds you, Static Skin: what hits you gets bitten, Afterimage: a dodge leaves a charged echo, Feedback: charges that go off give energy back
Object.assign(UPGRADES,{
 ground:{cls:'mage',name:'Grounding',lvl:1,text:r=>`Stand still for half a second and you earth yourself: every ${(.8-.08*r).toFixed(2)} seconds a bolt jumps to the nearest machine in 80 paces for ${pc_(.3+.15*r)} and charges it`},
 skin:{cls:'mage',name:'Static Skin',lvl:2,text:r=>`What hits you up close is bitten back for ${pc_(.6+.3*r)} and charged`},
 echo:{cls:'mage',name:'Afterimage',lvl:3,text:r=>`Every dodge leaves a charged echo where you stood. Under a second later it bursts for ${pc_(.8+.3*r)} to everything in ${38+4*r} paces and charges it`},
 feed:{cls:'mage',name:'Feedback',lvl:4,text:r=>`Every charge that goes off gives you ${2*r} energy back, and ${4*r} if it took a machine with it`}});
CLASSES.mage.perks.push('ground','skin','echo','feed');
// what a bolt of the Conductor's own does to one machine, with a line drawn to it
function cdZap(x,y,e,k,o={}){const p=S.p;fx.arc(x,y,e.x,e.y-GUNZ,1);fx.sparks(e.x,e.y-GUNZ,atan2(y-e.y,x-e.x),3);hurtFoe(e,powNow(p)*k,{from:{x,y},sk:1,me:1,kb:o.kb??20,stun:o.stun||0,tear:.3});if(!e.dead)charge(e)}
const cdNear=(x,y,R)=>{let b=null,m=R;for(const e of S.E){if(e.dead||!aimable(e)||e.ally>0)continue;const d=hypot(e.x-x,e.y-y);if(d<m){m=d;b=e}}return b};
let cdEchoes=[];
{const cs=classStep;classStep=function(dt,m){cs.apply(this,arguments);const p=S.p;if(!isA('mage')||p.over||paused){cdEchoes=[];return}
 // Grounding
 const g_=rank('ground');if(g_){const still_=!p.mv&&!(p.dash>0)&&!(p.run>0)&&hypot(p.vx||0,p.vy||0)<8;p.gnd=still_?(p.gnd||0)+dt:0;
  if(p.gnd>.5){if(random()<dt*14){const a=random()*6.3;fx.arc(p.x+cos(a)*9,p.y+3+sin(a)*4,p.x+cos(a)*rr(2,6),p.y+2,1)}p.gT=(p.gT||0)-dt;if(p.gT<=0){const e=cdNear(p.x,p.y,80);p.gT=.8-.08*g_;if(e){cdZap(p.x,p.y-10,e,.3+.15*g_);snd('zap')}}}}
 // Afterimage: a dodge that starts leaves an echo behind
 const e_=rank('echo'),dash=p.dash>0;if(e_&&dash&&!p.wasDash)cdEchoes.push({x:p.x,y:p.y,t:.75,r:38+4*e_,k:.8+.3*e_});p.wasDash=dash;
 cdEchoes=cdEchoes.filter(o=>{o.t-=dt;if(random()<dt*30){const a=random()*6.3,b=a+rr(.8,2);fx.arc(o.x+cos(a)*8,o.y-10+sin(a)*10,o.x+cos(b)*8,o.y-10+sin(b)*10,1)}
  if(o.t>0)return true;fx.ring(o.x,o.y,o.r,volt().core);fx.shake(2);snd('zap');for(const e of S.E)if(!e.dead&&aimable(e)&&!(e.ally>0)&&hypot(e.x-o.x,e.y-o.y)<o.r+FOES[e.k].r)cdZap(o.x,o.y-10,e,o.k,{kb:90,stun:.2});return false})}}
// Static Skin: a machine that hits you up close is bitten back
{const hh=hurtHero;hurtHero=function(d,fx_,fy,soft,by,blast){const r=hh.apply(this,arguments),p=S.p,k=rank('skin');
 if(k&&isA('mage')&&by&&by.k&&!by.dead&&!FOES[by.k]?.giant&&!FOES[by.k]?.piece&&hypot(by.x-p.x,by.y-p.y)<60&&!soft){cdZap(p.x,p.y-12,by,.6+.3*k,{kb:60});snd('zap')}return r}}
// Feedback: every charge that goes off pays you back
{const so=setOff;setOff=function(e){const k=rank('feed'),p=S.p;const r=so.apply(this,arguments);if(k&&isA('mage')){p.pr=min(D.pr,p.pr+(e.dead?4:2)*k);if(random()<.5)fx.num(p.x,p.y-48,'+'+((e.dead?4:2)*k),volt().pale)}return r}}
// the four perks' icons on the skill page, 10 by 10 like the others
Object.assign(ICON,{
 ground:['....##....','...##.....','..#####...','....##....','...##.....','..........','##########','..........','..######..','....##....'], // a bolt into the earth mark
 skin:['.########.','.#......#.','.#...##.#.','.#..##..#.','.#.####.#.','.#..##..#.','.#.##...#.','..#....#..','...#..#...','....##....'], // a shield with a bolt in it
 echo:['..........','.#..#..##.','#..#..####','..#..#####','.#..#.####','#..#..####','..#..#####','.#..#..##.','..........','..........'], // a body with its trail behind
 feed:['...####...','.##....#..','.#......#.','#...##..##','#..##..###','#.####..#.','#...##....','.#.##...#.','.##....##.','...####...']}); // a bolt in a loop that comes back
