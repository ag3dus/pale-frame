// ===== MUSIC: whole songs rebuilt note for note for an old sound chip: pulse waves, a 4 bit triangle and shift register noise. No audio files =====
// First song 1, "faster four on the floor", with its own way of building up. The others are in songs.js. Then the player, which can hand over from one to the next.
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
const MSET='drysteam-1-music';let mbus,mlow,mout=null,mvol=7,mcut=0;try{mvol=clamp(+(localStorage.getItem(MSET)??7)||0,0,10)}catch{}
const mgain=()=>MVOL*(mvol/7)**1.6;
function setMusic(v){mvol=clamp(+v||0,0,10);try{localStorage.setItem(MSET,mvol)}catch{}if(mbus)mbus.gain.value=mgain()}
function musicOn(){mbus=ac.createGain();mbus.gain.value=mgain();mbus.connect(bus);mlow=ac.createBiquadFilter();mlow.type='lowpass';mlow.frequency.value=16000;mlow.connect(mbus);[tapeC,tapeR]=[0,0].map(v=>{const q=ac.createConstantSource();q.offset.value=v;q.start();return q});bakeAll()}
function play(k,t,v,at=0,d){if(!(v>.002))return;const s=ac.createBufferSource(),a=ac.createGain();s.buffer=CHIP[k];a.gain.value=v;s.connect(a).connect(mout||mlow);d?s.start(t,at,d):s.start(t);onAir.push({t,end:t+(d||s.buffer.duration)*2.2,nodes:[s]});if(tapeMoves(t))onReel(onAir[onAir.length-1])}
// one step of one bar. L = what is playing, bar = how far into the part
function songStep(L,bar,s,t){const M=MIX,b=L.rise,a=L.a??1,root=b&&bar>5?24:26,low=b?SONG.low[bar]:L.big?1+.35*a:1,top=b?.55+.45*low:low;
 if(SONG.kick.includes(s)&&!(b&&bar>5))play('kick',t,M.kick*min(1,top)*(b?1:L.big?.7+.3*a:.7));
 for(const[q,l]of SONG.bass)if(q===s){play(`sub${root}:${l}`,t,M.sub*low);play(`bass${root}:${l}`,t,M.bass*top)}
 if(L.arp&&s%2===0)play(`arp${SONG.arp[bar%2][s/2]}:${L.arp}`,t,M.arp*a);
 if(L.tune)for(const[q,n,l]of SONG.tune[bar%4]){if(q===s)play(`tune${n}:${l}`,t,M.tune*a);if((q+3)%16===s&&q<13)play(`tune${n}:${l}`,t,M.tune*.22*a)} // each note comes back once, quietly
 if(L.clap&&SONG.clap.includes(s))play('snare',t,M.snare*a);
 if(b){if(SONG.roll[bar].includes(s))play('snare',t,M.snare*(bar>5&&s%4?.72:1));if(SONG.stab.includes(s))play('stab',t,M.stab*(.7+bar*.08));
  play('hiss',t,M.hiss*mix(SONG.hiss[bar],SONG.hiss[bar+1],s/16)**1.3,s*STEP_T,STEP_T)}}

// ---- what plays next: the music follows the danger ----
// Nobody about: kick and bass, turned down and heard through a wall. A machine wakes: the wall opens on the next beat and the lead starts.
// Stay in the fight and it builds and drops, then the second melody, a longer build, and drops again for as long as it lasts. A crowd, a marked machine or a boss skips the small talk.
const NEXT={lead:['build',4,4],build:['drop',8],drop:['tune',8],tune:['build',8]}; // part, how many bars, and the bar of it to start from
let song=null,hotT=-9,hotN=0; // song = what is playing: the last of the decks
// 0 nobody about, 1 a fight, 2 a bad one, 3 a boss
function heatNow(hold=1.6){const p=S.p;if(S.boss===1)return 3;if(S.boss===3&&S.gw<6&&inHall(p))return 1;let n=0;for(const e of S.E)if(!e.dead&&e.st!=='idle'&&!e.ally&&!FOES[e.k].post&&hypot(e.x-p.x,e.y-p.y)<190)n+=e.el?2:e.k==='tick'||e.k==='drone'?.6:1;if(n){hotT=clock;hotN=n}return clock-hotT<hold?hotN>=3?2:1:0}
function go(m,part,len,bar=0){m.part=part;m.bar=bar;m.len=bar+len;m.L={...PART[part]};if(m.heat>1&&part!=='build')m.L.clap=1;if(m.heat)m.L.big=1}
function turnBar(m,h){const was=m.heat;m.bar++;if(!was||m.bar>=m.len&&!heatNow())h=0;m.heat=h; // only turnBeat starts a fight

 if(!h){if(was){m.fall=2;m.L={...m.L,rise:0,big:1};fadeTo(m.lift,0,32)}else if(m.fall?!--m.fall:m.bar>=m.len)go(m,'groove',4)} // it's over: everything but the kick and bass fades for two bars
 else if(was<1||h===3&&was<3)h>1?go(m,'build',4,4):go(m,'lead',4)
 else if(m.bar>=m.len)go(m,...NEXT[m.part])}
