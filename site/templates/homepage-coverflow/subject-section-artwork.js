/* Shared subject overview, based on the Machine Learning master. */
(()=>{
"use strict";
const main=document.querySelector("main"),path=location.pathname;
const match=path.match(/\/subjects\/(artificial-intelligence|non-artificial-intelligence)\/([^/]+)\/(?:index\.html)?$/);
if(!main||!match||main.querySelector(".gs-subject-toolbar"))return;
const h1=main.querySelector("h1"),stats=main.querySelector(".stats"),q=main.querySelector('input[type="search"],#q');
const rows=[...main.querySelectorAll(".section")].filter(row=>!row.parentElement.closest(".section"));
if(!h1||!stats||!q||!rows.length)return;
const byId=new Map();
for(const row of rows){const scope=row.tagName==="DETAILS"?(row.querySelector(":scope > summary")||row):row;const id=[...scope.querySelectorAll(".id")].map(n=>n.textContent.trim()).find(x=>/^SEC-\d+$/.test(x));if(id)byId.set(id,row);}
if(!byId.size)return;
const sequenceById=new Map([...byId.keys()].map((id,index)=>[id,String(index+1).padStart(2,"0")]));
const title=h1.textContent.trim(),ai=match[1]==="artificial-intelligence",explore=ai?"Explore Intelligence":"Explore Engineering",backURL=new URL("../../"+(ai?"explore-intelligence/":"explore-engineering/"),location.href);
const galleryURL=new URL("thumbnails/index.html",location.href),galleryDir=new URL("./",galleryURL);
const sameParent=rows.every(row=>row.parentElement===rows[0].parentElement);
const pending=[...byId.values()].every(row=>row.tagName!=="DETAILS"&&!row.matches("a")&&!row.querySelector("a,button"));
const node=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
const svgIcon=(kind)=>{const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox",kind==="search"?"0 0 24 24":"0 0 20 20");svg.setAttribute("width",kind==="search"?"18":"16");svg.setAttribute("height",kind==="search"?"18":"16");svg.setAttribute("fill","none");svg.setAttribute("aria-hidden","true");if(kind==="search"){const c=document.createElementNS(svg.namespaceURI,"circle");for(const [k,v] of Object.entries({cx:10.5,cy:10.5,r:6.5,stroke:"currentColor","stroke-width":1.7}))c.setAttribute(k,v);svg.append(c);}const p=document.createElementNS(svg.namespaceURI,"path");p.setAttribute("d",kind==="search"?"m16 16 5 5":"M5 15 15 5M6 5h9v9");p.setAttribute("stroke","currentColor");p.setAttribute("stroke-width",kind==="search"?"1.7":"1.6");p.setAttribute("stroke-linecap","round");p.setAttribute("stroke-linejoin","round");svg.append(p);return svg;};
const link=(href,cls,label)=>{const a=node("a",cls,label);a.href=href;return a;};
const oldHero=h1.closest("header.hero"),oldEyebrow=(oldHero||main).querySelector(".eyebrow,.id"),oldDescription=oldHero?.querySelector("p")||[...main.children].find(n=>n.tagName==="P"&&n.compareDocumentPosition(stats)&Node.DOCUMENT_POSITION_FOLLOWING);
for(const item of stats.querySelectorAll(".stat")){if(/^(?:planned\s+)?idea cards$/i.test(item.querySelector("span")?.textContent.trim()||""))item.remove();}
const id=oldEyebrow?.textContent.match(/SUB-\d+/)?.[0];
const nav=node("nav","gs-subject-nav");nav.append(link(new URL("../../../templates/homepage-coverflow/",location.href),"brand","GradStudio"),link(backURL,"back","← "+explore));
document.body.insertBefore(nav,main);
const crumb=node("div","gs-subject-crumb");crumb.append(link(backURL,"",explore),node("span","","/"),node("span","",title));main.prepend(crumb);
const hero=node("header","gs-subject-hero"),copy=node("div"),eyebrow=node("div","gs-subject-eyebrow",title+(id?" · "+id:""));
const anchor=oldHero||h1;anchor.before(hero);
copy.append(eyebrow,h1);
if(oldDescription)copy.append(oldDescription);
copy.append(stats);hero.append(copy);
const cover=node("img","gs-subject-cover");cover.src=new URL("thumbnails/domain-cover.svg",location.href).href;cover.alt=title+" subject cover";cover.width=640;cover.height=360;cover.addEventListener("error",()=>{cover.remove();hero.style.gridTemplateColumns="1fr";},{once:true});hero.append(cover);
if(oldHero)oldHero.remove();else oldEyebrow?.remove();
if(crumb.nextElementSibling!==hero)crumb.after(hero);
const rule=node("hr","gs-subject-rule");hero.after(rule);
const toolbar=node("div","gs-subject-toolbar"),caption=node("div"),count=node("p","",""+byId.size+" sections · Choose any topic");count.setAttribute("aria-live","polite");caption.append(node("h2","","Sections"),count);
const search=node("label","gs-subject-search"),oldTools=q.closest(".tools"),oldCount=main.querySelector("#count,#results");
q.placeholder="Find a section";search.append(svgIcon("search"),q);toolbar.append(caption,search);rule.after(toolbar);
if(oldCount&&pending)oldCount.hidden=true;
document.body.classList.add("gs-subject-overview");
document.documentElement.style.colorScheme="light";
const countUpdate=()=>{const n=[...byId.values()].filter(row=>!row.hidden).length;count.textContent=n+" "+(n===1?"section":"sections")+(q.value.trim()?" · Matching results":" · Choose any topic");};
q.addEventListener("input",countUpdate);countUpdate();
const footer=Array.from(main.children).reverse().find(n=>n.tagName==="P"&&n.querySelector('a[href*="syllabus.json"]'));if(footer)footer.classList.add("gs-subject-foot");
function safeSrc(value){try{const u=new URL(value,galleryURL);if(u.origin!==location.origin||!u.pathname.startsWith(galleryDir.pathname)||!/\.svg$/i.test(u.pathname)||/domain-cover\.svg$/i.test(u.pathname))return null;return u;}catch{return null}}
function rowTitle(row){return (row.tagName==="DETAILS"?row.querySelector(":scope > summary strong"):row.querySelector("strong"))?.textContent.trim()||"";}
function metaText(row){if(row.tagName==="DETAILS"){const sm=row.querySelector(":scope > summary .subtotal,:scope > summary .meta");if(sm)return sm.textContent.trim();}return row.querySelector(".muted")?.textContent.trim()||"Chapter allocation pending";}
function card(id,entry,row,detailsPanel){
 const a=node("a","gs-subject-art-card"),art=node("div","art"),img=node("img"),meta=node("div","meta"),go=node("span","go");go.setAttribute("aria-hidden","true");go.append(svgIcon("arrow"));img.src=entry.url.href;img.alt=entry.title;img.width=720;img.height=405;img.loading="lazy";img.decoding="async";art.append(img);meta.append(node("span","",metaText(row)),go);const titleText=rowTitle(row)||entry.title,number=sequenceById.get(id);const caption=node("div","gs-section-caption");caption.append(node("span","gs-section-number",number),node("span","gs-section-title",titleText));a.append(art,caption,meta);
 const detail=row.tagName==="DETAILS";a.setAttribute("aria-label",number+" "+titleText+(detail?" — open chapters":" — section details"));a.href=new URL("#"+id,galleryURL).href;
 if(detail){if(!row.id)row.id="gs-subject-"+id;row.classList.add("gs-subject-art-detail-target");a.href="#"+row.id;a.addEventListener("click",ev=>{if(ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey||ev.button!==0)return;ev.preventDefault();if(detailsPanel)detailsPanel.open=true;row.open=true;row.scrollIntoView({block:"start"});row.querySelector(":scope > summary")?.focus({preventScroll:true});});}
 else if(row.matches("a"))a.href=row.href;else if(row.querySelector("a[href]"))a.href=row.querySelector("a[href]").href;
 return {a,img};
}
function mount(entries){
 if(!entries.size)return;
 const grid=node("section","gs-subject-art-grid");grid.setAttribute("aria-label",title+" sections");toolbar.after(grid);
 if(pending&&sameParent){for(const [id,row] of byId){grid.append(row);const entry=entries.get(id);if(!entry)continue;const original=node("div","gs-subject-art-original");while(row.firstChild)original.append(row.firstChild);row.append(original);const {a,img}=card(id,entry,row,null);row.prepend(a);row.classList.add("gs-subject-art-ready");img.addEventListener("error",()=>{a.remove();row.classList.remove("gs-subject-art-ready");original.replaceWith(...original.childNodes);},{once:true});}}
 else{
  let panel=null;
  if(sameParent&&rows.every(row=>row.tagName==="DETAILS")){panel=node("details","gs-subject-curriculum");panel.append(node("summary","","Chapters and planned idea cards"));grid.after(panel);if(oldTools)panel.append(oldTools);if(oldCount)panel.append(oldCount);for(const row of rows)panel.append(row);q.addEventListener("input",()=>{if(q.value.trim())panel.open=true;});}
  for(const [id,row] of byId){const entry=entries.get(id);if(!entry){if(panel)panel.open=true;continue;}const {a,img}=card(id,entry,row,panel);a.hidden=row.hidden;grid.append(a);img.addEventListener("error",()=>{a.remove();if(panel)panel.open=true;},{once:true});new MutationObserver(()=>{a.hidden=row.hidden;countUpdate();}).observe(row,{attributes:true,attributeFilter:["hidden"]});}
 }
 countUpdate();
 document.dispatchEvent(new Event("gs-section-artwork-ready"));
}
fetch(galleryURL.href,{cache:"no-cache"}).then(response=>{if(!response.ok)throw Error("No published section artwork");return response.text()}).then(html=>{
 const doc=new DOMParser().parseFromString(html,"text/html"),entries=new Map();
 for(const img of doc.querySelectorAll("figure img[src], .grid img[src], img[src*='sections/']")){const url=safeSrc(img.getAttribute("src"));if(!url)continue;const id=img.closest("figure")?.id?.match(/^SEC-\d+$/)?.[0]||url.pathname.match(/SEC-\d+/i)?.[0]?.toUpperCase();if(!id||!byId.has(id)||entries.has(id))continue;entries.set(id,{url,title:img.alt||rowTitle(byId.get(id))||id});}
 mount(entries);
}).catch(()=>{/* Unpublished artwork: retain the complete searchable syllabus in the same light shell. */});
})();
