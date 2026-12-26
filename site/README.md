# Site Parapente Colombia

Site statique ES/EN (Astro, TypeScript), hébergé sur Cloudflare Workers Static Assets. Aucun backend ici : les appels API sont prêts, mais désactivés.

## Lancer

```bash
npm install
npm run dev                         # développement
PUBLIC_API_MODE=mock npm run dev    # avec un calendrier fictif
npm run build                       # vérifie les types, puis génère dist/
npm run preview                     # build + serveur Cloudflare local (en-têtes, redirections, 404)
```

## Où modifier quoi

| Je veux changer… | Fichier |
|---|---|
| Un prix, une durée, une offre | `src/data/offers.ts` (montants en centimes) |
| Un texte | `src/i18n/ui/es.ts` et `en.ts` |
| La FAQ, les avis | `src/data/faq.ts`, `src/data/reviews.ts` |
| Un titre ou une description Google | `src/data/seo.ts` |
| Téléphone, adresse, réseaux | `src/config/site.ts` |
| Une photo | `src/assets/images/` et `src/data/photos.ts` |
| Couleurs, polices, espacements | `src/styles/tokens.css` |
| Une URL de page | `src/i18n/routes.ts` (et `public/_redirects` pour l'ancienne) |
| **Une URL d'API** | `src/config/api.ts` |

**Ajouter une page** : une entrée dans `routes.ts`, puis suivre les erreurs de `npm run check` (SEO, vue).
**Ajouter une langue** : l'ajouter dans `src/i18n/locales.ts`, puis suivre les erreurs de `npm run check`.

## Organisation

```text
src/
  pages/       une seule page, [...path].astro, génère toutes les routes
  views/       une vue par type de page
  components/  composants d'affichage ; form/ pour les formulaires
  data/        contenus typés
  i18n/        langues, routes, textes
  config/      coordonnées et URL d'API
  lib/         API, formats, SEO, WhatsApp, UTM
  scripts/     JavaScript du navigateur
  styles/      tokens, base, composants
```

## Brancher le backend

1. Implémenter les trois endpoints de `src/config/api.ts` selon `src/lib/api/contracts.ts` : `GET /api/availability`, `POST /api/bookings`, `POST /api/gift-cards`. Chaque `POST` porte un en-tête `Idempotency-Key`.
2. Faire valider le texte d'autorisation des données (Ley 1581), ajouter sa page et mettre à jour `CONSENT_VERSION`.
3. Construire avec `PUBLIC_API_MODE=live`. Si l'API est sur un autre domaine, l'ajouter à `connect-src` dans `public/_headers`.

Variables disponibles : voir `.env.example`. Elles sont publiques et figées au build.

| `PUBLIC_API_MODE` | Comportement |
|---|---|
| `off` (défaut) | Le formulaire prépare un message WhatsApp. Aucune réservation n'est annoncée. |
| `mock` | Données fictives, en développement seulement. Le build refuse ce mode. |
| `live` | Appels réels. Si les créneaux ne chargent pas, le formulaire bascule sur WhatsApp. |

## Mettre en ligne

`PUBLIC_SITE_ENV=production npm run build` **échoue tant qu'une offre a `confirmed: false`** dans `offers.ts` : c'est voulu. Passer à `true` après validation par la cliente, puis `npx wrangler deploy`.

Sans cette variable, le site est en `noindex`.
