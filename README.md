**Groupe :**
Ethan HUOT
Kimi HSU
Enzo AIME
Swan CHEVALLEREAU

**Preview :**
https://timetravel-kappa.vercel.app/

**Github :**
https://github.com/dardaelliande/timetravel

# TimeTravel Agency - Webapp Interactive

> Webapp pour une agence de voyage temporel fictive, créée avec IA générative pour le projet pédagogique M1/M2 Digital & IA.

![TimeTravel Agency](https://img.shields.io/badge/Status-Production%20Ready-success)
![Next.js](https://img.shields.io/badge/Next.js-16.2.2-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Mistral AI](https://img.shields.io/badge/Mistral%20AI-Intégré-orange)

## 🕰️ Vue d'ensemble

TimeTravel Agency est une webapp moderne et interactive qui présente une agence de voyage temporel de luxe proposant 3 destinations emblématiques :

- **Paris 1889** - Belle Époque, Tour Eiffel, Exposition Universelle
- **Crétacé -65M** - Dinosaures, nature préhistorique sauvage  
- **Florence 1504** - Renaissance, Michel-Ange, art italien

## ✨ Fonctionnalités

### 🏠 Interface Immersive
- **Landing page premium** avec animations fluides
- **Hero section** avec design moderne
- **Galerie des destinations** interactive
- **Design responsif** mobile-first
- **Thème sombre** avec accents dorés/orange

### 🤖 Agent Conversationnel IA
- **Chatbot Mistral AI** intégré en français
- **Chronos Concierge** - Expert en voyage temporel
- **Conseils personnalisés** selon les préférences
- **Tarifs réalistes** : 6 800€ - 15 000€
- **Interface chat moderne** avec gestion d'états

### 🎨 Expérience Utilisateur
- **Animations Framer Motion** subtiles
- **Navigation intuitive** et fluide
- **Performance optimisée** avec Next.js
- **Accessibilité** et bonnes pratiques

## 🛠️ Stack Technique

### Frontend
- **Next.js 16.2.2** - Framework React
- **TypeScript** - Typage statique
- **Tailwind CSS 4** - Styling moderne
- **Framer Motion 12** - Animations

### Intelligence Artificielle
- **Mistral AI** - Modèle français `mistral-small-latest`
- **Agent conversationnel** personnalisé
- **API RESTful** intégrée

### Outils & Déploiement
- **ESLint** - Qualité de code
- **PostCSS** - Optimisation CSS
- **Vercel** - Déploiement 1-clic (recommandé)

## 🚀 Installation & Lancement

### Prérequis
- Node.js 18+ 
- npm ou yarn
- Clé API Mistral AI (gratuite)

### 1. Installation
```bash
# Cloner le projet
git clone [repo-url]
cd timetravel

# Installer les dépendances
npm install
```

### 2. Configuration
Créez un fichier `.env.local` :
```env
NEXT_PUBLIC_MISTRAL_API_KEY=votre_clé_mistral_ici
```

### 3. Obtenir une clé Mistral AI
1. Allez sur [console.mistral.ai](https://console.mistral.ai)
2. Créez un compte gratuit
3. Générez une clé API
4. Ajoutez-la dans `.env.local`

### 4. Lancement
```bash
# Mode développement
npm run dev

# Build production
npm run build
npm start

# Linting
npm run lint
```

L'application sera disponible sur [http://localhost:3000](http://localhost:3000)

## 🎯 Utilisation du Chatbot

### Exemples de questions :
- *"Quelle destination pour un passionné d'art ?"*
- *"Combien coûte un voyage au Crétacé ?"* 
- *"Que peut-on voir à Paris en 1889 ?"*
- *"Je cherche une aventure en nature préhistorique"*

### Fonctionnalités IA :
- Recommandations personnalisées
- Informations historiques détaillées
- Conseils de voyage selon profil
- Tarification transparente
- Réponses contextuelles en français

## 📁 Structure du Projet

```
timetravel/
├── src/
│   ├── app/           # Pages Next.js App Router
│   └── components/    # Composants React
│       ├── ChatWidget.tsx    # Chatbot Mistral AI
│       ├── DestinationCard.tsx
│       ├── Destinations.tsx
│       ├── Hero.tsx
│       ├── Navbar.tsx
│       └── Footer.tsx
├── public/            # Assets statiques
├── .env.local         # Variables d'environnement
└── README.md          # Documentation
```

## 🤖 Technologies IA Utilisées

### Génération de Code
- **Outil** : Stitch (ou équivalent vibe coding)
- **Modèle** : Claude 3.5 Sonnet / GPT-4
- **Usage** : Structure de base, composants React

### Chatbot
- **Provider** : Mistral AI (français)
- **Modèle** : `mistral-small-latest`
- **Paramètres** : 
  - Max tokens: 300
  - Temperature: 0.7
  - Système: Expert voyage temporel

### Assets (Projet précédent)
- **Générateur d'images** : Midjourney / DALL-E
- **Vidéos** : Runway ML / Pika Labs
- **Usage** : Visuels des 3 destinations

## 📊 Performances & Optimisations

- ⚡ **Lazy loading** des composants
- 🎯 **Code splitting** automatique (Next.js)
- 📱 **Responsive design** mobile-first
- 🚀 **Static generation** pour les pages
- 💾 **API caching** Mistral (côté client)

## 🔒 Sécurité & Bonnes Pratiques

- 🔐 **Clés API** en variables d'environnement
- 🛡️ **TypeScript** pour la sécurité de types
- 📝 **ESLint** pour la qualité de code
- 🚫 **Pas de secrets** commitués
- 🔒 **HTTPS** en production

## 📈 Déploiement

### Vercel (Recommandé)
```bash
# Installation Vercel CLI
npm i -g vercel

# Déploiement
vercel

# Variables d'environnement sur Vercel
vercel env add NEXT_PUBLIC_MISTRAL_API_KEY
```

### Autres plateformes
- **Netlify** - Compatible Next.js
- **Railway** - Support backend
- **Cloudflare Pages** - Ultra-rapide

## 🎓 Contexte Pédagogique

**Projet** : M1/M2 Digital & IA  
**Objectif** : Webapp interactive avec IA générative  
**Durée** : 2h (120 min)  
**Phases** :
1. ✅ Architecture & Planning (20 min)
2. ✅ Génération de code (50 min)  
3. ✅ Intelligence Artificielle (40 min)
4. ✅ Documentation & Déploiement (10 min)

## 📄 Licence & Crédits

### Crédits
- **Développement** : IA générative (Claude, GPT-4)
- **Chatbot** : Mistral AI (France)
- **Design** : Inspiration cyberpunk/rétro-futuriste
- **Framework** : Next.js (Vercel)

### APIs & Services
- [Mistral AI](https://mistral.ai) - Chatbot français
- [Next.js](https://nextjs.org) - Framework React
- [Tailwind CSS](https://tailwindcss.com) - Styling
- [Framer Motion](https://framer.com/motion) - Animations

### Licence
Projet pédagogique - Usage éducatif uniquement  
M1/M2 Digital & IA - 2024

---

**TimeTravel Agency** - *Voyagez dans le temps avec style* 🕰️✨
