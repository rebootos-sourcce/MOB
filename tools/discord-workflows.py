#!/usr/bin/env python3
"""The Discord steps, run rather than read. 16 October.

Four workflows hold Discord webhook addresses as GitHub secrets:

  deploy.yml          carries DISCORD_FEEDBACK_WEBHOOK to the Pages project
                      and posts one card to #latest after a live deploy
  discord-post.yml    one card to #milestones or #investors, by hand
  feedback-probe.yml  asks atuned.world/feedback once, and holds no secret
  whats-running-discord.yml
                      the approved "What is running" digest to #whats-running,
                      after a deploy of main succeeds or by hand (18 November),
                      with the card drawn beside it (3 December)

A webhook address is a bearer credential: whoever reads it can post into the
channel as the team. GitHub masks a secret in its logs, but a mask is a
substitution on output, and a value cut, encoded or split across two lines
gets past it, so the rule held here is that no script prints the value at all.
tools/workflow-lint.py walks the deploy job's steps in order and runs the
three that decide what is published, and it counts every other step as a
success without running it. So these scripts were run by nothing, and this
file runs them, under GitHub's own bash -e -o pipefail, against a stand in
curl and a stand in npx that record what they were handed, with a fake
address whose token is searched for in everything printed.

  D1  where a secret may appear: only as a whole env value, ${{ secrets.X }},
      and never inside a run script, so no expression is pasted into a shell
  D2  the two deploy steps run on main only, only on a publish, and #latest
      only after the production check passed
  D3  the feedback carry: unset, malformed, written, refused by Cloudflare
  D4  #latest: unset, malformed, posted, refused, unreachable, rolled back,
      and it ends 0 on every path, because the site is already live
  D5  the hand post: main only, its own channel's secret only, the length,
      an injected command that runs nothing, no mention that can ping
  D6  triggers: the probe and the hand post are hand start only, and the
      probe names no secret. The digest follows the deploy workflow on main
      and a hand start, and nothing else; its post job runs in the
      whats-running environment, which admits main only; every action it
      runs is pinned by full commit; both checkouts read the deployed commit
      and leave no credentials behind, the post job's one file only and the
      card job's the digest, the renderer and the two shell files it reads
  D7  the digest's deploy check: a push to main in this repository that
      succeeded, or a hand start from main, and nothing else; the commit and
      time it hands on come off the deploy run; the post job runs only when
      that check passed, and whatever became of the card
  D8  the digest's post: unset or malformed secret, a missing, empty or draft
      file, no front matter, a missing or empty section, text above the
      first section, a section that is not one of the three or is there
      twice, a dash, every term on the
      deny list in any case, spaced, squashed or split by a zero width space,
      the length counted in characters, a section longer than a field holds,
      Discord refusing; the exact payload posted, as one multipart call
      carrying the card and no fields when a real PNG is there, and one JSON
      call carrying the sections as fields with a warning when it is not or
      when what arrived is not a PNG, and an injected command that runs
      nothing and a mention that pings nobody. Every refusal fails the run
      with its own reason and posts nothing, with a card waiting or without.
      The renderer is held to the same digests by tests/whats-running-card.js
  D9  the card's walls (3 December): no step in the digest's workflow but
      the post step maps any secret, the browser is installed and the card
      drawn in a job with no environment that is not the post job, every
      step of the card's route continues on error, and the file the card
      job hands on is the file the post step looks for

    python3 tools/discord-workflows.py              one FAIL line per broken check
    python3 tools/discord-workflows.py --self-test  break each rule in memory and
                                                    prove the check fails on it
"""
import copy
import importlib.util
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WF = os.path.join(ROOT, '.github', 'workflows')

# The lint's own evaluator of GitHub's expression language, so an if: here is
# decided by the same code that decides the deploy job's.
_spec = importlib.util.spec_from_file_location('workflow_lint', os.path.join(ROOT, 'tools', 'workflow-lint.py'))
WL = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(WL)

TOKEN = 'gateTOKENnotARealOne_x9'
FAKE = 'https://discord.com/api/webhooks/123456789012345678/' + TOKEN
WRONG = 'https://discord.gg/' + TOKEN   # an invite pasted into the wrong box
HEAD_SHA = 'c' * 40                      # the tip of main, on a hand start
RUN_SHA = '0123456789abcdef0123456789abcdef01234567'   # the commit a deploy put live
RUN_DONE = '2026-11-18T09:03:10Z'
DIGEST = 'docs/WHATS-RUNNING.md'
# what the card job checks out: the digest, the renderer, and the two shell
# files the renderer takes the typeface and the wordmark from
CARD_FILES = [DIGEST, 'tools/whats-running-card.js', 'atuned_src/shell/head.html', 'atuned_src/shell/body.html']
CARD = 'whats-running.png'
# a stand in card: the eight bytes every PNG opens with, then filler, because
# the post step reads the signature and the size and never decodes the image
PNG = b'\x89PNG\r\n\x1a\n' + b'\x00' * 120
NOT_PNG = b'GIF89a' + b'\x00' * 120
COLOUR = 8304852   # the wordmark's sky blue, 7EB8D4
# the words the digest may never carry, as the owner's privacy check named
# them. Held here as the specification: the workflow keeps the list it
# matches, in one place, and this proves every one of these is on it.
MUST_DENY = ('need you', 'ruled', 'Reboot-OS', 'Rapid Release', 'Mysterium',
             'billing', 'Stripe', 'secret', 'token', 'password')
# the spellings a term reaches a digest in, beside the one on the list. Each
# of the last three posted past a match as written, measured 18 November:
# "Reboot OS" and "rebootos" are how the repository itself spells the app far
# more often than Reboot-OS, and a zero width space hides a gap from the eye.
def spellings(t):
    squashed = re.sub(r'[^a-z0-9]', '', t.lower())
    return list(dict.fromkeys((t, t.upper(), t.replace('-', ' '), squashed, t[0] + '\u200b' + t[1:])))

WHICH_ENV = {
    'EVENT': '${{ github.event_name }}',
    'RUN_CONCLUSION': '${{ github.event.workflow_run.conclusion }}',
    'RUN_EVENT': '${{ github.event.workflow_run.event }}',
    'RUN_BRANCH': '${{ github.event.workflow_run.head_branch }}',
    'RUN_REPO': '${{ github.event.workflow_run.head_repository.full_name }}',
    'RUN_SHA': '${{ github.event.workflow_run.head_sha }}',
    'RUN_DONE': '${{ github.event.workflow_run.updated_at }}',
}
SECRET_ENV = re.compile(r'^\$\{\{\s*secrets\.([A-Z0-9_]+)\s*\}\}$')

CURL = r'''#!/bin/bash
# the stand in for curl: record the address and the body, answer as told.
# A form (-F, 3 December) records payload_json as the body, read from the
# file a "<" or "@" names, and every other part that names a file as one line
# of name, filename, size and whether it opens with the PNG signature.
data=""; url=""; prev=""; form=0
n=$(ls "$STUB"/curl.*.url 2>/dev/null | wc -l)
: > "$STUB/curl.$n.files"
for a in "$@"; do
  if [ "$prev" = "--data" ]; then data="$a"; fi
  if [ "$prev" = "-F" ] || [ "$prev" = "--form" ]; then
    form=1; name="${a%%=*}"; v="${a#*=}"; src="${v%%;*}"
    if [ "$name" = payload_json ]; then
      case "$src" in '<'*|'@'*) data="@${src:1}" ;; *) data="$src" ;; esac
    else
      case "$src" in
        '@'*) fn="$(printf '%s' "$v" | sed -n 's/.*;filename=\([^;]*\).*/\1/p')"
              magic="$(LC_ALL=C od -An -tx1 -N8 "${src:1}" | tr -d ' \n')"
              printf '%s\t%s\t%s\t%s\n' "$name" "${fn:-$(basename "${src:1}")}" "$(wc -c < "${src:1}" | tr -d ' ')" \
                "$([ "$magic" = 89504e470d0a1a0a ] && echo png || echo other)" >> "$STUB/curl.$n.files" ;;
      esac
    fi
  fi
  prev="$a"; url="$a"
done
printf '%s' "$form" > "$STUB/curl.$n.form"
printf '%s' "$url" > "$STUB/curl.$n.url"
case "$data" in @*) cp "${data#@}" "$STUB/curl.$n.body" ;; *) printf '%s' "$data" > "$STUB/curl.$n.body" ;; esac
if [ -n "$STUB_CURL_EXIT" ]; then echo "curl: (7) Failed to connect" >&2; exit "$STUB_CURL_EXIT"; fi
printf '%s' "${STUB_CODE:-204}"
'''
NPX = r'''#!/bin/bash
# the stand in for npx: record the arguments and what came on stdin. Told to
# fail, it prints the value back, as a careless tool might, so the step has
# to keep it out of the log itself.
printf '%s\n' "$*" > "$STUB/npx.args"
cat > "$STUB/npx.stdin"
if [ -n "$STUB_NPX_FAIL" ]; then echo "X [ERROR] A request to the Cloudflare API failed. value was $(cat "$STUB/npx.stdin")" >&2; exit 1; fi
echo "Success! Uploaded secret"
'''


