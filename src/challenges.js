const crypto = require("node:crypto");

const challenges = new Map();

const DUREE_VALIDITE = 60_000;

function genererChallenge(
    utilisateur,
    duree = DUREE_VALIDITE
) {
    const challenge = crypto.randomBytes(32)
        .toString("hex");

    challenges.set(utilisateur, {
        valeur: challenge,
        expiration: Date.now() + duree
    });

    return challenge;
}

function obtenirChallenge(utilisateur) {
    const donnees = challenges.get(utilisateur);

    if (!donnees) {
        return null;
    }

    // Vérifier l'expiration
    if (Date.now() >= donnees.expiration) {
        challenges.delete(utilisateur);
        return null;
    }

    return donnees.valeur;
}

function supprimerChallenge(utilisateur) {
    challenges.delete(utilisateur);
}

module.exports = {
    genererChallenge,
    obtenirChallenge,
    supprimerChallenge
};