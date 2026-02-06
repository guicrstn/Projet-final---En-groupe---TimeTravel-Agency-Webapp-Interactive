# Chrono Voyages - Webapp Interactive

Webapp pour une agence de voyage temporel fictive, creee avec IA generative.
Le site propose une experience immersive permettant de decouvrir trois destinations temporelles uniques : Paris 1889 (Belle Epoque), le Cretace -65 millions d'annees (Ere des dinosaures) et Florence 1504 (Renaissance italienne).

---

## Stack Technique

- **Framework** : Next.js 16 (App Router) + React 19 + TypeScript
- **Styles** : Tailwind CSS 3 + shadcn/ui (composants Radix UI)
- **Animations** : Framer Motion
- **Polices** : Outfit (sans-serif) + Cormorant Garamond (serif) via Google Fonts
- **Icones** : Lucide React
- **Hebergement** : Vercel

---

## Features implementees

- **Landing page interactive** avec hero section animee, section "A propos", apercu des destinations, section assistant IA, formulaire de reservation et FAQ
- **Galerie de 3 destinations temporelles** : Paris 1889, Cretace -65M, Florence 1504 - chacune avec fiche detaillee (itineraire, infos pratiques, tarifs, activites)
- **Pages destination individuelles** avec onglets (Description, Itineraire, Infos pratiques), galerie photo et formulaire de reservation integre
- **Chatbot IA conversationnel** (widget flottant) capable de repondre aux questions sur les destinations, tarifs, securite, equipements et conditions d'annulation
- **Recommandations personnalisees** via le chatbot selon les preferences du visiteur
- **Formulaire de reservation** avec selection de destination, dates, nombre de voyageurs, centres d'interet et recapitulatif de confirmation
- **Filtrage et recherche** sur la page destinations (par nom, par style de voyage)
- **Design responsive** adapte mobile, tablette et desktop
- **Animations fluides** sur les transitions et interactions (Framer Motion)

---

## IA Utilisees

- **Code** : v0 by Vercel (generation et iteration du code complet)
- **Chatbot** : Moteur de reponses contextuel integre (mock engine remplacable par une API IA type Mistral / OpenAI)
- **Visuels** : Images des destinations generees par IA (generation integree v0)

---

## Instructions d'installation

```bash
# Cloner le projet
git clone <url-du-repo>
cd chrono-voyages

# Installer les dependances
npm install

# Lancer le serveur de developpement
npm run dev

# Ouvrir dans le navigateur
# http://localhost:3000
```

### Commandes disponibles

| Commande        | Description                        |
| --------------- | ---------------------------------- |
| `npm run dev`   | Serveur de developpement (Turbopack) |
| `npm run build` | Build de production                |
| `npm run start` | Lancer le build de production      |
| `npm run lint`  | Linter ESLint                      |

---

## Structure du projet

```
/
├── app/
│   ├── layout.tsx                  # Layout principal (polices, header, footer)
│   ├── page.tsx                    # Page d'accueil
│   ├── globals.css                 # Theme et design tokens
│   └── destinations/
│       ├── page.tsx                # Liste des destinations (filtrage)
│       └── [slug]/page.tsx         # Page detail destination
├── components/
│   ├── header.tsx                  # Navigation principale
│   ├── footer.tsx                  # Pied de page
│   ├── chat-widget.tsx             # Chatbot flottant
│   ├── destination-card.tsx        # Carte destination reutilisable
│   ├── video-hero.tsx              # Hero video destination
│   ├── motion.tsx                  # Composants d'animation
│   ├── home/
│   │   ├── hero-section.tsx        # Section hero accueil
│   │   ├── about-section.tsx       # Section a propos
│   │   ├── destinations-preview.tsx # Apercu destinations
│   │   ├── chat-section.tsx        # Section assistant IA
│   │   ├── booking-section.tsx     # Formulaire de reservation
│   │   └── faq-section.tsx         # Questions frequentes
│   └── ui/                         # Composants shadcn/ui
├── lib/
│   ├── destinations.ts             # Donnees des 3 destinations
│   ├── faq.ts                      # Donnees FAQ
│   └── utils.ts                    # Utilitaires (cn)
└── public/
    └── assets/                     # Images des destinations
```

---

## Credits

- **Framework** : [Next.js](https://nextjs.org/) par Vercel
- **Composants UI** : [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://radix-ui.com/)
- **Animations** : [Framer Motion](https://www.framer.com/motion/)
- **Icones** : [Lucide](https://lucide.dev/)
- **Polices** : [Outfit](https://fonts.google.com/specimen/Outfit) + [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) via Google Fonts
- **Hebergement** : [Vercel](https://vercel.com/)
- **Generation IA** : v0 by Vercel (code + visuels)

---

## Licence

Projet pedagogique - M1/M2 Digital & IA
