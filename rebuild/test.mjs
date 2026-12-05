import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {build} from './build.mjs';
const read=n=>readFileSync(new URL(n,import.meta.url),'utf8');
const {topics,records,sources}=JSON.parse(read('knowledge.json'));
assert.equal(read('index.html'),build(),'Rebuild index.html after editing source');
assert.equal(new Set(topics.map(t=>t.id)).size,topics.length);
const used=new Set();
const checkSources=ids=>{assert(ids.length);for(const id of ids){assert(sources[id],id);assert.match(sources[id][1],/^[a-z][a-z0-9_/.-]*(?:#[A-Za-z0-9_-]+)?$/i);}};
for(const [id,[title,kind,claims,refs]] of Object.entries(records)){
 assert.match(id,/^[a-z-]+$/);
 assert(title&&kind&&claims.length);checkSources(refs);
}
for(const t of topics){
 assert(t.aliases.includes(t.title.toLowerCase())&&t.question&&t.answer&&t.limits);
 for(const s of t.sections){
  for(const id of [...(s.records??[]),...(s.groups??[]).flatMap(([,ids])=>ids)]){assert(records[id],id);used.add(id);}
  for(const link of s.cross??[])assert(topics.some(other=>other.id===link));
  if(s.facts)checkSources(s.sources);
 }
}
assert.equal(used.size,Object.keys(records).length);
for(const id of ['drawing','tool-work'])assert(topics.every(t=>t.sections.some(s=>s.records?.includes(id))));
console.log('PASS: build reproducibility, source and record links, scope and reused records.');
