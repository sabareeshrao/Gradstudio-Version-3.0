/* UI-20 — playground-only touch navigation. Native rails keep browser scrolling. */
(()=>{"use strict";if(window.__gsUI20)return;window.__gsUI20=true;
const style=document.createElement("style");style.id="gs-ui20-touch-css";style.textContent=`
[data-gs-swipe-deck]{touch-action:pan-y pinch-zoom!important}
[data-gs-swipe-deck] [data-gs-swipe-card]{translate:var(--gs-swipe-offset,0px) 0}
[data-gs-swipe-deck][data-gs-dragging=true] [data-gs-swipe-card]{transition:none!important;user-select:none;-webkit-user-select:none}
[data-gs-swipe-deck][data-gs-settling=true] [data-gs-swipe-card]{transition:transform .42s cubic-bezier(.22,.72,.25,1),opacity .3s ease,translate .42s cubic-bezier(.22,.72,.25,1)}
[data-gs-native-rail]{touch-action:pan-x pan-y pinch-zoom;-webkit-overflow-scrolling:touch;overscroll-behavior-inline:contain}
[data-gs-swipe-deck] img,[data-gs-native-rail] img{-webkit-user-drag:none}
@media(prefers-reduced-motion:reduce){[data-gs-swipe-deck][data-gs-settling=true] [data-gs-swipe-card]{transition:none!important}}
`;document.head.append(style);
const exclude="input,textarea,select,button,label,[contenteditable=true],[role=slider],.gs-live-controls,.gs-road-node";
const reduce=matchMedia("(prefers-reduced-motion: reduce)");
function direction(dx,dy,scale,width){const threshold=Math.min(width*.24,Math.max(24,20/scale));return Math.abs(dx)>=threshold&&Math.abs(dx)>Math.abs(dy)*1.2?(dx<0?1:-1):0}
function bind(deck,cardSelector,move){if(!deck||deck.hasAttribute("data-gs-swipe-deck"))return;deck.setAttribute("data-gs-swipe-deck","");function mark(){deck.querySelectorAll(cardSelector).forEach(c=>c.setAttribute("data-gs-swipe-card",""))}mark();
if("MutationObserver"in window)new MutationObserver(mark).observe(deck,{childList:true,subtree:false});
let state=null,blockUntil=0,settleTimer=0;
function clearOffset(animate){clearTimeout(settleTimer);delete deck.dataset.gsDragging;if(animate&&!reduce.matches){deck.dataset.gsSettling="true";settleTimer=setTimeout(()=>delete deck.dataset.gsSettling,460)}else delete deck.dataset.gsSettling;deck.style.removeProperty("--gs-swipe-offset")}
function finish(e,cancel){if(!state||e.pointerId!==state.id)return;const s=state;state=null;if(s.axis!=="x"){clearOffset(false);return}const dx=e.clientX-s.x,dy=e.clientY-s.y,dir=cancel?0:direction(dx,dy,s.scale,s.width);blockUntil=performance.now()+500;clearOffset(true);if(dir)move(dir);try{if(deck.hasPointerCapture(s.id))deck.releasePointerCapture(s.id)}catch{}}
deck.addEventListener("pointerdown",e=>{if(e.pointerType!=="touch"&&e.pointerType!=="pen")return;if(!e.isPrimary){if(state){state=null;clearOffset(false)}return}blockUntil=0;if(e.target.closest(exclude))return;clearOffset(false);const rect=deck.getBoundingClientRect();const zoom=window.visualViewport?.scale||1;state={id:e.pointerId,x:e.clientX,y:e.clientY,axis:null,scale:zoom,width:rect.width,localScale:rect.width/(deck.offsetWidth||rect.width)||1}});
deck.addEventListener("pointermove",e=>{if(!state||e.pointerId!==state.id)return;const dx=e.clientX-state.x,dy=e.clientY-state.y;if(!state.axis){if(Math.hypot(dx,dy)<Math.max(6,5/state.scale))return;if(Math.abs(dy)>Math.abs(dx)*1.15){state.axis="y";return}if(Math.abs(dx)<Math.abs(dy)*1.2)return;state.axis="x";deck.dataset.gsDragging="true";try{deck.setPointerCapture(e.pointerId)}catch{}}if(state.axis!=="x")return;if(e.cancelable)e.preventDefault();const max=state.width*.3;const shift=Math.max(-max,Math.min(max,dx*.82))/state.localScale;deck.style.setProperty("--gs-swipe-offset",shift+"px")},{passive:false});
deck.addEventListener("pointerup",e=>finish(e,false));deck.addEventListener("pointercancel",e=>finish(e,true));deck.addEventListener("lostpointercapture",e=>{if(e.target===deck)finish(e,true)});deck.addEventListener("click",e=>{if(performance.now()<blockUntil&&e.detail!==0){e.preventDefault();e.stopImmediatePropagation();blockUntil=0}},true);
}
function arrows(deck,cards,root,prev,next){if(!deck||!root)return;const l=root.querySelector(prev),r=root.querySelector(next);if(!l||!r)return;bind(deck,cards,dir=>{const button=dir<0?l:r;if(!button.disabled&&button.getAttribute("aria-disabled")!=="true")button.click()})}
function mount(){
document.querySelectorAll(".rail,.mini-rail,.framework-carousel,.fw-track,.eng-rail,.hw22-rail,.jump-track,.category .cover-grid").forEach(el=>{const overflow=getComputedStyle(el).overflowX;if(overflow==="auto"||overflow==="scroll")el.setAttribute("data-gs-native-rail","")});
arrows(document.querySelector("#id-30 .gs-depth-deck"),".gs-depth-card",document.querySelector("#id-30"),".gs-depth-prev",".gs-depth-next");
arrows(document.querySelector("#gs-shorts-fan .gs-shorts-deck"),".gs-shorts-card",document.querySelector("#gs-shorts-fan"),".gs-shorts-prev",".gs-shorts-next");
document.querySelectorAll(".collection .deck").forEach(d=>arrows(d,".fan-card",d.closest(".collection"),".prev",".next"));
document.querySelectorAll(".collection .cinema").forEach(d=>arrows(d,".cinema-motion-card",d.closest(".collection"),".prev",".next"));
document.querySelectorAll(".eng-fan .eng-deck").forEach(d=>arrows(d,".eng-fan-card",d.closest(".eng-fan"),".eng-fprev",".eng-fnext"));
document.querySelectorAll(".eng-switch").forEach(box=>{const stage=box.querySelector(".eng-stage");if(!stage)return;bind(stage,".stage-card",dir=>{const picks=[...box.querySelectorAll("button[data-pick]")];if(!picks.length)return;const current=Math.max(0,picks.findIndex(b=>b.getAttribute("aria-pressed")==="true"));picks[(current+dir+picks.length)%picks.length].click()})});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
})();