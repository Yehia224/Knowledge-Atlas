import {loadAtlas,gardens,origins,safe,predicate,isBrowse,label} from './model.mjs';
import {journeys,answerForSearch} from './journeys.mjs';
const $=q=>document.querySelector(q);
const keys=['view','q','origin','type','garden','topic','project','parent','id','page','ring','trace'];
const read=()=>Object.fromEntries(new URLSearchParams(location.search));
let state=read(), model;
const out=$('#result'), query=$('#query');
const el=(tag,attrs={},...kids)=>{
 const x=document.createElement(tag);
 for(const [k,v] of Object.entries(attrs))if(v!==null&&v!==undefined&&v!==false) x.setAttribute(k,v===true?'':v);
 for(const child of kids.flat())if(child!==null&&child!==undefined)x.append(child instanceof Node?child:document.createTextNode(String(child)));
 return x;
};
const div=(c,...kids)=>el('div',{class:c},...kids);
const p=(text,attrs={})=>el('p',attrs,text);
const title=(t)=>el('h2',{},t);
// Isolate English terminology inside Egyptian Arabic without changing the displayed text.
const mixed=t=>String(t??'').split(/([A-Za-z][A-Za-z0-9]*(?:[ -][A-Za-z0-9]+)*)/g).map((part,i)=>i%2?el('bdi',{dir:'ltr',lang:'en'},part):part);
const rtl=(t)=>el('p',{dir:'rtl',lang:'ar',class:'lede'},mixed(t));
function path(patch={},base=state){
 const data={...base,...patch}, s=new URLSearchParams();
 for(const k of keys)if(data[k])s.set(k,data[k]);
 return s.size?'?'+s:'./';
}
function nav(text,change={},className='subtle',base=state,attrs={}){
 return el('a',{href:path(change,base),'data-route':'1',class:className,...attrs},text);
}
function ext(name,url){
 const href=url?safe(url):null;return href?el('a',{href,target:'_blank',rel:'noopener noreferrer'},name):null;
}
function go(patch,base=state){history.pushState(null,'',path(patch,base));state=read();render();}
function displayType(type){return label(type)||'Record';}
function linkedId(e,id){return e.subject===id?e.object:e.subject;}
function section(heading,sub,...blocks){return el('section',{class:'section'},title(heading),sub,...blocks);}
const iconPath={
 work:'M32 26h36v32H32zm8 0v-9h20v9M32 42h36m-21 0v6h6v-6',
 science:'M50 37m-22 0a22 10 0 1 0 44 0a22 10 0 1 0-44 0M34 21q-8 21 32 33m0-33q8 21-32 33M49 36h2',
 mep:'M30 57V28l20-10 20 10v29zM44 57V44h12v13M37 34h7m12 0h7m-19 4h12',
 design:'M31 24h26v26H31zm24 18h15v15H55zm-9-22v36m-17-18h32',
 computing:'M31 23h38v30H31zm8 10 5 5-5 5m11 0h11m-11 10v7m-12 0h24',
 research:'M32 21h34v35H32zM39 29h20m-20 8h20m-20 8h12M62 50l10 10'
};
const ns='http://www.w3.org/2000/svg';
function svg(tag,attrs={},content){const x=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))x.setAttribute(k,v);
 if(content)x.textContent=content;return x;}
