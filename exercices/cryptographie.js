const crypto = require("node:crypto");


// Generation de la paire de cle
function genererCles() {
    /* 
    generateKeyPairSync() :Generation de la paire de cle asymetrique
    ec : Cryptographie sur les courbes elliptiques
    prime256v1 : Courbe elliptique P-256
    spki : Format de représentation de la clé publique
    pkcs8 : Format de représentation de la clé privée
    pem	: Représentation textuelle des clés

    */
    return crypto.generateKeyPairSync("ec", {
        namedCurve: "prime256v1",

        publicKeyEncoding: {
            type: "spki",
            format: "pem"
        },

        privateKeyEncoding: {
            type: "pkcs8",
            format: "pem"
        }
    });
}

// Signature du message avec la cle privee
function signer(message, clePrivee) {
    /** 
     * sha256 : Fonction de hachage cryptographique
     * crypto.sign() : Génère une signature numérique
     * ieee-p1363 : Format de signature compatible avec l'utilisation de Web Crypto API
     * base64 :	Encode les données binaires sous forme de texte
     */
    return crypto.sign(
        "sha256",
        Buffer.from(message),
        {
            key: clePrivee,
            dsaEncoding: "ieee-p1363"
        }
    ).toString("base64");
}

//Verifier la signature
function verifier(message, signature, clePublique) {
    // crypto.verify() : Vérifie une signature numérique
    return crypto.verify(
        "sha256",
        Buffer.from(message),
        {
            key: clePublique,
            dsaEncoding: "ieee-p1363"
        },
        Buffer.from(signature, "base64")
    );
}

module.exports = {
    genererCles,
    signer,
    verifier
};