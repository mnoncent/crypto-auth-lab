const express = require("express");
const path = require("node:path");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(express.static(
    path.join(__dirname, "../public")
));

app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        message: "CryptoAuth Lab fonctionne"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Serveur disponible sur http://localhost:${PORT}`);
});