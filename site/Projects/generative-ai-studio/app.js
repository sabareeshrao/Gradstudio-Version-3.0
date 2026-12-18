import {mentorNotes} from './mentor.js?v=mentor-c2e82ed7d8';
import {project} from './timeline.js?v=continuous-12';
import {makeEngine} from './engine.js?v=incremental-9';
const engine=makeEngine(project), $=id=>document.getElementById(id);
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const folderIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>';
const fileIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 3h8l4 4v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM14 3v5h5M8 12l-2 2 2 2m6-4 2 2-2 2"/></svg>';
const glyphs={"files":"<path d=\"M7 3h10l4 4v12H7zM17 3v5h4M3 7v14h14\"/>","layers":"<path d=\"M3 7l9-4 9 4-9 4zM3 12l9 4 9-4M3 17l9 4 9-4\"/>","search":"<circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"m16 16 4 4\"/>","resize":"<path d=\"M4 12h16M7 9l-3 3 3 3m10-6 3 3-3 3\"/>","collapse":"<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M9 4v16m7-12-3 4 3 4\"/>","branch":"<circle cx=\"6\" cy=\"5\" r=\"2\"/><circle cx=\"18\" cy=\"7\" r=\"2\"/><circle cx=\"6\" cy=\"19\" r=\"2\"/><path d=\"M6 7v10m12-8c0 5-5 6-12 6\"/>","first":"<path d=\"M5 5v14M19 6l-9 6 9 6z\"/>","prev":"<path d=\"m15 6-6 6 6 6\"/>","next":"<path d=\"m9 6 6 6-6 6\"/>","play":"<path fill=\"currentColor\" stroke=\"none\" d=\"M8 5 20 12 8 19z\"/>","pause":"<path d=\"M9 5v14m6-14v14\" stroke-width=\"3\"/>","enter":"<path d=\"M19 5v8H5m5-5-5 5 5 5\"/>","copy":"<rect x=\"8\" y=\"8\" width=\"12\" height=\"12\" rx=\"2\"/><path d=\"M16 8V4H4v12h4\"/>","download":"<path d=\"M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4\"/>","terminal":"<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"m7 9 3 3-3 3m6 0h4\"/>","expand":"<path d=\"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6\"/>","code":"<path d=\"m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18\"/>","clock":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l4 2\"/>","check":"<path d=\"m5 12 4 4 10-10\"/>","folder":"<path d=\"M3 6h7l2 2h9v12H3z\"/>","chevron":"<path d=\"m9 6 6 6-6 6\"/>","info":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v6m0-10v.5\"/>"};const icon=name=>`<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyphs[name]}</svg>`;
const state={step:0,file:null,playing:false,speed:4,wrap:true,only:false,override:null,sidebar:true,search:'',closed:new Set(),mode:'editor',panel:'files'};
state.file=engine.events[state.step].file||[...engine.snapshot(state.step).keys()].at(-1)||null;
let playbackTimer=null,playbackGeneration=0,toastTimer=0;
function toast(msg){$('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2300);}
function current(){return engine.events[state.step];}
function syncPlayButton(){const button=$('play'),label=state.playing?'Pause':'Play';if(button.dataset.playback!==label){button.dataset.playback=label;button.innerHTML=icon(state.playing?'pause':'play')+'<span class="sr-only">'+label+'</span>';}button.setAttribute('aria-label',state.playing?'Pause replay':'Play replay');button.title=state.playing?'Pause replay (Space)':'Play replay (Space)';}
function stop(){state.playing=false;playbackGeneration++;if(playbackTimer!==null)clearTimeout(playbackTimer);playbackTimer=null;syncPlayButton();}
function seek(index){const n=Number(index);if(!Number.isFinite(n))return;state.step=Math.max(0,Math.min(engine.events.length-1,Math.floor(n)));const e=current();const snap=engine.snapshot(state.step);if(e.file)state.file=e.file;if(!snap.has(state.file))state.file=[...snap.keys()].at(-1)||null;state.override=null;if(state.step===engine.events.length-1)stop();render(true);}
function schedulePlayback(){if(!state.playing||playbackTimer!==null)return;const generation=playbackGeneration;playbackTimer=setTimeout(()=>{if(generation!==playbackGeneration||!state.playing)return;playbackTimer=null;seek(state.step+1);schedulePlayback();},Math.max(16,1000/state.speed));}
function togglePlay(){if(state.playing){stop();return;}if(state.step===engine.events.length-1)seek(0);state.playing=true;syncPlayButton();schedulePlayback();}
function tree(snapshot){const root={type:'dir',children:new Map(),path:''};for(const path of snapshot.keys()){const parts=path.split('/');let parent=root;parts.forEach((name,i)=>{if(!parent.children.has(name))parent.children.set(name,{name,path:parts.slice(0,i+1).join('/'),type:i===parts.length-1?'file':'dir',children:new Map()});parent=parent.children.get(name);});}return root;}
let treeSignature='';
function renderTree(follow=false){const snap=engine.snapshot(state.step);
if(follow&&state.file&&snap.has(state.file)){
  const ancestors=state.file.split('/');ancestors.pop();
  for(let i=1;i<=ancestors.length;i++)state.closed.delete(ancestors.slice(0,i).join('/'));
  if(state.search&&!state.file.split('/').at(-1).toLowerCase().includes(state.search.toLowerCase())){state.search='';$('fileSearch').value='';}
}$('fileCount').textContent=`${snap.size} / ${engine.files.size}`;const signature=JSON.stringify([[...snap.keys()],state.file,state.search,[...state.closed]]);if(signature===treeSignature){if(follow)revealActiveFile();return;}treeSignature=signature;const root=tree(snap);const filter=state.search.toLowerCase();const sorted=n=>[...n.children.values()].sort((a,b)=>a.type===b.type?a.name.localeCompare(b.name):a.type==='dir'?-1:1);const matches=n=>!filter||(n.type==='file'&&n.name.toLowerCase().includes(filter))||sorted(n).some(matches);function draw(node,depth){if(!matches(node))return '';const indent=7+depth*14;if(node.type==='file')return `<button class="tree-node ${state.file===node.path?'active':''}" data-file="${escape(node.path)}" ${state.file===node.path?'aria-current="location"':''} style="--indent:${indent}px" title="${escape(node.path)}"><span class="caret"></span><span class="node-icon">${fileIcon}</span><span class="node-title">${escape(node.name)}</span></button>`;const open=filter||!state.closed.has(node.path);return `<button class="tree-node" data-dir="${escape(node.path)}" style="--indent:${indent}px" title="${escape(node.path)}" aria-expanded="${open}"><span class="caret">${open?'⌄':'›'}</span><span class="node-icon">${folderIcon}</span><span class="node-title">${escape(node.name)}</span></button>${open?sorted(node).map(n=>draw(n,depth+1)).join(''):''}`;}$('filetree').innerHTML=sorted(root).map(n=>draw(n,0)).join('')||'<div class="tree-empty">Files appear here when the developer creates them.</div>';$('fileCount').textContent=`${snap.size} / ${engine.files.size}`;if(follow)revealActiveFile();}
function revealActiveFile(){
  const list=$('filetree'),row=list.querySelector('.tree-node.active');
  if(!row||!list.clientHeight)return;
  const bounds=list.getBoundingClientRect(),target=row.getBoundingClientRect();
  if(target.top<bounds.top+2||target.bottom>bounds.bottom-2){
    // Scroll only the explorer, not the editor or page; preserve stable view while the file remains visible.
    list.scrollTop+=target.top-bounds.top-(list.clientHeight-target.height)/2;
  }
}
const syntaxRules={python:new RegExp("(?<cm>#.*$)|(?<str>\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])*')|(?<ann>@[\\w.]+)|(?<kw>\\b(?:and|as|assert|async|await|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield|match|case|True|False|None)\\b)|(?<num>\\b\\d+(?:\\.\\d+)?(?:e[+-]?\\d+)?\\b)|(?<type>\\b(?:str|list|dict|tuple|set|int|float|bool|bytes|Path|Tensor|Exception|ValueError|TypeError)\\b)|(?<fn>\\b[A-Za-z_]\\w*(?=\\s*\\())","g"),
javascript:new RegExp("(?<cm>\\/\\/.*$|\\/\\*.*?(?:\\*\\/|$))|(?<str>\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])*'|`(?:\\\\.|[^`\\\\])*`)|(?<kw>\\b(?:const|let|var|function|return|if|else|for|while|switch|case|break|continue|throw|try|catch|finally|class|extends|new|import|export|from|as|async|await|of|in|typeof|instanceof|true|false|null|undefined|this)\\b)|(?<num>\\b\\d+(?:\\.\\d+)?\\b)|(?<type>\\b(?:Array|Object|Map|Set|String|Number|Boolean|Promise|Error|Date|JSON)\\b)|(?<fn>\\b[A-Za-z_$][\\w$]*(?=\\s*\\())","g"),
html:new RegExp("(?<cm><!--.*?(?:-->|$))|(?<str>\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])*')|(?<tag><\\/?[\\w:-]+|<!doctype\\b|\\/?>)|(?<prop>\\b[\\w:-]+(?=\\s*=))","gi"),
css:new RegExp("(?<cm>\\/\\*.*?(?:\\*\\/|$))|(?<str>\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])*')|(?<ann>@[\\w-]+)|(?<num>#[0-9a-fA-F]{3,8}\\b|\\b\\d+(?:\\.\\d+)?(?:px|rem|em|vh|vw|fr|ms|s|deg|%)?)|(?<prop>[-\\w]+(?=\\s*:))|(?<tag>[.#][\\w-]+)","g"),
toml:new RegExp("(?<cm>#.*$)|(?<str>\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])*')|(?<tag>^\\s*\\[{1,2}[\\w.-]+\\]{1,2})|(?<prop>[\\w.-]+(?=\\s*=))|(?<kw>\\b(?:true|false)\\b)|(?<num>\\b\\d+(?:\\.\\d+)?\\b)","g"),
markdown:new RegExp("(?<tag>^#{1,6}\\s+.*$)|(?<str>`[^`]+`)|(?<ann>\\*\\*[^*]+\\*\\*)|(?<prop>\\[[^\\]]+\\]\\([^)]+\\))","g")};
function color(line,lang){const token=syntaxRules[lang];if(!token)return escape(line);let html='',offset=0;for(const m of line.matchAll(token)){html+=escape(line.slice(offset,m.index));const cls=Object.keys(m.groups).find(k=>m.groups[k]!==undefined);html+=`<span class="${cls}">${escape(m[0])}</span>`;offset=m.index+m[0].length;}return html+escape(line.slice(offset));}
function renderCode(){const snap=engine.snapshot(state.step,true),lines=snap.get(state.file)||[],f=engine.files.get(state.file);$('filePath').textContent=state.file||'Repository';const e=current();if(!state.file){$('codeLines').innerHTML='<div class="empty-file">The developer is preparing the project in the terminal.</div>';return;}if(!lines.length){$('codeLines').innerHTML='<div class="empty-file">This file exists, but no code has been written yet.</div>';return;}let liveLine=0;const rows=lines.map(line=>{const retired=line.removedAt!==undefined;const number=retired?'−':++liveLine;if(state.only&&line.addedAt!==e.index&&line.struck!==e.index&&line.removedAt!==e.index)return '';const active=line.addedAt===e.index||line.struck===e.index||line.removedAt===e.index;const leading=(line.text.match(/^[ \t]*/)||[''])[0],indent=[...leading].reduce((n,c)=>c==='\t'?n+(4-n%4):n+1,0);const source=line.text.slice(leading.length);const original=engine.events[line.addedAt];return `<div class="code-row ${active?'active':''} ${line.struck!==undefined?'struck':active?'added':''}" data-event="${line.struck??line.addedAt}"${retired?' title="Superseded line — retained in replay history only"':''}><span class="line-num">${number}</span><span class="line-time">${line.struck!==undefined?engine.events[line.struck].stamp:original.stamp}</span><div class="code-content"><code class="code-text" style="--indent:${Math.min(indent,80)}">${source?color(source,f?.language):'&nbsp;'}</code></div></div>`;}).join('');$('codeLines').innerHTML=rows||'<div class="empty-file">This step contains no selected source line.</div>';const active=$('codeLines').querySelector('.code-row.active');if(active&&state.override!==true){const viewport=$('editorViewport');if(viewport){const row=active.getBoundingClientRect(),bounds=viewport.getBoundingClientRect();if(row.bottom>bounds.bottom)viewport.scrollTop+=row.bottom-bounds.bottom;else if(row.top<bounds.top)viewport.scrollTop+=row.top-bounds.top;}}}
const terminalEvents=[],terminalCounts=engine.events.map(e=>{if(e.kind==='terminal'||e.kind==='create')terminalEvents.push(e);return terminalEvents.length;});
let terminalCount=0,activeTerminal=null;
function terminalRow(e){return `<div class="term-row" data-event="${e.index}"><span class="term-time">${e.stamp}</span><div class="term-command"><span class="prompt">genai $</span> ${escape(e.command)}${e.output?`<div class="shell-output">${escape(e.output)}</div>`:''}</div></div>`;}
function renderTerminal(){const root=$('terminalLines'),wanted=terminalCounts[state.step];if(activeTerminal)activeTerminal.classList.remove('active');const changed=wanted!==terminalCount;
while(terminalCount>wanted){root.lastElementChild.remove();terminalCount--;}
if(wanted>terminalCount){root.insertAdjacentHTML('beforeend',terminalEvents.slice(terminalCount,wanted).map(terminalRow).join(''));terminalCount=wanted;}
activeTerminal=root.lastElementChild?.dataset.event===String(state.step)?root.lastElementChild:null;activeTerminal?.classList.add('active');$('terminalStats').textContent=`${wanted} terminal / file actions`;if(changed||activeTerminal){const scroll=$('terminalScroll');scroll.scrollTop=scroll.scrollHeight;}}
function renderToolbar(){const e=current(),c=engine.commitDetails[e.commit??0];$('filePath').textContent=state.file||'Repository';$('topTime').textContent=e.stamp;$('toolbarTime').textContent=e.stamp;$('topStep').textContent=`Step ${String(e.index+1).padStart(3,'0')}`;const n=[...engine.snapshot(state.step).values()].reduce((sum,arr)=>sum+arr.length,0);$('topLines').textContent=`${n} lines`;$('scrub').value=state.step+1;if(document.activeElement!==$('day'))$('day').value=e.day;if(document.activeElement!==$('clock'))$('clock').value=e.time;if(document.activeElement!==$('step'))$('step').value=e.index+1;syncPlayButton();$('first').disabled=$('prev').disabled=state.step===0;$('next').disabled=state.step===engine.events.length-1;$('commitTitle').textContent=c?`Phase ${String(c.id).padStart(2,'0')} · ${c.title}`:'Initialize project';$('commitMode').textContent=c?c.mode:'Terminal setup';$('commitPosition').textContent=c?`Phase ${c.id} / ${project.plannedPhaseCount}`:'Setup';const term=state.override===null?e.kind==='terminal'||e.kind==='create':state.override;$('terminalStage').hidden=!term;$('editor').hidden=term;$('switchView').innerHTML=icon(term?'code':'terminal')+'<span>'+ (term?'Switch to editor':'Switch to terminal')+'</span>';$('showCode').classList.toggle('active',!term);$('showTerminal').classList.toggle('active',term);$('showCode').setAttribute('aria-pressed',String(!term));$('showTerminal').setAttribute('aria-pressed',String(term));renderDetails(e,c);}
const kindLabels={terminal:'Shell command',create:'Create file',add:'Write source',insert:'Insert source',strike:'Review / strike out',remove:'Remove source'};
// Chapter starts are one-based action numbers from the immutable project timeline.
const chapterStarts={
  "1": [
    [
      1,
      "Workspace and Git initialization"
    ],
    [
      9,
      "Python virtual environment"
    ],
    [
      13,
      "Git ignore and package structure"
    ],
    [
      26,
      "Project metadata and documentation"
    ],
    [
      71,
      "Version and CLI entry point"
    ],
    [
      103,
      "Contract tests and version fix"
    ],
    [
      139,
      "Installation and first commit"
    ]
  ],
  "2": [
    [
      150,
      "Resume and inspect workspace"
    ],
    [
      155,
      "Synthetic text corpus"
    ],
    [
      169,
      "Deterministic dataset builder"
    ],
    [
      265,
      "Dataset integrity and regression tests"
    ],
    [
      323,
      "Fix split and label validation"
    ],
    [
      346,
      "CLI integration and dataset generation"
    ],
    [
      380,
      "Regression suite and commit"
    ]
  ],
  "3": [
    [
      388,
      "Inspect data and install PyTorch"
    ],
    [
      397,
      "Normalized image tensor loader"
    ],
    [
      439,
      "Encoder, latent variables and decoder"
    ],
    [
      490,
      "Reconstruction and KL loss tests"
    ],
    [
      528,
      "Correct logits and BCE mismatch"
    ],
    [
      533,
      "Training loop and checkpoints"
    ],
    [
      633,
      "CPU smoke run and CLI integration"
    ],
    [
      673,
      "Train, inspect artifacts and commit"
    ]
  ],
  "4": [
    [
      704,
      "Reuse dataset and VAE foundation"
    ],
    [
      710,
      "Generator and discriminator"
    ],
    [
      782,
      "Shape and gradient isolation tests"
    ],
    [
      833,
      "Fix discriminator gradient leak"
    ],
    [
      838,
      "Alternating training and validation"
    ],
    [
      931,
      "Smoke run and CLI integration"
    ],
    [
      979,
      "Train, compare artifacts and commit"
    ]
  ],
  "5": [
    [
      1011,
      "Inspect prepared text splits"
    ],
    [
      1016,
      "Tokenizer, vocabulary and token pairs"
    ],
    [
      1096,
      "Target alignment tests and correction"
    ],
    [
      1129,
      "Bigram model and iterative sampling"
    ],
    [
      1201,
      "Next-token loss and evaluation"
    ],
    [
      1276,
      "Smoke training and CLI tests"
    ],
    [
      1318,
      "Train, inspect continuations and commit"
    ]
  ],
  "6": [
    [
      1349,
      "Reuse vocabulary and text splits"
    ],
    [
      1354,
      "Padded causal sequence windows"
    ],
    [
      1395,
      "Decoder-only Transformer"
    ],
    [
      1472,
      "Attention and alignment regressions"
    ],
    [
      1517,
      "Fix future-token leakage"
    ],
    [
      1550,
      "Masked loss and training pipeline"
    ],
    [
      1666,
      "Regression suite and CLI integration"
    ],
    [
      1685,
      "Train, inspect checkpoint and commit"
    ]
  ],
  "7": [
    [
      1716,
      "Inspect local model artifacts"
    ],
    [
      1720,
      "Provider-independent request contract"
    ],
    [
      1771,
      "Local Transformer adapter"
    ],
    [
      1823,
      "Hosted provider adapter"
    ],
    [
      1876,
      "Provider tests and response correction"
    ],
    [
      1945,
      "Optional SDK and CLI integration"
    ],
    [
      2009,
      "Offline generation and configuration"
    ],
    [
      2046,
      "Regression review and commit"
    ]
  ],
  "8": [
    [
      2090,
      "Agent contracts and artifact overview"
    ],
    [
      2094,
      "Allowlisted tools and observations"
    ],
    [
      2194,
      "Bounded decide–act–observe loop"
    ],
    [
      2310,
      "Agent regression fixtures"
    ],
    [
      2352,
      "Fix decision-budget boundary"
    ],
    [
      2424,
      "Capability review and CLI integration"
    ],
    [
      2480,
      "Offline execution and final commit"
    ]
  ],
  "9": [
    [
      2530,
      "Inspect existing generation and agent APIs"
    ],
    [
      2534,
      "Transport-neutral application service"
    ],
    [
      2597,
      "Loopback HTTP server and JSON routes"
    ],
    [
      2715,
      "Browser workspace markup"
    ],
    [
      2780,
      "Responsive interface styling"
    ],
    [
      2826,
      "Browser request and agent controls"
    ],
    [
      2965,
      "Local run and request correction"
    ],
    [
      2977,
      "HTTP regressions and milestone"
    ]
  ],
  "10": [
    [
      3114,
      "Review schema and outbound privacy boundary"
    ],
    [
      3119,
      "Sensitive-input screening"
    ],
    [
      3156,
      "Dataset audit and fingerprint checks"
    ],
    [
      3306,
      "Validation and hosted input guard"
    ],
    [
      3384,
      "Data-audit regression fixtures"
    ],
    [
      3465,
      "Privacy regressions and documentation"
    ],
    [
      3528,
      "Inspect audit and commit"
    ]
  ],
  "11": [
    [
      3534,
      "Inspect the provider and artifact contracts"
    ],
    [
      3540,
      "Performance and output diagnostics"
    ],
    [
      3730,
      "Fix percentile rank indexing"
    ],
    [
      3769,
      "Evaluation regression fixtures"
    ],
    [
      3898,
      "Benchmark and artifact evaluation"
    ],
    [
      3902,
      "Final review and commit"
    ]
  ],
  "12": [
    [
      3907,
      "Inspect the existing service and metrics"
    ],
    [
      3911,
      "Aggregate dashboard reports"
    ],
    [
      3945,
      "Service and HTTP integration"
    ],
    [
      3965,
      "Dashboard markup and styling"
    ],
    [
      4034,
      "Browser controls and audit-state correction"
    ],
    [
      4147,
      "Dashboard and HTTP regressions"
    ],
    [
      4221,
      "Document final setup and verification"
    ],
    [
      4271,
      "Final tests and project handoff"
    ]
  ]
};
const phaseChapters=engine.commitDetails.map(phase=>(chapterStarts[phase.id]||[[phase.from+1,phase.title]]).map(([start,title],i,rows)=>({
  from:start-1,to:i+1<rows.length?rows[i+1][0]-2:phase.to,
  title,number:String(phase.id).padStart(2,'0')+'.'+String(i+1).padStart(2,'0')
})));
const expandedPhases=new Set();
const activeChapterIndex=(commit,step)=>phaseChapters[commit].findIndex(ch=>step>=ch.from&&step<=ch.to);
let lastStage=-1,lastChapter=-1;
let stageRenderKey='';
function refreshDetailText(id,value){
  const node=$(id);if(node.textContent!==value){node.textContent=value;node.scrollTop=0;}
}
function renderDetails(e,c){const mentor=mentorNotes[e.index+1]||e.mentor||'';
refreshDetailText('mentorNote',mentor||'—');refreshDetailText('compactMentorNote',mentor||'—');
$('mentorBlock').classList.toggle('no-note',!mentor);$('compactMentor').classList.toggle('no-note',!mentor);$('timelineProgress').textContent=Math.round((state.step+1)*100/engine.events.length)+'%';$('timelineProgress').title=(state.step+1)+' / '+engine.events.length+' actions';$('scrub').title='Action '+(state.step+1)+' of '+engine.events.length+' · '+e.stamp+' · '+engine.events[0].stamp+' – '+engine.events.at(-1).stamp;$('scrub').style.setProperty('--replay-progress',((state.step)/(engine.events.length-1)*100)+'%');refreshDetailText('detailStage',c.title);$('detailCount').textContent=`Action ${e.index-c.from+1} of ${c.to-c.from+1}`;$('detailProgress').style.width=((e.index-c.from+1)/(c.to-c.from+1)*100)+'%';refreshDetailText('detailAction',e.label||kindLabels[e.kind]||e.kind);$('detailKind').textContent=kindLabels[e.kind]||e.kind;$('detailTime').textContent=e.stamp;$('activeAction').textContent=e.label||'';$('statusFile').textContent=state.file||'No file selected';$('statusStage').textContent=`Phase ${c.id} of ${project.plannedPhaseCount} · ${engine.commitDetails.length} available`;$('actionHeadline').textContent=e.label||c.title;$('actionDescription').textContent=e.kind==='create'?'New file: '+e.file:'';$('actionDescription').hidden=e.kind!=='create';
const chapter=activeChapterIndex(e.commit,state.step);
if(lastStage!==e.commit){expandedPhases.add(e.commit);lastStage=e.commit;lastChapter=chapter;renderStages(true);}
else if(lastChapter!==chapter){lastChapter=chapter;renderStages(true);}}
function renderStages(follow=false){
  const commit=current().commit,chapter=activeChapterIndex(commit,state.step),root=$('stageList');
  const key=JSON.stringify([commit,chapter,[...expandedPhases].sort((a,b)=>a-b)]);
  if(stageRenderKey!==key){
    stageRenderKey=key;
    root.innerHTML=engine.commitDetails.map((c,i)=>{
      const open=expandedPhases.has(i),chapters=phaseChapters[i],active=i===commit;
      const children=chapters.map((ch,j)=>`<button type="button" class="chapter-item ${active&&chapter===j?'active':''}" data-chapter="${ch.from}" ${active&&chapter===j?'aria-current="step"':''} title="Actions ${ch.from+1}–${ch.to+1} · ${escape(engine.events[ch.from].stamp)}"><span class="chapter-number">${ch.number}</span><span class="chapter-title">${escape(ch.title)}</span></button>`).join('');
      return `<div class="phase-group ${active?'current-phase':''}"><div class="phase-row"><button type="button" class="stage-item ${active?'active':''}" data-stage="${c.from}" data-phase-index="${i}" ${active?'aria-current="location"':''} title="Jump to Phase ${c.id}"><span class="stage-number">${String(c.id).padStart(2,'0')}</span><span class="stage-name"><span>${escape(c.title)}</span><small>${chapters.length} chapters</small></span>${i<commit?icon('check'):''}</button><button type="button" class="stage-toggle" data-expand="${i}" aria-expanded="${open}" aria-controls="phase-chapters-${i}" aria-label="${open?'Collapse':'Expand'} Phase ${c.id} chapters">${icon('chevron')}</button></div><div class="phase-chapters" id="phase-chapters-${i}" ${open?'':'hidden'}>${children}</div></div>`;
    }).join('')+project.plannedPhases.slice(engine.commitDetails.length).map((title,i)=>`<button class="stage-item planned" disabled><span class="stage-number">${String(i+engine.commitDetails.length+1).padStart(2,'0')}</span><span class="stage-name">${escape(title)}</span><span class="stage-planned-label">Planned</span></button>`).join('');
  }
  if(follow&&state.panel==='stages') (root.querySelector('.chapter-item.active:not([hidden])')?.closest('[hidden]')?root.querySelector('.stage-item.active'):root.querySelector('.chapter-item.active')||root.querySelector('.stage-item.active'))?.scrollIntoView({block:'nearest'});
}
function setPanel(panel){state.panel=panel;const files=panel==='files';$('filetree').hidden=!files;$('stageList').hidden=files;$('branchRow').hidden=!files;$('searchToggle').hidden=!files;$('searchRow').hidden=true;state.search='';$('fileSearch').value='';$('explorerHeading').textContent=files?'Explorer':'Build phases';for(const [id,on] of [['railFiles',files],['railStages',!files],['mobileTabFiles',files],['mobileTabStages',!files]]){$(id).classList.toggle('active',on);$(id).setAttribute('aria-pressed',String(on))}setSidebar(true);if(files)renderTree(true);else renderStages(true);}
function render(followFile=false){renderToolbar();if(state.panel==='files')renderTree(followFile);if(!$('editor').hidden)renderCode();if(!$('terminalStage').hidden)renderTerminal();}
function source(){return (engine.snapshot(state.step).get(state.file)||[]).filter(l=>l.struck===undefined).map(l=>l.text).join('\n');}
function downloadText(text,name,mime='text/plain;charset=utf-8'){const url=URL.createObjectURL(new Blob([text],{type:mime}));const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
async function copySource(){const s=source();if(!s){toast('No source is visible yet.');return;}try{await navigator.clipboard.writeText(s);toast('Source copied.');}catch{toast('Clipboard unavailable: use download.');}}
const detailMedia=matchMedia('(max-width:1200px)');
let desktopDetailsOpen=true;
try{desktopDetailsOpen=localStorage.getItem('genai-studio-details-open')!=='false';}catch{}
function setDetails(open,restoreFocus=false){
  const narrow=detailMedia.matches;
  if(!narrow){desktopDetailsOpen=open;try{localStorage.setItem('genai-studio-details-open',String(open));}catch{}}
  $('layout').classList.toggle('details-collapsed',!open);
  $('layout').classList.toggle('details-open',open);
  $('replayDetails').hidden=!open;
  $('detailsVeil').hidden=!open||!narrow;
  const button=$('toggleDetails'),label=open?'Hide replay details':'Show replay details';
  button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',label);button.title=label;
  if(open&&narrow&&matchMedia('(max-width:790px)').matches)setSidebar(false);
  if(restoreFocus)button.focus({preventScroll:true});
}
function setSidebar(open){
  if(matchMedia('(max-width:790px)').matches){
    if(open&&detailMedia.matches&&!$('replayDetails').hidden)setDetails(false);
    $('explorer').classList.toggle('open',open);$('mobileVeil').classList.toggle('visible',open);
  }else{$('layout').classList.toggle('sidebar-hidden',!open);$('revealSidebar').hidden=open;}
  if(open&&state.panel==='files')renderTree(true);
}
$('toggleDetails').addEventListener('click',()=>setDetails($('replayDetails').hidden));
$('hideDetails').addEventListener('click',()=>setDetails(false,true));
$('detailsVeil').addEventListener('click',()=>setDetails(false,true));
detailMedia.addEventListener('change',()=>setDetails(detailMedia.matches?false:desktopDetailsOpen));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&detailMedia.matches&&!$('replayDetails').hidden)setDetails(false,true);});
setDetails(!detailMedia.matches&&desktopDetailsOpen);

