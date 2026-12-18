(()=>{
'use strict';
const $=id=>document.getElementById(id),modelAPI=window.gsSubjectOverviewModel,search=$('search'),container=$('sections'),expand=$('expand'),status=$('status');
const siteRoot=new URL('../../',location.href);
const query=new URLSearchParams(location.search),slug=query.get('subject');
if(slug&&/^[a-z0-9-]+$/.test(slug))document.documentElement.dataset.subject=slug;
let records=[],manualOpen=new Set(),searching=false,model=null,subject=null;
function create(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
async function getJSON(url){const response=await fetch(url,{cache:'no-cache'});if(!response.ok)throw Error('Curriculum data could not be loaded. Please try again.');return response.json();}
function lessonLink(section,chapter){return modelAPI.lessonURL(siteRoot,slug,subject,section,chapter);}
function syncExpand(){const visible=records.filter(r=>!r.details.hidden);expand.textContent=visible.length&&visible.every(r=>r.details.open)?'Collapse all':'Expand all';expand.disabled=!visible.length;}
function mount(data){
 records=data.sections.map((section,index)=>{
    const details=create('details','section'),summary=create('summary'),count=section.chapters.length,available=section.chapters.filter(c=>c.available).length;
    const caption=available===count?count+' chapters':available+' of '+count+' available';
    summary.append(create('span','section-number',String(section.number||index+1).padStart(2,'0')),create('span','section-title',section.title),create('span','section-count',caption));
    const chevron=create('span','chevron');chevron.setAttribute('aria-hidden','true');summary.append(chevron);details.append(summary);
    const chapters=create('ol','chapter-list'),rows=section.chapters.map(chapter=>{
      const li=create('li','chapter'),item=create('a',chapter.available?'':'under-construction');
      item.href=lessonLink(section,chapter);
      item.setAttribute('aria-label','Open '+chapter.title+(chapter.available?'':' (Under Construction)'));
      item.append(create('span','chapter-id',chapter.id),create('span','chapter-title',chapter.title),create('span','chapter-meta',chapter.available?'Open lesson':'Under Construction'));
      li.append(item);chapters.append(li);return {chapter,li};
    });
    if(rows.length)details.append(chapters);else details.append(create('div','section-note','Chapters for this section are pending.'));
    container.append(details);details.addEventListener('toggle',()=>{if(!searching){if(details.open)manualOpen.add(section.id);else manualOpen.delete(section.id);}syncExpand();});
    return {section,details,rows};
 });filter();
}
function filter(){
 const term=search.value.trim().toLocaleLowerCase(),hadSearch=searching;searching=!!term;let visible=0,chapterMatches=0;
 for(const r of records){const whole=(r.section.title+' '+r.section.id).toLocaleLowerCase().includes(term);let n=0;
  for(const {chapter,li} of r.rows){const hit=!term||whole||(chapter.title+' '+chapter.id).toLocaleLowerCase().includes(term);li.hidden=!hit;if(hit)n++;}
  r.details.hidden=!!term&&!whole&&n===0;if(!r.details.hidden){visible++;chapterMatches+=n;}if(term)r.details.open=!r.details.hidden;else if(hadSearch)r.details.open=manualOpen.has(r.section.id);
 }
 container.hidden=visible===0;$('empty').hidden=visible!==0;
 $('empty-title').textContent=term?'No matching sections or chapters':'Syllabus pending';
 $('empty-description').textContent=term?'Try another search term.':'The syllabus and lessons for this subject have not been added yet.';
 status.textContent=term?visible+' matching '+(visible===1?'section':'sections')+' · '+chapterMatches+' '+(chapterMatches===1?'chapter':'chapters'):'';
 syncExpand();
}
function showCurriculum(){
 if(matchMedia('(min-width: 701px)').matches){
  container.scrollTop=0;
  container.focus({preventScroll:true});
 }else $('curriculum').scrollIntoView({block:'start'});
}
function setAll(open){for(const r of records.filter(r=>!r.details.hidden)){r.details.open=open;if(!searching){if(open)manualOpen.add(r.section.id);else manualOpen.delete(r.section.id);}}syncExpand();}
search.addEventListener('input',()=>{filter();container.scrollTop=0;});expand.addEventListener('click',()=>setAll(expand.textContent!=='Collapse all'));
$('syllabus').addEventListener('click',()=>{search.value='';filter();setAll(true);showCurriculum();});$('retry').addEventListener('click',()=>location.reload());
async function boot(){
 if(!slug||!/^[a-z0-9-]+$/.test(slug))throw Error('Choose a subject from the GradStudio catalog.');
 const catalog=await getJSON(new URL('catalog.json',location.href));subject=catalog.subjects[slug];if(!subject)throw Error('This subject is not registered in the catalog.');
 const syllabus=await getJSON(new URL('subjects/'+subject.canonical,siteRoot));
 model=modelAPI.buildPublished(syllabus);
 document.title=subject.title+' · GradStudio';$('subject-title').textContent=$('crumb-subject').textContent=subject.title;
 $('category').textContent=subject.category;$('description').textContent=subject.description||'';$('description').hidden=!subject.description;
 const explore=subject.domain==='artificial-intelligence'?'Explore Intelligence':'Explore Engineering',exploreURL=new URL('subjects/'+(subject.domain==='artificial-intelligence'?'explore-intelligence/':'explore-engineering/'),siteRoot);
 for(const a of [$('explore-top'),$('explore-crumb')]){a.href=exploreURL.href;a.textContent=explore;}
 const cover=$('cover');cover.alt=subject.title+' subject cover';cover.addEventListener('load',()=>{cover.hidden=false;$('cover-fallback').hidden=true;window.gsSubjectTheme?.apply(cover);});cover.addEventListener('error',()=>{const alt=new URL(subject.cover,siteRoot).href;if(cover.src!==alt){cover.src=alt;return;}cover.hidden=true;$('cover-fallback').hidden=false;});
 cover.src=new URL(subject.cover,siteRoot).href;
 $('section-count').textContent=model.sections.length.toLocaleString();$('chapter-count').textContent=model.chapters.toLocaleString();
 $('curriculum-caption').textContent='Explore the published curriculum.';
 const first=model.sections.find(section=>section.chapters.some(chapter=>chapter.available));
 if(first){$('start').href=lessonLink(first,first.chapters.find(chapter=>chapter.available));}
 else{$('start-label').textContent='Browse syllabus';$('start').querySelector('.play').hidden=true;}
 search.value=query.get('q')||'';mount(model);$('loading').hidden=true;$('subject-page').hidden=false;
 window.gsPersonalLibrary?.recordSubject({id:'subject:'+subject.domain+'/'+slug,title:subject.title,href:location.href.split('#')[0],image:cover.src});
}
boot().catch(error=>{$('loading').hidden=true;$('load-error').hidden=false;$('error-message').textContent=error.message||'Reload to try again.';});
})();
