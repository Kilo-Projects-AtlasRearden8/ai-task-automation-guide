const TIME_PATTERN = /(\d{1,2}:\d{2}\s*(?:am|pm)?)/i;

export function parseReminderLine(line) {
  const text = String(line).trim();
  if (!text) {
    throw new Error('reminder line cannot be empty');
  }

  const match = text.match(TIME_PATTERN);
  let time = '';
  let task = text;

  if (match) {
    time = match[1];
    const before = text.slice(0, match.index).replace(/\s+(at|on)\s*$/i, '').trim();
    const after = text
      .slice(match.index + match[0].length)
      .replace(/^(at|on|from)\s+/i, '')
      .trim();
    task = [before, after].filter(Boolean).join(' ').trim() || 'reminder';
  }

  let repeats = '';
  const repeatMatch = task.match(/\b(every day|daily|weekly|every weekday|each morning|each evening)\b/i);
  if (repeatMatch) {
    repeats = repeatMatch[1];
  }

  return { task, time, repeats };
}

export function formatReminders(entries) {
  if (!Array.isArray(entries) || entries.length === 0) {
    throw new Error('entries must be a non-empty array');
  }

  const lines = [];
  lines.push('## Reminders');
  lines.push('');

  entries.forEach((entry, index) => {
    const { task, time, repeats } = parseReminderLine(String(entry));
    const number = index + 1;
    lines.push(`${number}. ${task}`);
    const details = [];
    if (time) details.push(`at ${time}`);
    if (repeats) details.push(`(${repeats})`);
    if (details.length) lines.push(`   ${details.join(' ')}`);
  });
  lines.push('');
  lines.push('Tip: set these in your phone\u2019s clock or reminder app, one entry per reminder.');
  lines.push('');

  return lines.join('\n');
}

const isMain = import.meta.url === `file://${process.argv[1]}`;
if (isMain) {
  console.log(formatReminders([
    'Take evening medication at 8:00pm every day',
    'Call the pharmacy at 10:00am on Tuesday',
    'Pick up groceries after work on Friday'
  ]));
}
