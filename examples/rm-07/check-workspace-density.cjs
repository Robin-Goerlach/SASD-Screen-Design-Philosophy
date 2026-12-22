"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const source = fs.readFileSync(path.join(__dirname, "SASD-RM-07-Darstellungsdichte.html"), "utf8");
const url = "https://rm07.example.invalid/workspace";
const quickKey = (name) => "SASD-RM-07:quick-access:" + name;
const key = (name) => "SASD-RM-07:density:" + name;

async function check(browser, width) {
  const page = await browser.newPage({ viewport: { width, height: 720 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const select = page.getByLabel("Dichte für diesen Arbeitsbereich");
  const workspace = page.getByLabel("Arbeitsbereich", { exact: true });
  const note = page.getByLabel("Entwurfsnotiz für diesen Auftrag");
  const status = page.locator("#preference-status");
  const review = page.locator("#review");
  const pin = page.locator("#pin-review");
  const quick = page.locator("#quick-review");
  const quickStatus = page.locator("#quick-status");
  const workStatus = page.locator("#work-status");
  const remember = page.getByRole("button", { name: "Dichte merken" });
  const reset = page.getByRole("button", { name: "Standard wiederherstellen" });
  const entries = () => page.locator(".records li").allTextContents();
  const focus = () => page.evaluate(() => document.activeElement.id);
  const local = (id) => page.evaluate((k) => localStorage.getItem(k), key(id));
  try {
    await page.route(url, (route) => route.fulfill({ contentType: "text/html; charset=utf-8", body: source }));
    await page.goto(url);
    assert.equal(await select.inputValue(), "standard");
    assert.equal(await quick.isVisible(), false);
    await pin.press("Enter");
    assert.equal(await focus(), "pin-review");
    assert.match(await quickStatus.innerText(), /angeheftet/);
    await page.keyboard.press("Tab");
    assert.equal(await focus(), "quick-review");
    assert.equal(await review.isVisible(), true);
    assert.equal(await workStatus.innerText(), "");
    const original = await entries();
    const before = await page.locator(".records li").first().boundingBox();
    await note.fill("Dichtung zuerst prüfen.");
    await quick.press("Enter");
    assert.match(await workStatus.innerText(), /zur Prüfung markiert/);
    await select.focus();
    await page.keyboard.press("ArrowDown");
    assert.equal(await select.inputValue(), "compact");
    assert.equal(await focus(), "density");
    assert.deepEqual(await entries(), original);
    assert.ok((await page.locator(".records li").first().boundingBox()).height < before.height);
    assert.ok((await review.boundingBox()).height >= 44);
    assert.equal(await local("inspection"), null);
    await page.reload();
    assert.equal(await select.inputValue(), "standard");
    assert.equal(await quick.isVisible(), true);

    await select.selectOption("compact");
    await remember.press("Enter");
    assert.equal(await local("inspection"), '{"version":2,"density":"compact"}');
    await workspace.selectOption("maintenance");
    assert.equal(await quick.isVisible(), false);
    assert.equal(await select.inputValue(), "standard");
    await select.selectOption("compact");
    await remember.press("Enter");
    await page.reload();
    assert.equal(await select.inputValue(), "compact");
    await note.fill("Entwurf behalten.");
    await review.press("Enter");
    await reset.press("Enter");
    assert.equal(await select.inputValue(), "standard");
    assert.equal(await focus(), "reset");
    assert.equal(await note.inputValue(), "Entwurf behalten.");
    assert.match(await page.locator("#context").innerText(), /Prüfung.*Aktiv/);
    assert.match(await page.locator("#work-status").innerText(), /zur Prüfung markiert/);
    assert.deepEqual(await entries(), original);
    assert.equal(await quick.isVisible(), true);
    await select.selectOption("compact");
    await remember.press("Enter");
    await pin.press("Space");
    assert.equal(await focus(), "pin-review");
    assert.match(await quickStatus.innerText(), /gelöst/);
    assert.equal(await quick.isVisible(), false);
    assert.equal(await review.isVisible(), true);
    assert.equal(await note.inputValue(), "Entwurf behalten.");
    assert.equal(await select.inputValue(), "compact");
    assert.equal(await local("inspection"), '{"version":2,"density":"compact"}');
    assert.match(await page.locator("#context").innerText(), /Prüfung.*Aktiv/);
    assert.match(await workStatus.innerText(), /zur Prüfung markiert/);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await reset.press("Enter");
    assert.equal(await local("inspection"), null);
    assert.equal(await local("maintenance"), '{"version":2,"density":"compact"}');
    await workspace.selectOption("maintenance");
    assert.equal(await select.inputValue(), "compact");
    await workspace.selectOption("inspection");
    assert.equal(await note.inputValue(), "Entwurf behalten.");

    await page.evaluate(({ a, b }) => {
      localStorage.setItem(a, JSON.stringify({ version: 1, compact: true }));
      localStorage.setItem(b, JSON.stringify({ version: 99, density: "tiny" }));
    }, { a: key("inspection"), b: key("maintenance") });
    await page.reload();
    assert.equal(await quick.isVisible(), false);
    assert.equal(await workStatus.innerText(), "");
    await review.press("Enter");
    assert.match(await workStatus.innerText(), /zur Prüfung markiert/);
    assert.equal(await select.inputValue(), "compact");
    assert.match(await status.innerText(), /Ältere/);
    assert.equal(await local("inspection"), '{"version":1,"compact":true}');
    await remember.press("Enter");
    assert.equal(await local("inspection"), '{"version":2,"density":"compact"}');
    await workspace.selectOption("maintenance");
    assert.equal(await select.inputValue(), "standard");
    assert.match(await status.innerText(), /unbekannt/);
    assert.equal(await local("maintenance"), '{"version":99,"density":"tiny"}');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);

    await page.evaluate((k) => localStorage.setItem(k, "retired-command"), quickKey("inspection"));
    await page.reload();
    assert.equal(await quick.isVisible(), false);
    assert.match(await quickStatus.innerText(), /unbekannt/);
    assert.equal(await page.evaluate((k) => localStorage.getItem(k), quickKey("inspection")), "retired-command");

    await page.goto("about:blank");
    await page.setContent(source);
    await select.selectOption("compact");
    await remember.press("Enter");
    assert.match(await status.innerText(), /konnte nicht gemerkt werden/);
    assert.equal(await select.inputValue(), "compact");
    await note.fill("Entwurf bei fehlendem Speicher.");
    await pin.press("Enter");
    assert.equal(await quick.isVisible(), true);
    assert.equal(await focus(), "pin-review");
    assert.match(await quickStatus.innerText(), /nur bis zum nächsten Laden/);
    await pin.press("Enter");
    assert.equal(await quick.isVisible(), false);
    assert.match(await quickStatus.innerText(), /nur bis zum nächsten Laden/);
    assert.equal(await note.inputValue(), "Entwurf bei fehlendem Speicher.");
    assert.deepEqual(errors, []);
    console.log(`PASS density preview, workspace scope, reset, migration and quick access at ${width} CSS px`);
  } finally {
    await page.close();
  }
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.SDP_CHROMIUM_PATH });
  try {
    for (const width of [1100, 320]) await check(browser, width);
    console.log(`Chromium ${browser.version()}, Playwright ${require("playwright/package.json").version}`);
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
