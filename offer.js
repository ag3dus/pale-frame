// ===== OFFER: what your hands or your blade can do right now, said next to the machine it is about =====
// Small on purpose: a key and one word in the dots of the world, no plate, nothing that flashes. On a phone the buttons at the bottom say it instead.
const OFFER={rip:['#d9a15c','#a8652c'],slice:['#e5806a','#93301f'],heart:['#d9a15c','#a8652c']},SLICE='Slice',crestOf=new WeakMap(); // crestOf = how high up a machine reaches in the picture
// the smallest letters there are: three wide, five high
const TINY={A:[2,5,7,5,5],B:[6,5,6,5,6],C:[3,4,4,4,3],D:[6,5,5,5,6],E:[7,4,6,4,7],F:[7,4,6,4,4],G:[3,4,5,5,3],H:[5,5,7,5,5],I:[7,2,2,2,7],J:[1,1,1,5,2],K:[5,5,6,5,5],L:[4,4,4,4,7],M:[5,7,7,5,5],N:[6,5,5,5,5],O:[7,5,5,5,7],P:[7,5,7,4,4],Q:[7,5,5,7,1],R:[7,5,6,5,5],S:[7,4,7,1,7],T:[7,2,2,2,2],U:[5,5,5,5,7],V:[5,5,5,5,2],W:[5,5,7,7,5],X:[5,5,2,5,5],Y:[5,5,2,2,2],Z:[7,1,2,4,7],0:[7,5,5,5,7],1:[2,6,2,2,7],2:[7,1,7,4,7],3:[7,1,3,1,7],4:[5,5,7,1,1],5:[7,4,7,1,7],6:[7,4,7,5,7],7:[7,1,1,1,1],8:[7,5,7,5,7],9:[7,5,7,1,7],'\u25b2':[0,2,7,0,0],'\u25bc':[0,0,7,2,0],'\u25c0':[1,3,7,3,1],'\u25b6':[4,6,7,6,4],'\u00d7':[5,5,2,5,5],'\u25cb':[7,5,5,5,7],'\u25a1':[7,5,5,5,7],'\u25b3':[0,2,5,7,0],'+':[0,2,7,2,0],'-':[0,0,7,0,0]};
const tinyPics=new Map,tinyW=s=>[...s].reduce((n,c)=>n+(c===' '?2:4),-1);
function tinyPic(s,col,edge){s=s.toUpperCase();const id=s+col+edge;let c=tinyPics.get(id);if(c)return c;if(tinyPics.size>150)tinyPics.clear();const dots=[];let x=1;for(const ch of s){if(ch===' '){x+=2;continue}(TINY[ch]||[0,0,0,0,0]).forEach((r,y)=>{for(let b=0;b<3;b++)if(r>>(2-b)&1)dots.push([x+b,y+1])});x+=4}
 c=mk(x,7);const q=c.getContext('2d');if(edge){q.fillStyle=edge;for(const[a,b]of dots)q.fillRect(a-1,b-1,3,3)}q.fillStyle=col;for(const[a,b]of dots)q.fillRect(a,b,1,1);tinyPics.set(id,c);return c}
const eyesOnly=()=>TOUCH&&!gpOn; // a phone: no key to name
const tagW=(key,text)=>tinyW(key)+4+2+tinyW(text);
// a key cap seven high with its word next to it. x, y = its top left corner
function tagAt(kind,key,text,x,y){const w=tinyW(key)+4;box(INK,x-1,y-1,w+2,10);box('#c9c4b0',x,y,w,7);box('#e6e2d2',x,y,w,1);box('#77735f',x,y+7,w,1);g.drawImage(tinyPic(key,'#1b1a13',''),x+1,y);g.drawImage(tinyPic(text,OFFER[kind][0],INK),x+w+1,y)}
let offerE=null,offerT=0; // the machine that is offered, and since when
function cornersOn(x,y,rx,ry,c){for(const i of[-1,1])for(const j of[-1,1]){const X=round(x+i*rx),Y=round(y+j*ry);box(INK,X-(i>0?4:0)+(i>0?0:0),Y+1,5,1);box(c,X-(i>0?4:0),Y,5,1);box(c,X,Y-(j>0?4:0),1,5)}}
function offerSign(rt,ox,oy){const r=rip?rip.e:ripTarget(),s=rip?null:cutTarget(),e=r||s;
 if(e!==offerE){offerE=e;offerT=0}offerT+=rt;
 // a small mark over whatever is ready, if you get close enough
 for(const q of S.E){if(q===e||q===s||q.dead||hidden(q)||!shown(q)||!(canCut(q)||canRip(q))||abs(q.x-ox-VW/2)>VW/2||abs(q.y-oy-VH/2)>VH/2)continue;const c=OFFER[canCut(q)?'slice':'rip'][0],x=round(q.x),y=round((crestOf.get(q)??q.y-40)-3-(still?0:abs(sin(clock*3+q.x))*1.6));box(INK,x-3,y-4,7,3);box(INK,x-2,y-2,5,2);box(INK,x-1,y-1,3,2);box(c,x-2,y-3,5,1);box(c,x-1,y-2,3,1);box(c,x,y-1,1,1)}
 if(!e)return;const f=FOES[e.k],u=still?1:min(1,offerT/.12),R=f.r+8+(1-u)*10,top=crestOf.get(e)??e.y-40,mid_=(top+e.y+f.r)/2,ry=(e.y+f.r-top)/2+4+(1-u)*8;
 cornersOn(e.x,mid_,R,ry,OFFER[s&&!r?'slice':'rip'][0]);if(rip||eyesOnly())return;
 const L=[];if(r)L.push(['rip',tiny('use'),'Rip '+partName(r,ripPart(r))]);if(s&&(s===e||!r))L.push(['slice',tiny('cut'),SLICE]);if(!L.length)return;
 // one under the other beside its head, on the side that is away from you
 const wide=max(...L.map(l=>tagW(l[1],l[2]))),left=S.p.x>e.x,x=clamp(left?e.x-R-4-wide:e.x+R+4,ox+4,ox+VW-wide-4),y=clamp(mid_-ry,oy+28,oy+VH-50);
 L.forEach(([k,key,t],i)=>tagAt(k,key,t,round(left?x+wide-tagW(key,t):x),round(y)+i*11))}
