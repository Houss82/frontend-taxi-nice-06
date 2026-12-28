# Plan de reconquête SEO Top 3 — Taxi Nice 06

**Créé le :** 24 novembre 2026  
**Dernière mise à jour :** 28 décembre 2026 (Phase 2 maillage interne déployée en production — `6797f32`)  
**Site canonique :** https://taxi-nice-06.com (sans www)  
**Horizon :** 12 semaines (S1 = semaine du 24/11/2026)

---

## 1. Objectifs SEO (stratégie au 28/11/2026)

| Objectif | Requêtes ciblées | Page pilier | Cible |
|----------|------------------|-------------|-------|
| **O1 (priorité)** | `taxi nice`, `taxis nice`, `taxi nice aéroport`, `taxi aéroport nice`, `taxi aeroport nice` | **`/` (Home)** | Top 3 organique |
| O2 (complémentaire) | Intentions transactionnelles aéroport détaillées (T1/T2, parcours résa) | `/services/taxi-aeroport-nice` | Soutien commercial + longue traîne |

**Changement stratégique (28/11) :** la Home est la page prioritaire aussi pour les variantes aéroport. La landing aéroport **reste** une page commerciale utile et maillée, mais **n’est plus** l’objectif de ranking n°1 sur ces requêtes.

**Conservé :** maillage déployé (`5b92b42`) ; canonical sans www ; Lots 1–3 ; cluster Assistance ; auto-publish suspendu.

**Non-objectifs :**

- Ne pas changer le domaine canonique.
- Ne pas réécrire Title/H1 Home ni landing sans validation.
- Ne pas supprimer / désindexer d’articles sans GSC + validation.
- Ne pas commencer le Lot 4 sans validation.

---

## 2. Positions GSC / Windsor.ai

### Baseline initiale (24 nov. 2026)

| Signal | Valeur | Source |
|--------|--------|--------|
| Home sans www — « taxi nice » | 14,54 | GSC |
| Home avec www — « taxi nice » | 2,26 | GSC |
| Landing aéroport — « taxi aéroport nice » | 40,45 | GSC |
| GBP | corrigée sans www | Manuel 24/11 |

### Fenêtre 1–22 novembre 2026

| Requête / URL | Position | Notes |
|---------------|----------|-------|
| taxi nice — Home www | 2,36 | Dual-host |
| taxi nice — Home sans www | 14,65 | Canonical |
| taxi aéroport nice — landing | 39,80 | — |
| taxi aéroport nice — Cannes | 27,19 | Chevauchement potentiel |
| Backlinks GSC | 73 liens ; Home 48/22 dom. ; landing 6/6 | — |

### Windsor.ai — 17–23 nov. vs 24–26 nov. 2026

#### « taxi nice »

| Période | Home sans www | Home www |
|---------|---------------|----------|
| 17–23/11 | 138 impr. · pos. **17,21** | 246 impr. · pos. **2,35** |
| 24–26/11 | 180 impr. · pos. **10,64** | 6 impr. · pos. **2** |

**Signal :** ~**96,8 %** des impressions (deux versions) attribuées à la Home **sans www** sur 24–26/11. Encourageant pour l’alignement GBP / canonique ; **période trop courte** pour causalité ferme avec les optimisations.

#### « taxi aéroport nice »

| Signal | Évolution (Windsor) |
|--------|---------------------|
| Home sans www | pos. **20,68** → **12,76** |
| Landing aéroport | pos. **38,50** → **51,29** |

Cohérent avec le recentrage Home : la Home progresse sur la requête aéroport ; la landing recule en moyenne sur la fenêtre courte observée.

### Tableau de suivi hebdomadaire

| Date | Position Taxi Nice | Position Taxi Aéroport Nice | Impressions | Clics | CTR | Backlinks | Actions réalisées |
|------|--------------------|-----------------------------|-------------|-------|-----|-----------|-------------------|
| 2026-11-24 | sans www 14,54 / www 2,26 | landing 40,45 | — | — | — | boutsdumonde → www | Lot 3 + GBP |
| 2026-11-25 | 1–22/11 : www 2,36 / sw 14,65 | landing 39,80 ; Cannes 27,19 | — | — | — | 73 / Home 48 / landing 6 | Maillage + updatedAt |
| 2026-11-28 | 24–26/11 : sw **10,64** (180 impr.) / www 2 (6 impr.) ; 17–23 : sw 17,21 | Home sw 20,68→**12,76** ; landing 38,50→**51,29** | voir Windsor | — | — | +visitezmoi.fr → Home (dofollow) | Stratégie Home-first ; Home phase 1 (avis 205 + tel) |
| 2026-12-28 | Home 28/09–26/12 : 11,2 (4 022 impr.) | Home 28/09–26/12 : 16,3 ; landing 43,4 | 20 674 (28 j) | 96 (28 j) | 0,5 % | 76 liens / 34 domaines | Diagnostic GSC ; Phase 1 assainissement (local) |
| S5 | | | | | | | |
| S6 | | | | | | | |
| S7 | | | | | | | |
| S8 | | | | | | | |
| S9 | | | | | | | |
| S10 | | | | | | | |
| S11 | | | | | | | |
| S12 | | | | | | | |

