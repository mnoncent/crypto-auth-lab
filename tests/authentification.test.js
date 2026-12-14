const { test } = require("node:test");
const assert = require("node:assert/strict");

const {
    genererCles,
    signer
} = require("../exercices/cryptographie");

const {
    inscrire,
    demanderChallenge,
    authentifier
} = require("../src/authentification");

const {
    genererChallenge,
    obtenirChallenge
} = require("../src/challenges");

test("Authentification valide", () => {
    const { publicKey, privateKey } = genererCles();

    inscrire("alice", publicKey);

    const challenge = demanderChallenge("alice");
    const signature = signer(challenge, privateKey);

    assert.equal(
        authentifier("alice", signature),
        true
    );
});

test("Rejet d'une attaque par rejeu", () => {
    const { publicKey, privateKey } = genererCles();

    inscrire("bob", publicKey);

    const challenge = demanderChallenge("bob");
    const signature = signer(challenge, privateKey);

    // Première authentification
    assert.equal(
        authentifier("bob", signature),
        true
    );

    // Réutilisation de la même signature
    assert.equal(
        authentifier("bob", signature),
        false
    );
});

test("Rejet d'un challenge expiré", () => {
    const { publicKey, privateKey } = genererCles();

    inscrire("charlie", publicKey);

    const challenge = genererChallenge("charlie", 0);
    const signature = signer(challenge, privateKey);

    assert.equal(
        authentifier("charlie", signature),
        false
    );
});

test("Rejet d'un challenge appartenant à un autre utilisateur", () => {
    const { publicKey, privateKey } = genererCles();

    // Même clé publique pour isoler le test
    // de l'association du challenge
    inscrire("david", publicKey);
    inscrire("emma", publicKey);

    const challenge = demanderChallenge("david");

    demanderChallenge("emma");

    const signature = signer(challenge, privateKey);

    assert.equal(
        authentifier("emma", signature),
        false
    );
});

test("Un nouveau challenge remplace l'ancien", () => {
    const ancien = genererChallenge("frank");
    const nouveau = genererChallenge("frank");

    assert.notEqual(ancien, nouveau);

    assert.equal(
        obtenirChallenge("frank"),
        nouveau
    );
});

test("Le challenge est supprimé après authentification", () => {
    const { publicKey, privateKey } = genererCles();

    inscrire("george", publicKey);

    const challenge = demanderChallenge("george");
    const signature = signer(challenge, privateKey);

    assert.equal(
        authentifier("george", signature),
        true
    );

    assert.equal(
        obtenirChallenge("george"),
        null
    );
});