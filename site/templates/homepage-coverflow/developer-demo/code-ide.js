(()=>{'use strict';
const data=window.DEEPRESEARCH_DATA, sources=Object.fromEntries(Object.entries(window.DEEPRESEARCH_SOURCE_PARTS||{}).map(([p,v])=>[p,v.text])),ref=data.revision,manifest=data.manifest;
const palette=data.palette,groupNames=Object.keys(palette);
// Stable internal domain IDs are retained for replay, palette and saved history.
const domainTitles={};
const domainTitle=id=>domainTitles[id]||id;
const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const base=p=>p.split('/').pop(),paths=Object.keys(manifest);
function domain(p){return manifest[p].primary}
function fileDomains(p){return [...new Set([domain(p),...manifest[p].blocks.map(b=>b.domain)])]}
function hasDomain(p,d){return fileDomains(p).includes(d)}
const layerPalette=data.layerPalette;
function technicalLayer(path){return manifest[path]?.layer||'Other'}
const fileLayers=new Map(paths.map(path=>[path,technicalLayer(path)]));
const layerDescriptions=data.layerDescriptions;
function legendTable(hostId,caption,heading,rows,ring=false){
 const host=$(hostId),table=document.createElement('table'),cap=document.createElement('caption');cap.textContent=caption;table.append(cap);
 const thead=document.createElement('thead'),header=document.createElement('tr');for(const text of ['Color',heading,'Responsibility']){const th=document.createElement('th');th.scope='col';th.textContent=text;header.append(th)}thead.append(header);table.append(thead);
 const tbody=document.createElement('tbody');for(const [name,color,description] of rows){const tr=document.createElement('tr'),swatchCell=document.createElement('td'),swatch=document.createElement('span');swatchCell.className='colorCell';swatchCell.style.color=color;swatch.className=ring?'legendRing':'legendDot';swatch.setAttribute('aria-hidden','true');swatchCell.append(swatch);const role=document.createElement('td');role.textContent=name;role.style.color=color;const detail=document.createElement('td');detail.textContent=description;tr.append(swatchCell,role,detail);tbody.append(tr)}table.append(tbody);host.append(table)
}
function renderLayerLegend(){legendTable('layerLegend','File boundary colors','Technical role',Object.entries(layerPalette).map(([name,color])=>[name==='Data access'?'Repository / data access':name,color,layerDescriptions[name]]),true)}
const domainDescriptions=data.descriptions;
function renderDomainLegend(){legendTable('domainLegend','Coordinate colors','Functional domain',[...Object.entries(palette).map(([name,color])=>[domainTitle(name),color,domainDescriptions[name]||'Functional domain']),['Future','#73777f','Not yet introduced']])}
renderLayerLegend();renderDomainLegend();
const legendButton=$('legendToggle'),legendPanel=$('colorLegendPanel');
function setLegendOpen(open,focus=false){legendPanel.hidden=!open;legendButton.setAttribute('aria-expanded',String(open));legendButton.querySelector('span').textContent=open?'▾':'▴';if(focus)legendButton.focus()}
legendButton.onclick=()=>setLegendOpen(legendPanel.hidden);
$('legendClose').onclick=()=>setLegendOpen(false,true);
document.addEventListener('pointerdown',e=>{if(!legendPanel.hidden&&!legendPanel.contains(e.target)&&!legendButton.contains(e.target))setLegendOpen(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!legendPanel.hidden){e.preventDefault();setLegendOpen(false,true)}});




const blocks=[],byPath=new Map(),replay=[],firstFileStep=new Map(),oldReplayEvents=[];
for(const path of paths){
 const bs=manifest[path].blocks.map(raw=>({...raw,path,id:path+'#L'+raw.start+'-L'+raw.end,number:0,commentOrigin:'Code-derived explanation'}));
 blocks.push(...bs);byPath.set(path,bs);oldReplayEvents.push('file:'+path,...bs.map(b=>b.id))
}
const blockLookup=new Map(blocks.map(b=>[b.id,b])),replayPhases=data.phases,plannedIds=replayPhases.flatMap(p=>p.ids),eventNumbers=new Map();
if(plannedIds.length!==blocks.length||new Set(plannedIds).size!==blocks.length)throw Error('Invalid replay plan');
for(const phase of replayPhases)for(const bid of phase.ids){
 const b=blockLookup.get(bid);if(!b)throw Error('Unknown replay block '+bid);const path=b.path;
 if(!firstFileStep.has(path)){firstFileStep.set(path,replay.length+1);eventNumbers.set('file:'+path,replay.length+1);replay.push({kind:'file',path,phase:phase.name})}
 b.number=replay.length+1;eventNumbers.set(b.id,b.number);replay.push({kind:'block',path,block:b,phase:phase.name})
}
function prefixMigration(events){
 const map=[0];for(const event of events){const n=eventNumbers.get(event);if(!Number.isInteger(n))throw Error('Unknown legacy event '+event);map.push(Math.max(map.at(-1),n))}
 return map
}
const oldReplayMap=prefixMigration(oldReplayEvents),v4ReplayMap=prefixMigration(data.previousReplayEvents),legacyReplayMaps=Object.fromEntries(Object.entries(data.legacyReplayEvents||{}).map(([v,events])=>[v,prefixMigration(events)])),replayVersion=data.replayVersion;
const byId=new Map(blocks.map(b=>[b.id,b]));
function excerpt(b){return sources[b.path].split('\n').slice(b.start-1,b.end).join('\n')}


const referenceIndex=new Map(),directionIndex=new Map();
function addDirection(from,to,evidence){if(!from||!to||from.id===to.id)return;for(const [a,b] of [[from,to],[to,from]]){if(!referenceIndex.has(a.id))referenceIndex.set(a.id,new Map());referenceIndex.get(a.id).set(b.id,b)}if(!directionIndex.has(from.id))directionIndex.set(from.id,new Map());directionIndex.get(from.id).set(to.id,evidence)}
function directionBetween(a,b){return {out:directionIndex.get(a.id)?.get(b.id)||null,in:directionIndex.get(b.id)?.get(a.id)||null}}
function related(b){return b?[...(referenceIndex.get(b.id)||new Map()).values()].sort((a,c)=>Number(a.path!==b.path)-Number(c.path!==b.path)||a.number-c.number):[]}
for(const edge of data.edges){const from=byId.get(edge.from),to=byId.get(edge.to);if(!from||!to)throw Error('Invalid static reference');addDirection(from,to,edge.evidence)}


const pyKeywords=new Set('and as assert async await break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return True try while with yield match case'.split(' '));
function highlightPython(s,path=''){let triple=null;return String(s).split('\n').map(line=>{if(!path.endsWith('.py'))return esc(line);let i=0,out='';const add=(v,c='')=>{out+=c?'<span class="'+c+'">'+esc(v)+'</span>':esc(v);i+=v.length};while(i<line.length){const rest=line.slice(i);let m;if(triple){const k=rest.indexOf(triple);if(k<0){add(rest,'string');break}add(rest.slice(0,k+3),'string');triple=null;continue}
 if(rest[0]==='#'){add(rest,'comment');break}
 if((m=rest.match(/^[rRuUbBfF]{0,2}("""|''')/))){const q=m[1],k=rest.indexOf(q,m[0].length);if(k<0){triple=q;add(rest,'string');break}add(rest.slice(0,k+3),'string');continue}
 if((m=rest.match(/^[rRuUbBfF]{0,2}(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/))){add(m[0],'string');continue}
 if((m=rest.match(/^@[\w.]+/))){add(m[0],'annotation');continue}
 if((m=rest.match(/^\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/))){add(m[0],'number');continue}
 if((m=rest.match(/^[A-Za-z_]\w*/))){const v=m[0];add(v,pyKeywords.has(v)?'keyword':/^\s*\(/.test(rest.slice(v.length))?'function':'');continue}add(rest[0])}return out})}

const jsKeywords=new Set('async await break case catch class const continue debugger default delete do else export extends false finally for from function get if import in instanceof let new null of return set static super switch this throw true try typeof undefined var void while with yield'.split(' '));
function highlight(s,path=''){
 if(path.endsWith('.py'))return highlightPython(s,path);
 const yaml=path.endsWith('.yml')||path.endsWith('.yaml'),json=path.endsWith('.json')||path.endsWith('.jsonc')||path.endsWith('.ipynb'),shell=path.endsWith('.sh'),toml=path.endsWith('.toml'),plain=path==='.gitignore'||path.endsWith('.txt')||path==='.env.example';let blockComment=false,template=false,yamlBlockIndent=null;
 return String(s).split('\n').map(line=>{
  if(plain)return line.trimStart().startsWith('#')?'<span class="comment">'+esc(line)+'</span>':esc(line);
  if(yaml){
    const indent=line.match(/^ */)[0].length;
    if(yamlBlockIndent!==null&&(!line.trim()||indent>yamlBlockIndent))return '<span class="string">'+esc(line)+'</span>';
    yamlBlockIndent=null;
    if(line.trimStart().startsWith('#'))return '<span class="comment">'+esc(line)+'</span>';
    const match=line.match(/^(\s*(?:-\s+)?)([\w.-]+)(\s*:)(.*)$/);
    if(match){if(/^\s*[>|][+-]?\s*(?:#.*)?$/.test(match[4]))yamlBlockIndent=indent;
      return esc(match[1])+'<span class="keyword">'+esc(match[2])+'</span>'+esc(match[3])+'<span class="string">'+esc(match[4])+'</span>'}
    return esc(line)
  }
  let i=0,out='';const add=(v,c='')=>{out+=c?'<span class="'+c+'">'+esc(v)+'</span>':esc(v);i+=v.length};
  while(i<line.length){const rest=line.slice(i);let m;
   if(blockComment){let end=rest.indexOf('*/');if(end<0){add(rest,'comment');break}add(rest.slice(0,end+2),'comment');blockComment=false;continue}
   if(template){let end=0;while(end<rest.length&&(rest[end]!=='\x60'||(end>0&&rest[end-1]==='\\')))end++;if(end===rest.length){add(rest,'string');break}add(rest.slice(0,end+1),'string');template=false;continue}
   if((shell||toml)&&rest[0]==='#'){add(rest,'comment');break}
   if(!shell&&!toml&&rest.startsWith('//')){add(rest,'comment');break}
   if(rest.startsWith('/*')){let end=rest.indexOf('*/',2);if(end<0){blockComment=true;add(rest,'comment');break}add(rest.slice(0,end+2),'comment');continue}
   if((m=rest.match(/^(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/))){add(m[0],json&&/^\s*:/.test(rest.slice(m[0].length))?'keyword':'string');continue}
   if(rest[0]==='\x60'){add(rest[0],'string');template=true;continue}
   if((m=rest.match(/^\/(?:\\.|[^/\\\n])+\/[dgimsuvy]*(?=[,;)\]\s]|$)/))&&!json&&/(?:^|[=(:,!&|?;])\s*$/.test(line.slice(0,i))){add(m[0],'string');continue}
   if((m=rest.match(/^-?(?:0[xX][\da-fA-F]+|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/))){add(m[0],'number');continue}
   if((m=rest.match(/^[A-Za-z_$][\w$]*/))){const v=m[0];add(v,(jsKeywords.has(v)||(shell&&/^(if|then|fi|for|do|done|case|esac|export|set|echo|source|function|in|else|elif|local|return)$/.test(v)))?'keyword':/^\s*\(/.test(rest.slice(v.length))?'function':'');continue}
   add(rest[0])
  }return out
 })
}

let connectionEnabled=false,connectionOrigin=null,connectionReturn=null;let trace=null,step=0,inspecting=false,selected=null,activePath=null,tabs=[],scope=null,yaw=0,pitch=0,zoom=1,panX=0,panY=0,drag=null,hits=[],dirty=true,explorerOpen=true;const cv=$('map'),ctx=cv.getContext('2d');
const fileList=$('fileList'),editor=$('editor'),tabbar=$('tabs'),mapPane=$('mapPane');const expandedFolders=new Set();let editorLines=[],lastRendered=null;const lastBlockByFile=new Map();

const historyTag='deep-research-agent-orange-workbench-a99e7569fb06',resumeKey='deep-research-agent.orange-workbench.resume.a99e7569fb06'+(document.documentElement.dataset.projectPreview?"-preview":"");let historyReady=false,restoringHistory=false,historyTimer=null,historyKey=null;
function navKey(){return JSON.stringify([step,selected?.id||null,activePath,scope,inspecting,connectionEnabled,connectionOrigin?.id||null])}
function viewSnapshot(){return {tag:historyTag,replayVersion,step,inspecting,selected:selected?.id||null,activePath,tabs:[...tabs],scope,trace:trace?.id||null,connectionEnabled,connectionOrigin:connectionOrigin?.id||null,connectionReturn:null,connectionOverlay:connectionEnabled,camera:{yaw,pitch,zoom,panX,panY},editorTop:editor.scrollTop||0,editorLeft:editor.scrollLeft||0,filesTop:fileList.scrollTop||0,filesLeft:fileList.scrollLeft||0,explorerOpen,folders:[...expandedFolders],key:navKey()}}
function remember(s){try{localStorage.setItem(resumeKey,JSON.stringify(s))}catch{}}
function writeHistory(push=false){if(!historyReady||restoringHistory)return;const s=viewSnapshot();try{if(push&&historyKey!==s.key){window.history.pushState(s,'');historyKey=s.key}else{const old=window.history.state;if(!old||JSON.stringify(old)!==JSON.stringify(s))window.history.replaceState(s,'');historyKey=s.key}}catch{}remember(s)}
function saveCurrentView(){if(!historyReady||restoringHistory||historyKey!==navKey())return;writeHistory(false)}
function scheduleViewSave(){if(!historyReady||restoringHistory)return;clearTimeout(historyTimer);historyTimer=setTimeout(()=>{historyTimer=null;saveCurrentView()},200)}
function navigateHistory(){if(!historyReady||restoringHistory)return;clearTimeout(historyTimer);historyTimer=null;writeHistory(historyKey!==navKey())}

function migrateReplaySnapshot(s){
 if(!s||s.replayVersion===replayVersion)return s;
 const map=legacyReplayMaps[s.replayVersion]||(s.replayVersion===1?v4ReplayMap:oldReplayMap);
 const oldStep=Math.max(0,Math.min(map.length-1,Math.trunc(Number(s.step)||0)));
 const mapped=map[oldStep];
 const ids=data.legacyIdMap?.[s.replayVersion]||{};const translate=id=>{const v=ids[id]||id;return byId.has(v)?v:null};
 return {...s,replayVersion,step:mapped,selected:translate(s.selected),trace:translate(s.trace),connectionOrigin:translate(s.connectionOrigin),connectionReturn:s.connectionReturn?migrateReplaySnapshot(s.connectionReturn):null};
}
function restoreView(s){if(!s||s.tag!==historyTag)return false;s=migrateReplaySnapshot(s);clearTimeout(historyTimer);historyTimer=null;restoringHistory=true;try{
 step=Math.max(0,Math.min(replay.length,Math.trunc(Number(s.step)||0)));selected=byId.get(s.selected)||null;activePath=paths.includes(s.activePath)?s.activePath:selected?.path||null;tabs=Array.isArray(s.tabs)?[...new Set(s.tabs.filter(p=>paths.includes(p)&&(firstFileStep.get(p)<=step||p===selected?.path)))]:[];if(activePath&&firstFileStep.get(activePath)>step&&selected?.path!==activePath)activePath=null;if(activePath&&!tabs.includes(activePath))tabs.push(activePath);if(selected&&selected.path!==activePath)selected=null;
 scope=groupNames.includes(s.scope)?s.scope:null;if(activePath&&!selected&&!isEmptyIntroducedFile(activePath))selected=preferredBlock(activePath);
 const legacyReturn=s.connectionReturn?.tag===historyTag&&s.connectionReturn.step===step?s.connectionReturn:null;
 connectionEnabled=typeof s.connectionEnabled==='boolean'?s.connectionEnabled:!!s.connectionOrigin;
 connectionOrigin=connectionEnabled?byId.get(s.connectionOrigin)||null:null;connectionReturn=null;
 if(connectionOrigin&&legacyReturn)scope=groupNames.includes(legacyReturn.scope)?legacyReturn.scope:null;
 inspecting=typeof s.inspecting==='boolean'?s.inspecting:!!(selected&&selected.id!==replay[step-1]?.block?.id);
 connectionOrigin=connectionEnabled?replay[step-1]?.block||null:null;
 if(selected){lastBlockByFile.set(selected.path,selected.id);if(!inspecting&&!connectionOrigin&&scope&&scope!==selected.domain)scope=selected.domain}
 else if(!inspecting&&scope&&activePath)scope=domain(activePath);
 trace=byId.get(legacyReturn?.trace||s.trace)||null;if(trace?.id!==(connectionOrigin||selected)?.id)trace=null;
 const c=(connectionEnabled&&!s.connectionOverlay&&legacyReturn?legacyReturn.camera:s.camera)||{},finite=(v,d)=>Number.isFinite(v)?v:d;yaw=finite(c.yaw,0);pitch=Math.max(-1.3,Math.min(1.3,finite(c.pitch,0)));zoom=Math.max(.025,Math.min(80,finite(c.zoom,1)));panX=finite(c.panX,0);panY=finite(c.panY,0);
 explorerOpen=s.explorerOpen!==false;$('explorer').hidden=!explorerOpen;$('explorerSplitter').hidden=!explorerOpen;$('toggleFiles').setAttribute('aria-pressed',String(explorerOpen));expandedFolders.clear();if(Array.isArray(s.folders))for(const f of s.folders)if(typeof f==='string')expandedFolders.add(f);
 renderTabs();renderEditor();renderConnections();renderFiles(true,true);if(s.selected===selected?.id)editor.scrollTop=finite(s.editorTop,0);editor.scrollLeft=finite(s.editorLeft,0);fileList.scrollTop=finite(s.filesTop,0);fileList.scrollLeft=finite(s.filesLeft,0);refresh(false);invalidate();draw();revealSelectedNode();historyKey=navKey();remember(viewSnapshot());return true
 }finally{restoringHistory=false}}
function initializeHistory(){let saved=null;try{if(window.history.state?.tag===historyTag)saved=window.history.state;else{const raw=localStorage.getItem(resumeKey);if(raw)saved=JSON.parse(raw)}}catch{}if(!restoreView(saved))setStep(0);historyReady=true;historyKey=navKey();try{window.history.scrollRestoration='manual'}catch{}writeHistory(false);
 window.addEventListener('popstate',e=>{if(e.state?.tag===historyTag)restoreView(e.state)});
 window.addEventListener('pagehide',saveCurrentView);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')saveCurrentView()});
 editor.addEventListener('scroll',scheduleViewSave,{passive:true});fileList.addEventListener('scroll',scheduleViewSave,{passive:true})}

function visibleBlocks(){return blocks.filter(b=>b.number<=step)}
function invalidate(){dirty=true}
function isEmptyIntroducedFile(path){return !!path&&firstFileStep.get(path)<=step&&!(byPath.get(path)||[]).some(b=>b.number<=step)}
function currentDomain(){return selected?.domain||(activePath?domain(activePath):null)}
// A zero-coordinate ring is a one-step creation marker, not a populated domain.
function creationGroupAt(at,scoped=null){
 const event=replay[at-1];
 if(event?.kind!=='file')return null;
 const primary=domain(event.path);
 return scoped?(primary===scoped?event.path:null):primary
}
function introducedFileInDomain(name){
 const event=replay[step-1];
 return event?.kind==='file'&&domain(event.path)===name?event.path:null
}
function preferredBlock(path){if(isEmptyIntroducedFile(path))return null;const remembered=byId.get(lastBlockByFile.get(path));if(remembered?.path===path&&remembered.number<=step&&(!scope||remembered.domain===scope))return remembered;const list=byPath.get(path)||[],built=list.filter(b=>b.number<=step);if(scope){const scoped=built.find(b=>b.domain===scope);if(scoped)return scoped}return built.find(b=>!['package','import'].includes(b.kind))||built[0]||null}
function syncSelection(b,path,options={}){
 const reading=!!options.inspect&&!options.replay&&!options.rebase;
 inspecting=reading;
 selected=b||null;activePath=path||null;
 if(!reading){
  connectionOrigin=connectionEnabled?replay[step-1]?.block||null:null;
  if(trace&&trace.id!==selected?.id)trace=null;
  if(scope&&selected&&scope!==selected.domain){scope=selected.domain;resetCamera()}
  else if(scope&&!selected&&activePath&&scope!==domain(activePath)){scope=domain(activePath);resetCamera()}
 }
 if(selected)lastBlockByFile.set(selected.path,selected.id);
 tabs=tabs.filter(p=>firstFileStep.get(p)<=step||p===activePath);if(activePath&&!tabs.includes(activePath))tabs.push(activePath);
 renderTabs();renderEditor();renderConnections();renderFiles();invalidate();draw();refresh(false);if(options.reveal!==false)revealSelectedNode();navigateHistory()
}

// Prefer the entire focused domain if it fits, then its file ring, then the marker.
// All coordinates are in actual canvas viewport pixels, excluding the footer.
function focusVerticalBounds(p,rings,h){
 const margin=Math.min(14,h*.1),r=Math.max(0,p.r||0),node={top:p.y-r-8,bottom:p.y+r+8};
 if(node.bottom-node.top>h-2*margin){node.top=p.y;node.bottom=p.y}
 for(const ring of rings){
  if(!ring||!Number.isFinite(ring.r))continue;
  const top=Math.min(node.top,ring.focusTop??(ring.y-ring.r-18)),bottom=Math.max(node.bottom,ring.focusBottom??(ring.y+ring.r+20));
  if(bottom-top<=h-2*margin)return {top,bottom,margin};
 }
 return {...node,margin};
}
function autoFocusDelta(p,w,h,leftEdge=null,vertical=null){
 if(!p||![p.x,p.y,w,h].every(Number.isFinite)||w<40||h<40)return {dx:0,dy:0};
 const margin=Math.min(48,w*.18,h*.18,Math.max(16,(p.r||0)+10));
 const lowX=margin-p.x,highX=w-margin-p.x;
 const v=vertical||{top:p.y,bottom:p.y,margin},lowY=v.margin-v.top,highY=h-v.margin-v.bottom;
 const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
 let dx=clamp(0,lowX,highX),dy=clamp(0,lowY,highY);
 if(Number.isFinite(leftEdge)&&leftEdge+dx>20)dx=clamp(Math.min(dx,12-leftEdge),lowX,highX);
 return {dx,dy};
}
function revealSelectedNode(){
 if((!selected&&!activePath)||!cv.clientWidth||!cv.clientHeight)return;
 draw();
 const p=selected?hits.find(x=>!x.connectionBadge&&x.b?.id===selected.id):hits.find(x=>!x.b&&!x.label&&x.filePath===activePath&&x.newFile)||hits.find(x=>!x.b&&!x.label&&x.filePath===activePath)||hits.find(x=>!x.b&&!x.label&&x.group===(scope?activePath:domain(activePath)));
 if(!p)return;
 const w=cv.clientWidth,h=cv.clientHeight;
 const name=p.b?.domain||p.group||domain(activePath),path=p.b?.path||p.filePath||activePath;
 const domainRing=!scope?hits.find(x=>!x.b&&!x.label&&!x.filePath&&x.group===name):null;
 const fileRing=scope?hits.find(x=>!x.b&&!x.label&&x.group===path):hits.find(x=>!x.b&&!x.label&&x.filePath===path&&x.group===name);
 const vertical=focusVerticalBounds(p,[domainRing,fileRing,p.newFile?p:null],h);
 const {dx,dy}=autoFocusDelta(p,w,h,scope?null:overviewLeftEdge,vertical);
 if(Math.abs(dx)>.001||Math.abs(dy)>.001){panX+=dx;panY+=dy;invalidate();draw()}
}

// Read-only inspection never changes replay, even for legacy callers passing advance=true.
function choose(b){if(!b)return;saveCurrentView();syncSelection(b,b.path,{inspect:true})}
function setStep(n){
 saveCurrentView();trace=null;step=Math.max(0,Math.min(replay.length,Math.trunc(Number(n)||0)));tabs=tabs.filter(p=>firstFileStep.get(p)<=step);
 if(step){const event=replay[step-1];syncSelection(event.block||null,event.path,{replay:true})}else{tabs=[];scope=null;syncSelection(null,null,{replay:true})}
}
function openFile(path,b=null){if(!Object.hasOwn(sources,path)||(!b&&firstFileStep.get(path)>step&&selected?.path!==path&&!connectionSequence().some(x=>x.path===path)))return;saveCurrentView();const target=b||((selected?.path===path)?selected:(connectionOrigin?connectionSequence().find(x=>x.path===path):null)||preferredBlock(path));syncSelection(target,path,{inspect:true})}
function closeAllTabs(){if(!tabs.length)return;saveCurrentView();tabs=[];syncSelection(null,null,{reveal:false})}
$('closeAllTabs').onclick=closeAllTabs;
function renderTabs(){$('closeAllTabs').disabled=tabs.length===0;tabbar.replaceChildren();let activeTab=null;for(const p of tabs){const tab=document.createElement('div');tab.className='tab'+(p===activePath?' active':'');if(p===activePath)activeTab=tab;const button=document.createElement('button');button.textContent=base(p);button.title=p;button.onclick=()=>openFile(p);const close=document.createElement('button');close.className='tabClose';close.textContent='×';close.setAttribute('aria-label','Close '+base(p));close.onclick=()=>{saveCurrentView();tabs=tabs.filter(x=>x!==p);if(activePath===p){const next=tabs.at(-1)||null;syncSelection(next?preferredBlock(next):null,next)}else{renderTabs();refresh();invalidate()}};tab.append(button,close);tabbar.append(tab)}if(activeTab){const reveal=()=>{if(!activeTab.isConnected)return;const a=activeTab.getBoundingClientRect(),v=tabbar.getBoundingClientRect();if(a.left<v.left)tabbar.scrollLeft+=a.left-v.left;else if(a.right>v.right)tabbar.scrollLeft+=a.right-v.right};reveal();requestAnimationFrame(reveal)}}

const editorBuildKey='deep-research-agent.orange-workbench.build-stepwise.v1';
let buildStepwise=true;try{buildStepwise=localStorage.getItem(editorBuildKey)!=='0'}catch{}
function editorLineMask(path,at,preview=null){
 const text=sources[path];if(typeof text!=='string')return new Uint8Array(0);
 const lines=text.split('\n'),mask=new Uint8Array(lines.length),bs=byPath.get(path)||[];
 for(const b of bs){const state=b.number<=at?1:b.id===preview?.id?2:0;if(state)for(let n=b.start-1;n<b.end;n++)mask[n]=state}
 // Keep only original blank separators between visible ranges, never future code or notebook metadata.
 for(let i=0;i<lines.length;){if(mask[i]||lines[i].trim()){i++;continue}const begin=i;while(i<lines.length&&!mask[i]&&!lines[i].trim())i++;
 if(begin>0&&i<lines.length&&mask[begin-1]&&mask[i])mask.fill(mask[begin-1]===1&&mask[i]===1?1:2,begin,i)}
 if(bs.length&&bs.every(b=>b.number<=at))mask.fill(1);
 return mask
}
function builtFileText(path,at=step){if(!Object.hasOwn(sources,path))return '';const mask=editorLineMask(path,at);return sources[path].split('\n').filter((_,i)=>mask[i]===1).join('\n')}
function updateBuildToggle(){const btn=$('buildStepwiseToggle');btn.setAttribute('aria-pressed',String(buildStepwise));btn.title=buildStepwise?'Build stepwise is on: show introduced code only. Click for full source.':'Build stepwise is off: show the full source. Click to hide future code.';const copyBtn=$('copyFile');copyBtn.textContent=buildStepwise?'▣ Built':'▣ File';copyBtn.title=buildStepwise?'Copy introduced code in original source order (excludes future previews)':'Copy entire source file'}
function setBuildStepwise(enabled){buildStepwise=!!enabled;try{localStorage.setItem(editorBuildKey,buildStepwise?'1':'0')}catch{}updateBuildToggle();renderEditor();scheduleViewSave()}
$('buildStepwiseToggle').onclick=()=>setBuildStepwise(!buildStepwise);updateBuildToggle();

const blockCopyIcons={copy:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',copied:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>',failed:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v9m0 4h.01"/></svg>'};
const blockCopyButton=$('inlineBlockCopy'),blockCopyStatus=$('inlineBlockCopyStatus');
let copyBlockId=null,blockCopyGeneration=0,blockCopyTimer=null;
function resetInlineCopy(){blockCopyGeneration++;clearTimeout(blockCopyTimer);blockCopyButton.innerHTML=blockCopyIcons.copy;blockCopyButton.title='Copy highlighted code block';blockCopyButton.setAttribute('aria-label','Copy highlighted code block');blockCopyButton.removeAttribute('data-result');blockCopyStatus.textContent=''}
function positionInlineCopy(){
 const b=selected?.path===activePath?selected:null,first=b?editorLines[b.start-1]:null,last=b?editorLines[b.end-1]:null;
 if(copyBlockId!==(b?.id||null)){copyBlockId=b?.id||null;resetInlineCopy()}
 if(!first||!last||first.hidden||last.hidden){blockCopyButton.hidden=true;return}
 const bounds=editor.getBoundingClientRect(),a=first.getBoundingClientRect(),z=last.getBoundingClientRect(),viewport=$('editorViewport').getBoundingClientRect(),top=Math.max(a.top,bounds.top),bottom=Math.min(z.bottom,bounds.top+editor.clientHeight);
 const iconHeight=Math.min(22,Math.floor(bottom-top-4));if(iconHeight<16||editor.clientWidth<85){blockCopyButton.hidden=true;return}
 blockCopyButton.style.height=iconHeight+'px';blockCopyButton.style.top=(top-viewport.top+4)+'px';blockCopyButton.style.left=(bounds.left-viewport.left+editor.clientWidth-28)+'px';blockCopyButton.hidden=false
}
blockCopyButton.addEventListener('pointerdown',e=>e.stopPropagation());
blockCopyButton.onclick=async e=>{e.stopPropagation();const b=selected?.path===activePath?selected:null;if(!b||blockCopyButton.hidden)return;const generation=++blockCopyGeneration;clearTimeout(blockCopyTimer);let ok=false;try{await navigator.clipboard.writeText(excerpt(b));ok=true}catch{}if(generation!==blockCopyGeneration||copyBlockId!==b.id)return;blockCopyButton.innerHTML=blockCopyIcons[ok?'copied':'failed'];blockCopyButton.setAttribute('data-result',ok?'copied':'failed');blockCopyButton.title=ok?'Copied':'Copy failed';blockCopyButton.setAttribute('aria-label',ok?'Copied highlighted code':'Copy failed');blockCopyStatus.textContent=ok?'Highlighted code copied.':'Unable to copy highlighted code.';blockCopyTimer=setTimeout(resetInlineCopy,1000)};
resetInlineCopy();editor.addEventListener('scroll',positionInlineCopy,{passive:true});new ResizeObserver(positionInlineCopy).observe(editor);

// Indent guides are decorative; never modify the source text or copied ranges.
function sourceIndentWidths(source,path){
 const raw=source.split('\n'),unit=path.endsWith('.py')?4:2;
 const widths=raw.map(line=>{const leading=line.match(/^[ \t]*/)[0];let width=0;for(const c of leading)width+=c==='\t'?4-width%4:1;return Math.floor(width/unit)*unit});
 let previous=0;for(let i=0;i<raw.length;i++){if(raw[i].trim()){previous=widths[i];continue}let j=i+1;while(j<raw.length&&!raw[j].trim())j++;widths[i]=Math.min(previous,j<raw.length?widths[j]:0)}
 return {widths,unit};
}
function renderEditor(){
 if(!activePath){editor.innerHTML='<div class="empty">Select a coordinate, open a file, or press → to start building.</div>';$('editorPath').textContent='';$('editorPath').title='';$('copyBlock').disabled=true;$('copyFile').disabled=true;lastRendered=null;editorLines=[];positionInlineCopy();return}
 const preview=selected?.path===activePath&&selected.number>step?selected:null,mask=editorLineMask(activePath,step,preview);
 const builtCount=(byPath.get(activePath)||[]).filter(b=>b.number<=step).length,totalCount=(byPath.get(activePath)||[]).length;
 $('editorPath').textContent=activePath+(inspecting?' · Read only':'')+(buildStepwise?' · '+builtCount+'/'+totalCount+' blocks built'+(preview?' · Future preview':''):'');
 $('editorPath').title=activePath+(buildStepwise?' — Only introduced blocks in original source order; line numbers are original. Future previews are not built.':' — Full original source');
 if(!selected&&isEmptyIntroducedFile(activePath)){if(lastRendered!==null||!editor.querySelector('.fileCreatedEmpty')){editor.innerHTML='<div class="empty fileCreatedEmpty"><strong>New file created</strong><span class="newFileName">'+esc(base(activePath))+'</span><span>0 code blocks — press Next to add the first block.</span></div>';editorLines=[];lastRendered=null;editor.scrollTop=0;editor.scrollLeft=0}$('copyFile').disabled=true;$('copyBlock').disabled=true;positionInlineCopy();return}
 $('copyFile').disabled=buildStepwise&&!mask.includes(1);$('copyBlock').disabled=!selected||selected.path!==activePath;
 if(lastRendered!==activePath){const lines=highlight(sources[activePath],activePath),indent=sourceIndentWidths(sources[activePath],activePath);editor.innerHTML=lines.map((line,i)=>'<div class="line" data-line="'+(i+1)+'"><span class="gutter">'+(i+1)+'</span><span class="source" style="--indent-width:'+indent.widths[i]+'ch;--indent-step:'+indent.unit+'ch">'+(line||' ')+'</span></div>').join('');editorLines=[...editor.querySelectorAll('.line')];lastRendered=activePath;editor.scrollTop=0;for(const line of editorLines)line.addEventListener('click',()=>{if(line.hidden)return;const n=Number(line.dataset.line),b=(byPath.get(activePath)||[]).find(x=>x.start<=n&&x.end>=n);if(b)choose(b,false)})}
 for(const line of editorLines){const n=Number(line.dataset.line),hide=buildStepwise&&!mask[n-1],isSelected=!!selected&&selected.path===activePath&&n>=selected.start&&n<=selected.end;if(line.hidden!==hide)line.hidden=hide;line.classList.toggle('selected',isSelected);line.classList.toggle('futureLine',isSelected&&selected.number>step)}
 if(selected&&selected.path===activePath){const line=editorLines[selected.start-1];if(line&&!line.hidden)editor.scrollTop=Math.max(0,line.offsetTop-editor.clientHeight*.22)}
 positionInlineCopy();requestAnimationFrame(positionInlineCopy);
}

let activeFileRow=null,explorerRevealToken=0,treeKey=null,treeRows=new Map(),treeFolders=new Map(),lastExplorerPath=null,projectRoot=null;
const ROOT_COLLAPSED='@project-root-collapsed';

let fileDomainBoundaries=false;try{fileDomainBoundaries=localStorage.getItem('deep-research-agent.orange-workbench.file-domain-boundaries')==='1'}catch{}
const fileDomainRuns=[];
function updateFileDomainToggle(){fileList.classList.toggle('showDomainBoundaries',fileDomainBoundaries);$('fileDomainToggle').setAttribute('aria-pressed',String(fileDomainBoundaries))}
function setFileDomainBoundaries(enabled){fileDomainBoundaries=!!enabled;updateFileDomainToggle();try{localStorage.setItem('deep-research-agent.orange-workbench.file-domain-boundaries',fileDomainBoundaries?'1':'0')}catch{}if(activeFileRow)revealActiveFile()}
function createFileDomainRun(host,name,depth){const el=document.createElement('div'),label=document.createElement('div'),color=palette[name];el.className='fileDomainRun';el.style.setProperty('--domain-color',color);el.style.setProperty('--domain-outline',color+'90');el.style.setProperty('--domain-tint',color+'09');label.className='fileDomainLabel';label.textContent=domainTitle(name);label.title='Primary file domain; individual blocks can belong to other domains';label.style.paddingLeft=(21+depth*17)+'px';el.append(label);host.append(el);const run={name,el,rows:[]};fileDomainRuns.push(run);return run}
function updateFileDomainRuns(){for(const run of fileDomainRuns){const hidden=!run.rows.some(row=>!row.hidden);if(run.el.hidden!==hidden)run.el.hidden=hidden}}
$('fileDomainToggle').onclick=()=>setFileDomainBoundaries(!fileDomainBoundaries);updateFileDomainToggle();

function revealActiveFile(){const row=activeFileRow,token=++explorerRevealToken;if(!row||!explorerOpen)return;requestAnimationFrame(()=>{if(token!==explorerRevealToken||row!==activeFileRow||!explorerOpen||!row.getClientRects().length)return;const bounds=fileList.getBoundingClientRect(),r=row.getBoundingClientRect();if(r.top<bounds.top+4)fileList.scrollTop+=r.top-bounds.top-4;else if(r.bottom>bounds.bottom-4)fileList.scrollTop+=r.bottom-bounds.bottom+4;const label=row.querySelector('.fileLabel');if(label){const l=label.getBoundingClientRect();if(l.left<bounds.left+4)fileList.scrollLeft+=l.left-bounds.left-8;else if(l.right>bounds.right-4){const delta=Math.min(l.right-bounds.right+8,Math.max(0,l.left-bounds.left-8));if(delta>0)fileList.scrollLeft+=delta}}})}
function renderFiles(reveal=true,restoreFolders=false){const q=$('fileSearch').value.toLowerCase().trim(),list=paths,key='complete-tree',changed=activePath!==lastExplorerPath;
if(key!==treeKey){treeKey=key;const tree={};for(const p of list){let node=tree;const parts=p.split('/');for(const name of parts.slice(0,-1)){node[name]??={};node=node[name]}node[parts.at(-1)]=p}
const top=fileList.scrollTop,left=fileList.scrollLeft;treeRows=new Map();treeFolders=new Map();activeFileRow=null;fileDomainRuns.length=0;fileList.replaceChildren();
function folderSummary(name,depth,isRoot=false){
 const sum=document.createElement('summary');sum.className='treeFolderSummary'+(isRoot?' projectRootSummary':'');sum.style.paddingLeft=(8+depth*17)+'px';
 const caret=document.createElement('span'),icon=document.createElement('span'),label=document.createElement('span');caret.className='treeChevron';icon.className='treeFolderIcon';label.className='treeFolderLabel';caret.setAttribute('aria-hidden','true');icon.setAttribute('aria-hidden','true');label.textContent=name;sum.title=name;sum.append(caret,icon,label);return sum
}
function childrenHost(depth){const host=document.createElement('div');host.className='treeChildren';host.style.setProperty('--guide-x',(13+depth*17)+'px');return host}
function walk(node,host,depth,parent=''){
 let run=null;
 for(const [name,value] of Object.entries(node).sort(([a,x],[b,y])=>Number(typeof x==='string')-Number(typeof y==='string')||a.localeCompare(b))){
  if(typeof value==='string'){
   const nameOfDomain=domain(value);if(!run||run.name!==nameOfDomain)run=createFileDomainRun(host,nameOfDomain,depth);
   const row=document.createElement('button');row.className='file';row.style.paddingLeft=(21+depth*17)+'px';row.dataset.depth=String(depth);
   const layer=fileLayers.get(value)||'Other';row.style.setProperty('--file-layer-color',layerPalette[layer]||layerPalette.Other);
   const icon=document.createElement('span');icon.className='treeFileIcon';icon.setAttribute('aria-hidden','true');
   const label=document.createElement('span');label.className='fileLabel';label.textContent=name;row.append(icon,label);
   if(fileDomains(value).length>1){const mark=document.createElement('span');mark.className='multiDomainMark';mark.title='Multiple functional domains: '+fileDomains(value).map(domainTitle).join(', ');for(const d of fileDomains(value)){const dot=document.createElement('i');dot.style.background=palette[d];mark.append(dot)}row.append(mark)}
   row.title=value+' · '+layer+' · Domains: '+fileDomains(value).map(domainTitle).join(', ');row.onclick=()=>openFile(value);treeRows.set(value,row);run.rows.push(row);run.el.append(row)
  }else{
   run=null;const d=document.createElement('details'),full=parent+name+'/';d.className='treeFolder';d.dataset.path=full;
   d.open=!!q||(!expandedFolders.has('!'+full)&&(depth<3||expandedFolders.has(full)||!!activePath&&activePath.startsWith(full)));
   treeFolders.set(full,d);
   d.addEventListener('toggle',()=>{if(treeFolders.get(full)!==d)return;if(d.open){expandedFolders.add(full);expandedFolders.delete('!'+full)}else{expandedFolders.delete(full);expandedFolders.add('!'+full)}scheduleViewSave()});
   const child=childrenHost(depth);d.append(folderSummary(name,depth),child);walk(value,child,depth+1,full);host.append(d)
  }
 }
}
projectRoot=document.createElement('details');projectRoot.className='projectRoot';projectRoot.open=!!q||!expandedFolders.has(ROOT_COLLAPSED);
const rootBody=childrenHost(0);projectRoot.append(folderSummary('deep-research-agent',0,true),rootBody);fileList.append(projectRoot);walk(tree,rootBody,1);
const root=projectRoot;root.addEventListener('toggle',()=>{if(projectRoot!==root)return;if(root.open)expandedFolders.delete(ROOT_COLLAPSED);else expandedFolders.add(ROOT_COLLAPSED);scheduleViewSave()});
fileList.scrollTop=top;fileList.scrollLeft=left}
const visibleFolders=new Set();let introduced=0,shown=0;
for(const [path,row] of treeRows){const built=firstFileStep.get(path)<=step,isPreview=!built&&path===activePath,show=(built||isPreview)&&(!q||path.toLowerCase().includes(q)||path===activePath);if(built)introduced++;if(row.hidden===show)row.hidden=!show;row.classList.toggle('futureFile',isPreview);const label=row.querySelector('.fileLabel');if(label){const text=base(path)+(isPreview?' [future]':'');if(label.textContent!==text)label.textContent=text}if(show){shown++;const parts=path.split('/');for(let i=1;i<parts.length;i++)visibleFolders.add(parts.slice(0,i).join('/')+'/')}}
updateFileDomainRuns();
for(const [prefix,d] of treeFolders){const show=visibleFolders.has(prefix);if(d.hidden===show)d.hidden=!show;if(show&&q&&!d.open)d.open=true}
$('fileProgress').textContent=introduced+' / '+paths.length+' files introduced';$('fileEmpty').hidden=shown!==0;$('fileEmpty').textContent=q?'No introduced files match your search.':'Files appear at their dedicated creation step.';
if(restoreFolders){if(projectRoot)projectRoot.open=!!q||!expandedFolders.has(ROOT_COLLAPSED);for(const [prefix,d] of treeFolders)d.open=!!q||(!expandedFolders.has('!'+prefix)&&(prefix.split('/').filter(Boolean).length<=2||expandedFolders.has(prefix)||!!activePath&&activePath.startsWith(prefix)))}
if(projectRoot&&(q||(changed&&!restoreFolders&&activePath))&&!projectRoot.open)projectRoot.open=true;
const next=treeRows.get(activePath)||null;if(activeFileRow!==next){if(activeFileRow){activeFileRow.classList.remove('active');activeFileRow.removeAttribute('aria-current')}activeFileRow=next;if(next){next.classList.add('active');next.setAttribute('aria-current','true')}}
if((changed&&!restoreFolders)&&activePath){for(const [prefix,d] of treeFolders){if(activePath.startsWith(prefix)&&!d.open){d.open=true;expandedFolders.add(prefix);expandedFolders.delete('!'+prefix)}}}
lastExplorerPath=activePath;if(reveal&&(changed||restoreFolders))revealActiveFile()}
function renderConnections(){
 const el=$('connections'),pane=el.closest('details');el.replaceChildren();if(!selected&&!connectionOrigin)return;
 const active=connectionEnabled,rows=active?connectionSequence().slice(1):evidencedConnections(selected);
 if(!rows.length){el.textContent='No direct source references with recorded evidence.';return}
 for(let i=0;i<rows.length;i++){const b=rows[i],btn=document.createElement('button'),d=directionBetween(connectionOrigin||selected,b),future=b.number>step,otherScope=!!scope&&b.domain!==scope;
  btn.textContent=(active?(i+1)+' · ':'')+base(b.path)+' · '+b.name+' · L'+b.start+(future?' [future · read only]':otherScope?' [outside current domain]':'');
  if(future)btn.classList.add('futureLink');if(active)btn.classList.toggle('activeConnection',b.id===selected?.id);
  btn.title=[d.out,d.in].filter(Boolean).join(' | ')||'Recorded source reference';btn.onclick=()=>choose(b,false);el.append(btn)
 }
}

function evidencedConnections(origin){return origin?related(origin).filter(b=>{const d=directionBetween(origin,b);return !!(d.out||d.in)}):[]}
function connectionSequence(){return connectionOrigin?[connectionOrigin,...evidencedConnections(connectionOrigin)]:[]}
function enterConnectionMode(){
 if(connectionEnabled)return;saveCurrentView();connectionEnabled=true;connectionOrigin=replay[step-1]?.block||null;connectionReturn=null;
 renderConnections();renderEditor();invalidate();draw();refresh(false);navigateHistory()
}
function exitConnectionMode(){
 if(!connectionEnabled)return;saveCurrentView();const origin=connectionOrigin;
 connectionEnabled=false;connectionOrigin=null;connectionReturn=null;
 if(origin&&selected?.id!==origin.id){syncSelection(origin,origin.path,{reveal:false,rebase:true});return}
 renderConnections();renderEditor();invalidate();draw();refresh(false);navigateHistory()
}
function updateConnectionControls(){
 const toggle=$('connectionToggle');toggle.setAttribute('aria-pressed',String(connectionEnabled));toggle.disabled=false;
 const count=connectionSequence().length;
 toggle.title=connectionEnabled?(count?String(count-1)+' direct links · Click numbers to read; Next/Previous still build':'Connections on · No coordinate at this step'):'Show direct connections on the current map';
 $('connectionLegend').hidden=!connectionEnabled;
 $('stepNo').disabled=false;$('restart').disabled=false
}
$('connectionToggle').onclick=()=>connectionEnabled?exitConnectionMode():enterConnectionMode();

const domainToggle=$('domainToggle');
function updateDomainToggle(){const name=currentDomain();domainToggle.textContent=scope?'Show all domains':'Show selected domain';domainToggle.disabled=!scope&&!name;domainToggle.setAttribute('aria-pressed',String(!!scope));domainToggle.title=scope?'Return to all domains':name?'Isolate '+domainTitle(name)+' without advancing replay':'Select a code block first'}
function switchDomain(name){if((name||null)===scope)return;if(name&&!groupNames.includes(name))return;const target=name?(selected?.domain===name?selected:replay.slice(0,step).filter(e=>e.block?.domain===name).at(-1)?.block):null;const file=name&&introducedFileInDomain(name);if(name&&!target&&!file){updateDomainToggle();return}saveCurrentView();trace=null;scope=name||null;resetCamera();if(name&&file&&activePath===file&&!selected){syncSelection(null,file,{rebase:true})}else if(target){syncSelection(target,target.path,{rebase:true})}else if(name&&file){syncSelection(null,file,{rebase:true})}else{invalidate();draw();refresh(false);revealSelectedNode();navigateHistory()}}
domainToggle.onclick=()=>switchDomain(scope?null:currentDomain());
function updateDomainChip(){
 const name=connectionOrigin?.domain||scope||currentDomain(),chip=$('domainChip'),color=palette[name],description=domainDescriptions[name];
 if(!name||!color||!description){chip.hidden=true;return}
 const label=domainTitle(name)+' · '+description;
 if(chip.textContent!==label){chip.textContent=label;chip.title=label;chip.style.setProperty('--domain-chip-color',color);chip.style.setProperty('--domain-chip-border',color+'70');chip.style.setProperty('--domain-chip-bg',color+'12')}
 chip.hidden=false;
}
function refresh(record=true){$('stepNo').value=step;$('stepNo').title=step?domainTitle(replay[step-1].phase):'Not started';$('total').textContent='/ '+replay.length;$('prev').disabled=step===0;$('next').disabled=step===replay.length;$('status').textContent=blocks.filter(b=>b.number<=step).length+' / '+blocks.length+' code blocks';$('selection').textContent=selected?base(selected.path)+' · '+selected.name+' · L'+selected.start+'–'+selected.end+(selected.number>step?' [future]':''):activePath?base(activePath)+(isEmptyIntroducedFile(activePath)?' · New file created · 0 blocks':' · File selected'):'No block selected';$('traceClear').hidden=!trace;$('progress').style.width=(100*step/Math.max(1,replay.length))+'%';$('scopeLabel').textContent=(scope?domainTitle(scope):'All domains')+(connectionEnabled?' · Connections':'');updateDomainToggle();updateConnectionControls();updateDomainChip();updateOverviewToggle();updateOrangeControls();if(record)navigateHistory()}
function resize(){const d=Math.min(devicePixelRatio||1,2);cv.width=Math.round(cv.clientWidth*d);cv.height=Math.round(cv.clientHeight*d);ctx.setTransform(d,0,0,d,0,0);invalidate()}

function nodeType(b){if(b.kind==='type'){const match=excerpt(b).match(/\b(class|interface|enum|record)\s+[\w$]+/);return match?match[1][0].toUpperCase()+match[1].slice(1):'Type'}return ({method:'Function / method',field:'Field',package:'Package',import:'Imports',sql:'SQL',markup:'Template',config:'Config',initializer:'Initializer',declaration:'Declaration'})[b.kind]||'Code block'}
function fitNodeLabelText(text,budget,middle=false){
 if(budget<=0)return '';
 if(ctx.measureText(text).width<=budget)return text;
 const ellipsis='…';if(ctx.measureText(ellipsis).width>budget)return '';
 let chars=Array.from(text);
 while(chars.length){const n=chars.length,part=middle?chars.slice(0,Math.ceil(n/2)).join('')+ellipsis+chars.slice(Math.ceil(n/2)).join(''):chars.join('').trimEnd()+ellipsis;
  if(ctx.measureText(part).width<=budget)return part;
  if(middle)chars.splice(Math.floor((n-1)/2),1);else chars.pop()
 }
 return ellipsis
}
function nodeLabelParts(b,w){
 const type=nodeType(b),future=b.number>step?' [future]':'',prefix=type+future+' · ',filename=base(b.path);
 let comment=String(b.comment||'Source code block.').replace(/\s+/g,' ').trim();const sentence=comment.match(/^.*?[.!?](?=\s|$)/);if(sentence)comment=sentence[0];
 const maxWidth=Math.min(w-12,640),inner=Math.max(0,maxWidth-16);
 ctx.font='11px system-ui';const naturalFileWidth=ctx.measureText(filename).width,minimumFileWidth=Math.min(naturalFileWidth,Math.max(24,inner*.45));
 ctx.font='600 11px system-ui';const fittedPrefix=fitNodeLabelText(prefix,Math.max(0,inner-minimumFileWidth)),typeWidth=ctx.measureText(fittedPrefix).width;
 ctx.font='11px system-ui';const remaining=Math.max(0,inner-typeWidth),sep=' · ',sepWidth=ctx.measureText(sep).width;
 // Reserve the filename first. Shorten the comment before shortening the filename.
 let file=fitNodeLabelText(filename,remaining,true),fileWidth=ctx.measureText(file).width;
 const note=fitNodeLabelText(comment,Math.max(0,remaining-fileWidth-sepWidth));
 if(!note){return {prefix:fittedPrefix,comment:'',suffix:file,typeWidth,noteWidth:0,width:Math.min(maxWidth,Math.ceil(typeWidth+fileWidth+16))}}
 const suffix=sep+file,noteWidth=ctx.measureText(note).width;
 return {prefix:fittedPrefix,comment:note,suffix,typeWidth,noteWidth,width:Math.min(maxWidth,Math.ceil(typeWidth+noteWidth+ctx.measureText(suffix).width+16))}
}
function drawNodeLabel(p,w,h){
 if(!p?.b||p.x<0||p.x>w||p.y<0||p.y>h||w<75||h<30)return;
 const b=p.b;ctx.save();ctx.globalAlpha=1;
 const label=nodeLabelParts(b,w),tw=label.width,th=24,gap=p.r+9;
 let x=p.x+gap;if(x+tw>w-6)x=p.x-gap-tw;x=Math.max(6,Math.min(w-tw-6,x));
 let y=p.y-th/2;if(x<p.x+p.r&&x+tw>p.x-p.r)y=p.y-th-p.r-8;y=Math.max(4,Math.min(h-th-4,y));
 ctx.fillStyle='#080809';ctx.fillRect(x,y,tw,th);ctx.strokeStyle='#5a5c61';ctx.lineWidth=.8;ctx.strokeRect(x+.5,y+.5,tw-1,th-1);ctx.beginPath();ctx.rect(x+3,y+1,tw-6,th-2);ctx.clip();ctx.textAlign='left';ctx.textBaseline='middle';
 ctx.font='600 11px system-ui';ctx.fillStyle=b.number>step?'#9da0a7':'#8eafff';ctx.fillText(label.prefix,x+8,y+th/2);
 ctx.font='11px system-ui';ctx.fillStyle='#e1e1e1';ctx.fillText(label.comment,x+8+label.typeWidth,y+th/2);
 const separator=label.suffix.startsWith(' · ')?' · ':'',filename=label.suffix.slice(separator.length),suffixX=x+8+label.typeWidth+label.noteWidth;
 ctx.fillStyle='#e1e1e1';if(separator)ctx.fillText(separator,suffixX,y+th/2);
 ctx.fillStyle='#ffd54f';ctx.fillText(filename,suffixX+ctx.measureText(separator).width,y+th/2);ctx.restore()
}


// Connection layout is independent of the replay layout and stable across inspection.
function drawConnectionNode(p,pinned=false){const b=p.b,ink=b.number>step?'#73777f':palette[b.domain],r=p.r;ctx.save();ctx.setLineDash([]);ctx.fillStyle=ink+'35';ctx.strokeStyle=ink;ctx.lineWidth=1.3;ctx.beginPath();if(b.kind==='method')ctx.arc(p.x,p.y,r,0,Math.PI*2);else if(b.kind==='type'){ctx.moveTo(p.x,p.y-r);ctx.lineTo(p.x+r,p.y);ctx.lineTo(p.x,p.y+r);ctx.lineTo(p.x-r,p.y);ctx.closePath()}else ctx.rect(p.x-r*.8,p.y-r*.8,r*1.6,r*1.6);ctx.fill();ctx.stroke();if(b.kind==='method'){ctx.beginPath();ctx.arc(p.x,p.y,Math.max(1,r*.32),0,Math.PI*2);ctx.fillStyle=ink;ctx.fill()}if(pinned||b.id===selected?.id){ctx.beginPath();ctx.arc(p.x,p.y,r+4,0,Math.PI*2);ctx.strokeStyle=b.id===selected?.id?'#e2e5eb':ink;ctx.lineWidth=1.5;ctx.stroke()}ctx.restore();hits.push({...p,r:Math.max(6,r+2)})}
function drawConnectionArrow(x,y,dx,dy){const size=7;ctx.beginPath();ctx.moveTo(x-dx*size-dy*size*.56,y-dy*size+dx*size*.56);ctx.lineTo(x,y);ctx.lineTo(x-dx*size+dy*size*.56,y-dy*size-dx*size*.56);ctx.stroke()}
function drawConnectionEdge(origin,p){const dx=p.x-origin.x,dy=p.y-origin.y,d=Math.hypot(dx,dy);if(d<origin.r+p.r+12)return;const ux=dx/d,uy=dy/d,sx=origin.x+ux*(origin.r+6),sy=origin.y+uy*(origin.r+6),ex=p.x-ux*(p.r+5),ey=p.y-uy*(p.r+5),direction=directionBetween(origin.b,p.b),future=p.b.number>step,focus=p.b.id===selected?.id;ctx.save();ctx.strokeStyle=future?'#858991':focus?palette[p.b.domain]:'#9095a0';ctx.globalAlpha=focus?1:.65;ctx.lineWidth=focus?1.5:1;ctx.lineCap='round';ctx.setLineDash(future?[1,5]:[2,5]);ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(ex,ey);ctx.stroke();ctx.setLineDash([]);if(direction.out)drawConnectionArrow(ex,ey,ux,uy);if(direction.in)drawConnectionArrow(sx,sy,-ux,-uy);ctx.restore()}
// The overlay uses existing node positions, never a separate connection layout.
function connectionBadgeLayout(nodes,seq,w,h){
 const byNode=new Map(nodes.filter(p=>p.b&&!p.connectionBadge).map(p=>[p.b.id,p])),badges=[];
 for(let i=0;i<seq.length;i++){
  const p=byNode.get(seq[i].id);if(!p||p.x<0||p.x>w||p.y<0||p.y>h)continue;
  const hw=Math.max(9,String(i).length*4+5),hh=9,baseY=p.y-p.r-15;
  let placed=null;
  for(let row=0;row<10&&!placed;row++)for(const offset of [0,-22,22,-44,44,-66,66]){
   const x=Math.max(hw+3,Math.min(w-hw-3,p.x+offset)),y=baseY-row*20;
   if(y<hh+3||y>h-hh-3)continue;
   if(badges.some(b=>Math.abs(b.x-x)<b.halfWidth+hw+3&&Math.abs(b.y-y)<b.halfHeight+hh+3))continue;
   if(nodes.some(n=>n.b&&!n.connectionBadge&&Math.abs(n.x-x)<hw+n.r+1&&Math.abs(n.y-y)<hh+n.r+1))continue;
   placed={x,y,halfWidth:hw,halfHeight:hh,number:i,b:seq[i],node:p,label:true,connectionBadge:true,r:0};break;
  }
  // For dense rings, allow an in-viewport badge beside/below the node if above is full.
  if(!placed){for(let row=0;row<12&&!placed;row++)for(const offset of [0,22,-22,44,-44,66,-66,88,-88]){
   const x=Math.max(hw+3,Math.min(w-hw-3,p.x+offset)),y=Math.min(h-hh-3,p.y+p.r+15+row*20);
   if(y<hh+3||badges.some(b=>Math.abs(b.x-x)<b.halfWidth+hw+3&&Math.abs(b.y-y)<b.halfHeight+hh+3))continue;
   if(nodes.some(n=>n.b&&!n.connectionBadge&&Math.abs(n.x-x)<hw+n.r+1&&Math.abs(n.y-y)<hh+n.r+1))continue;
   placed={x,y,halfWidth:hw,halfHeight:hh,number:i,b:seq[i],node:p,label:true,connectionBadge:true,r:0};break;
  }}
  if(placed)badges.push(placed);
 }
 return badges;
}
function drawConnectionOverlay(w,h){
 if(!connectionOrigin)return;
 const seq=connectionSequence(),nodes=hits.filter(p=>p.b&&!p.connectionBadge),origin=nodes.find(p=>p.b.id===connectionOrigin.id);
 if(!origin)return;
 // Draw only recorded direct references, including cross-file and cross-domain targets.
 const map=new Map(nodes.map(p=>[p.b.id,p]));
 for(const b of seq.slice(1)){
  const p=map.get(b.id);if(!p)continue;
  const dx=p.x-origin.x,dy=p.y-origin.y,d=Math.hypot(dx,dy);
  const ux=d?dx/d:1,uy=d?dy/d:0,dir=directionBetween(origin.b,b),focus=b.id===selected?.id;
  const close=d<origin.r+p.r+12;
  const sx=origin.x+ux*(close?0:origin.r+3),sy=origin.y+uy*(close?0:origin.r+3);
  const ex=p.x-ux*(close?0:p.r+3),ey=p.y-uy*(close?0:p.r+3);
  ctx.save();ctx.globalAlpha=focus?1:.82;ctx.strokeStyle=focus?'#e3eaff':'#a7b9e5';ctx.fillStyle=ctx.strokeStyle;ctx.lineWidth=focus?1.9:1.3;ctx.lineCap='round';ctx.setLineDash([5,4]);ctx.beginPath();ctx.moveTo(sx,sy);
  if(close){const bend=Math.max(18,origin.r+p.r+8);ctx.quadraticCurveTo((sx+ex)/2-uy*bend,(sy+ey)/2+ux*bend,ex,ey)}else ctx.lineTo(ex,ey);
  ctx.stroke();ctx.setLineDash([]);if(!close){if(dir.out)drawConnectionArrow(ex,ey,ux,uy);if(dir.in)drawConnectionArrow(sx,sy,-ux,-uy)}ctx.restore();
 }
 const badges=connectionBadgeLayout(nodes,seq,w,h);
 for(const badge of badges){
  const {x,y,halfWidth:hw,halfHeight:hh,node:p,number}=badge,focus=badge.b.id===selected?.id;
  ctx.save();ctx.globalAlpha=1;ctx.setLineDash([]);ctx.strokeStyle='#a7b9e5';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(p.x,p.y-p.r);ctx.lineTo(x,y+hh);ctx.stroke();
  ctx.fillStyle=focus?'#496395':'#242d40';ctx.strokeStyle=number===0?'#ffd54f':'#a7b9e5';ctx.lineWidth=1;
  ctx.fillRect(x-hw,y-hh,hw*2,hh*2);ctx.strokeRect(x-hw+.5,y-hh+.5,hw*2-1,hh*2-1);
  ctx.font='600 11px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=number===0?'#ffd54f':'#f2f4ff';ctx.fillText(String(number),x,y+.5);ctx.restore();hits.push(badge);
 }
}
function connectionMapSelection(){return connectionEnabled?connectionOrigin:(inspecting?replay[step-1]?.block||null:selected)}

function wrapMapLabel(text,maxWidth,measure=t=>ctx.measureText(t).width){
 const lines=[];let line='';
 for(const word of String(text).split(/\s+/).filter(Boolean)){
  if(line&&measure(line+' '+word)<=maxWidth){line+=' '+word;continue}
  if(line){lines.push(line);line=''}
  if(measure(word)<=maxWidth){line=word;continue}
  // Long file names may need a character break, but the original glyph widths remain intact.
  for(const char of word){if(line&&measure(line+char)>maxWidth){lines.push(line);line=''}line+=char}
 }
 if(line)lines.push(line);return lines
}
function mapLabelLayout(groups,w,h,scoped){
 const cols=Math.max(1,Math.min(groups.length,Math.floor(w/184)||1));
 const rows=Math.max(1,Math.ceil(groups.length/cols)),cw=Math.max(184,w/cols),radius=Math.min(50,cw*.28);
 ctx.font='600 12px system-ui';
 const titles=groups.map(g=>wrapMapLabel(scoped?base(g):domainTitle(g),cw-24));
 const topSpaces=Array.from({length:rows},(_,row)=>24+15*Math.max(1,...titles.slice(row*cols,(row+1)*cols).map(t=>t.length))+(scoped?14:0));
 const natural=topSpaces.map(v=>v+2*radius+30);
 const rowHeights=natural.map(v=>Math.max(174,Math.ceil(h/rows),v));
 let top=0;const rowTops=rowHeights.map(v=>{const p=top;top+=v;return p});
 const rowCenters=rowTops.map((p,row)=>p+topSpaces[row]+radius+(rowHeights[row]-natural[row])/2);
 return {cols,cw,titles,rowHeights,rowTops,rowCenters,radius,height:top}
}
function drawWrappedMapLabel(lines,x,bottom,color){
 ctx.font='600 12px system-ui';ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillStyle=color;
 const lineHeight=15;
 for(let j=0;j<lines.length;j++)ctx.fillText(lines[j],x,bottom-(lines.length-1-j)*lineHeight);
 return {x,y:bottom-(lines.length-1)*lineHeight/2-4,halfWidth:Math.max(...lines.map(t=>ctx.measureText(t).width),0)/2+6,halfHeight:lines.length*lineHeight/2+3}
}

// All-domains view: grow incomplete domains around real file rings, collapse on completion.
// World-space layout is independent of camera zoom and recomputed from replay state alone.
const overviewSections=data.sections;
const overviewExpandKey='deep-research-agent.orange-workbench.auto-expand-domain';
let autoExpandDomain=true;try{autoExpandDomain=localStorage.getItem(overviewExpandKey)!=='0'}catch{}
function updateOverviewToggle(){const btn=$('autoExpandDomainToggle');btn.hidden=!!scope;btn.disabled=false;btn.setAttribute('aria-pressed',String(autoExpandDomain));btn.title=autoExpandDomain?'On: expand only the domain being built; minimize it on leaving or completion.':'Off: keep domains compact; still show the new-file marker.'}
function setAutoExpandDomain(value){autoExpandDomain=!!value;try{localStorage.setItem(overviewExpandKey,autoExpandDomain?'1':'0')}catch{}updateOverviewToggle();invalidate();draw();revealSelectedNode();scheduleViewSave()}
$('autoExpandDomainToggle').onclick=()=>setAutoExpandDomain(!autoExpandDomain);
function overviewFileLayout(path,items,empty){
 ctx.font='11px system-ui';
 const lines=wrapMapLabel(base(path),144);
 const n=items.length,cols=Math.max(1,Math.ceil(Math.sqrt(n))),rows=Math.max(1,Math.ceil(n/cols));
 const points=items.map((b,i)=>{const row=Math.floor(i/cols),rowCount=Math.min(cols,n-row*cols);return {b,x:(i%cols-(rowCount-1)/2)*23,y:(row-(rows-1)/2)*23}});
 const r=Math.max(27,...points.map(p=>Math.hypot(p.x,p.y)+14));
 const titleHeight=lines.length*13+9;
 const halfW=Math.max(r+9,...lines.map(t=>ctx.measureText(t).width/2+8),48);
 return {path,items,empty,points,r,lines,titleHeight,halfW,top:r+titleHeight,bottom:r+23};
}
function nestOverviewFiles(files){
 if(!files.length)return {r:105,files:[]};
 // Choose the rectangular grid whose complete file footprints fit the smallest enclosing circle.
 const cellW=2*Math.max(...files.map(f=>f.halfW))+12,cellH=Math.max(...files.map(f=>f.top+f.bottom))+12;
 let best=null;
 for(let cols=1;cols<=files.length;cols++){
  const rows=Math.ceil(files.length/cols),top=Math.max(...files.map(f=>f.top)),bottom=Math.max(...files.map(f=>f.bottom));
  const height=Math.max(cellH,top+bottom+12);
  const placed=files.map((f,i)=>{const row=Math.floor(i/cols),count=Math.min(cols,files.length-row*cols);return {...f,x:(i%cols-(count-1)/2)*cellW,y:(row-(rows-1)/2)*height+(top-bottom)/2}});
  const r=Math.max(105,...placed.map(f=>Math.hypot(Math.abs(f.x)+f.halfW,Math.max(Math.abs(f.y-f.top),Math.abs(f.y+f.bottom)))+16));
  if(!best||r<best.r)best={r,files:placed};
 }
 return best;
}
function overviewLayout(w,h,visible,at,creation,expand=autoExpandDomain){
 const visibleIds=new Set(visible.map(b=>b.id)),event=replay[at-1],groups=[];
 const activeDomain=event?.kind==='block'?event.block.domain:event?.kind==='file'?domain(event.path):null;
 for(const name of groupNames){
  const all=blocks.filter(b=>b.domain===name),items=all.filter(b=>visibleIds.has(b.id));
  const built=all.filter(b=>b.number<=at).length,complete=all.length>0&&built===all.length;
  const creating=creation===name&&event?.kind==='file'?event.path:null;
  if(!items.length&&!creating)continue;
  const first=Math.min(...all.map(b=>b.number),...paths.filter(p=>domain(p)===name).map(p=>firstFileStep.get(p)||Infinity));
  const filesByPath=new Map();
  for(const b of items){if(!filesByPath.has(b.path))filesByPath.set(b.path,[]);filesByPath.get(b.path).push(b)}
  if(creating&&!filesByPath.has(creating))filesByPath.set(creating,[]);
  const files=[...filesByPath].sort((a,b)=>(firstFileStep.get(a[0])||0)-(firstFileStep.get(b[0])||0)).map(([p,bs])=>overviewFileLayout(p,bs,p===creating&&!bs.length));
  // Completion is based on the last actual block in this domain, not a phase boundary.
  // A dedicated file-creation step must still expose its empty file ring.
  const expanded=!!expand&&name===activeDomain&&(!complete||!!creating);
  const nested=expanded?nestOverviewFiles(files):{r:50,files:[]};
  // Compact mode preserves the domain radius, but still shows a separate empty file ring on the creation event.
  const creationMarker=creating&&!expanded?{...overviewFileLayout(creating,[],true),x:0,y:0}:null;
  if(creationMarker)creationMarker.y=nested.r+34+creationMarker.top;
  ctx.font='600 12px system-ui';
  const title=wrapMapLabel(domainTitle(name),Math.max(144,Math.min(220,nested.r*2)));
  const labelTop=title.length*15+12;
  const labelHalf=Math.max(...title.map(t=>ctx.measureText(t).width/2+6),65);
  const markerEnvelope=creationMarker?Math.hypot(creationMarker.halfW,creationMarker.y+creationMarker.bottom+8):0;
  const envelope=Math.max(Math.hypot(labelHalf,nested.r+labelTop),Math.hypot(78,nested.r+26),nested.r+8,markerEnvelope);
  groups.push({name,first,items,built,total:all.length,complete,creating,expanded,...nested,title,envelope,creationMarker});
 }
 // Keep domain membership and ordering fixed by architectural section, not replay order.
 const byName=new Map(groups.map(g=>[g.name,g]));
 const width=Math.max(w-24,260,...groups.map(g=>g.envelope*2+24)),gap=16,sections=[];
 let top=22;
 for(const [title,names] of overviewSections){
  const items=names.map(n=>byName.get(n)).filter(Boolean);if(!items.length)continue;
  const rows=[];let row=[],used=0;
  for(const g of items){const size=g.envelope*2;if(row.length&&(row.length>=5||used+gap+size>width)){rows.push(row);row=[];used=0}used+=(row.length?gap:0)+size;row.push(g)}
  if(row.length)rows.push(row);
  const section={title,x:12,y:top+14,width,rows:[]};sections.push(section);
  top+=44;
  for(const row of rows){const rh=2*Math.max(...row.map(g=>g.envelope));let left=12;for(const g of row){g.x=left+g.envelope;g.y=top+rh/2;g.section=title;left+=g.envelope*2+gap}section.rows.push(row.map(g=>g.name));top+=rh+gap}
  top+=14;
 }
 return {groups:sections.flatMap(section=>section.rows.flatMap(row=>row.map(n=>byName.get(n)))),sections,width,height:top,activeDomain};
}

function drawOverviewRing(x,y,r,ink,outer=false){
 ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=ink+(outer?'08':'06');ctx.fill();ctx.strokeStyle=ink+(outer?'a0':'bd');ctx.lineWidth=outer?1.2:1;ctx.setLineDash([]);ctx.stroke();
}
function overviewText(lines,x,bottom,color,size,lineHeight){
 ctx.font=(size===12?'600 ':'')+Math.max(1,Math.min(18,size*zoom))+'px system-ui';ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillStyle=color;
 for(let i=0;i<lines.length;i++)ctx.fillText(lines[i],x,bottom-(lines.length-1-i)*lineHeight*zoom);
 const halfWidth=Math.max(...lines.map(t=>ctx.measureText(t).width),0)/2+4;
 return {x,y:bottom-(lines.length-1)*lineHeight*zoom/2-4*zoom,halfWidth,halfHeight:lines.length*lineHeight*zoom/2+3};
}
function drawNewFileMarker(f,x,y,group){
 const fx=x+f.x*zoom,fy=y+f.y*zoom,r=f.r*zoom,ink='#ffd54f';
 ctx.save();ctx.beginPath();ctx.arc(fx,fy,r,0,Math.PI*2);ctx.fillStyle=ink+'08';ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=1.6;ctx.setLineDash([5,3]);ctx.stroke();ctx.setLineDash([]);ctx.restore();
 hits.push({x:fx,y:fy,r,group,filePath:f.path,newFile:true,focusTop:fy-r-(f.lines.length*13+8)*zoom,focusBottom:fy+r+22*zoom});
 if(zoom>=.55){const label=overviewText(f.lines,fx,fy-r-7*zoom,ink,11,13);hits.push({...label,r:0,group,filePath:f.path,label:true,newFile:true});overviewText(['New file · 0 blocks'],fx,fy+r+13*zoom,ink,10,12)}
}
let overviewLeftEdge=null;
function drawOverview(w,h,bs,traced,creation){
 const layout=overviewLayout(w,h,bs,step,creation);
 const angle=yaw+pitch*.5,c=Math.cos(angle),sn=Math.sin(angle);
 const project=(x,y)=>{let dx=x-w/2,dy=y-h/2;return {x:w/2+panX+(dx*c-dy*sn)*zoom,y:h/2+panY+(dx*sn+dy*c)*zoom}};
 // Measure the projected architectural left edge, including rotated domain rings.
 // This is presentation-only and does not constrain pointer-driven camera movement.
 overviewLeftEdge=Math.min(...layout.sections.map(section=>project(section.x,section.y).x),...layout.groups.map(g=>project(g.x,g.y).x-g.r*zoom));
 if(!Number.isFinite(overviewLeftEdge))overviewLeftEdge=null;
 const labelNodes=[];
 for(const section of layout.sections){
  if(zoom<.38)continue;
  const p=project(section.x,section.y);
  ctx.save();ctx.translate(p.x,p.y);ctx.rotate(angle);
  ctx.font='600 '+Math.max(5,Math.min(19,14*zoom))+'px system-ui';
  ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.fillStyle='#c1c6d0';ctx.fillText(section.title,0,0);
  ctx.strokeStyle='#41444a';ctx.lineWidth=1;ctx.setLineDash([]);ctx.beginPath();ctx.moveTo(0,8*zoom);ctx.lineTo(section.width*zoom,8*zoom);ctx.stroke();ctx.restore()
 }
 for(const g of layout.groups){
  const center=project(g.x,g.y),x=center.x,y=center.y,r=g.r*zoom,ink=palette[g.name];
  drawOverviewRing(x,y,r,ink,true);
  hits.push({x,y,r,group:g.name,focusTop:y-r-(g.title.length*15+10)*zoom,focusBottom:y+r+24*zoom});
  if(zoom>=.65){const label=overviewText(g.title,x,y-r-10*zoom,ink,12,15);hits.push({...label,r:0,group:g.name,label:true});
   const count=g.complete&&!g.creating?'Complete · '+g.built+' built':g.built+' / '+g.total+' built';
   overviewText([count],x,y+r+15*zoom,'#a0aec1',10,12);
  }
  if(g.expanded){
   for(const f of g.files){
    // File rings remain upright; camera rotation moves domain centers and rotates nodes inside rings.
    if(f.empty){drawNewFileMarker(f,x,y,g.name);continue}
    const fx=x+f.x*zoom,fy=y+f.y*zoom,fr=f.r*zoom,layer=fileLayers.get(f.path),fileInk=layerPalette[layer]||layerPalette.Other||ink;
    drawOverviewRing(fx,fy,fr,fileInk);
    const fileHit={x:fx,y:fy,r:fr,group:g.name,filePath:f.path,focusTop:fy-fr-(f.lines.length*13+8)*zoom,focusBottom:fy+fr+22*zoom};hits.push(fileHit);
    if(zoom>=.68){const label=overviewText(f.lines,fx,fy-fr-7*zoom,fileInk,11,13);hits.push({...label,r:0,group:g.name,filePath:f.path,label:true});
     const count=f.items.filter(b=>b.number<=step).length;overviewText([f.empty?'File created':count+' built'+(f.items.length>count?' · '+(f.items.length-count)+' future':'')],fx,fy+fr+13*zoom,'#a0aec1',10,12)
    }
    for(const p of f.points){const px=fx+(p.x*c-p.y*sn)*zoom,py=fy+(p.x*sn+p.y*c)*zoom;labelNodes.push({x:px,y:py,r:Math.max(2.5,Math.min(10,7*zoom)),b:p.b})}
   }
  }else{
   if(g.creationMarker)drawNewFileMarker(g.creationMarker,x,y,g.name);
   // Compact rings preserve clickable individual coordinates and the final-step label.
   const count=g.items.length;
   for(let i=0;i<count;i++){const a=i*2.3999632+angle,rad=count===1?0:g.r*.78*Math.sqrt((i+.5)/count);labelNodes.push({x:x+Math.cos(a)*rad*zoom,y:y+Math.sin(a)*rad*zoom,r:Math.max(2,Math.min(7,zoom*Math.min(7,g.r/Math.sqrt(Math.max(1,count))*.62))),b:g.items[i]})}
  }
 }
 if(trace&&!connectionOrigin){const origin=labelNodes.find(p=>p.b.id===trace.id);if(origin){for(const p of labelNodes)if(p!==origin&&traced.has(p.b.id))drawConnectionEdge(origin,p)}}
 for(const p of labelNodes){ctx.save();ctx.globalAlpha=trace&&!traced.has(p.b.id)?.22:1;drawConnectionNode(p,p.b.id===connectionOrigin?.id);ctx.restore()}
 drawConnectionOverlay(w,h);
 drawNodeLabel(hits.find(p=>p.b?.id===selected?.id&&!p.connectionBadge),w,h);
}

function draw(){if(!dirty||!cv.clientWidth||!cv.clientHeight)return;dirty=false;const w=cv.clientWidth,h=cv.clientHeight;ctx.clearRect(0,0,w,h);ctx.fillStyle='#000000';ctx.fillRect(0,0,w,h);const grid=Math.max(24,Math.min(96,48*zoom)),gx=((w/2+panX)%grid+grid)%grid,gy=((h/2+panY)%grid+grid)%grid;ctx.fillStyle='#242424';for(let x=gx;x<w;x+=grid)for(let y=gy;y<h;y+=grid)ctx.fillRect(x,y,1,1);hits=[];overviewLeftEdge=null;const traced=new Set(trace?[trace.id,...related(trace).map(b=>b.id)]:[]);let bs=blocks.filter(b=>b.number<=step||traced.has(b.id)||connectionMapSelection()?.id===b.id);if(scope)bs=bs.filter(b=>b.domain===scope);const creationGroup=creationGroupAt(step,scope);if(!bs.length&&!creationGroup){ctx.fillStyle='#9aa8bd';ctx.font='13px system-ui';ctx.textAlign='center';ctx.fillText('Press → to reveal the next code block',w/2,h/2);return}
if(!scope){drawOverview(w,h,bs,traced,creationGroup);return}
const fileGroups=scope?paths.filter(p=>hasDomain(p,scope)):groupNames;const layout=mapLabelLayout(fileGroups,w,h,!!scope),{cols,cw,rowTops,rowHeights,rowCenters,titles,radius}=layout,rr=radius*zoom;
const rot=(x,y,z)=>{const c=Math.cos(yaw),s=Math.sin(yaw),a=Math.cos(pitch),b=Math.sin(pitch),xx=x*c+z*s,zz=-x*s+z*c;return [xx,y*a-zz*b]};
for(let i=0;i<fileGroups.length;i++){const name=fileGroups[i],all=blocks.filter(b=>scope?b.path===name&&b.domain===scope:b.domain===name),arr=all.filter(b=>bs.includes(b)),color=palette[scope||name],layer=scope?fileLayers.get(name):null,boundary=layer?layerPalette[layer]:color;if(!arr.length&&name!==creationGroup)continue;const row=Math.floor(i/cols),bx=(i%cols+.5)*cw,by=rowCenters[row],[ox,oy]=rot((bx-w/2)*zoom,(by-h/2)*zoom,0),x=w/2+ox+panX,y=h/2+oy+panY;ctx.beginPath();ctx.arc(x,y,rr,0,Math.PI*2);ctx.fillStyle=boundary+'08';ctx.fill();const newFile=!arr.length&&name===creationGroup;ctx.strokeStyle=newFile?'#ffd54f':boundary+(layer?'bd':'85');ctx.lineWidth=newFile?1.6:layer?1.1:.9;ctx.setLineDash(newFile?[5,3]:[]);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=newFile?'#ffd54f':color;ctx.font='600 12px system-ui';ctx.textAlign='center';let titleHit=null;if(zoom>=.72){const labelLines=zoom>=1?titles[i]:wrapMapLabel(layer?base(name):domainTitle(name),cw*zoom-18);const available=(rowCenters[row]-rowTops[row])*zoom-rr-(layer?25:12);if(available>=(labelLines.length-1)*15+15){titleHit=drawWrappedMapLabel(labelLines,x,y-rr-(layer?25:12),newFile?'#ffd54f':color);if(layer){ctx.font='10px system-ui';ctx.fillStyle=boundary;ctx.fillText(layer,x,y-rr-10)}}}ctx.font='10px system-ui';ctx.fillStyle=newFile?'#ffd54f':'#a0aec1';ctx.fillText((newFile?'New file · 0 blocks':arr.filter(b=>b.number<=step).length+' built')+(arr.some(b=>b.number>step)?' · '+arr.filter(b=>b.number>step).length+' future':''),x,y+rr+14);hits.push({x,y,r:rr,group:name,newFile,focusTop:Math.min(y-rr-25,titleHit?titleHit.y-titleHit.halfHeight:y-rr-25),focusBottom:y+rr+24});if(titleHit)hits.push({...titleHit,r:0,group:name,label:true});for(let j=0;j<arr.length;j++){const b=arr[j],slot=all.indexOf(b),angle=slot*2.3999632,rad=rr*.82*Math.sqrt((slot+.5)/all.length),[dx,dy]=rot(rad*Math.cos(angle),rad*Math.sin(angle),Math.sin(slot*1.77)*rr*.24),px=x+dx,py=y+dy,r=Math.max(2.8,Math.min(8,rr*.16,rr/Math.sqrt(all.length)*.75)),sel=b.id===selected?.id||b.id===connectionOrigin?.id,future=b.number>step,ink=future?'#73777f':palette[b.domain];ctx.fillStyle=ink+'35';ctx.strokeStyle=ink;ctx.globalAlpha=trace&&!traced.has(b.id)?.22:1;ctx.lineWidth=sel?1.8:1.15;if(b.kind==='method'){ctx.beginPath();ctx.arc(px,py,r,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(px,py,Math.max(.9,r*.32),0,Math.PI*2);ctx.fillStyle=ink;ctx.fill()}else if(b.kind==='type'){ctx.beginPath();ctx.moveTo(px,py-r);ctx.lineTo(px+r,py);ctx.lineTo(px,py+r);ctx.lineTo(px-r,py);ctx.closePath();ctx.fill();ctx.stroke()}else{ctx.fillRect(px-r*.8,py-r*.8,r*1.6,r*1.6);ctx.strokeRect(px-r*.8,py-r*.8,r*1.6,r*1.6)}if(sel){ctx.beginPath();ctx.arc(px,py,r+3,0,Math.PI*2);ctx.strokeStyle=ink;ctx.lineWidth=1.6;ctx.stroke();}hits.push({x:px,y:py,r:Math.max(r,6),b});ctx.globalAlpha=1}}if(trace&&!connectionOrigin){const origin=hits.find(p=>p.b?.id===trace.id);if(origin){ctx.save();ctx.lineWidth=.9;ctx.lineCap='round';for(const p of hits){if(!p.b||p.b.id===trace.id||!traced.has(p.b.id))continue;ctx.strokeStyle=p.b.number>step?'#85899188':'#a4bde177';ctx.setLineDash(p.b.number>step?[2,5]:[5,5]);const dx=p.x-origin.x,dy=p.y-origin.y,d=Math.hypot(dx,dy);if(d<=origin.r+p.r+5)continue;ctx.beginPath();ctx.moveTo(origin.x+dx*(origin.r+3)/d,origin.y+dy*(origin.r+3)/d);ctx.lineTo(p.x-dx*(p.r+1)/d,p.y-dy*(p.r+1)/d);ctx.stroke()}ctx.restore()}}drawConnectionOverlay(w,h);drawNodeLabel(hits.find(p=>p.b?.id===selected?.id&&!p.connectionBadge),w,h)}
function tick(){draw();requestAnimationFrame(tick)}
function hit(e){const rect=cv.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top;return [...hits].reverse().filter(h=>h.label?Math.abs(x-h.x)<=h.halfWidth&&Math.abs(y-h.y)<=h.halfHeight:Math.hypot(x-h.x,y-h.y)<=h.r).sort((a,b)=>Number(!!b.connectionBadge)-Number(!!a.connectionBadge)||Number(!!b.label)-Number(!!a.label)||Number(!!b.b)-Number(!!a.b)||Number(!!b.filePath)-Number(!!a.filePath)||Math.hypot(x-a.x,y-a.y)-Math.hypot(x-b.x,y-b.y))[0]}
cv.oncontextmenu=e=>e.preventDefault();
let spaceDown=false;
const pointers=new Map();let pinch=null;
function localPoint(e){const r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
function zoomAt(x,y,factor){const before=zoom;zoom=Math.max(.025,Math.min(80,zoom*factor));const ratio=zoom/before,cx=cv.clientWidth/2,cy=cv.clientHeight/2;panX=x-cx-(x-cx-panX)*ratio;panY=y-cy-(y-cy-panY)*ratio;invalidate()}
function pinchState(){const [a,b]=[...pointers.values()];return a&&b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}:null}
cv.onpointerdown=e=>{if(e.button>2)return;const p=localPoint(e);pointers.set(e.pointerId,p);cv.setPointerCapture(e.pointerId);if(pointers.size===2){pinch=pinchState();drag=null;cv.classList.add('panning');return}if(pointers.size>2)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,button:e.button,moved:false,rotate:e.button===2||e.shiftKey&&!spaceDown};};
cv.onpointermove=e=>{if(pointers.has(e.pointerId))pointers.set(e.pointerId,localPoint(e));if(pinch){const next=pinchState();if(next){panX+=next.x-pinch.x;panY+=next.y-pinch.y;zoomAt(next.x,next.y,next.d/pinch.d);pinch=next}return}if(!drag||e.pointerId!==drag.id){const p=hit(e);cv.title=p?.b?p.b.comment+(p.b.number>step?' [future]':''):p?.filePath?base(p.filePath)+' · '+fileLayers.get(p.filePath)+' · '+domainTitle(p.group):p?.group?(scope?base(p.group)+' · '+fileLayers.get(p.group):domainTitle(p.group)):'';return}
if(!drag.moved&&Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)<4)return;
drag.moved=true;cv.classList.add('panning');const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
if(drag.rotate){yaw+=dx*.006;pitch=Math.max(-1.3,Math.min(1.3,pitch+dy*.006))}else{panX+=dx;panY+=dy}
drag.x=e.clientX;drag.y=e.clientY;invalidate()};
cv.onpointerup=e=>{pointers.delete(e.pointerId);if(pinch){pinch=null;drag=null;cv.classList.remove('panning');saveCurrentView();return}if(drag&&drag.id===e.pointerId&&!drag.moved&&drag.button===0&&!spaceDown){const p=hit(e);if(p?.b)choose(p.b,false);else if(p?.filePath&&!scope){const b=selected?.path===p.filePath&&selected.domain===p.group?selected:blocks.filter(b=>b.path===p.filePath&&b.domain===p.group&&b.number<=step).at(-1);if(b)choose(b,false);else openFile(p.filePath)}else if(p?.group){if(!scope){switchDomain(p.group)}else openFile(p.group)}}drag=null;cv.classList.remove('panning');saveCurrentView()};
cv.onpointercancel=e=>{pointers.delete(e.pointerId);drag=null;pinch=null;cv.classList.remove('panning');saveCurrentView()};
cv.ondblclick=e=>{const p=hit(e);if(!p?.b||connectionEnabled)return;const wasScoped=!!scope;choose(p.b,false);trace=p.b;scope=null;if(wasScoped)resetCamera();refresh(false);invalidate();draw();revealSelectedNode();navigateHistory()};
cv.addEventListener('wheel',e=>{e.preventDefault();const p=localPoint(e),unit=e.deltaMode===1?16:e.deltaMode===2?cv.clientHeight:1;if(e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)){panX-=(e.deltaX||e.deltaY)*unit;panY-=e.deltaX?e.deltaY*unit:0;invalidate()}else zoomAt(p.x,p.y,Math.exp(-e.deltaY*unit*.0015));scheduleViewSave()},{passive:false});
window.addEventListener('keydown',e=>{if(e.code==='Space'&&!/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(e.target?.tagName||'')&&!e.target?.isContentEditable){spaceDown=true;e.preventDefault()}});
window.addEventListener('keyup',e=>{if(e.code==='Space')spaceDown=false});
window.addEventListener('blur',()=>{spaceDown=false;drag=null;pinch=null;pointers.clear();cv.classList.remove('panning')});

function resetCamera(){yaw=pitch=panX=panY=0;zoom=1;invalidate()}
$('traceClear').onclick=()=>{trace=null;refresh();invalidate()};$('resetMap').onclick=()=>{resetCamera();saveCurrentView()};$('prev').onclick=()=>setStep(step-1);$('next').onclick=()=>setStep(step+1);$('restart').onclick=()=>{saveCurrentView();scope=null;resetCamera();setStep(0)};$('stepNo').onchange=e=>setStep(e.target.value);$('stepNo').onkeydown=e=>{if(e.key==='Enter')setStep(e.target.value)};$('fileSearch').oninput=()=>renderFiles(false);$('toggleFiles').onclick=()=>{explorerOpen=!explorerOpen;$('explorer').hidden=!explorerOpen;$('explorerSplitter').hidden=!explorerOpen;$('toggleFiles').setAttribute('aria-pressed',String(explorerOpen));if(explorerOpen)revealActiveFile();saveCurrentView()};
async function copy(text,b){if(!text)return;try{await navigator.clipboard.writeText(text);const old=b.textContent;b.textContent='Copied';setTimeout(()=>b.textContent=old,900)}catch{b.textContent='Copy failed'}}
$('copyBlock').onclick=()=>copy(selected&&excerpt(selected),$('copyBlock'));$('copyFile').onclick=()=>copy(buildStepwise?builtFileText(activePath):sources[activePath],$('copyFile'));
window.addEventListener('keydown',e=>{if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName||'')||e.target?.isContentEditable)return;if(['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].includes(e.key)){e.preventDefault();const delta=['ArrowRight','ArrowDown'].includes(e.key)?1:-1;setStep(step+delta)}});
const expSplit=$('explorerSplitter');let expDrag=null;expSplit.onpointerdown=e=>{expDrag={x:e.clientX,w:$('explorer').getBoundingClientRect().width};expSplit.setPointerCapture(e.pointerId);e.preventDefault()};expSplit.onpointermove=e=>{if(!expDrag)return;const max=Math.max(100,$('ideMain').clientWidth-150),size=Math.max(100,Math.min(max,expDrag.w+e.clientX-expDrag.x));document.documentElement.style.setProperty('--explorer-width',size+'px')};expSplit.onpointerup=expSplit.onpointercancel=()=>{expDrag=null;try{localStorage.setItem('deep-research-agent.orange-workbench.explorer-width',document.documentElement.style.getPropertyValue('--explorer-width'))}catch{}};expSplit.ondblclick=()=>{document.documentElement.style.setProperty('--explorer-width','236px');try{localStorage.setItem('deep-research-agent.orange-workbench.explorer-width','236px')}catch{}};const splitter=$('splitter');let dragging=false;splitter.onpointerdown=e=>{dragging=true;splitter.setPointerCapture(e.pointerId);e.preventDefault()};splitter.onpointermove=e=>{if(!dragging)return;const p=Math.max(25,Math.min(66,100*(innerWidth-e.clientX)/innerWidth));document.documentElement.style.setProperty('--map-width',p+'%')};splitter.onpointerup=splitter.onpointercancel=()=>{dragging=false;try{localStorage.setItem('deep-research-agent.orange-workbench.map-width',document.documentElement.style.getPropertyValue('--map-width'))}catch{}};
try{for(const k of ['explorer-width','map-width']){const v=localStorage.getItem('deep-research-agent.orange-workbench.'+k);if(v&&/^\d+(?:\.\d+)?(?:px|%)$/.test(v))document.documentElement.style.setProperty('--'+k,v)}}catch{}
// Orange workbench shell. The original replay engine and its source data remain unchanged.
const coordExtension=$('coordinateExtension'),coordinateButton=$('coordinatesBtn'),mobileCoordinates=$('mobileCoordinates'),workbench=$('workbench'),stepSlider=$('stepSlider'),playButton=$('playReplay');
let coordinatesOpen=false,playTimer=null;
function setCoordinatesOpen(open){
 coordinatesOpen=!!open;coordExtension.hidden=!coordinatesOpen;workbench.classList.toggle('coordinates-open',coordinatesOpen);$('splitter').hidden=!coordinatesOpen;
 for(const button of [coordinateButton,mobileCoordinates])button.setAttribute('aria-expanded',String(coordinatesOpen));
 if(coordinatesOpen)requestAnimationFrame(()=>{resize();draw();revealSelectedNode()});
}
coordinateButton.onclick=mobileCoordinates.onclick=()=>setCoordinatesOpen(!coordinatesOpen);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&coordinatesOpen&&!e.defaultPrevented){setCoordinatesOpen(false);(innerWidth<=900?mobileCoordinates:coordinateButton).focus()}});
function stopPlayback(){if(playTimer!==null)clearInterval(playTimer);playTimer=null;playButton.textContent='▶';playButton.title='Play steps';playButton.setAttribute('aria-label','Play steps');playButton.setAttribute('aria-pressed','false')}
function startPlayback(){if(playTimer!==null||step>=replay.length)return;playButton.textContent='Ⅱ';playButton.title='Pause replay';playButton.setAttribute('aria-label','Pause replay');playButton.setAttribute('aria-pressed','true');playTimer=setInterval(()=>{if(step>=replay.length){stopPlayback();return}setStep(step+1)},650)}
playButton.onclick=()=>playTimer===null?startPlayback():stopPlayback();
stepSlider.max=replay.length;stepSlider.oninput=()=>{stopPlayback();setStep(Number(stepSlider.value))};
for(const id of ['prev','next','restart'])$(id).addEventListener('click',stopPlayback);
$('stepNo').addEventListener('change',stopPlayback);
window.addEventListener('pagehide',stopPlayback);
function updateOrangeControls(){stepSlider.value=step;stepSlider.style.setProperty('--replay-progress',100*step/Math.max(1,replay.length)+'%');$('stepCount').textContent=step+' / '+replay.length;$('topStep').textContent='Step '+step+' / '+replay.length;$('detailStep').textContent='Step '+step;$('phaseTitle').textContent=step?replay[step-1].phase:'Not started';$('stepNo').max=replay.length;playButton.disabled=step>=replay.length;if(playButton.disabled)stopPlayback()}
$('splitter').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();e.stopPropagation();const panel=$('replayDetails'),pct=100*panel.getBoundingClientRect().width/innerWidth+(e.key==='ArrowLeft'?2:-2);document.documentElement.style.setProperty('--map-width',Math.min(66,Math.max(25,pct))+'%')});

new ResizeObserver(resize).observe(mapPane);resize();initializeHistory();requestAnimationFrame(tick);
window.CODE_IDE={focusVerticalBounds,autoFocusDelta,overviewLayout,setAutoExpandDomain,get autoExpandDomain(){return autoExpandDomain},creationGroupAt,wrapMapLabel,mapLabelLayout,blocks,replay,replayPhases,oldReplayMap,v4ReplayMap,migrateReplaySnapshot,firstFileStep,editorLineMask,builtFileText,setBuildStepwise,get buildStepwise(){return buildStepwise},paths,byPath,fileLayers,technicalLayer,directionBetween,connectionSequence,enterConnectionMode,exitConnectionMode,connectionBadgeLayout,evidencedConnections,fileDomains,related,setStep,choose,openFile,closeAllTabs,highlight,excerpt,draw,get camera(){return {panX,panY,zoom,yaw,pitch}},get hits(){return hits},get state(){return {step,inspecting,selected,activePath,tabs:[...tabs],scope,trace:trace?.id||null,connectionEnabled,connectionOrigin:connectionOrigin?.id||null}}};
})();