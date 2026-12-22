// Regression checks on the built homepage at real CSS viewport widths.
// Use the Chrome already installed on the staging CI runner.
import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync, readFileSync } from 'node:fs';
import { resolve, extname, sep } from 'node:path';
import { spawn } from 'node:child_process';

const dist = resolve(process.argv[2] || 'dist');
const chipsOnly = process.argv.includes('--chips-only');
const homeOnly = process.argv.includes('--home-only');
const footerOnly = process.argv.includes('--footer-only');
const fixture = `<!doctype html><meta charset="utf-8"><style>body{margin:0}iframe{display:block;border:0}</style>
<pre id="result">PENDING</pre><script>
const assert = (condition,message) => { if (!condition) throw Error(message); };
const wait = ms => new Promise(resolve => setTimeout(resolve,ms));
(async () => {
  const frame = document.createElement('iframe');
  frame.style.width = '390px'; frame.style.height = '844px';
  const results=[];
  if (!${chipsOnly}) {
  const loaded = new Promise(resolve => frame.onload = resolve);
  frame.src = '/templates/homepage-coverflow/';
  document.body.append(frame);
  await loaded;
  const d=frame.contentDocument,w=frame.contentWindow;
  const q=s=>d.querySelector(s),qa=s=>[...d.querySelectorAll(s)];
  const rect=s=>(typeof s==='string'?q(s):s).getBoundingClientRect();
  const style=d.createElement('style');style.textContent='*,*::before,*::after{transition:none!important;animation:none!important}';d.head.append(style);
  await wait(150);
  // The real footer is deliberately suppressed in embedded frames (e.g. notebook
  // previews). Only the local test server removes that guard for this fixture,
  // so the actual generated footer can be measured at real viewport widths.
  const footerScript=d.createElement('script');
  footerScript.src='/templates/homepage-coverflow/footer-nav-ui21-22.js?__test_frame=1';
  const footerLoaded=new Promise((yes,no)=>{footerScript.onload=yes;footerScript.onerror=no;});
  d.body.append(footerScript);await footerLoaded;
  const footer=q('#gs-site-footer'),columns=q('.gs-footer-columns'),bottom=q('.gs-footer-bottom'),art=q('.gs-footer-art img');
  assert(footer&&art&&columns&&bottom,'Artwork footer not mounted');
  assert(qa('.gs-footer-group').length===4,'Footer is missing a desktop link group');
  for(const width of [320,390,430,620,768,1280]){
    frame.style.width=width+'px';await wait(70);
    const f=rect(footer),image=rect(art);
    assert(w.innerWidth===width,'Footer viewport mismatch '+width);
    assert(w.getComputedStyle(columns).gridTemplateColumns.split(' ').length===4,'Footer stacked at '+width);
    assert(w.getComputedStyle(bottom).flexWrap==='nowrap'||width>800,'Footer bottom links wrap at '+width);
    assert(f.left>=-1&&f.right<=width+1,'Footer horizontally overflows at '+width);
    assert(Math.abs(image.width-f.width)<2&&Math.abs(image.height-f.height)<2&&w.getComputedStyle(art).objectFit==='cover','Footer artwork is distorted or cropped to the wrong box at '+width);
    if(width<=800){
      assert(f.height<=width*.8,'Footer too tall at '+width+': '+f.height);
      assert(parseFloat(w.getComputedStyle(q('.gs-footer-inner')).paddingTop)<=width*.22,'Footer artwork spacing is bulky at '+width);
      for(const group of qa('.gs-footer-group')){
        const g=rect(group);
        for(const link of group.querySelectorAll('a,h2')){
          const r=rect(link);
          assert(r.left>=g.left-1&&r.right<=g.right+1,'Footer item overflows its column at '+width+': '+link.textContent);
          assert(r.bottom<=f.bottom+1,'Footer link clipped at '+width);
        }
      }
      const children=[...bottom.children].map(rect);
      for(const r of children)assert(r.left>=f.left-1&&r.right<=f.right+1,'Footer bottom link overflows at '+width);
    }
  }
  results.push('desktop-style footer passed at 320–1280px');
  if (${footerOnly}) {
    document.getElementById('result').textContent='GS_HOME_PASS '+results.join('; ');
    return;
  }
  frame.style.width='390px';await wait(100);
  const cards=qa('.gs-research-card'),next=q('.gs-research-next'),prev=q('.gs-research-prev');
  assert(cards.length===11,'Expected eleven featured research papers');
  for(const card of cards){
    const cover=card.querySelector('.gs-research-cover'),read=card.querySelector('.gs-research-read');
    const dest=new URL(read.href);
    assert(dest.searchParams.get('subject')==='research-paper-'+card.dataset.paper || (dest.origin!==w.location.origin && dest.protocol==='https:'),'Research card has no valid lesson/original source destination');
    if(card.dataset.active==='true'){
      assert(cover.tagName==='A'&&cover.href===read.href,'Expanded cover and lesson button destinations differ');
      assert(!cover.hasAttribute('aria-expanded'),'Expanded cover must open the lesson');
    }else{
      assert(!cover.hasAttribute('href')&&cover.getAttribute('role')==='button'&&cover.getAttribute('aria-expanded')==='false','Collapsed cover must expand, not navigate');
      assert(cover.getAttribute('aria-controls')===card.querySelector('.gs-research-detail').id,'Collapsed cover has no accessible expansion target');
    }
  }
  for(const width of [320,360,390,430,620,768,1024,1280]){
    frame.style.width=width+'px';await wait(65);
    assert(w.innerWidth===width,'Viewport does not match '+width);
    const cardPanel=rect('.gs-studio-panel'),hero=rect('.gs-saturn-hero'),copy=rect('.gs-saturn-copy'),art=rect('.gs-saturn-art'),img=rect('.gs-saturn-art img');
    if(width<=1100){
      assert(Math.abs(img.width/img.height-1944/809)<.03,'Hero artwork cropped at '+width);
      assert(art.left>copy.left&&art.top<copy.bottom&&art.bottom>copy.top,'Hero artwork stacked at '+width);
      assert(img.right<=hero.right+2,'Hero artwork clipped at '+width);
      assert(Math.abs(art.top-hero.top)<2,'Hero artwork not aligned to top at '+width);
      const lead=q('.gs-saturn-intro strong'),leadStyle=w.getComputedStyle(lead);
      assert(rect(lead).height<=parseFloat(leadStyle.lineHeight)*1.1+1,'Hero lead wraps instead of desktop proportions at '+width);
      const actions=rect('.gs-studio-actions'),intro=rect('.gs-studio-intro');
      assert(Math.abs(cardPanel.width/cardPanel.height-2.42)<.06,'Studio desktop aspect ratio changed at '+width);
      assert(actions.width/cardPanel.width<=.42,'Studio actions crowd the artwork at '+width);
      assert(actions.left>=intro.left-1&&actions.right<=intro.right+1,'Studio actions overflow the center at '+width);
      const studioZ=Number(w.getComputedStyle(q('.gs-studio-intro')).zIndex);
      for(const wall of qa('.gs-studio-wall'))assert(Number(w.getComputedStyle(wall).zIndex)<studioZ,'Studio thumbnails overlap controls at '+width);
    }
    if(width<=760){
      const header=rect('#gs-sticky-nav');
      assert(header.height<=50,'Oversized mobile header at '+width);
      for(const a of qa('#gs-sticky-nav nav > a, #gs-account-chip')){
        const r=rect(a);if(r.width>0)assert(r.right<=width+1&&r.left>=-1,'Header control overflow at '+width);
      }
      assert(cardPanel.width/cardPanel.height>=1.9,'Studio is taller than desktop proportion at '+width);
      for(const c of qa('.gs-studio-wall-column:nth-child(even)'))assert(w.getComputedStyle(c).display!=='none','Desktop Studio column hidden at '+width);
      assert(w.getComputedStyle(q('#id-20 .gs20-grid')).gridTemplateColumns.split(' ').length===2,'Library stacked at '+width);
    }
    if(width<=800){
      while(!prev.disabled)prev.click();
      for(let i=0;i<cards.length;i++){
        const card=cards[i],box=rect(card),detail=card.querySelector('.gs-research-detail'),button=card.querySelector('.gs-research-read');
        assert(card.dataset.active==='true','Carousel next/previous failed for paper '+(i+1));
        assert(card.querySelector('.gs-research-cover').href===button.href,'Expanded cover lost its destination at '+width);
        assert(detail.scrollHeight<=detail.clientHeight+2,'Paper '+(i+1)+' needs vertical scroll at '+width);
        const text=['.gs-research-year','h3','.gs-research-summary'].map(sel=>{
          const n=detail.querySelector(sel),range=d.createRange();range.selectNodeContents(n);
          return [...range.getClientRects()];
        }).flat();
        for(const r of text)assert(r.top>=box.top-1&&r.bottom<=box.bottom+1,'Paper '+(i+1)+' text clipped at '+width);
        const action=rect(button);
        assert(action.top>=Math.max(...text.map(r=>r.bottom))-1&&action.bottom<=box.bottom+1,'Paper '+(i+1)+' action clipped/overlapping at '+width);
        if(i<cards.length-1)next.click();
      }
      while(!prev.disabled)prev.click();
      const first=rect(cards[0]),rail=rect('.gs-research-rail');
      assert(first.width<rail.width-12,'Next cover not visible at '+width);
    }
    results.push(width+'px passed');
  }
  // A first click on every collapsed cover expands it without navigating.
  // The second click opens the selected cover or its detail on phone/desktop.
  frame.style.width='390px';await wait(100);
  while(!prev.disabled)prev.click();
  const homepage=w.location.href;
  for(let i=1;i<cards.length;i++){
    const card=cards[i],cover=card.querySelector('.gs-research-cover');
    assert(!cover.hasAttribute('href'),'Inactive card is unexpectedly a link');
    cover.click();await wait(25);
    assert(w.location.href===homepage&&frame.contentDocument===d,'First tap navigated instead of expanding paper '+card.dataset.paper);
    assert(card.dataset.active==='true'&&card.querySelector('.gs-research-detail').getAttribute('aria-hidden')==='false','First tap did not expand paper '+card.dataset.paper);
    assert(cover.href===card.querySelector('.gs-research-read').href,'Expanded cover does not open its lesson');
    assert(cards[i-1].dataset.active==='false'&&!cards[i-1].querySelector('.gs-research-cover').hasAttribute('href'),'Previously expanded cover did not collapse');
  }
  // Select a paper with a built lesson, then tap its expanded cover again.
  const mobileCard=cards[1],mobileCover=mobileCard.querySelector('.gs-research-cover');
  mobileCover.click();await wait(40);
  assert(mobileCard.dataset.active==='true'&&w.location.href===homepage,'Mobile first tap did not expand BERT');
  const mobileNav=new Promise(resolve=>frame.onload=resolve);
  mobileCover.click();await mobileNav;
  assert(new URL(frame.contentWindow.location.href).searchParams.get('subject')==='research-paper-'+mobileCard.dataset.paper,'Mobile second tap did not open lessons');
  // Reload at desktop width and click the expanded description itself.
  frame.style.width='1280px';
  const desktopLoaded=new Promise(resolve=>frame.onload=resolve);
  frame.src='/templates/homepage-coverflow/';await desktopLoaded;await wait(150);
  const desktopDoc=frame.contentDocument,desktopWin=frame.contentWindow;
  const desktopCard=desktopDoc.querySelector('.gs-research-card[data-paper="3"]');
  const desktopCover=desktopCard.querySelector('.gs-research-cover');
  const desktopHome=desktopWin.location.href;
  desktopCover.click();await wait(50);
  assert(desktopCard.dataset.active==='true'&&desktopWin.location.href===desktopHome,'Desktop first click did not expand AlexNet');
  const desktopNav=new Promise(resolve=>frame.onload=resolve);
  desktopCard.querySelector('.gs-research-summary').click();await desktopNav;
  assert(new URL(frame.contentWindow.location.href).searchParams.get('subject')==='research-paper-3','Desktop detail click did not open lessons');
  results.push('research expand-then-open passed on phone and desktop');
  }
  // Exercise the actual explore pages, including every mobile chip selector.
  if (!${homeOnly}) for(const domain of ['intelligence','engineering']){
    const loaded = new Promise(resolve=>frame.onload=resolve);
    frame.style.width='390px';
    frame.src='/subjects/explore-'+domain+'/';
    if(!frame.isConnected)document.body.append(frame);
    await loaded;await wait(180);
    const doc=frame.contentDocument,win=frame.contentWindow;
    const select=()=>[...doc.querySelectorAll('.gs-chip-slider > .gs-chip-track')];
    const expected=domain==='intelligence'?2:4;
    for(const width of [320,390,620,800]){
      frame.style.width=width+'px';await wait(100);
      const rails=select();
      assert(rails.length===expected,'Missing '+domain+' chip slider at '+width);
      for(const track of rails){
        const wrapper=track.parentElement,box=track.getBoundingClientRect(),chips=[...track.querySelectorAll(':scope > button')];
        assert(chips.length>=2,'Empty chip slider');
        const first=chips[0].getBoundingClientRect();
        assert(win.getComputedStyle(track).display==='flex'&&win.getComputedStyle(track).flexWrap==='nowrap'&&win.getComputedStyle(track).overflowX==='auto','Chips are not independently swipeable: '+domain+' / '+track.closest('.collection')?.id);
        assert(box.width>0&&box.width<=wrapper.clientWidth+1,'Chip slider overflows its container');
        assert(box.height<=40,'Chip slider is bulky at '+width+' / '+domain+' / '+track.closest('.collection')?.id+' / '+box.height);
        for(const chip of chips){
          const r=chip.getBoundingClientRect();
          assert(Math.abs(r.top-first.top)<1&&r.height<=31,'Chip wraps or is oversized at '+width+' / '+domain+' / '+track.closest('.collection')?.id+' / '+r.height);
          assert(win.getComputedStyle(chip).whiteSpace==='nowrap','Chip label wraps');
        }
      }
    }
    frame.style.width='390px';await wait(200);
    // Headless virtual-time can delay the iframe's native resize event.
    // Flush its new geometry and exercise the actual registered resize handler.
    doc.documentElement.getBoundingClientRect();
    win.dispatchEvent(new win.Event('resize'));
    await wait(100);
    const track=select()[0],wrapper=track.parentElement;
    track.getBoundingClientRect();await wait(200);
    const chips=[...track.querySelectorAll(':scope > button')],last=chips[chips.length-1];
    const next=wrapper.querySelector('.gs-chip-arrow--next');
    const feature=doc.querySelector(domain==='intelligence'?'#row-1 .open-selected':'.eng-fan-label a');
    const startingHref=feature.href;
    const featureCards=[...doc.querySelectorAll(domain==='intelligence'?'#row-1 .fan-card':'.eng-fan .eng-fan-card')];
    assert(featureCards.length===chips.length,'Selector and featured card counts differ for '+domain);
    assert(!next.hidden&&!next.disabled&&track.scrollWidth>track.clientWidth,'Missing scroll affordance for '+domain+' / hidden='+next.hidden+' disabled='+next.disabled+' / '+track.clientWidth+' of '+track.scrollWidth+' / left='+track.scrollLeft);
    const scrollBefore=track.scrollLeft;
    next.click();await wait(180);
    assert(track.scrollLeft>scrollBefore+2,'Chip carousel next control does not scroll: '+domain+' / '+scrollBefore+' -> '+track.scrollLeft+' / '+track.clientWidth+' of '+track.scrollWidth);
    assert(chips[0].getAttribute('aria-pressed')==='true','Scrolling unexpectedly changes the featured subject');
    last.click();await wait(150);
    assert(last.getAttribute('aria-pressed')==='true'&&feature.href!==startingHref,'Chip selection does not open the selected featured subject: '+domain+' / '+last.textContent+' / '+last.getAttribute('aria-pressed')+' / '+feature.href);
    for(let i=0;i<chips.length;i++){
      chips[i].click();await wait(25);
      assert(chips[i].getAttribute('aria-pressed')==='true','Wrong active chip: '+domain+' / '+chips[i].textContent);
      const actual=new URL(feature.href),expectedHref=new URL(featureCards[i].href);
      const subject=url=>url.searchParams.get('subject')||url.pathname.split('/').filter(Boolean).slice(-2,-1)[0];
      assert(subject(actual)===subject(expectedHref),'Featured link does not match chip: '+domain+' / '+chips[i].textContent);
    }
    await wait(100);
    const bounds=track.getBoundingClientRect(),chosen=last.getBoundingClientRect();
    assert(chosen.left>=bounds.left-2&&chosen.right<=bounds.right+2,'Selected chip is not kept in view');
    frame.style.width='1024px';await wait(200);
    for(const desktopTrack of select()){
      assert(win.getComputedStyle(desktopTrack.parentElement).display==='contents','Mobile wrapper affects desktop: '+domain);
      for(const arrow of desktopTrack.parentElement.querySelectorAll('.gs-chip-arrow'))assert(win.getComputedStyle(arrow).display==='none','Mobile chip arrows appear on desktop');
    }
    frame.style.width='390px';await wait(200);
    assert(select().length===expected,'Chip rails did not remount on resize');
    results.push(domain+' chip rails passed');
  }
  document.getElementById('result').textContent='GS_HOME_PASS '+results.join('; ');
})().catch(e=>document.getElementById('result').textContent='GS_HOME_FAIL '+e.message);
</script>`;

