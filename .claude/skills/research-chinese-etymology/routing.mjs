// Default model for the etymology scripts that call /v1/chat/completions directly
// (source-audit, style-audit, glossary-entry). They follow case C9
// (scholion/etymology-note) of the Toscanini routing table, so switching profile
// (anthropic / third-party) moves them too. An explicit --model always wins; with
// Toscanini unreachable, FALLBACK is used.
const ROUTING_URL = process.env.MODEL_ROUTING_URL || 'http://localhost:8080/api/orchestrator/model-routing/resolved';
const CASE = 'scholion/etymology-note';
const FALLBACK = 'openrouter/openai/gpt-5.4';

export async function etymologyModel(explicit) {
  if (explicit) return explicit;
  try {
    const res = await fetch(ROUTING_URL, { signal: AbortSignal.timeout(3000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const chain = (await res.json())?.chains?.[CASE];
    if (Array.isArray(chain) && chain.length) return chain[0];
    throw new Error(`no chain for ${CASE}`);
  } catch (e) {
    console.error(`routing: Toscanini unreachable (${e.message}); using ${FALLBACK}`);
    return FALLBACK;
  }
}
