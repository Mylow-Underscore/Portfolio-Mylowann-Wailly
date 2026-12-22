# Wyloz Buisness — Portfolio

Portfolio et espace client développé avec Next.js, React et TypeScript. Le site présente les services et réalisations de Mylowann Wailly, avec des formulaires de contact et une administration de clients.

## Stack technique

- **Next.js 16 / React 19 / TypeScript strict**
- **Tailwind CSS 4** et **Motion**
- **MySQL / MariaDB** avec **Prisma 7**
- Sessions signées et chiffrées avec **iron-session**
- Mots de passe hachés avec **bcryptjs** (coût 12)
- E-mails transactionnels avec **Resend**
- Tests avec **Vitest** et **Playwright**

## Fonctionnalités actuelles

- Accueil avec vidéo responsive optimisée et mode reduced-motion
- Présentation des services et filtrage des projets
- Pages de détail pour le montage PC et la maison connectée
- Formulaire de contact et endpoint de demande de devis
- Connexion, déconnexion et espace client
- Administration et création de clients sur desktop et mobile
- Recherche de clients réservée aux rôles autorisés
- En-têtes de sécurité, CSP, `no-store` sur les API sensibles et pages privées en `noindex`

## Démarrage

### Prérequis

- Node.js 20 ou supérieur
- MySQL ou MariaDB
- npm

### Installation

```bash
npm install
Copy-Item .env.example .env
```

Renseigne ensuite les valeurs réelles dans `.env` ou `.env.local`. Ne commit jamais ces fichiers.

Vérifie la configuration Prisma et génère le client :

```bash
npx prisma validate
npx prisma generate
```

Démarre le serveur sur `http://localhost:3001` :

```bash
npm run dev
```

## Variables d’environnement

Le fichier `.env.example` liste les variables attendues :

- `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
- `DATABASE_URL`
- `SESSION_SECRET` : valeur aléatoire d’au moins 32 caractères
- `ADMIN_CODE`, `COMPTA_CODE`
- `RESEND_API_KEY`, `EMAIL_RECEIVER`
- `SITE_URL`

Les caractères spéciaux des identifiants présents dans `DATABASE_URL` doivent être encodés en URL.

## Commandes

```bash
npm run dev             # développement
npm run check           # ESLint + TypeScript
npm test -- --run       # tests unitaires
npm run build           # build de production (avec /sitemap.xml et /robots.txt)
npm run start           # serveur de production sur le port 3001
npm run test:e2e        # tests Playwright, après installation des navigateurs
```

Pour installer les navigateurs Playwright nécessaires aux tests E2E :

```bash
npx playwright install
```

## Migration des anciens mots de passe

Les nouveaux mots de passe sont hachés avant leur enregistrement. Les anciennes valeurs en clair sont converties après une connexion réussie. Un script permet de traiter les autres comptes :

```bash
# Simulation en lecture seule
npm run migrate:passwords

# Conversion effective, après sauvegarde et vérification de la simulation
npm run migrate:passwords -- --apply
```

Sauvegarde la base avant toute écriture et vérifie que les identifiants MySQL sont autorisés depuis l’environnement d’exécution.

## Docker

Le fichier `.env` est requis au runtime et n’est pas copié dans l’image grâce à `.dockerignore`.

```bash
docker compose up --build
```

Le conteneur fonctionne avec l’utilisateur non-root `nextjs` (build multi-stage `standalone`) et possède un healthcheck Node sur le port 3001.

## Pages principales

- `/` : accueil
- `/services` : services
- `/projets` : galerie filtrable
- `/portfolio/[slug]` : pages de détail des projets (`smart-home-iot`, `montage-pc`, `recyclage-serveur`, `le-shoto`)
- `/carte-de-visite` : carte de visite
- `/Conditions` et `/Confidentialite` : pages légales
- `/login` : connexion
- `/compte` : espace client
- `/admin` : administration des clients

## Points restant à traiter

- Finaliser la migration des anciens mots de passe lorsque MySQL sera accessible.
- Corriger et valider `DATABASE_URL` sur l’environnement concerné.
- Ajouter une limitation distribuée des tentatives de connexion et des envois de formulaires.
- Ajouter une protection anti-spam avancée et renforcer la validation serveur des formulaires.
- Établir la baseline des migrations Prisma sur la base existante avant d’automatiser `migrate deploy`.
