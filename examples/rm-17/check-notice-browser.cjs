'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const url=pathToFileURL(path.join(__dirname,'SASD-RM-17-Meldungsmanagement.html')).href;
const press=(p,id)=>p.locator('#'+id).press('Enter');
const text=(p,id)=>p.locator('#'+id).innerText();
const row=(p,key)=>p.locator('[data-key="'+key+'"]');
const focus=p=>p.evaluate(()=>document.activeElement.id);
const setup=async(p,key,rev,level,state='active')=>{
 await p.locator('#key').selectOption(key);await p.locator('#level').selectOption(level);await p.locator('#state').selectOption(state);await p.locator('#revision').fill(String(rev));
};
const send=async(p,key,rev,level,state)=>{await setup(p,key,rev,level,state);await press(p,'deliver');};
const noOverflow=async p=>{
 const layout=await p.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,
  offenders:[...document.querySelectorAll('body *')].filter(el=>el.getBoundingClientRect().right>innerWidth+.5).map(el=>el.id||el.tagName)}));
 assert(layout.scrollWidth<=layout.width,JSON.stringify(layout));
};
async function attention(p){
 await send(p,'export:101',1,'info');assert.equal(await row(p,'export:101').count(),1);assert.match(await text(p,'routine'),/Exportbestätigung/);assert.equal(await text(p,'urgent'),'');
 await press(p,'ack-export-101');assert.equal(await focus(p),'notice-heading');assert.equal(await row(p,'export:101').count(),0);
 await send(p,'sync:101',1,'warning');await press(p,'defer-sync-101');assert.equal(await row(p,'sync:101').count(),0);assert.match(await text(p,'counts'),/1 offene Warnungen \(davon 1 zurückgestellt\)/);
 await press(p,'all');assert.match(await row(p,'sync:101').innerText(),/Zurückgestellt/);await press(p,'restore-sync-101');await press(p,'attention');assert.equal(await row(p,'sync:101').count(),1);
 await press(p,'ack-sync-101');assert.equal(await row(p,'sync:101').count(),1);assert(await p.locator('#proceed').isEnabled());
 await send(p,'sync:102',1,'blocker');assert.match(await text(p,'routine'),/Sperre.*P-102/);assert.equal(await text(p,'urgent'),'');assert(await p.locator('#proceed').isEnabled());assert.equal(await row(p,'sync:102').count(),1);await noOverflow(p);
}
async function escalation(p){
 await send(p,'sync:101',1,'warning');await press(p,'defer-sync-101');await send(p,'sync:101',2,'warning');assert.equal(await row(p,'sync:101').count(),0);
 await setup(p,'sync:101',3,'blocker');await p.locator('#draft').fill('Notiz bleibt erhalten');await p.locator('#draft').focus();
 await p.evaluate(()=>document.getElementById('deliver').click());assert.equal(await focus(p),'draft');assert.equal(await p.locator('#draft').inputValue(),'Notiz bleibt erhalten');assert.match(await text(p,'urgent'),/Sperre.*P-101/);assert(await p.locator('#proceed').isDisabled());assert.equal(await row(p,'sync:101').count(),1);
 await press(p,'ack-sync-101');assert(await p.locator('#proceed').isDisabled());assert.equal(await row(p,'sync:101').count(),1);assert.equal(await p.locator('#defer-sync-101').count(),0);await noOverflow(p);
 await p.locator('#target').selectOption('P-102');assert(await p.locator('#proceed').isEnabled());await p.locator('#draft').fill('Anderer Entwurf');
 await press(p,'context-sync-101');assert.equal(await focus(p),'context-heading');assert.equal(await p.locator('#target').inputValue(),'P-101');assert.equal(await p.locator('#draft').inputValue(),'Notiz bleibt erhalten');assert(await p.locator('#proceed').isDisabled());
}
async function reconcile(p){
 await send(p,'sync:101',3,'blocker');await send(p,'save:101',1,'blocker');assert.match(await text(p,'counts'),/2 offene Sperren/);
 const urgent=await text(p,'urgent');await send(p,'sync:101',2,'blocker','cleared');assert.equal(await text(p,'urgent'),urgent);assert.match(await text(p,'delivery-result'),/Nicht übernommen/);assert(await p.locator('#proceed').isDisabled());
 await send(p,'sync:101',4,'blocker','cleared');assert.match(await text(p,'counts'),/1 offene Sperren/);assert(await p.locator('#proceed').isDisabled());await send(p,'save:101',2,'blocker','cleared');assert(await p.locator('#proceed').isEnabled());
 await press(p,'all');assert.match(await row(p,'sync:101').innerText(),/Geklärt/);await send(p,'sync:101',5,'blocker');assert(await p.locator('#proceed').isDisabled());assert.match(await row(p,'sync:101').innerText(),/Aktiv.*Neu/);
 await press(p,'attention');assert.equal(await row(p,'save:101').count(),0);assert.equal(await p.getByRole('status').count(),1);assert.equal(await p.getByRole('alert').count(),1);await noOverflow(p);
}
(async()=>{const browser=await chromium.launch({executablePath:process.env.SDP_CHROMIUM_PATH});try{
 for(const width of [1100,320])for(const [name,fn] of [['attention and explicit overview',attention],['escalation, focus, draft and scope',escalation],['authoritative clearing and recurrence',reconcile]]){
 const p=await browser.newPage({viewport:{width,height:800}}),errors=[];p.on('pageerror',e=>errors.push(e.message));try{await p.goto(url);await noOverflow(p);await fn(p);await noOverflow(p);assert.deepEqual(errors,[]);console.log('PASS NT browser: '+name+' at '+width+' CSS px');}finally{await p.close();}
 }console.log('Chromium '+browser.version()+', Playwright '+require('playwright/package.json').version);
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
