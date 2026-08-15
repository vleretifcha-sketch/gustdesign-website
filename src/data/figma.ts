export const figma = {
  avatars: ["/figma/coach-1.png", "/figma/coach-2.png", "/figma/coach-3.png"],
  collage: "/figma/collage.png",
  star: "/figma/star-north.svg",
  starWhite: "/figma/star-white.svg",
  arrow: "/figma/arrow-right.svg",
  underline: "/figma/underline.svg",
  iconAi: "/figma/icon-ai.svg",
  iconCycle: "/figma/icon-cycle.svg",
  iconChart: "/figma/icon-chart.svg",
  founder: "/figma/valentin.png",
  award: "/figma/award-badge.png",
  footerGlow: "/figma/footer-glow.svg",
  works: {
    whyte: "/figma/work-1.png",
    amplitude: "/figma/work-2.png",
    receptionist: "/figma/work-3.png",
    wired: "/figma/work-4.png",
    darkGreen: "/figma/work-5.png",
    candidates: "/figma/work-6.png",
    luxpress: "/figma/work-7.png",
    brittany: "/figma/work-brittany.png",
  },
} as const

export const problemIcons = [
  figma.iconAi,
  figma.iconCycle,
  figma.iconChart,
] as const

/**
 * 3×3 collage, rotated as a single grid (−12.98° from Figma 3:203).
 */
export const collageCards = [
  "darkGreen",
  "brittany",
  "wired",
  "candidates",
  "whyte",
  "luxpress",
  "receptionist",
  "darkGreen",
  "amplitude",
] as const satisfies ReadonlyArray<keyof typeof figma.works>

export type Proof = {
  name: string
  role: { fr: string; en: string }
  quote: { fr: string; en: string }
  source?: "google" | "client"
  initial?: string
  tone?: "light" | "dark"
}

export const proofsRowA: Proof[] = [
  {
    name: "louis auclair",
    role: { fr: "Google · 1 avis", en: "Google · 1 review" },
    quote: {
      fr: "De très bons conseils, clairs et structurés. Un vrai plaisir de travailler ensemble.",
      en: "Really solid advice, clear and structured. A genuine pleasure working together.",
    },
    source: "google",
    initial: "L",
  },
  {
    name: "Estelle Roche",
    role: { fr: "Local Guide · 64 avis", en: "Local Guide · 64 reviews" },
    quote: {
      fr: "Je recommande ! Très professionnel, nous avons eu l'occasion de travailler ensemble sur la refonte de site et la création d'une charte graphique, le rendu est exceptionnel",
      en: "Highly recommend! Very professional. We worked together on a site redesign and a brand system, and the result is outstanding.",
    },
    source: "google",
    initial: "E",
  },
  {
    name: "Matthieu Déprez",
    role: { fr: "Google · 6 avis", en: "Google · 6 reviews" },
    quote: {
      fr: "Val a refait toute mon identité de marque de A à Z. Toujours disponible, à l'écoute et très humain, il a su comprendre exactement ce que je voulais pour créer une identité qui me ressemble. Je recommande à 100 %, foncez les yeux fermés !",
      en: "Val rebuilt my entire brand identity from scratch. Always available, a good listener, and genuinely human. He got exactly what I wanted and created an identity that feels like me. 100% recommend, go for it!",
    },
    source: "google",
    initial: "M",
  },
  {
    name: "Katharine",
    role: { fr: "WeKonnect", en: "WeKonnect" },
    quote: {
      fr: "Je suis agréablement surprise par le niveau d'avancement des maquettes livrées. C'était super de suivre les tests utilisateurs de près. Tu penses à tout !",
      en: "I'm pleasantly surprised by how far along the delivered mockups are. It was great to follow the user tests firsthand. You think of everything!",
    },
    source: "client",
    initial: "K",
  },
  {
    name: "Noémie",
    role: { fr: "TGV INOUI / SNCF", en: "TGV INOUI / SNCF" },
    quote: {
      fr: "Une collaboration fluide et efficace qui a abouti à la création de la toute nouvelle app TGV INOUI PRO.",
      en: "A smooth and efficient collaboration that led to the creation of the brand-new TGV INOUI PRO app.",
    },
    source: "client",
    initial: "N",
  },
  {
    name: "Itz Faze Cuz",
    role: { fr: "Google · 10 avis", en: "Google · 10 reviews" },
    quote: {
      fr: "J'ai fait faire un site pour mon activité de detailing auto. Vraiment très content, et même ça ne suffit pas à dire à quel point. Ça se voit que c'est soigné. Je recommande ce monsieur à tout le monde en Australie.",
      en: "I had a website made for my car detailing business, really really happy to say and even that doesnt satisfy how happy I really with work that has been provided for me, its shows care and effort, and would recommend this gentleman to everyone in Australia.",
    },
    source: "google",
    initial: "I",
  },
  {
    name: "Amandine",
    role: { fr: "Brittany Ferries", en: "Brittany Ferries" },
    quote: {
      fr: "L'expertise de Valentin en UX et UI a été clé pour avancer vers un nouveau Design System. Sa facilité de communication et sa maturité professionnelle ont vraiment dynamisé l'équipe design. Il a parfaitement tenu son rôle de Design System Manager chez Brittany Ferries.",
      en: "Valentin's expertise in both UX and UI was key to our progress toward implementing a new Design System. His ease of communication and professional maturity brought real energy to our design team, and he perfectly fulfilled his role as Design System Manager for Brittany Ferries.",
    },
    source: "client",
    initial: "A",
    tone: "dark",
  },
  {
    name: "Lucas belser",
    role: { fr: "Google · 1 avis", en: "Google · 1 review" },
    quote: {
      fr: "Très satisfait du travail. À l'écoute, réactif et pro. Le rendu est propre, moderne et correspond parfaitement à mes attentes. Je recommande sans hésiter !",
      en: "Really happy with the work. Attentive, responsive, and professional. The result is clean, modern, and exactly what I wanted. I recommend without hesitation!",
    },
    source: "google",
    initial: "L",
  },
]

