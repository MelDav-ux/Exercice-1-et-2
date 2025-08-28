// FONCTION : retourne le produit scalaire de v1 et v2
function dot_product(v1, v2) {
  let produit = 0;
  for (let i = 0; i < v1.length; i++) {
    produit += v1[i] * v2[i];
  }
  return produit;
}

// TABLEAU DE COUPLES DE VECTEURS
let couples = [
  { v1: [1, 2], v2: [2, -1] },
  { v1: [3, 4], v2: [1, 2] },
  { v1: [5, 0], v2: [0, 7] }
];

// ALGORITHME PRINCIPAL
for (let i = 0; i < couples.length; i++) {
  let ps = dot_product(couples[i].v1, couples[i].v2); // Appel de la fonction
  if (ps === 0) {
    console.log(`Couple ${i + 1} : Vecteurs orthogonaux`);
  } else {
    console.log(`Couple ${i + 1} : Vecteurs NON orthogonaux`);
  }
}
