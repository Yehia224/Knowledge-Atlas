export const origins = {
 W:'World of Work', E:'Energy Forest', N:'Scientific staging', T:'Technology staging',
 PG:'People & Institutions', G:'Geography', R:'Research Atlas',
 C:'Contextual Canvas', P:'Project register', X:'Workspaces', L:'Terminology', S:'Source Library'
};
const legacy = new URL('../', import.meta.url);
const navLayers = new Set(['navigation','project-view']);
export const isBrowse = edge => navLayers.has(edge.layer);
export const label = value => String(value ?? '').replaceAll('_',' ');
export const safe = (value, base=legacy) => {
  if(typeof value!=='string'||!value.trim())return null;
  try { const u=new URL(value,base); return ['https:','http:'].includes(u.protocol) ? u.href : null; }
  catch { return null; }
};
const old = (path,id) => new URL(path + (id ? '#'+encodeURIComponent(id) : ''),legacy).href;
export const normalize = value => String(value ?? '').normalize('NFKD')
  .replace(/[\u064B-\u065F\u0670\p{M}]/gu,'').replace(/[أإآٱ]/g,'ا')
  .replace(/ى/g,'ي').replace(/ة/g,'ه').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const key = v => normalize(v).replaceAll(' ','');
const edgeName = {
 'possible overlap':'Possible overlap', 'context example':'Context example',
 'lists record':'Lists record', 'browse_contains':'Browse child'
};
export const predicate = e => edgeName[e.predicate] ?? label(e.predicate);

const workspaceProjects={forest:'forest',design:'design',protocols:'protocols',hvac:'hvac'};
const projectGroups={'world-of-work':['W'],energy:['E','N','T','PG','G'],research:['R'],unified:['W','E','N','T','PG','G','R']};
export const gardens = [
 {id:'work', name:'World of Work', caption:'Roles, companies & deliverables', icon:'work', groups:['W']},
 {id:'science', name:'Energy & Science', caption:'Systems, phenomena & technologies', icon:'science', groups:['E','N','T','PG','G']},
 {id:'mep', name:'MEP & HVAC', caption:'Fields, work, systems & automation', icon:'mep', topic:'hvac'},
 {id:'design', name:'Design & Visuals', caption:'Workflows, visual language & composition', icon:'design', project:'design'},
 {id:'computing', name:'Computing & Automation', caption:'Software, information & tooling', icon:'computing', topic:'computing'},
 {id:'research', name:'Research & Methods', caption:'Evidence, protocols & terminology', icon:'research', groups:['R','L','S']}
];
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
export function buildAtlas({historic,context,hvac,workspaces,projects,terms,sources}) {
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
 for (const garden of gardens) {
   if(garden.topic)garden.count=topics[garden.topic].ids.size;
   else if(garden.project)garden.count=[...nodes.values()].filter(n=>n.projectId===garden.project).length;
   else garden.count=[...nodes.values()].filter(n=>garden.groups.includes(n.collection)).length;
 }
 const searchIndex=[...nodes.values()].map(n=>({
   n,title:normalize(n.label),alias:(n.aliases??[]).map(normalize),id:normalize(n.id),
   meta:normalize([n.type,origins[n.collection],n.domain,n.definition,n.summary].filter(Boolean).join(' '))
 }));
 return {nodes,edges:allEdges,adj,topics,projects:projects.projects,
   projectGroups,archiveCounts:{nodes:historic.nodes.length,edges:historic.edges.length},
   search({query='',origin='',type='',topic='',project='',garden='',parent=''}={}) {
     const q=normalize(query), words=q.split(' ').filter(Boolean);
     const gardenDef=gardens.find(x=>x.id===garden);
     const validTopic=topics[topic||gardenDef?.topic];
     const p=project||gardenDef?.project, groups=projectGroups[p]??(!p?gardenDef?.groups:null);
     const children=parent?new Set((adj.get(parent)??[]).filter(e=>isBrowse(e)&&e.subject===parent).map(e=>e.object)):null;
     return searchIndex.map(({n,title,alias,id,meta})=>{
       if((origin&&n.collection!==origin)||(type&&n.type!==type)||(validTopic&&!validTopic.ids.has(n.id))||
          (p&&n.projectId!==p&&!groups?.includes(n.collection))||(!p&&groups&&!groups.includes(n.collection))||
          (children&&!children.has(n.id)))return null;
       if(!q)return [n,0];
       const text=[title,...alias,id,meta].join(' ');
       if(!words.every(w=>text.includes(w)))return null;
       const score=title===q?120:alias.includes(q)?106:id===q?100:title.startsWith(q)?80:title.includes(q)?60:words.every(w=>title.includes(w))?40:10;
       return [n,score];
     }).filter(Boolean).sort((a,b)=>b[1]-a[1]||a[0].label.localeCompare(b[0].label,'en')||a[0].id.localeCompare(b[0].id)).map(x=>x[0]);
   },
   adjacent(id){return adj.get(id)??[];}
 };
}
async function loadJSON(path){const r=await fetch(new URL(path,legacy));if(!r.ok)throw Error(path+' · '+r.status);return r.json();}
async function embedded(path){const r=await fetch(new URL(path,legacy));if(!r.ok)throw Error(path+' · '+r.status);
 const doc=new DOMParser().parseFromString(await r.text(),'text/html');
 const el=doc.querySelector('script[type="application/json"]'); if(!el)throw Error('No Atlas dataset: '+path);
 return JSON.parse(el.textContent);
}
export async function loadAtlas(){
 const [historic,context,hvac,workspaces,projects,terms,sources]=await Promise.all([
   embedded('explore.html'),loadJSON('canvas/shared-data.json'),embedded('topics/hvac.html'),
   embedded('workspaces.html'),loadJSON('projects.json'),loadJSON('terminology/terms.json'),loadJSON('sources/library.json')]);
 return buildAtlas({historic,context,hvac,workspaces,projects,terms,sources});
}
