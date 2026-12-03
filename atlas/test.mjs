import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {buildAtlas,normalize,isBrowse} from './model.mjs';
import {verifyJourneys} from './journeys.mjs';
const get = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');
const json = path => JSON.parse(get(path));
const embedded = path => JSON.parse(get(path).match(/<script [^>]*type=["']application\/json["'][^>]*>([\s\S]*?)<\/script>/)[1]);
const historic=embedded('explore.html');
const model=buildAtlas({historic,context:json('canvas/shared-data.json'),hvac:embedded('topics/hvac.html'),
 workspaces:embedded('workspaces.html'),projects:json('projects.json'),terms:json('terminology/terms.json'),sources:json('sources/library.json')});
verifyJourneys(model);
assert.throws(()=>verifyJourneys(model,{hvac:{title:'test',intro:'test',outcome:'test',steps:[{world:'x',question:'x',explanation:'x',source:['x','../x'],links:[['Missing','INVALID','hvac']]}]}}),/Unknown record/);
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
