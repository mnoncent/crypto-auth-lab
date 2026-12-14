const crypto = require("node:crypto");

const challenges = new Map();

/**
 * Génère un challenge aléatoire de 32 octets,
 * l'associe à un utilisateur et le retourne
 * sous forme hexadécimale.
 */
function genererChallenge(utilisateur) {
    // TODO - Exercice 3
    throw new Error("Fonction à compléter");
}

/**
 * Récupère le challenge associé à un utilisateur.
 */
function obtenirChallenge(utilisateur) {
    // TODO - Exercice 3
    throw new Error("Fonction à compléter");
}

module.exports = {
    genererChallenge,
    obtenirChallenge
};