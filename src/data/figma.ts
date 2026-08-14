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
 * Positions from Figma frame 3:203 (1695×774), cards rotated −12.98°.
 * Extra luxpress card fills the mid-right gap visible in the composition.
 */
export const collageCards = [
  { src: "darkGreen", left: -11.16, top: -40, z: 1 },
  { src: "wired", left: 61.38, top: -28, z: 2 },
  { src: "candidates", left: -6.49, top: 4, z: 3 },
  { src: "brittany", left: 27.45, top: -12, z: 5 },
  { src: "whyte", left: 32.5, top: 34, z: 4 },
  { src: "luxpress", left: 66.5, top: 22, z: 6 },
  { src: "receptionist", left: -1.39, top: 52, z: 7 },
  { src: "amplitude", left: 64, top: 58, z: 8 },
  { src: "darkGreen", left: 34, top: 72, z: 9 },
] as const satisfies ReadonlyArray<{
  src: keyof typeof figma.works
  left: number
  top: number
  z: number
}>

export type Proof = {
  name: string
  role: string
  quote: string
  source?: "google" | "client"
  initial?: string
  tone?: "light" | "dark"
}

export const proofsRowA: Proof[] = [
  {
    name: "louis auclair",
    role: "Google · 1 avis",
    quote:
      "De très bons conseils, clairs et structurés. Un vrai plaisir de travailler ensemble.",
    source: "google",
    initial: "L",
  },
  {
    name: "Estelle Roche",
    role: "Local Guide · 64 avis",
    quote:
      "Je recommande ! Très professionnel, nous avons eu l'occasion de travailler ensemble sur la refonte de site et la création d'une charte graphique, le rendu est exceptionnel",
    source: "google",
    initial: "E",
  },
  {
    name: "Matthieu Déprez",
    role: "Google · 6 avis",
    quote:
      "Val a refait toute mon identité de marque de A à Z. Toujours disponible, à l'écoute et très humain, il a su comprendre exactement ce que je voulais pour créer une identité qui me ressemble. Je recommande à 100 %, foncez les yeux fermés !",
    source: "google",
    initial: "M",
  },
  {
    name: "Katharine",
    role: "WeKonnect",
    quote:
      "I'm pleasantly surprised by how far along the delivered mockups are. It was great to follow the user tests firsthand. You think of everything!",
    source: "client",
    initial: "K",
  },
  {
    name: "Noémie",
    role: "TGV INOUI / SNCF",
    quote:
      "A smooth and efficient collaboration that led to the creation of the brand-new TGV INOUI PRO app.",
    source: "client",
    initial: "N",
  },
  {
    name: "Itz Faze Cuz",
    role: "Google · 10 avis",
    quote:
      "I had a website made for my car detailing business, really really happy to say and even that doesnt satisfy how happy I really with work that has been provided for me, its shows care and effort, and would recommend this gentleman to everyone in Australia.",
    source: "google",
    initial: "I",
  },
  {
    name: "Amandine",
    role: "Brittany Ferries",
    quote:
      "Valentin's expertise in both UX and UI was key to our progress toward implementing a new Design System. His ease of communication and professional maturity brought real energy to our design team, and he perfectly fulfilled his role as Design System Manager for Brittany Ferries.",
    source: "client",
    initial: "A",
    tone: "dark",
  },
  {
    name: "Lucas belser",
    role: "Google · 1 avis",
    quote:
      "Très satisfait du travail. À l'écoute, réactif et pro. Le rendu est propre, moderne et correspond parfaitement à mes attentes. Je recommande sans hésiter !",
    source: "google",
    initial: "L",
  },
]

export const proofsRowB: Proof[] = [
  {
    name: "Marcsf",
    role: "Google · 5 avis",
    quote:
      "Absolument Incroyable, du Debut à la fin, Valentin a su mettre en avant mes valeurs, ma position, ce que je recherchais. Il m'a créé un design et un branding juste absolument incroyable, ultra bienveillant, professionnel, ultra compétent. Je ne peux que le recommander!",
    source: "google",
    initial: "M",
  },
  {
    name: "Rudy",
    role: "Eutelsat / WeKonnect",
    quote:
      "All our requests were handled perfectly! Valentin was able to anticipate our needs and take UX initiatives that helped us gain clarity on our project. Thank you for your expertise!",
    source: "client",
    initial: "R",
  },
  {
    name: "Steven",
    role: "Realife Formation",
    quote:
      "Absolutely great. An exceptional job on the platform, I'll say it again, the result is just incredible!",
    source: "client",
    initial: "S",
  },
  {
    name: "Brittany",
    role: "@br_ubbs",
    quote:
      "If you need a logo or art direction, whatever it is, contact Valentin, he's incredibly talented!",
    source: "client",
    initial: "B",
  },
  {
    name: "Mathilde",
    role: "Novak Coaching",
    quote:
      "I reached out for my logo and actually got emotional when I received it. He understands what will resonate with you, and always delivers something that stands out.",
    source: "client",
    initial: "M",
  },
  {
    name: "Manon",
    role: "AIGLE",
    quote:
      "Thank you so much for your time and for the work you've done! We've had some really positive feedback from the internal teams.",
    source: "client",
    initial: "M",
  },
  {
    name: "Romuald Bultel",
    role: "Google · 3 avis",
    quote:
      "Un expert dans ce qu'il fait, Valentin est autant à l'écoute que créatif dans ce qu'il propose ! Je recommande les yeux fermés, le logo qu'il m'a fait il y a maintenant 3-4 ans demeure le même encore à ce jour, rien à changer",
    source: "google",
    initial: "R",
  },
  {
    name: "Calum",
    role: "Google · 2 avis",
    quote:
      "Gust design was a pleasure to work with, totally understood everything that I needed done and designed me a flawless product. Cannot recommend enough! Val is very easy to communicate with and made my process a joy! Thank you",
    source: "google",
    initial: "C",
  },
]
