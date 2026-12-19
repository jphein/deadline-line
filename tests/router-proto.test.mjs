// Issue #5 item 1: a request method that names an Object.prototype member is not a handler. It gets a 405 like any
// other method the route does not serve, never a call to that member and never a 500.
import { test } from "node:test";
import assert from "node:assert/strict";
import { router } from "../src/handlers.js";

const at = (path, init) => new Request(`https://deadline-line.example.workers.dev${path}`, init);

test("router: prototype-named methods answer 405 with the route's allow list", { timeout: 8000 }, async () => {
  const fetch = router(() => ({ "/api/token": { GET: async () => new Response("token") } }));
  const env = { ASSETS: { fetch: async () => new Response("asset") } };
  for (const method of ["toString", "constructor", "hasOwnProperty", "valueOf", "__proto__", "isPrototypeOf"]) {
    const r = await fetch(at("/api/token", { method }), env);
    assert.equal(r.status, 405, method);
    assert.equal(r.headers.get("allow"), "GET", method);
  }
  assert.equal(await (await fetch(at("/api/token"), env)).text(), "token");   // control: the real handler still answers
});
