let paireCles = null;
let utilisateurInscrit = null;

let dernierChallenge = null;
let derniereSignature = null;

function afficher(id, valeur) {
  document.getElementById(id).textContent = valeur;
}

function versBase64(buffer) {
  return btoa(String.fromCharCode(...new Uint8Array(buffer)));
}

async function requete(route, donnees) {
  const reponse = await fetch(route, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(donnees),
  });

  const resultat = await reponse.json();

  if (!reponse.ok) {
    throw new Error(resultat.message);
  }

  return resultat;
}

async function inscription() {
  try {
    const utilisateur = document.getElementById("utilisateur").value.trim();

    if (!utilisateur) {
      throw new Error("Identifiant obligatoire");
    }

    // Génération des clés dans le navigateur
    const nouvellesCles = await crypto.subtle.generateKey(
      {
        name: "ECDSA",
        namedCurve: "P-256",
      },
      false,
      ["sign", "verify"],
    );

    // Exportation de la clé publique
    const cleExportee = await crypto.subtle.exportKey(
      "spki",
      nouvellesCles.publicKey,
    );

    const clePublique =
      "-----BEGIN PUBLIC KEY-----\n" +
      versBase64(cleExportee) +
      "\n-----END PUBLIC KEY-----";

    const resultat = await requete("/api/register", {
      utilisateur,
      clePublique,
    });

    paireCles = nouvellesCles;
    utilisateurInscrit = utilisateur;

    afficher("clePublique", clePublique);

    afficher("clePrivee", "Clé générée et non exportable");

    afficher("resultat", resultat.message);
  } catch (erreur) {
    afficher("resultat", erreur.message);
  }
}

async function connexion() {
  try {
    if (!paireCles) {
      throw new Error("Inscrivez-vous d'abord");
    }

    const utilisateur = utilisateurInscrit;

    // Demander un challenge au serveur
    const { challenge } = await requete("/api/challenge", { utilisateur });

    afficher("challenge", challenge);

    // Signer le challenge
    const signature = await crypto.subtle.sign(
      {
        name: "ECDSA",
        hash: "SHA-256",
      },
      paireCles.privateKey,
      new TextEncoder().encode(challenge),
    );

    const signatureBase64 = versBase64(signature);

    dernierChallenge = challenge;
    derniereSignature = signatureBase64;

    afficher("signature", signatureBase64);

    // Envoyer la signature au serveur
    const resultat = await requete("/api/authenticate", {
      utilisateur,
      signature: signatureBase64,
    });

    afficher("resultat", resultat.message);
  } catch (erreur) {
    afficher("resultat", erreur.message);
  }
}

async function testerSignatureModifiee() {
    try {
        if (!derniereSignature) {
            throw new Error("Authentifiez-vous d'abord");
        }

        const octets = Uint8Array.from(
            atob(derniereSignature),
            caractere => caractere.charCodeAt(0)
        );

        // Modification d'un bit de la signature
        octets[0] ^= 1;

        const signatureModifiee = versBase64(octets);

        await requete("/api/authenticate", {
            utilisateur: utilisateurInscrit,
            signature: signatureModifiee
        });

        afficher("resultatAttaque", "Signature acceptée");

    } catch (erreur) {
        afficher("resultatAttaque", erreur.message);
    }
}

async function testerChallengeModifie() {
    try {
        if (!dernierChallenge || !paireCles) {
            throw new Error("Authentifiez-vous d'abord");
        }

        const challengeModifie = dernierChallenge + "X";

        const signature = await crypto.subtle.sign(
            {
                name: "ECDSA",
                hash: "SHA-256"
            },
            paireCles.privateKey,
            new TextEncoder().encode(challengeModifie)
        );

        await requete("/api/authenticate", {
            utilisateur: utilisateurInscrit,
            signature: versBase64(signature)
        });

        afficher("resultatAttaque", "Signature acceptée");

    } catch (erreur) {
        afficher("resultatAttaque", erreur.message);
    }
}

async function testerMauvaiseCle() {
    try {
        if (!dernierChallenge) {
            throw new Error("Authentifiez-vous d'abord");
        }

        const autresCles = await crypto.subtle.generateKey(
            {
                name: "ECDSA",
                namedCurve: "P-256"
            },
            false,
            ["sign", "verify"]
        );

        const signature = await crypto.subtle.sign(
            {
                name: "ECDSA",
                hash: "SHA-256"
            },
            autresCles.privateKey,
            new TextEncoder().encode(dernierChallenge)
        );

        await requete("/api/authenticate", {
            utilisateur: utilisateurInscrit,
            signature: versBase64(signature)
        });

        afficher("resultatAttaque", "Signature acceptée");

    } catch (erreur) {
        afficher("resultatAttaque", erreur.message);
    }
}

async function testerRejeu() {
    try {
        if (!derniereSignature) {
            throw new Error("Authentifiez-vous d'abord");
        }

        const resultat = await requete(
            "/api/authenticate",
            {
                utilisateur: utilisateurInscrit,
                signature: derniereSignature
            }
        );

        afficher("resultatAttaque", resultat.message);

    } catch (erreur) {
        afficher("resultatAttaque", erreur.message);
    }
}