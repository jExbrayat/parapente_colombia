# Site de l'agence de parapente : specs et coûts

## Fonctionnalités

**Site web (ES/EN)**
- Présentation de l'agence, des vols tandem, des tarifs, photos et FAQ.
- Réservation en ligne : calendrier, créneaux, capacité selon les pilotes disponibles.
- Paiement en ligne : cartes internationales, PSE et Nequi.
- Confirmation automatique par email.
- Gestion des reports et des annulations (météo).
- Interface d'administration : voir, déplacer et annuler les réservations.

**Chatbot WhatsApp (phase 2)**
- Parcours de réservation guidé par menus WhatsApp (boutons et listes), donc fiable et prévisible.
- Assistant IA pour les questions libres, limité au périmètre de l'agence et appuyé sur sa FAQ.
- Créneaux et prix toujours tirés du système de réservation : l'IA n'invente rien.
- Envoi du lien de paiement directement dans WhatsApp.
- Transfert vers un humain à la demande : le bot se met en pause et l'agence reprend la conversation depuis son app.

## Choix techniques retenus
- Paiement : prestataire local via API (Wompi en priorité ; alternatives : Mercado Pago, PayU, ePayco). Stripe non disponible pour une entreprise colombienne. Page/widget de paiement hébergé par le prestataire (pas de données carte sur notre serveur).
- WhatsApp : WhatsApp Cloud API (Meta) en direct, webhook vers notre backend, LLM au choix via clé API.
- Chatbot hybride : machine à états déterministe pour le parcours principal ; LLM seulement pour le texte libre, avec tool calling (ex. `show_flight_options`, `show_available_slots(date)`, `handoff_to_human`).
- Respecter la règle Meta : bot centré sur l'activité de l'agence, pas d'assistant généraliste.

## Prérequis côté agence
- Entreprise enregistrée (RUT, Cámara de Comercio) et compte bancaire professionnel.
- Compte Meta Business vérifié et numéro WhatsApp (vérifier la coexistence app Business + API).
- Facturation électronique DIAN à prévoir (Alegra, Siigo…).

## Coûts récurrents

| Poste | Coût |
|---|---|
| Paiement (Wompi, Mercado Pago, PayU…) | Commission par transaction (≈ 3 % + frais fixes), pas d'abonnement |
| Hébergement + base de données | 0 à ~10 $/mois |
| Nom de domaine | ~15 $/an |
| WhatsApp : réponses aux clients sous 24 h, menus compris | Gratuit |
| WhatsApp : messages envoyés par l'agence (rappels, relances) | Quelques centimes par message |
| IA du chatbot (Claude, Grok…) | Quelques $/mois au volume d'une agence |
| Facturation électronique (si outil tiers) | Selon l'outil, abonnement mensuel |

Aucune certification de paiement n'est nécessaire : le paiement passe par la page sécurisée du prestataire et l'argent arrive directement sur le compte de l'entreprise.

Les commissions et les tarifs Meta sont des estimations, à vérifier au moment de lancer.
