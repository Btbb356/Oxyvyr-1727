import { useState, useEffect, useRef } from "react";
import {
  ArrowRight, Check, Star, ChevronLeft, ChevronRight,
  Instagram, Facebook, Twitter, Menu, X, ShoppingCart,
  ShieldCheck, FlaskConical, Truck, RotateCcw, MapPin,
  TestTube, ClipboardCheck, Microscope, ClipboardList,
  Scale, Stethoscope, Lock,
} from "lucide-react";

// ─── useInView hook ───────────────────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ─── Marquee Bar ─────────────────────────────────────────────────────────────
type MarqueeItem = { Icon: React.ElementType; text: string };
const marqueeItems: MarqueeItem[] = [
  { Icon: ShieldCheck,    text: "Conforme DGCCRF" },
  { Icon: FlaskConical,   text: "Formes brevetées haute absorption" },
  { Icon: Truck,          text: "Livré en 48h" },
  { Icon: RotateCcw,      text: "Satisfait ou remboursé 30 jours" },
  { Icon: MapPin,         text: "Fabriqué en France" },
  { Icon: TestTube,       text: "Sans additifs inutiles" },
  { Icon: ClipboardCheck, text: "Dosages thérapeutiques prouvés" },
  { Icon: Microscope,     text: "Sourcé ANSES & Synadiet" },
];

