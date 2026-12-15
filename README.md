# Projet Yerguir — site internet

Le site est dans le dossier `projet_yerguir_site/`. Pour le voir, ouvrir `projet_yerguir_site/index.html` dans un navigateur : aucune installation n'est nécessaire.

- **Modifier le contenu** : textes, chiffres, liens et archives sont dans `projet_yerguir_site/data.js`. Pour activer les dons, remplacer `links.helloAsso` par l'adresse de la collecte HelloAsso.
- **Simulateur de don** : montants proposés, taux de réduction (66 %) et coût d'une journée enfant dans `support.simulator` (`data.js`).
- **Photo du Hero** : déposer la photo du monument « Nous sommes nos montagnes » (Tatik-Papik) sous `projet_yerguir_site/assets/hero-tatik-papik.jpg` et renseigner son crédit dans `assets.heroCredit`. Tant qu'elle manque, l'ancienne photo s'affiche.
- **Photos de terrain et d'archives** : voir `projet_yerguir_site/assets/photos/README.txt`.
- **Années clés de la frise** : `key: true` sur une édition dans `archives`.
- **Palette de couleurs** : `meta.theme` dans `data.js` (`"seround"`, `"graphite"`, `"sable"`, `"armenie"` ou `"tuf"`). Pour comparer en direct, ajouter `?theme=seround` à l'adresse : un petit sélecteur apparaît en bas de page.
- **En ligne (GitHub Pages)** : https://derkevorkian.github.io/NS2/ (mis à jour automatiquement à chaque modification de `main` ; le `index.html` à la racine redirige vers `projet_yerguir_site/`).
- **Aperçu Netlify (optionnel)** : `netlify.toml` publie `projet_yerguir_site/` sur Netlify. Une fois le dépôt relié à Netlify, chaque push sur `main` met le site à jour et chaque pull request reçoit sa propre adresse d'aperçu.
- **Dossier `hebergement/`** (sécurité, nginx, DNS) : il reste volontairement hors du dépôt et ne doit jamais être publié.
