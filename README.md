# Puis-je publier aujourd'hui ?

Application Next.js (App Router) en français pour aider les membres d'un groupe Facebook sur les chiens à savoir si une publication est autorisée aujourd'hui selon les règles du groupe.

## Lancer le projet en local

1. Installer Node.js 20 ou plus récent.
2. Installer les dépendances :

```bash
npm install
```

3. Démarrer le serveur de développement :

```bash
npm run dev
```

4. Ouvrir [http://localhost:3000](http://localhost:3000)

## Déploiement Vercel

Le projet est prêt à être déployé sur Vercel :

1. Importer le dépôt ou le dossier dans Vercel.
2. Laisser les paramètres par défaut pour un projet Next.js.
3. Déployer.

## Structure utile

- `app/page.tsx` : page principale
- `components/publication-assistant.tsx` : interface utilisateur et logique d'interaction
- `lib/publication-rules.ts` : règles centralisées, jours autorisés, sous-catégories et rappels
