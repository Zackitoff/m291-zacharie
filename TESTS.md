# Tests

## 1. Mon plan de test

Les résultats ci-dessous ont été relevés en local le 08.12.2026 (avant la mise en ligne de cette version). À refaire sur l'adresse Pages, en navigation privée, avant le rendu.

| N° | Ce qu'on teste | Étapes | Résultat attendu | Résultat obtenu | OK ? |
| --- | --- | --- | --- | --- | --- |
| 1 | Cas normal : un mot qui existe | Taper `arin` dans la recherche | Une seule carte : « Arin » | 1 carte affichée : Arin | oui |
| 2 | Cas vide : aucun résultat | Taper `xyz999` dans la recherche | Aucune carte et un message qui le dit | 0 carte, message « Rien ne correspond à « xyz999 ». » | oui |
| 3 | Cas vide : formulaire vide | Ouvrir « + Ajouter », cliquer « Enregistrer » sans rien remplir | Une erreur dans la zone `#erreurs`, aucune fiche ajoutée | « Erreur : Le nom doit avoir au moins 2 caractères. », on reste sur le formulaire | oui |
| 4 | Limite : juste en dessous | Dans le formulaire, nom `A` (1 caractère), « Enregistrer » | Erreur, rien n'est ajouté | « Erreur : Le nom doit avoir au moins 2 caractères. », on reste sur le formulaire | oui |
| 5 | Limite : juste à la limite | Dans le formulaire, nom `Ab` (2 caractères), « Enregistrer » | La fiche est ajoutée et apparaît en premier | Retour à la liste, 35 cartes, « Ab » en première, plus d'erreur | oui |
| 6 | Saisie bizarre : espaces, majuscules, accent | Taper `  NINDROIDE  ` (espaces autour, majuscules, sans accent) | Une seule carte : « Zane – Nindroïde » | 1 carte affichée : Zane – Nindroïde | oui |

## 2. Test croisé reçu (semaine 16)
- **Camarade :**
- **Date :**
- **Tâche :**
- **Observations :**
- **Réussite :** réussie / réussie avec aide / abandonnée, et en combien de minutes

## 3. Ce que j'ai corrigé
| Problème | Gravité | Commit |
| --- | --- | --- |

## 4. Nouveau test (semaine 17)
| N° | Avant | Après | OK ? |
| --- | --- | --- | --- |
