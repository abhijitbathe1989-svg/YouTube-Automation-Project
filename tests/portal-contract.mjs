import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const readme = await readFile(new URL("../README.md", import.meta.url), "utf8");
const workflow = await readFile(new URL("../.github/workflows/pages.yml", import.meta.url), "utf8");

assert.match(html, /<title>YouTube Automation Studio<\/title>/);
assert.match(html, /Beautiful Earth AI production control room/);
assert.match(html, /does not claim to provide its own sign-in/);
assert.match(html, /publishing stays disabled until separately implemented and approved/i);
assert.match(readme, /does not implement a separate authentication system, YouTube OAuth, worker runtime, rendering pipeline, or publishing integration/i);
assert.match(workflow, /pages: write/);
assert.match(workflow, /id-token: write/);
assert.match(workflow, /actions\/deploy-pages@v4/);
assert.doesNotMatch(html, /(SUPABASE_SERVICE_ROLE_KEY|AIza[0-9A-Za-z_-]{30,}|gh[pousr]_[A-Za-z0-9]{20,})/);

console.log("YouTube Automation portal contract: PASS");
