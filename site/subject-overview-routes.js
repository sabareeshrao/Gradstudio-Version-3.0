/* Known GradStudio subjects, including visible placeholder cards. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.gsSubjectOverviewRoutes=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const all=new Set(["machine-learning","deep-learning","reinforcement-learning","natural-language-processing","computer-vision","speech-and-audio-ai","knowledge-representation-and-reasoning","fuzzy-logic","probabilistic-ai","computational-intelligence","generative-ai","large-language-models","multimodal-ai","agentic-ai","multi-agent-systems","retrieval-augmented-generation","artificial-general-intelligence","ai-engineering","mlops","llmops","ai-infrastructure-and-accelerated-computing","ai-safety-security-and-alignment","python","java","javascript","typescript","c","cpp","csharp","go","rust","kotlin","swift","php","html","css","react","angular","vuejs","nextjs","nodejs","spring-boot","django","fastapi","dotnet","flutter","aws","azure","google-cloud-platform","docker","kubernetes","terraform","jenkins","github-actions","ansible","linux","bash","sql","postgresql","mysql","mongodb","redis","apache-kafka","apache-spark","elasticsearch","snowflake","data-engineering","data-analytics","data-structures-and-algorithms","system-design","computer-networking","operating-systems","computer-architecture","computer-hardware","distributed-systems","microservices","api-engineering","cybersecurity","software-testing","git-and-github","site-reliability-engineering","software-architecture","r","bootstrap","sass","jquery","sqlite","xml","json","data-science","numpy","pandas","scipy","matplotlib","statistics","mathematics","microsoft-excel","power-bi","raspberry-pi","playwright","pytorch","tensorflow","hugging-face","langchain","vector-databases","graph-databases","cuda-programming","internet-of-things","embedded-systems","blockchain","cryptography","ui-ux-design","game-development","parallel-computing","high-performance-computing","selenium","big-data-and-hadoop","frontend","backend-development","full-stack-development","devops","computer-science","bi-analyst","product-manager","forward-deployed-engineer","claude-code","codex","vibe-coding","prompt-engineering","inference-engineering","android","ios","react-native","swift-ui","aspnet-core","laravel","ruby","ruby-on-rails","graphql","software-design-architecture","python-data-analysis"]),published=new Set(["machine-learning","deep-learning","natural-language-processing","generative-ai","large-language-models","agentic-ai","ai-engineering","python","java","spring-boot","aws","linux","sql","pytorch","backend-development","full-stack-development"]);
function known(slug){return all.has(slug);}
function fromPath(path,params){
 const subjectPath=path.match(/^subjects\/(?:artificial-intelligence|non-artificial-intelligence)\/([a-z0-9-]+)\/(?:index|sections)\.html$/);
 let slug=subjectPath?.[1];
 if(path==='subjects/learning/workspace/index.html')slug=params.get('subject')||'machine-learning';
 if(path==='subjects/learning/topic-workspace/index.html')slug=params.get('subject');
 if(!known(slug))return null;
 const deep=['section','chapter','topic'].some(k=>params.has(k));
 if(deep&&published.has(slug))return null;
 return slug;
}
function fromHash(hash){const match=String(hash||'').match(/^#missing-subjects\/([a-z0-9-]+)(?:\/)?$/);return match&&known(match[1])?match[1]:null;}
return {known,fromPath,fromHash,subjects:[...all],published:[...published]};
});
