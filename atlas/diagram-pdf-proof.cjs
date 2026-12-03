const {chromium}=require('playwright');
const {mkdirSync}=require('node:fs');
const {resolve}=require('node:path');
const {execFileSync}=require('node:child_process');
const assert=require('node:assert/strict');
const safeText=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
(async()=>{
 const output=resolve(process.argv[2]||'diagram-pdf-output');mkdirSync(output,{recursive:true});
 const base=(process.env.ATLAS_TEST_URL||'http://localhost:8000').replace(/\/$/,'');
 const browser=await chromium.launch({executablePath:process.env.ATLAS_CHROMIUM_PATH,headless:true,args:['--no-sandbox','--disable-gpu']});
 try{
  const p=await browser.newPage();
  await p.goto(base+'/lessons/computing-files.html');
  await p.locator('#resolution').selectOption('720');await p.getByText('720 × 200 pixels',{exact:true}).waitFor();
  const svg=await p.locator('#diagram-source').evaluate(node=>new XMLSerializer().serializeToString(node));
  const raster=await p.locator('#png').getAttribute('href');
  const caption=await p.locator('#sequence-caption').innerText();
  assert(raster.startsWith('data:image/png;base64,'));
  assert(caption.includes('not physical wiring'));
  const css='@page{size:A4;margin:20mm}body{font:15pt Arial;color:#163026}h1{font-size:25pt;margin-top:5pt}p,figcaption{line-height:1.45}figure{margin:24pt 0 20pt}svg,img{display:block;width:100%;height:auto}figcaption{margin-top:15pt;font-size:13pt}h2{font-size:15pt;margin-top:27pt}.tag{font-size:10pt;font-weight:bold;letter-spacing:1px}';
  for(const mode of ['vector','raster']){
   const vector=mode==='vector', heading=vector?'Version A: Vector figure':'Version B: Raster figure';
   const graphic=vector?svg:'<img src="'+raster+'" alt="Controller, then Driver, then Winding.">';
   const result=vector?'The three labels remain extractable as page text, and the paths are detectable.':'The labels are pixels inside the embedded image. They are not extracted as native text without OCR.';
   await p.setContent('<!doctype html><html lang="en"><meta charset="utf-8"><style>'+css+'</style><p class="tag">KNOWLEDGE ATLAS / PDF EXPORT CHECK</p><h1>'+heading+'</h1><p>Same diagram, same layout, same caption.</p><figure>'+graphic+'<figcaption>'+safeText(caption)+'</figcaption></figure><h2>Extraction result</h2><p>'+result+'</p><p>The caption is extractable in both because it was exported separately as text.</p></html>');
   await p.pdf({path:resolve(output,mode+'.pdf'),preferCSSPageSize:true,printBackground:true});
  }
 }finally{await browser.close();}
 console.log(execFileSync('python3',[resolve(__dirname,'inspect-diagram-pdf.py'),output],{encoding:'utf8'}).trim());
})().catch(error=>{console.error(error);process.exit(1)});
