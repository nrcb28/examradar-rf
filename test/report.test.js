import test from 'node:test';
import assert from 'node:assert/strict';
import { generateHtmlIncidentCertificate } from '../src/core/surveillance/incident-logger.js';

test('printable report treats external labels as plain text', () => {
  const html = generateHtmlIncidentCertificate({
    sessionMetadata: { examName: 'A & B' }, threats: [{deviceName: '<device>'}],
    reportId: '<id>', evidenceIntegrity: { hash: 'abc' },
  });
  assert.ok(html.includes('A &amp; B'));
  assert.ok(html.includes('&lt;device&gt;'));
  assert.ok(html.includes('&lt;id&gt;'));
  assert.ok(!html.includes('<device>'));
});
