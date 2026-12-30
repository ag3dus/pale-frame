// ===== WALL LIGHT: a lamp on a wall throws its light down the face it hangs on and out across the floor, in stepped bands like the rest of the art =====
{const f=drawLamp;drawLamp=function(l){f.apply(this,arguments);if(l.k!=='wall'||!solid(l.wx,l.wy))return;const a=lampLight(l);if(a<=.5)return;const y=l.wy*T+15,c=lampC(l),x=round(l.x);
 g.globalCompositeOperation='lighter';
 const pool=(rx,ry,cy,al)=>{g.fillStyle=`rgba(${c},${(al*a).toFixed(3)})`;for(let j=-ry;j<ry;j+=2){const w=round(rx*sqrt(max(0,1-((j+1)/ry)**2)))*2;if(w>3)g.fillRect(x-w/2,cy+j,w,2)}};
 g.fillStyle=`rgba(${c},${(.2*a).toFixed(3)})`;g.fillRect(x-5,y-1,10,1); // the face just under the lamp
 pool(18,8,y+8,.07);pool(11,5,y+7,.08);pool(5,3,y+6,.08); // a pool on the floor: brightest under the lamp, fading out in rings
 g.globalCompositeOperation='source-over'}}
