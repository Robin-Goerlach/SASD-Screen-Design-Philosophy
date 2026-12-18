"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const source = fs.readFileSync(path.join(__dirname, "SASD-RM-03-Aufgabenansichten.html"), "utf8");
const id = (page, name) => page.locator("#" + name);
const button = (page, name) => page.getByRole("button", { name, exact: true });

async function activeId(page) {
  return page.evaluate(() => document.activeElement.id);
}

async function assertFits(page) {
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, "horizontal overflow");
}

async function switchByKeyboard(page) {
  await page.keyboard.press("Alt+Shift+KeyD");
}

async function openFixture(page) {
  await page.locator("#fixture summary").click();
}

const cases = {
  async "TV-1"(page) {
    await page.keyboard.press("Tab");
    assert.equal(await activeId(page), "tab-1");
    await page.keyboard.press("ArrowRight");
    assert.equal(await activeId(page), "tab-2");
    await page.keyboard.press("ArrowLeft");
    assert.equal(await activeId(page), "tab-1");
    await id(page, "note").fill("Dichtung prüfen");
    await switchByKeyboard(page);
    assert.equal(await id(page, "record-title").innerText(), "Prüfung I-101");
    assert.equal(await id(page, "note").inputValue(), "Dichtung prüfen");
    assert.equal(await activeId(page), "note");
    assert.equal(await id(page, "state").innerText(), "Ungespeicherte Änderungen");
    assert.equal(await id(page, "view").innerText(), "Ansicht: Diagnose");
    assert.equal(await id(page, "view").getAttribute("aria-live"), "polite");
    await assertFits(page);
    await id(page, "tab-2").press("Enter");
    assert.equal(await id(page, "view").innerText(), "Ansicht: Standard");
    assert.equal(await id(page, "diagnostics").isHidden(), true);
  },

  async "TV-2"(page) {
    await id(page, "note").fill("Kalibrierung prüfen");
    await button(page, "Diagnose öffnen").press("Enter");
    assert.equal(await id(page, "offset").inputValue(), "-1");
    await id(page, "offset").fill("5");
    await switchByKeyboard(page);
    assert.equal(await id(page, "diagnostics").isHidden(), true);
    assert.equal(await activeId(page), "switch-view");
    await button(page, "Speichern").press("Enter");
    assert.equal(await id(page, "view").innerText(), "Ansicht: Standard");
    assert.match(await page.getByRole("alert").innerText(), /Kalibrierabweichung muss/);
    assert.equal(await id(page, "state").innerText(), "Ungespeicherte Änderungen");
    assert.match(await id(page, "panel").ariaSnapshot(), /alert: Kalibrierabweichung muss/);
    await assertFits(page);
    await button(page, "Kalibrierabweichung korrigieren").press("Enter");
    assert.equal(await activeId(page), "offset");
    assert.equal(await id(page, "offset").inputValue(), "5");
    assert.equal(await id(page, "offset").getAttribute("aria-invalid"), "true");
    assert.equal(await id(page, "offset").getAttribute("aria-describedby"), "range error-message");
    await id(page, "offset").fill("0");
    await button(page, "Speichern").press("Enter");
    assert.equal(await id(page, "state").innerText(), "Gespeichert");
    assert.equal(await page.getByRole("alert").innerText(), "");
    assert.equal(await id(page, "offset").getAttribute("aria-invalid"), null);
    await id(page, "note").fill("Nur im Entwurf");
    await id(page, "offset").fill("-1");
    await button(page, "Verwerfen").press("Enter");
    assert.equal(await id(page, "note").inputValue(), "Kalibrierung prüfen");
    assert.equal(await id(page, "offset").inputValue(), "0");
  },

  async "TV-3"(page) {
    await button(page, "Diagnose öffnen").press("Enter");
    await id(page, "tab-2").press("Enter");
    await button(page, "Diagnose öffnen").press("Enter");
    assert.match(await id(page, "diagnostics").innerText(), /9,8 mV/);
    assert.equal(await id(page, "note").getAttribute("readonly"), "");
    assert.equal(await id(page, "offset").getAttribute("readonly"), "");
    assert.equal(await button(page, "Speichern").count(), 0);
    const original = [await id(page, "note").inputValue(), await id(page, "offset").inputValue()];
    await openFixture(page);
    await button(page, "Speicherversuch für I-202").press("Enter");
    assert.match(await id(page, "fixture-status").innerText(), /abgelehnt/);
    assert.deepEqual([await id(page, "note").inputValue(), await id(page, "offset").inputValue()], original);
    await id(page, "tab-1").press("Enter");
    assert.equal(await id(page, "view").innerText(), "Ansicht: Diagnose");
    assert.equal(await id(page, "offset").getAttribute("readonly"), null);
    await id(page, "note").fill("Prüfer kann speichern");
    await button(page, "Speichern").press("Enter");
    assert.equal(await id(page, "state").innerText(), "Gespeichert");
  },

  async "TV-4"(page) {
    await id(page, "tab-2").press("Enter");
    await button(page, "Diagnose öffnen").press("Enter");
    await button(page, "Kompakt").press("Enter");
    await id(page, "tab-1").press("Enter");
    await id(page, "note").fill("Entwurf behalten");
    await button(page, "Diagnose öffnen").press("Enter");
    await button(page, "Kompakt").press("Enter");
    assert.equal(await id(page, "compact").getAttribute("aria-pressed"), "true");
    await button(page, "Ansicht zurücksetzen").press("Enter");
    assert.equal(await id(page, "compact").getAttribute("aria-pressed"), "false");
    assert.equal(await id(page, "view").innerText(), "Ansicht: Standard");
    assert.equal(await id(page, "record-title").innerText(), "Prüfung I-101");
    assert.match(await id(page, "context").innerText(), /Filter: Aktive Prüfungen/);
    assert.equal(await id(page, "note").inputValue(), "Entwurf behalten");
    assert.equal(await id(page, "state").innerText(), "Ungespeicherte Änderungen");
    await id(page, "tab-2").press("Enter");
    assert.equal(await id(page, "view").innerText(), "Ansicht: Diagnose");
    assert.equal(await id(page, "compact").getAttribute("aria-pressed"), "true");
  },

  async "TV-5"(page) {
    await openFixture(page);
    await button(page, "Diagnose für Tab 2 merken").press("Enter");
    await button(page, "Tab 2 erneut öffnen").press("Enter");
    assert.equal(await id(page, "view").innerText(), "Ansicht: Diagnose");
    assert.match(await id(page, "reading").innerText(), /9,8 mV/);
    await button(page, "Diagnoseleserecht für Tab 2 entziehen").press("Enter");
    assert.equal(await id(page, "diagnostics").isHidden(), true);
    assert.equal(await id(page, "reading").textContent(), "");
    await button(page, "Tab 2 erneut öffnen").press("Enter");
    assert.equal(await activeId(page), "tab-2");
    assert.equal(await id(page, "record-title").innerText(), "Prüfung I-202");
    assert.equal(await id(page, "view").innerText(), "Ansicht: Standard");
    assert.match(await id(page, "fallback").innerText(), /Zugriff auf Diagnosedaten fehlt/);
    assert.equal(await id(page, "note").inputValue(), "Sichtprüfung abgeschlossen");
    assert.equal(await id(page, "offset").inputValue(), "");
    assert.doesNotMatch(await id(page, "panel").ariaSnapshot(), /9,8 mV|Kalibrierabweichung/);
  }
};

async function run(browser, name, test, width) {
  const page = await browser.newPage({ viewport: { width, height: 720 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  try {
    await page.setContent(source);
    assert.equal(await page.title(), "RM-03 · Prüfbereich");
    await assertFits(page);
    await test(page);
    await assertFits(page);
    assert.deepEqual(errors, []);
    if (name === "TV-2" && process.env.SDP_SCREENSHOT) {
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
