/* Curriculum model: AST plans stay distinct from published lessons. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.gsSubjectOverviewModel=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const normalize=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/&/g,' and ').replace(/[^a-z0-9]+/g,' ').trim();
function validate(sections){
 if(!Array.isArray(sections))throw Error('Invalid curriculum.');
 const sectionsSeen=new Set(),chaptersSeen=new Set();
 for(const s of sections){if(!s.id||!s.title||sectionsSeen.has(s.id)||!Array.isArray(s.chapters))throw Error('Invalid or duplicate section: '+s.id);sectionsSeen.add(s.id);
  for(const c of s.chapters){if(!c.id||!c.title||chaptersSeen.has(c.id))throw Error('Invalid or duplicate chapter: '+c.id);chaptersSeen.add(c.id);}
 }
}
function buildPublished(slug,subject,syllabus,live){
 if(!live||!Array.isArray(live.sections))throw Error('Published lesson index is unavailable.');
 const ids=new Map();
 if(syllabus){for(const s of syllabus.sections){const key=normalize(s.title);if(ids.has(key))throw Error('Ambiguous section: '+s.title);ids.set(key,s.id);}}
 const sections=live.sections.map(s=>{
  const id=slug==='backend-development'?'BE-SECTION-'+s.number:slug==='full-stack-development'?'FS-SECTION-'+s.number:ids.get(normalize(s.title));
  if(!id)throw Error('Published section mapping needs review: '+s.title);
  return {id,number:s.number,title:s.title,chapters:s.topics.map(t=>{if(!t.file)throw Error('Published file not mapped: '+t.id);return{id:t.id,title:t.title,available:true};})};
 });
 validate(sections);return summarize(sections,'published');
}
function summarize(sections,state){const chapters=sections.flatMap(s=>s.chapters);return {sections,chapters:chapters.length,available:chapters.filter(c=>c.available).length,state};}
function buildPlanned(data){const sections=data?.sections;if(!Array.isArray(sections)||!sections.length)throw Error('AST syllabus could not be loaded.');validate(sections);return summarize(sections.map(s=>({...s,chapters:s.chapters.map(c=>({...c,available:false}))})),'syllabus');}
function pending(){return summarize([],'pending');}
function lessonURL(root,slug,subject,section,chapter){
 if(!chapter.available)return null;
 const topic=subject.route==='topic',u=new URL('subjects/learning/'+(topic?'topic-workspace':'workspace')+'/index.html',root);
 u.searchParams.set('subject',slug);u.searchParams.set('domain',subject.domain);
 if(topic){u.searchParams.set('section',String(section.number).padStart(2,'0'));u.searchParams.set('title',section.title);u.searchParams.set('topic',chapter.id);}
 else{u.searchParams.set('section',section.id);u.searchParams.set('chapter',chapter.id);}
 return u.href;
}
return {normalize,buildPublished,buildPlanned,pending,lessonURL};
});
