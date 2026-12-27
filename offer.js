// ===== OFFER: what your hands or your blade can do right now, said next to the machine it is about =====
// A plate with the key on it, in the letters of the game. Orange is ripping, red is slicing. On a phone the buttons at the bottom say it instead.
const OFFER={rip:['#d8792a','#f7a551','#8a4315','#1a0d04'],slice:['#b02a1c','#e4513a','#6b140c','#fff1df'],heart:['#d8792a','#f7a551','#8a4315','#1a0d04']},crestOf=new WeakMap(); // crestOf = how high up a machine reaches in the picture
const plainPics=new Map; // letters without an edge, for a plate that has its own
function plainPic(s,col){const id=s+col;let c=plainPics.get(id);if(c)return c;if(plainPics.size>120)plainPics.clear();const T_=s.toUpperCase();let w=0;for(const ch of T_)w+=SLIM[ch]?6:4;c=mk(max(1,w-1),7);const q=c.getContext('2d');q.fillStyle=col;let x=0;for(const ch of T_){const G=SLIM[ch];if(!G){x+=4;continue}G.forEach((r,y)=>{for(let b=0;b<5;b++)if(r>>(4-b)&1)q.fillRect(x+b,y,1,1)});x+=6}plainPics.set(id,c);return c}
const eyesOnly=()=>TOUCH&&!gpOn; // a phone: no key to name
const arrowPic={'\u25b2':1,'\u25bc':1,'\u25c0':1,'\u25b6':1};
function capOn(k,x,y){ // the key itself, like the cap of one. Gives back how wide it is
 const ar=arrowPic[k],c=ar?null:plainPic(k,'#17140e'),w=max(11,(c?c.width:7)+6);box('#17140e',x,y,w,13);box('#efe9d6',x+1,y+1,w-2,9);box('#fffdf3',x+1,y+1,w-2,1);box('#9d9883',x+1,y+10,w-2,2);
 if(c)g.drawImage(c,x+round((w-c.width)/2),y+2);else for(let i=0;i<4;i++){const l=k==='\u25b2'||k==='\u25c0'?i:3-i,m=x+w/2;k==='\u25b2'||k==='\u25bc'?box('#17140e',m-l-.5,y+3+i,l*2+1,1):box('#17140e',m-2+i,y+5-l,1,l*2+1)}
 return w}
// one plate, its middle at x, its top at y
function plateAt(kind,key,text,x,y,age){const[a,hi,lo,ink]=OFFER[kind],lit_=!still&&(age<.09||floor(age*2.6)%4===0),c=plainPic(text,lit_?'#17140e':ink),kw=max(11,(arrowPic[key]?7:plainPic(key,'#17140e').width)+6),w=kw+c.width+13;x=round(x-w/2);y=round(y);
 box('#0b0c08',x-1,y-1,w+2,17);box(lit_?'#fff1c9':a,x,y,w,15);box(lit_?'#ffffff':hi,x,y,w,1);box(lit_?'#d9b15f':lo,x,y+13,w,2);capOn(key,x+1,y+1);g.drawImage(c,x+kw+7,y+4);return w}
const SLICE='Slice it up';
let offerE=null,offerT=0; // the machine that is offered, and since when
const plateW=(key,text)=>max(11,(arrowPic[key]?7:plainPic(key,'#17140e').width)+6)+plainPic(text,'#17140e').width+13;
function cornersOn(x,y,rx,ry,c){for(const i of[-1,1])for(const j of[-1,1]){const X=round(x+i*rx),Y=round(y+j*ry),hx=i>0?X-7:X,vy=j>0?Y-7:Y;box('#0b0c08',hx-1,Y-1,10,4);box('#0b0c08',X-(i>0?1:1),vy-1,4,10);box(c,hx,Y,i>0?9:8,2);box(c,X,vy,2,j>0?9:8)}}
function offerSign(rt,ox,oy){const r=rip?rip.e:ripTarget(),s=rip?null:cutTarget(),e=r||s;
 if(e!==offerE){offerE=e;offerT=0}offerT+=rt;
 // whatever can be taken apart, if you get close enough
 for(const q of S.E){if(q===e||q===s||q.dead||hidden(q)||!shown(q)||!(canCut(q)||canRip(q))||abs(q.x-ox-VW/2)>VW/2||abs(q.y-oy-VH/2)>VH/2)continue;const k=FOES[q.k].boss?2:1,[a,hi]=OFFER[canCut(q)?'slice':'rip'],x=round(q.x),y=round((crestOf.get(q)??q.y-40)-6*k-(still?0:abs(sin(clock*5+q.x))*2.4));for(let i=0;i<5;i++)box('#0b0c08',x-(5-i)*k,y-7*k+i*k-1,(11-i*2)*k,3*k);for(let i=0;i<4;i++)box(i?a:hi,x-(3-i)*k,y-6*k+i*k,(7-i*2)*k,k)}
 if(!e)return;const f=FOES[e.k],u=still?1:min(1,offerT/.14),R=f.r+10+(1-u)*22+(still?0:sin(clock*7)*1.2),top=crestOf.get(e)??e.y-40,mid_=(top+e.y+f.r)/2,ry=(e.y+f.r-top)/2+6+(1-u)*18,c=!still&&floor(offerT*5)%2?'#fff1c9':s&&!r?OFFER.slice[1]:OFFER.rip[1];
 cornersOn(e.x,mid_,R,ry,c);if(rip||eyesOnly())return;
 const L=[];if(r)L.push(['rip',tiny('use'),`Rip ${partName(r,ripPart(r))} off`]);if(s&&(s===e||!r))L.push(['slice',tiny('cut'),SLICE]);if(!L.length)return;
 const wide=max(...L.map(l=>plateW(l[1],l[2]))),x=clamp(e.x,ox+wide/2+3,ox+VW-wide/2-3),under=S.p.y<e.y-6,h=L.length*18,y=clamp(under?mid_+ry+7:mid_-ry-h-5,oy+(VH>240?40:24),oy+VH-h-30)-(still?0:round((1-u)*8));
 L.forEach(([k,key,t],i)=>plateAt(k,key,t,x-(wide-plateW(key,t))/2,y+i*18,offerT))} // the keys stand under each other
