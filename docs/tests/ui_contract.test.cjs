const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const html = fs.readFileSync(require('node:path').join(__dirname, '../index.html'), 'utf8');
const appScript = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(match => match[1])
  .find(script => script.includes('function drawAssessment'));

test('assessment planner exposes labelled workflow, intervention and unscored context controls', () => {
  for (const id of ['workflowSelect', 'interventionSelect', 'capacitySelect']) {
    assert.match(html, new RegExp('id="' + id + '"'));
    assert.match(html, new RegExp('for="' + id + '"'));
    assert.match(appScript, new RegExp("\\$\\('" + id + "'\\)"));
  }
  assert.match(appScript, /capacityGuidance/);
  assert.match(appScript, /Limited resources do not mean limited organisational competence/);
});

test('workflow choices include non-AI options and a gate-aware AI recommendation', () => {
  for (const id of ['process', 'template', 'digital', 'ai', 'skills', 'none']) {
    assert.match(appScript, new RegExp("['\"]" + id + "['\"]"));
  }
  assert.match(appScript, /If a governance gate is open, restrict testing to synthetic data/);
  assert.match(appScript, /workflowRecommendations/);
});

test('English and Arabic both include workflow planner and printable report labels', () => {
  assert.match(appScript, /workflowTitle:'Choose one workflow/);
  assert.match(appScript, /workflowTitle:'اختر سير عمل/);
  assert.match(appScript, /printAssessment:'Print or save report as PDF'/);
  assert.match(appScript, /printAssessment:'اطبع التقرير أو احفظه بصيغة PDF'/);
});

test('embedded app JavaScript parses and exports workflow context with reports', () => {
  assert.ok(appScript);
  assert.doesNotThrow(() => new vm.Script(appScript));
  assert.match(appScript, /workflow:\{id:state\.workflow/);
  assert.match(appScript, /operating_context/);
  assert.match(appScript, /window\.print\(\)/);
});
