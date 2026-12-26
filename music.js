// ===== MUSIC: "faster four on the floor", rebuilt note for note for an old sound chip: pulse waves, a 4 bit triangle and shift register noise. No audio files =====
// 130 bpm, D minor, 16 steps to a bar. A note is [step, note, length in steps]: 60 is middle C, 12 is an octave.
const SONG={bpm:130,
 kick:[0,4,8,12],clap:[4,12],
 bass:[[0,3.2],[5,3],[10,2],[14,2]],                                                       // always the root: D, and C for the last two bars of the build
 arp:[[62,67,64,65,64,62,60,62],[62,69,64,65,64,62,60,62]],                                // the lead: eighths, two bars
 tune:[[[0,62,4],[4,70,2],[6,69,4],[10,67,4],[14,65,4]],[[2,62,2],[4,64,4],[8,65,8]],      // the second melody: four bars
  [[0,62,4],[4,70,2],[6,69,4],[10,67,4],[14,65,4]],[[2,62,2],[4,64,4],[8,62,8]]],
 stab:[0,6,10,13],
 // the build, bar by bar: the snare fills in, the low end drains away, the hiss comes up, and the kick leaves for the last two bars
 roll:[[4,12],[4,12],[4,7,12,15],[4,7,10,12,15],[4,7,10,12,15],[2,4,7,10,12,15],[2,4,6,8,10,12,14],[2,4,6,8,9,10,11,12,13,14,15]],
 low:[1,1,.95,.9,.75,.5,.32,.22],hiss:[0,0,.06,.12,.2,.33,.52,.78,1]};
const PART={groove:{},lead:{arp:1},tune:{arp:1,tune:1},build:{arp:2,rise:1},drop:{clap:1,big:1}}; // what plays in each part
const MIX={kick:.56,sub:.4,bass:.16,arp:.19,tune:.14,stab:.13,snare:.27,hiss:.09};         // how loud each voice is
const CALMF=1300;                                                                           // how muffled it is while nothing is after you, in hertz
const MVOL=.3;                                                                              // all of it, against the rest of the game

// ---- the chip. Every sound is worked out once, then played back whenever its note comes up ----
const STEP_T=60/SONG.bpm/4,CHIP={},ovens=[],hz=n=>440*2**((n-69)/12);
const blep=(p,d)=>p<d?(p/=d,p+p-p*p-1):p>1-d?(p=(p-1)/d,p*p+p+p+1):0;                        // rounds the corners of a square wave just enough that it doesn't whistle
const flat=()=>1,pulse=(f,duty,bend=flat)=>r=>{let p=0;return t=>{const d=f*bend(t)/r,u=duty(t);p=(p+d)%1;return(p<u?1:-1)+blep(p,d)-blep((p-u+1)%1,d)+1-2*u}};
const tri4=(f,bend=flat)=>r=>{let p=.25;return t=>{p=(p+f*bend(t)/r)%1;const s=floor(p*32);return(s<16?15-s:s-16)/7.5-1}}; // 16 levels, like the triangle in a grey plastic box
const lfsr=rate=>r=>{let g=0x4a35,c=0;return t=>{for(c+=rate(t)/r;c>=1;c--){const b=(g^g>>1)&1;g=g>>1|b<<14}return g&1?1:-1}};
const layer=(...l)=>r=>{const w=l.map(([q,f])=>[q,f(r)]);return t=>{let s=0;for(const[q,f]of w)s+=q(t)*f(t);return s}};
const d50=()=>.5,d25=()=>.25,fade=(a,k)=>t=>a*Math.exp(-t/k);
// volume and pitch only move 60 times a second, and volume only has 15 steps. That is most of what makes a chip sound like a chip
function bake(name,len,env,wave){ovens.push(()=>{const r=ac.sampleRate,n=ceil(len*r),b=ac.createBuffer(1,n,r),d=b.getChannelData(0),k=r/60,w=wave(r);let v=0,tk=-1;
 for(let i=0;i<n;i++){const q=floor(i/k);if(q!==tk){tk=q;v=round(clamp(env(q/60),0,1)*15)/15}d[i]=w(tk/60)*v*min(1,(n-i)/150)}CHIP[name]=b})}
