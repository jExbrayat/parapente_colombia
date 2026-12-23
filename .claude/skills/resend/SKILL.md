---
name: resend
description: Envoi des emails transactionnels du projet avec Resend depuis Cloudflare Workers (confirmation de réservation, notification à Nathalia, report météo, carte cadeau). À lire avant d'écrire ou de modifier du code qui envoie un email, de configurer le domaine d'envoi ou de diagnostiquer un email non reçu.
---

# Emails avec Resend

Choix : Resend, offre gratuite. Alternative : Brevo (300 emails/jour), utile si Nathalia veut des newsletters.
Infos vérifiées dans la doc Resend le 2026-12-23 ; revérifier les quotas avant le lancement.

## Limites de l'offre gratuite

- 100 emails/jour (UTC) et 3 000/mois, emails reçus compris. Chaque destinataire `to`/`cc`/`bcc` compte pour un.
- 10 requêtes/seconde pour toute l'équipe.
- 3 domaines vérifiés, historique conservé 30 jours.
- Pièces jointes : 40 Mo max par email, après encodage Base64.
- Quota dépassé : erreur `429` (`daily_quota_exceeded` / `monthly_quota_exceeded`). **Resend ne met pas en file et ne réessaie pas.**

## Règles du projet

1. **Enregistrer la réservation en base d'abord**, envoyer l'email ensuite. Un échec d'email ne doit jamais faire échouer une réservation.
2. Garder le statut de chaque email en base (`pending`, `sent`, `failed`) et réessayer les échecs avec un Cron Trigger.
3. Toujours passer une clé d'idempotence `<événement>/<id>`, par exemple `booking-confirmed/123`. Elle évite les doublons pendant 24 h ; au-delà, c'est le statut en base qui protège. Pour un événement répétable (report), inclure un numéro de version : `booking-moved/123/2`.
4. Un envoi par destinataire : ne jamais mettre plusieurs clients dans le même `to`.
5. Emails au client dans sa langue (ES/EN) ; notifications à Nathalia en espagnol.
6. Échapper les données saisies par le client avant de les insérer dans le HTML.

## Clé API

- Secret Workers : `npx wrangler secret put RESEND_API_KEY`. En local : `.dev.vars`, à garder hors de git.
- Jamais dans le code, le navigateur, les logs ou le chat.

## Exemple (Worker, sans SDK)

```ts
export async function sendEmail(
  env: { RESEND_API_KEY: string; EMAIL_FROM: string },
  mail: { to: string; subject: string; html: string; text: string; key: string },
) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': mail.key,
    },
    body: JSON.stringify({
      from: env.EMAIL_FROM,
      to: [mail.to],
      subject: mail.subject,
      html: mail.html,
      text: mail.text,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
  return (await res.json()) as { id: string };
}
```

Le SDK `resend` existe aussi ; il renvoie `{ data, error }`, donc tester `error`.

## Domaine d'envoi

- Ajouter le domaine de l'agence dans Resend, puis les enregistrements DNS que Resend affiche. Il faut l'accès au DNS de `parapentecolombia.com`.
- Avant de toucher au DNS, relever les enregistrements existants (MX, SPF) pour ne pas casser les emails actuels de l'agence.
- Envisager un sous-domaine d'envoi pour isoler la réputation.
- Tests avant vérification du domaine : expéditeur `onboarding@resend.dev`, destinataire `delivered@resend.dev`.

## Doc

- Index : https://resend.com/docs/llms.txt
- Workers : https://resend.com/docs/send-with-cloudflare-workers.md
- Quotas : https://resend.com/docs/knowledge-base/account-quotas-and-limits.md
- Idempotence : https://resend.com/docs/dashboard/emails/idempotency-keys.md
