"use strict";
const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright");
const url = pathToFileURL(path.join(__dirname, "SASD-RM-13-Ungewisser-Speicherausgang.html")).href;
const press = (p, id) => p.locator("#" + id).press("Enter");
const text = (p, id) => p.locator("#" + id).innerText();
const focus = p => p.evaluate(() => document.activeElement.id);
async function noOverflow(p) {
  assert.equal(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
}
async function locked(p) {
  assert.equal(await p.locator("#draft").getAttribute("readonly"), "");
  assert.equal(await p.locator("#submit").isDisabled(), true);
  assert.equal(await p.locator("#new").isDisabled(), true);
}
async function start(p, note = "Prüfung abgeschlossen") {
  await p.locator("#draft").fill(note);
  await press(p, "submit");
  await locked(p);
  assert.match(await text(p, "operation-status"), /noch nicht bestätigt/);
}
async function uncertain(p) {
  await locked(p);
  assert.match(await text(p, "operation-status"), /ungewiss|weiterhin nicht bestätigt/);
  assert.equal(await p.locator("#replay").isDisabled(), true);
  assert.equal(await focus(p), "operation-status");
  await noOverflow(p);
}

async function committedLost(p) {
  await start(p);
  assert.match(await text(p, "operation"), /OP-001/);
  await press(p, "lost-after"); await uncertain(p);
  assert.equal(await p.locator("#history li").count(), 0);
  assert.match(await text(p, "service-state"), /1 gespeicherte/);
  await press(p, "lookup"); await press(p, "deliver");
  assert.match(await text(p, "operation-status"), /Bestätigt: Vermerk V-001/);
  assert.equal(await p.locator("#history li").count(), 1);
  assert.equal(await p.locator("#replay").isDisabled(), true);
  assert.equal(await focus(p), "operation-status");
  const tree = await p.locator("section").first().ariaSnapshot();
  assert.match(tree, /status:.*Bestätigt: Vermerk V-001 erfasst/);
  await press(p, "new");
  assert.equal(await focus(p), "draft");
  await start(p); // same text, expressly chosen as new intent
  assert.match(await text(p, "operation"), /OP-002/);
  await press(p, "deliver");
  assert.equal(await p.locator("#history li").count(), 2);
  assert.match(await text(p, "service-state"), /2 gespeicherte/);
}

async function missingAndExpiry(p) {
  await start(p);
  await press(p, "lost-before"); await uncertain(p);
  assert.match(await text(p, "service-state"), /0 gespeicherte/);
  await press(p, "lookup"); await press(p, "deliver");
  assert.equal(await p.locator("#replay").isEnabled(), true);
  assert.match(await text(p, "operation-status"), /identische Wiederzustellung/);
  await noOverflow(p);
  // Server grant invalidated in the meantime, neither UI nor service may claim success.
  await p.locator("#grant").setChecked(false);
  await press(p, "replay");
  assert.match(await text(p, "operation"), /OP-001/);
  await press(p, "deliver"); await uncertain(p);
  assert.match(await text(p, "service-state"), /0 gespeicherte/);
  await p.locator("#grant").setChecked(true);
  await press(p, "lookup"); await press(p, "deliver");
  await press(p, "replay");
  await press(p, "deliver");
  assert.match(await text(p, "operation-status"), /Bestätigt/);
  assert.match(await text(p, "operation"), /OP-001/);
  assert.equal(await p.locator("#history li").count(), 1);
  assert.match(await text(p, "service-state"), /1 gespeicherte/);
}

async function wrongAndReject(p) {
  await start(p, "Vorläufiger Vermerk");
  await press(p, "wrong"); await uncertain(p);
  assert.equal(await p.locator("#history li").count(), 0);
  await press(p, "lookup"); await press(p, "lost-before"); await uncertain(p);
  await p.locator("#grant").setChecked(false);
  await press(p, "lookup"); await press(p, "deliver"); await uncertain(p);
  await p.locator("#grant").setChecked(true);
  await press(p, "lookup"); await press(p, "deliver");
  await press(p, "replay"); await press(p, "reject");
  assert.match(await text(p, "operation-status"), /Ausdrücklich abgelehnt/);
  assert.equal(await p.locator("#draft").inputValue(), "Vorläufiger Vermerk");
  assert.match(await text(p, "service-state"), /0 gespeicherte/);
  assert.equal(await p.locator("#new").isEnabled(), true);
  await press(p, "new");
  assert.equal(await focus(p), "draft");
  await start(p, "Korrigierter Vermerk"); await press(p, "deliver");
  assert.match(await text(p, "operation-status"), /Bestätigt/);
  assert.match(await text(p, "operation"), /OP-002/);
  assert.match(await text(p, "history"), /Korrigierter Vermerk/);
}
async function scenario(browser, width, name, test) {
  const page = await browser.newPage({ viewport: { width, height: 800 } });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  try {
    await page.goto(url); await test(page); await noOverflow(page);
    assert.deepEqual(errors, []);
    console.log("PASS OP browser: " + name + " at " + width + " CSS px");
  } finally { await page.close(); }
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.SDP_CHROMIUM_PATH });
  try {
    for (const width of [1100, 320]) {
      await scenario(browser, width, "committed but lost reply, separate new intent", committedLost);
      await scenario(browser, width, "status lookup, grant expiry and explicit same-ID replay", missingAndExpiry);
      await scenario(browser, width, "wrong response, missing grant, rejection and correction", wrongAndReject);
    }
    console.log("Chromium " + browser.version() + ", Playwright " + require("playwright/package.json").version);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
