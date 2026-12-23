// node --test test/*.test.mjs   (run by the mirror's CI; the monorepo checks the same in app/src/server/openapi/sdk-openapi.test.ts)
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { edge, management, merged, version } from "../index.js";

const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

test("every document carries the contract date, and the package version is that date as YYYY.M.D", () => {
  assert.match(version, /^\d{4}-\d{2}-\d{2}$/);
  for (const doc of [management, edge, merged]) assert.equal(doc.info.version, version);
  const [y, m, d] = version.split("-").map(Number);
  assert.equal(pkg.version, `${y}.${m}.${d}`);
});

test("management has no edge or internal operation, merged has the edge ones", () => {
  assert.equal(Object.keys(management.paths).filter((p) => p.startsWith("/v1/")).length, 0);
  assert.equal(JSON.stringify(management).includes('"x-internal"'), false);
  for (const p of Object.keys(edge.paths)) assert.ok(merged.paths[p], p);
  assert.equal(JSON.stringify(edge).includes('"x-internal":true'), false);
});
