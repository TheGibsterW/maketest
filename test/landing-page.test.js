const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const rootDir = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");
const css = fs.readFileSync(path.join(rootDir, "styles.css"), "utf8");

test("landing page includes the requested portfolio sections", () => {
  assert.match(html, /Automation Developer Portfolio/);
  assert.match(html, /Starting automation developer/);
  assert.match(html, /Test Automation/);
  assert.match(html, /Workflow Automation/);
  assert.match(html, /Get In Touch/);
});

test("landing page omits disallowed profile content", () => {
  assert.doesNotMatch(html, /<img\b/i);
  assert.doesNotMatch(html, /testimonials/i);
  assert.doesNotMatch(html, /about me/i);
});

test("styles include subtle fade animation classes", () => {
  assert.match(css, /@keyframes fade-up/);
  assert.match(css, /\.fade/);
  assert.match(css, /animation:\s*fade-up\s+\d+ms\s+ease\s+forwards/);
});
