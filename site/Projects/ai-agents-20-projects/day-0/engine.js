export function makeEngine(project) {
  const events=[],files=new Map(),commitDetails=[];
  const pad=n=>String(n).padStart(2,'0');
  for(const [c,stage] of project.stages.entries()){
    const from=events.length;
    for(const action of stage.actions){
      const index=events.length,m=project.startMinute+index;
      const day=Math.floor(m/1440)+1,time=pad(Math.floor(m%1440/60))+':'+pad(m%60);
      if(action.kind==='create')files.set(action.file,{language:action.language});
      events.push({...action,index,day,time,stamp:'D'+pad(day)+' '+time,commit:c});
    }
    commitDetails.push({id:stage.id,sha:'Step '+pad(stage.id),title:stage.title,mode:'Guided development',from,to:events.length-1});
  }
  let cursor=-1,state=new Map(),history=new Map();
  function snapshot(at, includeRemoved = false){
    at=Math.max(-1,Math.min(events.length-1,Math.floor(at)));
    if(at<cursor){cursor=-1;state=new Map();history=new Map();}
    for(let i=cursor+1;i<=at;i++){
      const e=events[i];
      if(e.kind==='create'){
        // Tool-generated files appear atomically, with all lines sharing the command timestamp.
        const generated=(e.generatedLines||[]).map(text=>({text,addedAt:e.index}));
        state.set(e.file,[...generated]);
        history.set(e.file,[...generated]);
        if(e.generatedAppend){
          const target=e.generatedAppend.file;
          const live=state.get(target),display=history.get(target);
          if(!live||!display)throw new Error('Generated append requires an existing file: '+target);
          const rows=e.generatedAppend.lines.map(text=>({text,addedAt:e.index}));
          live.push(...rows);
          display.push(...rows);
        }
      }else if(e.kind==='add'||e.kind==='insert'){
        const live=state.get(e.file),display=history.get(e.file);
        const row={text:e.text,addedAt:e.index};
        const next=live[e.at];
        const position=next?display.indexOf(next):display.length;
        display.splice(position,0,row);
        live.splice(e.at,0,row);
      }else if(e.kind==='strike'){
        state.get(e.file)[e.at].struck=e.index;
      }else if(e.kind==='remove'){
        const row=state.get(e.file).splice(e.at,1)[0];
        row.struck??=e.index;
        row.removedAt=e.index;
      }
    }
    cursor=at;
    return includeRemoved?history:state;
  }
  function timeIndex(day,time){const [h,m]=time.split(':').map(Number);return (day-1)*1440+h*60+m-project.startMinute;}
  return {events,files,commitDetails,snapshot,timeIndex};
}
