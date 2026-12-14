export const VALID_TONES = ['polite', 'friendly', 'firm', 'apologetic', 'thank-you'];

function greetingFor(tone) {
  const greetings = {
    polite: 'Dear [Name],',
    friendly: 'Hi [Name],',
    firm: '[Name],',
    apologetic: 'Dear [Name],',
    'thank-you': 'Dear [Name],'
  };
  return greetings[tone];
}

function closingFor(tone) {
  const closings = {
    polite: 'Please let me know if you have any questions.',
    friendly: 'Let me know if there is anything else I can do for you.',
    firm: 'I need a reply by [date] so we can keep things on schedule.',
    apologetic: 'I am sorry for the inconvenience, and I appreciate your patience.',
    'thank-you': 'Thank you again for your time and help.'
  };
  return closings[tone];
}

export function draftEmail({ to, subject, purpose, keyPoints = [], tone = 'polite', from }) {
  if (!to || !subject || !purpose) {
    throw new Error('to, subject, and purpose are required');
  }
  if (!VALID_TONES.includes(tone)) {
    throw new Error(`tone must be one of: ${VALID_TONES.join(', ')}`);
  }

  const lines = [];
  lines.push(`To: ${String(to).trim()}`);
  lines.push(`Subject: ${String(subject).trim()}`);
  if (from) lines.push(`From: ${String(from).trim()}`);
  lines.push('');

  lines.push(greetingFor(tone));
  lines.push('');

  lines.push(String(purpose).trim());
  lines.push('');

  keyPoints.forEach((point) => {
    const text = String(point).trim();
    if (text) lines.push(`- ${text}`);
  });
  if (keyPoints.length) lines.push('');

  lines.push(closingFor(tone));
  lines.push('');
  lines.push(from ? String(from).trim() : '[Your name]');

  return lines.join('\n');
}

const isMain = import.meta.url === `file://${process.argv[1]}`;
if (isMain) {
  console.log(draftEmail({
    to: 'schedules@riverclinic.example',
    subject: 'Request to trade Thursday evening shift',
    purpose: 'I am asking to trade my Thursday evening shift for a daytime shift next week.',
    keyPoints: [
      'I cannot work Thursday, May 14, because of a family commitment.',
      'I can work Saturday morning or Monday daytime instead.',
      'I already asked Morgan Patel to cover, and they said yes.'
    ],
    tone: 'polite',
    from: 'Jordan Lee, Registered Nurse'
  }));
}
