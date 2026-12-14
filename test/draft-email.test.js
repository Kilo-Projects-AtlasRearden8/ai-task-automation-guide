import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { draftEmail, VALID_TONES } from '../tools/draft-email.js';

const email = draftEmail({
  to: 'boss@clinic.example',
  subject: 'Shift trade request',
  purpose: 'I need to trade my Thursday shift.',
  keyPoints: ['I cannot work Thursday.', 'I can work Saturday instead.'],
  tone: 'polite',
  from: 'Jordan Lee'
});

test('draftEmail returns a complete email with required headers', (t) => {
  assert.ok(email.includes('To: boss@clinic.example'));
  assert.ok(email.includes('Subject: Shift trade request'));
  assert.ok(email.includes('From: Jordan Lee'));
  assert.ok(email.includes('I cannot work Thursday.'));
  assert.ok(email.includes('- I can work Saturday instead.'));
  assert.ok(email.includes('Dear [Name],'));
  assert.ok(!email.includes('[Your name]'));
});

test('draftEmail applies tone-specific greeting and closing', (t) => {
  const firm = draftEmail({
    to: 'a@b.example', subject: 'x', purpose: 'y', tone: 'firm'
  });
  assert.ok(firm.includes('[Name],'));

  const apologetic = draftEmail({
    to: 'a@b.example', subject: 'x', purpose: 'y', tone: 'apologetic'
  });
  assert.ok(apologetic.includes('I am sorry for the inconvenience'));
});

test('draftEmail requires to, subject, and purpose', (t) => {
  assert.throws(() => draftEmail({ subject: 'x', purpose: 'y' }), /required/);
  assert.throws(() => draftEmail({ to: 'a@b.example', purpose: 'y' }), /required/);
  assert.throws(() => draftEmail({ to: 'a@b.example', subject: 'x' }), /required/);
});

test('draftEmail rejects invalid tone values', (t) => {
  assert.throws(
    () => draftEmail({ to: 'a@b.example', subject: 'x', purpose: 'y', tone: 'angry' }),
    /tone must be one of/
  );
});

test('VALID_TONES contains the five supported tones', (t) => {
  assert.deepStrictEqual(VALID_TONES, ['polite', 'friendly', 'firm', 'apologetic', 'thank-you']);
});
