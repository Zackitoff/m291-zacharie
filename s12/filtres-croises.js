// S12-AV2 — Moteur de filtres croisés : texte ET tag ET prix maximum.
// Les trois critères sont indépendants et cumulatifs (opérateur &&).

// 1. L'état des filtres : un seul objet, modifié par les trois écouteurs.
const criteres = { texte: '', tag: 'tous', prixMax: 50 };

// Données de démonstration (inventées).
const items = [
  { nom: 'Plage de Vidy', commune: 'Lausanne', prix: 0, tag: 'lac' },
  { nom: 'Bains des Pâquis', commune: 'Genève', prix: 2, tag: 'lac' },
  { nom: 'Café du Port', commune: 'Vevey', prix: 14, tag: 'restaurant' },
  { nom: 'Terrasse de Grandson', commune: 'Grandson', prix: 18, tag: 'restaurant' },
  { nom: 'Musée de l\'horlogerie', commune: 'La Chaux-de-Fonds', prix: 15, tag: 'musée' },
  { nom: 'Château de Chillon', commune: 'Veytaux', prix: 14, tag: 'musée' },
  { nom: 'Croisière sur le Léman', commune: 'Montreux', prix: 42, tag: 'lac' },
  { nom: 'Table gastronomique', commune: 'Lavaux', prix: 85, tag: 'restaurant' }
];

// 2. Le prédicat : un élément est gardé seulement si les trois conditions sont vraies.
function itemCorrespondAuxCriteres(item) {
  const motCle = criteres.texte.toLowerCase().trim();
  const texteOk = !motCle ||
    item.nom.toLowerCase().includes(motCle) ||
    item.commune.toLowerCase().includes(motCle);
  const tagOk = criteres.tag === 'tous' || item.tag === criteres.tag;
  const prixOk = item.prix <= criteres.prixMax;
  return texteOk && tagOk && prixOk;
}

// 3. Les trois écouteurs mettent à jour UN critère puis appellent le même rafraîchissement :
//    aucun conflit, car chacun ne touche qu'à sa propriété de `criteres`.
function rafraichir() {
  const resultats = items.filter(itemCorrespondAuxCriteres);
  const liste = document.getElementById('resultats');
  document.getElementById('compte').textContent =
    resultats.length + (resultats.length > 1 ? ' résultats' : ' résultat');
  document.getElementById('prix-valeur').textContent = criteres.prixMax + ' CHF';

  liste.replaceChildren(...resultats.map((it) => {
    const li = document.createElement('li');
    li.textContent = `${it.nom} (${it.commune}) · ${it.tag} · ${it.prix} CHF`;
    return li;
  }));
  if (resultats.length === 0) {
    const vide = document.createElement('li');
    vide.textContent = 'Aucun résultat pour ces critères.';
    liste.append(vide);
  }
}

if (typeof document !== 'undefined' && document.getElementById('resultats')) {
  document.getElementById('texte').addEventListener('input', (e) => {
    criteres.texte = e.target.value;
    rafraichir();
  });
  document.getElementById('tag').addEventListener('change', (e) => {
    criteres.tag = e.target.value;
    rafraichir();
  });
  document.getElementById('prix-max').addEventListener('input', (e) => {
    criteres.prixMax = Number(e.target.value);
    rafraichir();
  });
  rafraichir();
}
