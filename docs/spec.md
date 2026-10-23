# Cahier des charges — Plateforme d'univers artistiques et culturels

> Nom de travail : **Showcase** (à remplacer)
> Version : 1.0 — 30/09/2026
> Destinataires : le porteur de projet et Claude Code (VS Code)

---

## 1. Présentation du projet

### 1.1 Concept
Une plateforme web qui sert de **répertoire d'expositions en ligne**. Chaque projet artistique ou culturel (album, série de peintures, festival, collection de couture, spectacle, exposition, zine…) dispose d'une **page-univers** qui en représente la direction artistique, l'ambiance et l'identité. Les pages sont entièrement personnalisables grâce à un éditeur de mise en page simple, peuvent embarquer des médias (importés ou externes), référencer d'autres pages et proposer une boutique de merchandising rudimentaire.

### 1.2 Objectifs
1. Offrir aux créateurs un espace **gratuit, beau et simple** pour exposer leur travail sans compétences techniques.
2. Permettre aux visiteurs de **découvrir** des univers, artistes, événements et collectifs.
3. Rester **centrée sur l'exposition** : la boutique est un complément, pas le cœur du produit.
4. Rester légale et sobre à opérer (RGPD, e-commerce, droit d'auteur, hébergement de contenus).

### 1.3 Hors périmètre (v1)
Réseau social complet (fil d'actualité, messagerie privée), billetterie, livestream natif, application mobile native, marketplace avec panier multi-vendeurs, produits numériques téléchargeables, abonnements payants créateurs.

---

## 2. Acteurs et rôles

| Rôle | Description | Droits principaux |
|---|---|---|
| **Visitor** | Non connecté | Naviguer, rechercher, consulter les pages, acheter (guest checkout) |
| **Member** | Compte connecté | Visitor + favoris, historique de commandes |
| **Creator** | Member ayant activé l'espace créateur | Créer/éditer/publier des pages, gérer médias, boutique, commandes |
| **Collaborator** | Invité par un Creator sur une page | Éditer une page selon le rôle (editor / viewer) |
| **Moderator** | Équipe plateforme | Traiter les signalements, masquer/suspendre du contenu |
| **Admin** | Équipe plateforme | Tout, y compris configuration et statistiques globales |

---

## 3. Spécifications fonctionnelles

Priorités : **P0** = MVP indispensable, **P1** = v1 souhaitée, **P2** = évolution.

### 3.1 Comptes et profils
- **F-AUTH-1 (P0)** Inscription/connexion par e-mail + mot de passe, vérification d'e-mail, réinitialisation du mot de passe.
- **F-AUTH-2 (P0)** Connexion sociale (Google, Apple). Lien magique par e-mail (P1).
- **F-AUTH-3 (P0)** Un compte peut posséder plusieurs pages ; une page peut avoir plusieurs collaborateurs.
- **F-AUTH-4 (P0)** Suppression de compte et export des données personnelles (RGPD).
- **F-AUTH-5 (P1)** Authentification à deux facteurs pour les Creators avec boutique activée.

### 3.2 Pages-univers
- **F-PAGE-1 (P0)** Création d'une page avec : titre, slug unique (URL `/p/{slug}`), **type** (artist, collective, album, exhibition, festival, collection, event, book, film, other), résumé court, image de couverture, tags, localisation (optionnelle), dates (optionnelles, pour événements).
- **F-PAGE-2 (P0)** États : `draft`, `published`, `unlisted` (accessible par lien mais non indexée), `archived`. Prévisualisation d'un brouillon par lien secret.
- **F-PAGE-3 (P0)** Historique de versions (au moins les 20 dernières) avec restauration.
- **F-PAGE-4 (P1)** Duplication d'une page et **modèles** de pages (templates) fournis par la plateforme.
- **F-PAGE-5 (P0)** Métadonnées SEO et partage social (Open Graph, image de partage générée automatiquement si absente).
- **F-PAGE-6 (P1)** Sous-pages / sections ancrées, menu de navigation interne configurable.

### 3.3 Éditeur de mise en page (cœur du produit)
Éditeur **visuel par blocs**, WYSIWYG, utilisable sans connaissance technique, avec une personnalisation complète accessible via des réglages avancés.

- **F-EDIT-1 (P0)** Édition en place : ce que voit le créateur = ce que voit le visiteur (desktop, tablette, mobile).
- **F-EDIT-2 (P0)** Bibliothèque de **blocs** :
  - Texte riche (titres, paragraphes, listes, citations, liens)
  - Image, galerie (grille, masonry, carrousel), comparaison avant/après (P2)
  - Vidéo, audio, embed externe
  - Bouton / lien d'appel à l'action
  - Séparateur, espaceur
  - Colonnes / grille (conteneur de blocs)
  - Hero / bandeau plein écran
  - Frise chronologique / programme (dates, lieux) (P1)
  - Carte géographique (P1)
  - Liste de produits (boutique)
  - **Bloc de référence de page** (voir 3.6)
  - HTML/CSS personnalisé sanitizé (P2, réservé aux créateurs vérifiés)
- **F-EDIT-3 (P0)** Ajout, suppression, duplication, réorganisation par **glisser-déposer** et au clavier (accessibilité).
- **F-EDIT-4 (P0)** **Thème de page** : palette (couleurs de fond, texte, accent), typographies (sélection Google Fonts auto-hébergées + polices importées), espacements, arrondis, arrière-plan (couleur, dégradé, image, vidéo en boucle).
- **F-EDIT-5 (P0)** Réglages par bloc : marges, alignement, largeur, arrière-plan, animations d'apparition (sobres, désactivables selon `prefers-reduced-motion`), visibilité par appareil.
- **F-EDIT-6 (P0)** Annuler/rétablir (undo/redo), sauvegarde automatique, indicateur d'état d'enregistrement.
- **F-EDIT-7 (P1)** Édition collaborative en temps réel (P2) ; en v1, verrou d'édition simple avec avertissement.
- **F-EDIT-8 (P0)** Le contenu est stocké sous forme de **document JSON structuré et versionné** (schéma validé), jamais en HTML brut. Le rendu se fait par composants Vue partagés entre éditeur et affichage public.

### 3.4 Médias
- **F-MEDIA-1 (P0)** **Import direct** : images (JPEG, PNG, WebP, AVIF, GIF), audio (MP3, WAV, FLAC, OGG), PDF (P1), vidéo courte (MP4/WebM).
- **F-MEDIA-2 (P0)** Quotas par compte (ex. 2 Go de stockage, taille max par fichier configurable) et messages clairs en cas de dépassement.
- **F-MEDIA-3 (P0)** Traitement automatique : redimensionnement multi-tailles, conversion WebP/AVIF, suppression des métadonnées EXIF sensibles (GPS), génération de miniatures, extraction de la couleur dominante et des dimensions (évite les sauts de mise en page).
- **F-MEDIA-4 (P1)** Vidéo importée : transcodage en HLS/MP4 adaptatif via un service dédié ; en v1, limitée en durée/poids, avec recommandation d'utiliser l'embed pour le reste.
- **F-MEDIA-5 (P0)** **Intégration externe** : coller une URL → détection du fournisseur → aperçu dans l'éditeur. Fournisseurs v1 : YouTube, Vimeo, TikTok, Spotify, SoundCloud, Bandcamp, Instagram (P1), Deezer/Apple Music (P1), Dailymotion (P2). Mécanisme : **liste blanche de domaines**, résolution via oEmbed/iframe officielle, rendu dans une `iframe` sandboxée.
- **F-MEDIA-6 (P0)** **Respect du consentement** : les embeds tiers déposent des cookies ; ils sont chargés après consentement (« click-to-load » avec vignette de remplacement, ou bandeau de consentement).
- **F-MEDIA-7 (P0)** Médiathèque personnelle : liste, recherche, texte alternatif obligatoirement encouragé, suppression avec avertissement si le média est utilisé.
- **F-MEDIA-8 (P0)** Analyse de sécurité des fichiers importés (vérification MIME réelle, taille, antivirus type ClamAV en P1).

### 3.5 Boutique de merchandising (rudimentaire mais complète et légale)
Principe : un créateur peut vendre quelques produits **physiques** depuis ses pages. Pas de catalogue à grande échelle, pas de panier multi-vendeurs en v1.

- **F-SHOP-1 (P0)** Activation de la boutique par le créateur après **onboarding de paiement et vérification d'identité** (via Stripe Connect Express).
- **F-SHOP-2 (P0)** Fiche produit : titre, description, photos (jusqu'à 8), prix TTC, devise (EUR en v1), stock (quantité ou illimité), variantes simples (taille/couleur), poids, options de livraison.
- **F-SHOP-3 (P0)** Bloc « produits » insérable dans n'importe quelle page ; les produits appartiennent à une page ou à un créateur et peuvent être affichés sur plusieurs pages.
- **F-SHOP-4 (P0)** **Panier par vendeur** et paiement en ligne (carte, Apple Pay/Google Pay ; SEPA/PayPal en P1) via **Stripe Checkout + Stripe Connect** (le paiement va directement au créateur, la plateforme ne détient jamais les fonds).
- **F-SHOP-5 (P0)** Livraison : tarifs forfaitaires par zone définis par le créateur ; retrait en main propre (P1). Pas d'intégration transporteur en v1 ; saisie manuelle du numéro de suivi.
- **F-SHOP-6 (P0)** Gestion des commandes côté créateur : liste, statuts (`paid`, `preparing`, `shipped`, `delivered`, `cancelled`, `refunded`), e-mails automatiques à l'acheteur, remboursement total/partiel.
- **F-SHOP-7 (P0)** Commission plateforme **optionnelle et configurable** (`application_fee` Stripe), 0 % possible au lancement.
- **F-SHOP-8 (P0)** Conformité légale (voir §6) : mentions vendeur, CGV, droit de rétractation de 14 jours, prix TTC, factures/reçus, TVA.
- **F-SHOP-9 (P1)** Codes promo simples, précommandes, éditions limitées avec compteur.
- **F-SHOP-10 (P1)** Export CSV des commandes pour la comptabilité du créateur.

### 3.6 Référencement croisé entre pages
- **F-REF-1 (P0)** Un **bloc « Page liée »** permet d'insérer une référence vers une autre page publiée. Modes d'affichage : carte (vignette + titre + résumé), bandeau, lien texte.
- **F-REF-2 (P0)** **Intégration de contenu** d'une page référencée : le créateur peut choisir d'afficher un bloc précis de la page source (ex. la galerie, un titre, une piste audio) comme **embed dynamique**. Les mises à jour de la source se répercutent automatiquement (référence par identifiant de bloc, pas copie).
- **F-REF-3 (P0)** **Consentement de la page cible** : référencer sa propre page est libre ; référencer la page d'un autre créateur déclenche une **demande** (acceptée/refusée). Le référencement d'une page en `public` sans intégration de contenu reste possible sous forme de simple lien. Une page peut désactiver toute intégration de contenu.
- **F-REF-4 (P0)** **Rétroliens** : chaque page affiche (si autorisé) « Référencée par… » ainsi que les relations typées (fait partie de, participe à, organisé par, sorti sur, collaboration avec).
- **F-REF-5 (P0)** Gestion des dépendances : page cible supprimée, dépubliée ou privée → la référence dégrade proprement (carte « contenu indisponible ») et prévient le créateur.
- **F-REF-6 (P0)** Protection contre les cycles d'intégration (A intègre B qui intègre A) et limite de profondeur (2 niveaux).

### 3.7 Recherche et découverte
- **F-SEARCH-1 (P0)** Recherche plein texte tolérante aux fautes, aux accents et aux préfixes (« typeahead »), avec suggestions instantanées.
- **F-SEARCH-2 (P0)** Recherche pondérée : nom de page/artiste/collectif > tags > résumé > contenu texte. Résultats groupés par type (artistes, collectifs, projets, événements).
- **F-SEARCH-3 (P0)** **Filtres et facettes** : type de page, discipline (musique, arts visuels, mode, spectacle vivant, cinéma, littérature, design, autre), localisation, dates d'événement, langue, « avec boutique ».
- **F-SEARCH-4 (P0)** Tri : pertinence, récent, populaire (nombre de favoris).
- **F-SEARCH-5 (P0)** Pages « Explorer » : sélection éditoriale, nouveautés, tendances, événements à venir, par discipline.
- **F-SEARCH-6 (P1)** Recherche par proximité géographique, agenda des événements, pages « similaires ».
- **F-SEARCH-7 (P0)** Indexation à jour (< 5 s après publication) et désindexation immédiate à la dépublication.

### 3.8 Favoris
- **F-FAV-1 (P0)** Un Member met en favori / retire une page (bouton cœur, mise à jour optimiste).
- **F-FAV-2 (P0)** Page « Mes favoris » avec tri, recherche et **collections** nommées (P1).
- **F-FAV-3 (P0)** Compteur public de favoris par page (agrégé) ; la liste des favoris d'un Member est **privée** par défaut.
- **F-FAV-4 (P1)** Notification e-mail (opt-in) quand une page favorite publie une actualité ou un événement approche.
- **F-FAV-5 (P1)** Favoris en tant que visiteur non connecté (stockage local) fusionnés à la création de compte.

### 3.9 Tableau de bord créateur
- **F-DASH-1 (P0)** Liste des pages, statut, dernières modifications.
- **F-DASH-2 (P1)** Statistiques respectueuses de la vie privée : vues, favoris, clics sortants, ventes (sans cookies tiers).
- **F-DASH-3 (P0)** Gestion des collaborateurs, des demandes de référencement, des produits et commandes.

### 3.10 Modération et signalement
- **F-MOD-1 (P0)** Bouton **« Signaler »** sur chaque page/produit (contenu illicite, contrefaçon, usurpation, produit interdit…).
- **F-MOD-2 (P0)** Interface de modération : file de signalements, actions (masquer, suspendre, avertir), journal d'audit, procédure de contestation.
- **F-MOD-3 (P0)** Formulaire de notification de contrefaçon/contenu illicite et procédure de retrait (voir §6).

### 3.11 Autres
- **F-I18N-1 (P0)** Interface multilingue : **FR et EN** en v1 (structure prête pour d'autres langues) ; les pages des créateurs sont dans la langue de leur choix.
- **F-NOTIF-1 (P0)** E-mails transactionnels (vérification, commande, expédition, demande de référencement).
- **F-ADMIN-1 (P0)** Back-office : utilisateurs, pages, signalements, sélection éditoriale, paramètres (quotas, commission).

---

## 4. Exigences non fonctionnelles

| Domaine | Exigence |
|---|---|
| **Performance** | LCP < 2,5 s sur mobile 4G pour une page publique ; TTFB < 600 ms (cache CDN). Images responsives, chargement différé, aucune animation bloquante. Score Lighthouse ≥ 90 (perf/SEO/accessibilité) sur les pages publiques. |
| **SEO** | Rendu **côté serveur** (SSR) et cache ISR/SWR pour les pages publiques, sitemap dynamique, données structurées schema.org (`MusicAlbum`, `Event`, `Person`, `Product`, `CreativeWork`…), balises canoniques, `hreflang`. |
| **Accessibilité** | WCAG 2.2 niveau AA : contraste (l'éditeur avertit si le thème choisi est illisible), navigation clavier, textes alternatifs, respect de `prefers-reduced-motion`. |
| **Responsive** | Mobile-first ; l'éditeur est pleinement utilisable sur desktop, et consultable/édition légère sur tablette/mobile. |
| **Sécurité** | OWASP ASVS niveau 2 : protection XSS (aucun HTML brut, sanitization stricte), CSRF, limitation de débit, en-têtes CSP/HSTS, iframes sandboxées, validation Zod de toutes les entrées, secrets hors code, URLs signées pour l'upload, journalisation des actions sensibles. |
| **Confidentialité** | RGPD par conception, minimisation des données, analytics sans cookie, hébergement dans l'UE. |
| **Disponibilité** | 99,5 % ; sauvegardes quotidiennes de la base (rétention 30 jours) et du stockage d'objets, restauration testée. |
| **Scalabilité** | Architecture sans état (stateless) ; jusqu'à ~100 000 pages et ~1 M de visites/mois sans refonte ; stockage et recherche externalisés. |
| **Maintenabilité** | TypeScript strict, couverture de tests ≥ 70 % sur la logique métier, documentation à jour, migrations de base versionnées. |
| **Éco-conception** | Poids de page maîtrisé, formats modernes, lazy-loading des embeds, hébergeur à faible empreinte carbone. |
| **Observabilité** | Logs structurés, suivi d'erreurs, métriques de santé, alertes. |

---

## 5. Architecture technique

### 5.1 Stack retenue

**Imposée**
- **Vue 3** (Composition API, `<script setup lang="ts">`) et **Nuxt 4** (SSR, routes serveur Nitro, rendu hybride par route via `routeRules`).

**Complétée (recommandations)**

| Besoin | Choix | Justification |
|---|---|---|
| Langage | **TypeScript** strict | Sûreté du typage de bout en bout (client/serveur/schéma). |
| Base de données | **PostgreSQL** | Relationnel robuste, `JSONB` pour les documents de pages, `pg_trgm`/FTS en secours. |
| ORM / migrations | **Drizzle ORM** + drizzle-kit | Typage SQL-first, léger, migrations lisibles. |
| Validation | **Zod** | Schémas partagés client/serveur, dont le schéma des blocs de page. |
| Authentification | **Better Auth** (ou `nuxt-auth-utils`) | Sessions serveur, OAuth, 2FA, adaptateur Drizzle. |
| Recherche | **Meilisearch** | Tolérance aux fautes, typeahead, facettes, très simple à opérer, faceting géographique. |
| Stockage médias | **Stockage compatible S3** (Cloudflare R2, Scaleway Object Storage ou MinIO en local) | Upload direct par URL présignée, coût de sortie réduit. |
| Traitement d'images | **Sharp** (via worker) + **@nuxt/image** | Variantes, WebP/AVIF, EXIF strip. |
| Vidéo importée | **Mux** ou **Cloudflare Stream** (P1) | Transcodage/streaming adaptatif externalisé. |
| Paiement | **Stripe Connect (Express) + Stripe Checkout** | La plateforme ne détient pas les fonds, KYC délégué, conformité DSP2/3DS. |
| Tâches asynchrones | **BullMQ + Redis** (ou `pg-boss` pour rester sur Postgres seul) | Traitement médias, e-mails, réindexation. |
| Cache | **Redis** (rate limiting, sessions/cache) + cache CDN | |
| E-mails | **Resend** ou Brevo + **Vue Email** pour les gabarits | |
| UI / styles | **Tailwind CSS v4** + **Nuxt UI** | Composants accessibles et thémables. |
| État | **Pinia** | Notamment l'état de l'éditeur. |
| Utilitaires | **VueUse** | |
| Glisser-déposer | **vue-draggable-plus** (SortableJS) | Réorganisation des blocs. |
| Texte riche | **TipTap** (ProseMirror) | Édition de texte riche dans les blocs. |
| Undo/redo & patches | **Immer** (patches) ou historique par commandes | Historique de l'éditeur. |
| Sanitization | **DOMPurify / sanitize-html** | Pour tout contenu texte/HTML restant. |
| i18n | **@nuxtjs/i18n** | FR/EN, routes localisées. |
| SEO | **@nuxtjs/seo** (sitemap, robots, schema.org, OG image) | |
| Analytics | **Plausible** ou Umami (auto-hébergé) | Sans cookie. |
| Erreurs | **Sentry** | |
| Tests | **Vitest** (unitaire), **@nuxt/test-utils**, **Playwright** (E2E), **axe-core** (a11y) | |
| Qualité | **ESLint** (config Nuxt), **Prettier**, **vue-tsc**, **Husky + lint-staged**, **Conventional Commits** | |
| Conteneurs / CI-CD | **Docker Compose** (dev), **GitHub Actions** | |
| Hébergement | **VPS UE (Hetzner/Scaleway) + Coolify**, ou Vercel/NuxtHub + Neon | Choix à trancher (voir §9). |
| CDN | **Cloudflare** (cache, WAF, images) | |

### 5.2 Vue d'ensemble

```
Browser ──► CDN/WAF ──► Nuxt (SSR + Nitro API)
                          ├── PostgreSQL (Drizzle)
                          ├── Redis (queues, cache, rate limit)
                          ├── Meilisearch (search index)
                          ├── S3-compatible storage (media)
                          ├── Stripe (Checkout, Connect, webhooks)
                          └── Worker (BullMQ): image/video processing, emails, reindexing
```

### 5.3 Organisation du dépôt (monorepo simple, un seul package Nuxt en v1)

```
/
├─ app/                    # Nuxt app (Nuxt 4 layout)
│  ├─ components/
│  │  ├─ editor/           # editor shell, toolbar, inspector, block palette
│  │  ├─ blocks/           # one folder per block type (render + editor + schema)
│  │  ├─ ui/               # design-system wrappers
│  │  └─ shop/
│  ├─ composables/
│  ├─ layouts/
│  ├─ pages/
│  ├─ stores/              # Pinia stores (editor, cart, favorites)
│  └─ assets/
├─ server/
│  ├─ api/                 # HTTP endpoints grouped by domain
│  ├─ db/                  # Drizzle schema, migrations, seeds
│  ├─ services/            # business logic (pages, media, shop, search…)
│  ├─ jobs/                # queue workers
│  ├─ middleware/
│  └─ utils/
├─ shared/                 # code shared client/server
│  ├─ schemas/             # Zod schemas (page document, blocks, DTOs)
│  ├─ types/
│  └─ constants/
├─ i18n/locales/           # en.json, fr.json
├─ tests/ (unit, e2e)
├─ docker-compose.yml
├─ CLAUDE.md               # conventions for Claude Code
└─ docs/                   # ADRs, specs
```

### 5.4 Modèle de données (principales entités)

- `user` (id, email, name, avatar, role, locale, created_at…)
- `creator_profile` (user_id, display_name, bio, stripe_account_id, shop_enabled, storage_quota)
- `page` (id, owner_id, slug, type, title, summary, cover_media_id, status, locale, discipline[], location, starts_at, ends_at, published_at, current_version_id, visibility settings)
- `page_version` (id, page_id, document JSONB, theme JSONB, schema_version, created_by, created_at)
- `page_collaborator` (page_id, user_id, role)
- `page_relation` (id, source_page_id, target_page_id, type, status `pending|accepted|rejected`, allow_embed)
- `tag`, `page_tag`
- `media` (id, owner_id, kind, storage_key, mime, size, width, height, dominant_color, alt, variants JSONB, status)
- `external_embed_cache` (url, provider, oembed JSONB, fetched_at)
- `favorite` (user_id, page_id, collection_id, created_at) ; `favorite_collection`
- `product` (id, owner_id, page_id?, title, description, price_cents, currency, vat_rate, stock, weight, status), `product_variant`, `product_media`
- `shipping_rate` (owner_id, zone, price_cents, …)
- `order` (id, buyer_email/user_id, seller_id, status, totals, shipping_address, stripe_session_id, tracking…), `order_item`
- `report` (id, target_type, target_id, reason, reporter, status, resolution)
- `audit_log`, `notification`

### 5.5 Format du document de page

```jsonc
{
  "schemaVersion": 1,
  "theme": { "palette": {...}, "fonts": {...}, "spacing": "cozy", "background": {...} },
  "blocks": [
    { "id": "b_01", "type": "hero", "props": {...}, "style": {...}, "children": [] },
    { "id": "b_02", "type": "columns", "props": {"ratios":[1,1]}, "children": [ ... ] },
    { "id": "b_03", "type": "embed", "props": {"provider":"spotify","url":"..."} },
    { "id": "b_04", "type": "pageRef", "props": {"pageId":"...","mode":"card"} },
    { "id": "b_05", "type": "pageBlockRef", "props": {"pageId":"...","blockId":"b_09"} },
    { "id": "b_06", "type": "products", "props": {"productIds":["..."]} }
  ]
}
```
Chaque type de bloc est défini par un **module autonome** (schéma Zod, composant de rendu, composant d'édition, valeurs par défaut, migration de schéma) enregistré dans un **registre de blocs** ; ajouter un bloc ne doit pas nécessiter de modifier le cœur de l'éditeur.

### 5.6 Stratégie de rendu
- Pages publiques : SSR + cache (`swr`/`isr` via `routeRules`), invalidation à la publication.
- Éditeur, tableau de bord, panier : rendu client (`ssr: false`).
- Pages de recherche : SSR avec état dans l'URL (filtres partageables).

### 5.7 API
Routes Nitro REST typées (`/api/v1/...`), validation Zod en entrée/sortie, erreurs normalisées (RFC 9457), pagination par curseur, webhooks Stripe signés et idempotents.

---

## 6. Exigences légales et conformité

> Ces points sont à valider avec un juriste avant le lancement.

1. **Statut de la plateforme** : hébergeur de contenus (LCEN / règlement européen **DSA**) — mise en place d'un mécanisme de notification et de retrait, point de contact, transparence de la modération, mentions légales.
2. **Droit d'auteur** : CGU imposant que le créateur détienne les droits sur ce qu'il publie ; licence d'utilisation limitée accordée à la plateforme (hébergement, affichage, miniatures) ; procédure de contrefaçon ; les embeds externes respectent les conditions d'utilisation des fournisseurs.
3. **RGPD** : registre des traitements, base légale, politique de confidentialité, bandeau de consentement (cookies/embeds), droit d'accès/effacement/portabilité, DPA avec les sous-traitants, hébergement UE.
4. **E-commerce** :
   - Le **vendeur est le créateur**, la plateforme est un **intermédiaire technique et de paiement** ; la qualité de « place de marché en ligne » implique des obligations d'information (loyauté, DSA art. 30 « traçabilité des professionnels »).
   - Informations précontractuelles : identité du vendeur, adresse, prix TTC, frais de livraison, délais, droit de rétractation (14 jours, sauf exceptions comme produits personnalisés), garantie légale de conformité, médiation de la consommation.
   - Distinction **particulier / professionnel** (les non-professionnels ne sont pas soumis aux mêmes obligations mais doivent être clairement identifiés) et collecte des informations exigées.
   - **TVA** : champ par produit, gestion de la franchise en base, mention sur facture/reçu.
   - **Facturation** : reçu/facture générés et envoyés à l'acheteur.
   - **DAC7** : déclaration des vendeurs par la plateforme (obligation de collecte des informations vendeurs et de déclaration annuelle si applicable).
   - **Paiements** : recours à un prestataire agréé (Stripe Connect) afin que la plateforme n'ait pas le statut d'établissement de paiement ; KYC/LCB-FT délégué.
   - **Produits interdits** : liste claire (contrefaçons, armes, produits réglementés…).
5. **CGU / CGV / Mentions légales / Politique de cookies / Charte de contenu** rédigées et acceptées explicitement à l'inscription.
6. **Mineurs** : âge minimal d'inscription (15 ans en France pour le consentement seul).
7. **Accessibilité** : déclaration d'accessibilité (RGAA/EAA selon applicabilité).

---

## 7. Design et expérience utilisateur

- Identité sobre et **neutre** : l'interface de la plateforme s'efface au profit des univers des créateurs (fond épuré, typographie discrète).
- Pages publiques : le créateur maîtrise la totalité du rendu ; seuls un **bandeau minimal** (retour, favori, signalement, recherche) et un pied de page discret restent imposés.
- Éditeur : disposition en 3 zones (palette de blocs à gauche, canevas au centre, inspecteur à droite), mode plein écran, raccourcis clavier (`/` pour insérer un bloc, `Ctrl+Z`, `Ctrl+D`…), onboarding guidé et **modèles** de départ.
- Principe : **2 niveaux de complexité** — actions courantes visibles, réglages avancés repliés.
- Mode clair/sombre pour l'interface plateforme ; thème indépendant pour chaque page.

---

## 8. Plan de réalisation

| Phase | Contenu | Livrable |
|---|---|---|
| **0. Cadrage** | Choix finaux (hébergement, nom, charte), CLAUDE.md, dépôt, CI, Docker Compose, design system de base | Squelette exécutable |
| **1. Socle** | Auth, profils, modèle de données, i18n, layout, upload de médias basique | Comptes fonctionnels |
| **2. Pages & éditeur (MVP)** | Registre de blocs, blocs de base, thème, brouillon/publication, rendu SSR, SEO | Un créateur publie une page |
| **3. Médias & embeds** | Pipeline image, audio, vidéo courte, embeds externes + consentement | Pages riches |
| **4. Découverte** | Meilisearch, filtres, explorer, favoris | Un visiteur trouve et sauvegarde |
| **5. Référencement croisé** | Relations, blocs de référence, demandes, rétroliens | Univers interconnectés |
| **6. Boutique** | Stripe Connect, produits, commande, e-mails, aspects légaux | Vente de merch |
| **7. Modération & back-office** | Signalements, admin, audit | Prêt pour ouverture |
| **8. Durcissement & lancement** | Sécurité, perf, a11y, tests E2E, sauvegardes, bêta fermée | Version 1.0 |

Chaque phase se termine par des tests automatisés verts, une revue de sécurité et une démo.

---

## 9. Décisions ouvertes
1. **Hébergement** : VPS UE auto-géré (coût maîtrisé, plus d'opérations) vs PaaS (simplicité, coût variable). *Recommandation : VPS + Coolify.*
2. **Vidéo importée** : autorisée dès la v1 (coût Mux/Stream) ou embed uniquement au début ? *Recommandation : vidéos courtes limitées puis embed conseillé.*
3. **Modèle économique** : gratuit avec commission boutique, dons, option premium (domaine personnalisé, stockage) ?
4. **Domaines personnalisés** par page (P2) : à prévoir dans le routage dès maintenant.
5. **Éditeur collaboratif temps réel** (Yjs) : v1 ou ultérieurement ? *Recommandation : ultérieurement.*
6. **Pays de vente** : France uniquement ou UE dès le lancement (TVA OSS) ?

---

## 10. Instructions de développement pour Claude Code

À placer dans `CLAUDE.md` à la racine du projet :

- **Langue** : tout le code est en **anglais** — noms de variables, fonctions, composants, fichiers, tables/colonnes, routes d'API, commentaires, messages de commit, documentation technique, noms de tests. Seuls les **textes affichés à l'utilisateur** vivent dans `i18n/locales/*.json` (jamais de chaîne en dur dans les composants).
- **Conventions** : TypeScript strict, `<script setup lang="ts">`, composables préfixés `use`, composants en PascalCase, fichiers en kebab-case pour le serveur, imports absolus via alias Nuxt.
- **Sources de vérité** : schémas Zod dans `shared/schemas`, types dérivés (`z.infer`) ; jamais de duplication de types.
- **Architecture** : la logique métier est dans `server/services`, les endpoints sont fins (validation → service → réponse). Les composants n'appellent l'API que par des composables.
- **Blocs** : un dossier par bloc dans `app/components/blocks/`, enregistré dans le registre ; ne jamais coder un cas spécial dans le cœur de l'éditeur.
- **Sécurité** : ne jamais rendre du HTML utilisateur avec `v-html` sans sanitization ; toute entrée validée par Zod ; autorisation vérifiée côté serveur dans chaque endpoint.
- **Tests** : toute logique métier a des tests Vitest ; tout parcours critique (auth, publication, achat) a un test Playwright.
- **Workflow** : un incrément = une branche = une PR, commits Conventional Commits, migrations Drizzle versionnées et jamais modifiées après fusion, `pnpm lint && pnpm typecheck && pnpm test` avant chaque commit.
- **Gestionnaire de paquets** : `pnpm`. Node LTS courant.
- **Méthode** : avant chaque phase, Claude Code propose un plan détaillé (mode plan), le valide, puis implémente par petites étapes vérifiables ; les décisions d'architecture sont consignées dans `docs/adr/`.
- **Environnements** : `.env.example` maintenu à jour ; aucun secret dans le dépôt ; données de seed pour le développement.

---

## 11. Critères d'acceptation du MVP (phases 1 à 4)

1. Un utilisateur crée un compte, active son espace créateur, crée une page, choisit un thème, ajoute au moins 8 types de blocs, importe une image et intègre une vidéo YouTube et un morceau Spotify, puis publie.
2. La page publique est accessible via son URL, rendue côté serveur, responsive, avec métadonnées de partage correctes, et respecte le consentement pour les embeds.
3. La page apparaît dans la recherche en moins de 5 secondes et est trouvable par nom, tag et type, avec tolérance aux fautes de frappe.
4. Un visiteur connecté ajoute la page à ses favoris et la retrouve dans « Mes favoris ».
5. Aucune erreur critique d'accessibilité (axe) et Lighthouse ≥ 90 sur la page publique de démonstration.
6. Tests unitaires et E2E des parcours ci-dessus exécutés en CI.

---

## 12. Risques principaux

| Risque | Impact | Mitigation |
|---|---|---|
| Complexité de l'éditeur visuel | Retard, dette | Registre de blocs, schéma versionné, périmètre de blocs limité au départ |
| Contenus illicites / contrefaçons | Juridique | Signalement, modération, CGU, procédure de retrait |
| Coûts de stockage/bande passante médias | Financier | Quotas, CDN, compression, embed encouragé |
| Non-conformité e-commerce | Juridique | Stripe Connect, revue juridique, périmètre boutique restreint |
| Dépendance aux API des plateformes d'embed | Fonctionnel | Liste blanche, cache oEmbed, dégradation en simple lien |
| Sécurité (XSS via contenus personnalisés) | Sécurité | JSON structuré, pas de HTML brut, CSP, iframes sandboxées |
