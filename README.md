# devsecops-api : API sécurisée de bout en bout

Je construis une API et toute la chaîne qui la protège, du code jusqu'au cloud.

| Étape | Contenu | État |
|---|---|---|
| **Application** | Node/Express, PostgreSQL, mots de passe hachés (bcrypt), authentification JWT, rôles | ✅ En place |
| **Conteneurs** | Docker (utilisateur non root) et Docker Compose | ✅ En place |
| **CI** | Tests automatiques des accès avec GitHub Actions | ✅ En place |
| **Analyse de sécurité** | Secrets, code, dépendances et images : gitleaks, Semgrep, Trivy | 🔜 À venir |
| **Cloud** | Infrastructure AWS décrite en Terraform, contrôlée par Checkov | 🔜 À venir |

`Node.js` `PostgreSQL` `Docker` `GitHub Actions` `AWS` `Terraform`

Le développement se fait sur la branche [`dev`](../../tree/dev).
