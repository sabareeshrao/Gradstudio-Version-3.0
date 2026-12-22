(()=>{
'use strict';
const $=id=>document.getElementById(id),modelAPI=window.gsSubjectOverviewModel,search=$('search'),container=$('sections'),expand=$('expand'),status=$('status');
const siteRoot=new URL('../../',location.href);
const query=new URLSearchParams(location.search),slug=query.get('subject');
const research=/^research-paper-[1-9]\d*$/.test(slug);
if(slug&&/^[a-z0-9-]+$/.test(slug))document.documentElement.dataset.subject=slug;
let records=[],manualOpen=new Set(),searching=false,model=null,subject=null;
function create(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
async function getJSON(url){const response=await fetch(url,{cache:'no-cache'});if(!response.ok)throw Error('Curriculum data could not be loaded. Please try again.');return response.json();}
function lessonLink(section,chapter){return modelAPI.lessonURL(siteRoot,slug,subject,section,chapter);}
function syncExpand(){const visible=records.filter(r=>!r.details.hidden);expand.textContent=visible.length&&visible.every(r=>r.details.open)?'Collapse all':'Expand all';expand.disabled=!visible.length;}
function mount(data){
 records=data.sections.map((section,index)=>{
    const details=create(research?'div':'details','section');
    if(!research){
    const summary=create('summary'),count=section.chapters.length,available=section.chapters.filter(c=>c.available).length;
    const caption=data.state==='syllabus'?(count?count+' planned chapters':'Chapters pending'):available===count?count+' chapters':available+' of '+count+' available';
    summary.append(create('span','section-number',String(section.number||index+1).padStart(2,'0')),create('span','section-title',section.title),create('span','section-count',caption));
    const chevron=create('span','chevron');chevron.setAttribute('aria-hidden','true');summary.append(chevron);details.append(summary);
    }
    const chapters=create('ol','chapter-list'),rows=section.chapters.map(chapter=>{
      const li=create('li','chapter');
      const item=create(chapter.file?'a':'div',chapter.file?(chapter.available?'':'under-construction'):'planned');
      if(chapter.file){
        item.href=lessonLink(section,chapter);
        item.setAttribute('aria-label','Open '+chapter.title+(chapter.available?'':' (Under Construction)'));
      }
      const label=chapter.available?'Open lesson':chapter.file?'Under Construction':'Pending';
      item.append(create('span','chapter-id',chapter.id),create('span','chapter-title',chapter.title),create('span','chapter-meta',label));
      li.append(item);chapters.append(li);return {chapter,li};
    });
    if(rows.length)details.append(chapters);else details.append(create('div','section-note','Chapters for this section are pending.'));
    container.append(details);if(!research)details.addEventListener('toggle',()=>{if(!searching){if(details.open)manualOpen.add(section.id);else manualOpen.delete(section.id);}syncExpand();});
    return {section,details,rows};
 });filter();
}
function filter(){
 const term=search.value.trim().toLocaleLowerCase(),hadSearch=searching;searching=!!term;let visible=0,chapterMatches=0;
 for(const r of records){const whole=(r.section.title+' '+r.section.id).toLocaleLowerCase().includes(term);let n=0;
  for(const {chapter,li} of r.rows){const hit=!term||whole||(chapter.title+' '+chapter.id).toLocaleLowerCase().includes(term);li.hidden=!hit;if(hit)n++;}
  r.details.hidden=!!term&&!whole&&n===0;if(!r.details.hidden){visible++;chapterMatches+=n;}if(!research){if(term)r.details.open=!r.details.hidden;else if(hadSearch)r.details.open=manualOpen.has(r.section.id);}
 }
 container.hidden=visible===0;$('empty').hidden=visible!==0;
 $('empty-title').textContent=term?(research?'No matching lessons':'No matching sections or chapters'):'Syllabus pending';
 $('empty-description').textContent=term?'Try another search term.':'The syllabus and lessons for this subject have not been added yet.';
 status.textContent=!term?'':research?chapterMatches+' matching '+(chapterMatches===1?'lesson':'lessons'):visible+' matching '+(visible===1?'section':'sections')+' · '+chapterMatches+' '+(chapterMatches===1?'chapter':'chapters');
 syncExpand();
}
function showCurriculum(){
 const curriculum=$('curriculum');
 curriculum.focus({preventScroll:true});
 curriculum.scrollIntoView({block:'start'});
}
function setAll(open){for(const r of records.filter(r=>!r.details.hidden)){r.details.open=open;if(!searching){if(open)manualOpen.add(r.section.id);else manualOpen.delete(r.section.id);}}syncExpand();}
search.addEventListener('input',filter);expand.addEventListener('click',()=>setAll(expand.textContent!=='Collapse all'));
$('syllabus').addEventListener('click',()=>{search.value='';filter();setAll(true);showCurriculum();});$('retry').addEventListener('click',()=>location.reload());
async function boot(){
 if(!slug||!/^[a-z0-9-]+$/.test(slug))throw Error('Choose a subject from the GradStudio catalog.');
 const catalog=await getJSON(new URL(research?'research-catalog.json':'catalog.json',location.href));subject=catalog.subjects[slug];if(!subject)throw Error('This subject is not registered in the catalog.');
 if(subject.availability==='published'){
  model=modelAPI.buildPublished(await getJSON(new URL('subjects/'+subject.canonical,siteRoot)));
 }else if(subject.availability==='syllabus'){
  model=modelAPI.buildPlanned(await getJSON(new URL('curricula/'+slug+'.json',location.href)));
 }else model=modelAPI.pending();
 document.title=subject.title+' · GradStudio';$('subject-title').textContent=$('crumb-subject').textContent=subject.title;
 $('category').textContent=subject.category;$('description').textContent=subject.description||'';$('description').hidden=!subject.description;
 const explore=research?'Research papers':subject.domain==='artificial-intelligence'?'Explore Intelligence':'Explore Engineering',exploreURL=new URL(research?'templates/ai-research-paper-catalog/':'subjects/'+(subject.domain==='artificial-intelligence'?'explore-intelligence/':'explore-engineering/'),siteRoot);
 for(const a of [$('explore-top'),$('explore-crumb')]){a.href=exploreURL.href;a.textContent=explore;}
 const cover=$('cover');cover.alt=subject.title+' subject cover';cover.addEventListener('load',()=>{cover.hidden=false;$('cover-fallback').hidden=true;window.gsSubjectTheme?.apply(cover);});cover.addEventListener('error',()=>{const alt=new URL(subject.cover,siteRoot).href;if(cover.src!==alt){cover.src=alt;return;}cover.hidden=true;$('cover-fallback').hidden=false;});
 if(subject.cover)cover.src=new URL(subject.cover,siteRoot).href;
 else $('cover-fallback').hidden=false;
 $('section-count').textContent=model.sections.length.toLocaleString();$('chapter-count').textContent=model.chapters.toLocaleString();
 const planned=model.state==='syllabus';
 const pending=model.state==='pending';
 $('chapter-label').textContent=planned?'Planned chapters':'Chapters';
 $('curriculum-caption').textContent=planned?'AST syllabus · Lesson content pending.':pending?'Syllabus not yet available.':'Explore the published curriculum.';
 $('availability').hidden=!planned&&!pending;
 if(planned)$('availability').textContent=model.chapters?'Syllabus available. Lesson content is pending publication.':'Section outline available. Lessons are pending.';
 if(pending)$('availability').textContent='Syllabus and lesson content are pending.';
 if(subject.source){$('source-link').href=subject.source;$('source-link').hidden=false;if(research)$('source-link').textContent='View original paper';}
 const first=model.sections.find(section=>section.chapters.some(chapter=>chapter.available));
 if(first){$('start').href=lessonLink(first,first.chapters.find(chapter=>chapter.available));}
 else if(planned){
  $('start-label').textContent='Browse syllabus';$('start').querySelector('.play').hidden=true;$('syllabus').hidden=true;
  $('start').addEventListener('click',event=>{event.preventDefault();search.value='';filter();showCurriculum();});
 }else if(pending){
  $('start-label').textContent='Syllabus pending';$('start').querySelector('.play').hidden=true;
  $('start').removeAttribute('href');$('start').setAttribute('aria-disabled','true');$('syllabus').hidden=true;search.disabled=true;
 }else{$('start-label').textContent='Browse syllabus';$('start').querySelector('.play').hidden=true;}
 if(research){
  document.documentElement.dataset.researchCurriculum='true';
  expand.hidden=true;$('syllabus').hidden=true;
  $('section-count').closest('.stat').hidden=true;$('chapter-label').textContent='Lessons';
  $('curriculum-caption').textContent='Explore the published lessons.';
  container.setAttribute('aria-label','Curriculum lessons');
  search.placeholder='Search lessons';search.setAttribute('aria-label','Search lessons');
 }
 search.value=query.get('q')||'';mount(model);$('loading').hidden=true;$('subject-page').hidden=false;
 window.gsPersonalLibrary?.recordSubject({id:'subject:'+subject.domain+'/'+slug,title:subject.title,href:location.href.split('#')[0],image:cover.src});
}
boot().catch(error=>{$('loading').hidden=true;$('load-error').hidden=false;$('error-message').textContent=error.message||'Reload to try again.';});
})();