const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.woff2':'font/woff2'};
const server=createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost');
  if(url.pathname==='/__home-test__'){res.setHeader('Content-Type','text/html; charset=utf-8');res.end(fixture);return;}
  let path=resolve(dist,'.'+decodeURIComponent(url.pathname));
  if(path!==dist&&!path.startsWith(dist+sep)){res.writeHead(403).end();return;}
  if(existsSync(path)&&statSync(path).isDirectory())path=resolve(path,'index.html');
  if(!existsSync(path)||!statSync(path).isFile()){res.writeHead(404).end();return;}
  if(url.pathname==='/templates/homepage-coverflow/footer-nav-ui21-22.js'&&url.searchParams.get('__test_frame')==='1'){
    const source=readFileSync(path,'utf8');
    res.setHeader('Content-Type','text/javascript; charset=utf-8');
    res.end(source.replace('window.top!==window.self||',''));return;
  }
  res.setHeader('Content-Type',types[extname(path)]||'application/octet-stream');
  const stream=createReadStream(path);stream.on('error',()=>res.destroy());res.on('close',()=>stream.destroy());stream.pipe(res);
});
await new Promise((yes,no)=>{server.once('error',no);server.listen(0,'127.0.0.1',yes);});
try{
  const browser=process.env.CHROME_BIN||'google-chrome';
  const child=spawn(browser,['--headless','--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--disable-background-networking','--force-prefers-reduced-motion','--virtual-time-budget=35000','--dump-dom','http://127.0.0.1:'+server.address().port+'/__home-test__']);
  let stdout='',stderr='';
  child.stdout.on('data',s=>stdout+=s);child.stderr.on('data',s=>stderr=(stderr+s).slice(-4000));
  const timeout=setTimeout(()=>child.kill('SIGKILL'),90000);
  let code;try{code=await new Promise((yes,no)=>{child.on('error',no);child.on('close',yes);});}finally{clearTimeout(timeout);}
  const status=stdout.match(/<pre id="result">([^<]*)<\/pre>/)?.[1];
  if(code!==0||!status?.startsWith('GS_HOME_PASS'))throw Error('Homepage regression: '+(status||stderr||'no result'));
  console.log(status);
}finally{server.closeAllConnections();await new Promise(r=>server.close(r));}