// a fight that starts in the middle of a bar swells up from the very next beat and is all there on the first beat of a bar. The part itself waits for the bar
function turnBeat(m){if(!m.heat&&heatNow()){let n=16-m.step;if(n*m.T<.9)n+=16;m.heat=.5;m.fall=0;m.L={...m.L,arp:m.L.arp||1,big:1};if(m.lift.a<.12)m.lift.a=.12;fadeTo(m.lift,1,n)}}

// ---- the other songs: oscillators with a chip's waves, steered 60 times a second ----
let chipAc=null,waves={};const inked=new Map;
// one round of a wave, taken apart into its overtones so that it never whistles
function waveOf(w){if(chipAc!==ac){chipAc=ac;waves={}}if(waves[w])return waves[w];const N=160,re=new Float32Array(N),im=new Float32Array(N),d=+w.slice(1)/100||0;if(w==='sin')im[1]=1;else
 for(let n=1;n<N;n++)if(w!=='tri')re[n]=2/(n*PI)*sin(n*PI*(d===.12?.125:d));else for(let i=0;i<256;i++){const q=i>>3,v=(q<16?15-q:q-16)/7.5-1;re[n]+=v*cos(2*PI*n*i/256)/128;im[n]+=v*sin(2*PI*n*i/256)/128}
 return waves[w]=ac.createPeriodicWave(re,im)}
// noise from a shift register. n9 = nine thousand steps a second, z9 = the short loop, which rings
function noiseOf(w){if(chipAc!==ac){chipAc=ac;waves={}}if(waves[w])return waves[w];const r=ac.sampleRate,b=ac.createBuffer(1,r,r),d=b.getChannelData(0),k=+w.slice(1)*1000/r,far=w[0]==='z'?6:1;let q=0x4a35,c=0;for(let i=0;i<r;i++){for(c+=k;c>=1;c--){const v=(q^q>>far)&1;q=q>>1|v<<14}d[i]=q&1?.8:-.8}return waves[w]=b}
// a curve in steps of a sixtieth. g = how loud at the most: then it has 15 levels, like the real thing, and ends on nothing
function inSteps(f,L,g){const n=max(1,ceil(L*60)),o=new Float32Array(n*4+1);for(let i=0;i<n;i++){const v=f(i/60);o.fill(g?round(clamp(v,0,1)*15)/15*g:v,i*4,i*4+4)}o[n*4]=g?0:o[n*4-1];return o}
function strikeNote(m,k,t,n,L,v){if(!(v>.002))return;const id=k+n+'|'+L.toFixed(3)+'|'+v.toFixed(4);let Q=inked.get(id);
 if(!Q){if(inked.size>900)inked.clear();inked.set(id,Q=VOX[k](n,L,k).map(([w,g_,lev,f,x={}])=>{const d=x.d||L;const A=inSteps(lev,d,g_*v);if(x.soft)for(let i=0;i<x.soft&&i<A.length;i++)A[i]*=i/x.soft;return{w,x,d:ceil(d*60)/60,a:A,f:f&&inSteps(f,d),lp:x.lp&&inSteps(x.lp,d)}}))}
 for(const q of Q){const hiss_=/^[nz]/.test(q.w),s=hiss_?ac.createBufferSource():ac.createOscillator(),a=ac.createGain();if(hiss_){s.buffer=noiseOf(q.w);s.loop=true}else s.setPeriodicWave(waveOf(q.w))
  let from=s;const C=[[a.gain,q.a]];if(q.f)C.push([s.frequency,q.f]);if(q.lp||q.x.hp){const b=ac.createBiquadFilter();if(q.lp){b.type='lowpass';b.Q.value=q.x.q||1;C.push([b.frequency,q.lp])}else{b.type='highpass';b.frequency.value=q.x.hp}s.connect(b);from=b}
  from.connect(a).connect(DRUMS.has(k)?m.out:m.duck);hiss_?s.start(t,random()*.9):s.start(t);const o={t,d:q.d,c:0,nodes:[s],C,s};if(tapeMoves(t)){onReel(o);lay_(o,t)}else{for(const[p,A]of C)p.setValueCurveAtTime(A,t,q.d);s.stop(o.end=t+q.d)}onAir.push(o)}}

