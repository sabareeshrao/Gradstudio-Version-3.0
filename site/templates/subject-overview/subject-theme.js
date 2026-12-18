/* Accessible accents sampled from the subject cover's actual pixels. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.gsSubjectTheme=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const hex=c=>'#'+c.map(n=>Math.round(n).toString(16).padStart(2,'0')).join('');
const mix=(a,b,p)=>a.map((n,i)=>Math.round(n*(1-p)+b[i]*p));
const luminance=c=>c.map(x=>{x/=255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4;}).reduce((a,x,i)=>a+x*[.2126,.7152,.0722][i],0);
function darken(c){let out=c.slice();while((1.05)/(luminance(out)+.05)<4.65)out=mix(out,[0,0,0],.085);return out;}
function extract(pixels){const bins=Array.from({length:18},()=>({score:0,r:0,g:0,b:0,n:0}));let neutral={score:0,r:0,g:0,b:0,n:0};
 for(let i=0;i<pixels.length;i+=4){const [r,g,b,a]=pixels.slice(i,i+4);if(a<190)continue;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn,sat=mx?d/mx:0,l=(mx+mn)/510;
  if(l<.10||l>.94)continue;
  if(sat<.18||d<26){if(l<.72){neutral.score++;neutral.r+=r;neutral.g+=g;neutral.b+=b;neutral.n++;}continue;}
  let h=mx===r?(g-b)/d:mx===g?2+(b-r)/d:4+(r-g)/d;h=((h*60)%360+360)%360;
  const bin=bins[Math.floor(h/20)],weight=sat*sat*(.45+Math.min(l,1-l));bin.score+=weight;bin.r+=r*weight;bin.g+=g*weight;bin.b+=b*weight;bin.n++;
 }
 const b=bins.sort((x,y)=>y.score-x.score)[0];if(b.score>2)return darken([b.r,b.g,b.b].map(v=>Math.round(v/b.score)));
 if(neutral.n>0)return darken([neutral.r,neutral.g,neutral.b].map(v=>Math.round(v/neutral.n)));
 return [63,83,99];
}
function palette(c){const a=darken(c),white=[255,255,255];return{
 '--accent':hex(a),'--accent-action':hex(a),'--accent-hover':hex(mix(a,[0,0,0],.15)),
 '--paper':hex(mix(a,white,.955)),'--white':'#ffffff','--hair':hex(mix(a,white,.83)),
 '--tint':hex(mix(a,white,.87)),'--tint-soft':hex(mix(a,white,.96)),'--tint-hover':hex(mix(a,white,.82)),
 '--number-bg':hex(mix(a,white,.90)),'--cover-bg':hex(mix(a,white,.92)),'--cover-border':hex(mix(a,white,.74))
};}
function apply(img){const slug=document.documentElement.dataset.subject;if(['machine-learning','python','kubernetes'].includes(slug))return;
 try{const cv=document.createElement('canvas');cv.width=112;cv.height=63;const ctx=cv.getContext('2d',{willReadFrequently:true});ctx.drawImage(img,0,0,cv.width,cv.height);const color=extract(ctx.getImageData(0,0,cv.width,cv.height).data);for(const [k,v] of Object.entries(palette(color)))document.documentElement.style.setProperty(k,v);document.querySelector('meta[name=theme-color]').content=palette(color)['--paper'];}catch(_){/* keep neutral palette if image is unavailable or non-readable */}
}
return {extract,palette,darken,luminance,apply};
});
