# Spinji Stock

Spinji Stock sert à Noa, lycéen qui collectionne les sets et minifigs Lego Ninjago, à cataloguer sa collection et à voir en un coup d'œil lesquelles sont à vendre, avec leur prix estimé.

Site : https://zackitoff.github.io/m291-zacharie/

## À propos de moi
Zacharie Filipetto, alias Zackito, étudiant en 3e année de médiamatique au CPNV de Sainte-Croix.

- Je veux apprendre à créer des interfaces optimisées et intuitives.
- Je veux maîtriser de multiples outils dans le domaine du Web et de la programmation.
- GitHub : Zackitoff

## Écarts avec la maquette
La maquette retenue est la variante **Enji** (fond rouge sombre, accents or). Les différences ci-dessous sont voulues.

- **Placement des boutons** : dans la maquette, « Enregistrer » est tout en haut de l'écran d'ajout et le filtre est un menu déroulant « Tous ▾ ». Pendant les tests, on ne savait pas où cliquer. Sur le site, « Enregistrer » est en bas du formulaire (avec « Annuler »), les trois filtres « Tous / À vendre / Gardées » sont toujours visibles, et le tri est une liste « Trier par ».
- **Bouton « + Ajouter »** : sur téléphone, c'est un bouton rond flottant en bas à droite, toujours à portée du pouce. Sur ordinateur, il reste dans l'en-tête.
- **Responsive** : la maquette ne montre qu'un écran de téléphone. Le site passe à 2 colonnes dès 600 px et à 3 colonnes dès 900 px, et la fiche et le formulaire s'organisent en deux colonnes sur ordinateur.
- **Cartes plus légères** : la carte de la maquette montre aussi les notes. Je les ai retirées de la carte (elles restent sur la fiche) parce que la liste était trop dense.
- **Étoile « Favori »** : absente de la maquette, ajoutée sur la carte (atelier s09, sélecteur `:has()`).
- **Images** : la maquette n'a que des cadres « photo » vides. Le site affiche des images de figurines à fond transparent (étiquette `image` de `data.json`) ; une photo ajoutée par la personne passe avant.
- **En-tête** : le motif de vagues et la légende japonaise ont été retirés, car ils chargeaient l'écran.
- **Fiche** : j'ai ajouté « Modifier » et la date d'ajout, demandés par le brief mais absents de la maquette.
- **Statut** : le brief parle de trois statuts (Gardé, À vendre, Vendu) ; je suis la maquette, qui n'en garde que deux (Gardée, À vendre).

## Micro-interactions
- Les boutons (« + Ajouter », « Enregistrer », « Annuler »…) changent de couleur en douceur au survol et au clic, avec un halo doré au survol. **Il dit :** « ceci se clique, je vous ai entendu ».
- Les cartes apparaissent en fondu, au chargement et à chaque recherche. **Il dit :** « la liste a changé ».
- Le message d'erreur du formulaire (`#erreurs`) apparaît en fondu. **Il dit :** « regardez ici, il y a quelque chose à corriger ».

Les trois mouvements sont coupés quand l'appareil demande moins de mouvement (`prefers-reduced-motion: reduce`), et le halo n'existe que sur les appareils qui savent survoler (`hover: hover`).

## Sources des icônes
| Icône | Où | Source | Licence |
| --- | --- | --- | --- |
| Loupe de la recherche (`icones/loupe.svg`) | champ de recherche, `alt=""` (décorative) | dessinée par moi (un cercle et un trait) | libre, domaine public (CC0) |

Les caractères japonais (sceau de l'en-tête, 売 / 蔵) et l'étoile ☆ / ★ sont du texte, pas des images. Polices : Shippori Mincho B1 et Zen Kaku Gothic New, via Google Fonts, sous licence SIL Open Font.

Les images de figurines (`images/`) représentent des produits LEGO® Ninjago : les droits appartiennent au groupe LEGO. Elles sont utilisées à titre pédagogique, sans but commercial.

## Journal IA
Chaque entrée dit ce que j'ai demandé, ce que l'IA a rendu, ce que j'ai corrigé, et où se trouve la correction.

**1. Le site à partir de la maquette**
- Prompt : « Code mon site à partir de la maquette et des instructions du prof. »
- L'IA a choisi la variante *Manga* (papier crème, encre noire) parce qu'elle semblait la plus sobre.
- Correction : j'ai demandé la variante *Enji* ; les couleurs, les polices et l'en-tête ont été refaits.
- Dans le code : les variables `:root` de `style.css` et les polices de `index.html`.

**2. Les exercices de la semaine 12**
- Prompt : « Fais les exos s12. » (avec le dossier que le prof m'avait donné.)
- L'IA a fait des exercices d'un mauvais pack (debounce, filtres croisés, formulaire de contact).
- Correction : j'ai fourni le bon pack ; les anciens fichiers ont été retirés et la recherche (`champRecherche`, `appliquerFiltres`) et le formulaire (`name`, `FormData`, deux règles, `#erreurs`) refaits.
- Dans le code : `app.js`, fonctions `appliquerFiltres` et gestionnaire `submit` du formulaire.

**3. Les boutons et la densité**
- Prompt : « Rends le site responsive et évalue le placement des boutons, je ne sais pas où cliquer. » puis « Rends-le moins dense. »
- L'IA a déplacé « Enregistrer » en bas du formulaire, rendu les filtres visibles et réduit les cartes, mais elle avait d'abord gardé trop d'éléments sur chaque carte.
- Correction : j'ai demandé de retirer les notes de la carte et de remplacer la case « Favori » par une étoile.
- Dans le code : `fabriquerCarte` dans `app.js` et la section « Allègement » de `style.css`.

**4. Les images de figurines**
- Prompt : « Intègre ces images de figurines à fond transparent. »
- L'IA a deviné le nom de chaque figurine d'après l'image, et certains noms étaient faux ou approximatifs.
- Correction : j'ai trié les fiches pour ne garder que celles qui ont une image et j'ai demandé de rajouter des images pour rester au-dessus de 20 fiches.
- Dans le code : l'étiquette `image` dans `data.json` et la fonction `blocPhoto` de `app.js`.

## État du projet
**Fait**
- 34 fiches dans `data.json`, chargées par `fetch("data.json")`.
- Recherche sans accents, filtres (Tous / À vendre / Gardées), tri, message quand rien n'est trouvé.
- Ajout, modification et suppression de fiche, avec deux règles de validation et les erreurs dans `#erreurs` (sans `alert`).
- Trois micro-interactions, coupées par `prefers-reduced-motion`.
- Lisible de 390 px à un grand écran.

**À faire**
- `TESTS.md` : refaire le plan de test sur l'adresse Pages en navigation privée, faire le test croisé avec un·e camarade et noter les corrections.
- Fiche d'architecture pour l'entretien.
- Release finale (dossier `release/` et `RELEASE.md`).

## Choix techniques
- Rien d'externe, à part les polices : HTML, CSS et JavaScript seuls.
- Les fiches ajoutées, modifiées, supprimées ou mises en favori sont gardées dans le navigateur (`localStorage`) et s'affichent par-dessus celles de `data.json` : il n'y a pas de serveur pour les enregistrer, donc elles ne sont pas partagées entre appareils.
