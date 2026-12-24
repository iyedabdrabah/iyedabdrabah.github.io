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
- Polices auto-hébergées au format WOFF2 : Instrument Sans, Instrument Serif (italique) et JetBrains Mono
- Images WebP/PNG/JPG optimisées, favicon SVG/ICO, icônes PWA et image Open Graph 1200 × 630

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

- **CV** : remplacer `assets/CV_Iyed_Abedrabbou_PFE.pdf` par la nouvelle version (garder le même nom pour que les liens continuent de fonctionner). Le PDF actuel est une version 1 page mise en forme à partir du DOCX `CV_Iyed_Abedrabbou_PFE.docx` de décembre 2026 ; si le DOCX évolue, régénérer le PDF (export Word en PDF) puis remplacer le fichier.
- **Portrait** : remplacer `assets/img/iyed-portrait.webp` (format 4:5, environ 900 × 1200 px).
- **Image de partage** : remplacer `assets/img/og-image.jpg` (1200 × 630 px).
- **Couleurs, espacements, polices** : les variables sont regroupées en haut de `assets/css/style.css` (`:root`).

## Médias des projets

- **Captures réelles** : `wag-home.webp`, `wag-gameplay.webp`, `wag-leaderboard.webp` (WeAreGamers!, interface PHP/MySQL capturée en fonctionnement) et `traveltech-home.webp`, `traveltech-explore.webp`, `traveltech-plan.webp`, `traveltech-assistant.webp` (TravelTech, application capturée en français avec le compte de démonstration).
- **Rendus Blender d’origine** : `olivea-cover.webp`, `olivea-brand.webp`, `olivea-macro.webp`, `olivea-texture.webp` (issus de `olivea_projetexamen.blend`, moteur EEVEE).
- **Illustrations éditoriales** : `code-animation-cover.webp`, `horror-room-cover.webp`, `blender-lab-cover.webp` (aucune capture source fournie pour ces trois projets).
- **DeepWoods** : `deepwoods-bridge.webp`, `deepwoods-character.webp`, `deepwoods-gameplay.webp`.

## Points à garder à l’esprit

- Les projets DeepWoods et WeAreGamers! sont marqués **En cours** : ne pas les présenter comme terminés ou publiés sans mise à jour du contenu.
- Le CV PDF fourni avec le site a été régénéré à partir du DOCX le plus récent (décembre 2026) pour harmoniser le nom « Iyed Abedrabbou », le contenu des projets et le lien vers le portfolio. Si une autre mise en forme est souhaitée, exporter le DOCX depuis Word et remplacer le fichier.
- Le site n’indique nulle part que DeepWoods ou WeAreGamers! sont publiés : ils restent présentés comme des projets en cours.
- Les captures DeepWoods ont été légèrement éclaircies pour la lisibilité sur le site tout en conservant la direction artistique PS1/VHS.
- Les captures WeAreGamers! et TravelTech proviennent de l’exécution locale des projets avec un compte de démonstration : ce ne sont pas des maquettes.

© 2026 Iyed Abedrabbou. Tous droits réservés.