def load(name):
    import yaml
    with open(os.path.join(WF, name)) as f:
        return yaml.safe_load(f)


def strings(v, where=''):
    if isinstance(v, dict):
        for k, x in v.items():
            yield from strings(x, where + '.' + str(k))
    elif isinstance(v, list):
        for i, x in enumerate(v):
            yield from strings(x, where + '[%d]' % i)
    elif isinstance(v, str):
        yield where, v


def find_step(job, secret):
    """the one step whose env maps this secret, by identity and never by place"""
    hits = [s for s in (job.get('steps') or []) if any(
        SECRET_ENV.match(str(v or '').strip()) and SECRET_ENV.match(str(v).strip()).group(1) == secret
        for v in (s.get('env') or {}).values())]
    return hits[0] if len(hits) == 1 else None


class Ran:
    def __init__(self, code, out, calls, stub, made, outputs=None):
        self.code, self.out, self.calls, self.made = code, out, calls, made
        self.outputs = outputs or {}
        self.npx = None
        if os.path.exists(os.path.join(stub, 'npx.args')):
            self.npx = (open(os.path.join(stub, 'npx.args')).read().strip(),
                        open(os.path.join(stub, 'npx.stdin')).read())


def run(step, values, stub_env=None, ref='refs/heads/main', repo=None, files=None, temp=None):
    """the step's script, under GitHub's bash, with its env filled in from values"""
    d = tempfile.mkdtemp(prefix='dw-')
    try:
        stub, bin_, work = os.path.join(d, 'stub'), os.path.join(d, 'bin'), repo or os.path.join(d, 'work')
        for p in (stub, bin_, work):
            os.makedirs(p, exist_ok=True)
        for name, body in (('curl', CURL), ('npx', NPX)):
            with open(os.path.join(bin_, name), 'w') as f:
                f.write(body)
            os.chmod(os.path.join(bin_, name), 0o755)
        for name, body in (files or {}).items():
            os.makedirs(os.path.dirname(os.path.join(work, name)), exist_ok=True)
            with open(os.path.join(work, name), 'w') as f:
                f.write(body)
        # what an earlier job left in the runner's temp, the card above all
        for name, data in (temp or {}).items():
            with open(os.path.join(d, name), 'wb') as f:
                f.write(data)
        out_file = os.path.join(d, 'github_output')
        open(out_file, 'w').close()
        env = {'PATH': bin_ + ':' + os.environ.get('PATH', ''), 'HOME': d, 'STUB': stub,
               'RUNNER_TEMP': d, 'GITHUB_REF': ref, 'GITHUB_SERVER_URL': 'https://github.com',
               'GITHUB_REPOSITORY': 'o/r', 'GITHUB_RUN_ID': '42', 'GITHUB_SHA': HEAD_SHA,
               'GITHUB_OUTPUT': out_file}
        for k, v in (step.get('env') or {}).items():
            m = SECRET_ENV.match(str(v or '').strip())
            key = m.group(1) if m else k
            # a plain value in env: is what the runner hands the script, so it
            # is the default here too. The digest's deny list is one, and
            # blanking it, as every value was blanked before, tested a step
            # with no deny list at all.
            plain_ = '' if (m or '${{' in str(v)) else ('' if v is None else str(v))
            env[k] = values.get(key, values.get(k, plain_))
        env.update(stub_env or {})
        mark = os.path.join(d, 'PWNED')
        env['PWNED'] = mark
        p = subprocess.run(['bash', '--noprofile', '--norc', '-eo', 'pipefail', '-c', step['run']],
                           env=env, cwd=work, capture_output=True, text=True, timeout=60)
        calls = []
        i = 0
        while os.path.exists(os.path.join(stub, 'curl.%d.url' % i)):
            body = open(os.path.join(stub, 'curl.%d.body' % i)).read()
            try:
                body = json.loads(body)
            except ValueError:
                pass
            parts = [l.split('\t') for l in open(os.path.join(stub, 'curl.%d.files' % i)).read().splitlines()]
            calls.append({'url': open(os.path.join(stub, 'curl.%d.url' % i)).read(), 'body': body,
                          'form': open(os.path.join(stub, 'curl.%d.form' % i)).read() == '1',
                          'files': [{'name': p[0], 'filename': p[1], 'size': int(p[2]), 'png': p[3] == 'png'} for p in parts]})
            i += 1
        outputs = {}
        for line in open(out_file).read().splitlines():
            if '=' in line:
                k, v = line.split('=', 1)
                outputs[k] = v
        return Ran(p.returncode, p.stdout + p.stderr, calls, stub, os.path.exists(mark), outputs)
    finally:
        shutil.rmtree(d, ignore_errors=True)


def git_repo(subject, body='', stamp='v9 abc1234 2026-10-16 09:00'):
    d = tempfile.mkdtemp(prefix='dw-repo-')
    g = lambda *a: subprocess.run(['git', '-C', d] + list(a), check=True, capture_output=True,
                                  env=dict(os.environ, GIT_AUTHOR_NAME='g', GIT_AUTHOR_EMAIL='g@x',
                                           GIT_COMMITTER_NAME='g', GIT_COMMITTER_EMAIL='g@x'))
    g('init', '-q')
    with open(os.path.join(d, 'source.html'), 'w') as f:
        f.write('<!doctype html>\n<html lang="en" data-build="%s"><head>' % stamp if stamp else '<html>')
    g('add', '.')
    g('commit', '-q', '-m', subject + ('\n\n' + body if body else ''))
    return d


