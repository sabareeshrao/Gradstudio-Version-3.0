/* The older catalog used hash-based placeholders. Keep bookmark and new-tab
 * behavior, while opening the reusable subject overview for known cards. */
(()=>{
'use strict';
const routes=window.gsSubjectOverviewRoutes,script=document.currentScript;
if(!routes||!script||window.gsSubjectOverviewLinksInstalled)return;
window.gsSubjectOverviewLinksInstalled=true;
const site=new URL('./',script.src),current=new URL(location.href);
function overview(slug){const url=new URL('templates/subject-overview/index.html',site);url.searchParams.set('subject',slug);return url;}
function rootPage(url){return url.origin===site.origin&&[new URL('subjects/index.html',site).pathname,new URL('subjects/',site).pathname].includes(url.pathname);}
function slugForURL(u){
 if(u.origin!==site.origin||!u.pathname.startsWith(site.pathname))return null;
 if(rootPage(u))return routes.fromHash(u.hash);
 let path=u.pathname.slice(site.pathname.length);if(path.endsWith('/'))path+='index.html';
 return routes.fromPath(path,u.searchParams);
}
function handleHash(){const slug=rootPage(new URL(location.href))&&routes.fromHash(location.hash);if(slug)location.replace(overview(slug).href);}
handleHash();window.addEventListener('hashchange',handleHash);
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(!a||a.hasAttribute('data-direct-lesson')||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==='_blank')return;const u=new URL(a.href,location.href),slug=slugForURL(u);if(slug){e.preventDefault();e.stopImmediatePropagation();const target=overview(slug);if(u.searchParams.has('q'))target.searchParams.set('q',u.searchParams.get('q'));location.assign(target.href);}},true);
})();
