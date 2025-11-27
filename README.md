# React + Vite (TypeScript)

Projet de base React démarré avec Vite.

## Prérequis
- Node.js 18+

## Installation et démarrage
```powershell
# Dans le dossier du projet
npm install
npm run dev
```

## Build et preview
```powershell
npm run build
npm run preview
```

## Appel backend
- En développement, le formulaire envoie un `POST` vers `/generate` (proxy Vite → `http://localhost:8000/generate`).
- Assurez-vous que votre backend écoute sur `localhost:8000` et accepte `Content-Type: application/json`.
- Le proxy Vite évite les problèmes de CORS et la requête `OPTIONS`.
- En cas d’erreur réseau ou réponse non-JSON, le texte brut est affiché dans la section "Réponse".
