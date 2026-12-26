'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const url=pathToFileURL(path.join(__dirname,'SASD-RM-15-Aktionsruecknahme.html')).href;
const press=(p,id)=>p.locator('#'+id).press('Enter');
const text=(p,id)=>p.locator('#'+id).innerText();
const focus=p=>p.evaluate(()=>document.activeElement.id);
const search=async(p,q)=>{await p.locator('#query').fill(q);await p.locator('#query').press('Enter');};
const row=(p,id)=>p.locator('[data-receipt="'+id+'"]');
const submit=async(p,id,mode='normal')=>{await p.locator('#mode').selectOption(mode);await press(p,'prepare-'+id);await press(p,'confirm');assert.equal(await focus(p),'result-heading');assert(await p.locator('#query').isDisabled());assert(await p.locator('#prepare-A-2').isDisabled());await press(p,'deliver');assert.equal(await focus(p),'result-heading');};
async function scope(p){
 assert(await p.locator('#prepare-A-3').isDisabled());assert(await p.locator('#prepare-A-4').isDisabled());
 await press(p,'prepare-A-1');assert.equal(await focus(p),'cancel');assert.match(await text(p,'target'),/P-101.*A-1.*Revision 2/);
 await p.keyboard.press('Enter');assert(await p.locator('#preview').isHidden());assert.equal(await focus(p),'prepare-A-1');
 await press(p,'prepare-A-2');await search(p,'Delta');assert(await p.locator('#preview').isHidden());assert.equal(await row(p,'A-2').count(),0);
 await search(p,'');await submit(p,'A-1');assert.match(await text(p,'last'),/P-101.*Reaktivierung bestätigt/);assert.match(await row(p,'A-1').innerText(),/Revision 3, aktiv/);assert.match(await row(p,'A-2').innerText(),/Revision 4, archiviert/);assert(await p.locator('#prepare-A-1').isDisabled());
}
async function conflict(p){
 await submit(p,'A-1','conflict');assert.match(await text(p,'last'),/Revisionskonflikt/);assert.match(await row(p,'A-1').innerText(),/Revision 3, archiviert/);
 await submit(p,'A-5','deny');assert.match(await text(p,'last'),/Abgelehnt/);assert.match(await row(p,'A-5').innerText(),/Revision 5, archiviert/);
 assert(await p.locator('#prepare-A-5').isDisabled());assert(!await p.locator('#prepare-A-2').isDisabled());
}
async function unknown(p){
 await submit(p,'A-1','lost');assert.match(await text(p,'last'),/Ungeklärt/);assert.match(await row(p,'A-1').innerText(),/Revision 3, aktiv/);
 await search(p,'Delta');assert.match(await text(p,'last'),/Ungeklärt/);await search(p,'');await press(p,'refresh');assert(await p.locator('#prepare-A-1').isDisabled());
 await submit(p,'A-6','wrong');assert.match(await text(p,'last'),/P-106.*Ungeklärt/);
 assert.match(await row(p,'A-1').innerText(),/Ungeklärt/);assert(await p.locator('#prepare-A-6').isDisabled());
 assert.equal(await p.getByRole('status').count(),1);assert.equal(await p.getByRole('heading',{name:'Archivierungsbelege'}).count(),1);
}
(async()=>{const browser=await chromium.launch({executablePath:process.env.SDP_CHROMIUM_PATH});try{
 for(const width of [1100,320])for(const [name,fn] of [['identity, cancellation, scope and success',scope],['conflict and policy rejection',conflict],['uncertain replies and retained history',unknown]]){
 const p=await browser.newPage({viewport:{width,height:800}}),errors=[];p.on('pageerror',e=>errors.push(e.message));try{await p.goto(url);await fn(p);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(errors,[]);console.log('PASS RV browser: '+name+' at '+width+' CSS px');}finally{await p.close();}
 }console.log('Chromium '+browser.version()+', Playwright '+require('playwright/package.json').version);
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
