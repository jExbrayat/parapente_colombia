# Prototype : refonte du site de l'agence de parapente

## Objectif
Maquette **statique** pour montrer à la cliente « la gueule » du futur site. Ce n'est PAS le site final : aucune logique, aucun backend, aucun paiement, aucun formulaire fonctionnel.

## Site legacy (référence)
**https://parapentecolombia.com**
- À consulter en premier : en reprendre le contenu (nom, textes, vols, prix, photos si réutilisables, coordonnées, réseaux sociaux).
- Le nouveau design doit être un **clin d'œil** à l'identité du site legacy (couleurs, logo, ton), modernisé.

## Périmètre
- **Une seule page : la page d'accueil.**
- Les liens n'ont pas besoin de fonctionner. Ancres sur la même page acceptables si c'est rapide ; sinon `href="#"`.
- Boutons « Réserver », « Payer », « WhatsApp » : purement visuels.
- Site en espagnol (un sélecteur ES/EN visuel, non fonctionnel, suffit).
- Responsive (mobile d'abord : la majorité des visites viendront du téléphone).

## Sections suggérées de la page d'accueil
1. **Hero** : grande photo ou vidéo de vol, accroche courte, bouton « Reservar tu vuelo ».
2. **Les vols tandem** : cartes par durée avec prix et inclus (pilote certifié, photos/vidéo GoPro, assurance).
3. **Aperçu de réservation** : mini calendrier / sélection de créneau, visuel uniquement, pour montrer que réservation et paiement en ligne arrivent.
4. **Cours de parapente** (l'agence fait aussi de l'enseignement).
5. **Pourquoi nous** : sécurité, expérience, site de vol (Ruitoque / Floridablanca, Bucaramanga).
6. **Avis clients** (placeholders style avis Google).
7. **Cartes cadeaux**.
8. **FAQ** courte (ce qu'il faut porter, météo, âge/poids, sécurité).
9. **Footer** : contact, bouton WhatsApp, réseaux sociaux, localisation.

## Direction artistique
- **Sobre et stylish.** Tendance actuelle, mais intemporelle.
- **Surtout pas un look « IA / tech bro »** : pas de dégradés violets/néon, pas de glassmorphism partout, pas d'emojis, pas de « Powered by AI », pas de look SaaS.
- C'est du parapente : nature, ciel, montagne, liberté. Laisser respirer les photos, beaucoup d'espace.
- Palette inspirée du site legacy et du paysage (ciel, vert des montagnes, terre de Santander).
- Typographie soignée : un titre avec du caractère et un texte très lisible.
- Animations discrètes au plus (fondu au scroll), rien de tape-à-l'œil.

## Technique
- HTML + CSS (+ JS minimal si besoin), un seul `index.html` dans ce dossier, sans build.
- Images : celles du site legacy si accessibles, sinon des placeholders libres de droits (Unsplash) clairement remplaçables.
- Pas de framework lourd : rapide à faire, rapide à ouvrir.
