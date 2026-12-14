const {
    verifier
} = require("../exercices/cryptographie");

const {
    genererChallenge,
    obtenirChallenge
} = require("./challenges");

const utilisateurs = new Map();

/**
 * Enregistre un utilisateur et sa clé publique.
 *
 * Un identifiant déjà utilisé doit être refusé.
 */
function inscrire(utilisateur, clePublique) {
    // TODO 1
    throw new Error("Fonction à compléter");
}

/**
 * Génère un challenge pour un utilisateur inscrit.
 *
 * Un utilisateur inconnu doit être refusé.
 */
function demanderChallenge(utilisateur) {
    // TODO 2
    throw new Error("Fonction à compléter");
}

/**
 * Vérifie la preuve de possession de la clé privée.
 *
 * @returns {boolean}
 */
function authentifier(utilisateur, signature) {
    // TODO 3 :
    // Récupérer la clé publique de l'utilisateur.

    // TODO 4 :
    // Récupérer le challenge du serveur.

    // TODO 5 :
    // Vérifier que les données existent.

    // TODO 6 :
    // Vérifier la signature numérique.

    return false;
}

module.exports = {
    inscrire,
    demanderChallenge,
    authentifier
};