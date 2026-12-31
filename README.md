# Vitrine unslope-ui

Les refontes faites avec **unslope-ui**, une skill Claude qui reprend les interfaces générées par une IA, et les remarques de ceux qui les essaient.

**[Ouvrir la vitrine](https://edatronique.github.io/unslope-ui-vitrine/)** : descendez vers les maquettes, touchez-en une pour voir l'écran d'avant, essayez la nouvelle, touchez « Commenter » et entourez ce qui vous gêne ou vous plaît. Le bouton « Envoyer » ouvre ici un ticket déjà rempli.

## Laisser une remarque

- La partie entre accolades, comme `{#fait}`, indique l'endroit que vous avez entouré. Laissez-la : elle sert à le retrouver.
- Les tickets sont publics. N'y mettez ni nom de client, ni donnée personnelle.
- Une remarque retenue corrige l'écran, puis devient une règle que la skill vérifie sur les refontes suivantes.

## Ajouter une refonte

Réservé aux collaborateurs d'unslope-ui. **Tout ce qui arrive ici est public** : l'accord d'abord, et des données inventées.

1. À la fin d'une refonte, la skill propose de l'ajouter. Elle prépare un dossier dans `refontes/`, avec ses images.
2. `node construire.mjs`, puis regardez `_site/index.html`.
3. Une branche, une pull request. À la fusion, le site se met à jour tout seul : la nouvelle refonte passe en premier, les précédentes la suivent.

Rien d'autre à modifier : ni la page, ni une liste.

Dans `fiche.json`, `mieux` est facultatif : une phrase sur ce que la refonte a changé. Elle s'affiche sur la fiche. `enFin` garde une refonte en dernier, quelle que soit sa date : c'est le cas de la vitrine elle-même, pour qu'on n'arrive pas sur un site dans un site.

## Ce qu'il y a dedans

| Fichier | Rôle |
|---|---|
| `refontes/<nom>/` | Une refonte : `fiche.json`, les maquettes, les images avant et après, et parfois `avant.html`, l'application d'origine |
| `site.html` | La page |
| `polices/` | Montserrat et Fira Sans, avec leurs licences |
| `lecons.json`, `lecons/` | Les remarques qui ont changé la skill |
| `construire.mjs` | Assemble le site. GitHub le lance à chaque fusion |

Photos de la cave d'après Marie-Lan Taÿ Pamart, Wikimedia Commons, CC BY 4.0. Polices Montserrat et Fira Sans, licence OFL (`polices/`).

Life_Audit, conçu et développé par Russel Atebede, tous droits réservés, montré avec son accord. Polices Cormorant Garamond, Plus Jakarta Sans et JetBrains Mono (SIL OFL 1.1), icônes Lucide (ISC).
