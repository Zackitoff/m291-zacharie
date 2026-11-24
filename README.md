# M291 — zacharie
Zacharie Filipetto, alias Zackito, étudiant en 3e année de médiamatique au CPNV de Sainte-Croix.

## Ce que je veux apprendre
- Crée des interfaces optimisées et intuitves
- Maîtriser de multiples outils dans le domaine du Web et de la programmation.
- 
## Mon projet (idée en une phrase)
(Avez-vous déjà une idée, ou pas encore ?)

## Comment me trouver
- GitHub : Zackitoff

## Spinji Stock (dossier `Projet/`)
Les fiches ajoutées par le formulaire restent dans le navigateur de la personne (localStorage) : il n'y a pas de serveur pour les enregistrer. Elles s'affichent par-dessus celles de `data.json`, mais ne sont pas partagées entre appareils.

## Micro-interactions
- Les boutons (« + Ajouter », « Enregistrer », « Trier »…) changent de couleur en douceur au survol et au clic, avec un halo doré au survol. Ils disent : « ceci se clique, je vous ai entendu ».
- Les cartes apparaissent en fondu, au chargement et à chaque recherche. Elles disent : « la liste a changé ».
- Le message d'erreur du formulaire (`#erreurs`) apparaît en fondu. Il dit : « regardez ici, il y a quelque chose à corriger ».

Les trois mouvements sont coupés quand l'appareil demande moins de mouvement (`prefers-reduced-motion: reduce`), et le halo n'existe que sur les appareils qui savent survoler (`hover: hover`).
