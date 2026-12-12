// Standalone local demo: an ambient API key must never enable billable calls.
export const LIVE_PROVIDER_SWITCH = 'ATUNED_ENABLE_LIVE_PROVIDER';
export function isLiveProviderEnabled(env) {
  return !!env
    && env[LIVE_PROVIDER_SWITCH] === 'true'
    && typeof env.OPENAI_API_KEY === 'string'
    && env.OPENAI_API_KEY.trim().length > 0;
}
