import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { summarizeMeeting } from '../tools/meeting-summary.js';

const summary = summarizeMeeting({
  title: 'Weekly staff check-in',
  date: '2026-05-12',
  attendees: ['Jordan Lee (RN)', 'Morgan Patel (RN)'],
  decisions: ['Order more blood pressure cuffs.'],
  actionItems: ['Jordan: place the cuff order.', 'Morgan: print the sign-up sheet.'],
  nextSteps: 'Next check-in is Tuesday, May 19.'
});

test('summarizeMeeting returns title, date, and sections', (t) => {
  assert.ok(summary.includes('# Meeting summary: Weekly staff check-in'));
  assert.ok(summary.includes('**Date:** 2026-05-12'));
  assert.ok(summary.includes('**Attendees:** Jordan Lee (RN), Morgan Patel (RN)'));
  assert.ok(summary.includes('## Decisions'));
  assert.ok(summary.includes('## Action items'));
});

test('summarizeMeeting renders decisions and action items as lists', (t) => {
  assert.ok(summary.includes('- Order more blood pressure cuffs.'));
  assert.ok(summary.includes('- [ ] Jordan: place the cuff order.'));
  assert.ok(summary.includes('- [ ] Morgan: print the sign-up sheet.'));
});

test('summarizeMeeting includes next steps when provided', (t) => {
  assert.ok(summary.includes('## Next steps'));
  assert.ok(summary.includes('Next check-in is Tuesday, May 19.'));
});

test('summarizeMeeting works with empty lists', (t) => {
  const minimal = summarizeMeeting({ title: 'Huddle', date: '2026-05-12' });
  assert.ok(minimal.includes('None recorded.'));
  assert.ok(minimal.includes('## Next steps') === false);
});

test('summarizeMeeting requires title and date', (t) => {
  assert.throws(() => summarizeMeeting({ date: '2026-05-12' }), /title and date/);
  assert.throws(() => summarizeMeeting({ title: 'Huddle' }), /title and date/);
});
