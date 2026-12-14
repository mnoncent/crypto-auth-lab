const express = require("express");
const path = require("node:path");

const {
    inscrire,
    demanderChallenge,
    authentifier
} = require("./authentification");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(express.static(
    path.join(__dirname, "../public")
));

app.get("/api/health", (req, res) => {
    res.json({
        status: "ok"
    });
});

// Inscription
// Enregistrer la cle publique
app.post("/api/register", (req, res) => {
    const { utilisateur, clePublique } = req.body;

    if (
        typeof utilisateur !== "string" ||
        !utilisateur.trim() ||
        typeof clePublique !== "string" ||
        !clePublique.trim()
    ) {
        return res.status(400).json({
            message: "Données manquantes ou invalides"
        });
    }

    try {
        inscrire(utilisateur, clePublique);

        res.status(201).json({
            message: "Inscription réussie"
        });

    } catch (erreur) {
        res.status(400).json({
            message: erreur.message
        });
    }
});

// Demande de challenge
// Generer un challenge
app.post("/api/challenge", (req, res) => {
    const { utilisateur } = req.body;

    try {
        const challenge = demanderChallenge(utilisateur);

        res.json({ challenge });

    } catch (erreur) {
        res.status(400).json({
            message: erreur.message
        });
    }
});

// Authentification
//verifier la signature
app.post("/api/authenticate", (req, res) => {
    const { utilisateur, signature } = req.body;

    const valide = authentifier(
        utilisateur,
        signature
    );

    if (!valide) {
        return res.status(401).json({
            message: "Authentification refusée"
        });
    }

    res.json({
        message: "Authentification réussie"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(
        `Serveur disponible sur http://localhost:${PORT}`
    );
});