---

## 3. Calendrier (ajusté)

| Semaines | Focus | Livrables |
|----------|-------|-----------|
| **S1–S2** | Technique, Lot 3, maillage, updatedAt | Fait |
| **S3** | Stratégie Home-first + audit concurrentiel Home | Fait (28/11) |
| **S4** | Home phase 1 **prudente** (avis 205, tel navbar/hero, lien GBP) | Déployée 28/11 — sans bloc tarifs / Monaco / schema |
| **S5+** | Suite Home (tarifs aéroport, Monaco…) **uniquement après validation** | — |
| **S6+** | Lot 4 / différenciation destinations | Après validation ; sans cannibaliser la Home |
| **S7–S8** | Netlinking prioritaire vers **Home** (+ landing en soutien) | boutsdumonde ; partenaires |
| **S12** | Bilan Top 3 | Rapport 2027 |

---

## 4. État des lots

| Lot | Statut |
|-----|--------|
| Lots 1–3 | Déployés ; `updatedAt` renseigné |
| Lot 4+ | Non démarré |
| Maillage Home/aéroport | Déployé `5b92b42` — **à conserver** |
| Assistance Panne | Préservé |
| Home phase 1 | Déployée `f99ab7b` (périmètre prudent) |
| Avis 213 (Home) | Déployé `a1a63d1` |
| JSON-LD phase 1 (18/12) | Déployé `1234040` |
| Phase 1 assainissement et confiance (28/12) | Déployé `f46eecb` / `a1a63d1` |
| Harmonisation identité (18/12) | Déployé `f46eecb` — « Entreprise immatriculée en 2016 », adresse, `sameAs` |

---

## 5. Backlinks suivis

