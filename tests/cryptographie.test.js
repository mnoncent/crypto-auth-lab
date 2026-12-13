const { test } = require("node:test");
const assert = require("node:assert/strict");

const {
    genererCles,
    signer,
    verifier
} = require("../exercices/cryptographie");

test("Génération des clés", () => {
    const { publicKey, privateKey } = genererCles();

    assert.ok(publicKey);
    assert.ok(privateKey);
    assert.notEqual(publicKey, privateKey);
});

test("Vérification d'une signature valide", () => {
    const { publicKey, privateKey } = genererCles();

    const message = "Bonjour CryptoAuth";
    const signature = signer(message, privateKey);

    assert.equal(
        verifier(message, signature, publicKey),
        true
    );
});

test("Rejet d'un message modifié", () => {
    const { publicKey, privateKey } = genererCles();

    const signature = signer("Message original", privateKey);

    assert.equal(
        verifier("Message modifié", signature, publicKey),
        false
    );
});

test("Rejet d'une signature modifiée", () => {
    const { publicKey, privateKey } = genererCles();

    const message = "Bonjour CryptoAuth";
    const signature = signer(message, privateKey);

    const signatureModifiee = Buffer.from(
        signature,
        "base64"
    );

    signatureModifiee[0] ^= 1;

    assert.equal(
        verifier(
            message,
            signatureModifiee.toString("base64"),
            publicKey
        ),
        false
    );
});

test("Rejet d'une mauvaise clé publique", () => {
    const utilisateurA = genererCles();
    const utilisateurB = genererCles();

    const message = "Bonjour CryptoAuth";

    const signature = signer(
        message,
        utilisateurA.privateKey
    );

    assert.equal(
        verifier(
            message,
            signature,
            utilisateurB.publicKey
        ),
        false
    );
});