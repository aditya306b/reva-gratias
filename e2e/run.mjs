// End-to-end check for the Reva Gratias site with Playwright (playwright-core driving the system Chromium) and axe-core.
// Usage: node e2e/run.mjs [baseUrl]
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { chromium } from "playwright-core";

const require = createRequire(import.meta.url);
const axeSource = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const BASE = process.argv[2] ?? "http://127.0.0.1:3200";
const OUT = path.join(os.homedir(), "snap/chromium/common/reva-shots");
fs.mkdirSync(OUT, { recursive: true });

const pages = ["/", "/about", "/services", "/services/management-consulting", "/services/real-estate-advisory", "/services/growth-consulting", "/services/training-and-coaching", "/services/investment-consulting", "/work", "/insights", "/insights/hybrid-work-office-portfolio", "/contact", "/tools/roi-calculator", "/privacy", "/terms", "/nope-404"];
const themes = ["light", "dark"];
const viewports = {
  desktop: { viewport: { width: 1440, height: 900 } },
  mobile: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
};

const results = { problems: [], passes: 0, shots: [] };
const fail = (where, what) => results.problems.push(`${where}: ${what}`);
const ok = () => results.passes++;
const check = (cond, where, what) => (cond ? ok() : fail(where, what));

const browser = await chromium.launch({ executablePath: "/snap/bin/chromium", args: ["--no-sandbox", "--disable-gpu"] });

async function ctxFor(theme, opts) {
  const ctx = await browser.newContext({ ...opts, colorScheme: theme });
  await ctx.addInitScript((t) => { try { if (!localStorage.getItem("rg-theme")) localStorage.setItem("rg-theme", t); } catch {} }, theme);
  return ctx;
}
function watch(page) {
  const errs = [];
  page.on("console", (m) => { if (["error", "warning"].includes(m.type())) errs.push(`${m.type()}: ${m.text()}`); });
  page.on("pageerror", (e) => errs.push(`pageerror: ${e.message}`));
  page.on("requestfailed", (r) => errs.push(`requestfailed: ${r.url()}`));
  page.on("response", (r) => { if (r.status() >= 400 && !r.url().includes("nope-404")) errs.push(`http ${r.status()}: ${r.url()}`); });
  return errs;
}
async function scrollThrough(page) {
  await page.evaluate(async () => {
    const h = document.documentElement.scrollHeight;
    for (let y = 0; y < h; y += 500) { window.scrollTo({ top: y, behavior: "instant" }); await new Promise((r) => setTimeout(r, 60)); }
    window.scrollTo({ top: 0, behavior: "instant" });
    await new Promise((r) => setTimeout(r, 300));
  });
}
// The element at the centre of a locator must be that element (or inside it): it is visible AND not covered.
async function clickable(loc) {
  return loc.evaluate((el) => {
    el.scrollIntoView({ block: "nearest" });
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return false;
    const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return !!top && (top === el || el.contains(top));
  });
}

