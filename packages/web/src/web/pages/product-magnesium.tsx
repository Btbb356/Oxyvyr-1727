import { useState, useEffect, useRef } from "react";
import {
  Star, Check, ChevronLeft, ChevronRight, ShoppingCart,
  Truck, RotateCcw, ZoomIn, ChevronDown, ChevronUp,
  Menu, X, Microscope, TestTube, ClipboardList,
  ThumbsUp, Minus, Plus, Lock, MapPin, Package,
} from "lucide-react";

function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ─── Navbar ──────────────────────────────────────────────────────────────────
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: "#fff", borderBottom: "1px solid #E2EAE3",
        boxShadow: "0 2px 16px rgba(0,0,0,0.05)",
      }}>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          height: 60, padding: "0 16px", maxWidth: 1200, margin: "0 auto",
        }}>
          <a href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center" }}>
            <span style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 900, fontSize: 20, color: "#1A3F23", letterSpacing: "-0.03em" }}>OXY</span>
            <span style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 900, fontSize: 20, color: "#3D8B5A", letterSpacing: "-0.03em" }}>VYR</span>
          </a>
          {/* Desktop links */}
          <div className="nav-links">
            {["Nos produits", "La science", "Blog"].map(l => (
              <a key={l} href="/" style={{ fontSize: 14, fontWeight: 500, color: "#0D1B0F", textDecoration: "none", opacity: 0.75 }}>{l}</a>
            ))}
            <a href="/#diagnostic" className="nav-cta">Diagnostic gratuit →</a>
          </div>
          {/* Mobile burger */}
          <button className="mobile-menu-btn" onClick={() => setMenuOpen(o => !o)} style={{ color: "#0D1B0F" }} aria-label="Menu" aria-expanded={menuOpen}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu — outside <nav> to avoid clip/overflow issues */}
      {menuOpen && (
        <div className="mobile-menu">
          <a href="/" onClick={() => setMenuOpen(false)}>Nos produits</a>
          <a href="/" onClick={() => setMenuOpen(false)}>La science</a>
          <a href="/" onClick={() => setMenuOpen(false)}>Blog</a>
          <a href="/#diagnostic" className="mobile-cta" onClick={() => setMenuOpen(false)}>Diagnostic gratuit →</a>
        </div>
      )}
    </>
  );
}

