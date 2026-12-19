"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const source = fs.readFileSync(path.join(__dirname, "SASD-RM-04-Eingabevalidierung.html"), "utf8");

async function checkForm(browser, width) {
  const page = await browser.newPage({ viewport: { width, height: 720 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const subject = page.getByLabel("Bezeichnung (Pflichtfeld)");
  const duration = page.locator("#duration");
  const note = page.getByLabel("Notiz (optional)");
  const save = page.getByRole("button", { name: "Prüfauftrag speichern" });
  const status = page.getByRole("status");
  const scope = page.locator("#scope");
  const summary = page.locator("#issues");
  async function focused(id) {
    assert.equal(await page.evaluate(() => document.activeElement.id), id);
  }
  async function fits() {
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  }
  try {
    await page.setContent(source);
    await fits();
    assert.equal(await summary.isHidden(), true);
    assert.equal(await subject.getAttribute("aria-invalid"), null);
    await page.keyboard.press("Tab");
    await focused("subject");
    await page.keyboard.press("Tab");
    await focused("note");
    await note.fill("Dichtung zuerst prüfen.");
    await page.locator("#scope > summary").press("Enter");
    await duration.fill("1");
    assert.equal(await duration.getAttribute("aria-invalid"), null);
    await page.locator("#scope > summary").press("Enter");
    await save.press("Enter");
    await focused("issues-title");
    assert.match(await summary.ariaSnapshot(), /2 Fehler beim Speichern/);
    assert.match(await status.innerText(), /noch nicht gespeichert/);
    assert.equal(await scope.getAttribute("open"), null);
    assert.match(await page.locator("#scope > summary").innerText(), /1 Fehler/);
    await fits();

    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await focused("duration");
    assert.equal(await duration.inputValue(), "1");
    assert.equal(await duration.getAttribute("aria-describedby"), "duration-hint duration-error");
    await duration.fill("");
    assert.match(await page.locator("#duration-error").innerText(), /Dauer in Minuten eingeben/);
    await duration.fill("15");
    assert.equal(await duration.getAttribute("aria-invalid"), null);
    assert.match(await summary.innerText(), /1 Fehler beim Speichern/);
    assert.equal(await note.inputValue(), "Dichtung zuerst prüfen.");
    await page.getByRole("link", { name: /Bezeichnung/ }).press("Enter");
    await focused("subject");
    await subject.fill("Werkstatt prüfen");
    assert.equal(await summary.isHidden(), true);
    assert.match(await status.innerText(), /Ungespeicherte Eingaben/);
    await save.press("Enter");
    assert.match(await status.innerText(), /in diesem Probelauf gespeichert/);
    assert.equal(await note.inputValue(), "Dichtung zuerst prüfen.");

    for (const [value, valid] of [["14", false], ["15", true], ["120", true], ["121", false], ["15.5", false]]) {
      await duration.fill(value);
      await save.press("Enter");
      assert.equal(await summary.isHidden(), valid, value);
    }
    await fits();
    assert.deepEqual(errors, []);
    await page.goto("about:blank");
    await page.setContent(source);
    await page.locator("#scope > summary").press("Enter");
    await duration.focus();
    await page.keyboard.press("Tab");
    await focused("");
    assert.match(await page.evaluate(() => document.activeElement.textContent), /Hilfe und Vorschlag/);
    await page.keyboard.press("Enter");
    assert.equal(await duration.inputValue(), "");
    assert.match(await page.locator("#duration-help").ariaSnapshot(), /Mustervorlage.*30 Minuten/);
    await page.keyboard.press("Tab");
    await focused("apply-duration");
    await page.keyboard.press("Enter");
    assert.equal(await duration.inputValue(), "30");
    await focused("duration");
    assert.match(await status.innerText(), /Ungespeicherte Eingaben/);
    await duration.fill("45");
    const help = page.locator("#duration-help > summary");
    await help.press("Enter");
    await help.press("Enter");
    assert.equal(await duration.inputValue(), "45");
    await note.fill("Manuelle Notiz beibehalten.");
    await page.getByRole("button", { name: "Eingabe durch 30 Minuten ersetzen" }).press("Enter");
    assert.equal(await duration.inputValue(), "30");
    assert.equal(await note.inputValue(), "Manuelle Notiz beibehalten.");
    await focused("duration");
    await fits();
    console.log(`PASS form lifecycle, keyboard, collapsed error and range at ${width} CSS px`);
    console.log(`PASS keyboard help, explicit suggestion adoption and replacement at ${width} CSS px`);
    await page.goto("about:blank");
    await page.setContent(source);
    assert.equal(await save.getAttribute("aria-keyshortcuts"), "Control+Enter Meta+Enter");
    await page.evaluate(() => {
      window.submissions = [];
      document.querySelector("form").addEventListener("submit", (event) => {
        window.submissions.push(event.submitter?.id);
      });
      document.querySelector("h1").tabIndex = -1;
      document.querySelector("h1").focus();
    });
    const submissions = () => page.evaluate(() => window.submissions);
    await page.keyboard.press("Control+Enter");
    assert.deepEqual(await submissions(), []);
    await note.fill("Erste Zeile");
    await note.press("Enter");
    await page.keyboard.type("Zweite Zeile");
    assert.equal(await note.inputValue(), "Erste Zeile\nZweite Zeile");
    assert.deepEqual(await submissions(), []);
    for (const flags of [{ isComposing: true }, { repeat: true }, { shiftKey: true }]) {
      await note.dispatchEvent("keydown", { key: "Enter", ctrlKey: true, cancelable: true, ...flags });
    }
    assert.deepEqual(await submissions(), []);

    await note.press("Control+Enter");
    await focused("issues-title");
    const keyboardErrors = await summary.innerText();
    assert.match(keyboardErrors, /2 Fehler beim Speichern/);
    await save.click();
    assert.equal(await summary.innerText(), keyboardErrors);
    await focused("issues-title");
    await subject.fill("Werkstatt prüfen");
    await page.getByRole("link", { name: /Dauer/ }).press("Enter");
    await duration.fill("30");
    await duration.press("Meta+Enter");
    assert.match(await status.innerText(), /in diesem Probelauf gespeichert/);
    assert.equal(await summary.isHidden(), true);
    assert.equal(await note.inputValue(), "Erste Zeile\nZweite Zeile");
    assert.deepEqual(await submissions(), ["save", "save", "save"]);
    assert.deepEqual(errors, []);
    await fits();
    console.log(`PASS pointer and keyboard share validation and save at ${width} CSS px`);

  } finally {
    await page.close();
  }
}

async function main() {
  const browser = await chromium.launch({ executablePath: process.env.SDP_CHROMIUM_PATH });
  try {
    for (const width of [1100, 320]) await checkForm(browser, width);
    console.log(`Chromium ${browser.version()}, Playwright ${require("playwright/package.json").version}`);
  } finally {
    await browser.close();
  }
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
