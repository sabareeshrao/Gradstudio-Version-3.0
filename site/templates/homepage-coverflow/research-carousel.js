(()=>{
  "use strict";
  const section=document.getElementById("gs-research-papers");if(!section)return;
  const rail=section.querySelector(".gs-research-rail"),cards=[...section.querySelectorAll(".gs-research-card")],prev=section.querySelector(".gs-research-prev"),next=section.querySelector(".gs-research-next"),position=section.querySelector(".gs-research-position");
  if(!cards.length)return;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  let active=0,raf=0;
  function cancel(){if(raf)cancelAnimationFrame(raf);raf=0}
  function target(index){
    const card=cards[index],max=Math.max(0,rail.scrollWidth-rail.clientWidth);
    return Math.max(0,Math.min(max,card.offsetLeft+(card.offsetWidth-rail.clientWidth)/2));
  }
  function reveal(index){
    cancel();
    if(reduced.matches){rail.scrollLeft=target(index);return}
    const start=performance.now(),from=rail.scrollLeft,duration=520;
    function tick(now){
      const p=Math.min(1,(now-start)/duration),ease=1-Math.pow(1-p,3);
      rail.scrollLeft=from+(target(index)-from)*ease;
      if(p<1)raf=requestAnimationFrame(tick);
      else{raf=0;rail.scrollLeft=target(index)}
    }
    raf=requestAnimationFrame(tick);
  }
  function activate(index,{focus=false}={}){
    index=Math.max(0,Math.min(cards.length-1,index));
    active=index;
    cards.forEach((card,i)=>{
      const selected=i===index,cover=card.querySelector(".gs-research-cover"),detail=card.querySelector(".gs-research-detail");
      card.dataset.active=String(selected);
      cover.setAttribute("aria-expanded",String(selected));
      detail.setAttribute("aria-hidden",String(!selected));detail.inert=!selected;
    });
    prev.disabled=index===0;next.disabled=index===cards.length-1;
    position.textContent=(index+1)+" / "+cards.length;
    if(focus)cards[index].querySelector(".gs-research-cover").focus({preventScroll:true});
    reveal(index);
  }
  cards.forEach((card,index)=>card.querySelector(".gs-research-cover").addEventListener("click",()=>activate(index)));
  prev.addEventListener("click",()=>activate(active-1));next.addEventListener("click",()=>activate(active+1));
  section.addEventListener("keydown",e=>{
    if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;
    if(!rail.contains(e.target)&&!section.querySelector(".gs-research-arrows").contains(e.target))return;
    e.preventDefault();
    const index=e.key==="Home"?0:e.key==="End"?cards.length-1:active+(e.key==="ArrowRight"?1:-1);
    activate(index,{focus:rail.contains(e.target)});
  });
  rail.addEventListener("pointerdown",cancel,{passive:true});rail.addEventListener("wheel",cancel,{passive:true});
  let lastWidth=rail.clientWidth;
  if("ResizeObserver"in window)new ResizeObserver(()=>{if(rail.clientWidth!==lastWidth){lastWidth=rail.clientWidth;cancel();rail.scrollLeft=target(active)}}).observe(rail);
})();