// Replay details width is independent of the Explorer and survives reloads.
const detailsGrip=$('detailsGrip'),detailsPanel=$('replayDetails'),detailsLayout=$('layout');
const DETAILS_WIDTH_KEY='genai-studio-details-width';
function detailsLimits(){
  const width=detailsLayout.clientWidth;
  if(detailMedia.matches)return [Math.min(205,Math.floor(innerWidth*.88)),Math.min(680,Math.floor(innerWidth*.88))];
  const sidebar=detailsLayout.classList.contains('sidebar-hidden')?0:$('explorer').getBoundingClientRect().width;
  return [205,Math.max(205,Math.floor(Math.min(680,innerWidth*.52,width-sidebar-360)))];
}
function updateDetailsGrip(){
  if(detailsPanel.hidden)return;
  const [min,max]=detailsLimits();
  const value=Math.round(detailsPanel.getBoundingClientRect().width);
  detailsGrip.setAttribute('aria-valuemin',String(min));
  detailsGrip.setAttribute('aria-valuemax',String(max));
  detailsGrip.setAttribute('aria-valuenow',String(value));
  detailsGrip.setAttribute('aria-valuetext',value+' pixels');
}
function setDetailsWidth(value,persist=true){
  if(!Number.isFinite(value))return;
  const [min,max]=detailsLimits(),width=Math.round(Math.max(min,Math.min(max,value)));
  detailsLayout.style.setProperty('--details-width',width+'px');
  if(persist){try{localStorage.setItem(DETAILS_WIDTH_KEY,String(width));}catch{}}
  updateDetailsGrip();
}
try{
  const saved=Number(localStorage.getItem(DETAILS_WIDTH_KEY));
  if(Number.isFinite(saved)&&saved>=205&&saved<=680)detailsLayout.style.setProperty('--details-width',saved+'px');
}catch{}
let detailsDrag=null;
detailsGrip.addEventListener('pointerdown',e=>{
  if(e.button!==0||detailsDrag!==null)return;
  detailsDrag={id:e.pointerId,x:e.clientX,width:detailsPanel.getBoundingClientRect().width};
  detailsGrip.setPointerCapture(e.pointerId);detailsGrip.classList.add('dragging');e.preventDefault();
});
detailsGrip.addEventListener('pointermove',e=>{
  if(detailsDrag?.id!==e.pointerId)return;
  setDetailsWidth(detailsDrag.width+detailsDrag.x-e.clientX,false);
});
function finishDetailsDrag(e){
  if(detailsDrag?.id!==e.pointerId)return;
  const width=detailsPanel.getBoundingClientRect().width;
  detailsDrag=null;detailsGrip.classList.remove('dragging');
  if(width>0)setDetailsWidth(width);
  if(detailsGrip.hasPointerCapture(e.pointerId))detailsGrip.releasePointerCapture(e.pointerId);
}
for(const type of ['pointerup','pointercancel','lostpointercapture'])detailsGrip.addEventListener(type,finishDetailsDrag);
function resetDetailsWidth(){
  detailsLayout.style.removeProperty('--details-width');
  try{localStorage.removeItem(DETAILS_WIDTH_KEY);}catch{}
  updateDetailsGrip();
}
detailsGrip.addEventListener('dblclick',resetDetailsWidth);
detailsGrip.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','Home','End','Enter'].includes(e.key))return;
  e.preventDefault();e.stopPropagation();
  const [min,max]=detailsLimits(),current=detailsPanel.getBoundingClientRect().width;
  if(e.key==='Enter'){resetDetailsWidth();return;}
  setDetailsWidth(e.key==='Home'?min:e.key==='End'?max:current+(e.key==='ArrowLeft'?20:-20));
});
new ResizeObserver(updateDetailsGrip).observe(detailsPanel);
updateDetailsGrip();

