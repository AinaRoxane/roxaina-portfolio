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
    title: "Nos identités, vérifiées et réutilisables",
    image: "/images/mijery-id.png",
    description: [
      "Le fournisseur d’identité (SSO) de l’écosystème Mijery : une identité unique, des clients isolés et une gouvernance légale versionnée.",
    ],
    highlights: [
      "Une seule identité (OAuth 2.0 / OpenID Connect) pour les applications de l’écosystème, pour éviter de recréer un compte à chaque service.",
      "Protège les comptes(PKCE, rotation des clés et des jetons, anti - force - brute), parce qu’une faille d’identité expose tous les services connectés.",
      "Isole chaque produit et ses administrateurs, pour faire grandir l’écosystème sans mélanger les accès."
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
    title: "Nos histoires, sans frontières",
    image: "/images/chronicles-mg.png",
    description: [
      "Une plateforme malgache de publication et de monétisation de webnovels et webcomics, avec paiements mobiles locaux.",
    ],
    highlights: [
      "Permet de publier et lire des webnovels et webcomics en malgache, français et anglais, pour donner aux histoires d’ici un espace à elles.",
      "Rémunère les auteurs (70 % des ventes, 95 % des dons) via MVola, Orange Money, Airtel Money ou carte, pour que créer puisse rapporter.",
      "Trace l’argent dans un grand livre en partie double, parce que les créateurs doivent pouvoir faire confiance à chaque ariary."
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
    title: "Nos images, chez nous",
    description: [
      "Un service média auto-hébergé et partagé, conçu pour remplacer les services cloud de stockage d'images externe (ex : Cloudinary) au sein de l’écosystème Mijery.",
    ],
    highlights: [
      "Héberge et optimise les images des applications Mijery, pour ne plus être dépendant et pour protéger les contenus payants.",
      "Génére des variantes WebP (320 / 640 / 1080 / 1600 px) en plusieurs tailles, pour servir à chaque écran une image adaptée et plus légère.",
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