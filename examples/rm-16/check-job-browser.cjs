'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const url=pathToFileURL(path.join(__dirname,'SASD-RM-16-Auftragssteuerung.html')).href;
const press=(p,id)=>p.locator('#'+id).press('Enter');
const text=(p,id)=>p.locator('#'+id).innerText();
const focus=p=>p.evaluate(()=>document.activeElement.id);
const step=async(p,mode='normal')=>{await press(p,'begin');await p.locator('#mode').selectOption(mode);await press(p,'deliver');};
const lookup=async(p,mode='normal')=>{await press(p,'lookup');await p.locator('#lookup-mode').selectOption(mode);await press(p,'deliver-lookup');};
const cancel=async p=>{await press(p,'cancel');assert.equal(await focus(p),'keep');await noOverflow(p);await press(p,'confirm-cancel');assert.equal(await focus(p),'job-heading');};
const progress=async(p,n)=>assert.equal(await p.locator('#progress').evaluate(el=>el.value),n);
const noOverflow=async p=>{
 const layout=await p.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,
  offenders:[...document.querySelectorAll('body *')].filter(el=>el.getBoundingClientRect().right>innerWidth+.5).map(el=>el.id||el.tagName)}));
 assert(layout.scrollWidth<=layout.width,JSON.stringify(layout));
};
const state=(p,id)=>p.locator('[data-target="'+id+'"]').innerText();
async function pauseAndComplete(p){
 await press(p,'start');assert.match(await text(p,'identity'),/J-1.*5 Dokumente/);
 await press(p,'begin');await progress(p,0);assert.match(await text(p,'active'),/DOC-101/);
 await press(p,'pause');await noOverflow(p);assert.match(await text(p,'phase'),/Pause angefordert/);assert(await p.locator('#resume').isDisabled());assert(await p.locator('#begin').isDisabled());
 await press(p,'deliver');await progress(p,1);assert.match(await text(p,'phase'),/Pausiert/);
 await press(p,'resume');await press(p,'begin');assert.match(await text(p,'active'),/DOC-102/);await p.locator('#mode').selectOption('reject');await press(p,'deliver');
 assert.match(await text(p,'counts'),/2 \/ 5.*1 erfolgreich.*1 abgelehnt/);assert.match(await state(p,'DOC-102'),/Ablehnung bestätigt/);
 for(let i=0;i<3;i++)await step(p);await progress(p,5);assert.match(await text(p,'phase'),/Alle Schritte.*mit Ablehnungen/);assert(await p.locator('#start').isDisabled());assert(await p.locator('#resume').isDisabled());
}
async function stop(p){
 await press(p,'start');await step(p);await press(p,'begin');await press(p,'cancel');assert.equal(await focus(p),'keep');assert(await p.locator('#deliver').isDisabled());await p.keyboard.press('Enter');assert.equal(await focus(p),'cancel');assert.match(await text(p,'phase'),/Läuft/);
 await cancel(p);assert.match(await text(p,'phase'),/Abbruch angefordert/);assert(await p.locator('#begin').isDisabled());await progress(p,1);
 await press(p,'deliver');assert.match(await text(p,'phase'),/Abgebrochen/);await progress(p,2);assert.match(await text(p,'counts'),/3 nicht ausgeführt/);assert.match(await state(p,'DOC-103'),/Nicht ausgeführt/);assert.match(await state(p,'DOC-101'),/Erfolg bestätigt/);assert(await p.locator('#resume').isDisabled());
}
async function uncertainty(p){
 await press(p,'start');await step(p,'lost');await noOverflow(p);await progress(p,0);assert.match(await text(p,'phase'),/Ungeklärter Schritt/);assert(await p.locator('#begin').isDisabled());assert(await p.locator('#resume').isDisabled());assert.match(await state(p,'DOC-101'),/Ungeklärt/);
 await lookup(p,'lost');assert.match(await text(p,'phase'),/Ungeklärter Schritt/);await lookup(p);await progress(p,1);assert.match(await text(p,'phase'),/Pausiert/);assert(await p.locator('#begin').isDisabled());await press(p,'resume');
 await step(p,'wrong');await progress(p,1);await cancel(p);assert.match(await text(p,'phase'),/Abbruch angefordert, noch nicht bestätigt/);
 await lookup(p,'wrong');assert.match(await text(p,'phase'),/Ungeklärter Schritt/);await lookup(p);await progress(p,2);assert.match(await text(p,'phase'),/Abgebrochen/);assert.match(await text(p,'counts'),/3 nicht ausgeführt/);assert.equal(await p.getByRole('status').count(),1);
}
(async()=>{const browser=await chromium.launch({executablePath:process.env.SDP_CHROMIUM_PATH});try{
 for(const width of [1100,320])for(const [name,fn] of [['pause boundary, resume, completion with rejection',pauseAndComplete],['cancel preview, pending stop, retained outcomes',stop],['uncertain replies, status lookup, delayed cancellation',uncertainty]]){
 const p=await browser.newPage({viewport:{width,height:800}}),errors=[];p.on('pageerror',e=>errors.push(e.message));try{await p.goto(url);await noOverflow(p);await fn(p);await noOverflow(p);assert.deepEqual(errors,[]);console.log('PASS JB browser: '+name+' at '+width+' CSS px');}finally{await p.close();}
 }console.log('Chromium '+browser.version()+', Playwright '+require('playwright/package.json').version);
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
