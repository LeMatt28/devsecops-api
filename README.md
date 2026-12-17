# devsecops-api

API Express qui sert de terrain d'entraînement pour construire une chaîne DevSecOps complète, du commit au déploiement.

**État : en cours.** Aujourd'hui l'API expose une route `GET /health` sur le port 3000.

## Lancer le projet

```bash
npm install
node index.js
curl http://localhost:3000/health
```

## Pile technique

Node.js · Express
