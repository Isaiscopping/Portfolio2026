# Portfolio : Isabelle Jakob-Tanguay

Site statique multi-pages (HTML5, CSS3, JavaScript sans framework).

## Lancer le site en local

1. Installer [Node.js](https://nodejs.org) (une seule fois).
2. Dans ce dossier :
   ```bash
   npm install
   npm start        # ou : npm run dev
   ```
3. Le site s'ouvre sur http://localhost:3000 et se recharge à chaque modification.

(Sans Node : ouvrez `index.html` dans le navigateur, tout fonctionne aussi.)

## Structure

```
index.html                     Accueil
a-propos.html                  À propos de moi
projets/                       affrontement-fromage.html, lysse.html, degootant.html
css/style.css                  Styles (couleurs/polices : variables en haut du fichier)
js/script.js                   Lightbox
assets/docs/                   Votre CV en PDF (cv.pdf)
assets/images/                 Vos images
```

## Ce qu'il reste à remplir (cherchez `TODO` dans les fichiers)

- **CV** : déposez `cv.pdf` dans `assets/docs/`.
- **Courriel** et **LinkedIn** : modifiez les liens `TODO` dans la barre de navigation (à refaire dans chacune des 5 pages).
- **Photos** : sur chaque page, supprimez le `<div class="placeholder">` et décommentez la balise `<img>` indiquée juste au-dessus. Ajoutez `class="zoomable"` pour l'agrandissement.
- **Vidéos YouTube** : remplacez le placeholder par l'`<iframe>` commenté (changez `VIDEO_ID`).
- **Portrait** : `assets/images/isabelle.jpg`.

## Publier sur GitHub Pages

1. Créez un dépôt GitHub et envoyez-y ces fichiers (`node_modules` ne doit pas être envoyé).
2. Dépôt → *Settings* → *Pages* → *Deploy from a branch* → `main` / `(root)`.
3. Le site est en ligne à `https://VOTRE-NOM.github.io/NOM-DU-DEPOT/`.
   Tous les chemins sont relatifs, donc aucun réglage supplémentaire.