function MarqueeBanner() {
  const doubled = [...marqueeItems, ...marqueeItems];
  return (
    <div style={{ background: "#1A3F23", overflow: "hidden", padding: "11px 0", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0, paddingRight: 44 }}>
            <item.Icon size={13} color="#7DD9A0" strokeWidth={2.2} />
            <span style={{ color: "rgba(255,255,255,0.82)", fontSize: 12, fontWeight: 500, letterSpacing: "0.04em", whiteSpace: "nowrap" }}>
              {item.text}
            </span>
            <span style={{ color: "rgba(255,255,255,0.18)", fontSize: 14, marginLeft: 6 }}>·</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  // On hero: transparent bg, white text always
  // After hero: white bg, dark text
  const textColor = scrolled ? "#0D1B0F" : "#fff";
  const iconColor = scrolled ? "#0D1B0F" : "#fff";

  return (
    <>
      <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
        <div className="navbar-inner">
          {/* Logo */}
          <a href="#" className="nav-logo">
            <span className="nav-logo-main" style={{ color: scrolled ? "#1A3F23" : "#fff" }}>
              OXY
            </span>
            <span className="nav-logo-accent" style={{ color: scrolled ? "#3D8B5A" : "rgba(255,255,255,0.7)" }}>
              VYR
            </span>
          </a>

          {/* Desktop nav */}
          <div className="nav-links">
            {["Nos produits", "La science", "Blog"].map((l) => (
              <a key={l} href="#" className="nav-link" style={{ color: textColor }}>
                {l}
              </a>
            ))}
            <a href="#diagnostic" className={`nav-cta${scrolled ? "" : " nav-cta-hero"}`}>
              Diagnostic gratuit →
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(o => !o)}
            style={{ color: iconColor }}
            aria-label="Menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu — outside <nav> to avoid clip/overflow issues */}
      {menuOpen && (
        <div className="mobile-menu">
          <a href="#" onClick={() => setMenuOpen(false)}>Nos produits</a>
          <a href="#" onClick={() => setMenuOpen(false)}>La science</a>
          <a href="#" onClick={() => setMenuOpen(false)}>Blog</a>
          <a href="#diagnostic" className="mobile-cta" onClick={() => setMenuOpen(false)}>
            Diagnostic gratuit →
          </a>
        </div>
      )}
    </>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
const products = [
  {
    id: 1,
    name: "Magnésium Bisglycinate",
    tag: "Fatigue & Stress",
    price: "19,90€",
    badge: "Best-seller",
    badgeColor: "#1A3F23",
    badgeTextColor: "#fff",
    cardBg: "#F8F5F0",
    img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&q=85&fit=crop&crop=center",
    shortDesc: "Forme Albion® 300mg — 3× plus absorbé",
    rating: 4.9,
    reviews: 124,
    soldCount: 847,
  },
  {
    id: 2,
    name: "Complexe Mélatonine",
    tag: "Sommeil",
    price: "22,90€",
    badge: "Nouveau",
    badgeColor: "#5B6EBF",
    badgeTextColor: "#fff",
    cardBg: "#F8F5F0",
    img: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=500&q=85&fit=crop&crop=center",
    shortDesc: "Mélatonine + L-Théanine — Sommeil réparateur",
    rating: 4.8,
    reviews: 89,
    soldCount: 512,
  },
  {
    id: 3,
    name: "Vitamine D3+K2",
    tag: "Immunité & Énergie",
    price: "14,90€",
    badge: "Essentiel",
    badgeColor: "#2E6B42",
    badgeTextColor: "#fff",
    cardBg: "#F8F5F0",
    img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&q=85&fit=crop&crop=center",
    shortDesc: "D3 2000 UI + K2 MK-7 — Duo cliniquement prouvé",
    rating: 4.9,
    reviews: 203,
    soldCount: 1204,
  },
  {
    id: 4,
    name: "Pack Trio Essentiel",
    tag: "Programme complet",
    price: "49,90€",
    badge: "-17%",
    badgeColor: "#C14B2A",
    badgeTextColor: "#fff",
    cardBg: "#F8F5F0",
    img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&q=85&fit=crop&crop=center",
    shortDesc: "Les 3 essentiels — économisez 8€",
    rating: 5.0,
    reviews: 67,
    soldCount: 341,
  },
];

function HeroSection() {
  return (
    <section className="hero-section">
      {/* Hero text */}
      <div className="hero-text">
        {/* Social proof pill */}
        <div className="fade-up fade-up-d1" style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
          <div className="hero-proof">
            <div style={{ display: "flex", gap: 2 }}>
              {[...Array(5)].map((_, i) => <Star key={i} size={11} fill="#FFC107" color="#FFC107" />)}
            </div>
            <span style={{ color: "rgba(255,255,255,0.9)", fontSize: 12, fontWeight: 500 }}>
              4,9/5 · 247 avis vérifiés
            </span>
          </div>
        </div>

        <h1 className="hero-h1 fade-up fade-up-d2">
          Votre corps mérite<br />
          <span className="hero-accent">mieux</span> qu'un comprimé<br />générique.
        </h1>

        <p className="hero-sub fade-up fade-up-d3">
          Compléments français formulés avec les formes les plus absorbables,
          dosés aux niveaux thérapeutiques prouvés.
        </p>

        <div className="hero-btns fade-up fade-up-d3">
          <a href="#produits" className="hero-btn-primary">
            Découvrir nos produits <ArrowRight size={16} />
          </a>
          <a href="#diagnostic" className="hero-btn-secondary">
            Faire le diagnostic
          </a>
        </div>
      </div>

      {/* Product carousel — overflows hero bottom */}
      <div className="hero-carousel-wrap">
        <div className="hero-carousel" id="produits">
          {products.map((p) => (
            <a key={p.id} href={p.id === 1 ? "/produit/magnesium" : p.id === 2 ? "/produit/melatonine" : p.id === 3 ? "/produit/vitamine-d3" : "/produit/pack-trio"} className="hero-card-lift" style={{ textDecoration: "none" }}>
              <div className="hero-card" style={{ background: p.cardBg }}>
                <div className="hero-card-img-wrap">
                  <img src={p.img} alt={p.name} className="hero-card-img" />
                  <span
                    className="hero-card-badge"
                    style={{ background: p.badgeColor, color: p.badgeTextColor }}
                  >
                    {p.badge}
                  </span>
                </div>
                <div className="hero-card-body">
                  {/* Rating row */}
                  <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 6 }}>
                    <div style={{ display: "flex", gap: 1.5 }}>
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={10} fill={i < Math.floor(p.rating) ? "#FFC107" : "none"} color="#FFC107" strokeWidth={1.5} />
                      ))}
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 700, color: "#1A3F23" }}>{p.rating}</span>
                    <span style={{ fontSize: 10, color: "#6B7B6E" }}>({p.reviews})</span>
                  </div>
                  <div className="hero-card-tag">{p.tag}</div>
                  <div className="hero-card-name">{p.name}</div>
                  <div className="hero-card-desc">{p.shortDesc}</div>
                  <div style={{ fontSize: 10, color: "#3D8B5A", fontWeight: 600, marginBottom: 10 }}>
                    ✓ {p.soldCount.toLocaleString("fr-FR")} achetés ce mois
                  </div>
                  <div className="hero-card-footer">
                    <span className="hero-card-price">{p.price}</span>
                    <div className="hero-card-btn">
                      <ShoppingCart size={14} />
                    </div>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Product Detail Section ───────────────────────────────────────────────────
