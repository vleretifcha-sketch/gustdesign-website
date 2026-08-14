export type Lang = "fr" | "en"

export type Dict = {
  nav: { href: string; label: string }[]
  contact: string
  langAria: string
  heroTrust: string
  heroPill: string
  heroLine1: string
  heroLine2Before: string
  heroLine2Accent: string
  heroSub1: string
  heroSub2: string
  spots: string
  startNow: string
  stickyLabel: string
  portfolioAria: string
  marquee: string[]
  targetingPills: string[]
  problemLabel: string
  problemTitleBefore: string
  problemTitleAccent: string
  problemCards: { title: string; body: string }[]
  conceptLabel: string
  conceptTitle1: string
  conceptTitle2Before: string
  conceptTitle2Accent: string
  conceptPoints: { n: string; title: string; body: string }[]
  resultsLabel: string
  resultsTitle1: string
  resultsTitle2Before: string
  resultsTitle2Accent: string
  starsAria: string
  pricingLabel: string
  pricingTitle1: string
  pricingTitle2Before: string
  pricingTitle2Accent: string
  pricingPlan: string
  pricingDesc: string
  pricingDeliveryLabel: string
  pricingDeliveryValue: string
  pricingTag: string
  pricingPayment: string
  pricingPaymentNote: string
  pricingFeatures: string[]
  pricingCta: string
  bookUrl: string
  currencyAria: string
  currencyNote: string
  faqLabel: string
  faqTitleBefore: string
  faqTitleAccent: string
  faqs: { q: string; a: string }[]
  aboutTitle: string
  aboutBio: string
  aboutExperience: { title: string; period: string }[]
  footerCopyright: string
  footerLinks: { href: string; label: string }[]
  legalBack: string
  legal: {
    id: string
    title: string
    body: string[]
  }[]
}

