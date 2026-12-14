const crypto = require("node:crypto");

// EXERCICE 2 : Signature numérique avec ECDSA

/**
 * Génère une paire de clés asymétriques.
 *
 * Algorithme : EC
 * Courbe : prime256v1
 * Format public : SPKI / PEM
 * Format privé : PKCS8 / PEM
 *
 * @returns {{publicKey: string, privateKey: string}}
 */
function genererCles() {
    // TODO 1
    throw new Error("Fonction à compléter");
}

/**
 * Signe un message avec une clé privée.
 *
 * Hachage : SHA-256
 * Encodage ECDSA : ieee-p1363
 * Résultat : Base64
 */
function signer(message, clePrivee) {
    // TODO 2
    throw new Error("Fonction à compléter");
}

/**
 * Vérifie une signature numérique.
 *
 * @returns {boolean}
 */
function verifier(message, signature, clePublique) {
    // TODO 3
    throw new Error("Fonction à compléter");
}

module.exports = {
    genererCles,
    signer,
    verifier
};