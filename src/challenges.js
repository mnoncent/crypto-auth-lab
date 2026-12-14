// Gestionnaire de challenge
const crypto = require("node:crypto");

const challenges = new Map();

function genererChallenge(utilisateur) {
    const challenge = crypto.randomBytes(32)
        .toString("hex");
    
    challenges.set(utilisateur, challenge);

    return challenge;
}

function obtenirChallenge(utilisateur) {
    return challenges.get(utilisateur);
}

module.exports = {
    genererChallenge,
    obtenirChallenge
}