// ---- the tape: in focus every song winds down to half its speed, which is one octave lower, and out of focus it spins back up. Notes that are already sounding bend with it ----
const TAPE={slow:.5,down:.55,up:.4};
let tape={a:1,b:1,t:0,d:.01},onAir=[],tapeC=null,tapeR=null; // onAir = every note that can still be heard. tapeC bends oscillators, in hundredths of a semitone. tapeR bends recorded sounds
const tapeAt=t=>{const u=clamp((t-tape.t)/tape.d,0,1);return mix(tape.a,tape.b,u*u*(3-2*u))},tapeMoves=t=>tape.b!==1||t<tape.t+tape.d;
// how much of a note goes by between two moments, and how long the next c seconds of it take
function tapeRun(a,b){const n=max(1,ceil((b-a)*120)),h=(b-a)/n;let s=0;for(let i=0;i<n;i++)s+=tapeAt(a+h*(i+.5))*h;return max(0,s)}
function tapeLast(t,c){let a=t,s=0;while(a<tape.t+tape.d&&s<c){s+=tapeAt(a+1/480)/240;a+=1/240}return max(.02,s>=c?a-t:a-t+(c-s)/tape.b)}
// hang a note on the tape
function onReel(o){if(o.on)return;o.on=1;for(const s of o.nodes){const[q,p]=s.detune&&!s.buffer?[tapeC,s.detune]:[tapeR,s.playbackRate];q.connect(p);s.onended=()=>{try{q.disconnect(p)}catch{}}}}
// what is left of a note from t on, stretched to the speed of the tape
function lay_(o,t){const E=tapeLast(t,o.d-o.c),n=ceil(E*240)+1;for(const[p,A]of o.C){const w=new Float32Array(n);for(let i=0,c=o.c;i<n;i++){w[i]=A[min(A.length-1,floor(c*240))];c+=tapeAt(t+i/240)/240}w[n-1]=A[A.length-1];p.cancelScheduledValues(o.t);p.setValueCurveAtTime(w,t,E)}o.at=t;o.s.stop(o.end=t+E)}
function tapeTo(v,d){const t=ac.currentTime+.004;onAir=onAir.filter(o=>o.end>t+.01);for(const o of onAir)if(o.C&&t>o.t)o.c=min(o.d,o.at===undefined?t-o.t:o.c+tapeRun(o.at,t));
 tape={a:tapeAt(t),b:v,t,d};for(const[q,f]of[[tapeC,r=>1200*Math.log2(r)],[tapeR,r=>r-1]]){const p=q.offset;p.cancelScheduledValues(0);p.setValueAtTime(f(tape.a),t);for(let i=1;i<13;i++)p.linearRampToValueAtTime(f(tapeAt(t+d*i/12)),t+d*i/12)}
 for(const o of onAir){onReel(o);if(o.C&&o.d-o.c>.004)lay_(o,max(t,o.t))}}