// 1. Every page, both themes, both viewports
for (const theme of themes) for (const [vpName, opts] of Object.entries(viewports)) {
  const ctx = await ctxFor(theme, opts);
  for (const p of pages) {
    const where = `${p} [${theme}/${vpName}]`;
    const page = await ctx.newPage();
    const errs = watch(page);
    const res = await page.goto(BASE + p, { waitUntil: "networkidle" });
    check(res.status() === (p === "/nope-404" ? 404 : 200), where, `status ${res.status()}`);
    check((await page.evaluate(() => document.documentElement.classList.contains("dark"))) === (theme === "dark"), where, "theme class wrong");
    await scrollThrough(page);
    const hidden = await page.evaluate(() => document.querySelectorAll(".reveal:not(.in)").length);
    check(!hidden, where, `${hidden} reveal blocks never became visible`);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    check(overflow <= 1, where, `horizontal overflow ${overflow}px`);
    await page.addScriptTag({ content: axeSource });
    const v = await page.evaluate(async () => (await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa"] })).violations.map((x) => ({ id: x.id, n: x.nodes.length, sample: x.nodes[0]?.html.slice(0, 110) })));
    check(!v.length, where, "axe " + JSON.stringify(v));
    const e = errs.filter((x) => !(p === "/nope-404" && x.includes("404")));
    check(!e.length, where, "console/network " + e.slice(0, 3).join(" | "));
    if (["/", "/about", "/insights/hybrid-work-office-portfolio", "/contact", "/tools/roi-calculator", "/services/real-estate-advisory"].includes(p)) {
      const file = path.join(OUT, `${p === "/" ? "home" : p.slice(1).replace(/\//g, "_")}-${theme}-${vpName}.png`);
      await page.screenshot({ path: file, fullPage: true });
      results.shots.push(file);
    }
    await page.close();
  }
  await ctx.close();
}

// 2. Navigation menus: the part that must work on a real phone
for (const theme of themes) {
  for (const width of [320, 360, 390, 430, 768, 1023]) {
    for (const scrolled of [false, true]) {
      const where = `mobile menu [${theme}/${width}px${scrolled ? "/scrolled" : ""}]`;
      const height = width >= 768 ? 1024 : 700;
      const ctx = await ctxFor(theme, { viewport: { width, height }, isMobile: true, hasTouch: true });
      const page = await ctx.newPage();
      await page.goto(BASE + "/", { waitUntil: "networkidle" });
      if (scrolled) await page.evaluate(() => window.scrollTo({ top: 900, behavior: "instant" }));
      await page.getByRole("button", { name: "Open menu" }).tap();
      const panel = page.locator("#mobile-nav");
      await panel.waitFor({ state: "visible" });
      const box = await panel.boundingBox();
      check(box && box.height >= height - 72 - 4, where, `panel only ${box?.height}px tall (viewport ${height}px)`);
      check(box && box.width >= width - 1, where, `panel width ${box?.width}`);
      for (const href of ["/about", "/services", "/work", "/insights", "/contact", "/services/management-consulting", "/services/real-estate-advisory", "/services/growth-consulting", "/services/training-and-coaching", "/services/investment-consulting"]) {
        check(await clickable(panel.locator(`a[href="${href}"]`).first()), where, `link ${href} not visible/clickable`);
      }
      check(await clickable(panel.getByRole("link", { name: /Book a consultation/ })), where, "CTA button not clickable");
      check(await page.evaluate(() => document.body.style.overflow === "hidden"), where, "page scroll not locked while open");
      await page.keyboard.press("Escape");
      await page.waitForTimeout(150);
      check((await panel.count()) === 0, where, "Escape did not close the menu");
      check(await page.evaluate(() => document.body.style.overflow === ""), where, "scroll lock stuck after closing");
      await page.getByRole("button", { name: "Open menu" }).tap();
      await page.getByRole("button", { name: "Close menu" }).tap();
      check((await page.locator("#mobile-nav").count()) === 0, where, "Close button did not close");
      await page.getByRole("button", { name: "Open menu" }).tap();
      await page.locator('#mobile-nav a[href="/about"]').tap();
      await page.waitForURL("**/about");
      await page.waitForTimeout(300);
      check((await page.locator("#mobile-nav").count()) === 0, where, "menu stayed open after navigating");
      if (width === 390 && !scrolled) {
        await page.getByRole("button", { name: "Open menu" }).tap();
        await page.screenshot({ path: path.join(OUT, `menu-open-${theme}.png`) });
      }
      await ctx.close();
    }
  }
  // Desktop navigation and the Services dropdown
  const ctx = await ctxFor(theme, { viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  const where = `desktop nav [${theme}]`;
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  check(!(await page.getByRole("button", { name: "Open menu" }).isVisible()), where, "hamburger visible on desktop");
  for (const href of ["/about", "/services", "/work", "/insights", "/contact"]) check(await clickable(page.locator(`nav[aria-label="Primary"] > a[href="${href}"], nav[aria-label="Primary"] a[href="${href}"]`).first()), where, `nav link ${href} not clickable`);
  await page.locator('nav[aria-label="Primary"] a[href="/services"]').hover();
  const item = page.locator('nav[aria-label="Primary"] a[href="/services/growth-consulting"]');
  await item.waitFor({ state: "visible" });
  check(await clickable(item), where, "dropdown item hidden or covered on hover");
  await item.click();
  await page.waitForURL("**/services/growth-consulting");
  ok();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.keyboard.press("Tab"); // skip link
  await page.locator('nav[aria-label="Primary"] a[href="/services"]').focus();
  check(await clickable(page.locator('nav[aria-label="Primary"] a[href="/services/real-estate-advisory"]')), where, "dropdown not reachable by keyboard focus");
  await ctx.close();
}

// 3. Interactions
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: "light" });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  check(await page.evaluate(() => document.documentElement.classList.contains("dark")), "theme toggle", "did not switch to dark");
  const bgDark = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await page.reload({ waitUntil: "networkidle" });
  check(await page.evaluate(() => document.documentElement.classList.contains("dark")), "theme toggle", "dark did not persist after reload");
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  const bgLight = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  check(bgDark !== bgLight, "theme toggle", `background unchanged (${bgDark})`);
  await ctx.close();
}
{
  const ctx = await browser.newContext({ colorScheme: "dark" });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  check(await page.evaluate(() => document.documentElement.classList.contains("dark")), "system theme", "dark system preference ignored");
  await ctx.close();
}
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: "dark" });
  const page = await ctx.newPage();
  await page.goto(BASE + "/insights", { waitUntil: "networkidle" });
  const cards = () => page.locator("main section a[href^='/insights/']").count();
  const all = await cards();
  await page.fill("#insight-search", "lease");
  await page.waitForTimeout(200);
  const searched = await cards();
  check(searched < all && searched >= 1, "insights search", `all=${all} searched=${searched}`);
  await page.fill("#insight-search", "zzzzqq");
  await page.waitForTimeout(200);
  check(await page.getByText("Nothing matches that search.").isVisible(), "insights search", "no empty state");
  await page.getByRole("button", { name: "Reset filters" }).click();
  await page.getByRole("button", { name: "Growth", exact: true }).click();
  await page.waitForTimeout(200);
  check((await cards()) >= 1 && (await cards()) < all, "insights filter", "category filter did nothing");
  await ctx.close();
}
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/tools/roi-calculator", { waitUntil: "networkidle" });
  const irr = () => page.locator("p", { hasText: /^Levered IRR$/ }).locator("xpath=following-sibling::p").first().innerText();
  const before = await irr();
  await page.locator("#roi-rent").fill("25");
  await page.waitForTimeout(150);
  const after = await irr();
  check(before !== after && /^-?\d+(\.\d)?%$/.test(after), "calculator", `IRR ${before} → ${after}`);
  await ctx.close();
}
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: "dark" });
  const page = await ctx.newPage();
  await page.goto(BASE + "/contact", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /Send message/ }).click();
  check((await page.locator('[role="alert"]').count()) >= 3, "contact form", "validation errors missing");
  await page.fill("#name", "Test User");
  await page.fill("#email", "test@example.com");
  await page.fill("#message", "We would like to discuss a campus relocation for 300 people.");
  await page.getByRole("button", { name: /Send message/ }).click();
  check(await page.getByText("We have your message").waitFor({ timeout: 5000 }).then(() => true, () => false), "contact form", "no success state");
  await ctx.close();
}
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.locator("details summary").first().click();
  check(await page.locator("details").first().evaluate((d) => d.open), "faq", "did not open");
  await ctx.close();
}
{
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "load" });
  const op = await page.evaluate(() => Math.min(...[...document.querySelectorAll(".reveal")].map((e) => Number(getComputedStyle(e).opacity))));
  check(op === 1, "no-JS", `reveal content hidden (opacity ${op})`);
  await ctx.close();
}

