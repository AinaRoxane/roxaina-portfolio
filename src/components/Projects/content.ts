export interface Project {
  id: string;
  company: string;
  category: string;
  title: string;
  description: string[];
  highlights?: string[];
  tech: string[];
  image?: string;
  why?: { label: string; href?: string };
  url?: string;
}

export const projectsData: Project[] = [
  {
    id: "mijery",
    company: "Mijery ID",
    category: "Identité & Sécurité",
    title: "Fournisseur d'identité OAuth 2.0 / OpenID Connect (SSO)",
    image: "/images/mijery-id.png",
    description: [
      "Fournisseur d'autorisation Spring OAuth2/OIDC pour l'écosystème Mijery : une identité unique, des clients isolés par tenant et une gouvernance légale versionnée.",
    ],
    highlights: [
      "SSO autonome basé Spring Authorization Server (Java 21 / Spring Boot 3.5.10) : 80 classes Java, 64 mappings HTTP, 28 gabarits Thymeleaf.",
      "Modèle de données : 12 tables PostgreSQL (29 changesets Liquibase) incluant clients OIDC, autorisations/consentements, audit admin, matrice d'activité utilisateur×client, contacts, documents légaux et administrateurs par client.",
      "Cryptographie & sessions : JWT signés RS256, publication JWKS, rotation des clés RSA, refresh tokens rotatifs (reuseRefreshTokens=false), révocation des autorisations à la désactivation d'un client ou compromission de compte.",
      "PKCE obligatoire pour les clients publics ; clients confidentiels en client_secret_basic avec échange du code côté serveur (le secret ne quitte jamais l'API).",
      "Multi-tenant par conception : namespace /product/** physiquement séparé de /admin/**, périmètre contrôlé en base via client_admins et vérifié côté serveur (ProductAccessService).",
      "Sécurité défensive : anti-force-brute double (fenêtre IP Caffeine + verrouillage compte 15 min), blocklist de mots de passe, RedirectUriPolicy alignée OAuth 2.1/BCP (18 tests), CSP et en-têtes durcis, refus de démarrage si le mot de passe bootstrap par défaut est conservé.",
      "Gouvernance légale : 4 types de documents versionnés par produit, portail d'acceptation bloquant, preuves d'acceptation horodatées.",
      "Qualité : 26 classes de tests / 199 tests exécutés (cœur OAuth2, sécurité, RedirectUriPolicy, audit, clients).",
    ],
    tech: [
      "Java 21",
      "Spring Boot 3.5",
      "Spring Authorization Server",
      "Spring Security 6",
      "OAuth 2.0",
      "OpenID Connect",
      "PKCE",
      "RS256/JWKS",
      "PostgreSQL",
      "Liquibase",
      "Thymeleaf",
      "Tailwind CSS",
      "Caffeine",
    ],
    why: {
      label: "L'identité numérique : bâtir la confiance et simplifier les usages",
      href: "#",
    },
    url: "#",
  },
  {
    id: "chronicles",
    company: "Chronicles MG",
    category: "Créativité & Culture",
    title: "Plateforme de publication & économie créateur (webnovel / webcomic)",
    image: "/images/chronicles-mg.png",
    description: [
      "Plateforme malgache de publication et monétisation de fictions (webnovels et webcomics) en malgache, français et anglais, avec grand livre comptable en partie double et paiements mobiles locaux.",
    ],
    highlights: [
      "Backend Spring Boot 3.5 / Java 21 : 396 fichiers Java, 45 contrôleurs, 219 endpoints, 76 services, 66 tables PostgreSQL et 176 changesets Liquibase.",
      "Économie créateur réglée par grand livre en partie double : 4 tables comptables, 9 comptes, idempotence par clé, écritures d'annulation, contrôle d'intégrité toutes les 60 s, ventilation 70 % auteur / 30 % plateforme (et 95/5 sur les dons), retraits min. 20 000 MGA avec garde \"un seul retrait en vol\". 42 classes de tests dédiées à la monétique.",
      "Paiements mobiles malgaches via Papi : MVola (3,80 %), Orange Money (3,60 %), Airtel Money (3,60 %), carte BRED (4,20 %), calcul de frais en gross-up, webhook HMAC-SHA256 avec anti-rejeu 300 s et relecture API de secours.",
      "Identité 100 % déléguée à Mijery ID (OIDC/OAuth2) : API stateless, validation RS256 + contrôle d'audience, échange PKCE côté serveur, refresh token en cookie httpOnly.",
      "Défense en profondeur : rôles PostgreSQL séparés (owner migrations / runtime sans DELETE), triggers SQL bornant prix, nombre de mots et planches, rate limiting (60 écritures / 120 lectures par min), assainissement HTML OWASP + jsoup.",
      "Écosystème 3 applications Next.js : lecteur trilingue (en/fr/mg, 27 routes), studio admin/créateur (30 routes : modération, ledger, retraits, analytics) et vitrine avec 9 pages légales versionnées.",
      "Documentation : 21 documents d'architecture (12 421 lignes) ; 403 tests backend exécutés (74 classes de tests).",
    ],
    tech: [
      "Java 21",
      "Spring Boot 3.5",
      "Spring Security / OAuth2 Resource Server",
      "PostgreSQL",
      "Liquibase",
      "MapStruct",
      "Next.js 16",
      "React 19",
      "MUI 9",
      "TypeScript",
      "Papi (MVola/Orange/Airtel/BRED)",
      "Double-entry Ledger",
    ],
    why: {
      label: "La culture, une infrastructure",
      href: "#",
    },
    url: "https://chronicles-mg.roxaina.me",
  },
  {
    id: "mijery-media",
    company: "mijery-media",
    category: "Média & Stockage",
    title: "Pipeline média multi-tenant auto-hébergé (remplaçant Cloudinary)",
    description: [
      "Service média partagé de l'écosystème Mijery : upload validé, retraitement libvips, variantes WebP, tatouage des contenus payants et stockage isolé par produit.",
    ],
    highlights: [
      "Service Spring Boot 3.5 / Java 21 : 25 fichiers source, 10 endpoints HTTP, 3 tables PostgreSQL, 30/30 tests verts.",
      "Traitement d'image libvips en CLI : ré-encodage WebP (suppression EXIF), génération de 4 variantes (320 / 640 / 1080 / 1600 px), normalisation des logos produits et tatouage automatique (~12 % de largeur, bas-droite) sur les assets PROTECTED.",
      "Isolation multi-tenant stricte : clientId obligatoire à l'upload (fail-closed avant toute écriture), arborescence dérivée d'un slug immuable, aucun répertoire non scopé.",
      "Protection des contenus payants : URL signées avec TTL (600 s par défaut), Cache-Control no-store sur le privé, immutable 1 an sur le public, mode X-Accel-Redirect pour décharge Nginx.",
      "Service partagé de l'écosystème : consommé par chronicles-api (couvertures, planches, avatars — seuls des asset IDs sont stockés en base) et par mijery-sso (logos produits) via jeton de service X-Mijery-Service-Token comparé en temps constant.",
      "Dégradation explicite si libvips est indisponible (variantes = originaux, jamais de faux résultat watermarqué).",
    ],
    tech: [
      "Java 21",
      "Spring Boot 3.5",
      "PostgreSQL",
      "Liquibase",
      "libvips",
      "WebP",
      "Nginx",
      "Multi-tenant",
    ],
    why: {
      label: "Remplacer Cloudinary : images auto-hébergées, contenus payants protégés",
    },
  },
];