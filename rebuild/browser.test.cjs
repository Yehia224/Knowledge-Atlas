const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const {resolve}=require('node:path');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox','--disable-dev-shm-usage']});
 try{
  const uri=pathToFileURL(resolve(__dirname,'index.html')).href;
  for(const width of [320,390,1150]){
   const p=await browser.newPage({viewport:{width,height:844}});
   const errors=[],network=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.on('request',r=>{if(/^https?:/.test(r.url()))network.push(r.url());});
   await p.goto(uri);
   const q=p.getByRole('searchbox');
   await q.fill(width===320?'مُهندس تَكييف':'HVAC Engineer');await q.press('Enter');
   const hv=p.locator('[data-topic=hvac]');
   await hv.getByRole('heading',{name:'HVAC Engineer',exact:true}).waitFor();
   assert.equal(await hv.locator('[data-record]').filter({hasText:'Role'}).count(),7);
   for(const phrase of ['Heat Transfer','Design Drawings','Shop Drawings','BMS','Maintenance Records','HAP'])
    assert((await hv.textContent()).includes(phrase));
   assert.equal(await hv.locator('details[open]').count(),0);
   await hv.locator('summary').first().click();
   assert.equal(await hv.locator('details[open]').count(),1);
   await hv.getByRole('link',{name:'Diagram ↗',exact:true}).click();
   const dia=p.locator('[data-topic=diagram]');
   await dia.getByRole('heading',{name:'Diagram',exact:true,level:1}).waitFor();
   assert((await dia.textContent()).includes('Raster PDF'));
   assert.equal(await dia.locator('[data-record=tool-work]').count(),1);
   await p.reload();
   await dia.getByRole('heading',{name:'Diagram',exact:true,level:1}).waitFor();
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await q.fill('unsupported question');await q.press('Enter');
   await p.getByRole('heading',{name:'Not covered yet'}).waitFor();
   assert.equal(await p.locator('[data-topic]').count(),0);
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert.deepEqual(errors,[]);assert.deepEqual(network,[]);
   await p.close();
  }
  console.log('PASS: offline, phone/desktop, English + Arabic, scope, provenance, related link, deep-link reload and no-match.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
