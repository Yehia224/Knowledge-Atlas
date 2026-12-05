import {normalize} from './model.mjs';
// One reader-facing answer per question. Existing records and sources are supporting evidence.
export const journeys = {
 hvac: {
  id:'hvac-hot-room-to-design',
  title:'From a hot room to an HVAC design',
  searchQueries:['HVAC Engineer','HVAC Design Engineer','مهندس تكييف','مهندس تصميم تكييف','مهندس HVAC'],
  searchTitle:'HVAC Engineer',
  searchIntro:'الـ HVAC Engineering مجال، مش وظيفة واحدة. الـ Design Engineer يحدد إيه النظام المطلوب وليه، والـ Site Engineer يتابع تنفيذه في الموقع، والـ Controls Engineer يحدد إزاي النظام يشتغل ويتحكم فيه الـ BMS. خلّينا نتتبّع قرار تصميم واحد لحد التسليم عشان الفرق يبقى واضح.',
  question:'الأوضة حرّانة. الـ HVAC Design Engineer بيحوّل المشكلة دي لقرار تصميم إزاي؟',
  intro:'مش بيبدأ باختيار جهاز. الأول بيحدد الـ Design Conditions وبيحسب الـ Cooling Load. النتيجة بتساعده في الـ System Selection قبل ما يطلع الـ Design Drawings.',
  steps:[
   { title:'افهم الأوضة قبل ما تحسب',
     explanation:'الـ HVAC Design Engineer بيراجع مساحة الأوضة واتجاهها والحيطان والشبابيك، ومين بيستخدمها وإمتى. بيعمل كده عشان يفرّق بين تأثير الجو والشمس من برّه، وتأثير الناس والإضاءة والأجهزة من جوّه، وتأثير الهوا اللي داخل الأوضة.',
     evidence:['heat','loads','role'] },
   { title:'حوّل المدخلات لـ Cooling Load',
     explanation:'بعد تحديد الظروف اللي عايز يحافظ عليها جوّه، المهندس بيقدّر الـ Cooling Load عند الـ Design Conditions. ده مش مقياس للـ Thermal Comfort. اللي بيطلع هنا Load Report يوضح الحساب، مش اسم الجهاز اللي هنركّبه.',
     evidence:['loads','workflow'] },
   { title:'استخدم نتيجة الحساب عشان تختار وتصمّم',
     explanation:'الـ Load Report بيدي المهندس أساس للـ System Selection وتحديد الـ Equipment Capacity، لكن القرار بياخد في الاعتبار كمان المساحة والتحكم والصيانة. في المثال عندنا، الـ HVAC Design Engineer عند الاستشاري يسلّم الـ Design Drawings. الـ Technical Office عند المقاول يطوّر منها الـ Shop Drawings، زي تفاصيل المسارات والدعامات ومساحات الوصول. دي خطوة إعداد، والـ Shop Drawings هي المستند الناتج اللي فريق الموقع بيرجعله بعد إصداره للتنفيذ. ده مش إعادة حساب الـ Cooling Load.',
     evidence:['workflow','role','shop'] }
  ],
  outcome:'الموجود بيشرح العملية، لكن مفيش في المصادر دي مثال واحد متكامل للأوضة بمدخلات وأرقام وحساب ورسم. عشان كده مافيش Equipment Capacity مقترحة أو جهاز محدد.',
  sources:{
   heat:['Energy Atlas: Heat Transfer (archive)','../explore.html#E%3An_nature_thermal_02'],
   loads:['World of Work: load calculation record (archive)','../explore.html#W%3Acooling_loads'],
   workflow:['HVAC Design-to-Operation Lifecycle','../explore.html#W%3Ahvac_lifecycle'],
   role:['MEP: work, roles and drawing outputs','../articles/mep.html#roles'],
   shop:['World of Work: shop drawing preparation (archive)','../explore.html#W%3Ahvac_shopdrawings']
  },
  links:[
   ['Cooling & Heating Load Calculation','W:cooling_loads','hvac'],
   ['HVAC Design Engineer','W:hvac_design_engineer','hvac'],
   ['HVAC System Selection','W:system_selection','hvac'],
   ['Mechanical / HVAC Site Engineer','W:mechanical_site_engineer','hvac'],
   ['HVAC Controls / BMS Engineer','W:controls_engineer','hvac'],
   ['HVAC Shop Drawings · process','W:hvac_shopdrawings','hvac'],
   ['HVAC Shop Drawings · document','E:n_work_deliverables_03','hvac']
  ]
 }
};

// Curated entry points for the same answer. Do not intercept searches with a different intent.
export function answerForSearch({q,topic,view,id,origin,type,garden,project,parent}={}) {
 if(!q||id||origin||type||garden||project||parent||(view&&view!=='explore'))return null;
 const query=normalize(q);
 return Object.entries(journeys).find(([key,j])=>(!topic||key===topic)&&j.searchQueries?.some(alias=>normalize(alias)===query))?.[0]??null;
}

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
