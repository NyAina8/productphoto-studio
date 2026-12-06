# ProductPhoto Studio

Landing page statique en anglais pour présenter le projet et valider la demande avant le développement du logiciel Windows.

## Aperçu local

Ouvrir `index.html` dans un navigateur moderne. Les styles, les interactions et les captures utilisent des chemins relatifs. Aucun serveur, framework ou outil de compilation n’est nécessaire.

- `index.html` contient le contenu et les métadonnées de partage.
- `privacy.html` explique la collecte via Google Forms, les mesures Cloudflare et la procédure de désinscription.
- `css/style.css` contient la mise en page, les styles responsive et les états d’interaction.
- `js/main.js` gère le menu, les onglets, l’agrandissement, le formulaire et l’année du pied de page.
- `assets/images/` contient les quatre maquettes d’origine.

## Connexion de la liste d’attente

L’URL de réponse du formulaire publié et les trois identifiants de champs sont centralisés dans `waitlistConfig`, au début de `js/main.js`. Le navigateur soumet directement le formulaire par POST et affiche le résultat fourni par Google Forms.

L’adresse e-mail est obligatoire et validée par le navigateur. La plateforme et le principal problème sont facultatifs. La mention sous le formulaire précise l’usage de l’adresse e-mail et la possibilité de demander son retrait de la liste.

## Hébergement sur Cloudflare Pages

Le site est hébergé sur [Cloudflare Pages](https://productphoto-studio.pages.dev/). Le déploiement sert les fichiers statiques `index.html`, `privacy.html`, `css/`, `js/` et `assets/`, sans commande de compilation. La page d’accueil utilise les URL absolues de production pour son URL canonique et ses métadonnées Open Graph.

Cloudflare Web Analytics est activé sur le projet Pages. La balise a été observée dans le HTML servi en production. Le dépôt ne contient aucun script Analytics ajouté manuellement. [Documentation Cloudflare Pages](https://developers.cloudflare.com/pages/how-to/web-analytics/)


## Rapport de réalisation

La landing page est complète et son interface est en anglais. Les quatre maquettes originales sont intégrées au parcours interactif, et la maquette d’édition figure aussi en haut de page. Le site utilise HTML, CSS et JavaScript natifs, sans installation ni compilation.

### Fichiers créés

- `index.html` pour le contenu, le formulaire et les métadonnées SEO et Open Graph.
- `css/style.css` pour la mise en page responsive et les styles d’interaction.
- `js/main.js` pour le menu, les onglets, l’agrandissement des captures, le formulaire et le copyright dynamique.
- `README.md` et `.gitignore` pour la documentation et les exclusions Git.

### Vérifications effectuées

- Chrome sous Windows a chargé la page localement. Aucun débordement horizontal n’a été détecté à 320, 390, 720, 768, 1 024 et 1 440 px. Le haut de page a été inspecté à 390 et 1 440 px.
- Les ancres internes et le chargement des quatre captures ont été vérifiés. Les empreintes SHA-256 des fichiers PNG correspondent à celles relevées avant les travaux.
- Le menu mobile, la navigation des onglets au clavier, l’agrandissement des captures avec retour du focus, la FAQ, le copyright dynamique et la préférence de réduction des animations ont été vérifiés.
- Tant que Google Forms est déconnecté, le formulaire affiche que les inscriptions sont fermées, désactive les champs et bloque la soumission.

### Ajustements de la landing page

- Titre principal limité à 60 px avec `clamp()`, hero et sections plus compacts, et échelle commune pour les titres de section.
- Trois arguments sous les CTA et rappel du prix de lancement envisagé de 19,99 USD en paiement unique.
- Huit icônes SVG intégrées sans dépendance externe. Les captures portent la mention « Concept mockup » dans le hero, le parcours et l’agrandissement.

### Vérifications après les ajustements

- Chrome sous Windows a confirmé que le titre, le texte, les CTA, le prix et la maquette tiennent dans le premier écran à 1 024 × 768, 1 280 × 720, 1 366 × 768 et 1 440 × 900 px, avec les réglages par défaut.
- Aucun débordement horizontal à 320, 390, 720, 768, 1 024 et 1 440 px. Le haut de page a été inspecté à 390 et 1 366 px.
- Les liens internes, le menu mobile, les onglets au clavier, l’agrandissement avec restitution du focus et la FAQ ont été retestés. La préférence de réduction des animations a été vérifiée sur ordinateur et mobile.
- Les cinq combinaisons texte et fond mesurées dans le hero dépassent 4,5:1. Les icônes SVG décoratives sont exclues de l’arbre d’accessibilité et de la navigation au clavier.
- L’interface reste en anglais et le nom ProductPhoto Studio est conservé. Les quatre fichiers PNG ont gardé leurs empreintes SHA-256. Le formulaire était déconnecté lors de cette vérification et bloquait l’envoi.


### Connexion à Google Forms

- Le formulaire public a répondu en HTTP 200 à une requête GET. Les trois identifiants et le caractère obligatoire ou facultatif des questions correspondent à la configuration de la landing page.
- Dans Chrome sous Windows, le bouton est actif. Une adresse vide ou mal formée est invalide. Une adresse valide permet de laisser les deux autres champs vides.
- La destination, la méthode POST et l’encodage des trois champs ont été vérifiés dans Chrome à partir des données du formulaire. Aucun POST n’a été envoyé à Google Forms pendant les essais.
- Le formulaire tient à 320, 390, 768 et 1 366 px. La mention sur l’usage de l’adresse e-mail est associée au formulaire pour les technologies d’assistance.

### Header sticky

- Le header reste en haut pendant le défilement. Une ombre légère apparaît après avoir quitté le haut de la page. Le décalage des ancres suit la hauteur du header, y compris quand le menu mobile s’ouvre ou se ferme.
- Le menu mobile se ferme après le choix d’une section et y déplace le focus. Échap ferme le menu et rend le focus au bouton. Sur un écran peu haut, le menu peut défiler.
- Tests dans Chrome sous Windows, avec des vues mobiles émulées. Le header reste visible à mi-page et en bas, sans débordement horizontal, à 320, 390, 720, 768 et 1 366 px. L’ancre Features, l’accès direct à Pricing, le retour en haut et le lien d’évitement ont été vérifiés.
- Le dernier lien du menu a été atteint à 600 × 240 px. Le défilement fluide et sa désactivation avec la préférence de réduction des animations ont été vérifiés.

### Préparation à la promotion commerciale

- Ajout de la [politique de confidentialité](privacy.html), de ses liens depuis le formulaire et le pied de page, et du lien de contact par e-mail.
- URL canonique et métadonnées Open Graph absolues sur la page d’accueil. Le nom du produit est protégé de la traduction dans les textes visibles.
- La page publique, l’image Open Graph et les trois liens de documentation ou de confidentialité externes ont répondu en HTTP 200.
- Chrome sous Windows a ouvert la politique depuis les deux liens et vérifié le retour à l’accueil, la cible des liens `mailto:` et l’absence de débordement de la politique de 320 à 1 366 px. La page d’accueil a été contrôlée de 320 à 1 440 px. Le header sticky, le menu mobile, les onglets, l’agrandissement des captures, la FAQ et la validation du formulaire ont été retestés.
- L’équipe a confirmé que la soumission Google Forms en production a réussi. Les essais de cette révision ont contrôlé la validation dans le navigateur sans envoyer de nouvelle inscription.


### Vérifications en attente

- Après le prochain déploiement Cloudflare Pages, vérifier la politique à son URL publique et les aperçus de partage.
- Les essais ont été réalisés dans Chrome. Les autres navigateurs n’ont pas été testés.

