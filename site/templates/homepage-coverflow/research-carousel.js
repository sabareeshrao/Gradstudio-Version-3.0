(()=>{
  "use strict";
  const section=document.getElementById("gs-research-papers");if(!section)return;
  const rail=section.querySelector(".gs-research-rail"),cards=[...section.querySelectorAll(".gs-research-card")],prev=section.querySelector(".gs-research-prev"),next=section.querySelector(".gs-research-next"),position=section.querySelector(".gs-research-position");
  if(!cards.length)return;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  let active=0,raf=0;
  const entries=cards.map(card=>{
    const cover=card.querySelector(".gs-research-cover"),detail=card.querySelector(".gs-research-detail"),read=card.querySelector(".gs-research-read");
    const openLabel=cover.getAttribute("aria-label")||"Open paper";
    return {card,cover,detail,read,openLabel,expandLabel:openLabel.replace(/^Open\s+/i,"Expand ")};
  });
  function setCardState(entry,selected){
    const {card,cover,detail,read,openLabel,expandLabel}=entry;
    card.dataset.active=String(selected);
    detail.setAttribute("aria-hidden",String(!selected));detail.inert=!selected;
    if(selected){
      // A visible, expanded card is a real lesson/source link.
      cover.setAttribute("href",read.getAttribute("href"));
      for(const attr of ["target","rel"]){
        if(read.hasAttribute(attr))cover.setAttribute(attr,read.getAttribute(attr));
        else cover.removeAttribute(attr);
      }
      for(const attr of ["role","tabindex","aria-expanded","aria-controls"])cover.removeAttribute(attr);
      cover.setAttribute("aria-label",openLabel);
    }else{
      // Remove href while collapsed so document-level routing cannot open it
      // before the carousel handles the first tap.
      for(const attr of ["href","target","rel"])cover.removeAttribute(attr);
      cover.setAttribute("role","button");cover.tabIndex=0;
      cover.setAttribute("aria-expanded","false");
      cover.setAttribute("aria-controls",detail.id);
      cover.setAttribute("aria-label",expandLabel);
    }
  }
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
  function activate(index,{focus=false,scroll=true}={}){
    index=Math.max(0,Math.min(cards.length-1,index));
    active=index;
    entries.forEach((entry,i)=>setCardState(entry,i===index));
    prev.disabled=index===0;next.disabled=index===cards.length-1;
    position.textContent=(index+1)+" / "+cards.length;
    if(focus)cards[index].querySelector(".gs-research-cover").focus({preventScroll:true});
    if(scroll)reveal(index);
  }
  entries.forEach(({card,cover,read},index)=>{
    card.addEventListener("click",e=>{
      if(e.defaultPrevented||e.button!==0)return;
      if(index!==active){
        e.preventDefault();activate(index);
        return;
      }
      // Native links handle the cover and CTA, including modifier clicks.
      // Clicking any non-link part of the expanded card opens the same lesson.
      if(!e.target.closest("a[href]")&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.shiftKey){
        e.preventDefault();read.click();
      }
    });
    cover.addEventListener("keydown",e=>{
      if(index!==active&&(e.key==="Enter"||e.key===" ")){
        e.preventDefault();activate(index);
      }
    });
  });
  activate(0,{scroll:false});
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
