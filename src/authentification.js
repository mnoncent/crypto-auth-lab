const {
    verifier
} = require("../exercices/cryptographie");

const {
    genererChallenge,
    obtenirChallenge
} = require("./challenges");

const utilisateurs = new Map();

function inscrire(utilisateur, clePublique) {
    if (utilisateurs.has(utilisateur)) {
        throw new Error("Utilisateur déjà inscrit");
    }

    utilisateurs.set(utilisateur, clePublique);
}

function demanderChallenge(utilisateur) {
    if (!utilisateurs.has(utilisateur)) {
        throw new Error("Utilisateur inconnu");
    }

    return genererChallenge(utilisateur);
}

function authentifier(utilisateur, signature) {
    const clePublique = utilisateurs.get(utilisateur);
    const challenge = obtenirChallenge(utilisateur);

    if (!clePublique || !challenge) {
        return false;
    }

    try {
        return verifier(
            challenge,
            signature,
            clePublique
        );
    } catch {
        return false;
    }
}

module.exports = {
    inscrire,
    demanderChallenge,
    authentifier
};