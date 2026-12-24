# Portfolio — Iyed Abedrabbou

Site personnel de candidature à un stage PFE (4 à 6 mois) en développement de jeux vidéo et web.

- **En ligne (cible)** : <https://iyedabdrabah.github.io/>
- **Contenu** : sept projets (DeepWoods, WeAreGamers!, Olivéa, TravelTech, animation pilotée par le code, salle d’horreur 3D, laboratoire 3D), compétences, parcours, contact et CV en PDF.
- **Langue** : français.

## Stack

Site statique volontairement simple, sans framework ni étape de build :

- HTML5 sémantique et accessible (`index.html`)
- CSS moderne avec variables et media queries (`assets/css/style.css`)
- JavaScript natif (`assets/js/main.js`) pour le menu mobile, le lien de navigation actif, les apparitions au défilement, la visionneuse d’images, la copie de l’email et l’année du footer
- Direction visuelle bleu électrique, noir et bleu nuit : grille et scanlines discrètes, lueurs bleues, accents HUD et typographie gaming
- Polices auto-hébergées au format WOFF2 : Chakra Petch (titres, navigation), Rajdhani (texte courant), JetBrains Mono (code, métadonnées) et Press Start 2P (accents numériques / HUD)
- Images WebP/PNG/JPG optimisées, favicon SVG/ICO, icônes PWA et image Open Graph 1200 × 630 au même thème bleu

Aucune requête n’est faite vers un service tiers : le site fonctionne hors ligne et respecte `prefers-reduced-motion`.

## Structure

```text
portfolio/
├── index.html
├── site.webmanifest
├── robots.txt
├── sitemap.xml
├── .nojekyll
└── assets/
    ├── CV_Iyed_Abedrabbou_PFE.pdf
    ├── css/style.css
    ├── js/main.js
    ├── fonts/
    └── img/
```

## Prévisualiser en local

Avec PHP (déjà installé via XAMPP) :

```powershell
cd C:\Users\Iyed\portfolio
C:\xampp\php\php.exe -S 127.0.0.1:8770
```

Puis ouvrir <http://127.0.0.1:8770/>. Un simple double-clic sur `index.html` fonctionne aussi, mais le serveur local est plus proche des conditions réelles.

## Déployer sur GitHub Pages

Le dépôt `iyedabdrabah/iyedabdrabah.github.io` publie la branche `main` à la racine. Pour mettre à jour le site :

```powershell
cd C:\Users\Iyed\portfolio
git add -A
git commit -m "Description de la modification"
git push
```

GitHub Pages reconstruit automatiquement le site. L’URL publique est <https://iyedabdrabah.github.io/>.

## Mettre à jour le CV ou une image

- **CV** : remplacer `assets/CV_Iyed_Abedrabbou_PFE.pdf` par la nouvelle version (garder le même nom pour que les liens continuent de fonctionner). Le PDF actuel est l’export Word exact (1 page) du DOCX `CV_Iyed_Abedrabbou_PFE.docx` fourni ; si le DOCX évolue, l’exporter de nouveau en PDF depuis Word puis remplacer le fichier.
- **Portrait** : remplacer `assets/img/iyed-portrait.webp` (format 3:4, `1080 × 1440 px` ; photo actuelle en costume noir, chemise blanche et cravate noire sur fond clair).
- **Image de partage** : remplacer `assets/img/og-image.jpg` (1200 × 630 px, thème bleu/noir).
- **Icônes** : `favicon.svg`, `favicon.ico`, `icon-192.png`, `icon-512.png` et `apple-touch-icon.png` reprennent la lanterne bleue sur fond bleu nuit ; le manifeste (`site.webmanifest`) utilise `#050913`.
- **Couleurs, espacements, polices** : les variables sont regroupées en haut de `assets/css/style.css` (`:root`).

## Médias des projets

- **Captures réelles** : `wag-home.webp`, `wag-gameplay.webp`, `wag-leaderboard.webp` (WeAreGamers!, interface PHP/MySQL capturée en fonctionnement) et `traveltech-home.webp`, `traveltech-explore.webp`, `traveltech-plan.webp`, `traveltech-assistant.webp` (TravelTech, application capturée en français avec le compte de démonstration).
- **Rendus Blender d’origine** : `olivea-cover.webp`, `olivea-brand.webp`, `olivea-macro.webp`, `olivea-texture.webp` (issus de `olivea_projetexamen.blend`, moteur EEVEE).
- **Illustrations éditoriales** : `code-animation-cover.webp`, `horror-room-cover.webp`, `blender-lab-cover.webp` (aucune capture source fournie pour ces trois projets).
- **DeepWoods** : `deepwoods-bridge.webp`, `deepwoods-character.webp`, `deepwoods-gameplay.webp`.

## Points à garder à l’esprit

- Les projets DeepWoods et WeAreGamers! sont marqués **En cours** : ne pas les présenter comme terminés ou publiés sans mise à jour du contenu.
- Le CV PDF joint est l’export Word exact du DOCX fourni (une page, mise en forme d’origine conservée) ; le portrait et l’image de partage ont été mis à jour en même temps que le thème bleu/noir.
- Le site n’indique nulle part que DeepWoods ou WeAreGamers! sont publiés : ils restent présentés comme des projets en cours.
- Les captures DeepWoods ont été légèrement éclaircies pour la lisibilité sur le site tout en conservant la direction artistique PS1/VHS.
- Les captures WeAreGamers! et TravelTech proviennent de l’exécution locale des projets avec un compte de démonstration : ce ne sont pas des maquettes.

© 2026 Iyed Abedrabbou. Tous droits réservés.
