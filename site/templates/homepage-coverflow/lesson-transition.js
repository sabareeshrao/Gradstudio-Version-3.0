/* Keep the active lesson on screen until the replacement iframe is ready. */
(()=>{
"use strict";
const pending=new WeakMap();
function cancel(active){pending.get(active)?.finish(false);}
function stage(active,options){
 cancel(active);
 return new Promise((resolve,reject)=>{
  if(!active?.parentElement||!options.current())return resolve(false);
  const parent=active.parentElement,doc=active.ownerDocument,next=doc.createElement("iframe");
  const rect=active.getBoundingClientRect(),parentRect=parent.getBoundingClientRect();
  next.className=active.className;next.title=options.title||active.title;
  next.setAttribute("aria-hidden","true");next.setAttribute("tabindex","-1");
  next.style.cssText="position:fixed!important;left:0!important;top:0!important;width:"+Math.max(1,rect.width||parentRect.width)+"px!important;height:"+Math.max(1,rect.height||parentRect.height)+"px!important;opacity:0!important;pointer-events:none!important;z-index:-1!important;border:0!important;";
  if(options.sandbox)next.setAttribute("sandbox",options.sandbox);
  if(options.publishedSource)next.dataset.publishedSource="true";
  let done=false,processing=false,timer;
  const finish=(ok,error)=>{
   if(done)return;done=true;clearTimeout(timer);next.removeEventListener("load",loaded);
   if(pending.get(active)?.finish===finish)pending.delete(active);
   if(!ok){next.remove();if(error)reject(error);else resolve(false);return;}
   if(active.id){const id=active.id;active.removeAttribute("id");next.id=id;}
   active.remove();next.removeAttribute("style");next.removeAttribute("aria-hidden");next.removeAttribute("tabindex");
   next.hidden=false;
   options.commit(next);resolve(true);
  };
  async function loaded(){
   if(done||processing)return;
   if(!options.current())return finish(false);
   // Ignore an initial about:blank load; never paint a saved-answer wrapper.
   try{const d=next.contentDocument;if(d&&d.URL==="about:blank")return;if((d?.getElementById("gs-lesson-loading")||d?.getElementById("cge-loading")))return;}catch{}
   processing=true;
   try{
    await options.prepare?.(next);
    // Let layout and styles settle while the active lesson is still visible.
    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    if(!options.current()||done)return finish(false);
    finish(true);
   }catch(e){finish(false,e);}
  }
  pending.set(active,{finish});
  next.addEventListener("load",loaded);
  timer=setTimeout(()=>finish(false,new Error("Lesson render did not finish")),45000);
  if(options.html!==undefined)next.srcdoc=options.html;else next.src=options.url;
  parent.insertBefore(next,active.nextSibling);
 });
}
window.gsLessonTransition={stage,cancel};
})();
