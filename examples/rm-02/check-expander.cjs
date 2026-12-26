"use strict";

const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright");

const editorURL = pathToFileURL(path.join(__dirname, "SASD-RM-02-Mustereditor.html")).href;
const records = {
  X: { target: "Filterwechsel · Projekt Erle · ORD-042", project: "Projekt Erle", quantity: "12", reference: "R-17", validCode: "D-08" },
  Y: { target: "Filterwechsel · Projekt Birke · ORD-057", project: "Projekt Birke", quantity: "15", reference: "R-24", validCode: "D-06" }
};

async function focused(page, expectedId) {
  assert.equal(await page.evaluate(() => document.activeElement.id), expectedId);
}

async function start(page, variant, caseId) {
  const data = records[caseId];
  await page.goto(editorURL);
  await page.locator(`input[value="${variant}"]`).check();
  await page.locator("#case").selectOption(caseId);
  await page.getByRole("button", { name: "Fall starten" }).press("Enter");
  await focused(page, "search-heading");
  assert.equal(await page.locator("#results a").count(), 2);
  assert.equal(await page.locator("#results a").first().innerText(), data.target);
  await page.keyboard.press("Tab");
  await focused(page, "query");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await focused(page, "record-title");
  assert.equal(await page.locator("#record-title").innerText(), data.target);
  return data;
}

async function searchAndDraft(page, data) {
  await page.locator("#quantity").fill(data.quantity);
  await page.locator("#back").press("Enter");
  assert.equal(await page.locator("#query").inputValue(), "Filterwechsel");
  assert.equal(await page.locator("#results a").count(), 2);
  assert.equal(await page.evaluate(() => document.activeElement.textContent), data.target);
  await page.keyboard.press("Enter");
  assert.equal(await page.locator("#quantity").inputValue(), data.quantity);
  await page.getByRole("navigation", { name: "Fachlicher Pfad" }).getByRole("link", { name: data.project }).press("Enter");
  assert.equal(await page.locator("#query").inputValue(), data.project);
  assert.equal(await page.locator("#results a").count(), 1);
  await page.getByRole("link", { name: data.target }).click();
  assert.equal(await page.locator("#quantity").inputValue(), data.quantity);
}

async function recover(page, data, { collapsed } = {}) {
  await page.getByRole("button", { name: "Auftrag speichern" }).press("Enter");
  assert.match(await page.getByRole("alert").innerText(), /Lieferdetails · 1 Fehler/);
  assert.equal(await page.locator("#quantity").inputValue(), data.quantity);
  assert.equal(await page.locator("#state").innerText(), "Ungespeicherter Entwurf");
  if (collapsed) {
    assert.equal(await page.locator("#delivery").isHidden(), true);
    assert.equal(await page.locator("#detail-toggle").getAttribute("aria-expanded"), "false");
    assert.equal(await page.getByRole("textbox", { name: "Liefercode" }).count(), 0);
  }
  await page.getByRole("link", { name: "Lieferdetails · 1 Fehler" }).press("Enter");
  await focused(page, "delivery-code");
  const code = page.locator("#delivery-code");
  assert.equal(await code.getAttribute("aria-invalid"), "true");
  assert.equal(await code.getAttribute("aria-describedby"), "code-error");
  await page.keyboard.press("Control+A");
  await page.keyboard.type(data.validCode);
  await page.keyboard.press("Tab");
  await focused(page, "");
  await page.keyboard.press("Enter");
  assert.equal(await page.locator("#state").innerText(), "Gespeichert");
  assert.equal(await page.getByRole("alert").innerText(), "");
}

