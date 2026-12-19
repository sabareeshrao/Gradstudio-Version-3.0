/* GradStudio local globe. Natural Earth land polygons (public domain); no CDN assets. */
(()=>{"use strict";
const rad=Math.PI/180, clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
window.gsLocalAtlas=async function(host,{dataUrl,reduced,onPointClick}){
 const res=await fetch(dataUrl,{credentials:"same-origin"});if(!res.ok)throw Error("Local map data unavailable");
 const data=await res.json(), tex=document.createElement("canvas");tex.width=1024;tex.height=512;
 const tc=tex.getContext("2d",{willReadFrequently:true});tc.fillStyle="#142337";tc.fillRect(0,0,1024,512);
 const xy=([lng,lat])=>[(lng+180)/360*1024,(90-lat)/180*512];
 tc.fillStyle="#384b55";tc.strokeStyle="#536871";tc.lineWidth=.6;
 function polygon(rings){tc.beginPath();for(const ring of rings){ring.forEach((pt,i)=>{const [x,y]=xy(pt);i?tc.lineTo(x,y):tc.moveTo(x,y)});tc.closePath()}tc.fill("evenodd");tc.stroke()}
 for(const f of data.features){if(f.geometry.type==="Polygon")polygon(f.geometry.coordinates);else if(f.geometry.type==="MultiPolygon")for(const p of f.geometry.coordinates)polygon(p)}
 const texture=tc.getImageData(0,0,1024,512).data;
 const canvas=document.createElement("canvas");canvas.setAttribute("aria-hidden","true");canvas.style.cssText="display:block;width:100%;height:100%;position:absolute;inset:0;touch-action:pan-y;";host.append(canvas);
 const cx=canvas.getContext("2d");if(!cx)throw Error("Canvas unavailable");
 const globe=document.createElement("canvas"),g=globe.getContext("2d");const resolution=320;globe.width=globe.height=resolution;
 const image=g.createImageData(resolution,resolution),normals=[];for(let y=0;y<resolution;y++)for(let x=0;x<resolution;x++){const nx=(x+.5-resolution/2)/(resolution/2),ny=(resolution/2-y-.5)/(resolution/2),q=1-nx*nx-ny*ny;if(q>=0)normals.push([4*(y*resolution+x),nx,ny,Math.sqrt(q)])}
 let lat=20*rad,lng=0,points=[],active=[],hits=[],frame=0,geometry={w:1,h:1,cx:0,cy:0,r:1};
 function project(pt){const a=pt.lat*rad,b=pt.lng*rad-lng,cl=Math.cos(a),sl=Math.sin(a),sb=Math.sin(b),cb=Math.cos(b);return {x:cl*sb,y:Math.cos(lat)*sl-Math.sin(lat)*cl*cb,z:Math.sin(lat)*sl+Math.cos(lat)*cl*cb}}
 function draw(){
  const {w,h,cx:x0,cy:y0,r}=geometry;if(r<=1)return;let c=Math.cos(lat),s=Math.sin(lat),l=Math.cos(lng),m=Math.sin(lng),out=image.data;
  for(const [i,x,y,z] of normals){const wy=s*z+c*y,ww=c*z-s*y,wx=l*ww-m*x,wz=m*ww+l*x;let u=(Math.atan2(wz,wx)/(2*Math.PI)+.5)*1024,v=(.5-Math.asin(clamp(wy,-1,1))/Math.PI)*512;
   const j=4*(clamp(v|0,0,511)*1024+((u|0)%1024+1024)%1024),shade=.55+.45*z,edge=Math.pow(1-z,5)*25;out[i]=texture[j]*shade+edge*.35;out[i+1]=texture[j+1]*shade+edge*.7;out[i+2]=texture[j+2]*shade+edge;out[i+3]=255;}
  g.putImageData(image,0,0);cx.clearRect(0,0,w,h);
  const glow=cx.createRadialGradient(x0,y0,r*.89,x0,y0,r*1.12);glow.addColorStop(0,"#446c98");glow.addColorStop(.5,"#284a70a0");glow.addColorStop(1,"#284a7000");cx.fillStyle=glow;cx.beginPath();cx.arc(x0,y0,r*1.12,0,Math.PI*2);cx.fill();
  cx.drawImage(globe,x0-r,y0-r,2*r,2*r);hits=[];
  for(const p of points){const q=project(p);if(q.z<=0)continue;const x=x0+q.x*r,y=y0-q.y*r;const selected=p.active;cx.beginPath();cx.arc(x,y,selected?6:3.2,0,2*Math.PI);cx.fillStyle=selected?"#83fbd0":"#7890a6";cx.fill();if(selected){cx.beginPath();cx.arc(x,y,11,0,2*Math.PI);cx.strokeStyle="#83fbd0aa";cx.lineWidth=1;cx.stroke()}hits.push({p,x,y})}
  for(const p of active){const q=project(p);if(q.z<=0)continue;const x=x0+q.x*r,y=y0-q.y*r,label=p.name+" · "+p.place.split(",")[0];cx.font="600 11px system-ui";const tw=Math.min(w-20,cx.measureText(label).width+20),tx=clamp(x-tw/2,8,w-tw-8),ty=clamp(y-37,8,h-25);cx.fillStyle="#142331";cx.strokeStyle="#83fbd0";cx.beginPath();cx.roundRect(tx,ty,tw,25,6);cx.fill();cx.stroke();cx.fillStyle="#e3f8f3";cx.textAlign="center";cx.textBaseline="middle";cx.fillText(label,tx+tw/2,ty+12.5,tw-8)}
 }
 function resize(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;const d=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);cx.setTransform(d,0,0,d,0,0);geometry={w,h,cx:w/2,cy:h/2,r:Math.min(w,h)*.43};draw()}
 new ResizeObserver(resize).observe(host);resize();
 canvas.addEventListener("click",e=>{const b=canvas.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;const nearest=hits.reduce((a,h)=>{const d=Math.hypot(h.x-x,h.y-y);return d<12&&(!a||d<a.d)?{h,d}:a},null);if(nearest)onPointClick(nearest.h.p)});
 const api={pointsData(v){points=v;draw();return api},ringsData(){return api},htmlElementsData(v){active=v;draw();return api},pointOfView(p,ms=0){cancelAnimationFrame(frame);if(typeof p.lat!=="number"||typeof p.lng!=="number"){draw();return api}const a=p.lat*rad,b=p.lng*rad,startLat=lat,startLng=lng,delta=Math.atan2(Math.sin(b-lng),Math.cos(b-lng)),duration=reduced?0:Math.min(ms,450);if(!duration){lat=a;lng=b;draw();return api}let t0=performance.now();function move(t){let k=clamp((t-t0)/duration,0,1);k=k*k*(3-2*k);lat=startLat+(a-startLat)*k;lng=startLng+delta*k;draw();if(k<1)frame=requestAnimationFrame(move)}frame=requestAnimationFrame(move);return api}};
 return api;
};
})();
