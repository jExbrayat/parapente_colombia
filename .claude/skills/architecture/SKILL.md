---
name: architecture
description: Architecture du projet (site statique, back-end Cloudflare Worker, base D1, paiement Wompi, assistant WhatsApp), flux entre services, liste des secrets et pièges. À lire avant de créer ou modifier une route, un webhook, une table, une tâche cron, un secret ou la configuration wrangler, et avant toute décision d'architecture.
---

# Architecture

Relue par un agent architecte, faits vérifiés dans les docs officielles le 2026-12-23. Rien n'est encore codé. Avant de coder une signature ou de compter sur un quota, relire la page liée en bas.

## Vue d'ensemble

```text
 Navigateur client                      Client WhatsApp
   |        |                                 |
   |        | paie sur la page Wompi          |
   |        v                                 v
   |      WOMPI                          META (Cloud API)
   |        | webhook signé        webhook signé |  ^ appel Graph API
   v        v                                    v  |
+--------------------- CLOUDFLARE -----------------------+
|  Un seul Worker (TypeScript)                           |
|   /...                 pages statiques ES/EN           |
|   /api/*               disponibilités, réservations    |
|   /admin, /api/admin/* admin, derrière Access          |
|   /webhooks/wompi      résultat des paiements          |
|   /webhooks/whatsapp   messages entrants (étape 3)     |
|   cron                 reprises, expirations, rappels  |
|        |                                               |
|   D1 (base SQLite)                                     |
+--------------------------------------------------------+
        |                         |
     RESEND (emails)         API du LLM (étape 3)
```

## Choix