export const translations: Record<Lang, Dict> = {
  fr: {
    nav: [
      { href: "/#problem", label: "Problème" },
      { href: "/#concept", label: "Concept" },
      { href: "/#about", label: "About" },
      { href: "/#results", label: "Résultats" },
      { href: "/#pricing", label: "Tarifs" },
      { href: "/#faq", label: "FAQ" },
    ],
    contact: "Contact",
    langAria: "Changer de langue",
    heroTrust: "+35 coachs & indép. convaincus",
    heroPill: "Une Landing Page",
    heroLine1: "livrée en 7 jours",
    heroLine2Before: "qui",
    heroLine2Accent: "convertit.",
    heroSub1: "Design + développement, livré et en ligne.",
    heroSub2: "Pas le template IA de ton voisin.",
    spots: "5 places disponibles",
    startNow: "Commencer",
    stickyLabel: "Livrée en 7 jours",
    portfolioAria: "Travaux sélectionnés",
    marquee: [
      "Design sur-mesure",
      "Approche UX",
      "Optimisé conversion",
      "Développement",
    ],
    targetingPills: [
      "Coach",
      "Consultants",
      "Thérapeutes",
      "Fondateurs de services",
    ],
    problemLabel: "[ Problème ]",
    problemTitleBefore: 'Ton site "fonctionne". C\'est',
    problemTitleAccent: "le problème.",
    problemCards: [
      {
        title: "Même outil, même résultat.",
        body: "Ton site charge vite, il est propre. Le problème : ton concurrent a utilisé le même template, les mêmes patterns par défaut. Résultat, vous êtes invisibles l'un à côté de l'autre ; rien ne dit pourquoi te choisir toi plutôt que lui.",
      },
      {
        title: "Du trafic, pas de conversion.",
        body: "Tu payes pour amener des visiteurs ; ads, SEO, réseaux. Ils arrivent, ils regardent... et repartent. « Fonctionner » amène quelqu'un jusqu'au bout de la page. « Convertir » le pousse à agir avant qu'il ferme l'onglet.",
      },
      {
        title: "Perte de visiteurs, perte de CA.",
        body: "Ce n'est pas une fuite invisible. C'est le budget que tu as payé pour l'amener jusque-là ; perdu à la toute dernière étape, celle qui compte le plus.",
      },
    ],
    conceptLabel: "[ Concept ]",
    conceptTitle1: "Pas juste un design.",
    conceptTitle2Before: "Un outil qui",
    conceptTitle2Accent: "convertit.",
    conceptPoints: [
      {
        n: "01",
        title: "Un design pensé pour convertir, pas pour décorer.",
        body: "Chaque élément de la page a une raison d'être là : capter l'attention, répondre à une objection, ou pousser vers l'action. Rien n'est là « parce que ça fait joli ».",
      },
      {
        n: "02",
        title: "Développement inclus, livré en ligne.",
        body: "Pas de fichier Figma à transmettre à un développeur. Tu reçois une page fonctionnelle, prête à recevoir du trafic dès la livraison.",
      },
      {
        n: "03",
        title: "Une seule page, un seul objectif.",
        body: "Pas de menu qui disperse, pas de liens vers cinq autres endroits. Un visiteur, une action possible : celle qui te fait avancer.",
      },
    ],
    resultsLabel: "[ Résultats ]",
    resultsTitle1: "Ils ont confié leur page.",
    resultsTitle2Before: "Voici ce qu'ils",
    resultsTitle2Accent: "en disent.",
    starsAria: "5 sur 5",
    pricingLabel: "[ Tarifs ]",
    pricingTitle1: "5 places pour la rentrée.",
    pricingTitle2Before: "Pas une de",
    pricingTitle2Accent: "plus.",
    pricingPlan: "Offre rentrée",
    pricingDesc:
      "Livraison avant le 31 août. Une fois les 5 places prises, la prochaine ouverture sera après la rentrée, au tarif normal.",
    pricingDeliveryLabel: "Délai de livraison",
    pricingDeliveryValue: "Avant le 31 août",
    pricingTag: "Tarif de lancement rentrée",
    pricingPayment: "Paiement en x1 ou x2*",
    pricingPaymentNote:
      "*Paiement en deux fois : 50% d’acompte au début de la mission, 50% à la livraison.",
    pricingFeatures: [
      "Design + développement inclus",
      "Page livrée en ligne, prête au trafic",
      "Réponse sous 24h après ta réservation",
      "5 places seulement, tarif rentrée",
    ],
    pricingCta: "Réserver ma place",
    bookUrl: "https://uzqilyf0wxq.typeform.com/to/xHir6Rx1",
    currencyAria: "Choisir la devise",
    currencyNote: "Montant indicatif. Le tarif facturé est en euros.",
    faqLabel: "[ FAQ ]",
    faqTitleBefore: "Une question ?",
    faqTitleAccent: "Une réponse.",
    faqs: [
      {
        q: "C'est quoi exactement une landing page \"livrée\" ?",
        a: "Tu reçois une page complète : design + développement, hébergée et prête à recevoir du trafic. Pas un fichier Figma à faire coder ensuite.",
      },
      {
        q: "Comment se passe le paiement ?",
        a: "Deux options : paiement intégral à la réservation, ou 50 % au démarrage du projet et 50 % à la livraison. On valide la modalité ensemble au moment de la réservation.",
      },
      {
        q: "Que se passe-t-il après ma réservation ?",
        a: "Tu reçois une réponse sous 24h. On cadre l'objectif, le message et les contenus, puis on design et on développe jusqu'à la mise en ligne.",
      },
      {
        q: "Est-ce que je peux fournir mon propre copy / branding ?",
        a: "Oui. Tu peux arriver avec une charte, des textes, ou on les construit ensemble. L'essentiel : un objectif clair pour la page.",
      },
      {
        q: "Et si j'ai besoin de modifications après livraison ?",
        a: "Une passe de retours est incluse pour affiner. Au-delà, on définit ensemble ce qui reste utile sans diluer l'objectif de conversion.",
      },
      {
        q: "Le tarif 1450€ inclut quoi ?",
        a: "Design sur-mesure, développement, mise en ligne, et une structure pensée pour convertir. Pas de surprise : c'est le package rentrée complet.",
      },
    ],
    aboutTitle: "Le fondateur",
    aboutBio:
      "Valentin conçoit des pages qui convertissent, pas des maquettes à faire coder. Après des années à designer pour de grandes marques comme Brittany Ferries, SNCF et WeKonnect, il a fondé Gust. pour offrir ce même niveau d'exigence aux fondateurs sans budget corporate : coachs, consultants, métiers de service. Design + développement, en ligne, en 7 jours.",
    aboutExperience: [
      { title: "Fondateur de Gust.", period: "2024–Now" },
      { title: "Design System Manager, Brittany Ferries", period: "2023–2024" },
      { title: "Product Designer, WeKonnect / Eutelsat", period: "2021–2023" },
      { title: "Designer, SNCF / TGV INOUI", period: "2019–2021" },
    ],
    footerCopyright: "© 2026 Gust. Tous droits réservés.",
    footerLinks: [
      { href: "/mentions", label: "Mentions légales" },
      { href: "/cgv", label: "CGV" },
      { href: "/privacy", label: "Confidentialité" },
      { href: "/#pricing", label: "Réserver" },
    ],
    legalBack: "Retour",
    legal: [
      {
        id: "mentions",
        title: "Mentions légales",
        body: [
          "Éditeur : Valentin, exerçant sous la marque Gust. (ci-après « Gust. »).",
          "Le site présente une offre de conception et de développement de landing pages. Directeur de la publication : Valentin.",
          "Hébergement : le site est hébergé par le prestataire d’infrastructure utilisé pour la mise en ligne (Vercel / équivalent).",
          "Pour toute question : utilise le bouton Contact / Réserver ma place. Une réponse est envoyée sous 24h.",
        ],
      },
      {
        id: "cgv",
        title: "Conditions générales de vente",
        body: [
          "L’offre « rentrée » comprend le design et le développement d’une landing page, livrée en ligne, au tarif de 1 450 € TTC (tarif de lancement, au lieu de 1 800 €).",
          "5 places seulement. La livraison est prévue avant le 31 août. Une fois les 5 places prises, la prochaine ouverture se fera au tarif normal.",
          "Modalités de paiement : paiement intégral à la réservation, ou 50 % au démarrage du projet et 50 % à la livraison. La modalité choisie est confirmée au moment de la réservation.",
          "La réservation vaut commande. Un retour est envoyé sous 24h pour cadrer l’objectif, les contenus et le planning.",
          "Une passe de retours est incluse après livraison. Au-delà, tout complément fait l’objet d’un devis. L’annulation après démarrage de la production n’ouvre pas droit à remboursement des heures déjà engagées.",
          "Le client garantit détenir les droits sur les textes, visuels et marques fournis. Gust. conserve le droit de citer le projet au portfolio, sauf accord contraire écrit.",
        ],
      },
      {
        id: "privacy",
        title: "Politique de confidentialité",
        body: [
          "Les données collectées (nom, email, message, informations de projet) servent uniquement à répondre à ta demande et à exécuter la prestation.",
          "Elles ne sont ni vendues ni cédées à des tiers, hors prestataires strictement nécessaires (hébergement, paiement le cas échéant).",
          "Tu peux demander l’accès, la rectification ou la suppression de tes données en écrivant via le formulaire / la réservation.",
          "Le site peut utiliser des cookies techniques indispensables au fonctionnement. Aucun cookie publicitaire n’est déposé sans information préalable.",
        ],
      },
    ],
  },
  en: {
    nav: [
      { href: "/#problem", label: "Problem" },
      { href: "/#concept", label: "Concept" },
      { href: "/#about", label: "About" },
      { href: "/#results", label: "Results" },
      { href: "/#pricing", label: "Pricing" },
      { href: "/#faq", label: "FAQ" },
    ],
    contact: "Contact",
    langAria: "Switch language",
    heroTrust: "+35 coaches & Indep. convinced",
    heroPill: "A Landing Page",
    heroLine1: "delivered in 7 days",
    heroLine2Before: "that",
    heroLine2Accent: "converts.",
    heroSub1: "Design + development, delivered and online.",
    heroSub2: "Not the AI template from your neighbors.",
    spots: "5 spots available",
    startNow: "Start Now",
    stickyLabel: "Delivered in 7 days",
    portfolioAria: "Selected work",
    marquee: [
      "Custom Design",
      "UX Approach",
      "Conversion Optimized",
      "Development",
    ],
    targetingPills: [
      "Coaches",
      "Consultants",
      "Therapists",
      "Service-based founders",
    ],
    problemLabel: "[ Problem ]",
    problemTitleBefore: 'Your site "works". That\'s',
    problemTitleAccent: "the problem.",
    problemCards: [
      {
        title: "Same tool, same result.",
        body: "Your site loads fast and looks clean. The issue: your competitor used the same template and default patterns. Side by side, you're invisible. Nothing says why they should pick you.",
      },
      {
        title: "Traffic, but no conversion.",
        body: "You pay to bring visitors: ads, SEO, social. They arrive, look around… and leave. \"Working\" gets someone to the bottom of the page. \"Converting\" gets them to act before they close the tab.",
      },
      {
        title: "Lost visitors, lost revenue.",
        body: "It's not an invisible leak. It's the budget you already spent to get them there, lost at the very last step, the one that matters most.",
      },
    ],
    conceptLabel: "[ Concept ]",
    conceptTitle1: "Not just a design.",
    conceptTitle2Before: "A tool that",
    conceptTitle2Accent: "converts.",
    conceptPoints: [
      {
        n: "01",
        title: "Designed to convert, not to decorate.",
        body: "Every element on the page has a job: catch attention, answer an objection, or push to action. Nothing is there \"just because it looks nice\".",
      },
      {
        n: "02",
        title: "Development included, live on delivery.",
        body: "No Figma file to hand off to a developer. You get a working page, ready for traffic the day it's delivered.",
      },
      {
        n: "03",
        title: "One page, one goal.",
        body: "No menu that scatters attention, no links to five other places. One visitor, one possible action: the one that moves you forward.",
      },
    ],
    resultsLabel: "[ Results ]",
    resultsTitle1: "They trusted us with their page.",
    resultsTitle2Before: "Here's what they",
    resultsTitle2Accent: "say.",
    starsAria: "5 out of 5",
    pricingLabel: "[ Pricing ]",
    pricingTitle1: "5 spots before September.",
    pricingTitle2Before: "Not one",
    pricingTitle2Accent: "more.",
    pricingPlan: "Landing Page Offer",
    pricingDesc:
      "Delivery before August 31. Once the 5 spots are taken, the next opening will be at the regular rate.",
    pricingDeliveryLabel: "Delivery Time",
    pricingDeliveryValue: "Before August 31",
    pricingTag: "Launch rate",
    pricingPayment: "Payment in x1 or x2*",
    pricingPaymentNote:
      "*Two installments: 50% deposit at the start of the project, 50% on delivery.",
    pricingFeatures: [
      "Design + development included",
      "Page delivered live, traffic-ready",
      "Reply within 24h after booking",
      "5 spots only, launch rate",
    ],
    pricingCta: "Book my spot",
    bookUrl: "https://uzqilyf0wxq.typeform.com/to/fhC59IgG",
    currencyAria: "Choose currency",
    currencyNote: "Indicative amount. The billed rate is in euros.",
    faqLabel: "[ FAQ ]",
    faqTitleBefore: "One question?",
    faqTitleAccent: "One answer.",
    faqs: [
      {
        q: "What does a \"delivered\" landing page actually mean?",
        a: "You get a complete page: design + development, hosted and ready for traffic. Not a Figma file left for someone else to code.",
      },
      {
        q: "How does payment work?",
        a: "Two options: pay in full when you book, or 50% at project start and 50% on delivery. We confirm the option together at booking.",
      },
      {
        q: "What happens after I book?",
        a: "You get a reply within 24h. We align on the goal, message, and content, then design and build until the page goes live.",
      },
      {
        q: "Can I bring my own copy / branding?",
        a: "Yes. You can come with a brand system and copy, or we build them together. What matters most is a clear goal for the page.",
      },
      {
        q: "What if I need changes after delivery?",
        a: "One round of revisions is included to refine. Beyond that, we decide together what still helps conversion, without diluting the goal.",
      },
      {
        q: "What's included in the €1450 rate?",
        a: "Custom design, development, go-live, and a structure built to convert. No surprises: it's the full Landing Page Offer package.",
      },
    ],
    aboutTitle: "The Founder",
    aboutBio:
      "Valentin designs pages that convert, not mockups waiting to be coded. After years designing for major brands like Brittany Ferries, SNCF and WeKonnect, he founded Gust. to bring that same level of craft to founders who don't have a corporate budget: coaches, consultants, service-based businesses. Design + development, shipped live, in 7 days.",
    aboutExperience: [
      { title: "Founder at Gust.", period: "2024–Now" },
      { title: "Design System Manager, Brittany Ferries", period: "2023–2024" },
      { title: "Product Designer, WeKonnect / Eutelsat", period: "2021–2023" },
      { title: "Designer, SNCF / TGV INOUI", period: "2019–2021" },
    ],
    footerCopyright: "© 2026 Gust. All rights reserved.",
    footerLinks: [
      { href: "/mentions", label: "Legal notice" },
      { href: "/cgv", label: "Terms" },
      { href: "/privacy", label: "Privacy" },
      { href: "/#pricing", label: "Book" },
    ],
    legalBack: "Back",
    legal: [
      {
        id: "mentions",
        title: "Legal notice",
        body: [
          "Publisher: Valentin, operating under the Gust. brand (hereinafter “Gust.”).",
          "This site presents a landing-page design and development offer. Publication director: Valentin.",
          "Hosting: the site is hosted by the infrastructure provider used for go-live (Vercel or equivalent).",
          "Questions: use Contact / Book my spot. You’ll get a reply within 24 hours.",
        ],
      },
      {
        id: "cgv",
        title: "Terms and conditions",
        body: [
          "The Landing Page Offer includes design and development of one landing page, delivered live, for €1,450 (launch rate, instead of €1,800).",
          "5 spots only. Delivery is planned before August 31. Once the 5 spots are taken, the next opening will be at the regular rate.",
          "Payment options: pay in full at booking, or 50% at project start and 50% on delivery. The chosen option is confirmed at booking.",
          "Booking constitutes an order. A reply is sent within 24 hours to align on the goal, content, and timeline.",
          "One round of revisions is included after delivery. Anything beyond that is quoted separately. Cancellation after production has started does not refund work already done.",
          "The client warrants they own the rights to any copy, visuals, and trademarks they provide. Gust. may mention the project in its portfolio unless otherwise agreed in writing.",
        ],
      },
      {
        id: "privacy",
        title: "Privacy policy",
        body: [
          "Data collected (name, email, message, project details) is used only to answer your request and deliver the work.",
          "It is not sold or shared with third parties, except providers strictly required (hosting, payment if applicable).",
          "You may request access, correction, or deletion of your data by writing through the booking / contact flow.",
          "The site may use essential technical cookies. No advertising cookies are set without prior notice.",
        ],
      },
    ],
  },
}
