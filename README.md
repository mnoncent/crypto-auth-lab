# CryptoAuth Lab

## Présentation

CryptoAuth Lab est un atelier pratique portant sur la cryptographie asymétrique appliquée à l'authentification sans mot de passe.

L'objectif est de comprendre les mécanismes cryptographiques sur lesquels reposent notamment WebAuthn et les Passkeys, en développant et en sécurisant un protocole d'authentification simplifié.

**Durée :** 2 heures  
**Public cible :** étudiants de cinquième session en informatique.

## Prérequis

- Git
- Docker Desktop
- Un éditeur de code
- Un navigateur Web moderne
- Des connaissances de base en JavaScript et en API REST

## Installation

Cloner le dépôt GitHub :

```bash
git clone https://github.com/mnoncent/crypto-auth-lab
cd crypto-auth-lab
```

Démarrer l'environnement Docker :

```bash
docker compose up --build
```

Accéder à l'application :

http://localhost:3000

## Exercices

| Exercice | Sujet | Durée |
|---|---|---|
| 1 | Fondements mathématiques de RSA | 15 min |
| 2 | Signature numérique avec ECDSA | 20 min |
| 3 | Protocole d'authentification | 35 min |
| 4 | Expérimentation des vulnérabilités | 20 min |
| 5 | Sécurisation du protocole | 20 min |
| 6 | Analyse et comparaison avec WebAuthn | 10 min |
| **Total** | | **120 min** |

## Commandes utiles

Exécuter l'exercice RSA :

```bash
docker compose exec app node exercices/rsa.js
```

Exécuter les tests cryptographiques :

```bash
docker compose exec app node --test tests/cryptographie.test.js
```

Exécuter les tests d'authentification :

```bash
docker compose exec app node --test tests/authentification.test.js
```

Exécuter tous les tests :

```bash
docker compose exec app npm test
```

Consulter les journaux du serveur :

```bash
docker compose logs -f app
```

Arrêter l'environnement :

```bash
docker compose down
```

## Technologies utilisées

- JavaScript
- Node.js
- Express.js
- Web Crypto API
- Docker
- RSA (implémentation pédagogique)
- ECDSA P-256
- SHA-256

## Documentation

- [Node.js Crypto](https://nodejs.org/api/crypto.html)
- [Web Crypto API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API)
- [WebAuthn — W3C](https://www.w3.org/TR/webauthn-3/)
- [FIDO Alliance](https://fidoalliance.org/)

## Avertissement

Cette application est exclusivement destinée à l'apprentissage. Elle contient volontairement des vulnérabilités que les étudiants devront identifier et corriger.

Elle ne constitue pas une implémentation complète de WebAuthn et ne doit pas être utilisée dans un environnement de production.