| Sujet | Choix | Pourquoi |
|---|---|---|
| Hébergement | **Un Worker avec Static Assets**, pas Pages | Recommandé par Cloudflare pour un nouveau projet. Un seul déploiement, pas de CORS. |
| Front | HTML généré au build (Astro conseillé) | Bon pour le SEO, et les fichiers statiques sont gratuits et illimités. |
| Base | **D1** | Gratuite, incluse dans Cloudflare. Aucune mise en pause pour inactivité mentionnée dans la doc. |
| Tâches différées | `waitUntil` + tables `events` / `outbox` + un cron de reprise | Pas besoin de Queues ni de Durable Objects à ce volume. |
| Admin | Cloudflare Access (gratuit jusqu'à 50 utilisateurs) | Connexion par code reçu par email, aucun mot de passe à coder. |
| Anti-spam | Turnstile sur le formulaire de réservation | Le jeton doit être validé côté serveur.|
| Emails | Resend | Voir le skill `resend`. |
-- Note du chef de projet : on reflechira a une solution anti-spam pour whatsapp egalement. Par ailleurs, peut-on se passer de Turnstile pour alleger la maintenance (en cas d'expiration de token par exemple), mais sans bloat notre codebase ? --


**Le front est-il 100 % statique ?** Les pages, oui. Le calendrier est du JavaScript qui appelle `/api` pour lire les créneaux libres. Les prix affichés sont générés au build, mais le prix facturé est toujours relu en base par le serveur.

## Flux

Un **webhook** est une URL de notre serveur qu'un autre service appelle quand un événement se produit chez lui. L'URL est publique : on vérifie donc toujours la signature.

### Réservation (étape 1)

1. Le navigateur lit les créneaux, puis envoie `POST /api/bookings` avec le jeton Turnstile.
2. Le Worker valide, relit le prix en base et prend la place de façon atomique.
3. Il écrit les emails à envoyer dans `outbox`, répond au client, puis envoie. Le cron reprend les échecs.

### Paiement Wompi (étape 2)

**Tout ce qui est sensible se passe côté serveur.** Le navigateur ne fait qu'aller sur la page de Wompi.

1. Le Worker bloque la place, crée une référence unique, fixe le montant et calcule la signature d'intégrité.
2. Le client paie sur `https://checkout.wompi.co/p/`. Aucune donnée de carte ne passe chez nous.
3. Wompi appelle `/webhooks/wompi`. Le Worker vérifie la signature, puis référence, montant, devise et environnement, et confirme la réservation.
4. Le client revient sur le site avec `?id=`. **Ce retour ne prouve pas le paiement** : il sert à relire la transaction par `GET /transactions/{id}` (clé privée) si le webhook tarde.

Signatures (SHA-256, valeurs collées sans séparateur) :
- Intégrité : `référence + montant en centimes + devise + [expiration] + WOMPI_INTEGRITY_SECRET`
- Événement : `valeurs listées dans signature.properties, dans l'ordre + timestamp + WOMPI_EVENTS_SECRET`. Lire `properties` à chaque événement, ne pas coder la liste en dur.

### WhatsApp (étape 3)

**Meta n'attend pas notre réponse pour la transmettre au client.** Il attend seulement un `200`. Le message part dans un second appel, de notre serveur vers Meta.

1. Le client écrit, Meta appelle `/webhooks/whatsapp`.
2. Le Worker vérifie `X-Hub-Signature-256` (HMAC-SHA256 du corps brut avec `META_APP_SECRET`), enregistre le message et répond `200`.
3. Dans `waitUntil`, il choisit la réponse : boutons et listes d'abord, LLM pour le texte libre.
4. Il l'envoie par `POST https://graph.facebook.com/<version>/<PHONE_NUMBER_ID>/messages`.

À la configuration, Meta fait aussi un `GET` : comparer `hub.verify_token` à `WHATSAPP_VERIFY_TOKEN`, puis renvoyer `hub.challenge`.

### Règle commune aux webhooks

Lire le corps **brut** → vérifier la signature → écrire dans `events` avec une clé unique (doublons ignorés) → `200` → traiter.
- Signature invalide : `401`. Écriture en base impossible : `500`, pour que le service réessaie.
- Exception Wompi : appliquer le paiement en base **avant** le `200`, car il n'y a que 3 relances (30 min, 3 h, 24 h). Seul l'email part ensuite.
- `waitUntil` est coupé 30 s après la réponse. Limiter l'appel au LLM à environ 20 s, avec un message de repli.

## Secrets

### Où les mettre

| Où | Comment |
|---|---|
| Production | `npx wrangler secret put NOM --env production` (chiffré par Cloudflare, **déployé immédiatement**) |
| Staging | `npx wrangler secret put NOM --env staging`, avec les clés de test |
| En local | `.dev.vars`, **à ajouter à `.gitignore`** avant d'y mettre une clé |
| Copie de sauvegarde | Gestionnaire de mots de passe de Jules : Cloudflare ne réaffiche jamais un secret |

Jamais dans le code, le front, `wrangler.jsonc`, les logs ou un chat. Secrets, variables et bases ne s'héritent pas entre environnements : tout déclarer pour chacun.

### Liste des secrets

| Étape | Secret | Rôle | Où le trouver |
|---|---|---|---|
| 1 | `RESEND_API_KEY` | Envoyer les emails | Resend |
| 1 | `TURNSTILE_SECRET_KEY` | Valider l'anti-spam | Cloudflare, Turnstile |
| 2 | `WOMPI_PRIVATE_KEY` (`prv_test_` / `prv_prod_`) | Relire ou annuler une transaction | Tableau Wompi |
| 2 | `WOMPI_INTEGRITY_SECRET` (`test_integrity_` / `prod_integrity_`) | Signer le montant envoyé à Wompi | Tableau Wompi |
| 2 | `WOMPI_EVENTS_SECRET` (`test_events_` / `prod_events_`) | Vérifier les webhooks Wompi | Tableau Wompi |
| 3 | `WHATSAPP_ACCESS_TOKEN` | Envoyer des messages. Token d'**utilisateur système**, pas le token temporaire de test | Meta Business |
| 3 | `META_APP_SECRET` | Vérifier les webhooks Meta | App Meta, paramètres |
| 3 | `WHATSAPP_VERIFY_TOKEN` | Valider l'URL du webhook | Chaîne aléatoire inventée par nous |
| 3 | `LLM_API_KEY` | Appeler le LLM | Fournisseur choisi |

Si GitHub déploie automatiquement : `CLOUDFLARE_API_TOKEN` va dans les secrets GitHub, pas dans le Worker.

### Variables non secrètes (`vars` dans `wrangler.jsonc`)

- Général : `ENVIRONMENT`, `SITE_URL`, `EMAIL_FROM`, `ADMIN_NOTIFY_EMAIL`, `TURNSTILE_SITE_KEY`
- Access : `ACCESS_TEAM_DOMAIN`, `ACCESS_AUD`
- Wompi : `WOMPI_PUBLIC_KEY` (`pub_test_` / `pub_prod_`), `WOMPI_API_URL` (`https://sandbox.wompi.co/v1` ou `https://production.wompi.co/v1`)
- WhatsApp : `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_WABA_ID`, `GRAPH_API_VERSION`, `ADMIN_WHATSAPP_NUMBER`, `LLM_MODEL`
- Base : le binding `DB` donne accès à D1 sans mot de passe.

## Schéma D1 de départ

```text
offers     (id, slug UNIQUE, kind, name_es, name_en, price_cents, duration_min, active)
slots      (id, starts_at_utc UNIQUE, capacity, status)
bookings   (id, public_token UNIQUE, slot_id, offer_id, seats, price_cents, name, email, phone,
            lang, status, hold_expires_at, version, consent_at, consent_version, utm_json, created_at)
events     (id, provider, dedupe_key, payload, status, attempts, received_at, UNIQUE(provider, dedupe_key))
outbox     (id, channel, kind, recipient, payload, idempotency_key UNIQUE, status, attempts, next_attempt_at)
audit_log  (id, booking_id, actor, action, details, at)
-- étape 2 : gift_cards et
payments   (id, booking_id, reference UNIQUE, provider_tx_id UNIQUE, amount_cents, currency, status, created_at, updated_at)
-- étape 3 : conversations (dont bot_paused_until)
```

- Clés de déduplication : `transaction.id` + statut pour Wompi ; `message.id` pour WhatsApp (plus le statut pour les accusés de livraison).
- Purger régulièrement `events.payload` : il contient des données personnelles.

## Mises en garde

### Critiques

1. **Surréservation.** Jamais un `SELECT` puis un `INSERT`. Une seule instruction `INSERT … SELECT … WHERE places_prises + n <= capacity`, puis vérifier `meta.changes`. Même règle pour déplacer une réservation.
2. **Paiement reçu après expiration de la place.** Bloquer la place plus longtemps que l'expiration du paiement Wompi. Si le cas arrive quand même : retenter la place, sinon statut `paid_needs_action` et alerte à Nathalia. Ne jamais ignorer un paiement.
3. **Webhook Wompi perdu.** Après les 3 relances, plus rien n'arrive. Enregistrer l'`id` du retour client, et le relire par API dans le cron.
4. **Coexistence WhatsApp incertaine.** Garder le même numéro dans l'app et l'API passe, selon Meta, par un Solution Partner ou Tech Provider. Faisabilité pour notre cas non confirmée : **à tester avant de promettre l'étape 3**. Plan B : un second numéro pour le bot.

### Importantes

5. **Coût WhatsApp.** Depuis le 1er octobre 2026, les réponses sous 24 h ne sont plus gratuites sans limite : 1 000 messages de service par mois, puis payants (par numéro d'après la plupart des sources). Les templates utility sont payants même dans la fenêtre de 24 h. Sans moyen de paiement chez Meta, les réponses s'arrêtent après le quota. Ce point remplace le « gratuit » du tableau des coûts de `CLAUDE.md`.
6. **Centimes.** Wompi compte en centimes : 130 000 COP = `13000000`. Entiers uniquement, avec `_cents` dans le nom.
7. **Fuseau.** Stocker en UTC, afficher en `America/Bogota` (UTC−5). Les crons tournent en UTC. « Demain » se calcule à l'heure de Bogotá.
8. **DNS.** Brancher le domaine sur un Worker demande de passer ses serveurs de noms chez Cloudflare. Recopier MX, SPF et DKIM avant, sinon les emails actuels de l'agence tombent.
9. **Admin.** Access doit couvrir `/admin*` **et** `/api/admin/*`. Vérifier aussi le JWT `Cf-Access-Jwt-Assertion` dans le Worker, et désactiver `workers.dev` et les URL de preview, qui contourneraient la protection.
10. **Données personnelles (Ley 1581).** Case d'autorisation non cochée d'avance ; garder la date et la version du texte. Ne pas stocker de données médicales, seulement une déclaration d'aptitude. Faire valider le texte, le cas des mineurs et l'hébergement à l'étranger par un juriste.

### À garder en tête

11. **Limites du plan gratuit.** 100 000 requêtes et 10 ms de CPU par requête ; par exécution, 50 appels externes et 50 requêtes SQL ; 5 crons par compte. Un seul cron par environnement, qui traite de petits lots.
12. **`batch()` de D1.** C'est une transaction, mais un `UPDATE` qui ne touche aucune ligne ne l'annule pas.
13. **Sauvegardes.** D1 ne permet de revenir que 7 jours en arrière. Prévoir un export régulier hors Cloudflare.
14. **Panne.** Si `/api` ne répond pas, afficher un lien WhatsApp vers l'agence.
15. **Passation.** Compte Cloudflare dédié à ce projet, au nom de Jules : plus simple à transférer. Wompi et Meta restent au nom de la cliente.
16. **Vidéos.** Static Assets ne gère pas les requêtes `Range`, ce qui peut casser la lecture sur Safari. Tester, ou héberger les vidéos ailleurs.

## Décisions encore ouvertes

- Capacité réelle par créneau, et réservation confirmée automatiquement ou validée par Nathalia.
- Acompte ou paiement total, et durée de blocage de la place. La durée d'un paiement PSE en attente n'a pas été trouvée.
- Qui rembourse et comment : l'annulation par API Wompi ne couvre que les cartes, et aucun endpoint de remboursement n'a été trouvé.
- Qui contrôle le domaine, et des emails l'utilisent-ils ?
- Second numéro WhatsApp accepté si la coexistence échoue ? Volume mensuel de messages ?

## Docs

- Workers : [limites](https://developers.cloudflare.com/workers/platform/limits/), [secrets](https://developers.cloudflare.com/workers/configuration/secrets/), [environnements](https://developers.cloudflare.com/workers/wrangler/environments/), [Static Assets](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/), [`waitUntil`](https://developers.cloudflare.com/workers/runtime-apis/context/)
- D1 : [limites](https://developers.cloudflare.com/d1/platform/limits/), [tarifs](https://developers.cloudflare.com/d1/platform/pricing/), [`batch()`](https://developers.cloudflare.com/d1/worker-api/d1-database/)
- Access : [validation du JWT](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/)
- Turnstile : [validation serveur](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/)
- Wompi : [clés](https://docs.wompi.co/docs/colombia/ambientes-y-llaves/), [page de paiement](https://docs.wompi.co/docs/colombia/widget-checkout-web/), [événements](https://docs.wompi.co/docs/colombia/eventos/), [transactions](https://docs.wompi.co/docs/colombia/seguimiento-de-transacciones/)
- WhatsApp : [webhook](https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/create-webhook-endpoint), [envoi](https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages), [tarifs](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing), [tokens](https://developers.facebook.com/documentation/business-messaging/whatsapp/access-tokens), [coexistence](https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users)
