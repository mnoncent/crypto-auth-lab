// Valeur initiales 
// Pour calculer le module 
const p = 3n;
const q = 11n;
const e = 3n;

// Calcul du module 
const n = p * q;

// Calcul de l'indicatrice d'Euler
const phi = (p-1n) * (q-1n)

// Recherche de l'exposant prive
let d = 1n;

while ((e * d) % phi !== 1n) {
    d++;
}

// Cle publique et cle privee
const clePublique = { e, n }
const clePrivee = { d, n }

//Generation d'une signature 
function signer(message, clePrivee) {
    return message ** clePrivee.d % clePrivee.n;
}

// Verification d'une signature 
function verifier(message, signature, clePublique) {
    const resultat = 
        signature ** clePublique.e % clePublique.n;

    return resultat === message;
}


// Message original
const message = 4n;

// Signature du message
const signature = signer(message, clePrivee);


//Affichage des resultats
console.log("Module :", n);
console.log("Phi :", phi);
console.log("Clé publique", clePublique);
console.log("Clé privée :", clePrivee);

console.log("Message :", message);
console.log("Signature :", signature);

// Verification du message original
console.log(
    "Signature valide :",
    verifier(message, signature, clePublique)
);

// Vérification d'un message modifié
console.log(
    "Message modifié valide :",
    verifier(5n, signature, clePublique)
);