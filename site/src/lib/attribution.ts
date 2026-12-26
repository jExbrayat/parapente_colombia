import type { Attribution } from './api/contracts';

const KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;
const STORAGE_KEY = 'attribution';

/** À l'arrivée : garde les UTM de la pub jusqu'à la réservation. Une nouvelle campagne remplace l'ancienne. */
export function captureAttribution(): void {
  const params = new URLSearchParams(location.search);
  const found: Attribution = {};
  for (const key of KEYS) {
    const value = params.get(key)?.replace(/[^\w.-]/g, '').slice(0, 100);
    if (value) found[key] = value;
  }
  if (Object.keys(found).length === 0) return;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(found));
  } catch {
    // Stockage bloqué : on perd la mesure, pas la réservation.
  }
}

export function getAttribution(): Attribution {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '{}') as Attribution;
  } catch {
    return {};
  }
}

/** « Ref: instagram / navidad », ajouté aux demandes WhatsApp pour mesurer les pubs sans backend. */
export function attributionNote(): string {
  const { utm_source, utm_campaign } = getAttribution();
  const parts = [utm_source, utm_campaign].filter(Boolean);
  return parts.length ? `Ref: ${parts.join(' / ')}` : '';
}
