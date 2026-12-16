const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage();
    await p.goto("http://localhost:8000");
    await p.locator("#wave").fill("500");
    assert.match(await p.locator("#energy").innerText(), /2.480/);
    await p.locator("#prediction").fill("Test");
    await p.locator("#save").click();
    assert.match(await p.locator("#entries").innerText(), /Test/);
    await p.evaluate(() => navigator.serviceWorker.ready);
    await p.reload();
    await p.context().setOffline(true);
    await p.reload();
    assert.match(await p.title(), /SpectraLens/);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
