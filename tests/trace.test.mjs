// Repeats the verification of every phase that a step has already passed.
// Also checks that every gate it passed has a reason, and that an accepted step has an observation for each need.
// A step "in design" has passed Requirements and Architecture. Its state is in docs/plan.md.
import test from "node:test";
import assert from "node:assert/strict";
import { phases, steps, needs, requirements, behaviours, testNames, gateGaps, acceptanceGaps } from "./verify.mjs";

const order = Object.keys(phases);

function passedPhases(state) {
  if (/user acceptance|accepted/.test(state)) return order;
  const now = order.findIndex((phase) => state.includes(phase));
  return now < 0 ? [] : order.slice(0, now);
}

for (const { number, state } of steps) {
  for (const phase of passedPhases(state)) {
    test(`step ${number}: ${phase} has no gap`, () => assert.deepEqual(phases[phase](number), []));
    test(`step ${number}: the ${phase} gate has a reason`, () => assert.deepEqual(gateGaps(phase, number), []));
  }
  if (/accepted/.test(state)) {
    test(`step ${number}: user acceptance has a reason`, () => assert.deepEqual(gateGaps("user acceptance", number), []));
    test(`step ${number}: every need has an observation`, () => assert.deepEqual(acceptanceGaps(number), []));
  }
}

test("no ID is used twice", () => {
  const all = [...needs, ...requirements, ...behaviours].map(({ id }) => id);
  assert.deepEqual(all.filter((id, i) => all.indexOf(id) !== i), []);
});

test("every test of a behaviour names one that exists", () => {
  assert.deepEqual(testNames.filter((id) => !behaviours.some((b) => b.id === id)), []);
});
