/* GradStudio playground — UI-21 footer and UI-22 mobile navigation. */
(()=>{"use strict";
if(window.top!==window.self||window.__gsFooterNav)return;
const root=new URL("../../",document.currentScript.src),rel=location.pathname.slice(root.pathname.length);
const routes={home:"templates/homepage-coverflow/",ai:"subjects/explore-intelligence/",eng:"subjects/explore-engineering/",library:"subjects/library/"};
const current=Object.keys(routes).find(k=>rel===routes[k]||rel===routes[k]+"index.html");
if(!current)return;window.__gsFooterNav=true;
const url=p=>new URL(p,root).href;
const home=routes.home;
const account=home+"?account=1";
const groups=[
["Subjects",[["Intelligence",routes.ai],["Engineering",routes.eng],["All subjects",routes.library],["AI frameworks",routes.ai+"#row-5"]]],
["Learning",[["Idea cards and Shorts","subjects/shorts/"],["Interactive demos",home+"#id-5"],["Projects",home+"explore.html?page=projects"]]],
["Collections",[["AI engineering",routes.ai+"#row-4"],["Programming languages",routes.eng+"#row-1"],["Databases",routes.eng+"#row-7"],["Cloud infrastructure",routes.eng+"#row-5"]]],
["GradStudio",[["Home",home],["Your account",account],["Subject registry","subjects/"],["Privacy and local data","legal/#privacy"],["Terms and notices","legal/#terms"],["Copyright and sources","legal/#credits"]]]
];
const icons={home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',ai:'<path d="M12 5a3 3 0 0 0-5.7-1.3A4 4 0 0 0 3.5 10a4 4 0 0 0 2 7.5A3.5 3.5 0 0 0 12 19m0-14a3 3 0 0 1 5.7-1.3A4 4 0 0 1 20.5 10a4 4 0 0 1-2 7.5A3.5 3.5 0 0 1 12 19m0-14v14M7 8c0 2 1 3 3 3m7-3c0 2-1 3-3 3"/>',eng:'<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/>',library:'<rect x="3" y="4" width="4" height="16" rx="1"/><rect x="10" y="4" width="4" height="16" rx="1"/><path d="m17 5 3-1 3 15-4 1Z"/>',account:'<circle cx="12" cy="8" r="3.5"/><path d="M4.5 21v-2.5a7.5 7.5 0 0 1 15 0V21"/>'};
const svg=k=>'<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[k]+'</svg>';
const el=(tag,cls,label)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(label)x.textContent=label;return x};
function link(label,p){const a=el("a","",label);a.href=url(p);if(p===account){a.dataset.gsAccountLink="true";a.addEventListener("click",e=>{if(current==="home"&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&e.button===0&&openAccount()){e.preventDefault()}})}return a}
function openAccount(){const chip=document.getElementById("gs-account-chip");if(!chip)return false;if(chip.getAttribute("aria-expanded")!=="true")chip.click();return true}
function requestedAccount(){if(current!=="home"||new URL(location.href).searchParams.get("account")!=="1")return;requestAnimationFrame(()=>{if(openAccount()){const u=new URL(location.href);u.searchParams.delete("account");history.replaceState(history.state,"",u.href);}})}
const css=`
#gs-site-footer,#gs-site-footer *,#gs-mobile-nav,#gs-mobile-nav *{box-sizing:border-box}
#gs-site-footer{display:block!important;position:relative;max-width:none;width:100%;margin:48px 0 0;padding:0;background:#f5f5f7;color:#1d1d1f;border:0;border-top:1px solid #e6e6ea;font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;text-align:left}
#gs-site-footer .gs-footer-inner{max-width:1500px;margin:0 auto;padding:35px clamp(20px,3.5vw,52px) 20px}
#gs-site-footer .gs-footer-brandrow{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-bottom:22px;border-bottom:1px solid #dedee3}
#gs-site-footer .gs-footer-brand{font-size:23px;font-weight:700;letter-spacing:-.055em;color:#1d1d1f;line-height:1.1}
#gs-site-footer .gs-footer-brand span{color:#e66b24}
#gs-site-footer .gs-footer-sub{font-size:12px;color:#65656b;margin-top:6px}
#gs-site-footer .gs-footer-top{border:1px solid #dedee3;background:#fff;border-radius:999px;color:#333;font:inherit;font-size:12px;padding:8px 13px;cursor:pointer;white-space:nowrap}
#gs-site-footer .gs-footer-columns{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px;padding:25px 0 28px}
#gs-site-footer .gs-footer-group{min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:9px}
#gs-site-footer .gs-footer-group h2{font-size:12px;font-weight:650;color:#262628;letter-spacing:0;margin:0 0 2px;line-height:1.4}
#gs-site-footer a{color:#55555c;text-decoration:none;font-size:13px;line-height:1.45;overflow-wrap:anywhere}
#gs-site-footer a:hover{text-decoration:underline;color:#1d1d1f}
#gs-site-footer .gs-footer-bottom{border-top:1px solid #dedee3;padding-top:15px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:12px;color:#707077}
#gs-site-footer .gs-footer-bottom a{font-size:12px}
#gs-mobile-nav{display:block;position:fixed;top:var(--gs-tab-top,100%);left:var(--gs-tab-left,0px);width:var(--gs-tab-width,100%);transform:translateY(-100%) scale(var(--gs-tab-scale,1));transform-origin:bottom left;z-index:2500;background:#fffffff5;color:#1d1d1f;border:1px solid #e5e5e8;border-bottom:0;border-radius:16px 16px 0 0;padding:4px 5px max(4px,env(safe-area-inset-bottom,0px));box-shadow:0 -5px 24px #00000010;backdrop-filter:blur(18px);font:12px/1.25 -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}
#gs-mobile-nav[hidden]{display:none!important}
#gs-mobile-nav .gs-tab-row{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px;width:100%}
#gs-mobile-nav .gs-tab{display:flex;align-items:center;justify-content:center;flex-direction:column;min-width:0;gap:4px;min-height:53px;border:0;border-radius:10px;background:transparent;color:#65656c;text-decoration:none;padding:5px 1px;font-size:10px;font-weight:500;white-space:nowrap;line-height:1.2}
#gs-mobile-nav .gs-tab svg{flex:none;width:23px;height:23px}
#gs-mobile-nav .gs-tab[aria-current=page]{color:#bd4c12;background:#fff2e8;font-weight:650}
#gs-mobile-nav .gs-tab:active{background:#f0f0f3}




#gs-mobile-nav :is(a,button):focus-visible,#gs-site-footer :is(a,button):focus-visible{outline:2px solid #e66b24;outline-offset:2px}


#gs-site-footer.gs-footer-with-art{
  --footer-art-space:clamp(185px,20vw,340px);
  --footer-art-shade:#102236;
  isolation:isolate;
  margin-top:0;
  border-top:0;
  background:var(--footer-art-shade);
}
#gs-site-footer .gs-footer-art{
  position:absolute;
  z-index:0;
  inset:0;
  pointer-events:none;
}
#gs-site-footer .gs-footer-art img{
  display:block;
  width:100%;
  height:100%;
  object-fit:cover;
  object-position:center;
}
#gs-site-footer.gs-footer-with-art .gs-footer-inner{
  position:relative;
  z-index:1;
  padding-top:var(--footer-art-space);
}
#gs-site-footer.gs-footer-with-art :is(.gs-footer-brandrow,.gs-footer-bottom){
  border-color:rgb(255 255 255 / 32%);
}
#gs-site-footer.gs-footer-with-art :is(.gs-footer-brand,.gs-footer-group h2){
  color:#fff;
}
#gs-site-footer.gs-footer-with-art .gs-footer-brand span{
  color:#ffab75;
}
#gs-site-footer.gs-footer-with-art :is(.gs-footer-sub,.gs-footer-bottom,.gs-footer-top,.gs-footer-group a,.gs-footer-bottom a){
  color:#fff;
  font-weight:500;
}
#gs-site-footer.gs-footer-with-art .gs-footer-top{
  background:none;
  border:0;
  border-radius:0;
  padding-inline:0;
}
#gs-site-footer.gs-footer-with-art :is(a,.gs-footer-top):hover{
  color:#fff;
  text-decoration:underline;
}
#gs-site-footer.gs-footer-with-art :is(a,button):focus-visible{
  outline-color:#ffbf95;
}
/* Retain the desktop composition at narrower widths. Scale spacing and
   typography together; do not turn the footer into a tall two-column list. */
@media(max-width:800px){
  #gs-site-footer{
    font-size:clamp(7px,1.85vw,13px);
    line-height:1.45;
    -webkit-text-size-adjust:100%;
    text-size-adjust:100%;
  }
  #gs-site-footer .gs-footer-inner{padding:2.35vw 3.5vw 1.35vw}
  #gs-site-footer .gs-footer-brandrow{gap:1.4vw;padding-bottom:1.45vw}
  #gs-site-footer .gs-footer-brand{font-size:clamp(10px,2.7vw,23px)}
  #gs-site-footer .gs-footer-sub{font-size:clamp(7px,1.65vw,12px);margin-top:.65vw}
  #gs-site-footer .gs-footer-top{
    font-size:clamp(7px,1.65vw,12px);
    padding:.55vw 1vw;
  }
  #gs-site-footer.gs-footer-with-art{--footer-art-space:20vw}
  #gs-site-footer.gs-footer-with-art .gs-footer-inner{padding-top:var(--footer-art-space)}
  #gs-site-footer.gs-footer-with-art .gs-footer-top{padding-inline:0}
  #gs-site-footer .gs-footer-columns{
    grid-template-columns:repeat(4,minmax(0,1fr));
    gap:1.55vw;
    padding:2.1vw 0 2.25vw;
  }
  #gs-site-footer .gs-footer-group{gap:clamp(2px,.65vw,8px)}
  #gs-site-footer .gs-footer-group h2{
    font-size:clamp(7px,1.7vw,12px);
    line-height:1.35;
    margin:0 0 .35vw;
  }
  #gs-site-footer .gs-footer-group a{
    font-size:clamp(7px,1.8vw,13px);
    line-height:1.4;
    max-width:100%;
    overflow-wrap:normal;
  }
  #gs-site-footer .gs-footer-bottom{
    padding-top:1.05vw;
    gap:1vw;
    flex-wrap:nowrap;
    font-size:clamp(7px,1.65vw,12px);
  }
  #gs-site-footer .gs-footer-bottom a{font-size:inherit;overflow-wrap:normal}
}

`;
const style=el("style");style.id="gs-footer-nav-ui21-22-css";style.textContent=css;document.head.append(style);
function makeFooter(){
  const footer=el("footer");
  footer.id="gs-site-footer";
  const art=document.getElementById("gs-home-footer-art-template");
  if(art instanceof HTMLTemplateElement){
    footer.classList.add("gs-footer-with-art");
    footer.append(art.content.cloneNode(true));
  }
const inner=el("div","gs-footer-inner"),brandrow=el("div","gs-footer-brandrow"),brandbox=el("div"),brand=link("GradStudio",home);brand.className="gs-footer-brand";brand.append(el("span","", "."));brandbox.append(brand,el("div","gs-footer-sub","The engineering library"));const top=el("button","gs-footer-top","Back to top ↑");top.type="button";top.addEventListener("click",()=>window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}));brandrow.append(brandbox,top);const columns=el("div","gs-footer-columns");for(const [heading,items] of groups){const group=el("div","gs-footer-group");group.append(el("h2","",heading));for(const [label,p] of items)group.append(link(label,p));columns.append(group)}
const end=el("div","gs-footer-bottom");end.append(el("span","","© 2026 GradStudio"),el("span","","Developer Playground"));const source=el("a","","Source repository ↗");source.href="https://github.com/sabareeshrao/Gradstudio-Version-3.0";source.target="_blank";source.rel="noopener noreferrer";end.append(source);inner.append(brandrow,columns,end);footer.append(inner);
  return footer;
}
function mount(){
const footer=makeFooter();
const main=document.querySelector("main");const existing=main?.querySelector("footer.footer")|| (current==="library"?main?.querySelector("footer"):null);if(existing)existing.remove();if(main)main.after(footer);else document.body.append(footer);
// iPadOS can identify as a Mac when requesting the desktop site.
const isIPadOS=navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;
const isMobile=navigator.userAgentData?.mobile===true||/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||isIPadOS;
if(isMobile){const nav=el("div");nav.id="gs-mobile-nav";nav.setAttribute("role","navigation");nav.setAttribute("aria-label","Mobile navigation");const row=el("div","gs-tab-row");for(const [key,label,p] of [["home","Home",home],["ai","Intelligence",routes.ai],["eng","Engineering",routes.eng],["library","Library",routes.library],["account","Account",account]]){const a=link(label,p);a.className="gs-tab";a.textContent="";a.innerHTML=svg(key);a.append(el("span","",label));if(key===current)a.setAttribute("aria-current","page");row.append(a)}nav.append(row);document.body.append(nav);const spacer=el("div");spacer.setAttribute("aria-hidden","true");document.body.append(spacer);

function sync(){const v=window.visualViewport,scale=Math.max(.1,v?.scale||1),width=v?.width||innerWidth,height=v?.height||innerHeight;const focused=!!document.activeElement?.matches("input:not([type=button]):not([type=checkbox]):not([type=radio]),textarea,[contenteditable=true]");const searchActive=document.body.classList.contains("gs-search-active");nav.hidden=!!document.fullscreenElement||focused||searchActive;nav.style.setProperty("--gs-tab-width",width*scale+"px");nav.style.setProperty("--gs-tab-scale",String(1/scale));nav.style.setProperty("--gs-tab-left",(v?.offsetLeft||0)+"px");nav.style.setProperty("--gs-tab-top",((v?.offsetTop||0)+height)+"px");spacer.style.height=nav.hidden?"0px":nav.offsetHeight/scale+"px"}
sync();if("ResizeObserver"in window)new ResizeObserver(sync).observe(nav);window.addEventListener("resize",sync,{passive:true});window.visualViewport?.addEventListener("resize",sync,{passive:true});window.visualViewport?.addEventListener("scroll",sync,{passive:true});document.addEventListener("fullscreenchange",sync);document.addEventListener("focusin",sync);document.addEventListener("focusout",()=>requestAnimationFrame(sync));new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:["class"]});window.addEventListener("pageshow",sync);
}
requestedAccount();window.addEventListener("pageshow",requestedAccount);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
})();