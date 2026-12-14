// EXERCICE 1 : Fondements mathématiques de RSA

const p = 3n;
const q = 11n;
const e = 3n;

// TODO 1 : Calculer le module n
const n = 0n;

// TODO 2 : Calculer l'indicatrice d'Euler
const phi = 0n;

// TODO 3 : Trouver l'exposant privé d
// Indice : (e * d) % phi === 1n
let d = 0n;

// TODO 4 : Construire les clés
const clePublique = {};
const clePrivee = {};

// TODO 5 : Implémenter la signature
function signer(message, clePrivee) {
    throw new Error("Fonction à compléter");
}

// TODO 6 : Implémenter la vérification
function verifier(message, signature, clePublique) {
    throw new Error("Fonction à compléter");
}

// Code fourni pour tester votre implémentation
const message = 4n;
const signature = signer(message, clePrivee);

console.log("Module :", n);
console.log("Phi :", phi);
console.log("Clé publique :", clePublique);
console.log("Clé privée :", clePrivee);
console.log("Message :", message);
console.log("Signature :", signature);

console.log(
    "Signature valide :",
    verifier(message, signature, clePublique)
);

// TODO 7 : Vérifier la signature avec un message modifié