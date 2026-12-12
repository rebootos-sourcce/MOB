// Safe offline gate tests. No server is started and no provider endpoint is contacted.
import assert from 'node:assert/strict';
import {isLiveProviderEnabled, LIVE_PROVIDER_SWITCH} from './provider-gate.mjs';

const scenarios = [
  ['missing environment', undefined, false],
  ['null environment', null, false],
  ['empty environment', {}, false],
  ['ambient key alone', {OPENAI_API_KEY:'synthetic-test-key'}, false],
  ['flag alone', {[LIVE_PROVIDER_SWITCH]:'true'}, false],
  ['false flag and key', {[LIVE_PROVIDER_SWITCH]:'false',OPENAI_API_KEY:'synthetic-test-key'}, false],
  ['uppercase flag rejected', {[LIVE_PROVIDER_SWITCH]:'TRUE',OPENAI_API_KEY:'synthetic-test-key'}, false],
  ['numeric flag rejected', {[LIVE_PROVIDER_SWITCH]:1,OPENAI_API_KEY:'synthetic-test-key'}, false],
  ['surrounding whitespace on flag rejected', {[LIVE_PROVIDER_SWITCH]:' true ',OPENAI_API_KEY:'synthetic-test-key'}, false],
  ['whitespace-only key rejected', {[LIVE_PROVIDER_SWITCH]:'true',OPENAI_API_KEY:'   '}, false],
  ['empty key rejected', {[LIVE_PROVIDER_SWITCH]:'true',OPENAI_API_KEY:''}, false],
  ['non-string key rejected', {[LIVE_PROVIDER_SWITCH]:'true',OPENAI_API_KEY:123}, false],
  ['both explicit switch and synthetic key', {[LIVE_PROVIDER_SWITCH]:'true',OPENAI_API_KEY:'synthetic-test-key'}, true]
];
for (const [name, env, expected] of scenarios) {
  assert.equal(isLiveProviderEnabled(env), expected, name);
}
console.log(JSON.stringify({status:'pass',count:scenarios.length,mode:'native Node offline gate unit test',networkCalls:0,tests:scenarios.map(x=>x[0])},null,2));