matchMedia('(max-width:790px)').addEventListener('change',e=>{if(!e.matches){$('explorer').classList.remove('open');$('mobileVeil').classList.remove('visible');$('revealSidebar').hidden=!$('layout').classList.contains('sidebar-hidden');if(state.panel==='files')renderTree(true);}});

const replayMenus=[['replaySettings','replayOptions'],['replayMore','replayTools']];
function closeReplayMenus(restore=false){
  for(const [buttonId,panelId] of replayMenus){
    const button=$(buttonId),panel=$(panelId),wasOpen=!panel.hidden;
    panel.hidden=true;button.setAttribute('aria-expanded','false');
    if(wasOpen&&restore)button.focus({preventScroll:true});
  }
}
for(const [buttonId,panelId] of replayMenus){
  $(buttonId).addEventListener('click',()=>{
    const panel=$(panelId),open=panel.hidden;
    closeReplayMenus();
    if(open){panel.hidden=false;$(buttonId).setAttribute('aria-expanded','true');panel.querySelector('input,button')?.focus({preventScroll:true});}
  });
}
document.addEventListener('pointerdown',e=>{
  if(!e.target.closest('.replay-popover,.toolbar-menus'))closeReplayMenus();
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&replayMenus.some(([,id])=>!$(id).hidden)){e.stopImmediatePropagation();e.preventDefault();closeReplayMenus(true);}
},true);

