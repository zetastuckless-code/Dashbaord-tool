import test from "node:test";
import assert from "node:assert/strict";
import { accountOwner, hubOwners, parseLists, readTeam, teamLists, writeTeam } from "../lib/team.js";

const storage = () => ({ items: {}, getItem(key) { return this.items[key] ?? null; }, setItem(key, value) { this.items[key] = value; } });

test("team settings read back, and a damaged entry reads as empty", () => {
  const store = storage();
  assert.deepEqual(readTeam(store), { lists: {} });
  writeTeam(store, { lists: { Brand: ["DL-Brand"] } });
  assert.deepEqual(readTeam(store).lists.Brand, ["DL-Brand"]);
  store.items["northstar-team"] = "{oops";
  assert.deepEqual(readTeam(store), { lists: {} });
});

test("lists are split on commas, semicolons, and lines, with repeats dropped", () => {
  assert.deepEqual(parseLists("DL-A, dl-b@x.com;\nDL-a\n\n DL-C "), ["DL-A", "dl-b@x.com", "DL-C"]);
  assert.deepEqual(parseLists(""), []);
});

test("an account's manager is the owner most of its lines share", () => {
  assert.equal(accountOwner([{ owner: "Sam" }, { owner: "Ana" }, { owner: "Sam" }, {}]), "Sam");
  assert.equal(accountOwner([{}, { owner: "" }]), "");
});

test("each list carries every account whose email goes to it", () => {
  const team = { lists: { Brand: ["DL-Brand", "DL-Shared"], Other: ["dl-shared"], Gone: ["DL-Gone"] } };
  assert.deepEqual(teamLists(team, ["Brand", "Other"]), [{ list: "DL-Brand", accounts: ["Brand"] }, { list: "DL-Shared", accounts: ["Brand", "Other"] }]);
});

test("managers come from the Incremental Hub by account name, and only its JSON is read", () => {
  const html = `<script>const C=[["a1","La Madeleine","AG",["Sam"],[]],["a2","Lettuce Entertain You","AG",["Ana","Lee"],[]],["a3","Acme East","AG",["Kim"],[]],["a4","Acme West","AG",["Jo"],[]]];
const ACC=C.map(c=>c);</script>`;
  const found = hubOwners(html, ["LaMadeleine", "Lettuce", "Acme", "Unknown"]);
  assert.deepEqual(found, [
    { client: "LaMadeleine", hubClient: "La Madeleine", owner: "Sam" },
    { client: "Lettuce", hubClient: "Lettuce Entertain You", owner: "Ana & Lee" }
  ]);
  assert.throws(() => hubOwners("<html>nothing here</html>", ["A"]), /Incremental Hub/);
});
