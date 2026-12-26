"use strict";
const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright");
const url = pathToFileURL(path.join(__dirname, "SASD-RM-14-Sammelaktionen.html")).href;
const press = (p, id) => p.locator("#" + id).press("Enter");
const row = (p, id) => p.locator('[data-record="' + id + '"]');
const toggle = (p, id) => row(p, id).press("Space");
const text = (p, id) => p.locator("#" + id).innerText();
const focus = p => p.evaluate(() => document.activeElement.id);
const search = async (p, q) => { await p.locator("#query").fill(q); await p.locator("#query").press("Enter"); };
const noOverflow = async p => assert.equal(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);

async function scopeAndCancel(p) {
  assert.match(await text(p, "scope"), /7 Treffer/);
  assert.match(await text(p, "selection-status"), /0 ausgewählt/);
  await press(p, "select-page");
  assert.match(await text(p, "selection-status"), /3 ausgewählt, davon 0/);
  await press(p, "next");
  assert.match(await text(p, "selection-status"), /3 ausgewählt, davon 3/);
  await toggle(p, "P-105");
  assert.equal(await p.evaluate(() => document.activeElement.dataset.record), "P-105");
  await press(p, "prepare");
  assert.equal(await focus(p), "cancel");
  assert.equal(await p.locator("#targets li").count(), 4);
  assert.match(await text(p, "targets"), /P-101/);
  assert.match(await text(p, "targets"), /P-105/);
  assert.doesNotMatch(await text(p, "targets"), /P-104|P-106|P-107|P-108/);
  await noOverflow(p);
  await p.keyboard.press("Enter");
  assert.equal(await p.locator("#preview").isHidden(), true);
  assert.equal(await focus(p), "prepare");
  await press(p, "prepare");
  await p.locator("#query").fill("Erle");
  assert.match(await text(p, "scope"), /alle Suchbegriffe/); // unsubmitted query is not active
  assert.match(await text(p, "selection-status"), /4 ausgewählt/);
  await p.locator("#query").press("Enter");
  assert.match(await text(p, "scope"), /3 Treffer/);
  assert.match(await text(p, "notice"), /Auswahl und Vorschau verworfen/);
  assert.match(await text(p, "selection-status"), /0 ausgewählt/);
  assert.equal(await p.locator("#prepare").isDisabled(), true);
  assert.equal(await p.locator("#preview").isHidden(), true);
  await press(p, "select-page"); await press(p, "prepare");
  assert.equal(await p.locator("#targets li").count(), 3);
  assert.match(await text(p, "targets"), /P-101/);
  assert.match(await text(p, "targets"), /P-102/);
  assert.match(await text(p, "targets"), /P-105/);
  assert.match(await text(p, "service-state"), /P-108$/);
}

async function partial(p) {
  await press(p, "select-page"); await press(p, "next"); await press(p, "select-page");
  await press(p, "prepare");
  assert.equal(await p.locator("#targets li").count(), 6);
  await press(p, "revise");
  await p.locator("#reject").setChecked(true); await p.locator("#lose").setChecked(true);
  await press(p, "confirm");
  assert.match(await text(p, "result-status"), /B-1.*6 feste Ziele/);
  assert.equal(await p.locator("#query").isDisabled(), true);
  assert.equal(await p.locator("#next").isDisabled(), true);
  assert.equal(await p.locator("#prepare").isDisabled(), true);
  await press(p, "deliver");
  assert.equal(await focus(p), "result-status");
  assert.match(await text(p, "result-status"), /3 bestätigt, 1 Konflikt, 1 abgelehnt, 1 ungewiss/);
  assert.equal(await p.locator("#outcomes li").count(), 6);
  const items = await p.locator("#outcomes li").allTextContents();
  assert.ok(items.some(x => x.includes("P-102") && x.includes("Revisionskonflikt")));
  assert.ok(items.some(x => x.includes("P-105") && x.includes("Ausdrücklich abgelehnt")));
  assert.ok(items.some(x => x.includes("P-106") && x.includes("Ausgang ungewiss")));
  assert.match(await text(p, "service-state"), /P-101, P-103, P-104, P-106, P-108/);
  assert.match(await text(p, "scope"), /3 Treffer/);
  assert.match(await text(p, "selection-status"), /0 ausgewählt/);
  const tree = await p.locator("#result-status").ariaSnapshot();
  assert.match(tree, /status:.*3 bestätigt.*1 ungewiss/);
  await press(p, "refresh");
  assert.match(await text(p, "result-status"), /3 bestätigt, 1 Konflikt, 1 abgelehnt, 1 ungewiss/);
}

async function uncertain(p) {
  await toggle(p, "P-101"); await press(p, "next"); await toggle(p, "P-104");
  await press(p, "prepare"); await press(p, "confirm"); await press(p, "wrong");
  assert.match(await text(p, "result-status"), /0 bestätigt, 0 Konflikt, 0 abgelehnt, 2 ungewiss/);
  assert.match(await text(p, "service-state"), /P-108$/);
  await press(p, "refresh");
  assert.equal(await row(p, "P-104").isDisabled(), true);
  await press(p, "previous");
  assert.equal(await row(p, "P-101").isDisabled(), true);
  await search(p, "Erle");
  assert.equal(await row(p, "P-101").isDisabled(), true);
  await press(p, "select-page"); await press(p, "prepare");
  assert.equal(await p.locator("#targets li").count(), 2);
  assert.doesNotMatch(await text(p, "targets"), /P-101|P-104/);
  assert.match(await text(p, "targets"), /P-102/);
  assert.match(await text(p, "targets"), /P-105/);
  await noOverflow(p);
  await press(p, "cancel");
}

async function scenario(browser, width, name, test) {
  const page = await browser.newPage({ viewport: { width, height: 800 } });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  try {
    await page.goto(url); await test(page); await noOverflow(page);
    assert.deepEqual(errors, []);
    console.log("PASS BA browser: " + name + " at " + width + " CSS px");
  } finally { await page.close(); }
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.SDP_CHROMIUM_PATH });
  try {
    for (const width of [1100, 320]) {
      await scenario(browser, width, "page scope, exact preview, cancel and filter invalidation", scopeAndCancel);
      await scenario(browser, width, "immutable batch, mixed outcomes and result retention", partial);
      await scenario(browser, width, "wrong receipt, unresolved IDs blocked, unrelated selection", uncertain);
    }
    console.log("Chromium " + browser.version() + ", Playwright " + require("playwright/package.json").version);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