function bakeAll(){
 bake('kick',.17,t=>t<.05?1:1-(t-.05)/.12,layer([flat,tri4(46,t=>1+3.8*Math.exp(-t/.026))],[t=>t<.017?.5:0,lfsr(()=>9000)]));
 bake('snare',.23,fade(1,.075),layer([()=>.8,lfsr(t=>t<.034?14000:9500)],[t=>t<.07?.7:0,tri4(232,t=>1-t*1.2)]));
 bake('hiss',STEP_T*16,flat,lfsr(()=>16000));
 bake('stab',STEP_T*2,t=>t<.05?.7:.7-t*1.6,pulse(hz(62),()=>.125,t=>round(t*60)&1?2:1));   // one voice flicking between two octaves
 for(const n of[26,24])for(const l of new Set(SONG.bass.map(b=>b[1]))){const f=hz(n),L=l*STEP_T;bake(`sub${n}:${l}`,L,t=>t<L-.03?1:.4,tri4(f));
  bake(`bass${n}:${l}`,L,t=>.3+.7*Math.exp(-t/.09),layer([()=>.75,pulse(f*2,t=>t<.034?.5:.25)],[fade(.5,.05),pulse(f*4,d25)]))}
 for(const n of new Set(SONG.arp.flat()))for(const k of[1,2])bake(`arp${n}:${k}`,(k>1?1.9:1.2)*STEP_T,t=>t<.017?.75:k>1?1-t*1.4:1-t*4.5,layer([()=>.6,pulse(hz(n),t=>t<.034?.5:.25)],[()=>.5,pulse(hz(n+12),d25)]));
 for(const q of new Set(SONG.tune.flat().map(q=>q[1]+':'+q[2]))){const[n,l]=q.split(':').map(Number),L=l*STEP_T,v=t=>1+(t>.15?.008*sin(t*38):0);
  bake('tune'+q,L,t=>t>L-.03?.1:.14+.86*Math.exp(-t/.18),layer([()=>.62,pulse(hz(n),d50,v)],[fade(.6,.12),pulse(hz(n+12),d25,v)]))}}

// ---- the player ----
const MSET='drysteam-1-music';let mbus,mlow,mvol=7,nextT=0,mcut=0;try{mvol=clamp(+(localStorage.getItem(MSET)??7)||0,0,10)}catch{}
const mgain=()=>MVOL*(mvol/7)**1.6;
function setMusic(v){mvol=clamp(+v||0,0,10);try{localStorage.setItem(MSET,mvol)}catch{}if(mbus)mbus.gain.value=mgain()}
function musicOn(){mbus=ac.createGain();mbus.gain.value=mgain();mbus.connect(bus);mlow=ac.createBiquadFilter();mlow.type='lowpass';mlow.frequency.value=16000;mlow.connect(mbus);bakeAll()}
function play(k,t,v,at=0,d){if(!(v>.002))return;const s=ac.createBufferSource(),a=ac.createGain();s.buffer=CHIP[k];a.gain.value=v;s.connect(a).connect(mlow);d?s.start(t,at,d):s.start(t)}
// one step of one bar. L = what is playing, bar = how far into the part
function songStep(L,bar,s,t){const M=MIX,b=L.rise,root=b&&bar>5?24:26,low=b?SONG.low[bar]:L.big?1.35:1,top=b?.55+.45*low:low;
 if(SONG.kick.includes(s)&&!(b&&bar>5))play('kick',t,M.kick*min(1,top)*(L.big||b?1:.7));
 for(const[q,l]of SONG.bass)if(q===s){play(`sub${root}:${l}`,t,M.sub*low);play(`bass${root}:${l}`,t,M.bass*top)}
 if(L.arp&&s%2===0)play(`arp${SONG.arp[bar%2][s/2]}:${L.arp}`,t,M.arp);
 if(L.tune)for(const[q,n,l]of SONG.tune[bar%4]){if(q===s)play(`tune${n}:${l}`,t,M.tune);if((q+3)%16===s&&q<13)play(`tune${n}:${l}`,t,M.tune*.22)} // each note comes back once, quietly
 if(L.clap&&SONG.clap.includes(s))play('snare',t,M.snare);
 if(b){if(SONG.roll[bar].includes(s))play('snare',t,M.snare*(bar>5&&s%4?.72:1));if(SONG.stab.includes(s))play('stab',t,M.stab*(.7+bar*.08));
  play('hiss',t,M.hiss*mix(SONG.hiss[bar],SONG.hiss[bar+1],s/16)**1.3,s*STEP_T,STEP_T)}}