// Chromium's accessibility tree is distinct from Playwright's role selector:
// an inert subtree may still match the latter. Verify the exact DOM node
// through the browser's accessibility protocol, including the positive baseline.
async function assertReferenceInAccessibilityTree(page, expected) {
  const session = await page.context().newCDPSession(page);
  try {
    const { root } = await session.send("DOM.getDocument");
    const { nodeId } = await session.send("DOM.querySelector", { nodeId: root.nodeId, selector: "#reference" });
    assert.ok(nodeId, "reference DOM node must exist");
    const { node } = await session.send("DOM.describeNode", { nodeId });
    const { nodes } = await session.send("Accessibility.getFullAXTree");
    const exposed = nodes.some(item => item.backendDOMNodeId === node.backendNodeId && !item.ignored);
    assert.equal(exposed, expected, "reference field exposure in Chromium AX tree");
  } finally {
    await session.detach();
  }
}

async function run(browser, variant) {
  const page = await browser.newPage({ viewport: { width: 1100, height: 760 } });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.clock.install();
  const data = await start(page, variant, "X");
  await searchAndDraft(page, data);
  const expanded = variant === "A";
  assert.equal(await page.locator("#delivery").isVisible(), expanded);
  if (!expanded) {
    await page.locator("#detail-toggle").focus();
    await page.keyboard.press("Space");
    assert.equal(await page.locator("#detail-toggle").getAttribute("aria-expanded"), "true");
  }
  await page.locator("#reference").focus();
  assert.equal(await page.locator("#reference").inputValue(), data.reference);
  await assertReferenceInAccessibilityTree(page, true);
  const scroll = await page.evaluate(() => window.scrollY);
  await page.keyboard.press("Alt+Shift+KeyP");
  assert.equal(await page.locator("#workspace").getAttribute("inert"), "");
  await focused(page, "pause-heading");
  await assertReferenceInAccessibilityTree(page, false);
  await page.evaluate(() => document.getElementById("reference").focus());
  await focused(page, "pause-heading");
  await page.clock.fastForward(29_000);
  assert.equal(await page.locator("#resume").isDisabled(), true);
  await page.clock.fastForward(1_100);
  await page.locator("#resume").press("Enter");
  await focused(page, "reference");
  await assertReferenceInAccessibilityTree(page, true);
  assert.equal(await page.evaluate(() => window.scrollY), scroll);
  assert.equal(await page.locator("#quantity").inputValue(), data.quantity);
  assert.equal(await page.locator("#delivery").isVisible(), true);
  await recover(page, data);
  assert.deepEqual(errors, []);
  console.log(`X · ${variant} · 1100 CSS px: route, draft, simulated 30 s pause and corrected save OK`);
  await page.close();
}

async function preflight(browser) {
  const page = await browser.newPage({ viewport: { width: 320, height: 568 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const data = await start(page, "B", "Y");
  await page.locator("#quantity").fill(data.quantity);
  const navigationTree = await page.locator("#editor").ariaSnapshot();
  assert.match(navigationTree, /navigation "Fachlicher Pfad"/);
  assert.match(navigationTree, /button "Lieferdetails"/);
  await recover(page, data, { collapsed: true });
  assert.equal(await page.locator("#detail-toggle").getAttribute("aria-expanded"), "true");
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  if (process.env.SDP_SCREENSHOT) {
    await page.screenshot({ path: process.env.SDP_SCREENSHOT + "-rm02-narrow-b.png", fullPage: true });
  }

  const other = await start(page, "A", "Y");
  assert.equal(await page.locator("#quantity").inputValue(), "");
  assert.equal(await page.locator("#delivery-code").inputValue(), "D-00");
  await page.locator("#quantity").fill(other.quantity);
  await recover(page, other);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  assert.deepEqual(errors, []);
  console.log("Y · 320 CSS px: A and B validate and save, collapsed error opens and targets field, no page overflow");
  await page.close();
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.SDP_CHROMIUM_PATH });
  try {
    await run(browser, "A");
    await run(browser, "B");
    await preflight(browser);
    console.log(`Chromium ${browser.version()}, Playwright ${require("playwright/package.json").version}`);
  } finally {
    await browser.close();
  }
})().catch((error) => { console.error(error); process.exitCode = 1; });
