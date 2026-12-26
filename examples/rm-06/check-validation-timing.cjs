"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const source = fs.readFileSync(path.join(__dirname, "SASD-RM-06-Validierungsvergleich.html"), "utf8");
const cases = {
  X: { title: "Werkstatt", duration: "12", note: "Tür prüfen" },
  Y: { title: "Lager", duration: "13", note: "Regal prüfen" }
};

async function run(browser, width, variant, label) {
  const page = await browser.newPage({ viewport: { width, height: 720 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const fixture = cases[label];
  try {
    await page.setContent(source);
    await page.getByLabel("Variante").selectOption(variant);
    await page.getByLabel("Datensatz").selectOption(label);
    await page.getByRole("button", { name: "Prüffall starten" }).press("Enter");
    assert.equal(await page.locator("#fixture").innerText(), `${fixture.title} · ${fixture.duration} Minuten · ${fixture.note}`);
    const focus = () => page.evaluate(() => document.activeElement.id);
    assert.equal(await focus(), "task");
    assert.equal(await page.locator("#scope").getAttribute("open"), "");
    const duration = page.getByLabel("Dauer in Minuten (Pflichtfeld)");
    const note = page.getByLabel("Notiz (optional)");
    const message = page.locator("#duration-error");
    const summary = page.locator("#issues");
    assert.equal(await message.isHidden(), true);
    await duration.focus();
    await note.focus();
    assert.equal(await message.isHidden(), true);
    await page.getByLabel("Bezeichnung (Pflichtfeld)").fill(fixture.title);
    await duration.fill(fixture.duration);
    assert.equal(await message.isHidden(), true);
    await note.focus();
    assert.equal(await focus(), "note");
    assert.equal(await message.isVisible(), variant === "B");
    assert.equal(await summary.isHidden(), true);
    await note.fill(fixture.note);

    const save = page.getByRole("button", { name: "Prüfauftrag speichern" });
    if (width === 320) await save.press("Enter");
    else await save.click();
    assert.equal(await focus(), "issues-title");
    const summaryText = await summary.innerText();
    assert.match(summaryText, /1 Fehler beim Speichern/);
    await page.getByRole("link", { name: /Dauer/ }).press("Enter");
    assert.equal(await focus(), "duration");
    await duration.fill("15");
    assert.equal(await summary.isHidden(), true);
    await save.press("Enter");
    assert.match(await page.getByRole("status").innerText(), /in diesem Probelauf gespeichert/);
    assert.equal(await note.inputValue(), fixture.note);
    assert.equal(await duration.inputValue(), "15");
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    assert.deepEqual(errors, []);
    return summaryText;
  } finally {
    await page.close();
  }
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.SDP_CHROMIUM_PATH });
  try {
    for (const width of [1100, 320]) {
      for (const label of Object.keys(cases)) {
        const a = await run(browser, width, "A", label);
        const b = await run(browser, width, "B", label);
        assert.equal(a, b);
        console.log(`PASS A/B timing and identical submit/recovery for ${label} at ${width} CSS px`);
      }
    }
    console.log(`Chromium ${browser.version()}, Playwright ${require("playwright/package.json").version}`);
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
