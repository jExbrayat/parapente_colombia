# Bot WhatsApp (test)

Petit bot de test sur Cloudflare Workers. Il répond automatiquement aux messages reçus sur le numéro de test Meta.

| Message reçu | Réponse |
|---|---|
| commence par « salut » | Salut, test réussi ! |
| commence par « au revoir » | À bientôt ! |
| autre chose | Je comprends « salut » et « au revoir ». |

Les réponses se modifient dans la fonction `reply()` de `src/index.js`.

## Fonctionnement

1. Le client écrit au numéro WhatsApp.
2. Meta appelle l'URL du Worker (le webhook), qui répond tout de suite `200`.
3. Le Worker envoie la réponse par l'API de Meta, avec le token `WA_TOKEN`.

## Fichiers

- `src/index.js` : code du bot
- `wrangler.jsonc` : configuration Cloudflare
- `.dev.vars` : secrets en local, **ignoré par Git** (modèle : `.dev.vars.example`)

## Commandes

À lancer depuis `whatsapp-bot/` :

```bash
npx wrangler login              # une seule fois
npx wrangler dev                # lancer en local
npx wrangler deploy             # mettre en ligne, les secrets déjà enregistrés sont conservés
npx wrangler tail test-wa-bot   # logs en direct
```

En local, Meta ne peut pas joindre le bot. Un faux message envoyé à la main déclencherait un vrai envoi WhatsApp si `WA_TOKEN` est valide.

## Secrets

| Nom | Rôle |
|---|---|
| `HOOK_PATH` | Chemin secret de l'URL du webhook |
| `VERIFY_TOKEN` | Mot de passe vérifié par Meta à l'enregistrement du webhook |
| `WA_TOKEN` | Token Meta pour envoyer les messages |

Modifier un secret en ligne : `npx wrangler secret put WA_TOKEN`. `.dev.vars` ne sert qu'en local.

`WA_TOKEN` expire le **2027-02-21**. Création, renouvellement et vérification : `.claude/skills/facebook-dev-plateform-token/SKILL.md`.

## Configuration Meta

Dans l'app `test-wa-api`, Étape 2, « Configurer des webhooks » :

- **URL de rappel** : `https://test-wa-bot.jules-exbrayat.workers.dev/<HOOK_PATH>`
- **Vérifier le token** : valeur de `VERIFY_TOKEN`
- **Événement activé** : `messages`

L'app doit aussi être abonnée au compte WhatsApp (`POST /<WABA_ID>/subscribed_apps`). C'est fait pour le compte de test.

## Limites

Code de test, à ne pas utiliser tel quel pour l'agence :

- la signature `X-Hub-Signature-256` de Meta n'est pas vérifiée ;
- les doublons ne sont filtrés qu'en mémoire ;
- un envoi échoué n'est pas retenté ;
- seuls les numéros ajoutés comme destinataires dans Meta reçoivent les réponses.

L'architecture cible est décrite dans `.claude/skills/architecture/SKILL.md`.
