"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const source = fs.readFileSync(path.join(__dirname, "SASD-RM-05-Revisionskonflikt.html"), "utf8");

async function check(browser, width) {
  const page = await browser.newPage({ viewport: { width, height: 720 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const draft = page.getByLabel("Notiz im Entwurf");
  const save = page.getByRole("button", { name: "Prüfauftrag speichern" });
  const other = page.getByRole("button", { name: "Speicherung in anderer Sitzung simulieren" });
  const confirm = page.getByRole("button", { name: "Abgleich bestätigen" });
  const revisions = page.locator("#revisions");
  const latest = page.locator("#latest");
  const status = page.getByRole("status");
  const conflict = page.locator("#conflict");
  const focus = () => page.evaluate(() => document.activeElement.id);
  const local = "Dichtung und Ventil prüfen.";
  try {
    await page.setContent(source);
    await draft.fill(local);
    await page.getByText("Prüfsteuerung", { exact: true }).press("Enter");
    await other.press("Enter");
    await save.press("Enter");
    assert.equal(await focus(), "conflict-title");
    assert.match(await revisions.innerText(), /Entwurf auf Revision 7 · gespeichert: Revision 8/);
    assert.match(await latest.innerText(), /Ersatzteil bestellt/);
    assert.equal(await draft.inputValue(), local);

    await other.press("Enter");
    await confirm.press("Enter");
    assert.equal(await focus(), "conflict-title");
    assert.match(await conflict.innerText(), /erneut geändert/);
    assert.match(await revisions.innerText(), /Entwurf auf Revision 7 · gespeichert: Revision 9/);
    assert.match(await latest.innerText(), /Lieferung bestätigt/);
    assert.equal(await draft.inputValue(), local);
    await confirm.press("Enter");
    assert.equal(await focus(), "draft");
    assert.match(await status.innerText(), /noch ungespeichert/);
    assert.match(await revisions.innerText(), /Entwurf auf Revision 9 · gespeichert: Revision 9/);
    assert.equal(await draft.inputValue(), local);

    await other.press("Enter");
    await save.press("Enter");
    assert.match(await revisions.innerText(), /Entwurf auf Revision 9 · gespeichert: Revision 10/);
    assert.match(await latest.innerText(), /Neue Rückmeldung/);
    assert.equal(await draft.inputValue(), local);
    const merged = "Dichtung und Ventil prüfen. Ersatzteil bestellt. Lieferung bestätigt. Neue Rückmeldung.";
    await draft.fill(merged);
    await confirm.press("Enter");
    assert.match(await status.innerText(), /noch ungespeichert/);
    await save.press("Enter");
    assert.match(await status.innerText(), /als Revision 11 gespeichert/);
    assert.equal(await conflict.isHidden(), true);
    assert.equal(await draft.inputValue(), merged);

    await other.press("Enter");
    await save.press("Enter");
    assert.match(await latest.innerText(), /Dichtung und Ventil prüfen.*Lieferung bestätigt/);
    assert.match(await revisions.innerText(), /Entwurf auf Revision 11 · gespeichert: Revision 12/);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    assert.deepEqual(errors, []);
    console.log(`PASS revision conflict, repeated change, explicit reconciliation and save at ${width} CSS px`);
  } finally {
    await page.close();
  }
}

async function main() {
  const browser = await chromium.launch({ executablePath: process.env.SDP_CHROMIUM_PATH });
  try {
    for (const width of [1100, 320]) await check(browser, width);
    console.log(`Chromium ${browser.version()}, Playwright ${require("playwright/package.json").version}`);
  } finally {
    await browser.close();
  }
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
