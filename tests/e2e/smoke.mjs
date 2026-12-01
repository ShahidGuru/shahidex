import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
mkdirSync("test-results", { recursive: true });
const B = process.env.BASE_URL ?? "http://localhost:3000";
const b = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const errs = [];
const results = [];
const ok = (name, cond) => results.push(`${cond ? "PASS" : "FAIL"}  ${name}`);

// Mobile
const m = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
m.on("pageerror", (e) => errs.push(e.message));
await m.goto(B + "/", { waitUntil: "networkidle" });
await m.waitForTimeout(2500);
await m.screenshot({ path: "test-results/m-home.png" });
const overflow = await m.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
ok("mobile: no horizontal overflow on home", !overflow);
await m.click('button[aria-label="Open menu"]');
await m.waitForTimeout(600);
await m.click('nav[aria-label="Mobile"] button:has-text("Services")');
await m.waitForTimeout(500);
await m.screenshot({ path: "test-results/m-menu.png" });
ok("mobile: menu shows service links", await m.locator('nav[aria-label="Mobile"] a[href="/services/crm-automation"]').isVisible());
await m.click('nav[aria-label="Mobile"] a[href="/services/crm-automation"]');
await m.waitForURL("**/services/crm-automation");
ok("mobile: navigation via menu works", m.url().endsWith("/services/crm-automation"));
await m.waitForTimeout(1200);
await m.screenshot({ path: "test-results/m-service.png" });

// Chatbot (desktop)
const d = await b.newPage({ viewport: { width: 1440, height: 900 } });
d.on("pageerror", (e) => errs.push(e.message));
await d.goto(B + "/pricing", { waitUntil: "networkidle" });
await d.click('button[aria-label="Open chat assistant"]');
await d.waitForTimeout(500);
await d.fill("#chat-input", "We miss a lot of calls");
await d.press("#chat-input", "Enter");
await d.waitForSelector("text=AI receptionist can greet callers", { timeout: 8000 });
ok("chat: fallback reply rendered", true);
ok("chat: consent lead form appears", await d.locator('form:has-text("Send to the team")').isVisible());
await d.waitForTimeout(500);
await d.screenshot({ path: "test-results/d-chat.png" });
await d.click('button[aria-label="Minimise chat"]');

// Pricing tabs
await d.click('button[role="tab"]:has-text("AI Chatbot Development")');
await d.waitForTimeout(1500);
ok("pricing: service switch shows chatbot packages", await d.locator('button:has-text("Order Lead Generation")').isVisible());
await d.click('button:has-text("Order Lead Generation")');
await d.waitForSelector("#o-full_name");
ok("pricing: order dialog opens with package", await d.locator("#order-title").textContent().then((t) => t.includes("Lead Generation")));
await d.click('button[aria-label="Close"]');
await d.screenshot({ path: "test-results/d-pricing.png" });

// Contact form validation (3-step form)
const SUBMIT = 'form:has(#hp-field) button[type="submit"]';
await d.goto(B + "/contact", { waitUntil: "networkidle" });
await d.click(SUBMIT);
await d.waitForTimeout(400);
ok("contact: empty submit shows errors", await d.locator("#full_name-err").isVisible());
ok("contact: focus moved to first invalid field", await d.evaluate(() => document.activeElement?.id === "full_name"));
await d.fill("#full_name", "Jane Tester");
await d.fill("#email", "jane@acme.io");
await d.selectOption("#country", "United Kingdom");
await d.fill("#whatsapp", "12");
await d.click(SUBMIT);
await d.waitForTimeout(400);
ok("contact: invalid WhatsApp number rejected", await d.locator("#whatsapp-err").isVisible());
await d.fill("#whatsapp", "07700 900123");
await d.click('label:has-text("WhatsApp") >> input[type=radio]', { force: true });
await d.click(SUBMIT); // → step 2
await d.waitForSelector("#company");
ok("contact: step 2 reached", true);
await d.click('button[aria-pressed]:has-text("HubSpot")');
await d.click(SUBMIT); // → step 3
await d.waitForSelector("#project_description");
await d.click(SUBMIT);
await d.waitForTimeout(300);
ok("contact: step 3 requires a service", await d.locator("#services-err").isVisible());
await d.click('button[aria-pressed]:has-text("SEO Services")');
await d.fill("#project_description", "We want more enquiries from Google and faster follow-up.");
await d.check("#consent");
await d.waitForTimeout(2600); // pass the anti-bot timer
await d.click(SUBMIT);
await d.waitForSelector("text=Online submissions aren't connected yet", { timeout: 8000 });
ok("contact: honest 'not connected' message when Supabase/n8n missing", true);
await d.screenshot({ path: "test-results/d-contact.png", fullPage: true });

// Service page full
await d.goto(B + "/services/ai-chatbot-development", { waitUntil: "networkidle" });
const H = await d.evaluate(() => document.body.scrollHeight);
for (let y = 0; y < H; y += 500) { await d.evaluate((y) => window.scrollTo(0, y), y); await d.waitForTimeout(100); }
await d.evaluate(() => window.scrollTo(0, 0)); await d.waitForTimeout(800);
await d.screenshot({ path: "test-results/d-service.png", fullPage: true });

// Reduced motion: page still renders content
const r = await b.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
await r.goto(B + "/", { waitUntil: "networkidle" });
await r.waitForTimeout(800);
ok("reduced motion: hero headline visible", await r.locator("h1").isVisible());

// 404 page
await d.goto(B + "/services/nope");
ok("404: custom page renders", await d.locator("text=unscheduled break").isVisible());

console.log(results.join("\n"));
console.log("page errors:", JSON.stringify(errs));
if (results.some((r) => r.startsWith("FAIL"))) process.exitCode = 1;
await b.close();
