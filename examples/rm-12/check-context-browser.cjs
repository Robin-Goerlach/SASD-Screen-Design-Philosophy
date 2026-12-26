"use strict";

const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright");

const url = pathToFileURL(path.join(__dirname, "SASD-RM-12-Kontextintegritaet.html")).href;
const text = (page, id) => page.locator("#" + id).innerText();
const choose = (page, id) => page.locator('[data-record="' + id + '"]').press("Enter");
const deliver = (page, token) => page.locator("#deliver-" + token).press("Enter");
const fail = (page, token) => page.locator("#fail-" + token).press("Enter");

async function search(page, q, archived = false) {
  await page.locator("#query").fill(q);
  await page.locator("#include-archived").setChecked(archived);
  await page.locator("#query").press("Enter");
}

async function assertNoDetails(page) {
  assert.equal(await page.locator("#detail-content").isHidden(), true);
  assert.equal(await page.locator("#detail-id").textContent(), "");
  assert.equal(await page.locator("#prepare").isDisabled(), true);
  assert.equal(await page.locator("#confirmation").isHidden(), true);
}

async function assertSelected(page, id) {
  assert.equal(await text(page, "detail-id"), id);
  assert.equal(await page.locator('[data-record="' + id + '"]').getAttribute("aria-current"), "true");
  assert.match(await text(page, "selection-status"), new RegExp(id));
}

async function noOverflow(page) {
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
}

async function scenario(browser, width, name, fn) {
  const page = await browser.newPage({ viewport: { width, height: 800 } });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  try {
    await page.goto(url);
    await deliver(page, 1);
    await fn(page);
    await noOverflow(page);
    assert.deepEqual(errors, []);
    console.log("PASS " + name + " at " + width + " CSS px");
  } finally { await page.close(); }
}

async function races(page) {
  await search(page, "P-101");
  await search(page, "P-102");
  await assertNoDetails(page);
  await deliver(page, 3);
  assert.equal(await page.locator("#results button").count(), 1);
  assert.match(await text(page, "results"), /P-102/);
  await fail(page, 2);
  assert.match(await text(page, "results"), /P-102/);
  assert.match(await text(page, "list-status"), /1 Treffer/);
  await search(page, "");
  await deliver(page, 4);
  await choose(page, "P-101");
  assert.equal(await page.evaluate(() => document.activeElement.dataset.record), "P-101");
  await choose(page, "P-102");
  await assertNoDetails(page);
  await deliver(page, 6);
  await assertSelected(page, "P-102");
  await deliver(page, 5);
  await assertSelected(page, "P-102");
  assert.equal(await page.locator("#prepare").isEnabled(), true);
  await page.locator("#prepare").press("Enter");
  assert.match(await text(page, "confirm-text"), /P-102/);
  assert.equal(await page.evaluate(() => document.activeElement.id), "cancel");
  await page.keyboard.press("Enter");
  assert.equal(await page.locator("#confirmation").isHidden(), true);
  assert.equal(await page.evaluate(() => document.activeElement.id), "prepare");
  await page.locator("#prepare").press("Enter");
  await choose(page, "P-101");
  await assertNoDetails(page);
  await deliver(page, 7);
  await assertSelected(page, "P-101");
  assert.equal(await page.locator("#confirmation").isHidden(), true);
  assert.match(await text(page, "stored-state"), /P-102: Rev 1, aktiv/);
}