// ---- what plays next: the music follows the danger ----
// Nobody about: kick and bass, turned down and heard through a wall. A machine wakes: the wall opens on the next beat and the lead starts.
// Stay in the fight and it builds and drops, then the second melody, a longer build, and drops again for as long as it lasts. A crowd, a marked machine or a boss skips the small talk.
const NEXT={lead:['build',4,4],build:['drop',8],drop:['tune',8],tune:['build',8]}; // part, how many bars, and the bar of it to start from
let song=null,hotT=-9,hotN=0;
const newSong=()=>({part:'groove',len:4,bar:0,step:0,heat:0,L:PART.groove});
// 0 nobody about, 1 a fight, 2 a bad one, 3 a boss
function heatNow(){const p=S.p;if(S.boss===1)return 3;if(S.boss===3&&S.gw<6&&inHall(p))return 1;let n=0;for(const e of S.E)if(!e.dead&&e.st!=='idle'&&!e.ally&&!FOES[e.k].post&&hypot(e.x-p.x,e.y-p.y)<190)n+=e.el?2:e.k==='tick'||e.k==='drone'?.6:1;if(n){hotT=clock;hotN=n}return clock-hotT<1.6?hotN>=3?2:1:0}
function go(m,part,len,bar=0){m.part=part;m.bar=bar;m.len=bar+len;m.L={...PART[part]};if(m.heat>1&&part!=='build')m.L.clap=1;if(m.heat)m.L.big=1}
function turnBar(m,h){const was=m.heat;m.bar++;m.heat=h;
 if(!h){if(was||m.bar>=m.len)go(m,'groove',4)}                                             // it's over: everything but the kick and bass stops
 else if(was<1||h===3&&was<3)h>1?go(m,'build',4,4):go(m,'lead',4)
 else if(m.bar>=m.len)go(m,...NEXT[m.part])}
// a fight that starts in the middle of a bar brings the lead in on the very next beat. The part itself waits for the bar
function turnBeat(m){if(!m.heat&&heatNow()){m.heat=.5;m.L={...m.L,arp:1,big:1}}}
function music(away){if(!ac||mute||ac.state!=='running'||!S||!mbus)return;const now=ac.currentTime;
 if(ovens.length){for(const t=performance.now();ovens.length&&performance.now()-t<5;)ovens.shift()();nextT=now+.08;return}  // a few sounds a frame, so the first click never stalls
 if(!song)song=newSong();if(nextT<now)nextT=now+.03;
 const f=S.p.over?260:away?420:cut?340:slowT>0?1100:inFocus?900:song.heat?16000:CALMF;if(f!==mcut){mcut=f;mlow.frequency.setTargetAtTime(f,now,f>5000?.12:f===CALMF?.5:.04)} // menus, slow motion and dying push it under water
 while(nextT<now+.16){if(song.step%4===0)turnBeat(song);songStep(song.L,song.bar,song.step,nextT);nextT+=STEP_T;if(++song.step>15){song.step=0;turnBar(song,heatNow())}}}
