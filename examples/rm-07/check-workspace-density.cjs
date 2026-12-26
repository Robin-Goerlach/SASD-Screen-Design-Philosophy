"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const source = fs.readFileSync(path.join(__dirname, "SASD-RM-07-Darstellungsdichte.html"), "utf8");
const url = "https://rm07.example.invalid/workspace";
const quickKey = (name) => "SASD-RM-07:quick-access:" + name;
const key = (name) => "SASD-RM-07:density:" + name;

async function compareKeyboardPaths(page, width) {
  const note = page.getByRole("textbox", { name: "Entwurfsnotiz für diesen Auftrag" });
  const quickRegion = page.getByRole("region", { name: "Schnellzugriff" });
  const quickStatus = quickRegion.getByRole("status");
  const workStatus = page.locator("#work").getByRole("status").filter({ hasText: /zur Prüfung markiert/ });
  const commandName = "Auftrag zur Prüfung markieren";
  const shortcutName = commandName + " (Schnellzugriff)";
  const draft = "Dichtung zuerst prüfen.";
  const focusPath = async (expectedIds) => {
    for (const id of expectedIds) {
      await page.keyboard.press("Tab");
      assert.equal(await page.evaluate(() => document.activeElement.id), id);
    }
    await page.keyboard.press("Enter");
  };

  const accessibility = await page.context().newCDPSession(page);
  const readTree = async () => {
    const { nodes } = await accessibility.send("Accessibility.getFullAXTree");
    return nodes.filter((node) => !node.ignored);
  };
  const property = (node, name) => node.properties.find((entry) => entry.name === name)?.value.value;
  const initialTree = await readTree();
  const region = initialTree.find((node) => node.role.value === "region" && node.name?.value === "Schnellzugriff");
  assert.ok(region);
  assert.ok(initialTree.some((node) => node.parentId === region.nodeId &&
    node.role.value === "heading" && node.name.value === "Schnellzugriff" && property(node, "level") === 2));
  assert.equal(await page.getByRole("button", { name: commandName, exact: true }).count(), 1);
  assert.equal(await quickRegion.getByRole("button", { name: shortcutName, exact: true }).count(), 0);
  await note.fill(draft);
  const standardPath = ["review"];
  await focusPath(standardPath);
  const standardFeedback = await workStatus.innerText();

  // Start each comparison at the same note on a fresh, unmarked record.
  await page.reload();
  await note.fill(draft);
  const setupPath = ["review", "pin-review"];
  await focusPath(setupPath);
  assert.equal(await workStatus.count(), 0);
  assert.match(await quickStatus.innerText(), /angeheftet/);
  assert.equal(await quickRegion.getByRole("button", { name: shortcutName, exact: true }).count(), 1);
  assert.equal(await page.getByRole("button", { name: commandName, exact: true }).count(), 1);
  const pinnedTree = await readTree();
  const pinnedRegion = pinnedTree.find((node) => node.role.value === "region" && node.name?.value === "Schnellzugriff");
  assert.ok(pinnedRegion);
  const regionNodes = pinnedTree.filter((node) => node.parentId === pinnedRegion.nodeId);
  assert.ok(regionNodes.some((node) => node.role.value === "button" &&
    node.name.value === shortcutName && property(node, "focusable")));
  assert.ok(regionNodes.some((node) => node.role.value === "button" &&
    node.name.value === "Prüfaktion lösen" && property(node, "focused")));
  const quickFeedback = regionNodes.find((node) => node.role.value === "status");
  const orderFeedback = pinnedTree.find((node) => node.role.value === "status" && node.parentId === pinnedRegion.parentId);
  for (const feedback of [quickFeedback, orderFeedback]) {
    assert.ok(feedback);
    assert.equal(property(feedback, "live"), "polite");
    assert.equal(property(feedback, "atomic"), true);
  }
  assert.equal(await note.inputValue(), draft);
  const firstPinnedPath = ["quick-review"];
  await focusPath(firstPinnedPath);
  assert.equal(await workStatus.innerText(), standardFeedback);

  await page.reload();
  await note.fill(draft);
  const repeatedPath = ["review", "pin-review", "quick-review"];
  await focusPath(repeatedPath);
  assert.equal(await workStatus.innerText(), standardFeedback);
  assert.equal(await note.inputValue(), draft);
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Enter");
  assert.match(await quickStatus.innerText(), /gelöst/);
  assert.equal(await quickRegion.getByRole("button", { name: shortcutName, exact: true }).count(), 0);
  assert.equal(await page.getByRole("button", { name: commandName, exact: true }).count(), 1);
  await accessibility.detach();
  console.log(`PASS Chromium accessibility tree at ${width} CSS px: named region and heading, distinct commands, focus and live regions`);
  console.log(`PASS keyboard comparison at ${width} CSS px: standard ${standardPath.length}, first pinned ${setupPath.length + firstPinnedPath.length} (including setup), reused pin ${repeatedPath.length} Tab presses`);
}

