# YA-Portfolio — portfolio de Yoann Anthony

Vitrine professionnelle du profil hybride **Supply Chain × IT** : 4 applications Rails 8
en production (Aroma Bliss, KidTracker, FamilyHub, RoadTripper), 10 ans d'expérience
supply chain, bilingue FR/EN. Cible : marché suisse (Lausanne).

## Stack

Site 100 % statique vanilla (HTML/CSS/JS), **aucun build step**, aucune dépendance
externe. Carrousels en scroll-snap natif + JS maison. Thème clair uniquement,
animations protégées par `prefers-reduced-motion`. i18n FR/EN avec bascule
(localStorage `ya-lang`).

## Structure

```
index.html            page unique (toutes les sections)
assets/css/style.css  styles (tokens en tête, appendix en fin de fichier)
assets/js/app.js      i18n, carrousels, révélations au scroll
assets/img/           photo hero, logos, captures d'écran des apps (assets/img/apps/)
assets/cv/            CV FR + EN (PDF)
```

## Prévisualisation locale

```bash
python3 -m http.server 8642
# http://127.0.0.1:8642
```

## Déploiement

GitHub Pages sert la branche `master` à la racine du repo : un merge met le
site en ligne immédiatement (pas de workflow CI requis).