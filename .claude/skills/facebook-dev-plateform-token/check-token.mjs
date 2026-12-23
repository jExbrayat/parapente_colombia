// Vérifie un token WhatsApp Cloud API sans jamais l'afficher. N'envoie aucun message.
// Usage : node check-token.mjs <fichier .env> <VARIABLE> <PHONE_NUMBER_ID> <WABA_ID>
import fs from 'node:fs';
const [file, name, phoneId, wabaId] = process.argv.slice(2);
if (!wabaId) { console.error('Usage : node check-token.mjs <.env> <VARIABLE> <PHONE_NUMBER_ID> <WABA_ID>'); process.exit(2); }
const line = fs.readFileSync(file, 'utf8').split(/\r?\n/).find((l) => l.startsWith(name + '='));
const token = line?.slice(name.length + 1).trim().replace(/^(['"])(.*)\1$/, '$2');
if (!token) { console.error(`${name} absent ou vide dans ${file}`); process.exit(2); }
const get = async (path) => {
  const r = await fetch('https://graph.facebook.com/v25.0/' + path, { headers: { Authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(10000) });
  return r.json();
};
const show = (j, ok) => (j.error ? 'REFUSÉ : ' + j.error.message.replaceAll(token, '[TOKEN]') : 'OK ' + ok(j));
const [phone, waba, debug] = await Promise.all([
  get(`${phoneId}?fields=display_phone_number`), get(`${wabaId}?fields=name`),
  get('debug_token?input_token=' + encodeURIComponent(token)),
]);
const d = debug.data ?? {};
console.log('valide  :', d.is_valid ?? show(debug, () => ''));
console.log('type    :', d.type);
console.log('app     :', d.application);
console.log('expire  :', d.expires_at === 0 ? 'jamais' : d.expires_at ? new Date(d.expires_at * 1000).toISOString() : 'inconnu');
console.log('scopes  :', d.scopes?.join(', '));
console.log('numéro  :', show(phone, (j) => j.display_phone_number));
console.log('compte  :', show(waba, (j) => j.name));
process.exit(d.is_valid && !phone.error && !waba.error ? 0 : 1);