// ─── Image gallery ────────────────────────────────────────────────────────────
const productImages = [
  { src: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=90&fit=crop&crop=center", alt: "Packaging face avant", label: "Packaging" },
  { src: "https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?w=800&q=85&fit=crop&crop=center", alt: "Ingrédients naturels", label: "Ingrédients" },
  { src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=85&fit=crop&crop=center", alt: "Mise en situation", label: "Lifestyle" },
  { src: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=800&q=85&fit=crop&crop=center", alt: "Gros plan étiquette", label: "Étiquette" },
  { src: "https://images.unsplash.com/photo-1576671081803-f9c5ec7da0e6?w=800&q=85&fit=crop&crop=center", alt: "Comment ça marche", label: "Infographie" },
];

function ImageGallery() {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  return (
    <div style={{ width: "100%" }}>
      {/* Main image */}
      <div
        style={{ position: "relative", borderRadius: 16, overflow: "hidden", background: "#F5F7F5", aspectRatio: "1/1", cursor: "zoom-in", marginBottom: 10 }}
        onClick={() => setZoomed(true)}
      >
        <img src={productImages[active].src} alt={productImages[active].alt}
          style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s cubic-bezier(.16,1,.3,1)", display: "block" }} />
        {/* Badge */}
        <div style={{ position: "absolute", top: 12, left: 12, background: "#1A3F23", color: "#fff", fontSize: 11, fontWeight: 700, padding: "5px 12px", borderRadius: 100, letterSpacing: "0.03em" }}>
          Best-seller ✦
        </div>
        {/* Zoom hint */}
        <div style={{ position: "absolute", bottom: 12, right: 12, background: "rgba(0,0,0,0.45)", color: "#fff", borderRadius: 100, padding: "5px 10px", fontSize: 11, display: "flex", alignItems: "center", gap: 5, pointerEvents: "none" }}>
          <ZoomIn size={12} /> Agrandir
        </div>
        {/* Arrows */}
        {active > 0 && (
          <button onClick={(e) => { e.stopPropagation(); setActive(active - 1); }}
            style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", background: "rgba(255,255,255,0.9)", border: "none", borderRadius: "50%", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,0.12)" }}>
            <ChevronLeft size={16} />
          </button>
        )}
        {active < productImages.length - 1 && (
          <button onClick={(e) => { e.stopPropagation(); setActive(active + 1); }}
            style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "rgba(255,255,255,0.9)", border: "none", borderRadius: "50%", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,0.12)" }}>
            <ChevronRight size={16} />
          </button>
        )}
        {/* Dots indicator mobile */}
        <div style={{ position: "absolute", bottom: 12, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 5 }}>
          {productImages.map((_, i) => (
            <button key={i} onClick={(e) => { e.stopPropagation(); setActive(i); }}
              style={{ width: i === active ? 20 : 6, height: 6, borderRadius: 100, background: i === active ? "#fff" : "rgba(255,255,255,0.5)", border: "none", cursor: "pointer", padding: 0, transition: "width 0.3s, background 0.3s" }} />
          ))}
        </div>
      </div>

      {/* Thumbnails — hidden on mobile via CSS, shown on desktop */}
      <div className="pdp-thumbs-row">
        {productImages.map((img, i) => (
          <button key={i} onClick={() => setActive(i)}
            style={{ flex: "0 0 auto", width: 64, height: 64, borderRadius: 10, overflow: "hidden", border: `2px solid ${i === active ? "#1A3F23" : "transparent"}`, cursor: "pointer", padding: 0, background: "#F5F7F5", transition: "border-color 0.2s" }}>
            <img src={img.src} alt={img.label} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </button>
        ))}
      </div>

      {/* Zoom overlay */}
      {zoomed && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}
          onClick={() => setZoomed(false)}>
          <button onClick={() => setZoomed(false)}
            style={{ position: "absolute", top: 16, right: 16, background: "rgba(255,255,255,0.15)", border: "none", borderRadius: "50%", width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", cursor: "pointer" }}>
            <X size={20} />
          </button>
          <img src={productImages[active].src} alt={productImages[active].alt}
            style={{ maxWidth: "90vw", maxHeight: "85vh", borderRadius: 12, objectFit: "contain" }}
            onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
}

// ─── Purchase box ─────────────────────────────────────────────────────────────
type Mode = "once" | "bundle2" | "bundle3" | "subscribe";

const UNIT_PRICE = 19.90;
const BUNDLE2_PRICE = +(UNIT_PRICE * 2 * 0.95).toFixed(2); // −5% → 37,81€
const BUNDLE3_PRICE = +(UNIT_PRICE * 3 * 0.90).toFixed(2); // −10% → 53,73€
const SUB_PRICE = +(UNIT_PRICE * 0.85).toFixed(2);          // −15% → 16,92€

function fmt(n: number) { return n.toFixed(2).replace(".", ","); }

function PurchaseBox() {
  const [mode, setMode] = useState<Mode>("once");
  const [added, setAdded] = useState(false);

  const handleAdd = () => { setAdded(true); setTimeout(() => setAdded(false), 2200); };

  const displayPrice =
    mode === "once" ? UNIT_PRICE :
    mode === "bundle2" ? BUNDLE2_PRICE :
    mode === "bundle3" ? BUNDLE3_PRICE :
    SUB_PRICE;

  const ctaLabel =
    mode === "once" ? `Ajouter au panier — ${fmt(UNIT_PRICE)}€` :
    mode === "bundle2" ? `Commander ×2 — ${fmt(BUNDLE2_PRICE)}€` :
    mode === "bundle3" ? `Commander ×3 — ${fmt(BUNDLE3_PRICE)}€` :
    `S'abonner — ${fmt(SUB_PRICE)}€/mois`;

  const options: { id: Mode; label: string; sublabel: string; badge?: string; badgeColor?: string; highlight?: boolean }[] = [
    {
      id: "once",
      label: "Achat unique",
      sublabel: `${fmt(UNIT_PRICE)}€ — 1 flacon · 60 gélules`,
    },
    {
      id: "bundle2",
      label: "2 flacons",
      sublabel: `${fmt(BUNDLE2_PRICE)}€ — soit ${fmt(UNIT_PRICE * 0.95)}€/flacon`,
      badge: "Meilleure vente",
      badgeColor: "#C14B2A",
      highlight: true,
    },
    {
      id: "bundle3",
      label: "3 flacons",
      sublabel: `${fmt(BUNDLE3_PRICE)}€ — soit ${fmt(+(UNIT_PRICE * 0.90).toFixed(2))}€/flacon`,
      badge: "−10%",
      badgeColor: "#1A3F23",
    },
    {
      id: "subscribe",
      label: "Abonnement mensuel",
      sublabel: `${fmt(SUB_PRICE)}€/mois — résiliable à tout moment`,
      badge: "−15%",
      badgeColor: "#2E6B42",
    },
  ];

  return (
    <div style={{ background: "#F5F7F5", borderRadius: 20, padding: "20px 16px", border: "1.5px solid #E2EAE3" }}>
      {/* Price display */}
      <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
        <span style={{ fontFamily: "'Red Hat Display',sans-serif", fontSize: 30, fontWeight: 900, color: "#1A3F23", letterSpacing: "-0.02em" }}>
          {fmt(displayPrice)}€
        </span>
        {mode !== "once" && (
          <span style={{ fontSize: 13, color: "#9BA89D", textDecoration: "line-through" }}>
            {mode === "bundle2" ? fmt(UNIT_PRICE * 2) : mode === "bundle3" ? fmt(UNIT_PRICE * 3) : fmt(UNIT_PRICE)}€
          </span>
        )}
        <span style={{ fontSize: 12, color: "#6B7B6E" }}>
          {mode === "once" && "/ 60 gélules · 2 mois"}
          {mode === "bundle2" && "/ 2 flacons · 4 mois"}
          {mode === "bundle3" && "/ 3 flacons · 6 mois"}
          {mode === "subscribe" && "/ mois"}
        </span>
      </div>

      {/* Option selector */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 18 }}>
        {options.map((opt) => {
          const isActive = mode === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => setMode(opt.id)}
              style={{
                display: "flex", alignItems: "flex-start", gap: 12,
                background: isActive ? (opt.highlight ? "#FFF4F1" : "#F0F7F2") : "#fff",
                border: `1.5px solid ${isActive ? (opt.highlight ? "#C14B2A" : "#1A3F23") : "#E2EAE3"}`,
                borderRadius: 14, padding: "12px 14px", cursor: "pointer",
                textAlign: "left", width: "100%",
                transition: "border-color 0.2s, background 0.2s",
                position: "relative",
              }}
            >
              {/* Radio dot */}
              <div style={{
                width: 18, height: 18, borderRadius: "50%", flexShrink: 0, marginTop: 2,
                border: `2px solid ${isActive ? (opt.highlight ? "#C14B2A" : "#1A3F23") : "#D0DDD2"}`,
                background: isActive ? (opt.highlight ? "#C14B2A" : "#1A3F23") : "transparent",
                position: "relative", transition: "all 0.2s",
              }}>
                {isActive && (
                  <span style={{ position: "absolute", width: 6, height: 6, background: "#fff", borderRadius: "50%", top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} />
                )}
              </div>
              {/* Text */}
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 3 }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: "#0D1B0F" }}>{opt.label}</span>
                  {opt.badge && (
                    <span style={{
                      fontSize: 10, fontWeight: 800, padding: "2px 8px", borderRadius: 100,
                      background: opt.badgeColor, color: "#fff",
                      letterSpacing: "0.03em",
                    }}>{opt.badge}</span>
                  )}
                </div>
                <div style={{ fontSize: 12, color: "#6B7B6E" }}>{opt.sublabel}</div>
                {/* Savings callout */}
                {opt.id === "bundle2" && (
                  <div style={{ fontSize: 11, color: "#C14B2A", fontWeight: 700, marginTop: 4 }}>
                    Vous économisez {fmt(UNIT_PRICE * 2 - BUNDLE2_PRICE)}€
                  </div>
                )}
                {opt.id === "bundle3" && (
                  <div style={{ fontSize: 11, color: "#2E6B42", fontWeight: 700, marginTop: 4 }}>
                    Vous économisez {fmt(UNIT_PRICE * 3 - BUNDLE3_PRICE)}€
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* CTA */}
      <button
        onClick={handleAdd}
        style={{
          width: "100%", background: added ? "#3D8B5A" : "#1A3F23", color: "#fff",
          fontFamily: "'Red Hat Display',sans-serif", fontSize: 15, fontWeight: 800,
          padding: "16px 20px", borderRadius: 100, border: "none", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
          transition: "background 0.2s, transform 0.25s cubic-bezier(.16,1,.3,1)",
          marginBottom: 16, letterSpacing: "0.01em",
        }}
      >
        {added ? <><Check size={17} strokeWidth={3} /> Ajouté au panier !</> : <><ShoppingCart size={17} /> {ctaLabel}</>}
      </button>

      {/* Trust badges — 2×2 grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 12px" }}>
        {[
          { Icon: Lock, text: "Paiement sécurisé" },
          { Icon: Truck, text: "Livré en 48h" },
          { Icon: RotateCcw, text: "Remboursé 30j" },
          { Icon: MapPin, text: "Fabriqué en Europe" },
        ].map(({ Icon, text }, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#3B4D3E", fontWeight: 500 }}>
            <Icon size={13} color="#3D8B5A" strokeWidth={2} />
            <span>{text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Above the fold ───────────────────────────────────────────────────────────
function ProductHero() {
  return (
    <section style={{ padding: "24px 0 40px", background: "#fff" }}>
      <div className="container">
        {/* Breadcrumb */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 20, flexWrap: "wrap" }}>
          <a href="/" style={{ fontSize: 12, color: "#6B7B6E", textDecoration: "none" }}>Accueil</a>
          <ChevronRight size={11} color="#6B7B6E" />
          <a href="/" style={{ fontSize: 12, color: "#6B7B6E", textDecoration: "none" }}>Nos produits</a>
          <ChevronRight size={11} color="#6B7B6E" />
          <span style={{ fontSize: 12, color: "#0D1B0F", fontWeight: 600 }}>Magnésium Bisglycinate</span>
        </div>

        {/* Hero grid — stacks on mobile, side by side on desktop */}
        <div className="pdp-hero-grid">
          {/* Gallery */}
          <ImageGallery />

          {/* Info */}
          <div>
            {/* Tag */}
            <div style={{ display: "inline-flex", background: "#E8F5EE", color: "#2E6B42", fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", padding: "5px 12px", borderRadius: 100, marginBottom: 12 }}>
              Fatigue &amp; Stress
            </div>

            {/* Title */}
            <h1 style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 900, fontSize: "clamp(22px,5vw,34px)", color: "#0D1B0F", lineHeight: 1.15, letterSpacing: "-0.02em", marginBottom: 10 }}>
              Magnésium Bisglycinate —{" "}
              <span style={{ color: "#3D8B5A" }}>Haute Absorption</span>
            </h1>

            {/* Subtitle */}
            <p style={{ fontSize: 14, color: "#3B4D3E", lineHeight: 1.6, marginBottom: 12 }}>
              Réduisez le stress, améliorez votre sommeil, comblez vos carences.{" "}
              <span style={{ display: "inline-flex", fontSize: 10, fontWeight: 700, color: "#6B7B6E", background: "#F0F4F0", border: "1px solid #D0DDD2", padding: "2px 8px", borderRadius: 100 }}>
                Allégation EFSA autorisée
              </span>
            </p>

            {/* Rating */}
            <a href="#reviews" style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 16, textDecoration: "none", flexWrap: "wrap" }}>
              <div style={{ display: "flex", gap: 2 }}>
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#FFC107" color="#FFC107" />)}
              </div>
              <span style={{ fontSize: 13, fontWeight: 800, color: "#0D1B0F" }}>4,8/5</span>
              <span style={{ fontSize: 12, color: "#6B7B6E" }}>347 avis vérifiés</span>
              <span style={{ fontSize: 11, color: "#3D8B5A", fontWeight: 600, textDecoration: "underline" }}>→ Voir les avis</span>
            </a>

            {/* Quick claims */}
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 20 }}>
              {[
                "Forme brevetée Albion® — 3× plus absorbé",
                "300mg de magnésium élément par dose",
                "60 gélules — 2 mois de traitement",
              ].map((c, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#3B4D3E", fontWeight: 500 }}>
                  <Check size={12} color="#2E6B42" strokeWidth={3} />
                  {c}
                </div>
              ))}
            </div>

            {/* Purchase box */}
            <PurchaseBox />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Ingredients ──────────────────────────────────────────────────────────────
