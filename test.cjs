const assert = require("node:assert/strict"),
  p = require("./physics");
assert.ok(Math.abs(p.calculate(500).f - 5.99584916e14) < 1);
assert.ok(Math.abs(p.calculate(500).ev - 2.479683968) < 1e-8);
assert.throws(() => p.calculate(0));
console.log("Physics checks passed");