async function mutation(page) {
  await choose(page, "P-101");
  await deliver(page, 2);
  await page.locator("#prepare").press("Enter");
  await page.locator("#confirm").press("Enter"); // write #3 to P-101
  await choose(page, "P-102"); // detail #4
  await deliver(page, 4);
  await assertSelected(page, "P-102");
  assert.equal(await page.locator("#prepare").isDisabled(), true);
  assert.match(await text(page, "operation-status"), /P-101/);
  await deliver(page, 3); // refresh #5 preserving P-102 if visible
  await assertNoDetails(page);
  await deliver(page, 5); // detail #6 for P-102
  await deliver(page, 6);
  await assertSelected(page, "P-102");
  assert.match(await text(page, "operation-status"), /P-101 archiviert/);
  assert.match(await text(page, "stored-state"), /P-101: Rev 2, archiviert/);
  assert.match(await text(page, "stored-state"), /P-102: Rev 1, aktiv/);
  assert.doesNotMatch(await text(page, "results"), /P-101/);
  await search(page, "P-101", true);
  await deliver(page, 7);
  await choose(page, "P-101");
  await deliver(page, 8);
  await assertSelected(page, "P-101");
  await page.locator("#prepare").press("Enter");
  assert.match(await text(page, "confirm-text"), /reaktivieren/);
  await page.locator("#confirm").press("Enter");
  await deliver(page, 9);
  await deliver(page, 10);
  await deliver(page, 11);
  await assertSelected(page, "P-101");
  assert.equal(await text(page, "detail-state"), "Aktiv");
  assert.match(await text(page, "stored-state"), /P-101: Rev 3, aktiv/);
}

async function failures(page) {
  await choose(page, "P-101");
  await fail(page, 2);
  await assertNoDetails(page);
  assert.match(await text(page, "selection-status"), /nicht verfügbar/);
  await choose(page, "P-101");
  await deliver(page, 3);
  await page.locator("#prepare").press("Enter");
  await page.locator("#revise").press("Enter");
  await page.locator("#confirm").press("Enter");
  await deliver(page, 4);
  assert.match(await text(page, "operation-status"), /P-101: Revisionskonflikt/);
  await deliver(page, 5);
  await deliver(page, 6);
  await assertSelected(page, "P-101");
  assert.equal(await text(page, "detail-revision"), "2");
  assert.match(await text(page, "stored-state"), /P-101: Rev 2, aktiv/);
  await search(page, "P-102"); // #7
  await fail(page, 7);
  await assertNoDetails(page);
  assert.match(await text(page, "list-status"), /fehlgeschlagen/);
  await search(page, "P-102");
  await deliver(page, 8);
  await choose(page, "P-102");
  await deliver(page, 9);
  await assertSelected(page, "P-102");
  const tree = await page.locator("main").ariaSnapshot();
  assert.match(tree, /heading "Ausgewählter Datensatz"/);
  assert.match(tree, /button "Archivieren"/);
  assert.match(tree, /P-102/);
}

async function unknownOutcome(page) {
  await choose(page, "P-101");
  await deliver(page, 2);
  await page.locator("#prepare").press("Enter");
  await page.locator("#confirm").press("Enter");
  await fail(page, 3); // mock injected lost-before-effect; state alone proves nothing
  await deliver(page, 4);
  await deliver(page, 5);
  await assertSelected(page, "P-101");
  assert(await page.locator("#prepare").isDisabled());
  assert.match(await text(page, "unresolved-status"), /P-101/);
  assert.match(await text(page, "selection-status"), /gesperrt/);
  await choose(page, "P-102");
  await deliver(page, 6);
  assert(await page.locator("#prepare").isEnabled());
  await page.locator("#prepare").press("Enter");
  await page.locator("#confirm").press("Enter");
  await deliver(page, 7); // other record succeeds
  await deliver(page, 8);
  assert.match(await text(page, "operation-status"), /P-102 archiviert/);
  assert.match(await text(page, "unresolved-status"), /P-101/);
  await choose(page, "P-101");
  await deliver(page, 9);
  assert(await page.locator("#prepare").isDisabled());
  assert.match(await page.locator("main").ariaSnapshot(), /Gesperrt wegen ungewissem Ergebnis: P-101/);
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.SDP_CHROMIUM_PATH });
  try {
    for (const width of [1100, 320]) {
      await scenario(browser, width, "CI browser: reordered reads, explicit cancel and selection change", races);
      await scenario(browser, width, "CI browser: bound archive, navigation and reactivation", mutation);
      await scenario(browser, width, "CI browser: read errors, revision conflict and retry", failures);
      await scenario(browser, width, "CI browser: unresolved target remains blocked", unknownOutcome);
    }
    console.log("Chromium " + browser.version() + ", Playwright " + require("playwright/package.json").version);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
