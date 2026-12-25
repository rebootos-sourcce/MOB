// Hands-free, the thinking part: which field to ask for and what a spoken sentence means. Fixed rules, no model.
const Q = (path, ask, yesno) => ({ path, ask, yesno: !!yesno });
const STEPS = {
  vision: () => [Q('c.intent', 'What is it for?'), Q('c.name', 'What do we call the campaign?'), Q('c.who', 'Who is it for?'), Q('c.dest', 'Where should it lead them?')],
  route: () => [Q('p.idea', 'What is the idea for this piece?')],
  idea: () => [Q('p.hook', 'What do you say in the first five seconds?'), Q('p.outline.0', 'Beat one. How do you set it up?'), Q('p.outline.1', 'Beat two. What do you show?'), Q('p.outline.2', 'Beat three. How do you land it?')],
  setup: () => ['Is the camera framed?', 'Is the mic picking you up?', 'Is the light on your face?', 'Is the outline where you can see it?'].map((t, i) => Q('p.setup.' + i, t, true)),
  package: () => [Q('p.titleA', 'What is title A?'), Q('p.titleB', 'What is title B?'), Q('p.descr', 'How would you describe it?')]
};
const CAMPAIGN = ['vision'];
export function questions(view, c, p) { return STEPS[view] && (CAMPAIGN.includes(view) ? c : p) ? STEPS[view]() : []; }
const read = (path, c, p) => path.split('.').slice(1).reduce((o, k) => o == null ? o : o[k], path[0] === 'c' ? c : p);
export function next(view, c, p, skipped) { return questions(view, c, p).find(q => !skipped.has(q.path) && !read(q.path, c, p)) || null; }

// Review is where pieces are approved, so "next" must not press that button for him.
export const mayAdvance = view => view !== 'review';

const bare = s => String(s || '').trim().replace(/[.!?,]+$/, '').trim();
const LANE = '(vision|arc|route|idea|setup|capture|edit|clips|package|images|schedule|review|publish|reply|learn|library|queue)';
const COMMANDS = [
  new RegExp('^(open|go to|show( me)?|take me to) (the )?' + LANE + '$', 'i'),
  new RegExp('^(send|kick|push|move) (it|this|that|the piece)? ?back (to |down to )?(the )?' + LANE + '\\b', 'i'),
  /^(skip|turn off|turn on|drop|add|without|use|with) (the )?(linkedin|youtube|tiktok|share link|clips|package|images|schedule|edit|captions|idea|capture|publish)$/i,
  /^(library|review|queue|run|take it from here|pause)$/i,
  /(you('ve| have)? got (it|this)|on your own|i trust you (with|on)|take (it|that) back|back to supervised|show me first|stop (posting|going|running) on your own)/i
];
// asking: a question is on the table, so anything that is not clearly a command is his answer.
export function parse(said, asking) {
  const text = bare(said), s = text.toLowerCase();
  const out = type => ({ type, text });
  if (!s) return out('unknown');
  if (/^(next|go|continue|go on|next step)$/.test(s)) return out('next');
  if (/^(back|go back)$/.test(s)) return out('back');
  if (/^(skip|skip it|skip that|pass)$/.test(s)) return out('skip');
  if (/^(change that|change it|redo that)$/.test(s)) return out('change');
  if (/^(stop listening|stop|be quiet)$/.test(s)) return out('stop');
  if (/^(start listening|listen|wake up)$/.test(s)) return out('start');
  if (/^(yes|yeah|yep|correct|confirm|do it|sure|ok|okay)$/.test(s)) return out('yes');
  if (/^(no|nope|not yet)$/.test(s)) return out('no');
  // Approving, posting and deleting take a press.
  if (/^(approve|publish|post|delete|remove|clear|start clean)( (it|this|that|the piece|all|everything))?$/.test(s)) return out('blocked');
  if (COMMANDS.some(r => r.test(s))) return out('command');
  if (asking) return out('answer');
  // With nothing asked, only a clear preference is kept as a rule. "Make" and "keep" are ordinary talk.
  if (/^(always|never|i like|i prefer|i don't like|i do not like)\b/.test(s)) return out('command');
  return out('unknown');
}
