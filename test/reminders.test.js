import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { parseReminderLine, formatReminders } from '../tools/reminders.js';

test('parseReminderLine extracts task, time, and repeats', (t) => {
  const r = parseReminderLine('Take medication every day at 8:00pm');
  assert.strictEqual(r.task, 'Take medication every day');
  assert.strictEqual(r.time, '8:00pm');
  assert.strictEqual(r.repeats, 'every day');
});

test('parseReminderLine handles reminders without a time', (t) => {
  const r = parseReminderLine('Call the pharmacy on Tuesday');
  assert.strictEqual(r.task, 'Call the pharmacy on Tuesday');
  assert.strictEqual(r.time, '');
  assert.strictEqual(r.repeats, '');
});

test('parseReminderLine rejects empty lines', (t) => {
  assert.throws(() => parseReminderLine(''), /cannot be empty/);
  assert.throws(() => parseReminderLine('   '), /cannot be empty/);
});

test('formatReminders produces a numbered list with details', (t) => {
  const out = formatReminders([
    'Take evening medication at 8:00pm every day',
    'Call the pharmacy at 10:00am on Tuesday'
  ]);
  assert.ok(out.includes('## Reminders'));
  assert.ok(out.includes('1. Take evening medication'));
  assert.ok(out.includes('at 8:00pm'));
  assert.ok(out.includes('(every day)'));
  assert.ok(out.includes('2. Call the pharmacy'));
  assert.ok(out.includes('Tip:'));
});

test('formatReminders rejects non-array and empty input', (t) => {
  assert.throws(() => formatReminders([]), /non-empty/);
  assert.throws(() => formatReminders('not an array'), /non-empty/);
});
