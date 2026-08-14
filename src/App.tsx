import { useEffect, useMemo, useRef, useState } from "react"
import {
  BrowserRouter,
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom"
import { Logo } from "./components/Logo"
import {
  collageCards,
  figma,
  proofsRowA,
  proofsRowB,
  problemIcons,
  type Proof,
} from "./data/figma"
import { LanguageProvider, useLang } from "./i18n/LanguageContext"
import { FadeUp } from "./components/animations"
import "./App.css"

const PRICE_EUR = { old: 1800, now: 1450 }
const AUD_FALLBACK = 1.64
const CURRENCY_KEY = "gust-currency"

type Currency = "EUR" | "AUD"

function detectCurrency(): Currency {
  try {
    const saved = localStorage.getItem(CURRENCY_KEY)
    if (saved === "EUR" || saved === "AUD") return saved
  } catch {
    /* ignore */
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
    const locale = navigator.language.toLowerCase()
    if (tz.startsWith("Australia/") || locale.includes("-au")) return "AUD"
  } catch {
    /* ignore */
  }
  return "EUR"
}

function formatPrice(amount: number, currency: Currency) {
  const formatted = new Intl.NumberFormat("fr-FR", {
    maximumFractionDigits: 0,
  }).format(amount)
  return currency === "AUD" ? `${formatted} $AU` : `${formatted} €`
}

function useCurrency() {
  const [currency, setCurrencyState] = useState<Currency>(() =>
    typeof window === "undefined" ? "EUR" : detectCurrency(),
  )
  const [audRate, setAudRate] = useState(AUD_FALLBACK)

  useEffect(() => {
    let cancelled = false
    fetch("https://api.frankfurter.app/latest?from=EUR&to=AUD")
      .then((res) => res.json())
      .then((data: { rates?: { AUD?: number } }) => {
        const rate = data?.rates?.AUD
        if (!cancelled && typeof rate === "number" && rate > 0) setAudRate(rate)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  const setCurrency = (next: Currency) => {
    setCurrencyState(next)
    try {
      localStorage.setItem(CURRENCY_KEY, next)
    } catch {
      /* ignore */
    }
  }

  return { currency, setCurrency, audRate }
}

function LangSwitch() {
  const { lang, setLang, t } = useLang()
  return (
    <div className="lang-switch" role="group" aria-label={t.langAria}>
      <button
        type="button"
        className={lang === "fr" ? "is-active" : undefined}
        onClick={() => setLang("fr")}
      >
        FR
      </button>
      <span aria-hidden>/</span>
      <button
        type="button"
        className={lang === "en" ? "is-active" : undefined}
        onClick={() => setLang("en")}
      >
        EN
      </button>
    </div>
  )
}

function Header() {
  const { t } = useLang()
  return (
    <header className="header">
      <div className="header-inner">
        <Link className="logo" to="/" aria-label="Gust. home">
          <Logo />
        </Link>
        <nav className="nav" aria-label="Primary">
          {t.nav.map((link) => (
            <Link key={link.href} to={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <LangSwitch />
          <Link className="btn-contact" to="/#contact">
            {t.contact}
          </Link>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  const { t } = useLang()
  return (
    <section className="hero" id="hero">
      <FadeUp delay={0} y={20} duration={0.65} contents>
        <div className="hero-trust">
          <div className="hero-avatars">
            {figma.avatars.map((src) => (
              <img key={src} src={src} alt="" width={32} height={32} />
            ))}
          </div>
          <p>{t.heroTrust}</p>
        </div>
      </FadeUp>

      <FadeUp delay={0.08} y={28} duration={0.75} contents>
        <div className="hero-title-block">
          <div className="hero-pill-wrap">
            <div className="hero-pill">
              <span>{t.heroPill}</span>
            </div>
          </div>
          <h1 className="hero-title">
            <span className="line">{t.heroLine1}</span>
            <span className="line">
              {t.heroLine2Before}{" "}
              <span className="converts">
                {t.heroLine2Accent}
                <span className="hero-underline" aria-hidden>
                  <img src={figma.underline} alt="" width={311} height={14} />
                </span>
              </span>
            </span>
          </h1>
        </div>
      </FadeUp>

      <FadeUp delay={0.18} y={20} duration={0.65} contents>
        <p className="hero-sub">
          {t.heroSub1}
          <br />
          {t.heroSub2}
        </p>
      </FadeUp>

      <FadeUp delay={0.26} y={16} duration={0.6} contents>
        <ul className="targeting-pills hero-targeting-pills">
          {t.targetingPills.map((pill) => (
            <li key={pill} className="spots targeting-pill">
              {pill}
            </li>
          ))}
        </ul>
      </FadeUp>

      <FadeUp delay={0.34} y={18} duration={0.6} contents>
        <div className="hero-cta-row">
          <div className="spots">
            <img src={figma.star} alt="" width={24} height={24} />
            {t.spots}
          </div>
          <a className="btn-start" href="#pricing">
            {t.startNow}
            <img src={figma.arrow} alt="" width={24} height={24} />
          </a>
        </div>
      </FadeUp>
    </section>
  )
}

function Portfolio() {
  const { t } = useLang()
  return (
    <section className="portfolio" aria-label={t.portfolioAria}>
      <FadeUp delay={0.05} y={40} duration={0.85} contents>
        <div className="portfolio-frame">
          {collageCards.map((card, i) => (
            <div
              className="portfolio-card"
              key={`${card.src}-${i}`}
              style={{
                left: `${card.left}%`,
                top: `${card.top}%`,
                zIndex: card.z,
              }}
            >
              <div className="portfolio-card-inner">
                <img
                  src={figma.works[card.src]}
                  alt=""
                  width={571}
                  height={352}
                />
              </div>
            </div>
          ))}
        </div>
      </FadeUp>
    </section>
  )
}

function RibbonMarquee({
  items,
  star,
  className,
}: {
  items: readonly string[]
  star: string
  className: string
}) {
  const loop = useMemo(() => [...items, ...items, ...items, ...items], [items])

  return (
    <div className={`ribbon ${className}`} aria-hidden>
      <div className="ribbon-track">
        {loop.map((item, i) => (
          <span className="ribbon-item" key={`${item}-${i}`}>
            {item}
            <img src={star} alt="" width={24} height={24} />
          </span>
        ))}
      </div>
    </div>
  )
}

function Ribbons() {
  const { t } = useLang()
  return (
    <FadeUp delay={0.05} y={24} duration={0.7} contents>
      <div className="ribbon-section">
        <RibbonMarquee
          className="ribbon-black"
          items={t.marquee}
          star={figma.starWhite}
        />
        <RibbonMarquee
          className="ribbon-orange"
          items={t.marquee}
          star={figma.starWhite}
        />
      </div>
    </FadeUp>
  )
}

function Problem() {
  const { t } = useLang()
  return (
    <section className="section" id="problem">
      <FadeUp delay={0} y={24} duration={0.7} contents>
        <p className="section-label">{t.problemLabel}</p>
      </FadeUp>
      <FadeUp delay={0.08} y={28} duration={0.75} contents>
        <h2 className="section-title">
          {t.problemTitleBefore}{" "}
          <span className="accent">{t.problemTitleAccent}</span>
        </h2>
      </FadeUp>
      <div className="problem-grid">
        {t.problemCards.map((card, i) => (
          <FadeUp key={card.title} delay={0.1 + i * 0.1} y={36} duration={0.7} contents>
            <article className="problem-card">
              <div className="problem-card-head">
                <div className="problem-icon">
                  <img src={problemIcons[i]} alt="" width={24} height={24} />
                </div>
                <h3>{card.title}</h3>
              </div>
              <p>{card.body}</p>
            </article>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}

function Concept() {
  const { t } = useLang()
  return (
    <section className="section concept" id="concept">
      <FadeUp delay={0} y={24} duration={0.7} contents>
        <p className="section-label">{t.conceptLabel}</p>
      </FadeUp>
      <FadeUp delay={0.08} y={28} duration={0.75} contents>
        <h2 className="section-title">
          {t.conceptTitle1}
          <br />
          {t.conceptTitle2Before}{" "}
          <span className="accent">{t.conceptTitle2Accent}</span>
        </h2>
      </FadeUp>

      <div className="concept-list">
        {t.conceptPoints.map((point, i) => (
          <FadeUp key={point.n} delay={0.1 + i * 0.1} y={32} duration={0.7} contents>
            <article className="concept-item">
              <span className="concept-num" aria-hidden>
                {point.n}
              </span>
              <div className="concept-copy">
                <h3>{point.title}</h3>
                <p>{point.body}</p>
              </div>
            </article>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}

function About() {
  const { t } = useLang()
  return (
    <section className="section about" id="about">
      <div className="about-wrap">
        <div className="about-grid">
          <FadeUp delay={0.05} y={36} duration={0.8} contents>
            <div className="about-photo">
              <img src={figma.founder} alt="Valentin, fondateur de Gust." width={890} height={832} />
              <img
                className="about-badge"
                src={figma.award}
                alt="Award winning designer since 2020"
                width={88}
                height={91}
              />
            </div>
          </FadeUp>
          <FadeUp delay={0.15} y={28} duration={0.75} contents>
            <div className="about-copy">
              <h2>{t.aboutTitle}</h2>
              <p>{t.aboutBio}</p>
              <ul className="about-timeline">
                {t.aboutExperience.map((row) => (
                  <li key={row.title}>
                    <span>{row.title}</span>
                    <span>{row.period}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

function Stars() {
  const { t } = useLang()
  return (
    <div className="proof-stars" aria-label={t.starsAria}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} aria-hidden>
          ★
        </span>
      ))}
    </div>
  )
}

function ProofCard({ proof }: { proof: Proof }) {
  const dark = proof.tone === "dark"
  return (
    <article className={`proof-card${dark ? " proof-card-dark" : ""}`}>
      <Stars />
      <p className="proof-quote">“{proof.quote}”</p>
      <div className="proof-author">
        <span className="proof-avatar" aria-hidden>
          {proof.initial ?? proof.name.charAt(0)}
        </span>
        <div>
          <strong>{proof.name}</strong>
          <span>{proof.role}</span>
        </div>
      </div>
    </article>
  )
}

function ProofMarquee({
  items,
  reverse = false,
}: {
  items: Proof[]
  reverse?: boolean
}) {
  const loop = useMemo(() => [...items, ...items], [items])
  return (
    <div className={`proof-marquee${reverse ? " proof-marquee-reverse" : ""}`}>
      <div className="proof-track">
        {loop.map((proof, i) => (
          <ProofCard key={`${proof.name}-${i}`} proof={proof} />
        ))}
      </div>
    </div>
  )
}

function Results() {
  const { t } = useLang()
  return (
    <section className="section results" id="results">
      <FadeUp delay={0} y={24} duration={0.7} contents>
        <p className="section-label">{t.resultsLabel}</p>
      </FadeUp>
      <FadeUp delay={0.08} y={28} duration={0.75} contents>
        <h2 className="section-title">
          {t.resultsTitle1}
          <br />
          {t.resultsTitle2Before}{" "}
          <span className="accent">{t.resultsTitle2Accent}</span>
        </h2>
      </FadeUp>

      <FadeUp delay={0.15} y={32} duration={0.8} contents>
        <div className="proofs-shell">
          <ProofMarquee items={proofsRowA} />
          <ProofMarquee items={proofsRowB} reverse />
        </div>
      </FadeUp>
    </section>
  )
}

function Pricing() {
  const { t } = useLang()
  const { currency, setCurrency, audRate } = useCurrency()

  const oldPrice =
    currency === "AUD" ? Math.round(PRICE_EUR.old * audRate) : PRICE_EUR.old
  const nowPrice =
    currency === "AUD" ? Math.round(PRICE_EUR.now * audRate) : PRICE_EUR.now

  return (
    <section className="section pricing" id="pricing">
      <FadeUp delay={0} y={24} duration={0.7} contents>
        <p className="section-label">{t.pricingLabel}</p>
      </FadeUp>
      <FadeUp delay={0.08} y={28} duration={0.75} contents>
        <h2 className="section-title">
          {t.pricingTitle1}
          <br />
          {t.pricingTitle2Before}{" "}
          <span className="accent">{t.pricingTitle2Accent}</span>
        </h2>
      </FadeUp>

      <FadeUp delay={0.12} y={36} duration={0.8} contents>
        <div className="pricing-card">
          <div className="pricing-left">
            <div className="pricing-icon">
              <img src={figma.starWhite} alt="" width={20} height={20} />
            </div>
            <h3>{t.pricingPlan}</h3>
            <p>{t.pricingDesc}</p>
            <div className="pricing-meta">
              <span>{t.pricingDeliveryLabel}</span>
              <strong>{t.pricingDeliveryValue}</strong>
            </div>
          </div>

          <div className="pricing-right">
            <div className="pricing-price-stack">
              <div className="pricing-amounts">
                <span className="pricing-old">
                  {formatPrice(oldPrice, currency)}
                </span>
                <span className="pricing-new">
                  {formatPrice(nowPrice, currency)}
                </span>
              </div>
              <div className="currency-switch" role="group" aria-label={t.currencyAria}>
                <button
                  type="button"
                  className={currency === "EUR" ? "is-active" : undefined}
                  onClick={() => setCurrency("EUR")}
                >
                  EUR
                </button>
                <span aria-hidden>/</span>
                <button
                  type="button"
                  className={currency === "AUD" ? "is-active" : undefined}
                  onClick={() => setCurrency("AUD")}
                >
                  AUD
                </button>
              </div>
            </div>
            <p className="pricing-tag">
              {t.pricingTag}
              {currency === "AUD" ? ` · ${t.currencyNote}` : ""}
            </p>
            <p className="pricing-payment">{t.pricingPayment}</p>
            <ul className="pricing-features">
              {t.pricingFeatures.map((item) => (
                <li key={item}>
                  <span className="pricing-check" aria-hidden>
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <a className="btn-start pricing-cta" href="#contact">
              {t.pricingCta}
              <img src={figma.arrow} alt="" width={24} height={24} />
            </a>
          </div>
        </div>
      </FadeUp>
    </section>
  )
}

function Faq() {
  const { t } = useLang()
  return (
    <section className="section faq" id="faq">
      <FadeUp delay={0} y={24} duration={0.7} contents>
        <p className="section-label">{t.faqLabel}</p>
      </FadeUp>
      <FadeUp delay={0.08} y={28} duration={0.75} contents>
        <h2 className="section-title">
          {t.faqTitleBefore}
          <br />
          <span className="accent">{t.faqTitleAccent}</span>
        </h2>
      </FadeUp>

      <div className="faq-grid">
        {t.faqs.map((item, i) => (
          <FadeUp key={item.q} delay={0.08 + i * 0.06} y={24} duration={0.65} contents>
            <details className="faq-item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}

function Footer() {
  const { t } = useLang()
  const wordmarkRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const el = wordmarkRef.current
    if (!el) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-revealed")
      return
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-revealed")
          io.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <footer className="site-footer" id="contact">
      <FadeUp delay={0.05} y={40} duration={0.85} contents>
        <div className="footer-panel">
          <div className="footer-top">
            <p className="footer-copyright">{t.footerCopyright}</p>
            <nav className="footer-nav" aria-label="Legal">
              {t.footerLinks.map((link) =>
                link.href.startsWith("/#") ? (
                  <a key={link.href} href={link.href}>
                    {link.label}
                  </a>
                ) : (
                  <Link key={link.href} to={link.href}>
                    {link.label}
                  </Link>
                ),
              )}
            </nav>
          </div>
          <p ref={wordmarkRef} className="footer-wordmark">
            <span>GustDesign</span>
          </p>
        </div>
      </FadeUp>
    </footer>
  )
}

function LegalPage() {
  const location = useLocation()
  const { t } = useLang()
  const pageId = location.pathname.replace(/^\/+|\/+$/g, "")
  const block = t.legal.find((item) => item.id === pageId)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pageId])

  if (!block) return <Navigate to="/" replace />

  return (
    <div className="page legal-page">
      <Header />
      <main className="legal-main">
        <Link className="legal-back" to="/">
          ← {t.legalBack}
        </Link>
        <article className="legal-article">
          <h1>{block.title}</h1>
          {block.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </article>
        <nav className="legal-other" aria-label="Legal">
          {t.legal
            .filter((item) => item.id !== block.id)
            .map((item) => (
              <Link key={item.id} to={`/${item.id}`}>
                {item.title}
              </Link>
            ))}
        </nav>
      </main>
    </div>
  )
}

function HomePage() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) return
    const id = location.hash.slice(1)
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    }, 50)
    return () => window.clearTimeout(timer)
  }, [location.hash])

  return (
    <div className="page">
      <Header />
      <Hero />
      <Portfolio />
      <Ribbons />
      <Problem />
      <Concept />
      <About />
      <Results />
      <Pricing />
      <Faq />
      <Footer />
      <StickyCta />
    </div>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/mentions" element={<LegalPage />} />
          <Route path="/cgv" element={<LegalPage />} />
          <Route path="/privacy" element={<LegalPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  )
}

function StickyCta() {
  const { t } = useLang()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById("hero")
    const pricing = document.getElementById("pricing")
    if (!hero || !pricing) return

    let pastHero = false
    let atOrPastPricing = false

    const update = () => setVisible(pastHero && !atOrPastPricing)

    const heroObs = new IntersectionObserver(
      ([entry]) => {
        pastHero = !entry.isIntersecting && entry.boundingClientRect.top < 0
        update()
      },
      { threshold: 0 },
    )

    const pricingObs = new IntersectionObserver(
      ([entry]) => {
        atOrPastPricing =
          entry.isIntersecting || entry.boundingClientRect.top < 0
        update()
      },
      { threshold: 0 },
    )

    heroObs.observe(hero)
    pricingObs.observe(pricing)
    return () => {
      heroObs.disconnect()
      pricingObs.disconnect()
    }
  }, [])

  return (
    <div
      className={`sticky-cta${visible ? " is-visible" : ""}`}
      aria-hidden={!visible}
    >
      <div className="sticky-cta-inner">
        <p className="sticky-cta-label">{t.stickyLabel}</p>
        <div className="sticky-cta-actions">
          <div className="sticky-cta-spots">
            <img src={figma.star} alt="" width={24} height={24} />
            <span>{t.spots}</span>
          </div>
          <a
            className="btn-start sticky-cta-btn"
            href="/#pricing"
            tabIndex={visible ? undefined : -1}
          >
            {t.pricingCta}
            <img src={figma.arrow} alt="" width={24} height={24} />
          </a>
        </div>
      </div>
    </div>
  )
}
