import assert from "node:assert/strict";
import { test } from "node:test";
import { initialLookPlayer, lookPlayerReducer } from "../app/lib/look-player";

const hold = () => lookPlayerReducer(initialLookPlayer, { type: "entry-finished" });

test("the first image finishes assembling before its hold begins", () => {
  assert.equal(initialLookPlayer.phase, "entering");
  assert.equal(hold().phase, "holding");
});
test("requesting another look scatters the current photograph before replacing it", () => {
  const state = lookPlayerReducer(hold(), { type: "request", index: 1 });
  assert.equal(state.active, 0);
  assert.equal(state.queued, 1);
  assert.equal(state.phase, "exiting");
});
test("replacement only starts assembling after every outgoing panel has left", () => {
  const outgoing = lookPlayerReducer(hold(), { type: "request", index: 1 });
  const incoming = lookPlayerReducer(outgoing, { type: "exit-finished" });
  assert.equal(incoming.active, 1);
  assert.equal(incoming.queued, null);
  assert.equal(incoming.phase, "entering");
  assert.equal(lookPlayerReducer(incoming, { type: "entry-finished" }).phase, "holding");
});
test("rapid selections use the last requested look without switching mid-exit", () => {
  let state = lookPlayerReducer(hold(), { type: "request", index: 1 });
  state = lookPlayerReducer(state, { type: "request", index: 3 });
  assert.equal(state.active, 0);
  assert.equal(lookPlayerReducer(state, { type: "exit-finished" }).active, 3);
});
test("a late entry event cannot interrupt an ongoing exit", () => {
  const state = lookPlayerReducer(hold(), { type: "request", index: 2 });
  assert.deepEqual(lookPlayerReducer(state, { type: "entry-finished" }), state);
});
test("a late exit event cannot advance an already assembled look", () => {
  const state = hold();
  assert.deepEqual(lookPlayerReducer(state, { type: "exit-finished" }), state);
});
test("reduced motion switches directly to the selected look", () => {
  const state = lookPlayerReducer(hold(), { type: "request", index: 2, immediate: true });
  assert.equal(state.active, 2);
  assert.equal(state.phase, "holding");
  assert.equal(state.queued, null);
});
test("enabling reduced motion during an exit settles on its intended replacement", () => {
  const state = lookPlayerReducer(hold(), { type: "request", index: 3 });
  assert.deepEqual(lookPlayerReducer(state, { type: "reduce-motion" }), { active: 3, queued: null, phase: "holding", revision: 1 });
});
test("the four looks can loop back to the first", () => {
  let state = hold();
  for (const index of [1, 2, 3, 0]) {
    state = lookPlayerReducer(state, { type: "request", index });
    state = lookPlayerReducer(state, { type: "exit-finished" });
    state = lookPlayerReducer(state, { type: "entry-finished" });
    assert.equal(state.active, index);
    assert.equal(state.phase, "holding");
  }
});