// ---- new features: skyline, estate index, command palette ----
for (const theme of ["light", "dark"]) {
  const ctx = await ctxFor(theme, { viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const t = `${theme} features`;
  // skyline hover -> card changes and tower link points to a service
  const towers = page.locator("svg a[aria-label]");
  check((await towers.count()) === 5, t, `skyline towers ${await towers.count()}`);
  const before = await page.getByTestId("skyline-card").innerText();
  await towers.nth(2).hover();
  const after = await page.getByTestId("skyline-card").innerText();
  check(before !== after, t, "skyline card did not change on hover");
  check((await towers.nth(2).getAttribute("href")).startsWith("/services/"), t, "tower href");
  // estate index
  const idx = page.getByTestId("index-value");
  await idx.scrollIntoViewIfNeeded();
  const v0 = await idx.innerText();
  await page.getByRole("button", { name: "Dubai" }).click();
  await page.getByRole("button", { name: "Vacancy" }).click();
  const v1 = await idx.innerText();
  check(v1 !== v0 && v1.endsWith("%"), t, `index value ${v0} -> ${v1}`);
  await page.locator("#index-scrub").fill("0");
  check((await idx.innerText()) === "11.0%", t, "scrub to Q1 25 should be 11.0%");
  // palette
  await page.keyboard.press("Control+k");
  const dlg = page.getByRole("dialog", { name: "Search the site" });
  check(await dlg.isVisible(), t, "palette did not open with Ctrl+K");
  check(await page.evaluate(() => document.activeElement?.getAttribute("role") === "combobox"), t, "palette input not focused");
  await page.keyboard.type("calcul");
  check((await dlg.getByRole("option").count()) >= 1, t, "no result for calcul");
  await page.keyboard.press("Enter");
  await page.waitForURL("**/tools/roi-calculator", { timeout: 8000 }).then(() => ok(), () => fail(t, "Enter did not navigate"));
  check(!(await dlg.isVisible().catch(() => false)), t, "palette stayed open after navigating");
  await page.getByRole("button", { name: /Search the site/ }).click();
  check(await dlg.isVisible(), t, "header search button did not open palette");
  await page.waitForFunction(() => document.activeElement?.getAttribute("role") === "combobox");
  await page.keyboard.type("zzzzqq");
  check(await dlg.getByText("No matches").isVisible(), t, "no empty state");
  await page.keyboard.press("Escape");
  check(!(await dlg.isVisible()), t, "Escape did not close palette");
  await ctx.close();
}
{
  const ctx = await ctxFor("dark", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const sw = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check(sw <= 1, "mobile features", `horizontal overflow ${sw}px`);
  const towers = page.locator("svg a[aria-label]");
  await towers.nth(1).scrollIntoViewIfNeeded();
  await page.getByTestId("index-value").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Bengaluru" }).tap();
  await ctx.close();
}

// ---- redesign: ticker, compass, impact replay, sticky bar, palette ----
for (const theme of ["light", "dark"]) {
  const ctx = await ctxFor(theme, { viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const t = `${theme} redesign`;
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const [r, g, b] = bg.match(/\d+/g).map(Number);
  check(!(r > g && g > b && r - b > 12), t, `background looks warm/beige: ${bg}`);   // beige always has r > g > b
  check(await page.locator(".ticker li").count() > 20, t, "ticker has no items");
  // compass: three answers lead to a recommendation, and Start again resets
  const compass = page.getByTestId("compass");
  await compass.scrollIntoViewIfNeeded();
  await compass.getByRole("button", { name: /I rent or run offices/ }).click();
  await compass.getByRole("button", { name: /lease is ending/ }).click();
  await compass.getByRole("button", { name: /Within weeks/ }).click();
  const res = page.getByTestId("compass-result");
  check(await res.isVisible(), t, "compass gave no result");
  check((await res.innerText()).includes("Real Estate Advisory"), t, "compass recommended the wrong service");
  await compass.getByRole("button", { name: "Start again" }).click();
  check(await compass.getByText("Who are you?").isVisible(), t, "compass did not reset");
  // impact replay: scrubbing changes numbers and month label
  const imp = page.getByTestId("impact");
  await imp.scrollIntoViewIfNeeded();
  const v1 = await imp.getByTestId("impact-value").first().innerText();
  await page.locator("#impact-scrub").fill("0");
  const v0 = await imp.getByTestId("impact-value").first().innerText();
  check(v0 === "48%" && v1 === "78%", t, `impact values ${v0} / ${v1}`);
  check((await imp.getByTestId("impact-month").innerText()) === "Day zero", t, "impact month label");
  await imp.getByRole("tab", { name: "Landlord repositioning" }).click();
  await page.locator("#impact-scrub").fill("100");
  check((await imp.getByTestId("impact-value").first().innerText()) === "9%", t, "second story did not load");
  await ctx.close();
}
{
  const ctx = await ctxFor("dark", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const bar = page.getByRole("link", { name: "Book a consultation" }).last();
  const hidden0 = await page.evaluate(() => { const a = [...document.querySelectorAll('a[href="/contact"]')].pop(); return getComputedStyle(a.parentElement).opacity; });
  check(hidden0 === "0", "mobile sticky bar", "should be hidden on first screen");
  await page.evaluate(() => window.scrollTo({ top: 1400, behavior: "instant" }));
  await page.waitForTimeout(500);
  const vis = await page.evaluate(() => { const a = [...document.querySelectorAll('a[href="/contact"]')].pop(); const r = a.getBoundingClientRect(); const top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return { op: getComputedStyle(a.parentElement).opacity, hit: a.contains(top), bottomGap: innerHeight - r.bottom }; });
  check(vis.op === "1" && vis.hit, "mobile sticky bar", `not visible or covered after scroll: ${JSON.stringify(vis)}`);
  check(vis.bottomGap > 0 && vis.bottomGap < 40, "mobile sticky bar", `bad position ${vis.bottomGap}`);
  await ctx.close();
}

await browser.close();
fs.writeFileSync(path.join(OUT, "results.json"), JSON.stringify(results, null, 2));
console.log(`passes: ${results.passes}\nproblems: ${results.problems.length}`);
for (const p of results.problems) console.log(" -", p);