| Date | Source | Destination | Ancre | rel | Statut |
|------|--------|-------------|-------|-----|--------|
| (antérieur) | blog-boutsdumonde.fr/…/visiter-nice-transports/ | `https://www.taxi-nice-06.com/` | — | — | www à corriger |
| **2026-11-28** | [visitezmoi.fr/…cannes…serenite](https://visitezmoi.fr/cannes-et-ses-grands-evenements-comment-optimiser-ses-deplacements-en-toute-serenite/) | **`https://taxi-nice-06.com/`** (Home) | URL nue | absent (= follow) | HTTP 200 · robots index,follow · canonical auto |

GSC historique : 73 liens ; Home 48/22 domaines ; landing 6/6.

---

## 6. Faits techniques (inchangés)

1. Redirect www en 2 sauts.  
2. Apex DNS Vercel alternatif.  
3. Sitemap 107 URLs ; lastmod = `updatedAt \|\| date`.  
4. Dual-host analytics en voie de consolidation vers sans www (Windsor 24–26/11).

### Données structurées — phase 1 (18/12/2026, déployée le 28/12)

- **Entité unique** `https://taxi-nice-06.com/#organization` (LocalBusiness) : `name` « Taxi Nice 06 », `alternateName` « Taxi Nice Côte d'Azur ». `legalName` retiré à la finalisation (raison sociale non confirmée par un document officiel). `WebSite` : `name` « Taxi Nice 06 ».
- **Copies supprimées** : `provider` des 3 offres globales, van-premium, Sophia, VSL, `/tarifs`, TaxiService Saint-Tropez ; `author` / `publisher` des 76 BlogPosting → `{"@id": "#organization"}`. `/taxi-nice-numero` fusionné via `@id`.
- **Secteurs (10)** : `LocalBusiness` par ville → `TaxiService` (`provider` @id + `areaServed`) ; Monaco = City dans **Country Monaco** ; téléphone/adresse/GPS par ville retirés du JSON-LD.
- **Logo** : `logo.png` (404) → `logo1.png` (logo officiel 500×500). Image Menton `taxi-menton.png` (404) → `taxi-nice-Menton.png` (image hero de la page).
- **Tarifs JSON-LD** : « À partir de 25€ », « Selon barème CPAM », « À partir de 50€/heure » retirés ; offres sans prix, liées aux pages services (+ `/tarifs` pour l'aéroport). Offer vide de `/tarifs` supprimée. Point « Offer 25€ » **clos**.
- **BreadcrumbList** : doublons inline van-premium et Sophia supprimés (1 seule via `SEOBreadcrumb`).
- **Contrôles** : build OK, lint OK ; validator.schema.org 0 erreur / 0 avertissement (11 pages) ; 107 routes : titles, Hn, liens, metas, canonicals, texte visible, formulaires **identiques**.

### Identité officielle (confirmée par le responsable, 18/12/2026)

- Nom commercial **Taxi Nice 06** · 10 rue Blacas, 06000 Nice · +33 6 51 68 36 87 · 24h/24 7j/7 · 213 avis Google 5/5 (fiche Maps, 28/12/2026).
- **Immatriculation (Kbis) : 2016.** Toutes les mentions « depuis 2008 » (Home ×2, About ×2, SeoContent ×2, Footer) → « Entreprise immatriculée en 2016 ». Pas de `foundingDate` (date de création non vérifiée).
- **GPS** : 43.70082, 7.27022 vérifié via Base Adresse Nationale (10 Rue Blacas = 43.70082, 7.270204 → écart 1 m) — conservé.
- **Adresse affichée** : footer (toutes pages) et carte « Adresse » de `/contact`, sans mention d'accueil du public. JSON-LD principal déjà conforme.
- **sameAs** : Facebook, Instagram, LinkedIn supprimés (comptes inexistants) ; seul le lien Google Business Profile conservé. Aucun autre lien vers ces comptes dans le site.
- **E-mails** : inchangés (attente de confirmation de l'adresse principale).

### Finalisation JSON-LD avant déploiement (18/12/2026, déployée le 28/12)

- `legalName` supprimé de l'entité `#organization` (aucune raison sociale officielle confirmée). Pas de `foundingDate`, pas d'`AggregateRating`.
- Landing `/services/taxi-aeroport-nice` : **seule** la ligne `logo` du JSON-LD modifiée (`logo.png` 404 → `logo1.png`) — exception autorisée ; rien d'autre sur la landing.
- TaxiService Saint-Tropez : phrase « Prix fixe garanti dès 280€. » retirée de la `description` JSON-LD ; Offer et montants retirés du JSON-LD le 28/12. Contenu visible de l'article inchangé.
- Article `choisir-chauffeur-prive-nice` : `image` `/musée copie.jpeg` (404) → `/taxi-nice-musée-chagall-cimiez.jpeg` (même fichier renommé au commit `0622e83`, blob identique ; taxi devant le musée Chagall). Effet : héros, carte blog, `og:image` / `twitter:image` de cette page réparés.
- **Contrôles** : build OK ; JSON-LD valide sur 107 routes, 0 ressource 404 (110 en prod) ; 107 routes vs production : titles, H1–H3, canonicals, liens internes, formulaires identiques ; seules différences = textes voulus (2016, adresse, 211 avis) + `og:image`/`twitter:image` de l'article chauffeur. Rich Results Test (mode Code, HTML local) : Home, contact, landing aéroport, Saint-Tropez, chauffeur privé, Monaco, numéro, van-premium → éléments valides, 0 erreur critique (avertissements non critiques : dates sans fuseau horaire des BlogPosting ; 2e LocalBusiness de `/contact`). validator.schema.org : inaccessible (HTTP 405 puis CAPTCHA) — non contourné. Responsive 1280/390/360 px sans débordement.

### Anomalies restantes

- `/contact` : JSON-LD converti en `ContactPage` rattaché à `#organization` (28/12). L'e-mail affiché reste `contact@taxi-nice-06.com` (≠ `taxiniceca@gmail.com`) — décision e-mail requise.
- Landing `/services/taxi-aeroport-nice` : adresse partielle (Nice) dans son TaxiService (landing exclue ; logo corrigé).
- Article `choisir-chauffeur-prive-nice` : avis lus depuis `GOOGLE_REVIEWS` (213). Restent non vérifiés : « Chauffeurs expérimentés (10+ ans) » ; « 1000+ clients satisfaits chaque mois ».
- Saint-Tropez : JSON-LD sans montant. `/tarifs` inchangé : jour 280–310 €, nuit 340–360 €, `fixed: false`. L'article affiche encore 280–350 € selon le véhicule.
- `/services/taxi-conventionne` : 404, 0 impression GSC sur 16 mois, URL inconnue de Google, aucun backlink externe. Redirection 301 vers `/services/vsl` proposée, non appliquée.
- BlogPosting : `datePublished` / `dateModified` sans fuseau horaire (avertissement non critique Rich Results).
- Repère Google Business Profile : vérifié le 28/12, emplacement correct (Plus Code P72C+84).
- `/contact` : texte « obtenez des indications pour nous rejoindre » sous « Où Nous Trouver » + carte centrée sur la région — à revoir si l'adresse n'accueille pas de public.
- CGV et politique de confidentialité : adresse « Nice, Côte d'Azur » — non modifiées. Mentions légales corrigées le 28/12.
- `SeoContent` : « plus de 1000 clients satisfaits chaque mois » — affirmation non vérifiée, non modifiée.
- Code mort : `config/seo.js` et `lib/metadata.js` assainis le 28/12 ; `scripts/validate-jsonld.js` (exemple d'AggregateRating) inchangé.

---

## 7. Hypothèses

- Consolidation des impressions « taxi nice » vers sans www liée à GBP + redirects (à confirmer sur 4+ semaines).  
- Progression Home sur « taxi aéroport nice » compatible avec Home-first ; baisse landing = à surveiller, pas à « corriger » par rewrite tant que la Home monte.  
- Causalité maillage / Lot 3 **non établie** sur 2–3 jours.

---

## 8. Netlinking

| Priorité | Action | Statut |
|----------|--------|--------|
| P1 | boutsdumonde → sans www | À faire |
| P1 | Nouveaux liens vers **Home** (priorité) | visitezmoi acquis 28/11 |
| P2 | Liens vers landing aéroport (soutien) | Secondaire |
| P2 | Partenaires locaux | À planifier |

---

## 9. Historique

| Date | Événement |
|------|-----------|
| 2026-11-24 | Lot 3 `198ad50` ; GBP |
| 2026-11-25 | Maillage `5b92b42` ; updatedAt `8117b97` |
| 2026-11-28 | Stratégie **Home-first** ; audit Home ; backlink visitezmoi |
| 2026-11-28 | **Home phase 1 prudente déployée** — commit `f99ab7bfc210cddd7e9a1a7df5bf42a871e50368` : constante avis 205/5★ ; ReviewsSection ; tel Navbar desktop ; tel + lien GBP sous CTA hero. **Reportés** : bloc tarifs aéroport Home, carte Monaco, correction Schema Offer 25€. Prod vérifiée (canonical, H1/H2, JSON-LD Offer inchangé « À partir de 25€ »). |
| 2026-12-18 | Avis 211/5★ et « Depuis 2008 » (local) ; audit JSON-LD complet ; **correction JSON-LD phase 1** réalisée en local (entité unique, secteurs TaxiService, logo, prix retirés, breadcrumbs dédoublonnés) — **non commitée**. |
| 2026-12-18 | **Harmonisation identité** (local, non commitée) : Kbis 2016 → « Entreprise immatriculée en 2016 » (7 mentions 2008 remplacées) ; adresse 10 rue Blacas dans footer + `/contact` ; `sameAs` réduit au GBP ; GPS vérifié BAN. Structure SEO (title, Hn, liens, metas, canonicals, formulaires) identique sur 107 routes. |
| 2026-12-18 | **Finalisation JSON-LD** (local, non commitée) : `legalName` retiré ; logo landing aéroport `logo1.png` (seule ligne modifiée) ; « Prix fixe garanti dès 280€ » retiré du JSON-LD Saint-Tropez ; image article chauffeur réparée. Rich Results Test (code) 8 pages valides ; validator.schema.org bloqué (CAPTCHA). Rapport remis — **en attente de validation avant commit/déploiement**. |
| 2026-12-28 | Diagnostic GSC et fiche Google (chute des vues dès le 22/09 liée à la refonte européenne des résultats locaux). **Phase 1 assainissement technique et confiance** réalisée en local — **non commitée**. |
| 2026-12-28 | **Finalisation Phase 1** en local : astérisques Markdown, liens excursions, JSON-LD Saint-Tropez, avis 213, audits Martinez / réseaux / cookies. Non commitée, non déployée. |
| 2026-12-28 | **Phase 1 déployée** : `1234040` données structurées ; `f46eecb` corrections techniques ; `a1a63d1` avis 213. Vercel Production success. 107 URL sitemap HTTP 200. Home : 213 avis. |
| 2026-12-28 | **Phase 2 maillage interne** réalisée en local, non commitée. Menus HTML, pagination blog, articles similaires, footer, plan du site, 14 liens éditoriaux vers la Home. Title/H1 Home inchangés. Lot 4 non démarré. |
| 2026-12-28 | **Phase 2 déployée** : `aa18291` gitignore ; `999493f` menus ; `79b0ef0` pagination ; `0423ba7` similaires ; `1a7f1d0` footer/plan/secteurs ; `6797f32` 14 liens Home. Vercel Production success. 107 URL sitemap HTTP 200. Title/H1 stratégiques inchangés. |

---

## 10. Tâches

### Réalisées

- [x] Lots 1–3, maillage, updatedAt, GBP, sitemap GSC 107  
- [x] Recentrage stratégique Home (pilotage)  
- [x] Audit Home concurrentiel (lecture seule, 28/11)  
- [x] Vérification backlink visitezmoi.fr  
- [x] Home phase 1 prudente (avis 205, tel, lien GBP) — déployée  

### Restantes

- [ ] Bloc tarifs aéroport Home — **reporté**  
- [ ] Carte Monaco Home — **reportée**  
- [x] Schema Offer « À partir de 25€ » retiré (JSON-LD phase 1)  
- [x] Harmonisation identité : immatriculation 2016, adresse footer/contact, `sameAs`, GPS vérifié  
- [x] Finalisation JSON-LD : `legalName`, logo landing, Saint-Tropez sans montant JSON-LD, image article chauffeur  
- [x] Rich Results Test (mode Code, HTML local) — 8 pages valides  
- [x] Phase 1 déployée : `1234040`, `f46eecb`, `a1a63d1` — production vérifiée le 28/12
- [x] Phase 2 maillage interne — déployée le 28/12 (`aa18291` à `6797f32`), production vérifiée
- [ ] Compléter les mentions légales à partir du Kbis, après confirmation que l'exploitant est MAYA LIMOUSINE SERVICES — chantier distinct prioritaire
- [ ] Rich Results Test en production après déploiement (URL)  
- [ ] Confirmer l'e-mail principal, puis harmoniser (contact, footer, JSON-LD)  
- [ ] Préciser si l'adresse accueille du public (repère GBP vérifié le 28/12)  
- [ ] À décider : adresse landing aéroport, dates BlogPosting avec fuseau, code mort
- [ ] Consentement cookies / GA4 / Ads — chantier distinct, sans modifier Google Ads avant validation
- [ ] Décider la redirection 301 `/services/taxi-conventionne` → `/services/vsl` (non appliquée)
- [ ] Contact boutsdumonde  
- [ ] Lot 4 — non démarré  
- [ ] Mesure Lighthouse / CWV Home post-deploy  

---

## 11. Phase 1 — Assainissement technique et restauration de la confiance (28/12/2026)

**Statut :** déployé en production le 28/12/2026 (`1234040`, `f46eecb`, `a1a63d1`).

### Sécurisation

- Production actuelle : commit `a1a63d1` (28/12/2026). Avant ce déploiement, la production était `70dc4b4` (28/11/2026) et affichait encore 205 avis.
- Sauvegarde `.phase1-work/` conservée localement, hors dépôt Git.

### Liens internes

- 30 liens Markdown affichés en texte brut sur 18 pages sont désormais cliquables : 16 articles (rendu dans `src/lib/blog.js`) et 2 secteurs (Menton, Saint-Tropez).
- `/services/taxi-conventionne` (404) → `/services/vsl`, la page « Taxi Conventionné Nice ».
- 79 liens `/taxi-nice` → `/` : 74 via le gabarit d'article et 5 dans le contenu. Redirection `/taxi-nice` conservée.
- Restant hors périmètre : 3 liens `/services/excursions` redirigés vers `/services/excursions-decouvertes`.

### Confiance

- Mentions légales : nom commercial Taxi Nice 06, adresse 10 rue Blacas, hébergeur Vercel Inc. (adresse publiée par Vercel). Placeholders, raison sociale non confirmée et forme juridique « Entreprise individuelle » retirés.
- À confirmer avant publication : le lien Hoodspot du footer pointe vers le SIRET 819 218 751 00033, soit MAYA LIMOUSINE SERVICES (SAS, créée le 15/03/2016, siège au 10 rue Blacas).
- Partenaires : compteur « 0+ » et mention « échange artificiel de liens » supprimés.
- Jargon SEO et notes éditoriales internes retirés des articles publiés. Les brouillons de `content/blog/draft/` ne sont pas modifiés.

### Données structurées

- `@TaxiNice06` retiré des balises Twitter : ce compte X appartient à « TAXI NICE RIVIERA ».
- Image `/foret-glc.jpeg` (404) sur `/services` et `/services/excursions-decouvertes` → `/taxi-randonne-foret-glc.jpeg`, même fichier renommé au commit `682c6ec`.
- `/contact` : `ContactPage` rattaché à `#organization` et `#website`.
- Aucune note ni aucun prix ajouté. L'Offer 280 € de Saint-Tropez reste en attente de décision.

### Contrôles

- `npm run build` réussi.
- 107 pages du sitemap en HTTP 200 ; 123 destinations internes vérifiées, aucune 404.
- JSON-LD valide sur les 107 pages ; 276 images référencées, toutes présentes.
- Avant/après : Titles, canonicals et robots identiques ; 7 meta descriptions (extraits d'articles) et 5 pages avec un H2/H3 modifié ; aucun lien perdu ; 30 liens ajoutés. Landing aéroport et `/tarifs` inchangées.

### Fichiers modifiés par cette phase

`src/lib/blog.js`, `src/lib/seo.js`, `src/lib/metadata.js`, `src/config/seo.js`, `src/app/blog/[slug]/page.jsx`, `src/app/secteurs/[slug]/page.jsx`, `src/app/contact/page.jsx`, `src/app/mentions-legales/page.jsx`, `src/app/partenaires/page.jsx`, `src/app/services/page.jsx`, `src/app/services/excursions-decouvertes/page.jsx`, `PLAN_RECONQUETE_SEO_TOP3_2026_2027.md` et 55 articles de `content/blog/`.

---

## 12. Constats GSC conservés pour le suivi

### Historique Title et H1 de la Home depuis juin 2026

| Période | Title | H1 |
|---------|-------|----|
| Juin → 28/09/2026 | Taxi Nice – Aéroport, gare, CPAM & VSL 24h/24 \| Taxi Nice 06 | Taxi Nice 06 Transferts Aéroport & VSL Conventionnés |
| Depuis le 28/09/2026 (`ea49177`) | Taxi Nice \| Courses et réservation 24h/24 \| Taxi Nice 06 | Taxi Nice 06 Courses à Nice, 24h/24 |

Position moyenne de la Home canonique : « taxi nice » 14,6 (juin), 16,0 (sept.), 13,3 (oct.), 12,4 (nov.) ; « taxi aéroport nice » 7,4 (juin), 17,8 (sept.), 19,6 (oct.), 18,0 (nov.). Depuis le 24/11, ces chiffres mélangent la fiche Google et le résultat organique.

### Pages potentiellement concurrentes (GSC, 28/09–26/12/2026)

| Requête | Page | Clics | Impressions | Position |
|---------|------|-------|-------------|----------|
| taxi nice | `/` | 30 | 4 022 | 11,2 |
| taxi nice | `/reservation` | 6 | 309 | 26,7 |
| taxi nice | `/blog/taxi-nice-nord` | 0 | 41 | 24,1 |
| taxi nice | `/blog/taxi-liberation-nice` | 0 | 22 | 10,7 |
| taxi nice | `/blog/reserver-taxi-nice-guide` | 0 | 13 | 23,5 |
| taxi nice | `/blog/taxi-promenade-des-anglais-nice` | 0 | 12 | 17,0 |
| taxi nice | `/secteurs/nice-gare` | 0 | 12 | 18,2 |
| taxi nice | `/secteurs/nice-centre-ville` | 0 | 9 | 15,7 |
| taxi aéroport nice | `/` | 26 | 494 | 16,3 |
| taxi aéroport nice | `/services/taxi-aeroport-nice` | 0 | 133 | 43,4 |
| taxi aéroport nice | `/blog/taxi-aeroport-nice-cannes` | 0 | 66 | 23,2 |
| taxi aéroport nice | `/blog/taxi-aeroport-nice-cap-d-ail` | 0 | 20 | 22,2 |
| taxi aéroport nice | `/blog/taxi-nice-nord` | 0 | 17 | 25,5 |
| taxi aéroport nice | `/reservation` | 0 | 14 | 72,9 |
| taxi aéroport nice | `/blog/taxi-aeroport-nice-beaulieu` | 0 | 8 | 15,2 |
| taxi aéroport nice | `/blog/taxi-aeroport-nice-saint-tropez` | 0 | 7 | 9,1 |
| taxi nice aéroport | `/` | 0 | 105 | 9,6 |
| taxi nice aéroport | `/services/taxi-aeroport-nice` | 0 | 12 | 35,3 |
| taxi nice aéroport | `/blog/taxi-aeroport-nice-cannes` | 1 | 4 | 14,2 |
| taxi aeroport nice | `/` | 1 | 148 | 16,7 |
| taxi aeroport nice | `/services/taxi-aeroport-nice` | 0 | 23 | 39,5 |
| taxi aeroport nice | `/blog/guide-transfert-aeroport-nice` | 0 | 21 | 13,6 |
| taxi aeroport nice | `/blog/taxi-nice-nord` | 0 | 10 | 21,2 |
| taxi aeroport nice | `/reservation` | 0 | 8 | 60,4 |
| taxi aeroport nice | `/tarifs` | 0 | 7 | 12,1 |
| taxi nice aeroport | `/` | 0 | 328 | 12,5 |
| taxi nice aeroport | `/services/taxi-aeroport-nice` | 0 | 19 | 40,8 |
| taxi nice aeroport | `/blog/taxi-nice-nord` | 0 | 11 | 14,7 |
| taxis nice | `/` | 0 | 258 | 10,2 |
| taxis nice | `/reservation` | 0 | 6 | 30,5 |
| taxis nice | `/tarifs` | 0 | 4 | 12,0 |

### Pagination du blog et menus — traités en Phase 2

Les propositions de pagination, de menus, de plan du site et d'articles similaires ont été déployées le 28/12/2026. Détail en section 15.

---

## 13. Prochaine séance

1. Suivre GSC après indexation de la Phase 2 (Home, pagination blog, landing aéroport), sans nouvelle optimisation immédiate.
2. Chantier distinct prioritaire : mentions légales (Kbis) et consentement cookies, sans modifier prématurément Google Ads.
3. Décider la redirection `/services/taxi-conventionne` → `/services/vsl`.
4. Canonical Home des 404 : retirable via `not-found.jsx` sans toucher les pages valides ; non appliqué, les 404 restent `noindex`.
5. Lot 4 uniquement après validation.

---

## 14. Finalisation de la Phase 1 (28/12/2026)

**Statut :** déployé en production le 28/12/2026. Sauvegarde `.phase1-work/` conservée localement, hors dépôt.

- Astérisques Markdown rendus en gras. Contrôle production : 0 occurrence visible.
- 3 liens `/services/excursions` → `/services/excursions-decouvertes`. Redirection conservée.
- Saint-Tropez : JSON-LD sans montant. `/tarifs` inchangé.
- Téléphone Hôtel Martinez `04 93 90 12 34` confirmé sur la page officielle Hyatt. Conservé.
- Comptes sociaux tiers absents du HTML de production.
- Constante `GOOGLE_REVIEWS` : 213 avis. Home et article chauffeur affichent 213.
- Mentions légales et cookies : chantiers distincts, suivi Ads inchangé.
- `/services/taxi-conventionne` : aucune impression ni backlink GSC. Redirection proposée, non appliquée.
- Build OK. Vercel Production success. 107 URL du sitemap en HTTP 200. Titles, H1 et canonicals inchangés.

---

## 15. Phase 2 — Optimisation du maillage interne (28/12/2026)

**Statut :** déployée en production le 28/12/2026 (`aa18291`, `999493f`, `79b0ef0`, `0423ba7`, `1a7f1d0`, `6797f32`). Vercel Production success. Sauvegardes `.phase1-work/` et `.phase2-work/` conservées hors dépôt. Lot 4 non démarré.

**Objectif :** mieux exploiter les 107 pages existantes pour renforcer la Home sur `taxi nice`, `taxi aéroport nice`, `taxi nice aéroport`, `taxi aeroport nice`, `taxi nice aeroport` et `taxis nice`, sans créer de contenu, sans modifier le Title ni le H1 de la Home, et sans transférer le ciblage principal vers la landing aéroport.

### Avant / après (périmètre identique : 107 URL du sitemap + pagination `/blog?page=2` à `?page=9`, soit 115 URL)

<table style="width: 100%; border-collapse: collapse; margin: 1.5rem 0;">
<thead>
<tr style="background-color: #f3f4f6;">
<th style="padding: 12px; text-align: left; border: 1px solid #e5e7eb; font-weight: 600;">Contrôle</th>
<th style="padding: 12px; text-align: left; border: 1px solid #e5e7eb; font-weight: 600;">Avant (production Phase 1)</th>
<th style="padding: 12px; text-align: left; border: 1px solid #e5e7eb; font-weight: 600;">Après (Phase 2, local puis production)</th>
</tr>
</thead>
<tbody>
<tr>
<td style="padding: 12px; border: 1px solid #e5e7eb;"><strong>Sitemap</strong></td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">107 URL en HTTP 200</td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">107 URL en HTTP 200</td>
</tr>
<tr style="background-color: #f9fafb;">
<td style="padding: 12px; border: 1px solid #e5e7eb;"><strong>Sous-menus desktop</strong></td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">Absents du HTML initial ; 15 URL seulement après JavaScript ; Monaco absent</td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">Présents dans le HTML initial, masqués en CSS ; vrais <code>href</code> ; Monaco ajouté</td>
</tr>
<tr>
<td style="padding: 12px; border: 1px solid #e5e7eb;"><strong>Pagination <code>/blog?page=2</code></strong></td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">Title identique à <code>/blog</code> ; canonical <code>/blog</code></td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">Title « Page 2 » ; canonical auto-référente</td>
</tr>
<tr style="background-color: #f9fafb;">
<td style="padding: 12px; border: 1px solid #e5e7eb;"><strong>Pages blog hors limites</strong></td>
<td style="padding: 12px; border: 1px solid #e5e7eb;"><code>?page=10</code> et <code>?page=99</code> en HTTP 200, contenu clampé</td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">HTTP 404</td>
</tr>
<tr>
<td style="padding: 12px; border: 1px solid #e5e7eb;"><strong>Filtres catégorie</strong></td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">HTTP 200, canonical <code>/blog</code> ; catégorie inconnue = liste complète</td>
<td style="padding: 12px; border: 1px solid #e5e7eb;"><code>noindex, follow</code>, canonical <code>/blog</code> ; catégorie inconnue = 404</td>
</tr>
<tr style="background-color: #f9fafb;">
<td style="padding: 12px; border: 1px solid #e5e7eb;"><strong>Articles similaires</strong></td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">Toujours les 3 derniers articles</td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">Sélection par thématique, destination, service et intention</td>
</tr>
<tr>
<td style="padding: 12px; border: 1px solid #e5e7eb;"><strong>Plan du site HTML</strong></td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">5 articles / 74 ; secteurs incomplets</td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">74 / 74 articles ; Monaco, Menton, Saint-Tropez, Pasteur 2 ajoutés</td>
</tr>
<tr style="background-color: #f9fafb;">
<td style="padding: 12px; border: 1px solid #e5e7eb;"><strong>Orphelines / profondeur</strong></td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">0 orpheline si pagination incluse ; profondeur max 3</td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">0 orpheline ; profondeur max 2</td>
</tr>
<tr>
<td style="padding: 12px; border: 1px solid #e5e7eb;"><strong>Title / H1 Home</strong></td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">Taxi Nice | Courses et réservation 24h/24 ; Taxi Nice 06 / Courses à Nice, 24h/24</td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">Inchangés</td>
</tr>
</tbody>
</table>

### Liens entrants, crawl identique des 115 URL

<table style="width: 100%; border-collapse: collapse; margin: 1.5rem 0;">
<thead>
<tr style="background-color: #f3f4f6;">
<th style="padding: 12px; text-align: left; border: 1px solid #e5e7eb; font-weight: 600;">Page</th>
<th style="padding: 12px; text-align: left; border: 1px solid #e5e7eb; font-weight: 600;">Avant (pages / liens)</th>
<th style="padding: 12px; text-align: left; border: 1px solid #e5e7eb; font-weight: 600;">Après (pages / liens)</th>
</tr>
</thead>
<tbody>
<tr>
<td style="padding: 12px; border: 1px solid #e5e7eb;"><strong><code>/</code></strong></td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">115 / 622 ; 106 pages du sitemap</td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">115 / 636 ; 106 pages du sitemap</td>
</tr>
<tr style="background-color: #f9fafb;">
<td style="padding: 12px; border: 1px solid #e5e7eb;"><strong><code>/services/taxi-aeroport-nice</code></strong></td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">59 / 92</td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">115 / 319</td>
</tr>
<tr>
<td style="padding: 12px; border: 1px solid #e5e7eb;"><strong><code>/services/vsl</code></strong></td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">16 / 32</td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">115 / 259</td>
</tr>
<tr style="background-color: #f9fafb;">
<td style="padding: 12px; border: 1px solid #e5e7eb;"><strong><code>/tarifs</code></strong></td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">115 / 209</td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">115 / 321</td>
</tr>
<tr>
<td style="padding: 12px; border: 1px solid #e5e7eb;"><strong><code>/reservation</code></strong></td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">115 / 455</td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">115 / 567</td>
</tr>
<tr style="background-color: #f9fafb;">
<td style="padding: 12px; border: 1px solid #e5e7eb;"><strong><code>/secteurs/monaco</code></strong></td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">13 / 17</td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">115 / 134</td>
</tr>
<tr>
<td style="padding: 12px; border: 1px solid #e5e7eb;"><strong><code>/secteurs/cannes</code></strong></td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">14 / 14</td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">115 / 129</td>
</tr>
<tr style="background-color: #f9fafb;">
<td style="padding: 12px; border: 1px solid #e5e7eb;"><strong><code>/secteurs/nice-gare</code></strong></td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">83 / 106</td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">115 / 221</td>
</tr>
<tr>
<td style="padding: 12px; border: 1px solid #e5e7eb;"><strong><code>/services</code></strong></td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">14 / 17</td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">115 / 133</td>
</tr>
<tr style="background-color: #f9fafb;">
<td style="padding: 12px; border: 1px solid #e5e7eb;"><strong><code>/secteurs</code></strong></td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">86 / 91</td>
<td style="padding: 12px; border: 1px solid #e5e7eb;">115 / 319</td>
</tr>
</tbody>
</table>

Avant comme après : 0 orpheline, 0 URL injoignable. Profondeur max 3 avant, 2 après. La hausse des pages sources vient surtout des sous-menus désormais présents dans le HTML initial, et du footer. Les 14 liens éditoriaux vers la Home utilisent des ancres variées. La landing aéroport reste liée depuis les articles aéroport.

### Contrôles avant déploiement

- Search Console, filtre `blog?category`, 16 mois (25/09/2025–26/12/2026) et 3 mois : 0 clic, 8 impressions, 5 URL (`taxi` 2, `local` 2, `guides` 2, `voyage` 1, `sante` 1). Trafic non significatif : `noindex, follow` conservé.
- Canonicals lues dans le HTML initial : Home, landing, tarifs, VSL, réservation et articles inchangés ; `/blog` et `?page=1` → `/blog` ; pages 2–9 auto-référentes ; catégories → `/blog`.
- 404 : le gabarit global hérite encore de la canonical Home. Un `not-found.jsx` pourrait la retirer sans modifier les métadonnées des pages valides. Non appliqué : pages déjà `noindex`, et consigne de ne pas engager de nouvelle optimisation.
- 14 liens Home : placés dans « Liens utiles » ou en clôture, ancres variées, landing aéroport conservée. Aucun lien artificiel ajouté ailleurs.

### Production

Build local OK. Push `main` `d20751b..6797f32`. Vercel [HPajEwAptVuqfRNBmVftLNkGNaEJ](https://vercel.com/houssemkiller06s-projects/frontend-taxi-nice-06/HPajEwAptVuqfRNBmVftLNkGNaEJ) : Deployment has completed. Contrôle production : 107/107 sitemap HTTP 200 ; pagination 2–9 Title « Page N » et canonical auto-référente ; `?page=10` et catégorie inconnue en 404 ; catégories `noindex, follow` ; menus desktop dans le HTML initial, Monaco inclus ; similaires thématiques ; 3 articles sans suggestions ; plan du site 74/74 articles ; Titles et H1 des pages stratégiques inchangés ; 213 avis conservés.

### Restrictions respectées

- Title et H1 de la Home inchangés.
- Aucune page créée, supprimée ou fusionnée.
- Tarifs, formulaires, suivi des conversions, DNS, redirections, Google Ads et fiche Google inchangés.
- Canonicals des articles inchangés.
- Corrections de la Phase 1 conservées (213 avis, JSON-LD, identité 2016).
- Lot 4 non démarré.

### Anomalies restantes

- 3 articles sans similaires, pour éviter des associations artificielles : partenaire Grasse, zones d'activité, quartiers en développement.
- 7 articles avec moins de 3 similaires, faute de voisin assez proche.
- Les pages 404 de listing blog (`?page=10`, catégorie inconnue) réutilisent le gabarit 404 global, dont le Title et la canonical de la Home. Le statut HTTP est bien 404.
- Cannes n'a pas d'autre article Cannes : les similaires restent des guides aéroport génériques.

### Fichiers

`src/components/Navbar.jsx`, `src/components/Footer.jsx`, `src/app/blog/page.jsx`, `src/app/blog/layout.jsx`, `src/app/blog/metadata.js`, `src/app/blog/[slug]/page.jsx`, `src/app/plan-du-site/page.jsx`, `src/app/secteurs/page.jsx`, `src/app/secteurs/[slug]/page.jsx`, `src/lib/blogListing.js`, `src/lib/relatedPosts.js`, `.gitignore`, `PLAN_RECONQUETE_SEO_TOP3_2026_2027.md` et 14 articles.
