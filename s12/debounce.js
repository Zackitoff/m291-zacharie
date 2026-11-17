// S12-AV1 — Anti-rebond (debounce) sur le champ de recherche.
// Sans anti-rebond, taper 10 lettres en 2 secondes lance 10 filtrages et 10 rendus.
// Avec anti-rebond, le filtre ne s'exécute qu'une fois, 300 ms après la dernière frappe.

// 1. Le minuteur : setTimeout programme une action, clearTimeout l'annule.
//    À chaque frappe on annule le minuteur précédent et on en relance un nouveau :
//    seule la dernière frappe va jusqu'au bout.

// 2. La fonction générique.
function debounce(action, attenteMs) {
  let minuteur;
  return function (...arguments_) {
    clearTimeout(minuteur);
    minuteur = setTimeout(() => action.apply(this, arguments_), attenteMs);
  };
}

// 3. Application sur le champ de recherche (la page de démo fournit #recherche,
//    #liste et #compteur-appels).
function demarrerDemo(lieux) {
  const champ = document.getElementById('recherche');
  const liste = document.getElementById('liste');
  const compteur = document.getElementById('compteur-appels');
  let appels = 0;

  function filtrerEtAfficher() {
    appels++;
    compteur.textContent = appels + (appels > 1 ? ' filtrages exécutés' : ' filtrage exécuté');
    const motCle = champ.value.toLowerCase().trim();
    const resultats = lieux.filter((lieu) => lieu.toLowerCase().includes(motCle));
    liste.replaceChildren(...resultats.map((nom) => {
      const li = document.createElement('li');
      li.textContent = nom;
      return li;
    }));
  }

  champ.addEventListener('input', debounce(filtrerEtAfficher, 300));
  filtrerEtAfficher();
}

if (typeof document !== 'undefined' && document.getElementById('recherche')) {
  demarrerDemo([
    'Kai – Legacy', 'Jay – Tournoi', 'Cole – Core', 'Zane – Titanium', 'Lloyd – Legacy',
    'Nya – Seabound', 'Maître Wu', 'Lord Garmadon', 'Skylor – Spinjitzu', 'Pixal – Techno'
  ]);
}
