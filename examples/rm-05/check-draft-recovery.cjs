"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { chromium } = require("playwright");

const source = fs.readFileSync(path.join(__dirname, "SASD-RM-05-Revisionskonflikt.html"), "utf8");
const url = "https://rm05.example.invalid/form";
const key = "SASD-RM-05:Pruefauftrag-A";
const local = "Dichtung und Ventil prüfen.";
const initial = "Dichtung prüfen.";

function button(page, name) {
  return page.getByRole("button", { name, exact: true });
}

async function start(profile, width, check) {
  const context = await chromium.launchPersistentContext(profile, {
    executablePath: process.env.SDP_CHROMIUM_PATH,
    viewport: { width, height: 720 }
  });
  const errors = [];
  try {
    await context.route(url, (route) => route.fulfill({ contentType: "text/html; charset=utf-8", body: source }));
    const page = context.pages()[0] || await context.newPage();
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(url);
    await check(page, page.getByLabel("Notiz im Entwurf"), page.getByRole("status"));
    assert.deepEqual(errors, []);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  } finally {
    await context.close();
  }
}

async function checkRecovery(width) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "sdp-rm05-recovery-"));
  const stale = path.join(root, "stale");
  const current = path.join(root, "current");
  const focus = (page) => page.evaluate(() => document.activeElement.id);
  try {
    await start(stale, width, async (page, draft, status) => {
      await draft.fill(local);
      await button(page, "Entwurf für Neustart sichern").press("Enter");
      assert.match(await status.innerText(), /für Neustart gesichert.*ungespeichert/);
      await page.getByText("Prüfsteuerung", { exact: true }).press("Enter");
      await button(page, "Speicherung in anderer Sitzung simulieren").press("Enter");
      assert.match(await status.innerText(), /Revision 8 gespeichert/);
    });
    await start(stale, width, async (page, draft, status) => {
      assert.match(await page.locator("#recovery-info").innerText(), /Revision 7.*Revision 8/);
      assert.match(await draft.inputValue(), /Ersatzteil bestellt/);
      assert.equal(await button(page, "Prüfauftrag speichern").isDisabled(), true);
      assert.equal(await draft.getAttribute("readonly"), "");
      await button(page, "Entwurf wiederaufnehmen").press("Enter");
      assert.equal(await draft.inputValue(), local);
      assert.equal(await focus(page), "conflict-title");
      assert.match(await page.locator("#latest").innerText(), /Revision 8.*\n.*Ersatzteil bestellt/);
      assert.match(await status.innerText(), /noch nicht gespeichert/);
      await draft.fill(local + " Ersatzteil bestellt.");
      await button(page, "Abgleich bestätigen").press("Enter");
      await button(page, "Prüfauftrag speichern").press("Enter");
      assert.match(await status.innerText(), /als Revision 9 gespeichert/);
    });
    await start(stale, width, async (page, draft) => {
      assert.equal(await page.locator("#recovery").isHidden(), true);
      assert.equal(await draft.inputValue(), local + " Ersatzteil bestellt.");
      assert.match(await page.locator("#revisions").innerText(), /gespeichert: Revision 9/);
    });

    await start(current, width, async (page, draft) => {
      await draft.fill(local);
      await button(page, "Entwurf für Neustart sichern").press("Enter");
    });
    await start(current, width, async (page, draft, status) => {
      assert.equal(await draft.inputValue(), initial);
      await button(page, "Entwurf wiederaufnehmen").press("Enter");
      assert.equal(await draft.inputValue(), local);
      assert.equal(await focus(page), "draft");
      assert.match(await status.innerText(), /wiederaufgenommen.*ungespeichert/);
    });
    await start(current, width, async (page, draft, status) => {
      await button(page, "Sicherung verwerfen").press("Enter");
      assert.equal(await draft.inputValue(), initial);
      assert.match(await status.innerText(), /Sicherung verworfen/);
    });
    await start(current, width, async (page, draft, status) => {
      assert.equal(await page.locator("#recovery").isHidden(), true);
      assert.equal(await draft.inputValue(), initial);
      await page.evaluate((k) => localStorage.setItem(k, JSON.stringify({
        version: 1, recordId: "B", stored: { revision: 8, note: "Fremder Datensatz" },
        checkpoint: { basis: { revision: 7, note: "Andere Fassung" }, note: "Fremder Entwurf" }
      })), key);
      await page.reload();
      assert.equal(await page.locator("#recovery").isHidden(), true);
      assert.equal(await draft.inputValue(), initial);
      await page.goto("about:blank");
      await page.setContent(source);
      await draft.fill(local);
      await button(page, "Entwurf für Neustart sichern").press("Enter");
      assert.match(await status.innerText(), /fehlgeschlagen/);
    });
    console.log(`PASS browser restart, stale basis, resume, discard, record identity and unavailable storage at ${width} CSS px`);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

(async () => {
  for (const width of [1100, 320]) await checkRecovery(width);
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