export const proofsRowB: Proof[] = [
  {
    name: "Marcsf",
    role: { fr: "Google · 5 avis", en: "Google · 5 reviews" },
    quote: {
      fr: "Absolument Incroyable, du Debut à la fin, Valentin a su mettre en avant mes valeurs, ma position, ce que je recherchais. Il m'a créé un design et un branding juste absolument incroyable, ultra bienveillant, professionnel, ultra compétent. Je ne peux que le recommander!",
      en: "Absolutely incredible, from start to finish. Valentin brought out my values, my positioning, what I was looking for. He created a design and branding that is just incredible: kind, professional, and extremely skilled. I can only recommend him!",
    },
    source: "google",
    initial: "M",
  },
  {
    name: "Rudy",
    role: { fr: "Eutelsat / WeKonnect", en: "Eutelsat / WeKonnect" },
    quote: {
      fr: "Toutes nos demandes ont été traitées parfaitement ! Valentin a su anticiper nos besoins et prendre des initiatives UX qui nous ont aidés à y voir plus clair. Merci pour ton expertise !",
      en: "All our requests were handled perfectly! Valentin was able to anticipate our needs and take UX initiatives that helped us gain clarity on our project. Thank you for your expertise!",
    },
    source: "client",
    initial: "R",
  },
  {
    name: "Steven",
    role: { fr: "Realife Formation", en: "Realife Formation" },
    quote: {
      fr: "Absolument génial. Un boulot exceptionnel sur la plateforme, je le redis, le résultat est juste incroyable !",
      en: "Absolutely great. An exceptional job on the platform, I'll say it again, the result is just incredible!",
    },
    source: "client",
    initial: "S",
  },
  {
    name: "Brittany",
    role: { fr: "@br_ubbs", en: "@br_ubbs" },
    quote: {
      fr: "Si tu as besoin d'un logo ou d'une direction artistique, peu importe, contacte Valentin, il est incroyablement talentueux !",
      en: "If you need a logo or art direction, whatever it is, contact Valentin, he's incredibly talented!",
    },
    source: "client",
    initial: "B",
  },
  {
    name: "Mathilde",
    role: { fr: "Novak Coaching", en: "Novak Coaching" },
    quote: {
      fr: "J'ai contacté Valentin pour mon logo et j'ai vraiment été émue en le recevant. Il comprend ce qui va te parler, et il livre toujours quelque chose qui se démarque.",
      en: "I reached out for my logo and actually got emotional when I received it. He understands what will resonate with you, and always delivers something that stands out.",
    },
    source: "client",
    initial: "M",
  },
  {
    name: "Manon",
    role: { fr: "AIGLE", en: "AIGLE" },
    quote: {
      fr: "Un grand merci pour ton temps et pour le travail fourni ! On a eu de très bons retours des équipes internes.",
      en: "Thank you so much for your time and for the work you've done! We've had some really positive feedback from the internal teams.",
    },
    source: "client",
    initial: "M",
  },
  {
    name: "Romuald Bultel",
    role: { fr: "Google · 3 avis", en: "Google · 3 reviews" },
    quote: {
      fr: "Un expert dans ce qu'il fait, Valentin est autant à l'écoute que créatif dans ce qu'il propose ! Je recommande les yeux fermés, le logo qu'il m'a fait il y a maintenant 3-4 ans demeure le même encore à ce jour, rien à changer",
      en: "An expert at what he does. Valentin is as good a listener as he is creative. I recommend him blindly. The logo he made for me 3-4 years ago is still the same today, nothing to change.",
    },
    source: "google",
    initial: "R",
  },
  {
    name: "Calum",
    role: { fr: "Google · 2 avis", en: "Google · 2 reviews" },
    quote: {
      fr: "Un vrai plaisir de travailler avec Gust design. Il a tout de suite compris ce dont j'avais besoin et m'a livré un produit impeccable. Je recommande à fond ! Val est super facile à joindre et a rendu le process agréable. Merci",
      en: "Gust design was a pleasure to work with, totally understood everything that I needed done and designed me a flawless product. Cannot recommend enough! Val is very easy to communicate with and made my process a joy! Thank you",
    },
    source: "google",
    initial: "C",
  },
]
