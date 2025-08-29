# Projet Express.js + PostgreSQL (à dockeriser)

## Description rapide
Un mini backend Express.js avec une base PostgreSQL pour pratiquer Docker.  
Endpoints disponibles :
- `GET /healthz` : test de connexion à la DB
- `GET /todos` : liste des todos
- `POST /todos` : ajoute un todo `{ "title": "..." }`
- `PATCH /todos/:id` : modifie un todo (champ `done`)
- `DELETE /todos/:id` : supprime un todo

## Lancer en local (sans Docker)
```bash
npm install
npm run dev
```
⚠️ Nécessite une base PostgreSQL avec les variables `.env` configurées.

## Lancer la DB avec Docker Compose
```bash
docker compose -f docker-compose.db.yml up -d
```
La DB sera initialisée avec un tableau `todos` et quelques entrées.

Accès optionnel à pgAdmin : http://localhost:5050 (admin@example.com / admin).

## À toi de jouer : objectifs Docker à réaliser

1. **Écrire ton `Dockerfile` pour l’API**
   - Base: `node:20-alpine`
   - Créer un user non-root
   - Copier `package*.json` puis `npm ci --omit=dev`
   - Copier `src/`, `EXPOSE 3000`, `CMD ["node","src/index.js"]`
   - Bonus: multi-stage, `.dockerignore`, `HEALTHCHECK` sur `/healthz`.

2. **Étendre le compose pour l’API**
   - Ajoute un service `api` qui :
     - build depuis ton Dockerfile
     - utilise `env_file: .env` et dépend de `postgres` (condition: healthy)
     - publie `3000:3000`
     - en dev: `volumes: - ./src:/app/src` + `command: sh -c "npm ci && npm run dev"`

3. **Connexion réseau**
   - Vérifie que `PGHOST=postgres` fonctionne via le réseau compose.

4. **Tests rapides**
```bash
curl http://localhost:3000/healthz
curl -X POST http://localhost:3000/todos -H "content-type: application/json" -d '{"title":"Tester Compose"}'
curl http://localhost:3000/todos
```

5. **Exercices pratiques**
- Rebuild après modification de code vs. hot-reload en bind mount.
- Ajouter une variable d’environnement `MESSAGE` et l’afficher au `/healthz`.
- Ajouter un **healthcheck** côté Dockerfile et côté compose.
- Exécuter un shell dans le conteneur: `docker exec -it <api> sh`.
- Inspecter le réseau: `docker network ls`, `docker inspect`.
