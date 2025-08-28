// Ensemble 1 et Ensemble 2
let ensemble1 = [3, 1, 7, 9];
let ensemble2 = [2, 4, 1, 9, 3];

// Initialisation de la somme
let somme = 0;

// Fonction pour vérifier si un élément est présent dans un tableau
function estPresent(tableau, element) {
  for (let i = 0; i < tableau.length; i++) {
    if (tableau[i] === element) {
      return true;
    }
  }
  return false;
}

// Étape 1 : Parcourir ensemble1 et ajouter les éléments non présents dans ensemble2
for (let i = 0; i < ensemble1.length; i++) {
  let element = ensemble1[i];
  if (!estPresent(ensemble2, element)) {
    somme += element;
  }
}

// Étape 2 : Parcourir ensemble2 et ajouter les éléments non présents dans ensemble1
for (let j = 0; j < ensemble2.length; j++) {
  let element = ensemble2[j];
  if (!estPresent(ensemble1, element)) {
    somme += element;
  }
}

// Affichage du résultat
console.log("Somme des éléments distincts :", somme); // Résultat attendu : 13
