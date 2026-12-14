const {
    verifier
} = require("../exercices/cryptographie");

const {
    genererChallenge,
    obtenirChallenge,
    supprimerChallenge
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
        const valide = verifier(
            challenge,
            signature,
            clePublique
        );

        if (valide) {
            supprimerChallenge(utilisateur);
        }

        return valide;

    } catch {
        return false;
    }
}

module.exports = {
    inscrire,
    demanderChallenge,
    authentifier
};