function act(id){if(id==='play'){togglePlay();return;}stop();if(id==='first')navigate(()=>seek(0));if(id==='prev')seek(state.step-1);if(id==='next')seek(state.step+1);}
for(const id of ['first','prev','next','play'])$(id).addEventListener('click',()=>act(id));
$('scrub').min=1;$('scrub').max=engine.events.length;$('scrub').addEventListener('input',e=>{scrubOrigin??=captureRoute();stop();seek(Number(e.target.value)-1);});$('scrub').addEventListener('change',()=>{if(scrubOrigin){const before=scrubOrigin;scrubOrigin=null;recordNavigation(before);}});$('rangeStart').textContent='Action 1 · '+engine.events[0].stamp;$('rangeEnd').textContent='Action '+engine.events.length+' · '+engine.events.at(-1).stamp;$('step').max=engine.events.length;
$('jumpForm').addEventListener('submit',e=>{e.preventDefault();const d=Number($('day').value),t=$('clock').value.trim();if(!Number.isInteger(d)||d<1||!/^([01]\d|2[0-3]):[0-5]\d$/.test(t)){toast('Use valid D and 24-hour HH:MM.');return;}const n=engine.timeIndex(d,t);if(n<0||n>=engine.events.length){toast('Time is outside this replay.');return;}navigate(()=>{stop();seek(n);});});
$('stepForm').addEventListener('submit',e=>{e.preventDefault();const n=Number($('step').value);if(!Number.isInteger(n)||n<1||n>engine.events.length){toast('Invalid step number.');return;}navigate(()=>{stop();seek(n-1);});});
$('speed').addEventListener('input',e=>{const n=Number(e.target.value);if(Number.isFinite(n)&&n>=0.01&&n!==state.speed){state.speed=n;if(state.playing){playbackGeneration++;if(playbackTimer!==null)clearTimeout(playbackTimer);playbackTimer=null;schedulePlayback();}}});$('speed').addEventListener('change',e=>{if(!Number.isFinite(Number(e.target.value))||Number(e.target.value)<0.01){e.target.value=String(state.speed);toast('Enter a positive speed.');}});
$('wrap').addEventListener('click',()=>{state.wrap=!state.wrap;$('editorViewport').classList.toggle('wrapped',state.wrap);$('wrap').classList.toggle('wrap-active',state.wrap);$('wrap').setAttribute('aria-pressed',String(state.wrap));});$('onlySelected').addEventListener('change',e=>{state.only=e.target.checked;renderCode();});
$('switchView').addEventListener('click',()=>navigate(()=>{stop();state.override=$('terminalStage').hidden;render();}));$('copy').addEventListener('click',copySource);$('download').addEventListener('click',()=>{if(!state.file)return;downloadText(source()+'\n',state.file.split('/').at(-1));});
$('filetree').addEventListener('click',e=>{const f=e.target.closest('[data-file]'),d=e.target.closest('[data-dir]');if(f){navigate(()=>{stop();state.file=f.dataset.file;state.override=false;render(true);if(matchMedia('(max-width:790px)').matches)setSidebar(false);});}else if(d){const key=d.dataset.dir;state.closed.has(key)?state.closed.delete(key):state.closed.add(key);renderTree();}});
/* Source and terminal inspection never changes the replay time. */
const paletteButtons=[...document.querySelectorAll('.palettes [data-palette]')];
function applyPalette(name,announce=false){
  const chosen=paletteButtons.find(b=>b.dataset.palette===name)||paletteButtons[0];
  document.body.dataset.palette=chosen.dataset.palette;state.mode=chosen.dataset.palette;
  for(const b of paletteButtons){b.classList.toggle('active',b===chosen);b.setAttribute('aria-pressed',String(b===chosen));}
  if(announce){try{localStorage.setItem('genai-studio-syntax',state.mode);}catch{}toast(chosen.textContent+' syntax theme applied.');}
}
let savedPalette=null;try{savedPalette=localStorage.getItem('genai-studio-syntax');}catch{}
applyPalette(savedPalette||'editor');
for(const b of paletteButtons)b.addEventListener('click',()=>applyPalette(b.dataset.palette,true));
$('searchToggle').addEventListener('click',()=>{const hidden=!$('searchRow').hidden;$('searchRow').hidden=hidden;if(hidden){state.search='';$('fileSearch').value='';renderTree(true);}else $('fileSearch').focus();});$('fileSearch').addEventListener('input',e=>{state.search=e.target.value;renderTree();});
$('wideSidebar').addEventListener('click',()=>{const v=parseInt(getComputedStyle($('explorer')).width);$('layout').style.setProperty('--sidebar',v<380?'470px':'254px');});$('hideSidebar').addEventListener('click',()=>setSidebar(false));$('revealSidebar').addEventListener('click',()=>setSidebar(true));$('mobileFiles').addEventListener('click',()=>setSidebar(true));$('mobileVeil').addEventListener('click',()=>setSidebar(false));
function resize(el,axis){let start=0,original=0;el.addEventListener('pointerdown',e=>{if(e.button!==0)return;start=axis==='x'?e.clientX:e.clientY;original=axis==='x'?$('explorer').getBoundingClientRect().width:$('terminalPanel').getBoundingClientRect().height;el.setPointerCapture(e.pointerId);el.classList.add('dragging');e.preventDefault();});el.addEventListener('pointermove',e=>{if(!el.hasPointerCapture(e.pointerId))return;const diff=(axis==='x'?e.clientX:e.clientY)-start;const value=Math.max(axis==='x'?150:90,Math.min(axis==='x'?680:$('terminalStage').clientHeight,original+diff));if(axis==='x')$('layout').style.setProperty('--sidebar',`${value}px`);else $('terminalPanel').style.height=`${value}px`;});el.addEventListener('pointerup',e=>{if(el.hasPointerCapture(e.pointerId))el.releasePointerCapture(e.pointerId);el.classList.remove('dragging');});el.addEventListener('dblclick',()=>{if(axis==='x')$('layout').style.removeProperty('--sidebar');else $('terminalPanel').style.height='62%';});}
resize($('sidebarGrip'),'x');resize($('terminalResize'),'y');$('maximizeTerminal').addEventListener('click',()=>{$('terminalPanel').classList.toggle('maximized');});
document.addEventListener('keydown',e=>{
  if(!$('projectIntro').hidden||e.defaultPrevented||e.isComposing||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
  const target=e.target instanceof Element?e.target:null;
  if(target?.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role="textbox"],[role="slider"]'))return;
  if(e.key===' '&&e.repeat){e.preventDefault();return;}
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();stop();seek(state.step+(e.key==='ArrowLeft'?-1:1));
  }else if(e.key===' '&&!target?.closest('button,a,[role="button"]')){
    e.preventDefault();if(!e.repeat)togglePlay();
  }
});

