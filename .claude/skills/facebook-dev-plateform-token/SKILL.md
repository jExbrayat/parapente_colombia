---
name: facebook-dev-plateform-token
description: Créer, vérifier, renouveler ou réparer le token d'accès Meta (WhatsApp Cloud API) utilisé par le bot. À lire en cas d'erreur 400, 401 ou 190 de la Graph API, de token expiré, de message « Aucune autorisation disponible », ou avant de mettre en place le vrai compte WhatsApp de l'agence.
---

# Token Meta pour WhatsApp

Procédure suivie et vérifiée le 2026-12-23 avec l'app `test-wa-api`. Les libellés de Meta changent souvent.

## Quel token utiliser

| Token | Où | Durée | Usage |
|---|---|---|---|
| Utilisateur | developers.facebook.com, Étape 1, « Générer un token » | Très courte (1 à 2 h constatées), **non affichée** | Essai rapide seulement |
| **Utilisateur système** | business.facebook.com, Paramètres | 60 jours ou jamais | Le bot |

## Créer le token

1. Ouvrir https://business.facebook.com/settings/system-users et vérifier le portefeuille en haut de page.
2. **Ajouter** un utilisateur système. Le rôle `Employee` suffit.
3. Menu **« … » → Affecter des éléments**. Il faut les **deux** :
   - **Applications** → l'app → accès total ;
   - **Comptes de messagerie → Comptes associés** → le compte WhatsApp → **Tout**. C'est le seul droit qui permet d'envoyer des messages.
4. **Générer un token** : choisir l'app, l'expiration, puis seulement `whatsapp_business_messaging` et `whatsapp_business_management`.
5. Le copier tout de suite dans `.env` : Meta ne le réaffiche pas.

## Pièges rencontrés

- **« Aucune autorisation disponible »** : l'app n'est pas affectée à l'utilisateur système (étape 3).
- **Erreur 400 « Object … does not exist … missing permissions » sur le compte, alors que le token est valide** : le compte WhatsApp n'est pas affecté. L'affecter suffit, **sans régénérer le token**.
- **Deux comptes aux noms proches** : le nôtre, « Test Messaging Account », est dans « Comptes associés ». La rubrique « Comptes WhatsApp » en contient un autre, « Test WhatsApp Account ». Comparer l'ID avec celui de l'Étape 1.
- **Modifier `.env` ne change rien au bot en ligne** : il lit le secret du Worker.

## Vérifier

Depuis la racine du dépôt (n'affiche pas le token, n'envoie rien) :

```bash
node .claude/skills/facebook-dev-plateform-token/check-token.mjs .env TEST_WA_API_TOKEN 1558221054034464 1724221719090186
```

Attendu : `valide : true`, type `SYSTEM_USER`, `numéro` et `compte` à `OK`. Vérifier ensuite l'envoi réel en écrivant « salut » au numéro de test.

## Mettre à jour le Worker

```bash
grep '^TEST_WA_API_TOKEN=' .env | cut -d= -f2- | tr -d "\"'\r\n" | npx wrangler secret put WA_TOKEN --name test-wa-bot
```

Actif sans redéployer le code. Logs : `npx wrangler tail test-wa-bot`.

## Identifiants de test (non secrets)

| Élément | Valeur |
|---|---|
| Portefeuille | Test-dev, `2329207437927741` |
| App | `test-wa-api`, `1891446778527517` |
| Compte WhatsApp (WABA) | Test Messaging Account, `1724221719090186` |
| Numéro de test | +1 555 655-3989, Phone Number ID `1558221054034464` |
| Utilisateur système | `jules-dev2` |
| Worker | `test-wa-bot`, secret `WA_TOKEN` |

**Le token actuel expire le 2027-02-21.** Le renouveler avant : générer un nouveau token, mettre à jour `.env` et le Worker, vérifier.

## Pour l'agence

- Tout créer dans le portefeuille Meta **de la cliente**, avec un utilisateur système dédié au bot.
- Préférer l'expiration « jamais » : un renouvellement oublié arrête le bot. Le token reste révocable (« Révoquer les tokens » les révoque pour cet utilisateur système).
- Ne jamais mettre un token dans le code, Git, les logs ou le chat.
