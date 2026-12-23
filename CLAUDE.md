# Parapente Colombia : site de réservation + assistant WhatsApp

## Contexte
- Cliente : Nathalia, agence de parapente à Bucaramanga (Ruitoque / Floridablanca). Tandems + école de parapente (cours, licences). PME locale, budget serré.
- Site actuel (legacy) : https://parapentecolombia.com. Réservation aujourd'hui uniquement par WhatsApp, pas de paiement en ligne.
- Projet accepté (déc. 2026). Ordre de livraison : **1. site + réservations → 2. paiement en ligne → 3. assistant WhatsApp**.
- La cliente n'est pas technique : elle ne doit jamais avoir à configurer quoi que ce soit (clés API, hébergement…).

## Fichiers du dépôt
- `docs/index.html` : maquette statique validée (design, sections, contenus, prix, traductions ES/EN). Point de départ visuel du vrai site.
- `docs/prototype.md` : brief de la maquette (direction artistique).
- `docs/demo/` : capture du chat WhatsApp et vidéo de démo (`video/scenes.html` + `video/record.js`, rendu avec Playwright + ffmpeg).
- `contrato/` : contrat (pas lié au dev).

## Direction artistique
- Sobre et stylish, nature et photos, mobile d'abord. Clin d'œil à l'identité du site legacy.
- **Pas de look « IA / tech bro »** : pas de dégradés néon, pas de look SaaS, pas d'emojis partout.

## Fonctionnalités

**Étape 1 – Site + réservations**
- Site ES/EN (autres langues faciles à ajouter) : vols tandem, cours, cartes cadeaux, FAQ, avis, contact.
- Prix de la maquette : Vuelo Clásico 130 000, Panorámico 150 000, Extremo 180 000 COP (à confirmer avec la cliente).
- Réservation : calendrier, créneaux, capacité selon les pilotes disponibles (elle + un pilote tandem).
- Confirmation au client par email ; **notification à Nathalia à chaque réservation** (email d'abord, WhatsApp dès que le compte Meta est prêt).
- Reports / annulations (météo). Règles actuelles dans la FAQ de la maquette (changement de nom 20 %, remboursement -30 %).
- Admin simple : voir, déplacer, annuler les réservations.
- SEO : mots-clés « parapente Bucaramanga », « paragliding Bucaramanga », Ruitoque, Floridablanca, Santander ; une page par offre ; schema.org (`LocalBusiness`, `Product`, `FAQPage`) ; fiche Google Business. Peu de concurrence locale en ligne.
- Elle paie de la pub Instagram/Facebook (~10 000 COP/jour) : les annonces doivent pouvoir pointer directement vers une page de réservation / carte cadeau (prévoir UTM).

**Étape 2 – Paiement en ligne**
- Wompi en priorité (alternatives : Mercado Pago, PayU, ePayco). Stripe indisponible pour une entreprise colombienne.
- Cartes, PSE, Nequi. Paiement total ou acompte (contre les no-shows).
- Widget / page hébergée par le prestataire : aucune donnée carte chez nous, pas de certification PCI à gérer.
- Webhooks pour confirmer les paiements. L'argent va directement sur le compte de l'agence.
- Cartes cadeaux achetables en ligne (PDF / email, valables 12 mois).
- Commission ≈ 3–4 % (IVA sur commission incluse) : intégrée au prix, pas de frais ajoutés au checkout.

**Étape 3 – Assistant WhatsApp**
- WhatsApp Cloud API (Meta) en direct, webhook vers notre backend. LLM au choix via clé API.
- Hybride : parcours principal déterministe (boutons ≤ 3, listes ≤ 10) ; LLM uniquement pour le texte libre, avec tool calling (`show_flight_options`, `show_available_slots(date)`, `send_payment_link`, `handoff_to_human`).
- Prix et créneaux toujours lus dans la base : l'IA n'invente rien.
- Transfert vers un humain : le bot se met en pause, Nathalia répond depuis son app (coexistence app Business + API, à vérifier).
- Demande d'avis Google après chaque vol (template utility).
- Pour Nathalia (numéro admin) : notifications de réservation, résumé du lendemain, commandes simples (« reservas mañana »). Les notifications doivent arriver sur un **numéro différent** de celui de l'agence.
- Règle Meta 2026 : bot centré sur l'activité de l'agence, pas d'assistant généraliste.

## Choix d'infrastructure
- Coût de fonctionnement visé : quasi nul hors chatbot (~20–55 000 COP/mois au total).
- Hébergement : **Cloudflare Pages/Workers** (Vercel Hobby interdit l'usage commercial).
- Base de données sur offre gratuite **qui ne se met pas en pause** (attention à Supabase free : pause après 7 jours d'inactivité).
- Emails transactionnels : Resend / Brevo (offre gratuite).
- **Comptes au nom de la cliente** : domaine, Wompi, Meta Business / WhatsApp, Google Business (Jules en admin/collaborateur).
- **Infra au nom de Jules** (hébergement, BDD, clé LLM), payée par la maintenance.
- **Réversibilité obligatoire** : code transférable (dépôt GitHub), README pour qu'un autre développeur puisse reprendre, migration possible vers des comptes de la cliente. Sans le chatbot, le site doit pouvoir tourner gratuitement.

## Prérequis côté agence
- Entreprise enregistrée (RUT, Cámara de Comercio) et compte bancaire pro.
- Compte Meta Business vérifié + numéro WhatsApp.
- Facturation électronique DIAN à prévoir (Alegra, Siigo…).

## Coûts récurrents (estimations, à vérifier au lancement)

| Poste | Coût |
|---|---|
| Paiement (Wompi…) | ≈ 3 % + frais fixes par transaction, pas d'abonnement |
| Hébergement + BDD + emails | 0 |
| Nom de domaine | ~15 $/an |
| WhatsApp : réponses sous 24 h, menus compris | Gratuit |
| WhatsApp : messages initiés par l'agence (rappels, avis, notifications) | Quelques centimes par message |
| LLM du chatbot | Quelques $/mois |