for(const id of ['railFiles','mobileTabFiles'])$(id).addEventListener('click',()=>navigate(()=>setPanel('files')));
for(const id of ['railStages','mobileTabStages'])$(id).addEventListener('click',()=>navigate(()=>setPanel('stages')));
$('stageList').addEventListener('click',e=>{
  const toggle=e.target.closest('[data-expand]');
  if(toggle){const i=Number(toggle.dataset.expand);expandedPhases.has(i)?expandedPhases.delete(i):expandedPhases.add(i);renderStages();$('stageList').querySelector('[data-expand="'+i+'"]')?.focus({preventScroll:true});return;}
  const chapter=e.target.closest('[data-chapter]');
  if(chapter){navigate(()=>{stop();seek(Number(chapter.dataset.chapter));if(matchMedia('(max-width:790px)').matches)setSidebar(false);});return;}
  const phase=e.target.closest('[data-stage]');
  if(phase){navigate(()=>{stop();expandedPhases.add(Number(phase.dataset.phaseIndex));seek(Number(phase.dataset.stage));renderStages(true);});}
});
$('showCode').addEventListener('click',()=>navigate(()=>{stop();state.override=false;render()}));$('showTerminal').addEventListener('click',()=>navigate(()=>{stop();state.override=true;render()}));
for(const [id,axis] of [['sidebarGrip','x'],['terminalResize','y']])$(id).addEventListener('keydown',e=>{const dirs=axis==='x'?['ArrowLeft','ArrowRight']:['ArrowUp','ArrowDown'];if(!dirs.includes(e.key))return;e.preventDefault();e.stopPropagation();const diff=e.key===dirs[0]?-20:20;if(axis==='x')$('layout').style.setProperty('--sidebar',Math.max(150,Math.min(680,$('explorer').getBoundingClientRect().width+diff))+'px');else $('terminalPanel').style.height=Math.max(90,Math.min($('terminalStage').clientHeight,$('terminalPanel').getBoundingClientRect().height+diff))+'px'});
const implemented=engine.commitDetails.length,planned=project.plannedPhaseCount;
$('projectProgress').innerHTML=Array.from({length:planned},(_,i)=>`<span class="${i<implemented?'complete':''}"></span>`).join('');
$('projectProgress').setAttribute('aria-valuemax',String(planned));$('projectProgress').setAttribute('aria-valuenow',String(implemented));$('projectProgressText').textContent=`${implemented} of ${planned} implemented · ${Math.round(implemented/planned*100)}%`;
// Browser navigation: one entry per deliberate destination, not per playback frame.
const projectIntro=$('projectIntro'),workspace=$('layout'),overviewLink=$('showIntro');
let replayVisited=false,scrubOrigin=null;
const routeCache=new Map();
let routeSequence=0,activeRouteId=null;
const makeRouteId=()=>Date.now().toString(36)+'-'+(++routeSequence)+'-'+Math.random().toString(36).slice(2,8);
function setIntro(open,focus=true){
  if(open){stop();closeReplayMenus();$('introResume').hidden=!replayVisited;projectIntro.scrollTop=0;}
  projectIntro.hidden=!open;workspace.hidden=open;
  document.querySelector('.statusbar').hidden=open;
  $('app').classList.toggle('intro-open',open);
  if(!open){replayVisited=true;if(focus)overviewLink.focus({preventScroll:true});}
  else if(focus)$('introTitle').focus({preventScroll:true});
}
function enterReplay(action){
  setIntro(false,false);
  if(Number.isInteger(action)){stop();seek(action);}
  else render(true);
  overviewLink.focus({preventScroll:true});
}
function captureRoute(){
  return {screen:projectIntro.hidden?'replay':'intro',step:state.step,file:state.file,override:state.override,panel:state.panel,scroll:projectIntro.scrollTop};
}
function fromURL(){
  const q=new URLSearchParams(location.search),phase=engine.commitDetails.find(c=>String(c.id)===q.get('phase'));
  const n=Number(q.get('step')),hasStep=q.has('step')&&Number.isInteger(n)&&n>=1&&n<=engine.events.length;
  const screen=q.get('intro')==='1'||(!phase&&!hasStep)?'intro':'replay';
  return {screen,step:hasStep?n-1:phase?.from??0,file:q.get('file'),override:q.get('view')==='editor'?false:q.get('view')==='terminal'?true:null,panel:q.get('panel')==='stages'?'stages':'files',scroll:0};
}
function routeURL(route){
  const url=new URL(location.href),q=url.searchParams;
  for(const k of ['intro','phase','step','file','view','panel'])q.delete(k);
  if(route.screen==='intro')q.set('intro','1');
  else{
    const phase=engine.commitDetails[engine.events[route.step]?.commit??0];
    if(phase)q.set('phase',String(phase.id));
    q.set('step',String(route.step+1));
    if(route.file)q.set('file',route.file);
    if(route.override!==null)q.set('view',route.override?'terminal':'editor');
    if(route.panel==='stages')q.set('panel','stages');
  }
  return url.href;
}
function cacheRoute(id,route){
  if(id)routeCache.set(id,route);
}
function sameRoute(a,b){
  if(a.screen!==b.screen)return false;
  if(a.screen==='intro')return true;
  return a.step===b.step&&a.file===b.file&&a.override===b.override&&a.panel===b.panel;
}
function recordNavigation(before){
  const after=captureRoute();
  if(sameRoute(before,after))return;
  cacheRoute(activeRouteId,before);
  history.replaceState({genaiRoute:activeRouteId,route:before},'',before.screen==='replay'?routeURL(before):location.href);
  activeRouteId=makeRouteId();
  cacheRoute(activeRouteId,after);
  history.pushState({genaiRoute:activeRouteId,route:after},'',routeURL(after));
}
function navigate(action){
  scrubOrigin=null;
  const before=captureRoute();
  action();
  recordNavigation(before);
}
function restoreRoute(route,focus=true){
  stop();closeReplayMenus();scrubOrigin=null;
  if(route.screen==='intro'){
    setIntro(true,focus);
    projectIntro.scrollTop=route.scroll||0;
    return;
  }
  setIntro(false,false);
  seek(route.step);
  if(route.file&&engine.snapshot(state.step).has(route.file))state.file=route.file;
  state.override=typeof route.override==='boolean'?route.override:null;
  if(route.panel!==state.panel){setPanel(route.panel==='stages'?'stages':'files');if(matchMedia('(max-width:790px)').matches)setSidebar(false);}
  render(true);
  if(focus)overviewLink.focus({preventScroll:true});
}
overviewLink.addEventListener('click',()=>navigate(()=>setIntro(true)));
$('introStart').addEventListener('click',()=>navigate(()=>enterReplay(0)));
$('introFinal').addEventListener('click',()=>navigate(()=>enterReplay(engine.events.length-1)));
$('introResume').addEventListener('click',()=>navigate(()=>enterReplay()));
projectIntro.addEventListener('click',e=>{
  const button=e.target.closest('[data-intro-phase]');
  if(!button)return;
  const phase=engine.commitDetails.find(c=>String(c.id)===button.dataset.introPhase);
  if(phase)navigate(()=>enterReplay(phase.from));
});
window.addEventListener('popstate',e=>{
  cacheRoute(activeRouteId,captureRoute());
  activeRouteId=e.state?.genaiRoute||makeRouteId();
  restoreRoute(routeCache.get(activeRouteId)||e.state?.route||fromURL());
  const restored=captureRoute();cacheRoute(activeRouteId,restored);
  history.replaceState({genaiRoute:activeRouteId,route:restored},'',restored.screen==='replay'?routeURL(restored):location.href);
});
const initialRoute=fromURL();
activeRouteId=history.state?.genaiRoute||makeRouteId();
seek(initialRoute.step);
restoreRoute(initialRoute,false);
cacheRoute(activeRouteId,captureRoute());
history.replaceState({genaiRoute:activeRouteId,route:captureRoute()},'',location.href);