const ingredients = [
  { name: "Magnésium Bisglycinate Albion®", dose: "300 mg", role: "Forme chélatée brevetée. Absorption 3× supérieure au citrate, 8× vs l'oxyde. Passe directement la barrière intestinale.", source: "Albion® Human Nutrition", color: "#E8F5EE", icon: "🧬" },
  { name: "Vitamine B6 (P-5-P)", dose: "3 mg", role: "Co-facteur essentiel du métabolisme du magnésium. Optimise l'assimilation intracellulaire et le fonctionnement du système nerveux.", source: "Forme active P-5-P", color: "#FFF8E7", icon: "⚡" },
  { name: "Extrait d'Ashwagandha KSM-66®", dose: "50 mg", role: "Adaptogène cliniquement validé. Réduit le cortisol de 27% (étude 2012, Chandrasekhar). Synergie avec le magnésium sur le stress.", source: "Standardisé 5% withanolides", color: "#F0F4FF", icon: "🌿" },
];

function IngredientsSection() {
  const { ref, inView } = useInView();
  return (
    <section style={{ padding: "56px 0", background: "#F5F7F5" }}>
      <div className="container">
        <div ref={ref} className={`reveal${inView ? " is-visible" : ""}`}>
          <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.12em", color: "#3D8B5A", marginBottom: 10 }}>FORMULE COMPLÈTE</div>
          <h2 style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 900, fontSize: "clamp(22px,4vw,36px)", color: "#0D1B0F", lineHeight: 1.15, letterSpacing: "-0.02em", marginBottom: 12, maxWidth: 500 }}>
            Chaque ingrédient a une <span style={{ color: "#3D8B5A" }}>raison scientifique</span> d'être là
          </h2>
          <p style={{ fontSize: 14, color: "#6B7B6E", lineHeight: 1.65, marginBottom: 36, maxWidth: 520 }}>
            Pas d'additifs inutiles. Dosages aux niveaux utilisés dans les études cliniques.
          </p>
        </div>
        <div className="pdp-ing-grid">
          {ingredients.map((ing, i) => (
            <div key={i} className={`reveal reveal-delay-${i + 1}${inView ? " is-visible" : ""}`}
              style={{ background: ing.color, borderRadius: 20, padding: "24px 20px" }}>
              <div style={{ fontSize: 26, marginBottom: 10 }}>{ing.icon}</div>
              <div style={{ display: "inline-flex", background: "#fff", color: "#1A3F23", fontSize: 11, fontWeight: 800, padding: "3px 10px", borderRadius: 100, marginBottom: 10, border: "1.5px solid #D0DDD2" }}>{ing.dose}</div>
              <div style={{ fontSize: 14, fontWeight: 800, color: "#0D1B0F", marginBottom: 8, lineHeight: 1.3 }}>{ing.name}</div>
              <p style={{ fontSize: 12, color: "#3B4D3E", lineHeight: 1.65, marginBottom: 12 }}>{ing.role}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 10, color: "#6B7B6E", fontWeight: 500 }}>
                <TestTube size={10} color="#6B7B6E" />{ing.source}
              </div>
            </div>
          ))}
        </div>
        {/* INCI */}
        <div className={`reveal${inView ? " is-visible" : ""}`}
          style={{ background: "#F0F4F0", borderRadius: 16, padding: "16px 20px", marginTop: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, fontWeight: 700, color: "#2E6B42", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>
            <ClipboardList size={13} color="#3D8B5A" /> Liste INCI complète
          </div>
          <p style={{ fontSize: 12, color: "#3B4D3E", lineHeight: 1.65 }}>
            Magnésium bisglycinate (forme Albion® brevetée), vitamine B6 (pyridoxal-5-phosphate), extrait de racine d'Ashwagandha (KSM-66®), gélule végétale (hydroxypropylméthylcellulose). <strong>C'est tout.</strong>
          </p>
        </div>
      </div>
    </section>
  );
}

// ─── How it works ─────────────────────────────────────────────────────────────
const steps = [
  { step: "1", title: "L'intestin l'absorbe entièrement", desc: "La chélation bisglycinate protège le magnésium. Il passe la paroi sans se dégrader.", time: "0–30 min" },
  { step: "2", title: "La cellule l'intègre directement", desc: "Intégration directe dans les cellules nerveuses et musculaires sans conversion.", time: "1–3 heures" },
  { step: "3", title: "Les effets se déclenchent", desc: "Relaxation, régulation du cortisol, sommeil amélioré. Mesurable en 2–4 semaines.", time: "2–4 semaines" },
];

