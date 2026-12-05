"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("path");
const { spawnSync } = require("child_process");
const { dir } = require("./_helpers");

test("Hilfeseiten: build-help --check meldet keine Abweichung", () => {
  const r = spawnSync(process.execPath, [path.join(dir, "tools", "build-help.js"), "--check"], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stdout + r.stderr);
});
