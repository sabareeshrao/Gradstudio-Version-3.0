/* Shared section presentation. Topic titles are a pinned, verified syllabus snapshot. */
(()=>{
"use strict";
const key="gradstudio-playground-section-view-v2";
let selected="vertical";
try{if(localStorage.getItem(key)==="grid")selected="grid";}catch{}
const mounted=new Map();
const script=document.getElementById("gs-section-view-js");
const dataURL=new URL("topic-workspace-manifest.json?v=nlp-1",script?.src||location.href);
let syllabus=null,loadPromise=null;
const normalize=s=>String(s||"").normalize("NFKC").toLowerCase().replace(/&/g," and ").replace(/[’']/g,"").replace(/[^a-z0-9]+/g," ").trim();
const pad=n=>String(n).padStart(2,"0");
function subjectSlug(grid){
 if(grid.matches(".frontend-roadmap-grid"))return "frontend-development";
 const match=location.pathname.match(/\/subjects\/(?:artificial-intelligence|non-artificial-intelligence)\/([^/]+)\//);
 return match?.[1]||new URLSearchParams(location.search).get("subject")||"machine-learning";
}
function element(tag,cls,value){const n=document.createElement(tag);n.className=cls;if(value!==undefined)n.textContent=value;return n;}
function getCards(grid){
 const selector="a.section-card,a.gs-subject-art-card,.frontend-roadmap-grid>a,a.gs-topic-art";
 return [...grid.children].map(item=>item.matches(selector)?item:item.querySelector(":scope > a.gs-subject-art-card,:scope > .gs-topic-section-row > a.gs-topic-art,:scope > a.gs-topic-art")).filter(Boolean);
}
function restoreCard(card){
 const row=card.parentElement;
 if(!row?.classList.contains("gs-topic-section-row"))return;
 card.classList.remove("gs-topic-art");
 row.replaceWith(card);
}
function topicURL(card,subject,section,topic){
 const original=new URL(card.href,location.href),img=card.querySelector("img");
 const domain=(img?.src||location.pathname).match(/\/(artificial-intelligence|non-artificial-intelligence)\//)?.[1]||original.searchParams.get("domain")||(["machine-learning","ai-engineering","pytorch","ai-agents","agentic-ai","large-language-models","deep-learning","generative-ai","natural-language-processing"].includes(subject)?"artificial-intelligence":"non-artificial-intelligence");
 const sectionId=original.searchParams.get("section")||(img?.src||"").match(/\/(SEC-\d+)\.svg/i)?.[1]||"";
 const published=["linux","ai-engineering","full-stack-development","backend-development","sql","python","java","spring-boot","pytorch","machine-learning","large-language-models","aws","deep-learning","generative-ai","natural-language-processing"].includes(subject);
 if(published&&sectionId){
  const url=new URL("../../subjects/learning/workspace/index.html",script.src);
  url.search=new URLSearchParams({subject,domain,section:sectionId,chapter:topic.id});
  return url.href;
 }
 const url=new URL("../../subjects/learning/topic-workspace/index.html",script.src);
 const back=new URL(location.href);for(const key of ["section","chapter","topic"])back.searchParams.delete(key);
 url.search=new URLSearchParams({subject,domain,section:pad(section.number),title:section.title,topic:topic.id,back:back.href,...(sectionId?{sectionId}:{})});
 return url.href;
}
function paintCard(card,subject){
 const title=card.querySelector(".gs-section-title")?.textContent.trim(),number=card.querySelector(".gs-section-number")?.textContent.trim();
 if(!title||!number)return;
 let row=card.parentElement,panel;
 if(!row.classList.contains("gs-topic-section-row")){
  row=element("div","gs-topic-section-row");card.before(row);card.classList.add("gs-topic-art");row.append(card);
  panel=element("div","gs-section-topic-panel");row.append(panel);
 }else panel=row.querySelector(":scope > .gs-section-topic-panel");
 panel.replaceChildren();
 const heading=element("div","gs-topic-heading");
 heading.append(element("span","gs-topic-section-number",number),element("span","gs-topic-section-title",title));panel.append(heading);
 const entry=syllabus?.subjects?.[subject]?.sections?.find(s=>normalize(s.title)===normalize(title));
 if(!entry||!entry.topics.length){
  panel.append(element("div","gs-topic-status",syllabus===null?"Loading syllabus topics…":syllabus===false?"Syllabus topics could not be loaded.":"Syllabus topics not yet available for this section."));
  return;
 }
 panel.append(element("div","gs-topic-count",entry.topics.length+" syllabus "+(entry.topics.length===1?"topic":"topics")));
 const list=element("ol","gs-topic-list"+(entry.topics.length>6?" gs-topic-list-dense":""));
 entry.topics.forEach((topic,i)=>{
  const li=element("li","gs-topic-row"),a=element("a","gs-topic-link");
  a.href=topicURL(card,subject,entry,topic);
  a.setAttribute("aria-label","Open topic "+number+"."+pad(i+1)+" "+topic.title);
  a.append(element("span","gs-topic-index",number+"."+pad(i+1)),element("span","gs-topic-name",topic.title));
  li.append(a);list.append(li);
 });
 panel.append(list);
}
function refresh(grid){
 if(selected!=="vertical")return;
 for(const card of getCards(grid))paintCard(card,subjectSlug(grid));
}
function load(){
 if(!loadPromise)loadPromise=fetch(dataURL,{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error("Syllabus unavailable");return r.json()}).then(data=>{syllabus=data;}).catch(()=>{syllabus=false;}).then(()=>{for(const grid of mounted.keys())refresh(grid);});
 return loadPromise;
}
function apply(view,save){
 selected=view==="vertical"?"vertical":"grid";
 for(const [grid,buttons] of mounted){
  grid.classList.toggle("gs-section-vertical",selected==="vertical");
  for(const button of buttons)button.setAttribute("aria-pressed",String(button.dataset.view===selected));
  if(selected==="vertical")refresh(grid);else for(const card of getCards(grid))restoreCard(card);
 }
 if(selected==="vertical")load();
 if(save)try{localStorage.setItem(key,selected);}catch{}
}
function makeButton(view,label){
 const b=element("button","gs-section-view-button");b.type="button";b.dataset.view=view;
 const icon=element("span","gs-section-view-icon gs-section-view-icon-"+view);icon.setAttribute("aria-hidden","true");
 for(let i=0;i<(view==="grid"?4:3);i++)icon.append(document.createElement("i"));
 b.append(icon,document.createTextNode(label));b.addEventListener("click",()=>apply(view,true));return b;
}
function mount(grid,toolbar,search){
 if(!grid||mounted.has(grid))return;
 const group=element("div","gs-section-view-toggle");group.setAttribute("role","group");group.setAttribute("aria-label","Section view");
 const buttons=[makeButton("grid","Grid"),makeButton("vertical","Vertical")];group.append(...buttons);
 const controls=element("div","gs-section-view-controls"+(toolbar?"":" gs-section-view-standalone"));
 if(toolbar){if(search)controls.append(search);controls.append(group);toolbar.append(controls);}
 else{controls.append(group);grid.before(controls);}
 mounted.set(grid,buttons);
 new MutationObserver(()=>{routeGrid(grid);refresh(grid);}).observe(grid,{childList:true});
 routeGrid(grid);
 apply(selected,false);
}
function routeCard(card,grid){
 if(card.dataset.gsTopicRoute)return;
 const slug=subjectSlug(grid),img=card.querySelector("img"),domain=(img?.src||location.pathname).match(/\/(artificial-intelligence|non-artificial-intelligence)\//)?.[1];
 const old=new URL(card.href,location.href);
 // Dedicated Machine Learning and shared workspace cards already have the original routes.
 if(grid.matches("#overview>.grid"))return;
 const sectionId=old.searchParams.get("section")||(img?.src||"").match(/\/(SEC-\d+)\.svg/i)?.[1];
 if(!domain||!sectionId)return;
 const root=new URL("../../subjects/learning/workspace/index.html",script.src);root.search=new URLSearchParams({subject:slug,domain,section:sectionId});
 card.dataset.gsTopicRoute="1";card.href=root.href;
 card.addEventListener("click",e=>{if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();e.stopImmediatePropagation();location.assign(root.href);},true);
}
function routeGrid(grid){for(const card of getCards(grid))routeCard(card,grid);}
function scan(){
 const overview=document.getElementById("overview");
 if(overview){const toolbar=overview.querySelector(".toolbar");mount(overview.querySelector(".grid"),toolbar,toolbar?.querySelector(".search"));}
 const grid=document.querySelector(".gs-subject-art-grid"),toolbar=document.querySelector(".gs-subject-toolbar");
 if(grid&&toolbar)mount(grid,toolbar,toolbar.querySelector(".gs-subject-search"));
 const roadmap=document.querySelector("#missing-detail-frontend .frontend-roadmap-grid");
 if(roadmap)mount(roadmap,null,null);
}
document.addEventListener("gs-section-artwork-ready",scan);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",scan,{once:true});else scan();
window.addEventListener("storage",event=>{if(event.key===key)apply(event.newValue,false);});
})();
