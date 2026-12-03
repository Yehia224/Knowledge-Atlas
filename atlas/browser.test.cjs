const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.ATLAS_CHROMIUM_PATH,headless:true,args:['--no-sandbox','--disable-gpu']});
 const page=await browser.newPage({viewport:{width:1280,height:900}});
 const errs=[];page.on('pageerror',e=>errs.push(e.message));page.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
 const root=(process.env.ATLAS_TEST_URL||'http://127.0.0.1:8000').replace(/\/$/,'');
 await page.goto(root+'/');
 const start=page.locator('form[role=search] input');
 await start.fill('HVAC Design Engineer');await start.press('Enter');
 await page.getByRole('heading',{name:/record/}).first().waitFor();
 const hits=page.locator('.hit').filter({hasText:'HVAC Design Engineer'});
 await hits.filter({hasText:'ROLE · World of Work'}).first().click();
 await page.locator('.detail').getByText('W:hvac_design_engineer',{exact:true}).waitFor();
 await page.locator('.detail').getByText(/Possible overlap/).waitFor();
 await page.locator('.detail .tabs').getByRole('link',{name:'Canvas'}).click();
 await page.locator('svg.graph').waitFor();
 assert.match(page.url(),/W%3Ahvac_design_engineer/);
 await page.locator('svg.graph [role=link]').first().focus();
 await page.keyboard.press('Enter');
 assert(!page.url().includes('id=W%3Ahvac_design_engineer'));
 await page.goto(root+'/atlas/?view=graph&topic=autocad&id=C%3Aautocad');
 const topic=page.locator('.topichead');
 await topic.getByRole('link',{name:/Automation/}).click();
 assert.match(page.url(),/topic=automation/);
 await page.locator('.detail').getByText('C:autocad',{exact:true}).waitFor();
 const dragNode=page.locator('svg.graph [role=link]').first();
 const rect=await dragNode.boundingBox();
 await page.mouse.move(rect.x+rect.width/2,rect.y+rect.height/2);
 await page.mouse.down();
 await page.mouse.move(rect.x+rect.width/2+26,rect.y+rect.height/2+12,{steps:5});
 await page.mouse.up();
 assert.match(await dragNode.getAttribute('transform'),/translate/);
 assert.match(page.url(),/id=C%3Aautocad/);
 const a=await page.locator('svg.graph [role=link]').evaluateAll(xs=>xs.map(x=>x.getAttribute('aria-label')));
 await topic.getByRole('link',{name:/Article/}).click();
 const b=await page.locator('svg.graph [role=link]').evaluateAll(xs=>xs.map(x=>x.getAttribute('aria-label')));
 assert.notDeepEqual(a,b);
 await page.goto(root+'/atlas/?id=W%3Aworld');
 await page.getByRole('link',{name:/Search within/}).click();
 assert.match(page.url(),/parent=W%3Aworld/);
 await page.locator('.hit').first().waitFor();
 // Runtime must succeed even when every legacy data surface is unavailable.
 const standalone=await browser.newPage();
 const oldData=new Set(['explore.html','topics/hvac.html','canvas/shared-data.json','workspaces.html','projects.json','terminology/terms.json','sources/library.json']);
 const attempted=[];
 await standalone.route('**/*',route=>{
   const clean=new URL(route.request().url()).pathname.replace(new URL(root).pathname.replace(/\/$/,'')+'/','');
   if(oldData.has(clean)){attempted.push(clean);return route.abort();}
   return route.continue();
 });
 await standalone.goto(root+'/atlas/?topic=hvac');
 await standalone.getByRole('region',{name:'Unified HVAC answer'}).waitFor();
 await standalone.locator('.hit').first().waitFor();
 assert.deepEqual(attempted,[]);
 await standalone.close();
 await page.goto(root+'/atlas/?view=projects');
 await page.getByRole('heading',{name:'Project History',exact:true}).waitFor();
 await page.getByRole('link',{name:/Design Workflow/}).click();
 await page.locator('.detail').getByText('P:design',{exact:true}).waitFor();
 assert(await page.locator('.hit').count()>2);
 const mobile=await browser.newPage({viewport:{width:390,height:844},isMobile:true,deviceScaleFactor:1,hasTouch:true});
 mobile.on('pageerror',e=>errs.push(e.message));
 await mobile.goto(root+'/atlas/');
 await mobile.getByRole('link',{name:/MEP & HVAC/}).click();
 await mobile.locator('.topichead').getByRole('heading',{name:'HVAC',exact:true}).waitFor();
 const journey=mobile.getByRole('region',{name:'Unified HVAC answer'});
 await journey.getByRole('heading',{name:'From a hot room to an HVAC design'}).waitFor();
 assert.equal(await journey.count(),1);
 assert.equal(await journey.locator('.journey-step').count(),3);
 for(const phrase of ['الشبابيك','Cooling Load','Load Report','Design Drawings','Shop Drawings']) {
  assert((await journey.locator('.journey-steps').innerText()).includes(phrase));
 }
 const link=journey.getByRole('link',{name:'Cooling & Heating Load Calculation',exact:true});
 assert.equal(await link.isVisible(),false);
 await journey.getByText('Sources & related records',{exact:true}).click();
 await link.click();
 await mobile.locator('.detail').getByText('W:cooling_loads',{exact:true}).waitFor();
 await mobile.getByRole('link',{name:'Back to the HVAC answer'}).click();
 await journey.waitFor();
 await mobile.locator('.hit').first().waitFor();
 assert(await mobile.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));

 await page.goto(root+'/atlas/?view=graph&topic=autocad&id=C%3Aautocad');
 await page.locator('svg.graph').waitFor();

 assert.deepEqual(errs.filter(x=>!x.includes('favicon')&&!/404/.test(x)),[]);
 console.log('Browser PASS: homepage search, crosswalk, shared ID, keyboard graph traversal and dragging, AutoCAD lenses, hierarchical search, project filters, mobile width.');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1);});
