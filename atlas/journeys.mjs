// A journey is an editorial sequence, not a set of new graph edges or a taxonomy.
export const journeys = {
 hvac: {
  title: 'From a hot room to an HVAC design',
  intro: 'أوضة حرّانة. إزاي مهندس الـ HVAC ينتقل من فهم المشكلة لقرار تصميم ورسم يوضح القرار؟',
  outcome: 'في آخر المسار هتعرف تفرق بين الأساس العلمي، الـ Calculation، دور المهندس، والـ Drawing. ده مثال تعليمي، مش تسلسل إلزامي لكل مشروع.',
  steps: [
   { world:'Energy · Concept', question:'الحرارة بتدخل الأوضة إزاي؟',
     explanation:'الـ Heat Transfer بيفسّر جزء من اللي بيحصل. قبل ما تختار جهاز، فرّق بين فهم انتقال الحرارة وبين حساب الحمل.',
     links:[['Heat & Mass Transfer','E:n_science_physics_03','hvac']],
     source:['HVAC pilot: scientific prerequisites','../topics/hvac.html'] },
   { world:'Engineering · Calculation', question:'المكان محتاج تبريد قد إيه؟',
     explanation:'الـ Cooling Load Calculation بيقدّر الحمل تحت ظروف تصميم محددة. الناتج مش قياس للـ Thermal Comfort؛ دي مسألة تانية، والربط القديم متسجل للمراجعة.',
     links:[['Cooling Load Calculation','E:n_work_deliverables_02','hvac']],
     source:['ASHRAE Fundamentals · Chapters 9, 17 and 18','https://www.ashrae.org/technical-resources/publications-library/ashrae-handbook/table-of-contents-2025-ashrae-handbook-fundamentals'] },
   { world:'World of Work · Role', question:'مين بيستخدم الحساب عشان ياخد قرار؟',
     explanation:'في المثال ده، الـ HVAC Design Engineer بيراجع المدخلات ويستخدم نتيجة الحساب ضمن قرار التصميم. سجل الـ Role وسجل الـ Occupation مش مدموجين، وحدود المسؤولية بتختلف حسب المشروع.',
     links:[['HVAC Design Engineer','W:hvac_design_engineer','hvac'],['HVAC System Selection','W:system_selection','hvac']],
     source:['ASHRAE HVAC Design Pathway','https://www.ashrae.org/professional-development/learning-pathways/hvac-design'] },
   { world:'Computing & Design · Tool and output', question:'إزاي القرار يظهر في رسم؟',
     explanation:'الـ Drawing بيوصل قرار التصميم للناس التانية. AutoCAD أداة ممكن تُستخدم في الرسم، مش طريقة حساب الحمل. والـ Shop Drawings كوثيقة غير شغل إعدادها، ومش شرط مسؤولية نفس الدور.',
     links:[['AutoCAD · Consultant','C:autocad','consultant'],['HVAC Shop Drawings · document','E:n_work_deliverables_03','hvac']],
     source:['HVAC pilot: G03, document vs work','../topics/hvac.html'] }
  ]
 }
};

export function verifyJourneys(model, specs=journeys) {
 for (const [topic, journey] of Object.entries(specs)) {
  if (!model.topics[topic] || !journey.title || !journey.intro || !journey.outcome || !journey.steps?.length) throw Error('Incomplete journey: '+topic);
  for (const step of journey.steps) {
   if (!step.world || !step.question || !step.explanation || !step.links?.length || !step.source?.[0] ||
       !/^https:\/\/|^\.\.\//.test(step.source[1]??'')) throw Error('Untraceable step in '+topic);
   for (const [name,id,scope] of step.links) {
    if (!name || !model.nodes.has(id) || !model.topics[scope]?.ids.has(id)) throw Error('Unknown record or wrong view: '+id+' in '+scope);
   }
  }
 }
}
