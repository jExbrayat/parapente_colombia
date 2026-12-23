const seen = new Set();
function reply(text) {
  const t = (text || '').toLowerCase().trim();
  if (/^salut\b/.test(t)) return 'Salut, test réussi !';
  else if (/^au revoir\b/.test(t)) return 'À bientôt !';
  else return 'Je comprends « salut » et « au revoir ».';
}
async function send(env, to, body) {
  const r = await fetch(`https://graph.facebook.com/v25.0/${env.PHONE_ID}/messages`, {
    method: 'POST', headers: { Authorization: `Bearer ${env.WA_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ messaging_product: 'whatsapp', to, type: 'text', text: { body } }) });
  const j = await r.json(); console.log('envoi', r.status, j.error ? `${j.error.code} ${j.error.message}` : 'ok');
}
async function handle(env, data) {
  for (const e of data.entry || []) for (const c of e.changes || []) {
    if (c.value?.metadata?.phone_number_id !== env.PHONE_ID) continue;
    for (const s of c.value.statuses || []) console.log('statut', s.status, s.errors?.[0]?.title || '');
    for (const m of c.value.messages || []) {
      if (seen.has(m.id)) continue; seen.add(m.id);
      console.log('reçu', m.type); await send(env, m.from, reply(m.text?.body));
    }
  }
}
export default { async fetch(req, env, ctx) {
  const u = new URL(req.url);
  if (!env.HOOK_PATH || u.pathname !== '/' + env.HOOK_PATH) return new Response('Not found', { status: 404 });
  if (req.method === 'GET') {
    const ok = env.VERIFY_TOKEN && u.searchParams.get('hub.verify_token') === env.VERIFY_TOKEN;
    return new Response(ok ? u.searchParams.get('hub.challenge') : 'Forbidden', { status: ok ? 200 : 403, headers: { 'Content-Type': 'text/plain' } });
  }
  if (req.method !== 'POST') return new Response(null, { status: 405 });
  let data; try { data = await req.json(); } catch { return new Response('Bad request', { status: 400 }); }
  ctx.waitUntil(handle(env, data).catch(e => console.log('erreur', e.message)));
  return new Response('OK');
} };