async function checkDisplayPreferences(page, width) {
  await page.emulateMedia({ forcedColors: "active" });
  await page.evaluate(() => { document.documentElement.style.fontSize = "200%"; });
  assert.equal(await page.evaluate(() => matchMedia("(forced-colors: active)").matches), true);
  assert.equal(await page.locator("body").evaluate((body) => getComputedStyle(body).fontSize), "32px");
  const density = page.locator("#density");
  const note = page.locator("#note");
  const review = page.locator("#review");
  const pin = page.locator("#pin-review");
  const shortcut = page.locator("#quick-review");
  const draft = "Entwurf bei vergrößerter Schrift.";
  const checkFit = async () => {
    const dimensions = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
    assert.ok(dimensions[0] <= dimensions[1], `content width ${dimensions[0]} exceeds viewport ${dimensions[1]}`);
  };

  await checkFit();
  await pin.press("Enter");
  await note.fill(draft);
  for (const mode of ["standard", "compact"]) {
    await density.selectOption(mode);
    await checkFit();
    await note.focus();
    await page.keyboard.press("Tab");
    assert.equal(await review.evaluate((button) => button === document.activeElement), true);
    assert.equal(await review.evaluate((button) => button.matches(":focus-visible")), true);
    assert.equal(await review.evaluate((button) => getComputedStyle(button).outlineStyle), "solid");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    assert.equal(await shortcut.evaluate((button) => button === document.activeElement), true);
    await page.keyboard.press("Enter");
    assert.match(await page.locator("#work-status").innerText(), /zur Prüfung markiert/);
    assert.equal(await note.inputValue(), draft);
    await checkFit();
  }
  await pin.press("Enter");
  await page.emulateMedia({ forcedColors: null });
  console.log(`PASS 200% root text size and forced colors at ${width} CSS px`);
}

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
    await compareKeyboardPaths(page, width);
    await page.reload();
    await checkDisplayPreferences(page, width);
    await page.reload();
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

    // Loading valid values can succeed even when a later storage operation fails.
    await page.evaluate(({ densityKey, pinnedKey }) => {
      localStorage.setItem(densityKey, '{"version":2,"density":"compact"}');
      localStorage.setItem(pinnedKey, "mark-for-review");
    }, { densityKey: key("inspection"), pinnedKey: quickKey("inspection") });
    await page.reload();
    assert.equal(await select.inputValue(), "compact");
    assert.equal(await quick.isVisible(), true);
    await page.evaluate(() => {
      Storage.prototype.setItem = () => { throw new DOMException("Test write failure", "QuotaExceededError"); };
      Storage.prototype.removeItem = () => { throw new DOMException("Test removal failure", "SecurityError"); };
    });
    await note.fill("Entwurf bei Speicherfehler.");
    await reset.press("Enter");
    assert.equal(await select.inputValue(), "standard");
    assert.match(await status.innerText(), /konnte nicht entfernt werden/);
    await remember.press("Enter");
    assert.match(await status.innerText(), /konnte nicht gemerkt werden/);
    await pin.press("Enter");
    assert.equal(await quick.isVisible(), false);
    assert.match(await quickStatus.innerText(), /nur bis zum nächsten Laden/);
    assert.equal(await note.inputValue(), "Entwurf bei Speicherfehler.");
    assert.equal(await local("inspection"), '{"version":2,"density":"compact"}');
    await page.reload();
    assert.equal(await select.inputValue(), "compact");
    assert.equal(await quick.isVisible(), true);

    await page.evaluate((k) => localStorage.setItem(k, "{"), key("inspection"));
    await page.reload();
    assert.equal(await select.inputValue(), "standard");
    assert.match(await status.innerText(), /nicht lesbar/);
    assert.equal(await local("inspection"), "{");
    assert.equal(await quick.isVisible(), true);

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
