export type TextSegment = {
  text: string;
  href?: string;
  strong?: boolean;
  highlight?: boolean;
};

export const aboutContent = {
  title: "À propos",
  paragraphs: [
    [
      { text: "Construire, c'est ce que je fais de mieux : chez " },
      {
        text: "e-Fanamby",
        href: "https://www.linkedin.com/company/e-fanamby/posts/?feedView=all",
      },
      {
        text: ", j'allie analyse de données et ingénierie logicielle pour bâtir la future plateforme d'analytique sportive du continent.",
      },
    ],
    [
      {
        text: "En parallèle, je développe Mijery, un écosystème de briques partagées , et Chronicles MG, un foyer pour les histoires malgaches.",
      },
    ],
    [
      {
        text: "En bref, je conçois des systèmes où la confiance compte (identité, paiements, données) et j'écris des histoires. Les deux obéissent à la même règle : ",
      },
      {
        text: "on ne construit bien que ce qui tient debout dans le réel.",
        strong: true,
      },
    ],
  ],
  bullets: [
    {
      label: "Vous avez un projet ?",
      text: "Je peux vous accompagner dans sa conception et son développement, de ses premières fondations jusqu'à sa mise en production.",
    },
    {
      label: "Vous recrutez ? ",
      text: "Je développe des applications web et plateformes SaaS, du modèle de données à l'expérience utilisateur. J'aime autant résoudre les problèmes techniques que comprendre le produit dans son ensemble.",
    },
    {
      label: "Vous investissez ?",
      text: "Mijery ID et Chronicles sont des briques d'infrastructure partagée, sur un marché où presque tout reste à construire.",
    },
    {
      label: "Vous souhaitez collaborer ?",
      text: "Je suis ouverte aux rencontres, aux partenariats et aux idées ambitieuses.",
    },
  ],
} as const;
