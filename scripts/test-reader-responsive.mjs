// Regression test of the actual imported lesson HTML at phone/landscape widths.
// No package dependencies: use Chrome already installed on the CI runner.
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { gunzipSync } from 'node:zlib';
import { spawnSync } from 'node:child_process';

const dist = resolve(process.argv[2] || 'dist');
const cases = [
 { subject:'google-cloud-platform', chapter:'16.1', text:'Namespaces:', kind:'list' },
 { subject:'linux', chapter:'8.1', kind:'code' },
 { subject:'reinforcement-learning', domain:'artificial-intelligence', chapter:'22.3', kind:'math' },
 { subject:'cuda-programming', domain:'artificial-intelligence', chapter:'2.1', kind:'arrows' },
 { subject:'ai-safety-security-and-alignment', domain:'artificial-intelligence', chapter:'2.5', kind:'badges' },
 { subject:'deep-learning', domain:'artificial-intelligence', chapter:'DL-76', kind:'legacy-badges' },
];
for (const c of cases) {
 const syllabus=JSON.parse(readFileSync(join(dist,'subjects',c.domain || 'non-artificial-intelligence',c.subject,'syllabus.json'),'utf8'));
 const section=syllabus.sections.find(s=>s.chapters.some(x=>x.id===c.chapter));
 const chapter=section.chapters.find(x=>x.id===c.chapter);
 const source=readFileSync(join(dist,chapter.file),'utf8');
 const packed=source.match(/<script id="(?:gs-lesson-document-gzip|cge-document-gzip)"[^>]*>([\s\S]*?)<\/script>/);
 if (!packed) throw Error('Expected packed lesson: '+c.subject);
 c.html=gunzipSync(Buffer.from(packed[1].trim(),'base64')).toString('base64');
 const literal=source.match(/^[ \t]*const gradstudioMobileStyle\s*=\s*("(?:[^"\\]|\\.)*");[ \t]*\r?$/m)?.[1];
 c.legacy=literal?JSON.parse(literal):'';
 c.metadata={id:chapter.id,title:chapter.title,subject:syllabus.title,sectionTitle:section.title};
}
const dir=mkdtempSync(join(tmpdir(),'gs-reader-test-'));
try {
 const script=pathToFileURL(join(dist,'templates/homepage-coverflow/lesson-header.js')).href;
 const test=join(dir,'index.html');
 writeFileSync(test,`<!doctype html><meta charset="utf-8"><style>body{margin:0}iframe{display:block;border:0}</style><script src="${script}"></script><pre id="result">PENDING</pre><script>
 const cases=${JSON.stringify(cases).replace(/</g,'\\u003c')};
 const assert=(ok,message)=>{if(!ok)throw Error(message)};
 const tick=()=>new Promise(r=>setTimeout(r,40));
 (async()=>{
  const results=[];
  for(const c of cases){
   const doc=new DOMParser().parseFromString(new TextDecoder().decode(Uint8Array.from(atob(c.html),x=>x.charCodeAt(0))),'text/html');
   if(c.legacy&&!doc.getElementById('gradstudio-mobile-overflow-fix'))doc.head.insertAdjacentHTML('beforeend',c.legacy);
   await gsLessonHeader.apply(doc,c.metadata);
   assert(doc.getElementById('gs-responsive-reading-v2'),c.subject+': responsive reader sheet missing');
   assert(doc.getElementById('gs-scrollbar-styles'),c.subject+': shared scrollbar sheet missing');
   const frame=document.createElement('iframe');frame.style.width='360px';frame.style.height='700px';
   const loaded=new Promise(r=>frame.onload=r);frame.srcdoc='<!doctype html>'+doc.documentElement.outerHTML;document.body.append(frame);await loaded;
   const d=frame.contentDocument,w=frame.contentWindow;
   let equation, wideEquation;
   if(c.kind==='math'){
    const label=[...d.querySelectorAll('strong')].find(n=>n.textContent.trim()==='Value Decomposition Network (VDN)');
    equation=label?.closest('[data-d-component="card"]')?.querySelector('[data-d-component="math"][data-d-block]');
    assert(equation,'Original VDN equation missing');
    wideEquation=equation.cloneNode(false);
    wideEquation.innerHTML='<span class="katex-display"><span class="katex"><span class="katex-html"><span style="display:inline-block;width:1400px">Wide equation</span></span></span></span>';
    equation.after(wideEquation);
   }
   const sizes=[[360,780],[390,844],[844,390],[960,430],[390,844]];
   if(c.kind==="math")sizes.push([1280,800]);
   for(const [width,height] of sizes){
    frame.style.width=width+'px';frame.style.height=height+'px';await tick();
    const article=d.querySelector('.gs-lesson-article,.cge-answer'),a=article.getBoundingClientRect();
    assert(d.documentElement.scrollWidth<=width+2,c.subject+': document overflow at '+width);
    if(c.kind==='list'){
     const strong=[...d.querySelectorAll('strong')].find(n=>n.textContent.trim()===c.text);
     assert(strong,'Original list label missing');
     const card=strong.closest('[data-d-component="card"]'),cr=card.getBoundingClientRect();
     assert(Math.abs(cr.left-(d.documentElement.clientWidth-cr.right))<=3,'Uneven side spacing at '+width);
     assert(cr.width>=a.width-3,'Fixed card width at '+width);
     for(const li of strong.closest('ul').querySelectorAll('li')){
      const r=d.createRange();r.selectNodeContents(li);
      for(const rect of r.getClientRects())if(rect.width>0)assert(rect.right<=cr.right+1,'Clipped bullet at '+width);
     }
    }else if(c.kind==='math'){
     assert(w.getComputedStyle(equation).scrollbarWidth==='thin','Expected a thin scrollbar style at '+width);
     assert(equation.scrollWidth<=equation.clientWidth+2,'Short formula has horizontal overflow at '+width);
     assert(equation.scrollHeight<=equation.clientHeight+2,'Short formula has vertical overflow at '+width);
     assert(wideEquation.scrollWidth>wideEquation.clientWidth+10,'Wide formula lost horizontal overflow at '+width);
     assert(wideEquation.scrollHeight<=wideEquation.clientHeight+2,'Wide formula needs vertical scrolling at '+width);
     wideEquation.scrollLeft=40;
     assert(wideEquation.scrollLeft>0,'Wide formula cannot scroll at '+width);
     wideEquation.scrollLeft=0;
    }else if(c.kind==='arrows'){
     const arrows=[...d.querySelectorAll('svg[data-d-component="icon"]')].filter(n=>n.getBoundingClientRect().width>0);
     assert(arrows.length>=2,'Original flow icons are missing');
     for(const n of arrows){
      const r=n.getBoundingClientRect();
      assert(r.width<=24&&r.height<=24,'Flow icon is oversized at '+width);
     }
    }else if(c.kind==='badges'){
     const labels=[...d.querySelectorAll('[data-d-component="badge"],p,small,span')].map(n=>n.textContent.trim());
     assert(!labels.some(t=>/^(?:Level 1(?:\\s*·\\s*Beginner)?|9 Idea Cards)$/i.test(t)),'Redundant lesson badges at '+width);
     assert(d.body.textContent.includes('Actions, Outcomes and Utility Functions'),'Original lesson content is missing');
    }else if(c.kind==='legacy-badges'){
     const labels=[...d.querySelectorAll('p,small,span')].map(n=>n.textContent.trim());
     assert(!labels.some(t=>/^Level:\\s*Beginner$/i.test(t)),'Legacy level metadata at '+width);
    }else{
     const ports=[...d.querySelectorAll('.gs-code-scrollport,[data-code-block-source="true"],[data-cge-reading-code] pre')];
     const long=ports.find(n=>n.scrollWidth>n.clientWidth+10&&n.clientWidth>0&&['auto','scroll'].includes(w.getComputedStyle(n).overflowX));
     if(width<=390){assert(long,'Linux: missing scrollable long code at '+width);long.scrollLeft=40;assert(long.scrollLeft>0,'Linux: long code cannot scroll');}
    }
    results.push(c.subject+': '+width+'x'+height+' passed');
   }
   frame.remove();
  }
  document.getElementById('result').textContent='GS_RESPONSIVE_PASS '+results.join('; ');
 })().catch(e=>{document.getElementById('result').textContent='GS_RESPONSIVE_FAIL '+e.message});
 // Keep the embedded fixture payload out of Chrome's serialized test result.
 document.currentScript?.remove();
 </script>`);
 const browser=process.env.CHROME_BIN||'google-chrome';
 const result=spawnSync(browser,['--headless','--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--user-data-dir='+join(dir,'chrome-profile'),'--allow-file-access-from-files','--virtual-time-budget=25000','--dump-dom',pathToFileURL(test).href],{encoding:'utf8',timeout:90000,maxBuffer:32*1024*1024});
 const status=result.stdout?.match(/<pre id="result">([^<]*)<\/pre>/)?.[1];
 if(result.error||result.status!==0||!status?.startsWith('GS_RESPONSIVE_PASS'))throw Error('Responsive regression: '+(status||result.error?.message||result.stderr?.slice(-1000)||'no result'));
 console.log(status);
}finally{rmSync(dir,{recursive:true,force:true,maxRetries:3,retryDelay:125});}