function ProductDetailSection({
  tag, headline, accentWord, subtext, features, ctaLabel, price,
  imgSrc, imgAlt, imageRight = false, bgColor = "#FFFFFF", badge, badgeColor,
  rating = 4.9, reviewCount = 124, href = "#",
}: {
  tag: string; headline: string; accentWord?: string; subtext: string;
  features: string[]; ctaLabel: string; price: string;
  imgSrc: string; imgAlt: string; imageRight?: boolean;
  bgColor?: string; badge?: string; badgeColor?: string;
  rating?: number; reviewCount?: number; href?: string;
}) {
  const { ref, inView } = useInView();
  const parts = accentWord ? headline.split(accentWord) : [headline, ""];

  return (
    <section className="section" style={{ background: bgColor }}>
      <div className="container">
        <div
          ref={ref}
          className={`product-grid${imageRight ? " reverse" : ""}${inView ? " is-visible" : ""}`}
        >
          {/* Image */}
          <div className="product-image-wrap">
            <img src={imgSrc} alt={imgAlt} />
            {badge && (
              <div className="product-badge" style={{ background: badgeColor || "#1A3F23" }}>
                {badge}
              </div>
            )}
            <div className="product-price-tag">
              <div style={{ fontSize: 11, color: "#6B7B6E", fontWeight: 500, marginBottom: 3 }}>À partir de</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#1A3F23", letterSpacing: "-0.02em" }}>{price}</div>
              <div style={{ fontSize: 10, color: "#6B7B6E", marginTop: 2 }}>livraison offerte dès 40€</div>
            </div>
          </div>

          {/* Copy */}
          <div className="product-copy">
            <div
              className="pill-tag"
              style={{ background: bgColor === "#FFFFFF" ? "#F0F4F0" : "#FFFFFF", color: "#2E6B42" }}
            >
              {tag.toUpperCase()}
            </div>

            {/* Rating inline */}
            <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 14 }}>
              <div style={{ display: "flex", gap: 2 }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={13} fill={i < Math.floor(rating) ? "#FFC107" : "none"} color="#FFC107" strokeWidth={1.5} />
                ))}
              </div>
              <span style={{ fontSize: 13, fontWeight: 700, color: "#0D1B0F" }}>{rating}</span>
              <span style={{ fontSize: 12, color: "#6B7B6E" }}>({reviewCount} avis)</span>
            </div>

            <h2 className="product-h2">
              {parts[0]}
              {accentWord && <span className="product-accent">{accentWord}</span>}
              {parts[1]}
            </h2>
            <p className="product-sub">{subtext}</p>
            <div style={{ marginBottom: 8 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#0D1B0F", letterSpacing: "0.04em", marginBottom: 14 }}>
                CE QUI EST INCLUS :
              </div>
              <div className="features-grid">
                {features.map((f, i) => (
                  <div key={i} className="feature-item">
                    <div className="check-dot">
                      <Check size={10} color="#2E6B42" strokeWidth={3} />
                    </div>
                    <span style={{ fontSize: 13, color: "#0D1B0F", lineHeight: 1.4 }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="product-btns">
              <div style={{ display: "flex", flexDirection: "column", gap: 8, width: "100%" }}>
                <a href={href} className="btn-primary" style={{ textDecoration: "none" }}>{ctaLabel} <ArrowRight size={15} /></a>
                <div style={{ display: "flex", alignItems: "center", gap: 14, paddingLeft: 4 }}>
                  <span style={{ fontSize: 11, color: "#6B7B6E", display: "flex", alignItems: "center", gap: 4 }}>
                    <Truck size={11} color="#3D8B5A" /> Livraison offerte dès 40€
                  </span>
                  <span style={{ fontSize: 11, color: "#6B7B6E", display: "flex", alignItems: "center", gap: 4 }}>
                    <RotateCcw size={11} color="#3D8B5A" /> Satisfait ou remboursé 30j
                  </span>
                </div>
              </div>
              <button className="btn-outline">En savoir plus</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Science Section ──────────────────────────────────────────────────────────
const scienceStats = [
  { number: "80%", label: "des Français carencés en vitamine D en hiver", source: "ANSES 2023" },
  { number: "3×", label: "meilleure absorption magnésium bisglycinate vs oxyde", source: "Albion® 2019" },
  { number: "46%", label: "des Français souffrent de troubles du sommeil", source: "Inserm 2024" },
  { number: "73%", label: "ne couvrent pas leurs besoins en magnésium", source: "Synadiet 2022" },
];

type Pillar = { Icon: React.ElementType; title: string; desc: string };
const qualityPillars: Pillar[] = [
  { Icon: Microscope,    title: "Formes brevetées",        desc: "Albion® bisglycinate pour le magnésium. Absorption prouvée supérieure." },
  { Icon: ClipboardList, title: "Liste INCI minimale",     desc: "Aucun additif inutile. Vous savez exactement ce que vous avalez." },
  { Icon: Scale,         title: "Dosages thérapeutiques",  desc: "Aux niveaux utilisés dans les études cliniques. Pas symboliques." },
  { Icon: Stethoscope,   title: "Formulé avec des médecins", desc: "Chaque formule est co-développée avec des médecins nutritionnistes." },
];

function ScienceSection() {
  const { ref, inView } = useInView();
  return (
    <section className="section" style={{ background: "#FFFFFF" }}>
      <div className="container">
        <div ref={ref} className={`reveal${inView ? " is-visible" : ""}`} style={{ textAlign: "center", marginBottom: 48 }}>
          <div className="pill-tag" style={{ background: "#F0F4F0", color: "#2E6B42" }}>
            LA SCIENCE, PAS LE MARKETING
          </div>
          <h2 style={{ fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 900, letterSpacing: "-0.035em", lineHeight: 1.08, color: "#0D1B0F", marginBottom: 14 }}>
            Des chiffres sourcés.<br /><span style={{ color: "#3D8B5A" }}>Pas des slogans.</span>
          </h2>
          <p style={{ color: "#6B7B6E", fontSize: 16, maxWidth: 480, margin: "0 auto" }}>
            Chaque affirmation est étayée par des études publiées.
            Nous citons nos sources parce que vous méritez la vérité.
          </p>
        </div>

        <div className="stats-grid">
          {scienceStats.map((s, i) => (
            <div
              key={i}
              className={`stat-card reveal reveal-delay-${i + 1}${inView ? " is-visible" : ""}`}
              style={{ background: "#F5F7F5", borderRadius: 18, padding: "24px 20px" }}
            >
              <div style={{ fontSize: "clamp(32px, 6vw, 48px)", fontWeight: 900, color: "#1A3F23", letterSpacing: "-0.03em", lineHeight: 1, marginBottom: 10 }}>
                {s.number}
              </div>
              <p style={{ fontSize: 13, color: "#0D1B0F", lineHeight: 1.5, marginBottom: 14 }}>{s.label}</p>
              <div style={{ paddingTop: 10, borderTop: "1px solid #E2EAE3", color: "#6B7B6E", fontSize: 10, fontWeight: 600, letterSpacing: "0.04em" }}>
                SOURCE : {s.source}
              </div>
            </div>
          ))}
        </div>

        <div className="science-pillars">
          {qualityPillars.map((p, i) => (
            <div key={i}>
              <div style={{ marginBottom: 12, width: 40, height: 40, borderRadius: 10, background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <p.Icon size={18} color="#7DD9A0" strokeWidth={1.8} />
              </div>
              <div style={{ color: "#FFFFFF", fontWeight: 700, fontSize: 15, marginBottom: 6 }}>{p.title}</div>
              <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, lineHeight: 1.55 }}>{p.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Diagnostic CTA ───────────────────────────────────────────────────────────
function DiagnosticSection() {
  const steps = [
    { label: "Décrivez vos symptômes", sub: "8 questions ciblées", icon: ClipboardList },
    { label: "Analysez votre profil", sub: "Carences identifiées", icon: Microscope },
    { label: "Recevez votre protocole", sub: "Produits & dosages personnalisés", icon: Stethoscope },
  ];
  const { ref, inView } = useInView();
  return (
    <section id="diagnostic" className="section-sm" style={{ background: "#F0F4F0" }}>
      <div className="container">
        <div ref={ref} className={`diag-card reveal${inView ? " is-visible" : ""}`}>
          {/* Left: text + CTA */}
          <div style={{ flex: "1 1 0" }}>
            <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", marginBottom: 12 }}>
              DIAGNOSTIC PERSONNALISÉ — GRATUIT
            </div>
            <h2 style={{ color: "#fff", fontSize: "clamp(24px, 4vw, 40px)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 14 }}>
              Quelle est votre vraie <span style={{ color: "#7DD9A0" }}>carence ?</span>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.62)", fontSize: 15, lineHeight: 1.65, marginBottom: 28, maxWidth: 380 }}>
              3 minutes. 8 questions. Un protocole personnalisé basé sur vos symptômes réels — pas un algorithme de vente.
            </p>
            <button
              className="btn-primary"
              style={{ background: "#fff", color: "#1A3F23" }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "#F0F4F0"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "#fff"; }}
            >
              Démarrer le diagnostic gratuit <ArrowRight size={15} />
            </button>
          </div>

          {/* Right: visual steps */}
          <div style={{ flex: "1 1 0", display: "flex", flexDirection: "column", gap: 0 }}>
            {steps.map((step, i) => (
              <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start", position: "relative", paddingBottom: i < steps.length - 1 ? 24 : 0 }}>
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div style={{ position: "absolute", left: 20, top: 42, width: 1, height: "calc(100% - 18px)", background: "rgba(125,217,160,0.25)" }} />
                )}
                {/* Icon bubble */}
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: "rgba(125,217,160,0.15)", border: "1px solid rgba(125,217,160,0.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, zIndex: 1 }}>
                  <step.icon size={17} color="#7DD9A0" strokeWidth={1.8} />
                </div>
                <div>
                  <div style={{ color: "#fff", fontSize: 14, fontWeight: 700, marginBottom: 3, lineHeight: 1.3 }}>
                    {step.label}
                  </div>
                  <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 12 }}>{step.sub}</div>
                </div>
              </div>
            ))}

            {/* Mock result preview */}
            <div style={{ marginTop: 28, background: "rgba(255,255,255,0.07)", borderRadius: 14, padding: "16px 18px", border: "1px solid rgba(125,217,160,0.2)" }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em", marginBottom: 10 }}>EXEMPLE DE RÉSULTAT</div>
              {[
                { label: "Magnésium", level: 72, color: "#7DD9A0" },
                { label: "Vitamine D", level: 38, color: "#F5C842" },
                { label: "Sommeil", level: 55, color: "#8B8FBF" },
              ].map((item) => (
                <div key={item.label} style={{ marginBottom: 8 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", fontWeight: 500 }}>{item.label}</span>
                    <span style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>{item.level}%</span>
                  </div>
                  <div style={{ height: 5, background: "rgba(255,255,255,0.1)", borderRadius: 100, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${item.level}%`, background: item.color, borderRadius: 100 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Reviews ──────────────────────────────────────────────────────────────────
const reviews = [
  { name: "Marie-Claire D.", loc: "Lyon", stars: 5, product: "Magnésium", text: "3 semaines après avoir commencé le magnésium bisglycinate, j'ai arrêté mon café du soir. Je ne pensais pas que ça pouvait faire une telle différence.", date: "Il y a 2 semaines" },
  { name: "Thomas R.", loc: "Paris", stars: 5, product: "Mélatonine", text: "Le complexe mélatonine est une révélation. Je m'endors en 15 min au lieu d'une heure, et je me réveille vraiment reposé. Produit honnête, sans bullshit.", date: "Il y a 1 mois" },
  { name: "Sophie M.", loc: "Bordeaux", stars: 5, product: "Vitamine D3+K2", text: "Enfin une marque française qui explique pourquoi et comment. La transparence sur les sources scientifiques, c'est exactement ce qu'on attendait.", date: "Il y a 3 semaines" },
  { name: "Antoine B.", loc: "Marseille", stars: 5, product: "Vitamine D3+K2", text: "Sceptique au départ, mais les arguments m'ont convaincu. Après 6 semaines avec la D3+K2, mes bilans montrent une vraie amélioration.", date: "Il y a 2 mois" },
  { name: "Laure V.", loc: "Nantes", stars: 5, product: "Magnésium", text: "Le service client répond en 2h avec de vraies réponses. Et les produits fonctionnent. Pour une fois que le premium est justifié.", date: "Il y a 1 semaine" },
  { name: "Greg P.", loc: "Strasbourg", stars: 5, product: "Mélatonine", text: "J'étais prêt à abandonner. Wow. Je paierais 10× plus si il le fallait. Les nuits sans réveil à 3h du matin, c'est magique.", date: "Il y a 3 semaines" },
];

function ReviewsSection() {
  const [idx, setIdx] = useState(0);
  const [perPage, setPerPage] = useState(3);
  const { ref, inView } = useInView();

  useEffect(() => {
    const update = () => setPerPage(window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const pages = Math.ceil(reviews.length / perPage);
  const safeIdx = Math.min(idx, pages - 1);
  const visible = reviews.slice(safeIdx * perPage, safeIdx * perPage + perPage);

  return (
    <section className="section" style={{ background: "#F5F7F5" }}>
      <div className="container">
        <div ref={ref} className={`reveal${inView ? " is-visible" : ""}`}>
          <div className="reviews-header">
            <div>
              <div className="pill-tag" style={{ background: "#fff", color: "#2E6B42" }}>AVIS CLIENTS</div>
              <h2 style={{ fontSize: "clamp(28px, 5vw, 44px)", fontWeight: 900, letterSpacing: "-0.035em", lineHeight: 1.08, color: "#0D1B0F" }}>
                Ils ont repris<br /><span style={{ color: "#3D8B5A" }}>le contrôle.</span>
              </h2>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                onClick={() => setIdx(Math.max(0, safeIdx - 1))}
                disabled={safeIdx === 0}
                style={{ width: 40, height: 40, borderRadius: "50%", border: "1.5px solid #E2EAE3", background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", opacity: safeIdx === 0 ? 0.4 : 1 }}
              >
                <ChevronLeft size={17} />
              </button>
              <button
                onClick={() => setIdx(Math.min(pages - 1, safeIdx + 1))}
                disabled={safeIdx >= pages - 1}
                style={{ width: 40, height: 40, borderRadius: "50%", border: "1.5px solid #E2EAE3", background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", opacity: safeIdx >= pages - 1 ? 0.4 : 1 }}
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>

          <div className="reviews-grid">
            {visible.map((r, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: 18, padding: "24px", border: "1px solid #E2EAE3" }}>
                <div style={{ display: "flex", gap: 3, marginBottom: 14 }}>
                  {[...Array(r.stars)].map((_, j) => <Star key={j} size={13} fill="#FFC107" color="#FFC107" />)}
                </div>
                <p style={{ fontSize: 14, color: "#0D1B0F", lineHeight: 1.65, marginBottom: 18 }}>"{r.text}"</p>
                <div style={{ paddingTop: 14, borderTop: "1px solid #F0F4F0", display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 12 }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#0D1B0F" }}>{r.name}</div>
                    <div style={{ fontSize: 11, color: "#6B7B6E" }}>{r.loc} · {r.date}</div>
                  </div>
                  <div style={{ background: "#F0F4F0", borderRadius: 100, padding: "3px 10px", fontSize: 11, fontWeight: 600, color: "#2E6B42", whiteSpace: "nowrap" }}>
                    {r.product}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Rating strip */}
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: 12, marginTop: 32, padding: "20px 24px", background: "#fff", borderRadius: 14, border: "1px solid #E2EAE3" }}>
            <div style={{ display: "flex", gap: 4 }}>
              {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="#FFC107" color="#FFC107" />)}
            </div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#0D1B0F" }}>4,9 / 5</div>
            <div style={{ color: "#6B7B6E", fontSize: 14 }}>
              basé sur <strong style={{ color: "#0D1B0F" }}>247 avis vérifiés</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Blog ─────────────────────────────────────────────────────────────────────
const blogPosts = [
  {
    tag: "Micronutrition",
    title: "Pourquoi votre magnésium ne fonctionne pas",
    excerpt: "L'oxyde de magnésium représente 80% des compléments vendus. Son taux d'absorption ? Moins de 4%. Comprendre les formes pour choisir intelligemment.",
    read: "5 min",
    date: "14 mai 2025",
    illustration: "/blog-magnesium.png",
    illustrationBg: "#EEF5EF",
  },
  {
    tag: "Sommeil",
    title: "L'épidémie silencieuse : pourquoi 46% des Français dorment mal",
    excerpt: "La carence en magnésium et le dérèglement de la mélatonine jouent un rôle souvent ignoré dans la qualité du sommeil.",
    read: "7 min",
    date: "7 mai 2025",
    illustration: "/blog-sommeil.png",
    illustrationBg: "#EEEEF8",
  },
  {
    tag: "Vitamine D",
    title: "Soleil, latitude et carence : la vérité sur la vitamine D en France",
    excerpt: "À la latitude de Paris, votre peau ne peut synthétiser de vitamine D que 4 mois par an. Ce que ça change pour votre santé.",
    read: "6 min",
    date: "28 avril 2025",
    illustration: "/blog-vitamined.png",
    illustrationBg: "#F5F0E8",
  },
];

function BlogSection() {
  const { ref, inView } = useInView();
  return (
    <section className="section" style={{ background: "#FFFFFF" }}>
      <div className="container">
        <div ref={ref} className={`reveal${inView ? " is-visible" : ""}`}>
          <div className="blog-header">
            <div>
              <div className="pill-tag" style={{ background: "#F0F4F0", color: "#2E6B42" }}>LE BLOG OXYVYR</div>
              <h2 style={{ fontSize: "clamp(28px, 5vw, 44px)", fontWeight: 900, letterSpacing: "-0.035em", lineHeight: 1.08, color: "#0D1B0F" }}>
                La science,<br /><span style={{ color: "#3D8B5A" }}>expliquée honnêtement.</span>
              </h2>
            </div>
            <a href="#" style={{ color: "#1A3F23", fontWeight: 600, fontSize: 14, textDecoration: "none", display: "flex", alignItems: "center", gap: 6 }}>
              Tous les articles <ArrowRight size={15} />
            </a>
          </div>

          <div className="blog-grid">
            {blogPosts.map((p, i) => (
              <a key={i} href="#" className="blog-card"
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-5px)"; (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 20px 48px rgba(0,0,0,0.1)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.transform = ""; (e.currentTarget as HTMLAnchorElement).style.boxShadow = ""; }}
              >
                <div style={{ height: 160, background: p.illustrationBg, overflow: "hidden", position: "relative" }}>
                  <img
                    src={p.illustration}
                    alt={p.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>
                <div style={{ padding: "20px 20px 18px" }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 10 }}>
                    <span style={{ background: "#F0F4F0", color: "#2E6B42", fontSize: 10, fontWeight: 700, padding: "3px 9px", borderRadius: 100, letterSpacing: "0.04em" }}>
                      {p.tag.toUpperCase()}
                    </span>
                    <span style={{ color: "#6B7B6E", fontSize: 11 }}>{p.read} de lecture</span>
                  </div>
                  <h3 style={{ fontSize: 15, fontWeight: 700, color: "#0D1B0F", lineHeight: 1.4, marginBottom: 8 }}>{p.title}</h3>
                  <p style={{ fontSize: 12, color: "#6B7B6E", lineHeight: 1.6, marginBottom: 14 }}>{p.excerpt}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 11, color: "#6B7B6E" }}>{p.date}</span>
                    <span style={{ color: "#2E6B42", fontSize: 12, fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
                      Lire <ArrowRight size={12} />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Newsletter ───────────────────────────────────────────────────────────────
function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const { ref, inView } = useInView();

  return (
    <section className="section-sm" style={{ background: "#F0F4F0" }}>
      <div ref={ref} className={`reveal${inView ? " is-visible" : ""}`} style={{ maxWidth: 600, margin: "0 auto", padding: "0 20px", textAlign: "center" }}>
        <div className="pill-tag" style={{ background: "#E8F5EC", color: "#2E6B42" }}>NEWSLETTER</div>
        <h2 style={{ fontSize: "clamp(24px, 5vw, 38px)", fontWeight: 900, letterSpacing: "-0.03em", color: "#0D1B0F", marginBottom: 12 }}>
          -10% sur votre<br />première commande
        </h2>
        <p style={{ color: "#6B7B6E", fontSize: 15, lineHeight: 1.6, marginBottom: 32 }}>
          + des contenus exclusifs sur la micronutrition. Pas de spam. Jamais.
        </p>

        {done ? (
          <div style={{ background: "#E8F5EC", borderRadius: 14, padding: "20px 24px", display: "flex", alignItems: "center", gap: 12, justifyContent: "center" }}>
            <Check size={22} color="#2E6B42" strokeWidth={2.5} />
            <div style={{ textAlign: "left" }}>
              <div style={{ fontWeight: 700, color: "#1A3F23", marginBottom: 3 }}>Bienvenue dans la communauté OXYVYR</div>
              <div style={{ color: "#6B7B6E", fontSize: 13 }}>Votre code -10% arrive dans votre boîte mail.</div>
            </div>
          </div>
        ) : (
          <form onSubmit={e => { e.preventDefault(); if (email) setDone(true); }} className="newsletter-form">
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="votre@email.fr" required className="newsletter-input" />
            <button type="submit" className="newsletter-submit">Recevoir mon code</button>
          </form>
        )}
        <p style={{ color: "#6B7B6E", fontSize: 11, marginTop: 14 }}>
          Désinscription en 1 clic. Politique de confidentialité.
        </p>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
const footerCols = [
  { title: "PRODUITS", links: ["Magnésium Bisglycinate", "Complexe Mélatonine", "Vitamine D3+K2", "Pack Trio", "Diagnostic gratuit"] },
  { title: "ENTREPRISE", links: ["Notre mission", "La science", "Blog", "Presse", "Contact"] },
  { title: "LÉGAL", links: ["Mentions légales", "CGV", "Confidentialité", "Cookies", "Remboursement"] },
];

function Footer() {
  return (
    <footer style={{ background: "#0D1B0F", padding: "56px 0 28px" }}>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div style={{ fontWeight: 800, fontSize: 20, letterSpacing: "-0.02em", color: "#fff", marginBottom: 14 }}>
              OXY<span style={{ color: "#5BA872" }}>VYR</span>
            </div>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, lineHeight: 1.7, marginBottom: 20, maxWidth: 260 }}>
              Compléments alimentaires premium formulés en France. Formes brevetées. Transparence totale.
            </p>
            <div style={{ display: "flex", gap: 8 }}>
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" style={{ width: 34, height: 34, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,0.5)", textDecoration: "none" }}>
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>
          {footerCols.map((col) => (
            <div key={col.title}>
              <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", marginBottom: 16 }}>{col.title}</div>
              {col.links.map((l) => (
                <a key={l} href="#" style={{ display: "block", color: "rgba(255,255,255,0.6)", fontSize: 13, marginBottom: 9, textDecoration: "none" }}>{l}</a>
              ))}
            </div>
          ))}
        </div>
        <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 10, lineHeight: 1.7, maxWidth: 900, marginBottom: 20 }}>
          <strong style={{ color: "rgba(255,255,255,0.4)" }}>Avertissement :</strong> Les compléments alimentaires OXYVYR ne sont pas des médicaments et ne peuvent se substituer à un traitement médical. Consultez votre médecin avant toute supplémentation. Conforme à la directive 2002/46/CE et au décret n°2006-352.
        </p>
        <div className="footer-bottom">
          <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 11 }}>© 2025 OXYVYR SAS — Tous droits réservés — SIRET : 123 456 789 00012</p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            {([{ Icon: Lock, text: "Paiement sécurisé SSL" }, { Icon: MapPin, text: "Fabriqué en France" }] as { Icon: React.ElementType; text: string }[]).map((item) => (
              <div key={item.text} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <item.Icon size={12} color="rgba(255,255,255,0.35)" strokeWidth={2} />
                <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 11 }}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Index() {
  return (
    <div style={{ background: "#FFFFFF", overflowX: "hidden" }}>
      <Navbar />
      <HeroSection />
      <MarqueeBanner />

      <ProductDetailSection
        tag="Fatigue chronique"
        headline="L'anti-fatigue fondamental. "
        accentWord="Résultats"
        subtext="Vous buvez 3 cafés par jour juste pour fonctionner ? Ce n'est pas de la fatigue normale. C'est une carence. Le magnésium bisglycinate avec la forme la plus absorbable pour recharger vos cellules en profondeur."
        features={["Absorption 3× supérieure vs oxyde", "Forme brevetée Albion®", "300mg — dose thérapeutique", "Soutien système nerveux prouvé", "Réduit la fatigue et l'irritabilité", "Sans additifs inutiles"]}
        ctaLabel="Commander — 19,90€"
        price="19,90€"
        imgSrc="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=85&fit=crop"
        imgAlt="Femme énergique"
        badge="Best-seller"
        badgeColor="#1A3F23"
        bgColor="#FFFFFF"
        rating={4.9}
        reviewCount={124}
        href="/produit/magnesium"
      />

      <ProductDetailSection
        tag="Sommeil dégradé"
        headline="46% des Français dorment mal. Votre matelas n'est pas "
        accentWord="le problème."
        subtext="Le complexe mélatonine à libération progressive associé à la L-Théanine et au magnésium. La formule complète pour un sommeil vraiment réparateur."
        features={["Mélatonine 1,9mg libération lente", "L-Théanine 100mg calme mental", "Endormissement facilité", "Réveil sans somnolence", "Sans accoutumance", "2 mois de traitement"]}
        ctaLabel="Commander — 22,90€"
        price="22,90€"
        imgSrc="https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=800&q=85&fit=crop"
        imgAlt="Sommeil réparateur"
        badge="Nouveau"
        badgeColor="#5B6EBF"
        bgColor="#F5F7F5"
        imageRight
        rating={4.8}
        reviewCount={89}
        href="/produit/melatonine"
      />

      <ProductDetailSection
        tag="Immunité & énergie"
        headline="80% des Français carencés. Le duo qui change "
        accentWord="tout."
        subtext="La vitamine D3+K2 : le duo indispensable pour fixer le calcium là où il doit aller. Immunité, ossature, énergie cellulaire. 1 gélule par jour suffit."
        features={["D3 2000 UI + K2 MK-7 100mcg", "Synergie D3/K2 cliniquement prouvée", "Huile de coco MCT pour absorption", "1 gélule par jour seulement", "3 mois de traitement", "Forme la plus biodisponible"]}
        ctaLabel="Commander — 14,90€"
        price="14,90€"
        imgSrc="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=85&fit=crop"
        imgAlt="Vitalité vitamine D"
        badge="Essentiel"
        badgeColor="#2E6B42"
        bgColor="#FFFFFF"
        rating={4.9}
        reviewCount={203}
        href="/produit/vitamine-d3"
      />

      <ScienceSection />
      <DiagnosticSection />
      <ReviewsSection />
      <BlogSection />
      <NewsletterSection />
      <Footer />
    </div>
  );
}