// ---- decks: each song that can be heard has its own loudness and its own clock ----
let decks=[],thumps=[];
function newOut(m){m.out=ac.createGain();m.duck=ac.createGain();m.duck.connect(m.out);m.out.connect(mlow)}
function newDeck(k,t){const d=SONGS[k],m={k,d,T:d?60/d.bpm/4:STEP_T,t,step:0,bar:0,ph:0,heat:0,mood:'',due:'',gone:0};if(d){m.part=d.first;if(d.fight)allIn(m)}else Object.assign(m,{part:'groove',len:4,L:PART.groove,lift:fader(0,0,1),fall:0});newOut(m);return m}
function songBar(m){const P=m.d.parts[m.part],was=m.part;m.ph++;if(++m.bar>=P.n){m.bar=0;if(!m.d.keep)m.ph=0;if(!m.mix||!m.heat||heatNow())m.part=m.d.next[m.part];if(m.mix&&m.part!==was)allIn(m)}}
// The songs of the stages follow the danger the way the first one does: bass and drum alone while nobody is after you, more the worse it gets, and back down at the end of the bar when it is over.
// All their parts share one round, so the next one takes over without anything starting over.
// Nothing comes in at full strength in the middle of a bar, and nothing is cut off: every line has a fader. A fight swells up from the next beat on and is all there on the one of a bar,
// tunes wait for a pair of bars to begin, more danger changes the part on a pair of bars too, and when nobody has been near for LINGER seconds, or at the end of a part, it all sinks back over some four seconds
const LINGER=4,TUNES=new Set(['chime','blip','keys','glass','alarm','raid','croon','mist','sing','ride_','ep','bellp','blip2']);
const fader=(a,b,n,w=0)=>({a,b,k:(b-a)/max(1,n-w),w}),fadeTo=(o,b,n)=>Object.assign(o,{b,k:(b-o.a)/n,w:0});  // a = how loud now, b = where it is going, k = how much a step, w = how many steps until it starts
function allIn(m){m.mix=new Map(m.d.parts[m.part].t.map(q=>[q,fader(1,1,1)]));m.lift=m.part===m.d.fight[0]?fader(0,0,1):fader(1,1,1)}
function swellTo(m,part){let n=16-m.step;if(n*m.T<.9)n+=16;const pair=n+(m.ph+(m.step+n)/16)%2*16;slide(m,part);const T_=m.d.parts[part].t;
 for(const[q,o]of m.mix)if(!T_.includes(q))fadeTo(o,0,n);
 for(const q of T_){const o=m.mix.get(q),tune=TUNES.has(q.v);o&&!o.w?fadeTo(o,1,n):m.mix.set(q,tune?fader(.5,1,pair+16,pair):fader(.12,1,n,(4-m.step%4)%4))}
 fadeTo(m.lift,1,n)}
function sinkTo(m,part){const n=16*ceil(4/(16*m.T));slide(m,part);const T_=m.d.parts[part].t;
 for(const[q,o]of m.mix)if(o.w)m.mix.delete(q);else if(!T_.includes(q))fadeTo(o,0,TUNES.has(q.v)?16*ceil(n/32):n);
 for(const q of T_){const o=m.mix.get(q);o?fadeTo(o,1,n):m.mix.set(q,fader(0,1,n))}
 fadeTo(m.lift,0,n)}
function faders(m){const tick_=o=>{if(o.w)o.w--;else if(o.k){o.a+=o.k;if((o.b-o.a)*o.k<=1e-9){o.a=o.b;o.k=0}}};tick_(m.lift);if(m.mix)for(const[q,o]of m.mix){tick_(o);if(!o.b&&!o.k)m.mix.delete(q)}}
function slide(m,part){const c=m.d.keep,q=m.ph%c;m.part=part;m.bar=c-q<4?q-c:q}
function fightBeat(m){const h=heatNow(m.heat?LINGER:1.6),F=m.d.fight,one=!m.step;if(h>m.heat){if(!m.heat)swellTo(m,F[h]);else m.more=h;m.heat=h}else if(m.heat&&one&&(!h||!m.bar&&!heatNow())){m.heat=m.more=0;sinkTo(m,F[0])}
 if(m.more&&one&&m.ph%2===0){if(F.indexOf(m.part)<m.more){slide(m,F[m.more]);allIn(m)}m.more=0}}
function songBeat(m,t){for(const q of m.mix?m.mix.keys():m.d.parts[m.part].t){const o=m.mix?.get(q),a=o?o.w?0:round(o.a*16)/16:1,l=a&&q.at[(m.ph*16+m.step)%q.n];if(l)for(const[,n,L,x,v,o]of l){const k=v||q.v;strikeNote(m,k,o?t+o*m.T:t,n,L*m.T,q.g*x*a*(m.d.vol||1));if(a>=.5&&(k==='kick'||k==='knock'||k==='boom'||k==='sub')){const g_=m.duck.gain,lo=m.d.duck?1-(1-m.d.duck)*x:.42;if(m.d.smooth){g_.setTargetAtTime(lo,t,.005);g_.setTargetAtTime(1,t+.03,.045)}else{g_.setValueAtTime(lo,t);g_.linearRampToValueAtTime(1,t+.15)}if(m===song)thumps.push(t)}}}}
function deckStep(m){if(m.d){if(m.d.fight&&m.step%(m.d.bpm<120?2:4)===0)fightBeat(m);if(m.due&&m.step%4===0){m.part=m.due;m.due='';m.bar=m.step=m.ph=0;strikeNote(m,'crash',m.t,0,1,.26)}songBeat(m,m.t)}else{mout=m.out;if(m.step%4===0)turnBeat(m);songStep({...m.L,a:round(m.lift.a*16)/16},m.bar,m.step,m.t);mout=null}
 if(m.lift)faders(m);
 m.t+=tapeMoves(m.t)?tapeLast(m.t,m.T):m.T;if(++m.step>15){m.step=0;m.d?songBar(m):turnBar(m,heatNow(m.heat?LINGER:1.6))}}