function HowItWorksSection() {
  const { ref, inView } = useInView();
  return (
    <section style={{ padding: "56px 0", background: "#fff" }}>
      <div className="container">
        <div ref={ref} className={`reveal${inView ? " is-visible" : ""}`} style={{ marginBottom: 36 }}>
          <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.12em", color: "#3D8B5A", marginBottom: 10 }}>MÉCANISME D'ACTION</div>
          <h2 style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 900, fontSize: "clamp(22px,4vw,36px)", color: "#0D1B0F", lineHeight: 1.15, letterSpacing: "-0.02em" }}>
            Comment ça marche <span style={{ color: "#3D8B5A" }}>vraiment</span>
          </h2>
        </div>
        <div className="pdp-steps-grid">
          {steps.map((s, i) => (
            <div key={i} className={`reveal reveal-delay-${i + 1}${inView ? " is-visible" : ""}`}
              style={{ background: "#F5F7F5", borderRadius: 20, padding: "24px 20px" }}>
              <div style={{ width: 42, height: 42, background: "#1A3F23", color: "#fff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Red Hat Display',sans-serif", fontWeight: 900, fontSize: 18, marginBottom: 12 }}>{s.step}</div>
              <div style={{ display: "inline-flex", background: "#E8F5EE", color: "#2E6B42", fontSize: 10, fontWeight: 700, padding: "3px 10px", borderRadius: 100, marginBottom: 10, letterSpacing: "0.04em" }}>{s.time}</div>
              <h3 style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 800, fontSize: 15, color: "#0D1B0F", marginBottom: 8, lineHeight: 1.3 }}>{s.title}</h3>
              <p style={{ fontSize: 13, color: "#6B7B6E", lineHeight: 1.65 }}>{s.desc}</p>
            </div>
          ))}
        </div>
        {/* Clinical callout */}
        <div className={`reveal${inView ? " is-visible" : ""}`}
          style={{ display: "flex", alignItems: "flex-start", gap: 14, background: "#E8F5EE", border: "1.5px solid #A8C4AF", borderRadius: 16, padding: "18px 20px", marginTop: 16 }}>
          <Microscope size={16} color="#3D8B5A" style={{ flexShrink: 0, marginTop: 2 }} />
          <p style={{ fontSize: 13, color: "#1A3F23", lineHeight: 1.65 }}>
            <strong>Étude Albion® 2019</strong> — Le bisglycinate présente une biodisponibilité 3× supérieure au citrate et 8× supérieure à l'oxyde en absorption sérique (AUC).
          </p>
        </div>
      </div>
    </section>
  );
}

// ─── Reviews ─────────────────────────────────────────────────────────────────
const reviewsData = [
  { name: "Marie-Laure T.", city: "Lyon", date: "12 mai 2025", rating: 5, title: "Enfin une forme qui marche vraiment", text: "J'ai essayé 3 marques de magnésium avant OXYVYR. Vraie différence en moins de 3 semaines. Moins de crampes, je me réveille moins épuisée.", verified: true },
  { name: "Julien R.", city: "Paris", date: "3 avril 2025", rating: 5, title: "Le stress a vraiment diminué", text: "Mon Oura Ring montre une nette amélioration du HRV depuis que je prends la formule. Les dosages sont sérieux.", verified: true },
  { name: "Sophie M.", city: "Bordeaux", date: "18 mars 2025", rating: 4, title: "Qualité irréprochable", text: "Formule claire, liste INCI courte, dosages honnêtes. C'est rare dans le marché des compléments.", verified: true },
  { name: "Thomas B.", city: "Toulouse", date: "5 mars 2025", rating: 5, title: "Recommandé par mon naturopathe", text: "OXYVYR est la seule marque française à utiliser l'Albion® brevetée à ce prix.", verified: true },
  { name: "Clara D.", city: "Rennes", date: "20 fév. 2025", rating: 5, title: "Mon ventre me remercie", text: "Après des années à éviter le magnésium à cause des effets digestifs, le bisglycinate ne provoque aucun transit.", verified: true },
  { name: "Antoine P.", city: "Nantes", date: "8 jan. 2025", rating: 5, title: "Sommeil parfait depuis le 2ème mois", text: "Endormissement bien plus facile, qualité de sommeil nettement meilleure. Je commande en abonnement maintenant.", verified: true },
];

