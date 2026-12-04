const test = require('node:test');
const assert = require('node:assert/strict');
const model = require('../model.js');

function answers(value = '2') {
  return Object.fromEntries(model.dimensions.flatMap(d => d.questions.map(q => [q, value])));
}

test('all questions, including unknown, are required to show a profile', () => {
  const incomplete = model.scoreAssessment({});
  assert.equal(incomplete.allAnswered, false);
  const explicitUnknown = model.scoreAssessment(answers('unknown'));
  assert.equal(explicitUnknown.allAnswered, true);
  assert.equal(explicitUnknown.unknownCount, 12);
  assert.equal(explicitUnknown.permittedNextStep, 'synthetic_only');
});

test('the three governance gates override otherwise strong scores', () => {
  for (const answer of ['0', '1', 'unknown']) {
    const response = answers('2');
    response.data_permissions = answer;
    const result = model.scoreAssessment(response);
    assert.equal(result.permittedNextStep, 'synthetic_only');
    assert.ok(result.missingGates.includes('data_permissions'));
  }
});

test('passing the gates permits review only, never deployment approval', () => {
  const result = model.scoreAssessment(answers('2'));
  assert.equal(result.permittedNextStep, 'controlled_pilot_review');
  assert.deepEqual(result.missingGates, []);
});

test('process improvements remain available when AI controls are incomplete', () => {
  const result = model.evaluateCase({
    diagnosis: 'fragmented_inputs',
    intervention: 'combined',
    controls: 'partial',
    evaluation: 'quality_cost_risk'
  });
  assert.equal(result.blocked, true);
  assert.equal(result.aiPermitted, false);
  assert.equal(result.hours, 52);
});

test('unreviewed automated approval is rejected with no saving credited', () => {
  const result = model.evaluateCase({
    diagnosis: 'fragmented_inputs',
    intervention: 'auto_approval',
    controls: 'approved',
    evaluation: 'quality_cost_risk'
  });
  assert.equal(result.automated, true);
  assert.equal(result.blocked, true);
  assert.equal(result.hours, model.baseline.monthlyHours);
  assert.equal(result.changeHours, 0);
});

test('modelled savings are labelled by scenario and stay deterministic', () => {
  const result = model.evaluateCase({
    diagnosis: 'fragmented_inputs',
    intervention: 'combined',
    controls: 'approved',
    evaluation: 'quality_cost_risk'
  });
  assert.equal(result.hours, 46);
  assert.equal(result.changeHours, 18);
  assert.equal(result.percentChange, 28);
});

test('invalid scenario choices are rejected', () => {
  assert.throws(() => model.evaluateCase({ intervention: 'automatic' }), /Invalid case selection/);
});