class Check:
    def __init__(self, docs):
        self.docs, self.fails, self.passed = docs, [], 0

    def ok(self, cond, msg):
        if cond:
            self.passed += 1
        else:
            self.fails.append(msg)
        return cond

    def quiet(self, r, where):
        self.ok(TOKEN not in r.out, '%s printed the webhook address (or its token): %s' % (where, r.out.strip()[:200].replace(TOKEN, '<TOKEN>')))

    # D1 ------------------------------------------------------------------
    def d1(self):
        for name, doc in self.docs.items():
            for where, s in strings(doc):
                if 'secrets.DISCORD' not in s:
                    continue
                self.ok(re.search(r'\.env\.[A-Z0-9_]+$', where) and SECRET_ENV.match(s.strip()),
                        'D1 %s%s holds a Discord secret as %r. A Discord secret may only be a whole env value, ${{ secrets.NAME }}, never part of a script.' % (name, where, s.strip()[:80]))

    # D2 ------------------------------------------------------------------
    def d2(self, put, latest):
        def go(step, ref, publish=True, ok=True, rollback=''):
            ctx = {'github': {'event_name': 'workflow_dispatch' if rollback else 'push', 'ref': ref, 'repository': 'o/r'},
                   'inputs': {'rollback_ref': rollback}, 'env': {}, 'secrets': {}, 'vars': {}, 'needs': {},
                   'steps': {'order': {'outputs': {'publish': 'true' if publish else 'false'}}},
                   'matrix': {}, 'job': {}, 'strategy': {}, 'runner': {}}
            try:
                return WL.condition(step.get('if'), WL.Env(ctx, {'cancelled': False, 'needs_ok': ok, 'needs_failed': not ok}))
            except WL.ExprError as e:
                return 'error: %s' % e
        for label, step in (('the feedback carry', put), ('the #latest card', latest)):
            self.ok(go(step, WL.MAIN) is True, 'D2 %s does not run on a publish from main (%r).' % (label, go(step, WL.MAIN)))
            self.ok(go(step, WL.MAIN, rollback=WL.ROLLBACK) is True, 'D2 %s does not run on a rollback from main.' % label)
            self.ok(go(step, WL.BRANCH) is False, 'D2 %s runs on %s. It runs on main only.' % (label, WL.BRANCH))
            self.ok(go(step, WL.BRANCH, rollback=WL.ROLLBACK) is False, 'D2 %s runs on a rollback dispatched from a branch.' % label)
            self.ok(go(step, WL.MAIN, publish=False) is False, 'D2 %s runs when the order check said a newer commit will publish.' % label)
            self.ok(go(step, WL.MAIN, ok=False) is False, 'D2 %s runs after an earlier step failed.' % label)
        steps = self.docs['deploy.yml']['jobs']['deploy']['steps']
        ix = lambda s: next(i for i, x in enumerate(steps) if x is s)
        dep = [i for i, s in enumerate(steps) if 'wrangler pages deploy' in str(s.get('run', ''))]
        conf = [i for i, s in enumerate(steps) if 'pages/projects/atuned/deployments' in str(s.get('run', '')) and dep and i > dep[0]]
        self.ok(dep and ix(put) < dep[0], 'D2 the feedback carry runs after the upload, so the deployment it publishes never sees the new value.')
        self.ok(conf and ix(latest) > conf[0], 'D2 the #latest card is not after the production check, so it can say live before Cloudflare does.')
        for label, step in (('the feedback carry', put), ('the #latest card', latest)):
            coe = step.get('continue-on-error', False)
            self.ok(coe is False, 'D2 %s has continue-on-error, which tools/workflow-lint.py refuses; the script must end 0 itself.' % label)

    # D3 ------------------------------------------------------------------
    def d3(self, put):
        w = 'D3 the feedback carry'
        r = run(put, {})
        self.ok(r.code == 0 and r.npx is None and '::notice::' in r.out, '%s, with the GitHub secret unset, exits %d and %s; it must say so in a notice, write nothing and end 0.' % (w, r.code, 'calls wrangler' if r.npx else 'writes nothing'))
        r = run(put, {'DISCORD_FEEDBACK_WEBHOOK': WRONG})
        self.ok(r.code == 0 and r.npx is None and '::warning::' in r.out, '%s, with an invite link in the secret, exits %d%s; it must warn, write nothing and end 0.' % (w, r.code, ' and writes it' if r.npx else ''))
        self.quiet(r, w + ' with a malformed secret')
        r = run(put, {'DISCORD_FEEDBACK_WEBHOOK': FAKE, 'CLOUDFLARE_API_TOKEN': 't', 'CLOUDFLARE_ACCOUNT_ID': 'a'})
        self.ok(r.code == 0 and r.npx == ('wrangler pages secret put DISCORD_FEEDBACK_WEBHOOK --project-name=atuned', FAKE),
                '%s does not hand the value to wrangler pages secret put DISCORD_FEEDBACK_WEBHOOK --project-name=atuned on stdin, exactly: %r' % (w, r.npx and (r.npx[0], r.npx[1].replace(TOKEN, '<TOKEN>'))))
        self.quiet(r, w + ' on a write')
        r = run(put, {'DISCORD_FEEDBACK_WEBHOOK': FAKE}, {'STUB_NPX_FAIL': '1'})
        self.ok(r.code == 0 and '::warning::' in r.out, '%s, when Cloudflare refuses, exits %d; it must warn and end 0, because the site still publishes.' % (w, r.code))
        self.quiet(r, w + ' when wrangler fails and prints the value back')

    # D4 ------------------------------------------------------------------
    def d4(self, latest):
        w = 'D4 the #latest card'
        subject = 'Ship the release timer @everyone $(touch "$PWNED") `touch "$PWNED"`'
        repo = git_repo(subject, body='the pull request body, which never travels')
        try:
            r = run(latest, {}, repo=repo)
            self.ok(r.code == 0 and not r.calls and '::notice::' in r.out, '%s, unset, exits %d with %d posts; it must say so and end 0.' % (w, r.code, len(r.calls)))
            r = run(latest, {'DISCORD_WEBHOOK_LATEST': WRONG}, repo=repo)
            self.ok(r.code == 0 and not r.calls and '::warning::' in r.out, '%s, malformed, exits %d with %d posts; it must warn and end 0.' % (w, r.code, len(r.calls)))
            self.quiet(r, w + ' with a malformed secret')
            r = run(latest, {'DISCORD_WEBHOOK_LATEST': FAKE}, repo=repo)
            card = (r.calls[0]['body'] if r.calls and isinstance(r.calls[0]['body'], dict) else {})
            e = (card.get('embeds') or [{}])[0]
            sha = subprocess.run(['git', '-C', repo, 'rev-parse', 'HEAD'], capture_output=True, text=True).stdout.strip()
            self.ok(r.code == 0 and len(r.calls) == 1 and r.calls[0]['url'] == FAKE, '%s does not post once to the secret\'s address (exit %d, %d posts).' % (w, r.code, len(r.calls)))
            self.ok(card.get('allowed_mentions') == {'parse': []}, '%s lets a mention ping: allowed_mentions is %r.' % (w, card.get('allowed_mentions')))
            self.ok(e.get('title') == 'Live on atuned.world' and e.get('description') == subject and not r.made,
                    '%s does not carry the commit line exactly as written, or ran what was in it: %r, ran %s.' % (w, e.get('description'), r.made))
            self.ok('pull request body' not in json.dumps(card), '%s carries the commit body; it carries the first line only.' % w)
            f = {x.get('name'): x.get('value') for x in e.get('fields') or []}
            self.ok(f.get('Commit') == sha[:7] and f.get('Build') == 'v9 abc1234 2026-10-16 09:00' and e.get('url') == 'https://github.com/o/r/actions/runs/42',
                    '%s does not carry the short sha, the build stamp and the run link: %r %r.' % (w, f, e.get('url')))
            self.quiet(r, w + ' on a post')
            r = run(latest, {'DISCORD_WEBHOOK_LATEST': FAKE, 'ROLLBACK': 'f' * 40}, repo=repo)
            e = ((r.calls[0]['body'].get('embeds') or [{}])[0] if r.calls and isinstance(r.calls[0]['body'], dict) else {})
            self.ok(e.get('title') == 'Rolled back on atuned.world', '%s on a rollback is titled %r; it must say rolled back.' % (w, e.get('title')))
            for label, stub in (('Discord refuses', {'STUB_CODE': '500'}), ('Discord cannot be reached', {'STUB_CURL_EXIT': '7'}),
                                ('Discord rate limits', {'STUB_CODE': '429'})):
                r = run(latest, {'DISCORD_WEBHOOK_LATEST': FAKE}, stub, repo=repo)
                self.ok(r.code == 0 and '::notice::' in r.out, '%s, when %s, exits %d; the site is already live, so it must say so in a notice and end 0.' % (w, label, r.code))
                self.quiet(r, '%s when %s' % (w, label))
        finally:
            shutil.rmtree(repo, ignore_errors=True)
        repo = git_repo('no stamp in this one', stamp='')
        try:
            r = run(latest, {'DISCORD_WEBHOOK_LATEST': FAKE}, repo=repo)
            self.ok(r.code == 0 and len(r.calls) == 1, '%s, with no build stamp in source.html, exits %d; a missing stamp must not stop the card or the job.' % (w, r.code))
        finally:
            shutil.rmtree(repo, ignore_errors=True)

    # D5 ------------------------------------------------------------------
    def d5(self, post):
        w = 'D5 the hand post'
        both = {'DISCORD_WEBHOOK_MILESTONES': FAKE, 'DISCORD_WEBHOOK_INVESTORS': FAKE.replace('123456789012345678', '987654321098765432')}
        msg = 'Ten people finished the tutorial @everyone <@&1> $(touch "$PWNED") `touch "$PWNED"` ${HOME}'
        r = run(post, dict(both, CHANNEL='milestones', MESSAGE=msg))
        card = (r.calls[0]['body'] if r.calls and isinstance(r.calls[0]['body'], dict) else {})
        e = (card.get('embeds') or [{}])[0]
        self.ok(r.code == 0 and len(r.calls) == 1 and r.calls[0]['url'] == FAKE, '%s to milestones does not post once to DISCORD_WEBHOOK_MILESTONES (exit %d, %d posts): %s' % (w, r.code, len(r.calls), r.out.strip()[-160:]))
        self.ok(e.get('description') == msg and not r.made, '%s does not carry the message exactly as written, or ran what was in it: %r, ran %s.' % (w, e.get('description'), r.made))
        self.ok(card.get('allowed_mentions') == {'parse': []}, '%s lets a mention ping: allowed_mentions is %r.' % (w, card.get('allowed_mentions')))
        self.ok(e.get('title') == 'Milestone' and (e.get('footer') or {}).get('text') == 'posted by hand from GitHub Actions',
                '%s card has title %r and footer %r.' % (w, e.get('title'), e.get('footer')))
        self.quiet(r, w + ' on a post')
        r = run(post, dict(both, CHANNEL='investors', MESSAGE='Q4 update'))
        self.ok(r.code == 0 and len(r.calls) == 1 and r.calls[0]['url'] == both['DISCORD_WEBHOOK_INVESTORS']
                and (r.calls[0]['body'].get('embeds') or [{}])[0].get('title') == 'Investor update',
                '%s to investors does not post once to DISCORD_WEBHOOK_INVESTORS as an investor update.' % w)
        r = run(post, {'DISCORD_WEBHOOK_MILESTONES': FAKE, 'CHANNEL': 'investors', 'MESSAGE': 'Q4 update'})
        self.ok(r.code != 0 and not r.calls, '%s to investors with only the milestones secret set %s; an unset channel must post nowhere and fail.' % (w, 'posts to %s' % r.calls[0]['url'].replace(TOKEN, '<TOKEN>') if r.calls else 'reads green'))
        r = run(post, dict(both, CHANNEL='milestones', MESSAGE='from a branch'), ref=WL.BRANCH)
        self.ok(r.code != 0 and not r.calls, '%s started on a branch %s; it runs from main only.' % (w, 'posts' if r.calls else 'reads green'))
        for label, m in (('an empty message', '   '), ('a message of 1801 characters', 'a' * 1801)):
            r = run(post, dict(both, CHANNEL='milestones', MESSAGE=m))
            self.ok(r.code != 0 and not r.calls, '%s with %s %s; it must refuse and post nothing.' % (w, label, 'posts' if r.calls else 'reads green'))
        r = run(post, dict(both, CHANNEL='milestones', MESSAGE='\u00fc' * 1800))
        self.ok(r.code == 0 and len(r.calls) == 1, '%s refuses 1800 characters, counted as characters and not bytes (exit %d).' % (w, r.code))
        r = run(post, {'DISCORD_WEBHOOK_MILESTONES': WRONG, 'CHANNEL': 'milestones', 'MESSAGE': 'x'})
        self.ok(r.code != 0 and not r.calls, '%s with an invite link in the secret %s; it must refuse and post nothing.' % (w, 'posts' if r.calls else 'reads green'))
        self.quiet(r, w + ' with a malformed secret')
        r = run(post, dict(both, CHANNEL='milestones', MESSAGE='x'), {'STUB_CODE': '500'})
        self.ok(r.code != 0, '%s reads green when Discord refuses; a hand post that did not land must fail.' % w)
        self.quiet(r, w + ' when Discord refuses')

    # D6 ------------------------------------------------------------------
    def d6(self):
        for name in ('discord-post.yml', 'feedback-probe.yml'):
            on = WL.triggers(self.docs[name])
            self.ok(list(on) == ['workflow_dispatch'], 'D6 %s is triggered by %s; it is hand start only.' % (name, sorted(on)))
        self.ok(not any('secrets.' in s for _, s in strings(self.docs['feedback-probe.yml'])), 'D6 feedback-probe.yml reads a secret; it asks the live site what any visitor could.')
        doc = self.docs['whats-running-discord.yml']
        on = WL.triggers(doc)
        self.ok(sorted(on) == ['workflow_dispatch', 'workflow_run'],
                'D6 whats-running-discord.yml is triggered by %s; it follows the deploy workflow and a hand start, and nothing else.' % sorted(on))
        wr = on.get('workflow_run') or {}
        deploy_name = self.docs['deploy.yml'].get('name')
        self.ok(WL.as_list(wr.get('workflows')) == [deploy_name] and WL.as_list(wr.get('types')) == ['completed']
                and WL.as_list(wr.get('branches')) == ['main'],
                'D6 whats-running-discord.yml follows %r, types %r, branches %r; it follows the workflow named %r, completed, on main.'
                % (wr.get('workflows'), wr.get('types'), wr.get('branches'), deploy_name))
        self.ok(doc.get('permissions') == {'contents': 'read'},
                'D6 whats-running-discord.yml asks for permissions %r; it reads one file and needs contents: read only.' % doc.get('permissions'))
        job = (doc.get('jobs') or {}).get('post') or {}
        env_ = job.get('environment')
        env_ = env_.get('name') if isinstance(env_, dict) else env_
        self.ok(env_ == 'whats-running',
                'D6 whats-running-discord.yml\'s post job runs in environment %r; it runs in whats-running, whose secret only main may read, because the main only check in this file is in a file any branch can rewrite.' % env_)
        jobs = doc.get('jobs') or {}
        uses = [str(x.get('uses')) for j in jobs.values() for x in (j.get('steps') or []) if 'uses' in x]
        self.ok(uses and all(re.match(r'^[a-z0-9_.-]+/[a-z0-9_.-]+@[0-9a-f]{40}$', u) for u in uses),
                'D6 whats-running-discord.yml uses %r; every action it runs, in a workflow that holds a webhook secret, is pinned by full commit sha, because a tag can be moved.' % uses)
        # the post job reads the one file it posts; the card job reads that
        # file and what draws it. Both at the commit the deploy check named.
        for jn, want in (('post', [DIGEST]), ('card', CARD_FILES)):
            co = [x for x in ((jobs.get(jn) or {}).get('steps') or []) if str(x.get('uses', '')).startswith('actions/checkout')]
            w = (co[0].get('with') or {}) if len(co) == 1 else {}
            got = str(w.get('sparse-checkout', '')).split()
            self.ok(len(co) == 1 and ' '.join(str(w.get('ref', '')).split()) == '${{ needs.which.outputs.sha }}'
                    and w.get('persist-credentials') is False and sorted(got) == sorted(want),
                    'D6 whats-running-discord.yml\'s %s job checks out %r; it checks out %s only, at the commit the deploy check named, with persist-credentials false.' % (jn, w, ', '.join(want)))

    # D7 ------------------------------------------------------------------
    def d7(self, which):
        w = 'D7 the digest\'s deploy check'
        env = {k: ' '.join(str(v).split()) for k, v in (which.get('env') or {}).items()}
        self.ok(env == WHICH_ENV, '%s reads %r; it reads the deploy run\'s own conclusion, event, branch, repository, commit and time, by these names: %r.' % (w, env, WHICH_ENV))
        good = {'EVENT': 'workflow_run', 'RUN_CONCLUSION': 'success', 'RUN_EVENT': 'push', 'RUN_BRANCH': 'main',
                'RUN_REPO': 'o/r', 'RUN_SHA': RUN_SHA, 'RUN_DONE': RUN_DONE}
        r = run(which, good)
        self.ok(r.code == 0 and r.outputs == {'sha': RUN_SHA, 'when': RUN_DONE, 'how': 'deployed'},
                '%s after a deploy of main that succeeded exits %d with %r; it hands on the deployed commit and time.' % (w, r.code, r.outputs))
        refusals = (
            ('the deploy run failed', dict(good, RUN_CONCLUSION='failure'), 'not success'),
            ('the deploy run was cancelled', dict(good, RUN_CONCLUSION='cancelled'), 'not success'),
            ('the deploy run has no result', dict(good, RUN_CONCLUSION=''), 'not success'),
            ('the deploy was a pull request from a branch called main', dict(good, RUN_EVENT='pull_request'), 'not a push to main'),
            ('the deploy ran on another branch', dict(good, RUN_BRANCH='claude/x'), 'not a push to main'),
            ('the run came from a fork whose branch is called main', dict(good, RUN_REPO='someone/fork'), 'not a push to main'),
            ('the deploy was a rollback started by hand', dict(good, RUN_EVENT='workflow_dispatch'), 'not a push to main'),
            ('the commit is not a full sha', dict(good, RUN_SHA='0123456'), 'full commit'),
            ('the time is not a time', dict(good, RUN_DONE='yesterday'), 'full commit'),
            ('it was started by a push', dict(good, EVENT='push'), 'does not post for'),
        )
        for label, vals, why in refusals:
            r = run(which, vals)
            self.ok(r.code != 0 and not r.outputs and why in r.out,
                    '%s, when %s, exits %d with %r and says %r; it must fail, hand on nothing and say %r.' % (w, label, r.code, r.outputs, r.out.strip()[-140:], why))
        r = run(which, {'EVENT': 'workflow_dispatch'})
        self.ok(r.code == 0 and r.outputs.get('sha') == HEAD_SHA and r.outputs.get('how') == 'posted by hand'
                and re.match(r'^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$', r.outputs.get('when', '')),
                '%s on a hand start from main exits %d with %r; it hands on main\'s commit, the time now and posted by hand.' % (w, r.code, r.outputs))
        r = run(which, {'EVENT': 'workflow_dispatch'}, ref=WL.BRANCH)
        self.ok(r.code != 0 and not r.outputs and 'Start this from main' in r.out,
                '%s on a hand start from a branch exits %d with %r; it runs from main only.' % (w, r.code, r.outputs))
        # 3 December: the check is its own job, so what stops the post is no
        # longer a failed step above it but the post job's own needs and if.
        # Decided by the lint's own evaluator, the way GitHub decides it.
        jobs = self.docs['whats-running-discord.yml'].get('jobs') or {}
        post, card = jobs.get('post') or {}, jobs.get('card') or {}
        self.ok(sorted(WL.needs_of(post)) == ['card', 'which'] and WL.needs_of(card) == ['which'],
                '%s: the post job needs %r and the card job %r; the post needs which and card, the card needs which.' % (w, WL.needs_of(post), WL.needs_of(card)))

        def runs(which_r, card_r):
            nres = {'which': which_r, 'card': card_r}
            st = {'cancelled': False, 'needs_ok': all(x == 'success' for x in nres.values()),
                  'needs_failed': any(x == 'failure' for x in nres.values())}
            ctx = {'github': {'event_name': 'workflow_run', 'ref': WL.MAIN, 'repository': 'o/r'}, 'inputs': {}, 'vars': {},
                   'needs': {n: {'result': x, 'outputs': {}} for n, x in nres.items()}}
            try:
                return WL.condition(post.get('if'), WL.Env(ctx, st))
            except WL.ExprError as e:
                return 'error: %s' % e
        for which_r, card_r, want in (('success', 'success', True), ('success', 'failure', True),
                                      ('failure', 'skipped', False), ('skipped', 'skipped', False)):
            got = runs(which_r, card_r)
            self.ok(got is want, '%s: the post job %s when the deploy check is %s and the card is %s; it posts only after a check that passed, whatever became of the card.'
                    % (w, 'runs' if got is True else 'does not run (%r)' % got, which_r, card_r))

    # D8 ------------------------------------------------------------------
    @staticmethod
    def digest(body, status='approved'):
        return ('---\nstatus: %s\n---\n' % status if status is not None else '') + body

    @staticmethod
    def rendered(body):
        lines = body.strip('\n').split('\n')
        return '\n'.join('**%s**' % l[3:] if l.startswith('## ') else l for l in lines)

    @staticmethod
    def fields(body):
        """the embed fields the post step must build: one per section, its
        heading the name and its lines the value, trimmed at both ends"""
        out = []
        for l in body.strip('\n').split('\n'):
            if l.startswith('## '):
                out.append({'name': l[3:], 'lines': []})
            elif out:
                out[-1]['lines'].append(l)
        return [{'name': f['name'], 'value': '\n'.join(f['lines']).strip()} for f in out]

    def d8(self, post):
        w = 'D8 the digest\'s post'
        body = ('## Live now\nA fictional instrument, live at https://example.test\n\n'
                '## Being built\n- A new week view.\n\n## Next\n- A menu on top.\n')
        vals = {'DISCORD_WEBHOOK_RUNNING': FAKE, 'SHA': RUN_SHA, 'WHEN': RUN_DONE, 'HOW': 'deployed'}

        def go(text, v=None, stub=None, name=DIGEST, card=None):
            return run(post, dict(vals, **(v or {})), stub, files=({name: text} if text is not None else None),
                       temp=({CARD: card} if card is not None else None))

        # with the card the embed is title, link, picture and build line and
        # nothing else, because Discord draws fields above the image and the
        # post opened on the digest as text (3 December). Without it, fields.
        def want(b, image=False, foot='build 0123456, deployed 2026-11-18 09:03 UTC'):
            e = {'title': 'What is running', 'url': 'https://atuned.world', 'color': COLOUR,
                 'footer': {'text': foot}}
            if image:
                e['image'] = {'url': 'attachment://' + CARD}
            else:
                e['fields'] = self.fields(b)
            return {'username': 'Atuned', 'allowed_mentions': {'parse': []}, 'embeds': [e]}

        def body_of(r):
            return r.calls[0]['body'] if len(r.calls) == 1 and isinstance(r.calls[0]['body'], dict) else None

        # no card: one JSON call, the fields and no image, and a warning that
        # says the picture is missing, because a text only post reads as a
        # whole one to anybody who has not seen the card
        r = go(self.digest(body))
        got = body_of(r)
        self.ok(r.code == 0 and len(r.calls) == 1 and r.calls[0]['url'] == FAKE and not r.calls[0]['form']
                and got == want(body) and '::warning::' in r.out and 'text only' in r.out,
                '%s of an approved digest with no card exits %d with %d posts; it must post once as JSON, exactly %s, with a warning, and posted %s (%s).'
                % (w, r.code, len(r.calls), json.dumps(want(body)), json.dumps(got), 'a form' if r.calls and r.calls[0]['form'] else 'json'))
        self.quiet(r, w + ' on a post')
        # a card: one multipart call, the same payload naming the attachment,
        # and the picture as files[0] under the name the embed points at
        r = go(self.digest(body), card=PNG)
        got = body_of(r)
        files = r.calls[0]['files'] if len(r.calls) == 1 else None
        self.ok(r.code == 0 and len(r.calls) == 1 and r.calls[0]['url'] == FAKE and r.calls[0]['form']
                and got == want(body, image=True)
                and files == [{'name': 'files[0]', 'filename': CARD, 'size': len(PNG), 'png': True}]
                and '::warning::' not in r.out,
                '%s of an approved digest with a card exits %d with %d posts; it must post once as a form with payload_json %s and files[0] %s, and posted %s with %r.'
                % (w, r.code, len(r.calls), json.dumps(want(body, image=True)), CARD, json.dumps(got), files))
        self.quiet(r, w + ' on a post with the card')
        # what arrived under the card's name is not a PNG, or is nothing
        for label, data in (('a GIF', NOT_PNG), ('an empty file', b'')):
            r = go(self.digest(body), card=data)
            got = body_of(r)
            self.ok(r.code == 0 and len(r.calls) == 1 and not r.calls[0]['form'] and not r.calls[0]['files']
                    and got == want(body) and '::warning::' in r.out,
                    '%s with %s where the card should be exits %d with %d posts; it must leave it behind, post the text as JSON once and warn, and posted %s%s.'
                    % (w, label, r.code, len(r.calls), json.dumps(got), ' with a file attached' if r.calls and r.calls[0]['files'] else ''))
        r = go(self.digest(body), {'HOW': 'posted by hand', 'SHA': HEAD_SHA}, card=PNG)
        foot = ((r.calls[0]['body'].get('embeds') or [{}])[0].get('footer') or {}).get('text') if r.calls else None
        self.ok(r.code == 0 and foot == 'build ccccccc, posted by hand 2026-11-18 09:03 UTC',
                '%s by hand carries the footer %r.' % (w, foot))

        inj = body.replace('A new week view.', 'Ten @everyone <@&1> $(touch "$PWNED") `touch "$PWNED"` ${HOME} \\ "quoted"')
        # injected text: as written in the fields without the card; with the
        # card it is on the picture alone, and the payload is exactly the
        # four keys, so nothing of it reaches Discord as text
        for card in (None, PNG):
            r = go(self.digest(inj), card=card)
            got = body_of(r) or {}
            e = (got.get('embeds') or [{}])[0]
            self.ok(r.code == 0 and len(r.calls) == 1 and got == want(inj, image=card is not None) and not r.made
                    and got.get('allowed_mentions') == {'parse': []},
                    '%s%s does not carry injected text exactly as it should, or ran it, or lets it ping: %r, ran %s.'
                    % (w, ' with the card' if card else '', e.get('fields'), r.made))

        # a field holds 1024 characters, and Discord refuses the whole post
        # past that rather than cut it, so 1024 posts and 1025 is refused here
        for n, ok_ in ((1024, True), (1025, False)):
            b = body.replace('- A menu on top.', '- ' + '\u00fc' * (n - 2))
            r = go(self.digest(b), card=PNG)
            if ok_:
                self.ok(r.code == 0 and len(r.calls) == 1, '%s refuses a section of 1024 characters, which a field holds (exit %d): %s' % (w, r.code, r.out.strip()[-160:]))
            else:
                self.ok(r.code != 0 and not r.calls and '1025 characters under ## Next' in r.out,
                        '%s with a section of 1025 characters exits %d with %d posts; it must refuse, name the section and post nothing.' % (w, r.code, len(r.calls)))

        # a percent posts as written since 3 December, when the owner asked for
        # the numbers; this step refused every percent sign before, so a
        # refusal creeping back in fails here and not on his channel
        pct = body.replace('A new week view.', 'MVP is 80% real.')
        r = go(self.digest(pct))
        self.ok(r.code == 0 and body_of(r) == want(pct) and '80% real' in json.dumps(body_of(r), ensure_ascii=False),
                '%s refuses or alters a digest that says 80%% (exit %d): %s' % (w, r.code, r.out.strip()[-160:]))

        refusals = [
            ('the secret is unset', self.digest(body), {'DISCORD_WEBHOOK_RUNNING': ''}, 'is not set on GitHub'),
            ('the secret is an invite link', self.digest(body), {'DISCORD_WEBHOOK_RUNNING': WRONG}, 'not a Discord webhook address'),
            ('the file is missing', None, None, 'missing or empty'),
            ('the file is empty', '', None, 'missing or empty'),
            ('the file is a draft', self.digest(body, 'draft'), None, 'status: draft'),
            ('the file says nothing about its status', self.digest(body, None), None, 'front matter'),
            ('the status line sits below the front matter', '---\ntitle: x\n---\nstatus: approved\n' + body, None, 'status: nothing'),
            ('the file has front matter and no text', self.digest('\n\n'), None, 'no text'),
            ('a section is missing', self.digest(body.replace('## Next', 'Next')), None, '## Next'),
            ('a section is empty', self.digest(body.replace('- A menu on top.\n', '')), None, 'nothing under ## Next'),
            ('it carries an em dash', self.digest(body.replace('A new week view.', 'A new week \u2014 view.')), None, 'em dash'),
            ('it carries an en dash', self.digest(body.replace('A new week view.', 'Week 1\u20132.')), None, 'em dash'),
            # 3 December: the digest is what the card draws, the three
            # sections each once and nothing else, or the post is text only
            # on every run under a warning that blames the card
            ('it has a line above its first section', self.digest('A short line first.\n\n' + body), None, 'text above its first section'),
            ('it has a fourth section', self.digest(body + '\n## Later\n- One more.\n'), None, '## Later'),
            ('it has a section twice', self.digest(body + '\n## Next\n- Again.\n'), None, 'two sections headed ## Next'),
            ('a heading carries a trailing space', self.digest(body.replace('## Next', '## Next ') + '\n## Next\n- x\n'), None, '## Next '),
            ('it names the Reboot OS app', self.digest(body.replace('A new week view.', 'Built beside the Reboot OS app.')), None, 'Reboot-OS'),
            ('it carries the repository name', self.digest(body.replace('A new week view.', 'See rebootos-sourcce/MOB.')), None, 'Reboot-OS'),
        ]
        plain = len(refusals)
        for t in MUST_DENY:
            for form in spellings(t):
                refusals.append(('it carries %r' % form, self.digest(body.replace('A new week view.', 'About %s here.' % form)), None, 'deny list'))
        # every refusal with a card waiting, because the card's route is the
        # new one, and the ones that are not the deny list without it as well
        cases = [(label + ', with a card waiting', text, v, why, PNG) for label, text, v, why in refusals]
        cases += [(label, text, v, why, None) for label, text, v, why in refusals[:plain]]
        for label, text, v, why, card in cases:
            r = go(text, v, card=card)
            self.ok(r.code != 0 and not r.calls and why in r.out,
                    '%s, when %s, exits %d with %d posts and says %r; it must fail, post nothing and say %r.'
                    % (w, label, r.code, len(r.calls), r.out.strip()[-160:].replace(TOKEN, '<TOKEN>'), why))
            self.quiet(r, '%s when %s' % (w, label))

        # the limit, in characters: 1800 accented letters in a 2 byte encoding
        # is 3600 bytes, and a byte count refused it (measured, discord-post.yml).
        # Spread over two sections since 3 December, because one section that
        # long is past what a field holds and is refused for that instead.
        fill = lambda n: (body.replace('A new week view.', 'A new week view. ' + '\u00fc' * (n // 2))
                          .replace('A menu on top.', 'A menu on top. ' + '\u00fc' * (n - n // 2)))
        base = len(self.rendered(fill(0)))
        r = go(self.digest(fill(1800 - base)), card=PNG)
        self.ok(r.code == 0 and len(r.calls) == 1 and len(self.rendered(fill(1800 - base))) == 1800,
                '%s refuses a digest of 1800 characters, counted as characters and not bytes (exit %d): %s' % (w, r.code, r.out.strip()[-160:]))
        r = go(self.digest(fill(1801 - base)), card=PNG)
        self.ok(r.code != 0 and not r.calls and '1801 characters' in r.out,
                '%s with a digest of 1801 characters exits %d with %d posts; it must refuse and say the count.' % (w, r.code, len(r.calls)))

        for label, stub in (('Discord refuses', {'STUB_CODE': '500'}), ('Discord cannot be reached', {'STUB_CURL_EXIT': '7'})):
            for card in (None, PNG):
                r = go(self.digest(body), stub=stub, card=card)
                self.ok(r.code != 0 and 'did not take the digest' in r.out,
                        '%s reads green when %s%s; a post that did not land must fail.' % (w, label, ' and a card was attached' if card else ''))
                self.quiet(r, '%s when %s' % (w, label))

        # the digest in the repository, whichever status it is actually
        # committed at today: a draft must be refused, approved must post.
        # The status line is a living editorial switch the owner flips for
        # one post and a future round flips back, so this does not assume
        # which side of it the real file sits on; it reads the real status
        # and checks the real file against it, then proves BOTH directions
        # hold on synthetic copies of the same content, so a later flip
        # either way is still covered without this test needing to change.
        path = os.path.join(ROOT, DIGEST)
        if self.ok(os.path.isfile(path), '%s %s is not in the repository.' % (w, DIGEST)):
            real = open(path, encoding='utf-8').read()
            real_status = re.search(r'(?m)^status:[ \t]*(.*?)[ \t]*$', real)
            real_status = real_status.group(1) if real_status else None
            r = go(real, card=PNG)
            if real_status == 'approved':
                self.ok(r.code == 0 and len(r.calls) == 1,
                        '%s of the committed %s, status approved, exits %d: %s' % (w, DIGEST, r.code, r.out.strip()[-200:]))
            else:
                self.ok(r.code != 0 and not r.calls and 'status:' in r.out,
                        '%s of the committed %s exits %d with %d posts; unless it says status: approved it must be refused.' % (w, DIGEST, r.code, len(r.calls)))
            draft = re.sub(r'(?m)^status:.*$', 'status: draft', real, count=1)
            r = go(draft, card=PNG)
            self.ok(r.code != 0 and not r.calls and 'status:' in r.out,
                    '%s of the committed %s, forced to draft, exits %d with %d posts; a draft must be refused.' % (w, DIGEST, r.code, len(r.calls)))
            approved = re.sub(r'(?m)^status:.*$', 'status: approved', real, count=1)
            r = go(approved, card=PNG)
            self.ok(r.code == 0 and len(r.calls) == 1,
                    '%s of the committed %s, forced to approved, exits %d: %s' % (w, DIGEST, r.code, r.out.strip()[-200:]))

    # D9 ------------------------------------------------------------------
    def d9(self, post_step):
        """The card's walls. 3 December: the browser that draws the card is
        installed from the network and runs whatever comes with it, on a
        runner where every step has sudo and can leave a changed curl, jq or
        BASH_ENV behind for the steps after it. So keeping the secret out of
        that step's env is not the wall; keeping it out of that machine is."""
        w = 'D9 the card'
        doc = self.docs['whats-running-discord.yml']
        jobs = doc.get('jobs') or {}
        for jn, job in jobs.items():
            for where, s_ in strings({k: v for k, v in job.items() if k != 'steps'}):
                self.ok('secrets.' not in s_, '%s: the %s job maps a secret at %s (%r); only the post step may.' % (w, jn, where, s_.strip()[:60]))
            for i, st in enumerate(job.get('steps') or []):
                if st is post_step:
                    continue
                hits = [where for where, s_ in strings(st) if 'secrets.' in s_]
                self.ok(not hits, '%s: step %r of the %s job maps a secret at %s; no step but the post step may.'
                        % (w, st.get('name') or st.get('uses') or i, jn, ', '.join(hits)))
        found = {}
        for label, test in (('install', lambda st: 'playwright install' in str(st.get('run', ''))),
                            ('draw', lambda st: 'whats-running-card.js' in str(st.get('run', ''))),
                            ('hand on', lambda st: str(st.get('uses', '')).startswith('actions/upload-artifact')),
                            ('take', lambda st: str(st.get('uses', '')).startswith('actions/download-artifact'))):
            hits = [(jn, st) for jn, job in jobs.items() for st in (job.get('steps') or []) if test(st)]
            if not self.ok(len(hits) == 1, '%s: %d steps %s the card; there is one.' % (w, len(hits), label)):
                continue
            jn, st = hits[0]
            found[label] = st
            self.ok(st.get('continue-on-error') is True,
                    '%s: the step that %ss the card has continue-on-error %r; a card that fails must never stop the approved text from posting.' % (w, label, st.get('continue-on-error')))
            if label in ('install', 'draw', 'hand on'):
                self.ok(jn != 'post' and not jobs[jn].get('environment'),
                        '%s: the step that %ss the card runs in the %s job%s; it runs in a job with no environment that is not the post job, so the browser never shares a machine with the webhook.'
                        % (w, label, jn, ' in environment %r' % jobs[jn].get('environment') if jobs[jn].get('environment') else ''))
            else:
                self.ok(jn == 'post', '%s: the card is taken in the %s job; the post job takes it.' % (w, jn))
        # the file drawn is the file handed on is the file taken is the file
        # the post step reads, or the post is text only for ever with a warning
        # nobody reads twice
        if len(found) == 4:
            up, down = found['hand on'].get('with') or {}, found['take'].get('with') or {}
            self.ok('--out "$RUNNER_TEMP/%s"' % CARD in str(found['draw'].get('run', ''))
                    and str(up.get('path', '')).strip() == '${{ runner.temp }}/' + CARD
                    and up.get('name') and up.get('name') == down.get('name')
                    and str(down.get('path', '')).strip() == '${{ runner.temp }}'
                    and '"$RUNNER_TEMP/%s"' % CARD in str(post_step.get('run', '')),
                    '%s: the card is drawn, handed on, taken and read under different names or places: upload %r, download %r.' % (w, up, down))

    def run(self):
        d = self.docs['deploy.yml']['jobs']['deploy']
        put, latest = find_step(d, 'DISCORD_FEEDBACK_WEBHOOK'), find_step(d, 'DISCORD_WEBHOOK_LATEST')
        post = (self.docs['discord-post.yml'].get('jobs') or {}).get('post')
        post = find_step(post, 'DISCORD_WEBHOOK_MILESTONES') if post else None
        self.d1()
        if self.ok(put is not None and latest is not None, 'D2 the deploy job has no single step mapping DISCORD_FEEDBACK_WEBHOOK and no single step mapping DISCORD_WEBHOOK_LATEST.'):
            self.d2(put, latest)
            self.d3(put)
            self.d4(latest)
        if self.ok(post is not None, 'D5 discord-post.yml has no job post with one step mapping DISCORD_WEBHOOK_MILESTONES.'):
            self.d5(post)
        self.d6()
        jobs = self.docs['whats-running-discord.yml'].get('jobs') or {}
        job = jobs.get('post') or {}
        # the deploy check is its own job since 3 December, so it is found by
        # its id wherever it sits, never by the job it used to sit in
        which = [s for j in jobs.values() for s in j.get('steps') or [] if s.get('id') == 'which']
        if self.ok(len(which) == 1 and 'run' in which[0], 'D7 whats-running-discord.yml has no one step whose id is which.'):
            self.d7(which[0])
        running = find_step(job, 'DISCORD_WEBHOOK_RUNNING')
        if self.ok(running is not None, 'D8 whats-running-discord.yml has no job post with one step mapping DISCORD_WEBHOOK_RUNNING.'):
            self.d8(running)
            self.d9(running)
        return self


def all_docs():
    return {n: load(n) for n in ('deploy.yml', 'discord-post.yml', 'feedback-probe.yml', 'whats-running-discord.yml')}


def report(c):
    for f in c.fails:
        print('FAIL ' + f)
    print('\n===== %d passed, %d failed =====' % (c.passed, len(c.fails)))
    return 1 if c.fails else 0


# --self-test: each break is a way these steps could be wrong. Clean must pass
# and every break must fail, or the check is not checking it.
def _step(docs, secret):
    if secret == 'post':
        return docs['discord-post.yml']['jobs']['post']['steps'][0]
    jobs = docs['whats-running-discord.yml']['jobs']
    if secret == 'which':
        return next(s for j in jobs.values() for s in j['steps'] if s.get('id') == 'which')
    if secret == 'checkout':
        return next(s for s in jobs['post']['steps'] if str(s.get('uses', '')).startswith('actions/checkout'))
    if secret == 'install':
        return next(s for s in jobs['card']['steps'] if 'playwright install' in str(s.get('run', '')))
    if secret == 'draw':
        return next(s for s in jobs['card']['steps'] if 'whats-running-card.js' in str(s.get('run', '')))
    if secret == 'DISCORD_WEBHOOK_RUNNING':
        return find_step(docs['whats-running-discord.yml']['jobs']['post'], secret)
    return find_step(docs['deploy.yml']['jobs']['deploy'], secret)


def _sub(secret, old, new, key='run'):
    def f(docs):
        s = _step(docs, secret)
        t, k = (s['env'], key[4:]) if key.startswith('env.') else (s, key)
        assert old in t[k], 'self test: %r is not in the %s step' % (old, secret)
        t[k] = t[k].replace(old, new, 1)
    return f


def _chain(*fs):
    def f(docs):
        for g in fs:
            g(docs)
    return f


def _drop_env(docs):
    job = docs['whats-running-discord.yml']['jobs']['post']
    assert 'environment' in job, 'self test: the post job has no environment'
    del job['environment']


def _trig(docs):
    docs['discord-post.yml'][WL.on_key(docs['discord-post.yml'])]['push'] = {'branches': ['main']}


def _set(where, key, value, sub=None):
    """set one key of a step, or of a map inside it, in memory"""
    def f(docs):
        s = _step(docs, where)
        t = s[sub] if sub else s
        assert key in t, 'self test: %r is not in the %s step' % (key, where)
        t[key] = value
    return f


def _running_push(docs):
    d = docs['whats-running-discord.yml']
    d[WL.on_key(d)]['push'] = {'branches': ['main']}


def _running_perms(docs):
    docs['whats-running-discord.yml']['permissions'] = {'contents': 'write'}


def _hook_to_draw(docs):
    _step(docs, 'draw')['env']['HOOK'] = '${{ secrets.DISCORD_WEBHOOK_RUNNING }}'


def _card_in_post_job(docs):
    """the browser moved into the job that holds the webhook, the design the
    split exists to refuse, with every step still continuing on error"""
    jobs = docs['whats-running-discord.yml']['jobs']
    moved = [s for s in jobs['card']['steps'] if 'run' in s]
    jobs['card']['steps'] = [s for s in jobs['card']['steps'] if 'run' not in s]
    i = next(i for i, s in enumerate(jobs['post']['steps']) if str(s.get('uses', '')).startswith('actions/checkout'))
    jobs['post']['steps'][i + 1:i + 1] = moved


def _card_whole_checkout(docs):
    co = next(s for s in docs['whats-running-discord.yml']['jobs']['card']['steps'] if str(s.get('uses', '')).startswith('actions/checkout'))
    assert 'sparse-checkout' in co['with'], 'self test: the card job\'s checkout is not sparse'
    del co['with']['sparse-checkout']


def _post_always(docs):
    job = docs['whats-running-discord.yml']['jobs']['post']
    assert 'if' in job, 'self test: the post job has no if'
    job['if'] = '${{ always() }}'


R = 'DISCORD_WEBHOOK_RUNNING'


BREAKS = [
    ('#latest echoes the address', _sub('DISCORD_WEBHOOK_LATEST', 'sha="$(git rev-parse HEAD)"', 'echo "posting to $HOOK"\n          sha="$(git rev-parse HEAD)"')),
    ('#latest is not guarded to main', _sub('DISCORD_WEBHOOK_LATEST', "github.ref == 'refs/heads/main' && ", '', key='if')),
    ('the feedback carry is not guarded to main', _sub('DISCORD_FEEDBACK_WEBHOOK', "github.ref == 'refs/heads/main' && ", '', key='if')),
    ('#latest fails the deploy when Discord refuses', _sub('DISCORD_WEBHOOK_LATEST', 'The deploy itself is done and live." ;;', 'The deploy itself is done and live."; exit 1 ;;')),
    ('#latest lets a mention ping', _sub('DISCORD_WEBHOOK_LATEST', 'allowed_mentions: {parse: []},', '')),
    ('#latest carries the whole commit message', _sub('DISCORD_WEBHOOK_LATEST', '--format=%s', '--format=%B')),
    ('#latest pipes through a grep that fails on no match', _sub('DISCORD_WEBHOOK_LATEST', "stamp=\"$(sed -n '/data-build=\"/{s/.*data-build=\"\\([^\"]*\\)\".*/\\1/p;q;}' source.html 2>/dev/null)\" || stamp=\"\"",
                                                                 "stamp=\"$(grep -o -m1 'data-build=\"[^\"]*\"' source.html | cut -d'\"' -f2)\"")),
    ('the feedback carry prints wrangler\'s log whole', _sub('DISCORD_FEEDBACK_WEBHOOK', "awk -v h=\"$HOOK\" 'index($0, h) == 0' \"$RUNNER_TEMP/put.log\" | tail -n 5", 'cat "$RUNNER_TEMP/put.log"')),
    ('the feedback carry writes a malformed value', _sub('DISCORD_FEEDBACK_WEBHOOK', 'so it was not written to Cloudflare Pages."\n  exit 0', 'so it was not written to Cloudflare Pages."')),
    ('the hand post pastes the message into the shell', _sub('post', 'printf \'%s\' "$MESSAGE"', 'printf \'%s\' "${{ inputs.message }}"')),
    ('the hand post evaluates the message', _sub('post', '--arg d "$text"', '--arg d "$(eval "printf %s \\"$text\\"")"')),
    ('the hand post falls through to the milestones address', _sub('post', 'HOOK="$HOOK_INVESTORS";', 'HOOK="${HOOK_INVESTORS:-$HOOK_MILESTONES}";')),
    ('the hand post runs from a branch', _sub('post', 'if [ "$GITHUB_REF" != refs/heads/main ]; then', 'if false; then')),
    ('the hand post reads green when Discord refuses', _sub('post', 'nothing was posted to #$CHANNEL."; exit 1 ;;', 'nothing was posted to #$CHANNEL." ;;')),
    ('the hand post takes any length', _sub('post', 'if [ "$n" -gt 1800 ]; then', 'if [ "$n" -gt 99999 ]; then')),
    ('the hand post can be started by a push', _trig),
    # 18 November, the "What is running" digest. Ids W1 on, named in the
    # commit that added them, each proven to fail the check before it landed.
    # W4, W27 to W29 and W43 to W47 broke the percent refusal and retired
    # with it on 3 December, when the owner asked for the numbers on the
    # post; their ids stay unused so a commit that names one still means it.
    ('W1 the digest posts with the secret unset', _sub(R, 'refuse "DISCORD_WEBHOOK_RUNNING is not set on GitHub."', 'true')),
    ('W2 the digest\'s deny list is emptied', _set(R, 'DENY', '', sub='env')),
    ('W3 the digest posts a draft', _sub(R, 'if [ "$status" != approved ]; then', 'if false; then')),
    ('W5 the digest lets a mention ping', _sub(R, 'allowed_mentions: {parse: []},', 'allowed_mentions: {parse: ["everyone"]},')),
    ('W6 the digest lets a dash through', _sub(R, "if [[ \"$body\" == *$'\\xe2\\x80\\x94'* || \"$body\" == *$'\\xe2\\x80\\x93'* ]]; then", 'if false; then')),
    ('W7 the digest takes any length', _sub(R, 'if [ "$n" -gt 1800 ]; then', 'if [ "$n" -gt 99999 ]; then')),
    ('W8 the digest posts with a section missing', _sub(R, 'refuse "$f has no section headed ## $h."', 'true')),
    ('W9 the digest posts after a failed deploy', _sub('which', 'if [ "$RUN_CONCLUSION" != success ]; then', 'if false; then')),
    ('W10 the digest trusts a fork whose branch is called main', _sub('which', ' || [ "$RUN_REPO" != "$GITHUB_REPOSITORY" ]', '')),
    ('W11 the digest runs by hand from a branch', _sub('which', 'if [ "$GITHUB_REF" != refs/heads/main ]; then', 'if false; then')),
    ('W12 the digest reads green when Discord refuses', _sub(R, '*) refuse "Discord did not take the digest (status $code)." ;;', '*) echo "status $code" ;;')),
    ('W13 the digest evaluates its text', _sub(R, '--arg b "$body"', '--arg b "$(eval "printf %s \\"$body\\"")"')),
    ('W14 the digest\'s checkout is pinned by tag', _set('checkout', 'uses', 'actions/checkout@v4')),
    ('W15 the digest can be started by a push', _running_push),
    ('W16 the digest reads main and not the deployed commit', _set('checkout', 'ref', 'main', sub='with')),
    ('W17 the digest matches the deny list by case', _sub(R, 'printf \'%s\' "${body,,}"', 'printf \'%s\' "$body"')),
    ('W18 the digest\'s checkout leaves credentials on disk', _set('checkout', 'persist-credentials', True, sub='with')),
    ('W19 the digest posts to a malformed address', _sub(R, 'refuse "DISCORD_WEBHOOK_RUNNING is set on GitHub but is not a Discord webhook address."', 'true')),
    ('W20 the digest posts with the file missing', _sub(R, 'refuse "$f is missing or empty at ${SHA:0:7}."', 'true')),
    ('W21 the digest counts bytes, not characters', _sub(R, 'n="$(jq -rn --arg t "$desc" \'$t | length\')"', 'n="$(printf %s "$desc" | LC_ALL=C wc -c | tr -d \' \')"')),
    ('W22 the digest\'s footer takes the time of this run, not the deploy', _sub('which', 'sha="$RUN_SHA"; when="$RUN_DONE"', 'sha="$RUN_SHA"; when="$(date -u +%Y-%m-%dT%H:%M:%SZ)"')),
    ('W23 the digest asks for write access', _running_perms),
    ('W24 the digest trusts a pull request run', _sub('which', 'if [ "$RUN_EVENT" != push ] || ', 'if ')),
    # 18 November, the review of W1 to W24. Each of these posted before the fix.
    ('W25 the digest\'s job holds the secret outside the whats-running environment', _drop_env),
    ('W26 the digest matches the deny list as written, not squashed', _chain(
        _sub(R, 'squash="$(printf \'%s\' "${body,,}" | LC_ALL=C tr -cd \'a-z0-9\')"', 'squash="${body,,}"'),
        _sub(R, 't="$(printf \'%s\' "${w,,}" | LC_ALL=C tr -cd \'a-z0-9\')"', 't="${w,,}"'))),
    # 3 December, the card. Each proven to fail the check before it landed.
    ('W30 the render step is given the webhook secret', _hook_to_draw),
    ('W31 the post step attaches the card when it is not a PNG', _sub(R, 'if [ "$magic" = 89504e470d0a1a0a ] && [ "$size" -le 8000000 ]; then', 'if [ "$size" -le 8000000 ]; then')),
    ('W32 the post step drops allowed_mentions', _sub(R, 'allowed_mentions: {parse: []},', '')),
    ('W33 the browser install stops the post when it fails', _set('install', 'continue-on-error', False)),
    ('W34 the render step stops the post when it fails', _set('draw', 'continue-on-error', False)),
    ('W35 the card is drawn in the job that holds the webhook', _card_in_post_job),
    ('W36 the digest posts when the deploy check failed', _post_always),
    ('W37 the post step never attaches the card', _sub(R, '\n    img=1\n', '\n    img=""\n')),
    ('W38 the post step lets a section past what a field holds', _sub(R, 'elif (.value | length) > 1024 then', 'elif (.value | length) > 99999 then')),
    ('W39 the card job checks out the whole repository', _card_whole_checkout),
    # 3 December, the review of the card. Each posted before the fix.
    ('W40 the digest takes a line above its first section', _sub(R, 'if $c.lead != "" then', 'if false then')),
    ('W41 the digest takes a section the card does not draw', _sub(R, 'select(($want | index([$n])) == null)', 'select(false)')),
    ('W42 the digest takes a section twice', _sub(R, 'select(length > 1)', 'select(false)')),
    ('W48 the post sends the sections as text above the card', _sub(R, 'footer: {text: $f}}', 'footer: {text: $f}, fields: $c.fields}')),
    ('W49 the text only post drops the sections', _sub(R, 'else {fields: $c.fields} end', 'else {} end')),
]


def self_test():
    base = all_docs()
    c = Check(copy.deepcopy(base)).run()
    bad = 0
    if c.fails:
        print('FAIL the unbroken workflows do not pass: %s' % c.fails[0])
        bad += 1
    for name, brk in BREAKS:
        docs = copy.deepcopy(base)
        try:
            brk(docs)
        except AssertionError as e:
            print('FAIL %s' % e)
            bad += 1
            continue
        r = Check(docs).run()
        if r.fails:
            print('  ok   breaks when %s: %s' % (name, r.fails[0][:110]))
        else:
            print('FAIL nothing fails when %s' % name)
            bad += 1
    print('\n===== %d passed, %d failed =====' % (len(BREAKS) + 1 - bad, bad))
    return 1 if bad else 0


if __name__ == '__main__':
    for t in ('bash', 'git', 'jq'):
        if not shutil.which(t):
            print('FAIL %s is not on PATH, so the scripts cannot be run here.' % t)
            sys.exit(1)
    sys.exit(self_test() if '--self-test' in sys.argv[1:] else report(Check(all_docs()).run()))
