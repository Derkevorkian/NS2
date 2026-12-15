# Projet Yerguir — site internet

Le site est dans le dossier `site/`. Pour le voir, ouvrir `site/index.html` dans un navigateur : tout fonctionne sans connexion et sans installation.

- **Modifier le contenu** : textes, chiffres, liens et photos sont dans `site/data.js`. Pour la collecte 2027, remplacer `links.helloAsso` par l'adresse de la collecte puis mettre `campaign.isOpen` à `true`.
- **Mettre en ligne** : seul le contenu de `site/` est publié. Sur Cloudflare Pages ou Netlify, `site/_headers` active les protections ; sur un hébergement classique (OVH, o2switch…), c'est `site/.htaccess`.
- **Dossier `hebergement/`** (sécurité, nginx, DNS, empreintes d'intégrité) : il reste volontairement hors du dépôt et ne doit jamais être publié.

`projet_yerguir_site/` contient une ébauche plus ancienne (une seule page).
