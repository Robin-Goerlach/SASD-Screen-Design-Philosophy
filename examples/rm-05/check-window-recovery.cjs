"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const source = fs.readFileSync(path.join(__dirname, "SASD-RM-05-Fensterwiederherstellung.html"), "utf8");
const cases = [
  ["removed", "An Arbeitsfläche angepasst: Hauptmonitor · x 440, y 100 · 1000 × 700."],
  ["smaller", "An Arbeitsfläche angepasst: Hauptmonitor · x 0, y 0 · 1024 × 700."],
  ["negative", "Beibehalten: Links · x -1050, y 80 · 900 × 650."],
  ["overlap", "An Arbeitsfläche angepasst: Rechts · x 1640, y 100 · 1000 × 700."],
  ["version", "Standardposition: Hauptmonitor · x 240, y 110 · 960 × 640."],
  ["invalid", "Standardposition: Hauptmonitor · x 240, y 110 · 960 × 640."],
  ["pending", "Keine Arbeitsfläche verfügbar. Wiederherstellung wartet."]
];

async function run(browser, width) {
  const page = await browser.newPage({ viewport: { width, height: 720 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  try {
    await page.setContent(source);
    const selection = page.getByLabel("Monitorkonfiguration");
    const saved = page.locator("#saved");
    const result = page.getByRole("status");
    await page.keyboard.press("Tab");
    assert.equal(await page.evaluate(() => document.activeElement.id), "scenario");
    for (const [id, expected] of cases) {
      await selection.selectOption(id);
      const before = await saved.innerText();
      await selection.focus();
      await page.keyboard.press("Tab");
      assert.equal(await page.evaluate(() => document.activeElement.id), "restore");
      await page.keyboard.press("Enter");
      assert.equal(await result.innerText(), expected, id);
      assert.equal(await saved.innerText(), before, id);
      assert.equal(await page.evaluate(() => document.activeElement.id), "restore");
      assert.equal(await page.locator("#map").isHidden(), id === "pending", id);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, id);
    }
    assert.deepEqual(errors, []);
    console.log(`PASS seven recovery scenarios, saved layout, focus and width at ${width} CSS px`);
  } finally {
    await page.close();
  }
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.SDP_CHROMIUM_PATH });
  try {
    for (const width of [1100, 320]) await run(browser, width);
    console.log(`Chromium ${browser.version()}, Playwright ${require("playwright/package.json").version}`);
  } finally {
    await browser.close();
  }
})().catch((error) => { console.error(error); process.exitCode = 1; });
