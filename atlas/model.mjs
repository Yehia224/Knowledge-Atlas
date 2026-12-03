export const origins = {
 W:'World of Work', E:'Energy Forest', N:'Scientific staging', T:'Technology staging',
 PG:'People & Institutions', G:'Geography', R:'Research Atlas',
 C:'Contextual Canvas', P:'Project register', X:'Workspaces', L:'Terminology', S:'Source Library', A:'Knowledge Atlas'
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
export const normalize = value => String(value ?? '').normalize('NFKD')
  .replace(/[\u064B-\u065F\u0670\p{M}]/gu,'').replace(/[أإآٱ]/g,'ا')
  .replace(/ى/g,'ي').replace(/ة/g,'ه').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const edgeName = {
 'possible overlap':'Possible overlap', 'context example':'Context example',
 'lists record':'Lists record', 'browse_contains':'Browse child'
};
export const predicate = e => edgeName[e.predicate] ?? label(e.predicate);

const projectGroups={'world-of-work':['W'],energy:['E','N','T','PG','G'],research:['R'],unified:['W','E','N','T','PG','G','R']};
export const gardens = [
 {id:'work', name:'World of Work', caption:'Roles, companies & deliverables', icon:'work', groups:['W']},
 {id:'science', name:'Energy & Science', caption:'Systems, phenomena & technologies', icon:'science', groups:['E','N','T','PG','G']},
 {id:'mep', name:'MEP & HVAC', caption:'Fields, work, systems & automation', icon:'mep', topic:'hvac'},
 {id:'design', name:'Design & Visuals', caption:'Workflows, visual language & composition', icon:'design', project:'design'},
 {id:'computing', name:'Computing & Automation', caption:'Software, information & tooling', icon:'computing', topic:'computing'},
 {id:'research', name:'Research & Methods', caption:'Evidence, protocols & terminology', icon:'research', groups:['R','L','S']}
];
export function buildAtlas({records,relations,manifest,traces=[]}) {
 if(manifest.kind!=='knowledge-atlas'||manifest.version!==1)throw Error('Unsupported knowledge store');
 const nodes=new Map(), allEdges=new Map(), adj=new Map();
 const portable=value=>JSON.parse(JSON.stringify(value),(_k,v)=>typeof v==='string'&&v.startsWith('@atlas/')?new URL(v.slice(7),legacy).href:v);
 for(const item of records) {
   const n=portable(item);
   if(!n.id||!n.label||!n.collection||nodes.has(n.id))throw Error('Invalid / duplicate record: '+n.id);
   nodes.set(n.id,n);adj.set(n.id,[]);
 }
 for(const item of relations) {
   const e=portable(item);
   if(!e.id||!e.predicate||!nodes.has(e.subject)||!nodes.has(e.object)||allEdges.has(e.id))throw Error('Invalid / duplicate relation: '+e.id);
   allEdges.set(e.id,e);adj.get(e.subject).push(e);
   if(e.subject!==e.object)adj.get(e.object).push(e);
 }
 const validSource=url=>typeof url==='string'&&/^(https?:|file:)/.test(url);
 for(const n of nodes.values())if(n.facets){
  if(!Array.isArray(n.facets))throw Error('Invalid facets: '+n.id);
  const seen=new Set();
  for(const facet of n.facets){
   if(!facet.id||seen.has(facet.id)||!facet.title||!facet.example||!facet.edges?.length||!facet.refs?.length||
      facet.edges.some(id=>{const e=allEdges.get(id);return !e||isBrowse(e)||(e.subject!==n.id&&e.object!==n.id);})||
      facet.refs.some(ref=>!Array.isArray(ref)||!ref[0]||!validSource(ref[1])))throw Error('Unsupported record facet: '+n.id+'/'+facet.id);
   seen.add(facet.id);
  }
 }
 const topics=Object.fromEntries(Object.entries(portable(manifest.topics)).map(([id,t])=>{
   if(!t.name||!nodes.has(t.focus)||!t.ids.includes(t.focus)||t.ids.some(n=>!nodes.has(n)))throw Error('Invalid topic: '+id);
   return [id,{...t,ids:new Set(t.ids)}];
 }));
 for (const garden of gardens) {
   if(garden.topic)garden.count=topics[garden.topic].ids.size;
   else if(garden.project)garden.count=[...nodes.values()].filter(n=>n.projectId===garden.project).length;
   else garden.count=[...nodes.values()].filter(n=>garden.groups.includes(n.collection)).length;
 }
 const paths=new Map(), pathsByRecord=new Map();
 for(const path of portable(traces)){
   if(!path.id||paths.has(path.id)||!path.title||!path.question||!path.intro||!path.limit||!path.steps?.length)
    throw Error('Invalid connection path: '+path.id);
   let prior;
   const members=new Set();
   const steps=path.steps.map(s=>{
     const e=allEdges.get(s.edge);
     if(!e||isBrowse(e)||!s.from||(s.from!==e.subject&&s.from!==e.object)||!(/^(https?:|file:)/.test(s.source??e.source??''))||!(s.note??e.note)||prior&&prior!==s.from)
      throw Error('Broken or unsupported connection: '+path.id+' / '+s.edge);
     const to=e.subject===s.from?e.object:e.subject;
     prior=to;members.add(s.from);members.add(to);
     return {...s,to,relation:e,source:s.source??e.source,note:s.note??e.note,forward:s.from===e.subject};
   });
   paths.set(path.id,{...path,steps});
   for(const member of members){const list=pathsByRecord.get(member)??[];list.push(path.id);pathsByRecord.set(member,list);}
 }
 const searchIndex=[...nodes.values()].map(n=>({
   n,title:normalize(n.label),alias:(n.aliases??[]).map(normalize),id:normalize(n.id),
   meta:normalize([n.type,origins[n.collection],n.domain,n.definition,n.summary].filter(Boolean).join(' '))
 }));
 return {nodes,edges:allEdges,adj,topics,paths,pathsByRecord,projects:[...nodes.values()].filter(n=>n.collection==='P').map(n=>({id:n.projectId,name:n.label,desc:n.summary,state:n.status})),
   projectGroups,archiveCounts:manifest.archiveCounts,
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

export const parseJSONL=text=>text.split(/\r?\n/).filter(l=>l.trim()).map(l=>JSON.parse(l));
export async function loadAtlas(){
 const base=new URL('knowledge/',import.meta.url);
 const fetchText=async name=>{const r=await fetch(new URL(name,base));if(!r.ok)throw Error(name+' · '+r.status);return r.text();};
 const manifest=JSON.parse(await fetchText('manifest.json'));
 if(manifest.kind!=='knowledge-atlas'||manifest.version!==1)throw Error('Unsupported knowledge store');
 const load=async kind=>{
  const names=manifest.files?.[kind];
  if(!Array.isArray(names)||!names.length||names.some(n=>!new RegExp('^'+kind+'-[0-9]+\\.jsonl$').test(n))||new Set(names).size!==names.length)throw Error('Invalid '+kind+' manifest');
  return (await Promise.all(names.map(async n=>parseJSONL(await fetchText(n))))).flat();
 };
 if(manifest.traces!=='traces.json')throw Error('Invalid connection-path manifest');
 const [records,relations,traces]=await Promise.all([load('records'),load('relations'),fetchText(manifest.traces).then(JSON.parse)]);
 return buildAtlas({records,relations,manifest,traces});
}
