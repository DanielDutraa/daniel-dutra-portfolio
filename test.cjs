const { chromium } = require("playwright-core"),
  fs = require("node:fs"),
  assert = require("node:assert/strict");
(async () => {
  const { preview } = await import("vite");
  const server = await preview({
    root: process.cwd(),
    configFile: false,
    preview: { host: "127.0.0.1", port: 5479, strictPort: true },
  });
  const b = await chromium.launch({ channel: "chrome" });
  try {
    const p = await b.newPage({
      viewport: { width: 1440, height: 990 },
      reducedMotion: "reduce",
    });
    p.setDefaultTimeout(4000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    for (const lang of ["", "en/"]) {
      for (const slug of [
        "qa/",
        "ai-deployment/",
        "technical-support/",
        "ai-operations/",
        "",
      ]) {
        await p.goto(
          "http://127.0.0.1:5479/" + lang + slug + "?utm_source=LinkedIn",
        );
        await p.evaluate(() => document.fonts.ready);
        assert.equal(await p.locator(".job").count(), 6);
        assert.deepEqual(
          await p.locator(".areas span").allTextContents(),
          lang
            ? ["QA & Automation", "AI Deployment", "Support & Troubleshooting"]
            : ["QA e Automação", "AI Deployment", "Suporte e Troubleshooting"],
        );
        assert.ok(
          (await p.locator(".lang a").last().getAttribute("href")).includes(
            "utm_source=LinkedIn",
          ),
        );
        const links = await p
          .locator("a[download]")
          .evaluateAll((as) => as.map((a) => a.pathname));
        for (const link of links)
          assert.ok(
            link.endsWith(lang ? "_EN.pdf" : ".pdf") &&
              fs
                .readFileSync("dist" + link)
                .subarray(0, 4)
                .toString() === "%PDF",
          );
        if (slug) continue;
        for (const width of [
          320, 350, 360, 375, 380, 390, 414, 480, 510, 550, 551, 640, 680, 681,
          720, 768, 800, 801, 835, 880, 960, 971, 1000, 1024, 1200, 1280, 1440,
        ]) {
          await p.setViewportSize({ width, height: 950 });
          const stats = await p.evaluate(() => {
            let stats = {};
            for (const item of document.querySelectorAll("#competencias dd")) {
              const lines = Math.round(
                item.clientHeight /
                  parseFloat(getComputedStyle(item).lineHeight),
              );
              if (lines > 4)
                stats[item.previousElementSibling.textContent] = lines;
            }
            for (const selector of [
              ".intro",
              ".areas",
              ".actions",
              "body",
              "h1",
              ".meta",
              ".heading",
              ".contact",
            ]) {
              let el = document.querySelector(selector);
              if (el.scrollWidth > el.clientWidth + 1)
                stats[selector] = [el.scrollWidth, el.clientWidth];
            }
            for (const selector of [".areas", ".identity .meta", "h1"]) {
              let el = document.querySelector(selector);
              if (
                el.clientHeight >
                parseFloat(getComputedStyle(el).lineHeight) *
                  ((selector === "h1" && innerWidth <= 680) ||
                  (selector === ".areas" && innerWidth <= 550)
                    ? 2.1
                    : 1.2)
              )
                stats[selector + "wrap"] = el.clientHeight;
            }
            return stats;
          });
          assert.deepEqual(stats, {}, lang + width + JSON.stringify(stats));
          if (width === 390) {
            await p.locator(".menu").click();
            await p.locator("nav a").nth(2).click();
            assert.equal(new URL(p.url()).hash, "#competencias");
            await p.locator("footer a").click();
            assert.equal(await p.locator("nav").isVisible(), false);
          }
        }
        await p.locator(".job summary").first().focus();
        await p.keyboard.press("Enter");
        assert.equal(await p.locator(".job[open]").count(), 1);
        await p.locator("#expand").click();
        assert.equal(await p.locator(".job[open]").count(), 6);
        await p.locator("#expand").click();
        assert.equal(await p.locator(".job[open]").count(), 0);
        await p.locator(".case summary").click();
        await p.locator(".shot").click();
        assert.ok(await p.locator("dialog").isVisible());
        await p.keyboard.press("Escape");
        await p.locator(".case summary").click();
        await p.locator("footer a").click();
        await p.locator(".download summary").click();
        for (let i of [0, 1]) {
          if (i) await p.locator(".download summary").click();
          const [d] = await Promise.all([
            p.waitForEvent("download"),
            p.locator(".choices a").nth(i).click(),
          ]);
          console.log("download", d.suggestedFilename(), await d.failure());
          assert.equal(await d.failure(), null);
        }
        await p.pdf({ preferCSSPageSize: true });
        await p.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
        const violations = await p.evaluate(async () =>
          (
            await axe.run(document, {
              runOnly: {
                type: "tag",
                values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
              },
            })
          ).violations.map((v) => [
            v.id,
            v.nodes.map((n) => [n.target, n.failureSummary]).slice(0, 3),
          ]),
        );
        assert.deepEqual(violations, []);
      }
    }
    assert.deepEqual(errors, []);
    console.log("OK");
  } finally {
    await b.close();
    await server.close();
  }
})();
