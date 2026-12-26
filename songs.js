// ===== SONGS: every track but the first, note for note, written as words. The first one and the player are in music.js =====
// A line is notes in even steps: A4 is struck, - holds it, . is silence, | only helps the eye. 16 steps to a bar.
const keyNo=w=>{const m=/^([A-G]#?)(\d)$/.exec(w);return'C C#D D#E F F#G G#A A#B '.indexOf(m[1].padEnd(2))/2+12*(+m[2]+1)};
const notesOf=(st,s,from=0)=>{const l=[];s.trim().split(/[\s|]+/).forEach((w,i)=>{if(w==='-'){if(l.length)l[l.length-1][2]+=st}else if(w!=='.')l.push([from+i*st,keyNo(w),st,1])});return l};
// a row of hits, one sign for every sixteenth: x is full, 1 to 9 is quieter
const hitsOf=s=>[...s.replace(/[\s|]/g,'')].flatMap((c,i)=>c==='.'?[]:[[i,0,1,c==='x'?1:c/9]]);
const again=(l,by,k,n)=>l.map(([s,q,L,x])=>[(s+by)%n,q,L,x*k]);                              // the same line later and quieter
const every=(st,q,L,bars,x=1)=>Array.from({length:bars*16/st},(_,i)=>[i*st,q,L,x]);
const track=(v,g,bars,...l)=>{const at={};for(const q of l.flat())(at[q[0]]||(at[q[0]]=[])).push(q);return{v,g,n:bars*16,at}}; // voice, loudness, how many bars until it starts over, notes

// ---- the voices. Each is a few layers: [wave, loudness, its level over time, its pitch over time, extras] ----
// waves: p12 p25 p50 are pulses, tri is a triangle of 16 levels, n16 n9 n5 are noise at that many kilohertz, z9 z4 is noise that repeats every 93 steps and rings like sheet metal
const ebb=(k,a=1)=>t=>a*Math.exp(-t/k),evenly=()=>1,atKey=n=>()=>hz(n);
const LEAD178=[[0,74],[2,77,6],[18,76,7],[48,74,6],[64,72,5],[88,79,10],[112,81,5],[160,79,8],[192,77,8],[224,76,8]]; // step, note, how many steps it takes to slide there
const leadAt=s=>{let v=74;for(const[a,n,k]of LEAD178)if(s>=a)v=k?v+(n-v)*min(1,(s-a)/k):n;return v};
const MOUTH={g1:[560,520,0],g2:[310,235,-.6],g3:[620,250,-2],g4:[235,205,-1.5],g5:[480,390,-2]};  // what the big voice in the title track says: where its mouth is at the start and the end of a note, and how far it sinks
const growl=(n,L,k)=>{const[a,b,d]=MOUTH[k],f=hz(n),y=t=>2**(d*max(0,(t/L-.6)/.4)**2/12),lp=t=>a*(b/a)**min(1,t/L);
 return[['tri',1,evenly,t=>f*y(t)],['p50',.75,evenly,t=>f*2*y(t),{lp,q:13}],['p25',.5,evenly,t=>f*3.005*y(t),{lp,q:13}],['p12',.5,evenly,t=>f*3.99*y(t),{lp:t=>lp(t)*2.2,q:8}]]};
const VOX={g1:growl,g2:growl,g3:growl,g4:growl,g5:growl,
 // drums
 kick:()=>[['tri',1,t=>t<.07?1:1-(t-.07)/.2,t=>37*(1+5*Math.exp(-t/.034)),{d:.27}],['n9',.4,evenly,,{d:.02}]],
 knock:()=>[['tri',1,t=>t<.05?1:1-(t-.05)/.12,t=>50*(1+4.4*Math.exp(-t/.024)),{d:.17}],['n9',.4,evenly,,{d:.02}]],
 snare:()=>[['n9',.8,t=>.72*Math.exp(-t/.07)+.3*Math.exp(-t/.26),,{d:.6}],['tri',.7,ebb(.06),t=>185*(1+.9*Math.exp(-t/.02)),{d:.16}]],
 crack:()=>[['n9',.75,ebb(.075),,{d:.28}],['p50',.36,ebb(.06),t=>294*(1-t*.8),{d:.14}],['p50',.24,ebb(.05),t=>220*(1-t*.8),{d:.12}]],
 clap:()=>[['n9',.8,t=>t<.016?.7:t<.033?.3:Math.exp(-(t-.033)/.06),,{d:.25}],['p25',.16,ebb(.04),atKey(64),{d:.1}],['p25',.14,ebb(.04),atKey(67),{d:.1}]],
 hat:()=>[['n16',1,ebb(.022),,{d:.06,hp:7000}]],ride:()=>[['n16',.8,ebb(.075),,{d:.24,hp:6000}],['z9',.3,ebb(.05),,{d:.12,hp:3000}]],
 tom:n=>[['tri',1,t=>t<.05?1:1-(t-.05)/.15,t=>hz(n)*(1+.4*Math.exp(-t/.03)),{d:.2}],['p50',.26,ebb(.05),t=>hz(n)*(1+.4*Math.exp(-t/.03)),{d:.14}],['n5',.25,evenly,,{d:.02}]],
 crash:()=>[['n16',.7,ebb(.42),,{d:1.5,hp:2500}],['z4',.3,ebb(.16),,{d:.5}],['tri',1,ebb(.3),t=>30+90*Math.exp(-t/.09),{d:.9}]],
 rise:(n,L)=>[['n16',.8,t=>(t/L)**2,,{lp:t=>300*30**(t/L),q:4}]],
 // tunes
 pluck:n=>[['p25',.62,ebb(.1),atKey(n),{d:.32}],['p12',.36,ebb(.045),atKey(n+12),{d:.16}]],
 pad:(n,L)=>[['p50',.6,t=>sin(PI*min(1,t/L)),atKey(n),{lp:()=>900}],['p25',.35,t=>sin(PI*min(1,t/L)),t=>hz(n)*1.004,{lp:()=>1400}]],
 hold:(n,L)=>[['tri',1,evenly,atKey(n)],['p50',.4,evenly,atKey(n+12),{lp:t=>260+500*t/L,q:8}]],
 lead:(n,L,k,up=0)=>{const f=t=>hz(leadAt(n+t*178/15)+up+(t>.4?.05*sin(t*34):0)),l=t=>t<.034?.6:1;return[['p50',.5,l,t=>f(t)*1.0025],['p25',.45,l,t=>f(t)*.9975],['p50',.24,l,t=>f(t)/2]]},
 lead2:(n,L)=>VOX.lead(n,L,'',3),
 // the giant's: a bass that is struck on every eighth, the air over it, the theme in bare fifths, and the riff
 thrum:(n,L)=>{const l=t=>t<L*.78?1-.4*t/L:0;return[['tri',1,l,atKey(n)],['p25',.5,l,atKey(n)],['p12',.32,l,atKey(n+12)]]},
 thud:(n,L)=>{const l=t=>t<L*.78?1-.4*t/L:0,lp=()=>380;return[['tri',1,l,atKey(n)],['p25',.6,l,atKey(n),{lp,q:6}]]},
 air:(n,L)=>{const l=t=>sin(PI*min(1,t/L))**1.5;return[['p12',.5,l,atKey(n)],['p12',.4,l,t=>hz(n)*1.006],['p25',.12,l,t=>hz(n+24)*(1+.004*sin(t*30))]]},
 theme:(n,L)=>{const l=t=>t>L-.03?.15:.42+.58*Math.exp(-t/.22);return[['p50',.5,l,atKey(n)],['p25',.42,l,t=>hz(n+7)*1.002],['p25',.36,l,t=>hz(n+12)*.998],['tri',.4,l,atKey(n-12)]]},
 far:(n,L)=>{const l=t=>min(1,t/.15)*(.5+.5*Math.exp(-t/.8));return[['p25',.4,l,atKey(n+12)],['p12',.34,l,t=>hz(n+19)*1.003],['p12',.3,l,t=>hz(n+24)*.997],['tri',.5,l,atKey(n)]]},
 riff:n=>{const l=t=>t<.034?1:.78*Math.exp(-(t-.034)/.13);return[['p25',.6,l,atKey(n),{d:.34}],['p50',.46,l,t=>hz(n+12)*1.002,{d:.34}],['p12',.2,ebb(.05),atKey(n+24),{d:.14}]]}};
const DRUMS=new Set(['kick','knock','snare','crack','clap','hat','ride','tom','crash','rise']);     // everything else makes room when the kick lands

// ---- "dirtbeat": the title. 178 beats a minute, D minor, in rounds of sixteen bars: eight on D, four on A sharp, four on C ----
const DIRT=(()=>{const say=[[0,14.5,'g1'],[16,14.5,'g2'],[32,12.5,'g3'],[48,6.5,'g4'],[56,6.5,'g5']],talk=(...r)=>r.flatMap((up,i)=>say.map(([s,L,v])=>[i*64+s,26+up,L,1,v]));
 const kick=track('kick',.62,4,hitsOf('x.....x.....x... ....x.......x... x.....x.....x... x...........x...')),snare=track('snare',.36,1,hitsOf('........x.......')),ride=track('ride',.2,1,hitsOf('x...7...x...7...'));
 const run=notesOf(2,`A4 F4 A5 D6 A4 C5 A5 D6 | E5 F5 E5 D6 A4 F5 E5 D6 | G5 F5 E5 D6 A4 F4 A4 D5 | A4 F5 A5 D4 A4 F5 E5 D4 | G5 C5 E5 D5 E5 F5 A4 D6 | D5 C5 A4 D4 D4 F5 E5 D6 | D5 F5 A5 D6 D4 F5 E5 D4 | E5 F5 A5 D6 D5 C5 A5 D6 |
  G5 D6 F5 A#5 . D4 F5 A#5 | A#4 D6 F4 A#5 F4 D5 F5 A#5 | A#4 D4 F4 A#5 F4 A4 C4 A#5 | F4 D4 C5 A#5 C5 D4 F4 A#5 | C5 E4 G5 C4 C5 E5 G4 C6 | C4 E4 G5 C6 C5 E5 D5 C6 | C4 E4 G5 C6 G4 E5 G4 C5 | G4 . G4 C6 C5 E5 G4 C4`);
 const pads=[[0,'A3 D4 F4'],[32,'A3 D4 F4'],[64,'A3 D4 F4'],[96,'A3 D4 F4'],[128,'A#3 D4 F4'],[160,'A#3 D4 F4'],[192,'G3 C4 E4'],[224,'G3 C4 E4']].flatMap(([s,c])=>c.split(' ').map(w=>[s,keyNo(w),32,1]));
 const plucks=g=>[track('pluck',g,16,run),track('pluck',g*.34,16,again(run,3,1,256)),track('pluck',g*.14,16,again(run,6,1,256))],round_=track('g1',.21,16,talk(0,0,8,10)),lead=v=>track(v,v==='lead'?.27:.16,16,[[0,0,128,1],[128,128,128,1]]);
 return{bpm:178,vol:.68,first:'drums',next:{drums:'growl',growl:'groove',groove:'break',break:'big',big:'top',top:'groove'},parts:{
  drums:{n:4,t:[kick,snare]},growl:{n:8,t:[kick,snare,track('g1',.21,8,talk(0,0))]},groove:{n:16,t:[kick,snare,round_]},
  break:{n:16,t:[...plucks(.33),track('pad',.15,16,pads),track('hold',.2,16,[[192,36,60,1]]),track('rise',.16,16,[[192,0,62,1]])]},
  big:{n:16,t:[kick,snare,ride,round_,lead('lead')]},top:{n:16,t:[kick,snare,ride,round_,lead('lead'),lead('lead2'),...plucks(.09)]}}}})();

// ---- "big boss fight": the giants. 166 beats a minute, in A, with a floor that drops to D sharp ----
const BIG=(()=>{const A=33,DS=27,tom=(s,bars)=>s.map(([q,n=49,x=1])=>[q,n,1,x]);
 const bass=(v,g,n)=>track(v,g,1,every(2,n,2,1)),toms=track('tom',.5,2,tom([[0],[6],[12],[14,50,.5],[16,50,.35],[20],[24],[28],[30,50,.5]])),toms2=track('tom',.5,2,tom([[2],[8],[10,50,.6],[16],[20],[24],[26,50,.6],[28]]));
 const clap=track('clap',.26,1,hitsOf('..x.......x.....')),hats=track('hat',.15,2,hitsOf('..6...3.x.x...x. x.6...x.x.6...x.')),four=track('knock',.55,1,hitsOf('x...x...x...x...')),eight=track('knock',.5,1,hitsOf('x.7.x.7.x.7.x.7.')),crack=track('crack',.3,1,hitsOf('....x.......x...'));
 const quart=track('ride',.13,1,hitsOf('x...x...x...x...')),tick=track('ride',.17,1,hitsOf('x.x.x.x.x.x.x.x.')),air=track('air',.13,4,[[0,57,32,1],[32,52,32,1],[0,52,32,.6],[32,57,32,.6]]);
 const slow=track('far',.15,4,[[0,57,12,1],[12,64,16,1],[28,65,16,1],[44,62,16,1],[60,57,4,1]]),fast=track('theme',.16,2,[[6,64,8,1],[14,65,8,1],[22,62,8,1],[30,57,8,1]]);
 const riff=track('riff',.21,2,notesOf(2,'A4 . . . A4 . . F4 | . F4 . G#4 . G#4 . G#4')),riffd=track('riff',.21,2,notesOf(2,'A4 . . . A4 . . F4 | . F4 . D4 . D4 . D4'));
 return{bpm:166,first:'drone',cut:1,next:{drone:'drone',toms:'turn',turn:'low',low:'toms',theme:'theme2',theme2:'theme',riffd:'riff',riff:'edge',edge:'peak',peak:'riffd',fall:'fall',last:'last',end:'end'},
  // the notes a fight can call for. Each mood is the part it starts with, and whether it can't wait for the beat
  moods:{wait:['drone'],p0:['toms',1],p1:['theme',1],p2:['riffd',1],down:['fall'],open:['last',1],gone:['end',1]},parts:{
  drone:{n:8,t:[bass('thud',.42,A),air]},toms:{n:16,t:[bass('thrum',.36,A),toms,clap,hats]},turn:{n:2,t:[bass('thrum',.36,A),toms,clap,hats,track('rise',.16,2,[[0,0,32,1]])]},
  low:{n:8,t:[bass('thrum',.32,A),four,quart,slow]},theme:{n:8,t:[bass('thrum',.36,DS),four,crack,quart,fast]},theme2:{n:8,t:[bass('thrum',.36,DS),toms2,crack,hats,fast]},
  riffd:{n:4,t:[bass('thrum',.36,DS),four,crack,quart,riffd]},riff:{n:12,t:[bass('thrum',.36,A),four,crack,quart,riff]},edge:{n:4,t:[bass('thrum',.36,DS),four,crack,quart,riffd,track('rise',.16,4,[[0,0,64,1]])]},peak:{n:16,t:[bass('thrum',.36,A),eight,crack,tick,riff]},
  fall:{n:4,t:[bass('thud',.42,A),four,fast]},last:{n:8,t:[bass('thud',.42,A),slow,air]},end:{n:4,t:[]}}}})();
const SONGS={title:DIRT,giant:BIG};
