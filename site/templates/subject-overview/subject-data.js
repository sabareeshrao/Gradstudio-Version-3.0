/* Curriculum model: AST plans stay distinct from published lessons. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.gsSubjectOverviewModel=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
function validate(sections){
 if(!Array.isArray(sections))throw Error('Invalid curriculum.');
 const sectionsSeen=new Set(),chaptersSeen=new Set();
 for(const s of sections){if(!s.id||!s.title||sectionsSeen.has(s.id)||!Array.isArray(s.chapters))throw Error('Invalid or duplicate section: '+s.id);sectionsSeen.add(s.id);
  for(const c of s.chapters){if(!c.id||!c.title||chaptersSeen.has(c.id))throw Error('Invalid or duplicate chapter: '+c.id);chaptersSeen.add(c.id);}
 }
}
function buildPublished(syllabus){
 const sections=syllabus.sections.map(section=>({...section,chapters:section.chapters.map(chapter=>{
  if(!chapter.file||!['published','under-construction'].includes(chapter.status))throw Error('Published file not mapped: '+chapter.id);
  return {...chapter,available:chapter.status==='published'};
 })}));
 validate(sections);return summarize(sections,'published');
}
function summarize(sections,state){const chapters=sections.flatMap(s=>s.chapters);return {sections,chapters:chapters.length,available:chapters.filter(c=>c.available).length,state};}
function buildPlanned(syllabus){
 const sections=syllabus.sections.map(section=>({...section,chapters:section.chapters.map(chapter=>({...chapter,available:false}))}));
 validate(sections);
 return summarize(sections,'syllabus');
}
function pending(){return summarize([],'pending');}
function lessonURL(root,slug,subject,section,chapter){
 const url=new URL('subjects/learning/workspace/',root);
 url.searchParams.set('subject',slug);url.searchParams.set('domain',subject.domain);
 url.searchParams.set('section',section.id);url.searchParams.set('chapter',chapter.id);
 return url.href;
}
return {buildPublished,buildPlanned,pending,lessonURL};
});
