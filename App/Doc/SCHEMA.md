# Schéma de l'API

```mermaid
flowchart LR
    CLIENT["CLIENT<br/>envoie une requête"]
    INDEX["index.js<br/>express.json crée req.body<br/>app.use choisit la route"]
    CLIENT --> INDEX

    %% ---------- /health ----------
    INDEX -->|"GET /health"| H["api-check.js"]
    H --> HR["res : Hello, World!"]

    %% ---------- /db-check ----------
    INDEX -->|"GET /db-check"| DC["db-check.js"]
    DC --> DCR["res : heure de la base"]
    DC -->|"SELECT NOW"| POOL

    %% ---------- /register ----------
    INDEX -->|"POST /register<br/>req.body = email + password"| RG["register.js<br/>bcrypt.hash du mot de passe"]
    RG --> RGR["res : User registered"]
    RG -->|"INSERT email + hash"| POOL

    %% ---------- /login ----------
    INDEX -->|"POST /login<br/>req.body = email + password"| LG["login.js<br/>bcrypt.compare<br/>jwt.sign id + role"]
    LG --> LGR["res : token JWT valable 1h"]
    LG --> LGE["res 401 : Identifiants invalides"]
    LG -->|"SELECT WHERE email"| POOL

    %% ---------- /profile ----------
    INDEX -->|"GET /profile<br/>header Authorization: Bearer jeton"| AUTH["MIDDLEWARE<br/>authentificationMiddleware<br/>jwt.verify avec JWT_SECRET<br/>req.user = id + role"]
    AUTH -->|"jeton absent ou faux"| E401["res 401 : Token manquant ou invalide"]
    AUTH -->|"next() : req.user transmis"| PR["profile.js"]
    PR --> PRR["res : message + req.user"]

    %% ---------- /admin (à faire) ----------
    INDEX -.->|"GET /admin (à faire)"| AUTH
    AUTH -.->|"next()"| ADM["MIDDLEWARE adminOnly<br/>req.user.role = admin ?"]
    ADM -.->|"non"| E403["res 403 : Accès interdit"]
    ADM -.->|"oui : next()"| ADMR["route /admin"]

    %% ---------- base et secrets ----------
    POOL["Db/db.js<br/>Pool de connexions"] --> PG[("PostgreSQL<br/>table users :<br/>id, email, password_hash, role")]
    ENV[".env"] -.->|"DATABASE_URL"| POOL
    ENV -.->|"JWT_SECRET : signer"| LG
    ENV -.->|"JWT_SECRET : vérifier"| AUTH

    classDef reponse fill:#d4f4dd,stroke:#2e7d32,color:#000
    classDef erreur fill:#fde0dc,stroke:#c62828,color:#000
    classDef middleware fill:#ffe9b3,stroke:#ef6c00,color:#000
    classDef base fill:#d6e8ff,stroke:#1565c0,color:#000
    class HR,DCR,RGR,LGR,PRR,ADMR reponse
    class LGE,E401,E403 erreur
    class AUTH,ADM middleware
    class POOL,PG base
```

## Lecture

- **Vert** : la réponse envoyée au client. **Rouge** : une erreur. **Orange** : un middleware. **Bleu** : la base de données.
- Trait plein : existe déjà. Trait pointillé : à faire (`/admin` et `adminOnly`) ou lecture du `.env`.
- `req` se remplit en chemin : `req.body` (par `express.json()`), puis `req.user` (par le middleware).
- `next()` passe la main au maillon suivant. Sans `next()`, le maillon répond lui-même avec `res`.