function ReviewsSection() {
  const { ref, inView } = useInView();
  return (
    <section id="reviews" style={{ padding: "56px 0", background: "#F5F7F5" }}>
      <div className="container">
        <div ref={ref} className={`reveal${inView ? " is-visible" : ""}`}>
          <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.12em", color: "#3D8B5A", marginBottom: 10 }}>AVIS VÉRIFIÉS</div>
          <div className="pdp-reviews-header">
            <h2 style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 900, fontSize: "clamp(22px,4vw,36px)", color: "#0D1B0F", lineHeight: 1.15, letterSpacing: "-0.02em" }}>
              Ce que nos clients <span style={{ color: "#3D8B5A" }}>disent vraiment</span>
            </h2>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 14, flexShrink: 0 }}>
              <span style={{ fontFamily: "'Red Hat Display',sans-serif", fontSize: 48, fontWeight: 900, color: "#0D1B0F", lineHeight: 1, letterSpacing: "-0.03em" }}>4,8</span>
              <div>
                <div style={{ display: "flex", gap: 2, marginBottom: 4 }}>
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#FFC107" color="#FFC107" />)}
                </div>
                <div style={{ fontSize: 11, color: "#6B7B6E" }}>sur 347 avis vérifiés</div>
                <div style={{ display: "flex", gap: 5, marginTop: 5 }}>
                  <ThumbsUp size={11} color="#3D8B5A" />
                  <span style={{ fontSize: 11, color: "#3D8B5A", fontWeight: 600 }}>98% recommandent</span>
                </div>
              </div>
            </div>
          </div>
          {/* Rating bars */}
          <div style={{ display: "flex", flexDirection: "column", gap: 7, marginBottom: 32, maxWidth: 320 }}>
            {[{ stars: 5, pct: 83, count: 289 }, { stars: 4, pct: 12, count: 41 }, { stars: 3, pct: 3, count: 10 }, { stars: 2, pct: 1, count: 4 }, { stars: 1, pct: 1, count: 3 }].map(r => (
              <div key={r.stars} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 11, color: "#6B7B6E", width: 24, flexShrink: 0 }}>{r.stars}★</span>
                <div style={{ flex: 1, height: 7, background: "#E2EAE3", borderRadius: 100, overflow: "hidden" }}>
                  <div style={{ width: `${r.pct}%`, height: "100%", background: "#FFC107", borderRadius: 100 }} />
                </div>
                <span style={{ fontSize: 11, color: "#6B7B6E", width: 24, textAlign: "right", flexShrink: 0 }}>{r.count}</span>
              </div>
            ))}
          </div>
        </div>
        {/* Review cards */}
        <div className="reviews-grid">
          {reviewsData.map((r, i) => (
            <div key={i} className={`review-card reveal reveal-delay-${(i % 3) + 1}${inView ? " is-visible" : ""}`}>
              <div style={{ display: "flex", gap: 2, marginBottom: 8 }}>
                {[...Array(5)].map((_, j) => <Star key={j} size={12} fill={j < r.rating ? "#FFC107" : "none"} color="#FFC107" strokeWidth={1.5} />)}
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#0D1B0F", marginBottom: 6 }}>{r.title}</div>
              <p className="review-text">"{r.text}"</p>
              <div className="review-footer">
                <div>
                  <div className="review-name">{r.name}</div>
                  <div className="review-meta">{r.city} · {r.date}</div>
                </div>
                {r.verified && (
                  <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 10, color: "#3D8B5A", fontWeight: 600 }}>
                    <Check size={10} strokeWidth={3} /> Achat vérifié
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Why this product ─────────────────────────────────────────────────────────
const painPoints = [
  {
    icon: "😴",
    pain: "Vous dormez 7h mais vous vous réveillez fatigué(e) ?",
    stat: "45% des Français sont carencés en magnésium",
    source: "ANSES 2021",
    answer: "La carence en magnésium bloque la synthèse du GABA — le neurotransmetteur du sommeil profond. Résultat : vous dormez sans récupérer vraiment. Le bisglycinate traverse la barrière intestinale intact et restaure les niveaux cellulaires en 2 à 4 semaines.",
    color: "#EEF6FF",
    accent: "#3B6DC7",
  },
  {
    icon: "⚡",
    pain: "Stress, irritabilité, impression de tourner à vide ?",
    stat: "Le magnésium régule l'axe HPA (cortisol)",
    source: "Pickering et al. 2020",
    answer: "Le cortisol consomme du magnésium à chaque pic de stress. Plus vous êtes stressé(e), plus vous vous carencez. Plus vous vous carencez, moins vous gérez le stress. Le bisglycinate rompt ce cercle vicieux — c'est la seule forme suffisamment absorbée pour reconstituer les réserves intra-cellulaires.",
    color: "#FFF4F1",
    accent: "#C14B2A",
  },
  {
    icon: "🫀",
    pain: "Crampes, tensions musculaires, palpitations ?",
    stat: "Le magnésium est cofacteur de 300 enzymes musculaires",
    source: "NIH Office of Dietary Supplements",
    answer: "Le magnésium active la pompe Na/K-ATPase dans les fibres musculaires. Sans lui, les muscles ne se relâchent pas complètement. La forme bisglycinate est la seule à atteindre les tissus musculaires en quantité suffisante — l'oxyde de magnésium classique ne passe pas la barrière intestinale.",
    color: "#F0FBF4",
    accent: "#1A3F23",
  },
];

function WhySection() {
  const { ref, inView } = useInView();
  return (
    <section style={{ padding: "64px 0", background: "#fff" }}>
      <div className="container">
        <div ref={ref} className={`reveal${inView ? " is-visible" : ""}`} style={{ marginBottom: 40 }}>
          <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.12em", color: "#3D8B5A", marginBottom: 10 }}>POURQUOI CE PRODUIT</div>
          <h2 style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 900, fontSize: "clamp(22px,4vw,38px)", color: "#0D1B0F", lineHeight: 1.15, letterSpacing: "-0.02em", maxWidth: 560 }}>
            Trois signaux que votre corps <span style={{ color: "#3D8B5A" }}>envoie depuis des mois</span>
          </h2>
          <p style={{ fontSize: 15, color: "#4A5C4E", lineHeight: 1.65, maxWidth: 560, marginTop: 14 }}>
            La carence en magnésium ne se voit pas dans les analyses sanguines standard — 99% du magnésium est intracellulaire. Mais vos symptômes, eux, sont réels.
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {painPoints.map((p, i) => (
            <div key={i} className={`reveal reveal-delay-${i + 1}${inView ? " is-visible" : ""}`}
              style={{ background: p.color, borderRadius: 20, padding: "28px 28px 24px", border: `1px solid ${p.accent}22` }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "flex-start" }}>
                <div style={{ flex: "1 1 280px" }}>
                  <div style={{ fontSize: 28, marginBottom: 10 }}>{p.icon}</div>
                  <div style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 800, fontSize: 17, color: "#0D1B0F", lineHeight: 1.3, marginBottom: 10 }}>
                    {p.pain}
                  </div>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: p.accent + "18", borderRadius: 100, padding: "5px 12px", marginBottom: 14 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: p.accent }}>{p.stat}</span>
                    <span style={{ fontSize: 10, color: p.accent + "99", fontStyle: "italic" }}>— {p.source}</span>
                  </div>
                </div>
                <div style={{ flex: "1 1 280px" }}>
                  <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.1em", color: p.accent, marginBottom: 8 }}>LA RÉPONSE SCIENTIFIQUE</div>
                  <p style={{ fontSize: 13, color: "#3B4D3E", lineHeight: 1.7, margin: 0 }}>{p.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Comparison table ─────────────────────────────────────────────────────────
const compRows = [
  { label: "Forme chimique", oxyvyr: "Bisglycinate (chélaté)", marin: "Chlorure de magnésium", oxyde: "Oxyde de magnésium" },
  { label: "Absorption (%)", oxyvyr: "~85–90%", marin: "~35–50%", oxyde: "~4%", highlightCol: 0 },
  { label: "Tolérance digestive", oxyvyr: "Excellente — 0 effet laxatif", marin: "Bonne", oxyde: "Mauvaise (effet laxatif dose-dépendant)" },
  { label: "Dosage réel (par cp)", oxyvyr: "300 mg élément Mg", marin: "~58 mg élément Mg", oxyde: "~60 mg élément Mg" },
  { label: "Biodisponibilité sérique (AUC)", oxyvyr: "3× > citrate / 8× > oxyde", marin: "Variable", oxyde: "Référence basse" },
  { label: "Certifié / breveté", oxyvyr: "Albion® Human Nutrition", marin: "—", oxyde: "—" },
  { label: "Prix par dose réelle absorbée", oxyvyr: "✓ Optimal", marin: "Moyen", oxyde: "Moins cher, moins efficace" },
];

function ComparisonSection() {
  const { ref, inView } = useInView();
  return (
    <section style={{ padding: "64px 0", background: "#F5F7F5" }}>
      <div className="container">
        <div ref={ref} className={`reveal${inView ? " is-visible" : ""}`} style={{ marginBottom: 36 }}>
          <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.12em", color: "#3D8B5A", marginBottom: 10 }}>CE QUI NOUS DIFFÉRENCIE</div>
          <h2 style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 900, fontSize: "clamp(22px,4vw,38px)", color: "#0D1B0F", lineHeight: 1.15, letterSpacing: "-0.02em", maxWidth: 560 }}>
            Toutes les formes de magnésium <span style={{ color: "#3D8B5A" }}>ne se valent pas</span>
          </h2>
          <p style={{ fontSize: 14, color: "#4A5C4E", lineHeight: 1.65, maxWidth: 520, marginTop: 12 }}>
            Le marché est rempli de magnésiums pas chers avec 4% d'absorption réelle. Voici pourquoi ça change tout.
          </p>
        </div>
        {/* Table — scrollable on mobile */}
        <div style={{ overflowX: "auto", borderRadius: 16, boxShadow: "0 2px 20px rgba(0,0,0,0.07)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 560, background: "#fff" }}>
            <thead>
              <tr>
                <th style={{ padding: "16px 20px", textAlign: "left", fontSize: 12, fontWeight: 700, color: "#6B7B6E", background: "#F9FBF9", borderBottom: "2px solid #E2EAE3" }}>Critère</th>
                <th style={{ padding: "16px 20px", textAlign: "center", fontSize: 13, fontWeight: 800, color: "#fff", background: "#1A3F23", borderBottom: "2px solid #1A3F23", borderRadius: "0" }}>
                  OXYVYR<br /><span style={{ fontSize: 10, fontWeight: 600, opacity: 0.8 }}>Bisglycinate Albion®</span>
                </th>
                <th style={{ padding: "16px 20px", textAlign: "center", fontSize: 12, fontWeight: 700, color: "#4A5C4E", background: "#F9FBF9", borderBottom: "2px solid #E2EAE3" }}>Magnésium marin</th>
                <th style={{ padding: "16px 20px", textAlign: "center", fontSize: 12, fontWeight: 700, color: "#4A5C4E", background: "#F9FBF9", borderBottom: "2px solid #E2EAE3" }}>Oxyde de Mg</th>
              </tr>
            </thead>
            <tbody>
              {compRows.map((row, i) => (
                <tr key={i} style={{ borderBottom: "1px solid #F0F4F0" }}>
                  <td style={{ padding: "14px 20px", fontSize: 13, fontWeight: 600, color: "#0D1B0F", background: "#FAFCFA" }}>{row.label}</td>
                  <td style={{ padding: "14px 20px", fontSize: 13, fontWeight: 700, color: "#1A3F23", background: "#F0FBF4", textAlign: "center" }}>
                    {row.oxyvyr}
                  </td>
                  <td style={{ padding: "14px 20px", fontSize: 13, color: "#4A5C4E", textAlign: "center" }}>{row.marin}</td>
                  <td style={{ padding: "14px 20px", fontSize: 13, color: "#4A5C4E", textAlign: "center" }}>{row.oxyde}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ marginTop: 16, fontSize: 11, color: "#9EA99F", fontStyle: "italic" }}>
          Sources : Albion® Human Nutrition 2019, Coudray et al. EJCN 2005, NIH Office of Dietary Supplements.
        </div>
      </div>
    </section>
  );
}

// ─── Posology ─────────────────────────────────────────────────────────────────
function PosologySection() {
  const { ref, inView } = useInView();
  return (
    <section style={{ padding: "64px 0", background: "#fff" }}>
      <div className="container">
        <div ref={ref} className={`reveal${inView ? " is-visible" : ""}`} style={{ marginBottom: 36 }}>
          <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.12em", color: "#3D8B5A", marginBottom: 10 }}>COMMENT LE PRENDRE</div>
          <h2 style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 900, fontSize: "clamp(22px,4vw,38px)", color: "#0D1B0F", lineHeight: 1.15, letterSpacing: "-0.02em", maxWidth: 560 }}>
            Le protocole qui <span style={{ color: "#3D8B5A" }}>maximise les résultats</span>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 20 }} className="pdp-steps-grid">
          {[
            { num: "1", title: "Dosage", icon: "💊", detail: "2 gélules par prise", sub: "= 300 mg de magnésium élément. C'est la dose utilisée dans les études cliniques — ni plus, ni moins.", tip: "Ne divisez pas en dessous de 150 mg par prise, le seuil d'efficacité." },
            { num: "2", title: "Moment idéal", icon: "🌙", detail: "Le soir, 30–60 min avant le coucher", sub: "Le magnésium active le système parasympathique. Pris le soir, il prépare le cerveau au sommeil profond et réduit le temps d'endormissement.", tip: "Sensible ? Fractionnez : 1 gélule à midi + 1 le soir." },
            { num: "3", title: "Durée", icon: "📅", detail: "Minimum 8 semaines", sub: "Les premiers effets (sommeil, crampes) : 1–2 semaines. L'impact complet sur le stress chronique et la fatigue : 4–8 semaines de supplémentation continue.", tip: "Un flacon = 30 jours. Pour un protocole complet, optez pour l'abonnement." },
          ].map((s, i) => (
            <div key={i} className={`reveal reveal-delay-${i + 1}${inView ? " is-visible" : ""}`}
              style={{ background: "#F5F7F5", borderRadius: 20, padding: "24px 24px 20px" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                <div style={{ width: 44, height: 44, borderRadius: 14, background: "#1A3F23", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>
                  {s.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.1em", color: "#3D8B5A", marginBottom: 4 }}>ÉTAPE {s.num} — {s.title.toUpperCase()}</div>
                  <div style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 800, fontSize: 17, color: "#0D1B0F", marginBottom: 8 }}>{s.detail}</div>
                  <p style={{ fontSize: 13, color: "#4A5C4E", lineHeight: 1.65, margin: "0 0 10px" }}>{s.sub}</p>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 6, background: "#E8F5EE", borderRadius: 10, padding: "8px 12px" }}>
                    <span style={{ fontSize: 14, flexShrink: 0 }}>💡</span>
                    <span style={{ fontSize: 12, color: "#1A3F23", fontWeight: 500 }}>{s.tip}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Combo upsell */}
        <div className={`reveal reveal-delay-3${inView ? " is-visible" : ""}`}
          style={{ marginTop: 32, background: "linear-gradient(135deg, #1A3F23 0%, #2E6B42 100%)", borderRadius: 24, padding: "28px 28px 24px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center" }}>
            <div style={{ flex: "1 1 260px" }}>
              <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.12em", color: "#7DD9A0", marginBottom: 8 }}>ASSOCIATION RECOMMANDÉE</div>
              <div style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 900, fontSize: 20, color: "#fff", lineHeight: 1.2, marginBottom: 10 }}>
                Associez avec notre <span style={{ color: "#7DD9A0" }}>Complexe Mélatonine</span>
              </div>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.75)", lineHeight: 1.65, margin: "0 0 16px" }}>
                Magnésium + Mélatonine 1,9mg + L-Théanine 100mg : le protocole sommeil complet. Chacun agit sur une voie différente — ensemble, ils produisent un effet synergique sur l'endormissement et la qualité du sommeil profond.
              </p>
              <a href="/produit/melatonine" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", color: "#1A3F23", fontWeight: 700, fontSize: 13, padding: "10px 20px", borderRadius: 100, textDecoration: "none" }}>
                Découvrir le Complexe Mélatonine →
              </a>
            </div>
            <div style={{ flex: "0 0 auto", display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-start" }}>
              {["Endormissement facilité", "Sommeil profond restauré", "Réveil sans somnolence", "Sans accoutumance"].map((b, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#7DD9A0", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ fontSize: 10, color: "#1A3F23", fontWeight: 800 }}>✓</span>
                  </div>
                  <span style={{ fontSize: 13, color: "rgba(255,255,255,0.85)", fontWeight: 500 }}>{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Rich testimonials ────────────────────────────────────────────────────────
const richReviews = [
  {
    name: "Marine L.", city: "Lyon", date: "12 mai 2025", rating: 5,
    avatar: "ML", avatarBg: "#E8F5EE",
    usage: "Utilise depuis 3 mois",
    title: "Le seul complément que j'ai vraiment senti",
    text: "J'ai essayé le magnésium marin pendant 6 mois — rien. En 2 semaines avec le bisglycinate OXYVYR, mes crampes nocturnes ont disparu et je me réveille reposée pour la première fois depuis des années. La liste d'ingrédients courte m'a convaincue : pas d'additifs, pas de blabla.",
    highlight: "Crampes disparues en 2 semaines",
    verified: true, purchase: "Achat abonnement",
  },
  {
    name: "Thomas B.", city: "Paris 11e", date: "3 avril 2025", rating: 5,
    avatar: "TB", avatarBg: "#EEF6FF",
    usage: "Utilise depuis 5 mois",
    title: "Mon HRV a grimpé de 12 points",
    text: "Je mesure tout avec mon Oura Ring. Depuis la prise de magnésium bisglycinate, mon HRV a augmenté de 12 points en moyenne sur 8 semaines. Le score de récupération est passé de 65 à 79. Je suis ingénieur — les données me parlent. Ces dosages sont les seuls sérieux que j'ai trouvés sur le marché français.",
    highlight: "+12 points HRV sur 8 semaines",
    verified: true, purchase: "Achat x3",
  },
  {
    name: "Isabelle C.", city: "Nantes", date: "18 mars 2025", rating: 5,
    avatar: "IC", avatarBg: "#FFF4F1",
    usage: "Utilise depuis 2 mois",
    title: "Enfin un magnésium sans effet laxatif",
    text: "Après des années à éviter tous les magnésiums à cause des problèmes digestifs, une amie kiné m'a recommandé le bisglycinate. Aucun transit, absorption parfaite. En plus le service client a répondu en 2h à ma question sur les interactions médicamenteuses. Rare.",
    highlight: "0 effet digestif — enfin",
    verified: true, purchase: "Achat unique",
  },
  {
    name: "Raphaël M.", city: "Bordeaux", date: "7 fév. 2025", rating: 5,
    avatar: "RM", avatarBg: "#F0FBF4",
    usage: "Utilise depuis 7 mois",
    title: "Le stress a changé de nature",
    text: "Je travaille en salle de marché — le stress est mon quotidien. Après 4 semaines, j'ai remarqué que je réagissais différemment aux pics de pression. Moins d'irritabilité, meilleure récupération la nuit. Ma femme l'a remarqué avant moi. J'ai pris l'abonnement sans hésiter.",
    highlight: "Moins d'irritabilité dès semaine 4",
    verified: true, purchase: "Achat abonnement",
  },
];

function RichReviewsSection() {
  const { ref, inView } = useInView();
  return (
    <section style={{ padding: "64px 0", background: "#F5F7F5" }}>
      <div className="container">
        <div ref={ref} className={`reveal${inView ? " is-visible" : ""}`} style={{ marginBottom: 36 }}>
          <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.12em", color: "#3D8B5A", marginBottom: 10 }}>ILS L'ONT TESTÉ</div>
          <h2 style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 900, fontSize: "clamp(22px,4vw,38px)", color: "#0D1B0F", lineHeight: 1.15, letterSpacing: "-0.02em", maxWidth: 560 }}>
            Pas des témoignages génériques. <span style={{ color: "#3D8B5A" }}>Des résultats mesurables.</span>
          </h2>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 16, flexWrap: "wrap" }}>
            <div style={{ display: "flex", gap: 3 }}>
              {[1,2,3,4,5].map(s => <span key={s} style={{ color: "#F5A623", fontSize: 18 }}>★</span>)}
            </div>
            <span style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 900, fontSize: 28, color: "#0D1B0F" }}>4,9/5</span>
            <span style={{ fontSize: 13, color: "#6B7B6E" }}>sur 347 avis vérifiés Trustpilot</span>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 20 }} className="pdp-related-grid">
          {richReviews.map((r, i) => (
            <div key={i} className={`reveal reveal-delay-${(i % 3) + 1}${inView ? " is-visible" : ""}`}
              style={{ background: "#fff", borderRadius: 20, padding: "24px", display: "flex", flexDirection: "column", gap: 14, boxShadow: "0 2px 16px rgba(0,0,0,0.05)" }}>
              {/* Header */}
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 42, height: 42, borderRadius: "50%", background: r.avatarBg, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 13, color: "#1A3F23", flexShrink: 0 }}>
                    {r.avatar}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14, color: "#0D1B0F" }}>{r.name}</div>
                    <div style={{ fontSize: 11, color: "#6B7B6E" }}>{r.city} · {r.usage}</div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 1, flexShrink: 0 }}>
                  {[1,2,3,4,5].map(s => <span key={s} style={{ color: "#F5A623", fontSize: 13 }}>★</span>)}
                </div>
              </div>
              {/* Highlight badge */}
              <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#E8F5EE", borderRadius: 100, padding: "5px 12px", alignSelf: "flex-start" }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: "#1A3F23" }}>💬 {r.highlight}</span>
              </div>
              {/* Title + text */}
              <div>
                <div style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 800, fontSize: 15, color: "#0D1B0F", marginBottom: 8 }}>{r.title}</div>
                <p style={{ fontSize: 13, color: "#3B4D3E", lineHeight: 1.7, margin: 0 }}>"{r.text}"</p>
              </div>
              {/* Footer */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, paddingTop: 10, borderTop: "1px solid #F0F4F0", flexWrap: "wrap" }}>
                <span style={{ fontSize: 10, fontWeight: 700, color: "#3D8B5A", background: "#E8F5EE", borderRadius: 100, padding: "3px 10px" }}>✓ Achat vérifié</span>
                <span style={{ fontSize: 10, color: "#9EA99F" }}>{r.purchase}</span>
                <span style={{ fontSize: 10, color: "#C4CCBF", marginLeft: "auto" }}>{r.date}</span>
              </div>
            </div>
          ))}
        </div>
        {/* Trust bar */}
        <div style={{ marginTop: 36, background: "#fff", borderRadius: 20, padding: "20px 28px", display: "flex", flexWrap: "wrap", gap: 20, justifyContent: "space-around", alignItems: "center" }}>
          {[
            { icon: "⭐", val: "4,9/5", label: "Note moyenne" },
            { icon: "✅", val: "347", label: "Avis vérifiés" },
            { icon: "🔁", val: "78%", label: "Renouvellent leur commande" },
            { icon: "💬", val: "< 2h", label: "Temps de réponse SAV" },
          ].map((s, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 22 }}>{s.icon}</span>
              <div>
                <div style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 900, fontSize: 20, color: "#0D1B0F", lineHeight: 1 }}>{s.val}</div>
                <div style={{ fontSize: 11, color: "#6B7B6E", marginTop: 2 }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ─────────────────────────────────────────────────────────────────────
const faqs = [
  { q: "Quelle est la différence avec les autres formes de magnésium ?", a: "Le bisglycinate est une forme chélatée : le magnésium est lié à la glycine, un acide aminé. Cette structure protège l'ion magnésium des interactions acides dans l'estomac et lui permet de traverser la paroi intestinale intact. Biodisponibilité 3× supérieure au citrate, 8× vs l'oxyde, et aucun effet laxatif." },
  { q: "À quel moment prendre les gélules ?", a: "Idéalement le soir, 30 à 60 minutes avant le coucher. Le magnésium active le système nerveux parasympathique et facilite la relaxation. Vous pouvez fractionner : 1 gélule midi + 1 soir si vous êtes sensible." },
  { q: "Combien de temps avant de ressentir les effets ?", a: "Les premiers effets sur le sommeil et les crampes se font généralement sentir en 1 à 2 semaines. L'impact complet sur le stress chronique est mesuré à 4–8 semaines de supplémentation continue." },
  { q: "Comment fonctionne l'abonnement ?", a: "L'abonnement est mensuel, sans engagement. Vous recevez automatiquement votre commande chaque mois avec 15% de réduction. Résiliable depuis votre espace client à tout moment, sans frais." },
  { q: "La satisfaction est-elle vraiment garantie 30 jours ?", a: "Oui, sans condition. Si après 30 jours vous n'êtes pas satisfait, envoyez-nous un email — remboursement intégral même si le flacon est entamé. Pas de formulaire, pas de justification." },
];

function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);
  const { ref, inView } = useInView();
  return (
    <section style={{ padding: "56px 0", background: "#fff" }}>
      <div className="container">
        <div ref={ref} className={`reveal${inView ? " is-visible" : ""}`} style={{ marginBottom: 36 }}>
          <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.12em", color: "#3D8B5A", marginBottom: 10 }}>FAQ</div>
          <h2 style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 900, fontSize: "clamp(22px,4vw,36px)", color: "#0D1B0F", lineHeight: 1.15, letterSpacing: "-0.02em" }}>
            Toutes vos questions, <span style={{ color: "#3D8B5A" }}>réponses honnêtes</span>
          </h2>
        </div>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          {faqs.map((faq, i) => (
            <div key={i} className={`reveal reveal-delay-${(i % 3) + 1}${inView ? " is-visible" : ""}`}
              style={{ borderBottom: "1px solid #E2EAE3", ...(i === 0 ? { borderTop: "1px solid #E2EAE3" } : {}) }}>
              <button onClick={() => setOpen(open === i ? null : i)}
                style={{ width: "100%", background: "none", border: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, padding: "18px 4px", cursor: "pointer", textAlign: "left", fontFamily: "'Red Hat Text',sans-serif", fontSize: 14, fontWeight: 700, color: "#0D1B0F" }}>
                <span>{faq.q}</span>
                {open === i ? <ChevronUp size={17} color="#1A3F23" style={{ flexShrink: 0 }} /> : <ChevronDown size={17} color="#6B7B6E" style={{ flexShrink: 0 }} />}
              </button>
              {open === i && (
                <div style={{ fontSize: 13, color: "#3B4D3E", lineHeight: 1.7, padding: "0 4px 18px" }}>{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Related products ─────────────────────────────────────────────────────────
const relatedProducts = [
  { name: "Complexe Mélatonine", tag: "Sommeil", price: "22,90€", badge: "Fréquemment associé", img: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=500&q=85&fit=crop", desc: "Mélatonine + L-Théanine — Sommeil réparateur", rating: 4.8, reviews: 89 },
  { name: "Vitamine D3+K2", tag: "Immunité", price: "14,90€", badge: "Essentiel", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&q=85&fit=crop", desc: "D3 2000 UI + K2 MK-7 100mcg", rating: 4.9, reviews: 203 },
  { name: "Pack Trio Essentiel", tag: "Programme complet", price: "49,90€", badge: "−17%", img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&q=85&fit=crop", desc: "Les 3 essentiels — économisez 8€", rating: 5.0, reviews: 67 },
];

function RelatedProducts() {
  const { ref, inView } = useInView();
  return (
    <section style={{ padding: "56px 0", background: "#F5F7F5" }}>
      <div className="container">
        <div ref={ref} className={`reveal${inView ? " is-visible" : ""}`} style={{ marginBottom: 28 }}>
          <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.12em", color: "#3D8B5A", marginBottom: 10 }}>SOUVENT ASSOCIÉS</div>
          <h2 style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 900, fontSize: "clamp(22px,4vw,36px)", color: "#0D1B0F", lineHeight: 1.15, letterSpacing: "-0.02em" }}>
            Complétez votre <span style={{ color: "#3D8B5A" }}>protocole</span>
          </h2>
        </div>
        <div className="pdp-related-grid">
          {relatedProducts.map((p, i) => (
            <div key={i} className={`reveal reveal-delay-${i + 1}${inView ? " is-visible" : ""}`}
              style={{ background: "#fff", border: "1.5px solid #E2EAE3", borderRadius: 20, overflow: "hidden" }}>
              <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden", background: "#F5F7F5" }}>
                <img src={p.img} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", top: 10, left: 10, background: "#1A3F23", color: "#fff", fontSize: 10, fontWeight: 700, padding: "3px 9px", borderRadius: 100 }}>{p.badge}</div>
              </div>
              <div style={{ padding: "16px 16px 20px" }}>
                <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", color: "#3D8B5A", textTransform: "uppercase", marginBottom: 4 }}>{p.tag}</div>
                <div style={{ fontFamily: "'Red Hat Display',sans-serif", fontSize: 15, fontWeight: 800, color: "#0D1B0F", marginBottom: 4 }}>{p.name}</div>
                <div style={{ fontSize: 12, color: "#6B7B6E", marginBottom: 8 }}>{p.desc}</div>
                <div style={{ display: "flex", gap: 2, marginBottom: 12 }}>
                  {[...Array(5)].map((_, j) => <Star key={j} size={11} fill="#FFC107" color="#FFC107" />)}
                  <span style={{ fontSize: 11, color: "#6B7B6E", marginLeft: 4 }}>({p.reviews})</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: "'Red Hat Display',sans-serif", fontSize: 17, fontWeight: 900, color: "#1A3F23" }}>{p.price}</span>
                  <button style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#1A3F23", color: "#fff", fontSize: 12, fontWeight: 700, padding: "8px 14px", borderRadius: 100, border: "none", cursor: "pointer" }}>
                    <ShoppingCart size={13} /> Ajouter
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Sticky bar (mobile) ──────────────────────────────────────────────────────
function StickyBar() {
  const [visible, setVisible] = useState(false);
  const [added, setAdded] = useState(false);
  useEffect(() => {
    const h = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  if (!visible) return null;
  return (
    <div style={{
      position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 200,
      background: "#fff", borderTop: "1px solid #E2EAE3",
      padding: "12px 16px", alignItems: "center",
      justifyContent: "space-between", gap: 12,
      boxShadow: "0 -8px 32px rgba(0,0,0,0.08)",
    }} className="pdp-sticky-bar">
      <div>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#0D1B0F" }}>Magnésium Bisglycinate</div>
        <div style={{ fontFamily: "'Red Hat Display',sans-serif", fontSize: 15, fontWeight: 900, color: "#1A3F23" }}>19,90€</div>
      </div>
      <button onClick={() => { setAdded(true); setTimeout(() => setAdded(false), 2000); }}
        style={{ display: "flex", alignItems: "center", gap: 7, background: added ? "#3D8B5A" : "#1A3F23", color: "#fff", fontSize: 13, fontWeight: 700, padding: "11px 18px", borderRadius: 100, border: "none", cursor: "pointer", whiteSpace: "nowrap", transition: "background 0.2s" }}>
        {added ? <><Check size={15} /> Ajouté !</> : <><ShoppingCart size={15} /> Ajouter au panier</>}
      </button>
    </div>
  );
}

// ─── Footer (simplified) ─────────────────────────────────────────────────────
function FooterSimple() {
  return (
    <footer style={{ background: "#0D1B0F", padding: "40px 0 24px" }}>
      <div className="container" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        <a href="/" style={{ textDecoration: "none" }}>
          <span style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 900, fontSize: 20, color: "#fff" }}>OXY</span>
          <span style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 900, fontSize: 20, color: "#5BA872" }}>VYR</span>
        </a>
        <p style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", textAlign: "center", maxWidth: 480, lineHeight: 1.65 }}>
          Les compléments alimentaires ne se substituent pas à une alimentation variée. Allégations conformes au règlement CE 1924/2006.
        </p>
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap", justifyContent: "center" }}>
          {["CGV", "Mentions légales", "Confidentialité", "Contact"].map(l => (
            <a key={l} href="/" style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", textDecoration: "none" }}>{l}</a>
          ))}
        </div>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.2)" }}>© 2025 OXYVYR SAS</div>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ProductMagnesium() {
  return (
    <div style={{ background: "#fff", overflowX: "hidden" }}>
      <Navbar />
      <div style={{ paddingTop: 60 }}>
        <ProductHero />
        <WhySection />
        <ComparisonSection />
        <IngredientsSection />
        <HowItWorksSection />
        <PosologySection />
        <RichReviewsSection />
        <ReviewsSection />
        <FAQSection />
        <RelatedProducts />
        <FooterSimple />
      </div>
      <StickyBar />
    </div>
  );
}
