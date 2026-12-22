(()=>{"use strict";
const lessons=window.DEEP_RESEARCH_MENTOR||{},ide=window.CODE_IDE;
if(!ide)return;
const $=id=>document.getElementById(id),panel=$("mentorPanel"),body=$("mentorBody"),header=$("mentorDrag"),resizeHandle=$("mentorResize"),launchers=[$("mentorBtn"),$("mobileMentorBtn")],fontDown=$("mentorFontDown"),fontUp=$("mentorFontUp"),storageKey="deep-research-agent.orange-workbench.mentor.window.v1";
const eventId=e=>e?(e.kind==="file"?"file:"+e.path:e.block?.id):null;
const explainedSteps=ide.replay.map((e,i)=>Object.hasOwn(lessons,eventId(e))?i+1:0).filter(Boolean);
const firstStep=explainedSteps[0]||0,lastStep=explainedSteps.at(-1)||0;
let fontSize=15,geometry=null,drag=null,renderedStep=null,opener=null,saveTimer=null;
try{const saved=JSON.parse(localStorage.getItem(storageKey)||"null");if(Number.isFinite(saved?.fontSize))fontSize=Math.min(24,Math.max(12,saved.fontSize));if(saved?.geometry&&["x","y","w","h"].every(k=>Number.isFinite(saved.geometry[k])))geometry=saved.geometry}catch{}
const clamp=(v,min,max)=>Math.min(Math.max(min,max),Math.max(min,v));
function viewport(){return{w:document.documentElement.clientWidth,h:window.innerHeight}}
function constrain(r){const {w:vw,h:vh}=viewport(),margin=8,top=Math.min(51,Math.max(margin,vh-160));const w=clamp(r.w,Math.min(310,vw-2*margin),Math.max(1,vw-2*margin));const h=clamp(r.h,Math.min(230,vh-top-margin),Math.max(1,vh-top-margin));return{x:clamp(r.x,margin,vw-w-margin),y:clamp(r.y,top,vh-h-margin),w,h}}
function defaultGeometry(){const {w:vw,h:vh}=viewport();const w=Math.min(460,vw-16),h=Math.min(440,vh-59);return constrain({x:vw-w-20,y:vh-h-20,w,h})}
function layout(r){geometry=constrain(r);Object.assign(panel.style,{left:geometry.x+"px",top:geometry.y+"px",width:geometry.w+"px",height:geometry.h+"px",right:"auto",bottom:"auto"})}
function persist(){clearTimeout(saveTimer);saveTimer=setTimeout(()=>{try{localStorage.setItem(storageKey,JSON.stringify({fontSize,geometry}))}catch{}},150)}
function setFont(n){fontSize=clamp(n,12,24);panel.style.setProperty("--mentor-font",fontSize+"px");fontDown.disabled=fontSize===12;fontUp.disabled=fontSize===24;persist()}
function inline(parent,text){for(const [i,part] of String(text).split("`").entries()){if(i%2){const c=document.createElement("code");c.textContent=part;parent.append(c)}else parent.append(document.createTextNode(part))}}
function addText(parent,tag,text){const el=document.createElement(tag);inline(el,text);parent.append(el);return el}
function render(force=false){const step=ide.state.step;if(!force&&step===renderedStep)return;renderedStep=step;const event=ide.replay[step-1],lesson=lessons[eventId(event)];$("mentorStep").textContent="Step "+step+" / "+ide.replay.length;$("mentorCoverage").textContent=explainedSteps.length+" / "+ide.replay.length+" explained";
$("mentorSource").textContent=event?(event.path+(event.block?" · L"+event.block.start+"–"+event.block.end:" · File creation")):"Replay not started";
$("mentorSource").title=$("mentorSource").textContent;body.replaceChildren();
if(lesson){addText(body,"h3",lesson.title);addText(body,"p",lesson.intro);for(const section of lesson.sections){addText(body,"h4",section.title);if(section.text)addText(body,"p",section.text);if(section.items){const ul=document.createElement("ul");for(const item of section.items)addText(ul,"li",item);body.append(ul)}}}
else{addText(body,"h3",step===0?"Ready to start?":"Explanation not added yet");addText(body,"p",step===0?"The first "+explainedSteps.length+" replay steps have mentor explanations. Start the build to learn the reason behind each change.":"Mentor narration currently covers steps "+firstStep+"–"+lastStep+". This step has not been written yet.");if(firstStep){const b=document.createElement("button");b.type="button";b.className="mentor-empty-action";b.textContent="Go to step "+firstStep;b.onclick=()=>{if($("playReplay").getAttribute("aria-pressed")==="true")$("playReplay").click();ide.setStep(firstStep);render(true)};body.append(b)}}
body.scrollTop=0}
function setOpen(open,from=null){if(from)opener=from;panel.hidden=!open;for(const b of launchers)b.setAttribute("aria-expanded",String(open));if(open){layout(geometry||defaultGeometry());render(true);$("mentorClose").focus({preventScroll:true})}else if(opener&&opener.getClientRects().length)opener.focus({preventScroll:true})}
for(const b of launchers)b.addEventListener("click",()=>setOpen(panel.hidden,b));
$("mentorClose").addEventListener("click",()=>setOpen(false));
fontDown.addEventListener("click",()=>setFont(fontSize-1));fontUp.addEventListener("click",()=>setFont(fontSize+1));
$("mentorReset").addEventListener("click",()=>{layout(defaultGeometry());setFont(15);persist()});
function startDrag(e,kind,handle){if(e.button!==0||(kind==="move"&&e.target.closest("button")))return;e.preventDefault();drag={kind,id:e.pointerId,x:e.clientX,y:e.clientY,rect:{...geometry},handle};handle.setPointerCapture(e.pointerId)}
function moveDrag(e){if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y,r=drag.rect; if(drag.kind==="move")layout({...r,x:r.x+dx,y:r.y+dy});else{const {w:vw,h:vh}=viewport();layout({...r,w:Math.min(r.w+dx,vw-r.x-8),h:Math.min(r.h+dy,vh-r.y-8)})}}
function endDrag(e){if(!drag||drag.id!==e.pointerId)return;drag=null;persist()}
for(const [handle,kind] of [[header,"move"],[resizeHandle,"resize"]]){handle.addEventListener("pointerdown",e=>startDrag(e,kind,handle));handle.addEventListener("pointermove",moveDrag);for(const t of ["pointerup","pointercancel","lostpointercapture"])handle.addEventListener(t,endDrag);handle.addEventListener("keydown",e=>{if(e.target!==handle||!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key))return;e.preventDefault();e.stopPropagation();const x=e.key==="ArrowLeft"?-12:e.key==="ArrowRight"?12:0,y=e.key==="ArrowUp"?-12:e.key==="ArrowDown"?12:0;if(kind==="move")layout({...geometry,x:geometry.x+x,y:geometry.y+y});else{const {w:vw,h:vh}=viewport();layout({...geometry,w:Math.min(geometry.w+x,vw-geometry.x-8),h:Math.min(geometry.h+y,vh-geometry.y-8)})}persist()})}
panel.addEventListener("keydown",e=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].includes(e.key))e.stopPropagation()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden){e.preventDefault();e.stopImmediatePropagation();setOpen(false)}},true);
window.addEventListener("resize",()=>{if(!panel.hidden)layout(geometry||defaultGeometry());persist()});
new MutationObserver(()=>{if(!panel.hidden)render()}).observe($("detailStep"),{childList:true,characterData:true,subtree:true});
setFont(fontSize);
})();
