"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const source = fs.readFileSync(path.join(__dirname, "SASD-RM-03-Dashboard.html"), "utf8");
const id = (page, name) => page.locator("#" + name);
const nav = (page) => page.getByRole("navigation", { name: "Ansichten" });
const action = (page, name) => page.getByRole("button", { name, exact: true });

async function recordIds(page) {
  return page.locator("#results li").evaluateAll((rows) => rows.map((row) => row.dataset.record));
}

async function focusIs(page, expected) {
  assert.equal(await page.evaluate(() => document.activeElement.id), expected);
}

async function fits(page) {
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, "horizontal overflow");
}

async function reviewList(page) {
  await action(page, "2 aktive Einträge zur Prüfung").press("Enter");
}

const cases = {
  async "1 · Dashboard und Prüfliste"(page) {
    await nav(page).getByRole("button", { name: "Aktive Favoriten" }).click();
    assert.deepEqual(await recordIds(page), ["P-101", "P-107"]);
    await nav(page).getByRole("button", { name: "Dashboard" }).click();
    await reviewList(page);
    assert.deepEqual(await recordIds(page), ["P-101", "P-103"]);
    assert.equal(await id(page, "filters").innerText(), "Filter: Aktiv · Prüfung");
    assert.equal(await id(page, "count").innerText(), "2 Treffer");
    assert.doesNotMatch(await page.locator("main").innerText(), /P-108|Geschützter Eintrag/);
  },

  async "2 · Zurücksetzen und Favoriten"(page) {
    await reviewList(page);
    await action(page, "Filter zurücksetzen").click();
    assert.deepEqual((await recordIds(page)).sort(), ["P-101", "P-102", "P-103", "P-104", "P-107"]);
    assert.equal(await id(page, "filters").innerText(), "Filter: Aktiv");
    assert.equal(await id(page, "count").innerText(), "5 Treffer");
    await nav(page).getByRole("button", { name: "Aktive Favoriten" }).click();
    assert.deepEqual(await recordIds(page), ["P-101", "P-107"]);
    assert.equal(await id(page, "filters").innerText(), "Filter: Aktiv · Favoriten");
  },

  async "3 · Archiv getrennt halten"(page) {
    await reviewList(page);
    assert.deepEqual(await recordIds(page), ["P-101", "P-103"]);
    await nav(page).getByRole("button", { name: "Archiv" }).click();
    assert.deepEqual(await recordIds(page), ["P-105", "P-106"]);
    assert.match(await id(page, "results").innerText(), /P-105[^\n]*\nPrüfung/);
    await nav(page).getByRole("button", { name: "Dashboard" }).click();
    assert.equal(await action(page, "2 aktive Einträge zur Prüfung").isVisible(), true);
  },

  async "4 · Archivieren und Rückweg"(page) {
    await reviewList(page);
    await action(page, "P-103 · Ersatzteilliste").press("Enter");
    await focusIs(page, "record-title");
    await action(page, "Archivieren").press("Enter");
    await focusIs(page, "list-title");
    assert.deepEqual(await recordIds(page), ["P-101"]);
    assert.equal(await id(page, "count").innerText(), "1 Treffer");
    assert.match(await id(page, "notice").innerText(), /P-103 wurde ins Archiv verschoben/);
    await action(page, "Eintrag im Archiv anzeigen").press("Enter");
    assert.equal(await page.evaluate(() => document.activeElement.textContent), "P-103 · Ersatzteilliste");
    assert.deepEqual((await recordIds(page)).sort(), ["P-103", "P-105", "P-106"]);
    await nav(page).getByRole("button", { name: "Dashboard" }).click();
    await action(page, "1 aktiver Eintrag zur Prüfung").click();
    assert.deepEqual(await recordIds(page), ["P-101"]);
    await nav(page).getByRole("button", { name: "Archiv" }).click();
    await action(page, "P-103 · Ersatzteilliste").click();
    await action(page, "In aktive Einträge zurückholen").click();
    assert.deepEqual(await recordIds(page), ["P-105", "P-106"]);
    await nav(page).getByRole("button", { name: "Dashboard" }).click();
    await reviewList(page);
    assert.deepEqual(await recordIds(page), ["P-101", "P-103"]);
  },

  async "5 · Null Treffer und unbekannte Anzahl"(page) {
    await nav(page).getByRole("button", { name: "Aktive Einträge" }).click();
    await id(page, "query").fill("P-999");
    await id(page, "query").press("Enter");
    assert.equal(await id(page, "count").innerText(), "0 Treffer");
    assert.deepEqual(await recordIds(page), []);
    await action(page, "Filter zurücksetzen").click();
    assert.equal(await id(page, "count").innerText(), "5 Treffer");
    await nav(page).getByRole("button", { name: "Dashboard" }).click();
    await page.getByText("Prüfsteuerung", { exact: true }).click();
    await page.getByRole("checkbox", { name: /Dashboard-Zähler/ }).check();
    assert.equal(await id(page, "availability").innerText(), "Anzahl nicht verfügbar.");
    await action(page, "Aktive Prüfliste öffnen").click();
    assert.deepEqual(await recordIds(page), ["P-101", "P-103"]);
  },

  async "6 · Tastatur, Kontext und Fokus"(page) {
    await page.keyboard.press("Tab");
    await focusIs(page, "nav-home");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await focusIs(page, "review");
    await page.keyboard.press("Enter");
    await focusIs(page, "list-title");
    assert.match(await id(page, "list").ariaSnapshot(), /Filter: Aktiv · Prüfung/);
    await page.keyboard.press("Tab");
    await focusIs(page, "query");
    await id(page, "query").fill("Ersatz");
    await page.keyboard.press("Enter");
    await id(page, "sort").selectOption("id");
    await action(page, "P-103 · Ersatzteilliste").press("Enter");
    await action(page, "Zurück zur Liste").press("Enter");
    assert.equal(await id(page, "query").inputValue(), "Ersatz");
    assert.equal(await id(page, "sort").inputValue(), "id");
    assert.equal(await page.evaluate(() => document.activeElement.textContent), "P-103 · Ersatzteilliste");
    await page.keyboard.press("Enter");
    await action(page, "Archivieren").press("Enter");
    await focusIs(page, "list-title");
    const tree = await id(page, "list").ariaSnapshot();
    assert.match(tree, /status: P-103 wurde ins Archiv verschoben/);
    assert.match(tree, /status: 0 Treffer/);
    assert.match(tree, /button "Filter zurücksetzen"/);
    await fits(page);
    await action(page, "Eintrag im Archiv anzeigen").press("Enter");
    assert.equal(await page.evaluate(() => document.activeElement.textContent), "P-103 · Ersatzteilliste");
  }
};

async function run(browser, name, test, width) {
  const page = await browser.newPage({ viewport: { width, height: 720 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  try {
    await page.setContent(source);
    assert.equal(await page.title(), "RM-03 · Projektübersicht");
    await fits(page);
    await test(page);
    await fits(page);
    assert.deepEqual(errors, []);
    if (name.startsWith("6") && process.env.SDP_SCREENSHOT) {
      await page.screenshot({ path: process.env.SDP_SCREENSHOT + "-" + width + ".png", fullPage: true });
    }
    console.log(`PASS ${name} at ${width} CSS px`);
  } finally {
    await page.close();
  }
}

async function main() {
  const browser = await chromium.launch({ executablePath: process.env.SDP_CHROMIUM_PATH });
  try {
    for (const width of [1100, 320]) {
      for (const [name, test] of Object.entries(cases)) await run(browser, name, test, width);
    }
    console.log(`Chromium ${browser.version()}, Playwright ${require("playwright/package.json").version}`);
  } finally {
    await browser.close();
  }
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