// go to another part. Hard = this very moment, and whatever was already planned is cut off: that is how a blow and a beat land together
function cueMusic(part,hard){const m=song;if(!m?.d||!m.d.parts[part])return;if(!hard){m.due=part;return}const t=ac.currentTime,o=m.out;o.gain.cancelScheduledValues(t);o.gain.setTargetAtTime(0,t,.012);setTimeout(()=>o.disconnect(),250);newOut(m);m.t=t+.015;m.step=m.bar=m.ph=0;m.part=part;m.due='';strikeNote(m,'crash',m.t,0,1,.34)}
// the next song starts on the next beat of this one, which keeps playing while it fades
function handOver(k){const t=ac.currentTime,o=song,over=o&&o.k==='giant'&&S?.boss===2;let at=t+.05;if(over)cueMusic('end',1);if(o){if(!over)at=max(at,o.t+(4-o.step%4)%4*o.T);const end=over?t+3.2:at+(o.k==='title'?.5:1);o.gone=end;const g_=o.out.gain;g_.cancelScheduledValues(t);g_.setValueAtTime(1,over?t+1.4:t);g_.linearRampToValueAtTime(0,end);if(over)at=t+4}decks.push(song=newDeck(k,at));thumps=[]}
// which song this place has
const giantOn=()=>S.boss===3?S.gw<6.2&&inHall(S.p):S.boss===1&&!!giantNow();
const songHere=()=>$('title').classList.contains('on')?'title':giantOn()?'giant':ZONES[S.zone].song||'one';
// how the fight with a giant is going, for its music
const DOWNED=new Set(['fell','lie','slump','daze','down']);
function giantMood(){const G=giantNow();return!G?S.boss===3?'wait':'gone':G.st==='enter'&&!G.met?'wait':G.st==='open'?'open':DOWNED.has(G.st)?'down':'p'+min(2,G.ph||0)}
const FEEL={giant:giantMood,town:()=>duel?'duel':'home'};                                  // a duel in the pen brings the drums in
// how much of it gets through the wall: menus, slow motion and dying push it under water
function toneNow(away){if(song.k==='title')return 16000;if(S.p.over)return 260;if(away)return 420;if(cut)return 340;if(slowT>0)return 1100;if(chat)return 2600;if(song.lift)return round(CALMF*(16000/CALMF)**song.lift.a);return song.mood==='wait'?S.boss===3?900:2600:song.mood==='open'?2200:16000}
// how hard the last kick still shakes things, 0 to 1
function thump(){if(!ac||!song?.d)return 0;const t=ac.currentTime;while(thumps.length>1&&thumps[1]<=t)thumps.shift();return thumps[0]<=t?Math.exp(-(t-thumps[0])/.14):0}
function music(away){if(!ac||mute||ac.state!=='running'||!mbus)return;const t=ac.currentTime;let k=songHere();
 if(ovens.length){for(const q=performance.now();ovens.length&&performance.now()-q<5;)ovens.shift()();if(k==='one'&&!song)return;if(k==='one')k=song.k}  // a few sounds a frame, so the first click never stalls
 if(!song||song.k!==k)handOver(k);
 const M=FEEL[song.k];if(M){const q=M();if(q!==song.mood){const was=song.mood;song.mood=q;const[part,hard]=song.d.moods[q];if(was||part!==song.part)cueMusic(part,hard&&was!=='down')}}
 const f=toneNow(away);if(f!==mcut){mcut=f;mlow.frequency.setTargetAtTime(f,t,song.lift?.k?.09:f>5000?.12:f===CALMF?.5:.04)}
 {const v=inFocus&&!S.p.over&&!away&&song.k!=='title'?TAPE.slow:1;if(v!==tape.b)tapeTo(v,v<1?TAPE.down:TAPE.up);else if(onAir.length>90)onAir=onAir.filter(o=>o.end>t)}
 for(const m of decks){if(m.t<t)m.t=t+.03;while(m.t<t+.16)deckStep(m)}
 decks=decks.filter(m=>!m.gone||t<m.gone||(m.out.disconnect(),false))}
