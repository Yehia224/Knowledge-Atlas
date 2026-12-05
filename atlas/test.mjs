import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {buildAtlas,normalize,isBrowse,parseJSONL} from './model.mjs';
import {verifyJourneys,journeys,answerForSearch} from './journeys.mjs';
import {readHistoricalInputs,recoverHistoricalAtlas} from './import-history.mjs';
const get = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');
const json=path=>JSON.parse(get(path));
const manifest=json('atlas/knowledge/manifest.json');
const all=kind=>manifest.files[kind].flatMap(n=>parseJSONL(get('atlas/knowledge/'+n)));
const records=all('records'),relations=all('relations');
const traces=json('atlas/knowledge/'+manifest.traces);
const model=buildAtlas({records,relations,manifest,traces});
assert.equal(model.paths.size,3);
const diagram=model.nodes.get('C:diagram');
assert.deepEqual(diagram.facets.map(s=>s.id),['meaning','production','representation','recovery']);
for(const id of ['A:caption','A:svg','A:png','A:pdf'])
 assert(model.adjacent(id).some(e=>e.subject==='C:diagram'||e.object==='C:diagram'));
assert.equal(model.search({query:'Diagram'})[0].id,'C:diagram');
assert.throws(()=>buildAtlas({records:records.map(n=>n.id==='C:diagram'?{...n,facets:[{...n.facets[0],edges:['C:edge-34']}]}:n),relations,manifest,traces}),/Unsupported record facet/);
assert.deepEqual(model.pathsByRecord.get('C:temperature'),['heat-to-design','temperature-reading']);
assert.equal(model.paths.get('meaning-to-cad').steps.at(-2).forward,false);
assert.throws(()=>buildAtlas({records,relations,manifest,traces:[{...traces[0],steps:[{...traces[0].steps[0],from:'C:diagram'}]}]}),/Broken or unsupported connection/);
assert.throws(()=>buildAtlas({records,relations,manifest,traces:[{...traces[0],steps:[traces[0].steps[0],...traces[1].steps]}]}),/Broken or unsupported connection/);
const original=readHistoricalInputs();
const historic=original.historic;
const source=recoverHistoricalAtlas(original);
const same=xs=>new Set(xs.map(x=>x.id));
for(const field of ['records','relations']) {
 const active=same(field==='records'?records:relations);
 for(const r of source[field])assert(active.has(r.id),'Missing imported '+r.id);
}
assert.throws(()=>buildAtlas({records:[...records,records[0]],relations,manifest}),/duplicate record/);
assert.throws(()=>buildAtlas({records,relations:[...relations,{id:'test:dangling',subject:'missing',object:records[0].id,predicate:'links'}],manifest}),/duplicate relation/);
assert.equal(model.nodes.get('W:cooling_loads').source,new URL('../explore.html#W%3Acooling_loads',import.meta.url).href);
verifyJourneys(model);
for (const q of ['HVAC Engineer','HVAC Design Engineer','مُهَنْدِس تكييف']) {
 assert.equal(answerForSearch({q,view:'explore'}),'hvac');
 assert.equal(answerForSearch({q,topic:'hvac'}),'hvac');
}
for (const scope of [{id:'W:hvac_design_engineer'},{view:'graph'},{type:'ROLE'},{topic:'computing'}])
 assert.equal(answerForSearch({q:'HVAC Engineer',...scope}),null);
assert.equal(answerForSearch({q:'HVAC Controls Engineer'}),null);
assert.equal(answerForSearch({q:'Diagram'}),null);
const shop=model.edges.get('A:shop-preparation-output');
assert.equal(shop.subject,'W:hvac_shopdrawings');
assert.equal(shop.object,'E:n_work_deliverables_03');
assert.match(shop.status,/not approved/);
const valid=journeys.hvac;
assert.throws(()=>verifyJourneys(model,{hvac:{...valid,links:[['Missing','INVALID','hvac']]}}),/Unknown record/);
assert.throws(()=>verifyJourneys(model,{hvac:{...valid,steps:[{title:'Example',explanation:'Example',evidence:['not-in-sources']}]}}),/Untraceable step/);
assert.equal(normalize('تَكييف'),'تكييف');
for(const n of historic.nodes){const now=model.nodes.get(n.id);assert.equal(now.label,n.label);assert.equal(now.status,n.status);assert.equal(now.approval,n.approval);}
for(const e of historic.edges)assert.deepEqual(model.edges.get(e.id),e);
for(const e of model.edges.values())assert(model.nodes.has(e.subject)&&model.nodes.has(e.object));
const role='W:hvac_design_engineer',occupation='E:n_work_roles_01';
const hits=model.search({query:'HVAC Design Engineer',topic:'hvac'}).map(n=>n.id);
assert(hits.includes(role)&&hits.includes(occupation));
assert(model.search({query:'مهندس تكييف',topic:'hvac'}).some(n=>n.id===role));
const review=model.edges.get('review:hvac-role-occupation');
assert.equal(review.layer,'review');assert.equal(isBrowse(review),false);assert.equal(review.subject,role);assert.equal(review.object,occupation);
for(const topic of ['autocad','article','consultant','automation'])assert.equal(model.topics[topic].focus,'C:autocad');
assert.notDeepEqual(model.topics.article.ids,model.topics.automation.ids);
assert(model.search({parent:'W:world'}).length);
assert(model.search({project:'design'}).some(n=>n.originalId==='S14'));
assert(model.search({project:'energy'}).every(n=>['P','E','N','T','G','PG'].includes(n.collection)));
assert.equal(model.projects.length,8);
console.log(`PASS: ${model.nodes.size} indexed records; ${model.edges.size} links; ${historic.nodes.length} historical IDs and ${historic.edges.length} edges unchanged.`);
