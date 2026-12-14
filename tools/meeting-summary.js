export function summarizeMeeting({ title, date, attendees = [], decisions = [], actionItems = [], nextSteps = '' }) {
  if (!title || !date) {
    throw new Error('title and date are required');
  }

  const lines = [];
  lines.push(`# Meeting summary: ${title}`);
  lines.push(`**Date:** ${String(date).trim()}`);
  lines.push('');

  const att = attendees.filter((a) => String(a).trim()).map((a) => String(a).trim());
  if (att.length) {
    lines.push('**Attendees:** ' + att.join(', '));
    lines.push('');
  }

  lines.push('## Decisions');
  if (decisions.length) {
    decisions.forEach((d) => {
      const text = String(d).trim();
      if (text) lines.push(`- ${text}`);
    });
  } else {
    lines.push('- None recorded.');
  }
  lines.push('');

  lines.push('## Action items');
  if (actionItems.length) {
    actionItems.forEach((item) => {
      const text = String(item).trim();
      if (text) lines.push(`- [ ] ${text}`);
    });
  } else {
    lines.push('- None recorded.');
  }
  lines.push('');

  const steps = String(nextSteps).trim();
  if (steps) {
    lines.push('## Next steps');
    lines.push(steps);
    lines.push('');
  }

  lines.push('---');
  lines.push('Created with the AI Task Automation Guide by Asdale Dynamics, LLC.');

  return lines.join('\n');
}

const isMain = import.meta.url === `file://${process.argv[1]}`;
if (isMain) {
  console.log(summarizeMeeting({
    title: 'Weekly clinic staff check-in',
    date: '2026-05-12',
    attendees: ['Jordan Lee (RN)', 'Morgan Patel (RN)', 'Sam Reyes (office manager)'],
    decisions: [
      'Switch the Thursday shift sign-up to a paper sheet at the nurses station.',
      'Order two more blood pressure cuffs from Medical Supply Co.'
    ],
    actionItems: [
      'Jordan: print the new shift sign-up sheet by Friday.',
      'Morgan: place the blood pressure cuff order.',
      'Sam: post the flu-clinic dates in the waiting room.'
    ],
    nextSteps: 'Next check-in is Tuesday, May 19, at 7:15 a.m. in the break room.'
  }));
}
