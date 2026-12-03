// One reader-facing answer per question. Existing records and sources are supporting evidence.
export const journeys = {
 hvac: {
  id:'hvac-hot-room-to-design',
  title:'From a hot room to an HVAC design',
  question:'الأوضة حرّانة. الـ HVAC Design Engineer بيحوّل المشكلة دي لقرار تصميم إزاي؟',
  intro:'مش بيبدأ باختيار جهاز. الأول بيحدد الـ Design Conditions وبيحسب الـ Cooling Load. النتيجة بتساعده في الـ System Selection قبل ما يطلع الـ Design Drawings.',
  steps:[
   { title:'افهم الأوضة قبل ما تحسب',
     explanation:'الـ HVAC Design Engineer بيراجع مساحة الأوضة واتجاهها والحيطان والشبابيك، ومين بيستخدمها وإمتى. بيعمل كده عشان يفرّق بين تأثير الجو والشمس من برّه، وتأثير الناس والإضاءة والأجهزة من جوّه، وتأثير الهوا اللي داخل الأوضة.',
     evidence:['loads','role'] },
   { title:'حوّل المدخلات لـ Cooling Load',
     explanation:'بعد تحديد الظروف اللي عايز يحافظ عليها جوّه، المهندس بيقدّر الـ Cooling Load عند الـ Design Conditions. ده مش مقياس للـ Thermal Comfort. اللي بيطلع هنا Load Report يوضح الحساب، مش اسم الجهاز اللي هنركّبه.',
     evidence:['loads','workflow'] },
   { title:'استخدم نتيجة الحساب عشان تختار وتصمّم',
     explanation:'الـ Load Report بيدي المهندس أساس للـ System Selection وتحديد الـ Equipment Capacity، لكن القرار بياخد في الاعتبار كمان المساحة والتحكم والصيانة. في المثال المهني عندنا، الاستشاري بيطلع الـ Design Drawings، والـ Technical Office عند المقاول بيحوّل التصميم لتفاصيل تنفيذ في الـ Shop Drawings.',
     evidence:['workflow','role'] }
  ],
  outcome:'الموجود بيشرح العملية، لكن مفيش في المصادر دي مثال واحد متكامل للأوضة بمدخلات وأرقام وحساب ورسم. عشان كده مافيش Equipment Capacity مقترحة أو جهاز محدد.',
  sources:{
   loads:['World of Work: load calculation record (archive)','../explore.html#W%3Acooling_loads'],
   workflow:['HVAC Design-to-Operation Lifecycle','../explore.html#W%3Ahvac_lifecycle'],
   role:['MEP: work, roles and drawing outputs','../articles/mep.html#roles']
  },
  links:[
   ['Cooling & Heating Load Calculation','W:cooling_loads','hvac'],
   ['HVAC Design Engineer','W:hvac_design_engineer','hvac'],
   ['HVAC System Selection','W:system_selection','hvac'],
   ['HVAC Shop Drawings · document','E:n_work_deliverables_03','hvac']
  ]
 }
};

export function verifyJourneys(model,specs=journeys) {
 const seen=new Set();
 for (const [topic,j] of Object.entries(specs)) {
  if (!model.topics[topic] || !j.id || !j.title || !j.question || !j.intro || !j.outcome || !j.steps?.length || !j.links?.length || !Object.keys(j.sources??{}).length)
   throw Error('Incomplete answer: '+topic);
  if(seen.has(j.id))throw Error('Duplicate answer: '+j.id);
  seen.add(j.id);
  for(const [name,url] of Object.values(j.sources)) {
   if(!name||!/^https:\/\/|^\.\.\//.test(url??''))throw Error('Untraceable source in '+j.id);
  }
  for (const step of j.steps) {
   if (!step.title || !step.explanation || !step.evidence?.length || step.evidence.some(id=>!Object.hasOwn(j.sources,id)))
    throw Error('Untraceable step in '+j.id);
  }
  for (const [name,id,scope] of j.links) {
   if (!name || !model.nodes.has(id) || !model.topics[scope]?.ids.has(id)) throw Error('Unknown record or wrong view: '+id+' in '+scope);
  }
 }
}
