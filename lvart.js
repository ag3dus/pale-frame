// ===== LOOT ART: chests, caches and what lies on the floor, drawn with a lit lid, a shaded front and solid straps, the same way the machines are =====
// Tones of a colour: t>0 toward white, t<0 toward black
const lvTone=(()=>{const C={};return(c,t)=>{const id=c+t;if(C[id])return C[id];const v=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),f=n=>clamp(round(t>0?n+(255-n)*t:n*(1+t)),0,255).toString(16).padStart(2,'0');return C[id]='#'+v.map(f).join('')}})();
// A chest: lid seen from above, the front facing you, two straps and a latch. Opened, the lid stands up behind and the inside shows dark
function lvChest(o,x,y,b){const v=!!o.vault,c=v?'#c9a24a':'#9db5a8',sl=v?'#e2c878':'#a9a89a',sd=v?'#7d6128':'#4e4f47';shadow(x,y+5,16);
 if(o.done){box(INK,x-7,y-12,14,6);box('#3e3f38',x-6,y-11,12,4);box('#5d5e54',x-6,y-11,12,1);box(INK,x-8,y-7,16,13);box('#34352f',x-7,y-6,14,1);box('#151611',x-7,y-5,14,3);box('#a9a89a',x-7,y-2,14,1);box('#7b7c70',x-7,y-1,14,1);box('#65665b',x-7,y,14,4);box('#4a4b43',x-7,y+4,14,1);for(const i of[-5,3]){box(sl,i+x,y-2,1,7);box(sd,i+x+1,y-2,1,7)}return}
 box(INK,x-8,y-7,16,13);box('#b3b2a3',x-7,y-6,14,1);box('#8d8c7e',x-7,y-5,14,2);box('#6f7065',x-7,y-3,14,1);box(INK,x-7,y-2,14,1);box('#7b7c70',x-7,y-1,14,1);box('#65665b',x-7,y,14,4);box('#4a4b43',x-7,y+4,14,1);
 for(const i of[-5,3]){box(sl,i+x,y-6,1,11);box(sd,i+x+1,y-6,1,11);box(INK,i+x,y-2,2,1)}
 box(INK,x-3,y-4,6,5);box(lvTone(c,.4),x-2,y-3,4,1);box(c,x-2,y-2,4,1);box(lvTone(c,-.45),x-2,y-1,4,1);circ(x,y,12+b,c)}
// A cache: a heavy crate with brass corner straps and a lamp window that is red while something still guards it
function lvCache(o,x,y){shadow(x,y+6,24);const l=!o.done&&guarded(o),c=l?'#d0492f':'#8fe08a';
 if(o.done){box(INK,x-11,y-15,22,6);box('#3e4039',x-10,y-14,20,4);box('#5d6056',x-10,y-14,20,1);
  box(INK,x-12,y-10,24,18);box('#34362f',x-11,y-9,22,1);box('#151611',x-11,y-8,22,3);box('#bdbaa6',x-11,y-5,22,1)}
 else{box(INK,x-12,y-10,24,18);box('#bdbaa6',x-11,y-9,22,1);box('#a5a28f',x-11,y-8,22,2);box('#8d8f84',x-11,y-6,22,1);box(INK,x-11,y-5,22,1)}
 box('#83867b',x-11,y-4,22,1);box('#6f7268',x-11,y-3,22,7);box('#5d6056',x-11,y+4,22,1);box('#4c4e45',x-11,y+5,22,2);
 for(const i of[-10,8]){box('#c9ae62',x+i,o.done?y-5:y-9,1,o.done?12:16);box('#7a6430',x+i+1,o.done?y-5:y-9,1,o.done?12:16)}
 box(INK,x-4,y-3,8,6);if(o.done){box('#2b2d27',x-3,y-2,6,4);box('#3a3c35',x-3,y-2,6,1)}else{box(lvTone(c,.45),x-3,y-2,6,1);box(c,x-3,y-1,6,2);box(lvTone(c,-.4),x-3,y+1,6,1);g.globalAlpha=.14;disk(x,y,11,c);g.globalAlpha=1}}
{const f=drawProp;drawProp=function(o){if(!o.quiet&&o.k==='chest')return lvChest(o,o.x,o.y,sin(clock*3)*1.2);if(!o.quiet&&o.k==='cache')return lvCache(o,o.x,o.y);return f.apply(this,arguments)}}
// What lies on the floor. Returns false for anything it does not draw
function lvItem(i,b){const x=i.x,y=i.y;
 if(i.k==='scrap'){const Y=y-2-b;box(INK,x-4,Y,8,5);box('#d3d0bc',x-3,Y+1,5,1);box('#9a988a',x-3,Y+2,6,1);box('#5c5d52',x-3,Y+3,6,1);box('#c98f45',x+2,Y+1,1,1);box('#8a5a2e',x+2,Y+2,1,2);return true}
 if(i.k==='tag'){const u=i.t>0?sin(i.t/.5*PI)*14:0,Y=round(y-3-b-u);box(INK,x-3,Y-4,7,10);box('#efe6c4',x-2,Y-3,5,1);box('#cfc39a',x-2,Y-2,5,6);box('#a8996b',x+2,Y-2,1,6);box('#8a7a4e',x-2,Y+4,5,1);box(INK,x-1,Y-2,2,1);box('#8a7a4e',x-1,Y,3,1);box('#8a7a4e',x-1,Y+2,3,1);if(sin(clock*3+x)>.7)box('#fffaf0',x-2,Y-3,3,1);return true}
 if(i.k==='heal'){const Y=y-7-b;box(INK,x-3,Y,7,11);box('#a3a69d',x-2,Y+1,5,1);box('#7b7e75',x-2,Y+2,5,1);box('#c0302a',x-2,Y+3,5,4);box('#f0705a',x-2,Y+3,1,4);box('#7a1a16',x+2,Y+3,1,4);box('#565950',x-2,Y+7,5,1);box('#cfcdc4',x,Y+8,1,3);return true}
 return false}
// The case an item comes in, in its grade's colour: lid on top, a seam, the shaded front, a latch across the seam
function lvCase(x,y,c){box(INK,x-6,y-6,12,11);box(lvTone(c,.65),x-5,y-5,10,1);box(lvTone(c,.3),x-5,y-4,10,1);box(INK,x-5,y-3,10,1);box(c,x-5,y-2,10,5);box(lvTone(c,-.3),x+2,y-2,2,5);box(lvTone(c,-.5),x-5,y+3,10,1);box(INK,x-2,y-4,4,4);box('#ece6cc',x-1,y-3,2,1);box('#9e9a86',x-1,y-2,2,1)}