function visual(key){const a=svg('svg',{viewBox:'0 0 100 73','aria-hidden':'true'});
 a.append(svg('circle',{cx:50,cy:38,r:33,fill:'none',stroke:'currentColor','stroke-opacity':'.28','stroke-dasharray':'2 4'}));
 a.append(svg('path',{d:iconPath[key]??iconPath.research,fill:'none',stroke:'currentColor','stroke-width':2.3,'stroke-linecap':'round','stroke-linejoin':'round'}));return a;
}
function card({name,description,count,icon},patch,base={}){
 const a=nav('',patch,'card',base);
 a.replaceChildren(div('tile-visual',visual(icon)),div('card-body',el('h3',{},name),p(description),count?el('span',{class:'count'},count):null));return a;
}
function topicLink(t,view='explore',focus=false){return nav(model.topics[t].name,{view,topic:t,id:focus?model.topics[t].focus:null},'chip',{});}
function traceLinks(record){
 const paths=record?(model.pathsByRecord.get(record)??[]).map(id=>model.paths.get(id)):[...model.paths.values()];
 return paths.length?div('topic-links',paths.map(t=>nav(t.title,{view:'paths',trace:t.id},'chip',{}))):null;
}
function tracesView(){
 const t=model.paths.get(state.trace);
 const heading=section('Knowledge Connections',rtl('اتتبّع العلاقة نفسها: من ظاهرة لحساب، من قراءة لدليل، أو من معنى لأداة.'),traceLinks());
 if(!t)return heading;
 const link=id=>nav(model.nodes.get(id).label,{view:'explore',id},'chip',{});
 const steps=t.steps.map(s=>{
  const e=s.relation;
  return el('li',{class:'trace-step'},
    div('trace-flow',link(s.from),el('span',{class:'trace-predicate'},s.forward?'→ '+predicate(e)+' →':'← '+predicate(e)+' ←'),link(s.to)),
    rtl(s.note),div('trace-source',el('span',{class:'badge warn'},label(e.status??e.layer)),ext('Source ↗',s.source)));
 });
 return div('traces-shell',heading,el('article',{class:'journey','aria-label':'Knowledge connection path'},
   el('h3',{},t.title),el('p',{class:'journey-question',dir:'rtl',lang:'ar'},mixed(t.question)),rtl(t.intro),el('ol',{class:'trace-steps'},steps),
   el('p',{class:'journey-limit',dir:'rtl',lang:'ar'},mixed(t.limit))));
}
function home(view){
 const intro=view==='graph'?rtl('اختار موضوع واتنقّل من Node للتانية. تقدر كمان تبحث بالاسم وتفتح أي نتيجة على الـ Canvas.'):
 rtl('اختار عالم كبداية. العوالم مداخل للتصفّح، مش حدود تمنع المعرفة إنها تتشارك بين المجالات.');
 const cards=gardens.map(g=>card({name:g.name,description:g.caption,count:g.count+' records',icon:g.icon},
  g.topic?{view,topic:g.topic,id:model.topics[g.topic].focus}:{view,garden:g.id}));
 const record=id=>nav(model.nodes.get(id).label,{view:'explore',id},'chip',{});
 return section('Explore a world',intro,
  el('div',{class:'entry-board'},el('h3',{},'Start with a record'),
   rtl('اختار الحاجة اللي بتسأل عنها. افتح معناها وفين بتتستخدم ومصادرها من نفس السجل.'),
   div('topic-links',record('C:diagram'),record('C:temperature'),record('C:autocad'),record(model.topics.hvac.focus))),
  div('cards',cards),section('Follow a connection',null,traceLinks()),
  section('Guided lessons',null,div('topic-links',
   ext('How Files Are Made','lessons/computing-files.html'),
   nav(journeys.hvac.title,{view:'explore',topic:'hvac',id:model.topics.hvac.focus},'chip',{}))));
}
function projectsView(){
 return section('Project History',rtl('دي أصول الشغل اللي اتجمع في Knowledge Atlas. افتح أي مشروع قديم عشان تراجع مصادره وإصداراته، مش عشان تبدأ مسار تطوير منفصل.'),div('topic-links',ext('Recovery record','../recovery.html')),
  div('cards',model.projects.map(p=>card({name:p.name,description:p.desc,count:p.state,
   icon:p.id==='design'?'design':p.id==='forest'||p.id==='hvac'?'mep':p.id==='energy'?'science':'research'},
   {view:'explore',project:p.id,id:'P:'+p.id}))));
}
function journeyPanel(key,{search=false}={}){
 const j=journeys[key];
 if(!j||(!search&&(state.q||state.origin||state.type||state.view==='graph'||(state.id&&state.id!==model.topics[key]?.focus))))return null;
 const list=el('ol',{class:'journey-steps'},j.steps.map((s,i)=>el('li',{class:'journey-step'},
   el('h4',{dir:'rtl',lang:'ar'},mixed((i+1)+'. '+s.title)),rtl(s.explanation))));
 const refs=el('details',{class:'details-toggle journey-references'},
   el('summary',{},'Sources & related records'),
   el('ul',{class:'source-links'},Object.values(j.sources).map(([name,url])=>el('li',{},ext(name,url)))),
   div('topic-links',j.links.map(([text,id,topic])=>nav(text,{view:'explore',topic,id},'chip',{}))));
 return el('section',{class:'journey','aria-label':'Unified HVAC answer','data-answer':j.id},
   el('h3',{},search?j.searchTitle:j.title),search?rtl(j.searchIntro):null,el('p',{class:'journey-question',dir:'rtl',lang:'ar'},mixed(j.question)),
   rtl(j.intro),list,el('p',{class:'journey-limit',dir:'rtl',lang:'ar'},mixed(j.outcome)),refs);
}
function topicHeading(){
 const t=model.topics[state.topic];
 if(!t)return null;
 const b=div('topichead',title(t.name),rtl(t.description));
 if(['autocad','article','consultant','automation'].includes(state.topic)){
  b.append(div('topic-links',['autocad','article','consultant','automation'].map(id=>
   nav(model.topics[id].name,{topic:id,id:model.topics[id].focus,page:null,ring:null},'chip',{}, {'aria-current':null}))));
  for(const a of b.querySelectorAll('.topic-links a')) {
   const current=new URL(a.href).searchParams.get('topic');a.href=path({view:state.view??'explore',topic:current,id:model.topics[current].focus},{});a.setAttribute('aria-current',String(current===state.topic));
  }
 }
 if(state.topic==='computing')b.append(div('topic-links',ext('Start here: How Files Are Made','lessons/computing-files.html')));
 const guide=journeyPanel(state.topic);if(guide)b.append(guide);
 if(state.topic==='hvac'&&state.id&&state.id!==t.focus)b.append(nav('Back to the HVAC answer',{id:t.focus,q:null,origin:null,type:null,page:null,ring:null}));
 if(t.source) b.append(ext(state.topic==='hvac'?'Original HVAC working record and evidence':'Original perspective',t.source));
 if(t.gaps?.length){
   const notes=t.gaps.map(row=>el('li',{},el('strong',{},row[0]+' · '+row[1]),p(row[3],{dir:'auto'}),div('tags',el('span',{class:'badge warn'},row[2]),model.nodes.has(row[4])?nav('Affected record',{id:row[4],ring:null}):null)));
   const sources=(t.evidence??[]).filter(([,url])=>url).map(([name,url])=>el('li',{},ext(name,url)));
   b.append(el('details',{class:'details-toggle'},el('summary',{},notes.length+' recorded gaps and sources'),el('ul',{},notes),el('ul',{class:'source-links'},sources)));
 }
 return b;
}
function trail(){
 const box=$('#trail');box.replaceChildren();
 if(!state.garden&&!state.topic&&!state.project&&!state.parent&&!state.q)return;
 box.append(nav('All records',{view:state.view??'explore',q:''},'chip',{}));
 const g=gardens.find(x=>x.id===state.garden), t=model.topics[state.topic], pj=model.projects.find(x=>x.id===state.project);
 if(g)box.append(el('span',{},'/'),nav(g.name,{parent:null,id:null,q:null,page:null},'chip'));
 if(t)box.append(el('span',{},'/'),nav(t.name,{parent:null,id:null,q:null,page:null},'chip'));
 if(pj)box.append(el('span',{},'/'),nav(pj.name,{parent:null,id:'P:'+pj.id,q:null,page:null},'chip'));
 const parent=model.nodes.get(state.parent);
 if(parent)box.append(el('span',{},'/'),nav('Under '+parent.label,{parent:null,id:parent.id,page:null},'chip'));
 if(state.q)box.append(el('span',{},'“'+state.q+'”'));
}
function resultList(rows,selected,view){
 const size=14,page=Math.min(Math.max(Number(state.page)||1,1),Math.ceil(rows.length/size)||1);
 const current=rows.slice((page-1)*size,page*size);
 const box=div('list-panel',el('h2',{},rows.length+' '+(rows.length===1?'record':'records')));
 if(selected)box.classList.add('has-selection');
 if(!rows.length)box.append(p('No matching records. Try another term or clear a filter.',{class:'muted'}));
 for(const n of current){
   const a=nav('',{view,id:n.id,ring:null},'hit',state,{'aria-current':n.id===selected?.id?'true':null});
   a.append(div('',el('strong',{},n.label),el('small',{},displayType(n.type)+' · '+origins[n.collection])),el('span',{class:'arrow','aria-hidden':'true'},'↗'));
   box.append(a);
 }
 if(rows.length>size){
   box.append(div('pagination',page>1?nav('Previous',{page:page-1}):null,p(page+' / '+Math.ceil(rows.length/size),{class:'meta'}),page*size<rows.length?nav('Next',{page:page+1}):null));
 }
 return box;
}
function relationRow(e,n){
 const other=model.nodes.get(linkedId(e,n.id));
 const direction=e.subject===n.id?'→':'←';
 const a=nav('',{id:other.id,ring:null},'rel');
 a.append(div('',el('strong',{},other.label),el('small',{},direction+' '+predicate(e)+' · '+displayType(other.type)),['review','applied-evidence'].includes(e.layer)?el('small',{},e.status):null),el('span',{class:'meta'},other.collection));
 return a;
}
function headingBlock(heading,...nodes){return [el('h3',{},heading),...nodes];}
function recordFacets(n){
 if(!n.facets?.length)return null;
 const boxes=n.facets.map(facet=>{
  const links=facet.edges.map(id=>{
   const edge=model.edges.get(id),other=model.nodes.get(linkedId(edge,n.id));
   const link=nav(other.label,{view:'explore',id:other.id},'chip',{}, {title:predicate(edge)});
   return el('li',{},link,el('span',{class:'facet-relation'},(edge.subject===n.id?'→ ':'← ')+predicate(edge)));
  });
  return el('section',{class:'record-facet','aria-label':facet.title},el('h4',{},facet.title),rtl(facet.example),
   el('ul',{class:'facet-links'},links),
   el('details',{class:'details-toggle facet-ref'},el('summary',{},'Why this connection? Sources'),el('ul',{class:'source-links'},facet.refs.map(([label,url])=>el('li',{},ext(label,url))))));
 });
 return div('record-facets',el('h3',{},'Understand this record'),div('facet-grid',boxes));
}
function details(n,view){
 const b=el('article',{class:'detail','aria-label':'Record details'});
 if(!n){b.append(title('Choose a record'),rtl('اختار نتيجة عشان تشوف المعنى، العلاقات، والحالة والمصدر.'));return b;}
 b.append(p(origins[n.collection]??n.collection,{class:'eyebrow'}),title(n.label),div('tags',
   el('span',{class:'badge'},displayType(n.type)),el('span',{class:'badge'},n.id),
   n.status?el('span',{class:'badge warn'},label(n.status)):null,
   n.approval?el('span',{class:'badge warn'},'Approval: '+label(n.approval)):null),
   div('tabs',nav('Details',{view:'explore',id:n.id},'tab',state,{'aria-current':view==='explore'?'page':null}),
   nav('Canvas',{view:'graph',id:n.id},'tab',state,{'aria-current':view==='graph'?'page':null})));
 if(n.definition)b.append(p(n.definition,{dir:'auto'}));
 if(n.summary)b.append(p(n.summary,{dir:'auto'}));
 if(n.scope)b.append(p(n.scope,{dir:'auto',class:'muted'}));
 if(n.example)b.append(p('Example: '+n.example,{dir:'auto'}));
 const facets=recordFacets(n);if(facets)b.append(facets);
 const associated=traceLinks(n.id);if(associated)b.append(...headingBlock('Knowledge connections',associated));
 const rel=model.adjacent(n.id);
 const relevant=state.topic&&model.topics[state.topic];
 const child=rel.filter(e=>isBrowse(e)&&e.subject===n.id);
 const parents=rel.filter(e=>isBrowse(e)&&e.object===n.id&&e.layer!=='context-view');
 const other=rel.filter(e=>!isBrowse(e)&&e.layer!=='context-view');
 const lenses=rel.filter(e=>e.layer==='context-view');
 if(parents.length)b.append(...headingBlock('Appears under',...parents.slice(0,12).map(e=>relationRow(e,n))));
 if(child.length)b.append(...headingBlock('Browse from here',p('Browsing links don’t assert a scientific hierarchy.',{class:'meta'}),
   nav('Search within '+n.label,{view:'explore',parent:n.id,id:null,page:null,q:null,topic:null,garden:null,project:null,origin:null,type:null},'subtle'),
   ...child.slice(0,7).map(e=>relationRow(e,n))));
 if(other.length){
   const sorted=[...other].sort((a,b)=>Number(b.layer==='review')-Number(a.layer==='review')||Number(relevant?.ids.has(linkedId(b,n.id))??false)-Number(relevant?.ids.has(linkedId(a,n.id))??false));
   const layerRows=sorted.slice(0,12);
   b.append(...headingBlock('Typed relationships',...layerRows.map(e=>relationRow(e,n))));
   const review=layerRows.find(e=>e.layer==='review');
   if(review?.source)b.append(p(ext('Read the review context ↗',review.source),{class:'meta'}));
   if(sorted.length>12)b.append(el('details',{class:'details-toggle'},el('summary',{},'Show '+(sorted.length-12)+' more'),sorted.slice(12).map(e=>relationRow(e,n))));
 }
 if(lenses.length)b.append(...headingBlock('Context and examples',p('Examples and perspectives do not assert a permanent classification.',{class:'meta'}),...lenses.slice(0,12).map(e=>relationRow(e,n))));
 const info=[];
 for(const [k,v] of Object.entries(n.sections??{})){
   if(Array.isArray(v)&&v.length)info.push(...headingBlock(k,el('ul',{},v.map(s=>el('li',{dir:'auto'},typeof s==='string'?s.replaceAll('**',''):JSON.stringify(s))))));
 }
 for(const k of ['inputs','steps','deliverables','qa','milestones']){
   if(!Array.isArray(n[k])||!n[k].length)continue;
   const stringify=v=>Array.isArray(v)?v.filter(Boolean).join(' · '):typeof v==='object'?[v.name,v.details,v.output].filter(Boolean).join(' · '):v;
   info.push(...headingBlock(label(k[0].toUpperCase()+k.slice(1)),el(k==='steps'?'ol':'ul',{},n[k].map(v=>el('li',{dir:'auto'},stringify(v))))));
 }
 if(info.length)b.append(el('details',{class:'details-toggle'},el('summary',{},'More from this record'),info));
 const resources=[ext('Open original view ↗',n.source),n.sourceEvidence&&n.sourceEvidence!==n.source?ext('Original evidence ↗',n.sourceEvidence):null,
  ...(n.links??[]).map(row=>Array.isArray(row)?ext(row[0],row[1]):null)].filter(Boolean);
 if(resources.length)b.append(...headingBlock('Sources and provenance',el('ul',{class:'source-links'},resources.map(a=>el('li',{},a)))));
 if(n.origin)b.append(p('Recorded origin: '+n.origin,{class:'meta'}));
 return b;
}
function lines(s,max=18){
 const words=s.split(/\s+/), out=[];let line='';
 for(const w of words){if(line&&line.length+w.length+1>max){out.push(line);line=w;}else line+=(line?' ':'')+w;}
 if(line)out.push(line);
 return out.slice(0,3).map((v,i)=>v.length>max+4?v.slice(0,max+3)+'…':i===2&&out.length>3?v+'…':v);
}
function graph(n){
 const stack=div('graph-box',title('Relationship Canvas'));
 if(!n){stack.append(p('Choose a record to open its map.',{class:'muted'}));return stack;}
 const topic=model.topics[state.topic], lenses=['autocad','article','consultant','automation','temperature','line'];
 const rel=model.adjacent(n.id).filter(e=>e.subject!==e.object);
 const ordered=rel.filter(e=>!(topic&&lenses.includes(state.topic)&&topic.ids.has(n.id))||topic.ids.has(linkedId(e,n.id)))
  .sort((a,b)=>Number(Boolean(topic?.ids.has(linkedId(b,n.id))))-Number(Boolean(topic?.ids.has(linkedId(a,n.id))))||
  Number(a.layer==='review')-Number(b.layer==='review')||Number(isBrowse(a))-Number(isBrowse(b)));
 const unique=[...new Map(ordered.slice().reverse().map(e=>[linkedId(e,n.id),e])).values()].reverse();
 const take=6, ring=Math.min(Math.max(Number(state.ring)||1,1),Math.ceil(unique.length/take)||1), edges=unique.slice((ring-1)*take,ring*take);
 const plot=svg('svg',{class:'graph',viewBox:'0 0 600 420',role:'group','aria-label':'Clickable neighbourhood around '+n.label});
 const layout=[[300,64],[495,131],[495,289],[300,356],[105,289],[105,131]];
 function circle(item,x,y,r,center=false){
   const g=svg('g',center?{class:'center'}:{role:'link',tabindex:0,'aria-label':'Open '+item.label});
   g.append(svg('title',{},item.label),svg('circle',{cx:x,cy:y,r}));
   const words=lines(item.label,center?19:16), h=16, first=y+(1-words.length)*h/2+5;
   words.forEach((s,i)=>g.append(svg('text',{x,y:first+i*h,'font-size':center?16:14},s)));
   if(!center){const activate=()=>go({view:'graph',id:item.id,ring:null});g.addEventListener('click',activate);
    g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate();}});}
   return g;
 }
 const wires=edges.map((e,i)=>{const [x,y]=layout[i];return svg('line',{x1:300,y1:210,x2:x,y2:y,class:isBrowse(e)||['review','context-view'].includes(e.layer)?'dashed':''});});
 plot.append(...wires,circle(n,300,210,68,true));
 edges.forEach((e,i)=>{
   const [x,y]=layout[i], bubble=circle(model.nodes.get(linkedId(e,n.id)),x,y,55);
   let dx=0,dy=0,drag=null,suppress=false;
   const point=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(plot.getScreenCTM().inverse());
   bubble.addEventListener('pointerdown',e=>{if(e.button!==0)return;suppress=false;drag={p:point(e),dx,dy};
     bubble.setPointerCapture(e.pointerId);});
   bubble.addEventListener('pointermove',e=>{
     if(!drag)return;const p=point(e),mx=p.x-drag.p.x,my=p.y-drag.p.y;
     if(!suppress&&Math.hypot(mx,my)<5)return;suppress=true;
     dx=Math.max(57-x,Math.min(543-x,drag.dx+mx));dy=Math.max(57-y,Math.min(363-y,drag.dy+my));
     bubble.setAttribute('transform','translate('+dx+' '+dy+')');wires[i].setAttribute('x2',x+dx);wires[i].setAttribute('y2',y+dy);
   });
   for(const name of ['pointerup','pointercancel','lostpointercapture'])bubble.addEventListener(name,()=>{drag=null;});
   bubble.addEventListener('click',e=>{if(suppress){e.stopImmediatePropagation();suppress=false;}},true);
   plot.append(bubble);
 });
 stack.append(plot,p('',{class:'legend'}));
 stack.lastChild.append(el('span',{class:'line-key'}),' typed link ',el('span',{class:'line-key dashed'}),' browse, context or review');
 const ctr=div('graph-controls',ring>1?nav('Previous links',{ring:ring-1}):null,
  el('span',{class:'meta'},unique.length?((ring-1)*take+1)+'–'+Math.min(ring*take,unique.length)+' of '+unique.length+' neighbours':'No linked neighbours in this view'),
  ring*take<unique.length?nav('More links',{ring:ring+1}):null);
 if(topic&&lenses.includes(state.topic))ctr.append(nav('All contexts',{topic:null,ring:null}));
 stack.append(ctr,...edges.map(e=>relationRow(e,n)),p(ext('Open previous Canvas',new URL('../canvas/',location.href).href),{class:'meta'}));
 return stack;
}
function option(value,text){return el('option',{value},text);}
function render(){
 if(!model)return;
 const view=['graph','projects','paths'].includes(state.view)?state.view:'explore';
 for(const a of document.querySelectorAll('[data-view]')){
   a.setAttribute('data-route','1');
   const v=a.dataset.view;
   a.href=path(['projects','paths'].includes(v)?{view:v}:{view:v,page:null,ring:null,trace:null},['projects','paths'].includes(v)?{}:state);
   if(v===view)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 }
 const scope=state.garden||state.topic||state.project||state.parent||state.q||state.origin||state.type;
 const homePage=!scope&&!state.id&&view==='explore';
 $('#hero').hidden=!homePage;
 query.value=state.q??'';
 $('#scopes').hidden=!(scope||state.id);
 $('#origin').value=state.origin??'';
 const wanted=state.type??'';
 const typeSelect=$('#kind');
 const types=new Set(model.search({...state,query:'',type:''}).map(n=>n.type).filter(Boolean));if(wanted)types.add(wanted);
 typeSelect.replaceChildren(option('','All types'),...[...types].sort().map(t=>option(t,displayType(t))));typeSelect.value=wanted;
 trail();
 const n=model.nodes.get(state.id);
 document.title=(n?.label??(view==='graph'?'Canvas':view==='projects'?'Project History':view==='paths'?'Knowledge Connections':'Explore'))+' · Knowledge Atlas';
 if(view==='projects'){out.replaceChildren(projectsView());return;}
 if(view==='paths'){out.replaceChildren(tracesView());return;}
 if(!scope&&!state.id){out.replaceChildren(home(view));return;}
 const rows=model.search({...state,query:state.q});
 const header=topicHeading();
 const searchAnswer=answerForSearch(state);
 if(view==='graph'&&n&&!state.q&&!state.origin&&!state.type){
   out.replaceChildren(header??div(''),div('graph-area',graph(n),details(n,view)));return;
 }
 const selected=n??(!state.id&&view==='graph'&&state.topic?model.nodes.get(model.topics[state.topic]?.focus):null);
 const record=selected||!state.id?details(selected,view):div('detail',title('Record not found'),p('This ID is not part of the current public dataset.',{class:'muted'}));
 out.replaceChildren(...(searchAnswer?[journeyPanel(searchAnswer,{search:true})]:[]),header??div(''),div(selected?'row-layout selected':'row-layout',resultList(rows,selected,view),view==='graph'&&selected?div('selected-record',graph(selected),record):record));
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[data-route]');
 if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
 e.preventDefault();history.pushState(null,'',a.href);state=read();render();
});
window.addEventListener('popstate',()=>{state=read();render();});
$('#finder').addEventListener('submit',e=>{e.preventDefault();go({view:['projects','paths'].includes(state.view)?'explore':state.view??'explore',q:query.value.trim(),id:null,page:null,ring:null,trace:null});});
$('#origin').addEventListener('change',e=>go({origin:e.target.value,type:null,page:null,id:null}));
$('#kind').addEventListener('change',e=>go({type:e.target.value,page:null,id:null}));
$('#reset').addEventListener('click',()=>go({view:state.view==='graph'?'graph':'explore'},{}));
loadAtlas().then(m=>{
 model=m;for(const [id,name] of Object.entries(origins))$('#origin').append(option(id,name));render();
}).catch(error=>{
 console.error(error);out.replaceChildren(p('The shared Atlas could not load. The archived views remain available.',{class:'empty'}),
 div('topic-links',ext('Historic Explorer ↗','../explore.html'),ext('Historical project catalogue ↗','../projects.html')));
});
