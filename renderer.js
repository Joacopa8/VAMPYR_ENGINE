const c=document.getElementById("game"),x=c.getContext("2d");
let W,H;function rs(){W=c.width=innerWidth;H=c.height=innerHeight}addEventListener("resize",rs);rs();
const polys=[];
function shade(col,n){const L=[-0.45,0.75,-0.55],d=Math.max(0,n[0]*L[0]+n[1]*L[1]+n[2]*L[2]),i=0.32+0.68*d;return `rgb(${col[0]*i|0},${col[1]*i|0},${col[2]*i|0})`}
let ang=0;
function rot(p){const s=Math.sin(ang),co=Math.cos(ang);return[p[0]*co-p[2]*s,p[1],p[0]*s+p[2]*co]}
function proj(p){const f=700/(700+p[2]+260),S=Math.min(W,H)/340;return[W/2+p[0]*S*f,H*0.62-p[1]*S*f]}
function face(pts,col,glow){const r=pts.map(rot);const u=[r[1][0]-r[0][0],r[1][1]-r[0][1],r[1][2]-r[0][2]],v=[r[2][0]-r[0][0],r[2][1]-r[0][1],r[2][2]-r[0][2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n)||1;n=n.map(a=>a/l);polys.push({p:r.map(proj),z:r.reduce((a,b)=>a+b[2],0)/r.length,col:glow?col:shade(col,n),glow})}
function box(cx,cy,cz,w,h,d,col){const a=w/2,b=h/2,e=d/2,v=[[-a,-b,-e],[a,-b,-e],[a,b,-e],[-a,b,-e],[-a,-b,e],[a,-b,e],[a,b,e],[-a,b,e]].map(p=>[p[0]+cx,p[1]+cy,p[2]+cz]);[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]].forEach(f=>face(f.map(i=>v[i]),col))}
function roof(cx,cy,cz,w,d,h,col){const a=w/2,e=d/2,ap=[cx,cy+h,cz],v=[[-a,0,-e],[a,0,-e],[a,0,e],[-a,0,e]].map(p=>[p[0]+cx,p[1]+cy,p[2]+cz]);for(let i=0;i<4;i++)face([v[i],v[(i+1)%4],ap],col)}
function win(cx,cy,cz){if(Math.cos(ang)<0.15)return;const w=4,h=7;face([[cx-w,cy-h,cz],[cx+w,cy-h,cz],[cx+w,cy+h,cz],[cx-w,cy+h,cz]],"rgb(255,190,70)",true)}
function castle(){
 box(0,-95,0,300,18,190,[45,42,60]);
 box(0,-35,25,230,105,90,[105,100,125]);
 box(0,45,15,95,175,85,[125,118,145]);
 box(-118,5,0,58,190,58,[115,108,135]);
 box(118,5,0,58,190,58,[115,108,135]);
 box(-70,-15,-35,42,130,42,[95,90,115]);
 box(70,-15,-35,42,130,42,[95,90,115]);
 roof(0,132,15,110,100,78,[92,55,140]);
 roof(-118,100,0,72,72,62,[92,55,140]);
 roof(118,100,0,72,72,62,[92,55,140]);
 roof(-70,50,-35,54,54,45,[80,48,125]);
 roof(70,50,-35,54,54,45,[80,48,125]);
 box(0,-62,-21,34,52,4,[35,25,40]);
 const wz=-20.5;
 [[-80,-5],[-45,15],[45,15],[80,-5],[-80,-45],[80,-45]].forEach(p=>win(p[0],p[1],wz));
 [[-22,95],[22,95],[0,60],[-22,25],[22,25]].forEach(p=>win(p[0],p[1],-28.5));
 [[-118,65],[-118,25],[118,65],[118,25]].forEach(p=>win(p[0],p[1],-29.5));
 [[-70,25],[70,25]].forEach(p=>win(p[0],p[1],-56.5));
}
function draw(t){ang=t*0.00025;const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,"#0b0e26");g.addColorStop(1,"#241433");x.fillStyle=g;x.fillRect(0,0,W,H);
 x.fillStyle="#e8e4d0";x.beginPath();x.arc(W*0.82,H*0.16,26,0,7);x.fill();
 polys.length=0;castle();polys.sort((a,b)=>b.z-a.z);
 for(const q of polys){x.beginPath();q.p.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.shadowBlur=q.glow?14:0;x.shadowColor="#ffb84d";x.fillStyle=q.col;x.fill()}
 x.shadowBlur=0;requestAnimationFrame(draw)}
requestAnimationFrame(draw);
