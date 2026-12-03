import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {normalize} from './model.mjs';
// Historical public files are import evidence, never runtime inputs.
const legacy = new URL('https://yehia224.github.io/Knowledge-Atlas/');
const old=(path,id)=>new URL(path+(id?'#'+encodeURIComponent(id):''),legacy).href;
const key=v=>normalize(v).replaceAll(' ','');
const workspaceProjects={forest:'forest',design:'design',protocols:'protocols',hvac:'hvac'};
const safe=(value,base=legacy)=>{if(typeof value!=='string'||!value.trim())return null;try{const u=new URL(value,base);return ['http:','https:'].includes(u.protocol)?u.href:null;}catch{return null;}};
const routes={
 'world-of-work':'explore.html',energy:'energy-preview.html',research:'explore.html',unified:'recovery.html',
 forest:'workspaces.html?project=forest',design:'workspaces.html?project=design',
 hvac:'workspaces.html?project=hvac',protocols:'workspaces.html?project=protocols'
};
const aliases={
 'E:n_engineering_building_01':['HVAC','تكييف','تبريد وتكييف'],
 'W:hvac_design_engineer':['HVAC engineer','مهندس تكييف','مهندس تصميم تكييف'],
 'E:n_work_roles_01':['مهندس تكييف']
};
const libraryUrl = new URL('sources/',legacy);
export function recoverHistoricalAtlas({historic,context,hvac,workspaces,projects,terms,sources}) {
 const nodes=new Map(), allEdges=new Map(), adj=new Map();
 const addNode = n => {
   if(!n.id||!n.label||nodes.has(n.id)) throw Error('Invalid / duplicate record: '+n.id);
   nodes.set(n.id,n); adj.set(n.id,[]);
 };
 const addEdge = e => {
   if(!nodes.has(e.subject)||!nodes.has(e.object)||allEdges.has(e.id)) throw Error('Invalid / duplicate relation: '+e.id);
   allEdges.set(e.id,e); adj.get(e.subject).push(e);
   if(e.subject!==e.object) adj.get(e.object).push(e);
 };
 for(const n of historic.nodes) addNode({...n,collection:n.group,source:old('explore.html',n.id),aliases:aliases[n.id]??[]});
 for(const e of historic.edges) addEdge(e);
 const remap=new Map();
 const canvasBase = new URL('canvas/',legacy);
 for (const n of context.nodes) {
   // Reuse only explicitly linked, name-matching historic records. Similar titles alone never merge.
   const u=n.link?safe(n.link,canvasBase):null, parsed=u?new URL(u):null;
   const id=parsed?.pathname===new URL('explore.html',legacy).pathname ? decodeURIComponent(parsed.hash.slice(1)) : null;
   const known=nodes.get(id);
   if(known && key(known.label)===key(n.label)){remap.set(n.id,id);continue;}
   const cid='C:'+n.id;remap.set(n.id,cid);
   addNode({id:cid,label:n.label,type:n.type,collection:'C',status:'Contextual view · provisional',
     summary:n.summary??'',source:u??old('canvas/'),origin:n.origin,
     aliases:n.id==='autocad'?['أوتوكاد','اوتوكاد']:n.id==='temperature'?['درجة الحرارة']:[]});
 }
 context.edges.forEach((e,i)=>addEdge({id:'C:edge-'+(i+1),subject:remap.get(e.from),object:remap.get(e.to),
   predicate:e.label,layer:['practice','knowledge'].includes(e.kind)?'context-typed':'context-view',status:'Contextual · not a canonical assertion',origin:e.origin,
   source:e.ref?.startsWith('http')||e.ref?.startsWith('.')?safe(e.ref,canvasBase):null,sourceRef:e.ref}));
 for (const p of projects.projects) {
   const id='P:'+p.id;addNode({id,label:p.name,type:'Project',collection:'P',summary:p.desc,status:p.state,
     source:old(routes[p.id]??'projects.html'),milestones:p.milestones,links:p.links,projectId:p.id});
 }
 for(const [scope,ws] of Object.entries(workspaces)) {
   for(const item of ws.rows) {
     const id='X:'+scope+':'+item.id;
     const u=new URL('workspaces.html',legacy);u.search=new URLSearchParams({project:scope,node:item.id});
     addNode({...item,id,originalId:item.id,label:item.title,type:item.group??'Workspace record',
       collection:'X',source:u.href,sourceEvidence:safe(item.source??u.href),projectId:workspaceProjects[scope]});
     const parent='P:'+workspaceProjects[scope];
     addEdge({id:'project:'+id,subject:parent,object:id,predicate:'lists record',layer:'project-view',status:'Navigation only'});
   }
 }
 for(const item of terms.terms) addNode({...item,id:'L:'+item.id,originalId:item.id,label:item.term,
   collection:'L',type:'Terminology',summary:item.explanation,source:old('terminology/',item.slug),links:item.sources});
 const bySlug=new Map(terms.terms.map(n=>[n.slug,'L:'+n.id]));
 for(const item of terms.terms) (item.related??[]).forEach((slug,i)=>{
   if(bySlug.has(slug)) addEdge({id:'term:'+item.id+':'+i,subject:'L:'+item.id,object:bySlug.get(slug),
     predicate:'related term',layer:'legacy_association',status:'Terminology cross-reference'});
 });
 for (const item of sources.sources) addNode({...item,id:'S:'+item.id,originalId:item.id,label:item.title,
   collection:'S',summary:item.description,source:safe(item.url??'index.html',libraryUrl),status:item.state,
   links:(item.links??[]).map(([name,url])=>[name,safe(url,libraryUrl)])});
 // Pending crosswalk is explicit and reversible; it is never a synonym or a merge.
 const role='W:hvac_design_engineer', occupation='E:n_work_roles_01';
 if(nodes.has(role)&&nodes.has(occupation))addEdge({id:'review:hvac-role-occupation',subject:role,object:occupation,
   predicate:'possible overlap',layer:'review',status:'Needs owner review · identities remain separate',
   source:old('topics/hvac.html'),sourceRef:'HVAC working record: role vs occupation'});
 const topics={
   hvac:{name:'HVAC', ids:new Set([...hvac.nodes.map(n=>n.id),...hvac.forest.map(n=>'X:forest:'+n.id),
     ...hvac.hvac.map(n=>'X:hvac:'+n.id),...['mep','hvac','autocad','mep-toolset','thermo','heat','fluid'].map(i=>remap.get(i))].filter(id=>nodes.has(id))),
     focus:'E:n_engineering_building_01',source:old('topics/hvac.html'),gaps:hvac.gaps,
     evidence:(hvac.sources??[]).map(row=>[row[1],safe(row[2])]),description:'استكشف HVAC كـ Field، والـ Roles اللي بتشتغل فيه، والـ Systems وTools المرتبطة بيه.'},
   computing:{name:'Computing & Automation',ids:new Set(historic.nodes.filter(n=>/SOFTWARE|COMPUTING|AUTOMATION|ELECTRONIC/i.test(String(n.domain??''))).map(n=>n.id)),source:old('fields.html?field=software'),
     focus:remap.get('autocad'),description:'Software، Data وAutomation من مشاهد مختلفة. روابط التصفح لا تعني تصنيفًا علميًا.'}
 };
 for (const p of context.perspectives) if(['autocad','article','consultant','automation','temperature','line'].includes(p.id)) {
    topics[p.id]={name:p.label,ids:new Set(p.ids.map(i=>remap.get(i)).filter(Boolean)),focus:remap.get(p.focus),
      description:'منظور تجريبي يغيّر العلاقات المعروضة من غير ما يغيّر هوية السجل.',source:old('canvas/')};
 }
 for(const i of topics.automation?.ids??[])topics.computing.ids.add(i);
 return {records:[...nodes.values()],relations:[...allEdges.values()],topics:Object.fromEntries(Object.entries(topics).map(([id,t])=>[id,{...t,ids:[...t.ids]}])),
   projects:projects.projects,archiveCounts:{nodes:historic.nodes.length,edges:historic.edges.length}};
}
export function readHistoricalInputs() {
 const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
 const embedded=path=>JSON.parse(read(path).match(/<script [^>]*type=["']application\/json["'][^>]*>([\s\S]*?)<\/script>/)[1]);
 const json=path=>JSON.parse(read(path));
 return {historic:embedded('explore.html'),context:json('canvas/shared-data.json'),hvac:embedded('topics/hvac.html'),
  workspaces:embedded('workspaces.html'),projects:json('projects.json'),terms:json('terminology/terms.json'),sources:json('sources/library.json')};
}
function seed() {
 const dir=new URL('knowledge/',import.meta.url), manifest=new URL('manifest.json',dir);
 if(existsSync(manifest))throw Error('Refusing to overwrite the active knowledge store. Import proposed changes as reviewed edits.');
 const recovered=recoverHistoricalAtlas(readHistoricalInputs());
 const portable = v=>JSON.stringify(v,(_k,value)=>typeof value==='string'&&value.startsWith(legacy.href)?'@atlas/'+value.slice(legacy.href.length):value);
 mkdirSync(dir,{recursive:true});
 const files={};
 // Partition by size and record kind, never by the old project boundaries.
 for(const kind of ['records','relations']){
   files[kind]=[];let lines=[],size=0;
   const flush=()=>{if(!lines.length)return;const name=kind+'-'+String(files[kind].length+1).padStart(2,'0')+'.jsonl';
    writeFileSync(new URL(name,dir),lines.join('\n')+'\n',{flag:'wx'});files[kind].push(name);lines=[];size=0;};
   for(const item of recovered[kind]){const line=portable(item),bytes=Buffer.byteLength(line)+1;
    if(size+bytes>58000)flush();lines.push(line);size+=bytes;}flush();
 }
 writeFileSync(manifest,JSON.stringify({version:1,kind:'knowledge-atlas',seedCommit:'96012d909d7ab4eb0afc7ebb337368e67dd0294f',files,
  topics:JSON.parse(portable(recovered.topics)),archiveCounts:recovered.archiveCounts},null,2)+'\n',{flag:'wx'});
}
if(process.argv[2]==='--seed-empty-store')seed();
