import { useState, useEffect, useRef } from "react";
import { ArrowRight, ChevronLeft, Check, Star, Truck, RotateCcw, ShieldCheck } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
type Answers = {
  goal?: string;
  duration?: string;
  experience?: string;
  age?: string;
  email?: string;
  firstName?: string;
};

type Product = {
  name: string;
  tag: string;
  price: string;
  priceNum: number;
  img: string;
  desc: string;
  href: string;
  badge?: string;
};

// ─── Products catalog ─────────────────────────────────────────────────────────
const PRODUCTS: Record<string, Product> = {
  magnesium: {
    name: "Magnésium Bisglycinate",
    tag: "Fatigue & Stress",
    price: "19,90€",
    priceNum: 19.9,
    img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=85&fit=crop",
    desc: "Forme Albion® brevetée — absorption 3× supérieure. 300mg par prise.",
    href: "/produit/magnesium",
    badge: "Best-seller",
  },
  melatonine: {
    name: "Complexe Mélatonine",
    tag: "Sommeil",
    price: "22,90€",
    priceNum: 22.9,
    img: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=600&q=85&fit=crop",
    desc: "Mélatonine 1,9mg + L-Théanine 100mg — sommeil profond restauré.",
    href: "/produit/melatonine",
    badge: "Nouveau",
  },
  vitamineDK: {
    name: "Vitamine D3+K2",
    tag: "Immunité & Énergie",
    price: "14,90€",
    priceNum: 14.9,
    img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=85&fit=crop",
    desc: "D3 2000 UI + K2 MK-7 100mcg — le duo immunité cliniquement prouvé.",
    href: "/produit/vitamine-d3",
    badge: "Essentiel",
  },
  packTrio: {
    name: "Pack Trio Essentiel",
    tag: "Programme complet",
    price: "49,90€",
    priceNum: 49.9,
    img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=85&fit=crop",
    desc: "Les 3 essentiels OXYVYR réunis — économisez 12€ par rapport à l'achat séparé.",
    href: "/produit/pack-trio",
    badge: "−17%",
  },
};

// ─── Recommendation logic ─────────────────────────────────────────────────────
function getRecommendation(a: Answers): { main: Product; secondary: Product; bundle: Product; discount: number; saving: string } {
  let main: Product;
  let secondary: Product;

  switch (a.goal) {
    case "Mieux dormir":
      main = PRODUCTS.melatonine;
      secondary = PRODUCTS.magnesium;
      break;
    case "Renforcer mon immunité":
    case "Soulager mes articulations":
      main = PRODUCTS.vitamineDK;
      secondary = PRODUCTS.magnesium;
      break;
    default: // Énergie, Stress
      main = PRODUCTS.magnesium;
      secondary = PRODUCTS.melatonine;
  }

  const bundle = PRODUCTS.packTrio;
  const separateTotal = main.priceNum + secondary.priceNum + PRODUCTS.vitamineDK.priceNum;
  const saving = (separateTotal - bundle.priceNum).toFixed(0);

  return { main, secondary, bundle, discount: 17, saving: `${saving}€` };
}

// ─── Persona ──────────────────────────────────────────────────────────────────
function getPersona(a: Answers): string {
  if (a.firstName && a.firstName.trim()) return a.firstName.trim();
  if (a.goal === "Mieux dormir") return "Sophie";
  if (a.goal === "Gérer mon stress" && a.age === "18-30") return "Mehdi";
  if ((a.goal === "Renforcer mon immunité" || a.goal === "Soulager mes articulations") && (a.age === "45-60" || a.age === "60+")) return "Nathalie";
  return "Thomas";
}

// ─── Steps data ───────────────────────────────────────────────────────────────
const STEPS = [
  {
    id: "goal",
    question: "Quel est votre objectif principal ?",
    subtitle: "Choisissez ce qui vous correspond le mieux",
    options: [
      { label: "Retrouver mon énergie", icon: "⚡", desc: "Fatigue chronique, coups de pompe" },
      { label: "Mieux dormir", icon: "🌙", desc: "Endormissement difficile, réveil fatigué" },
      { label: "Gérer mon stress", icon: "🧘", desc: "Anxiété, irritabilité, tension" },
      { label: "Renforcer mon immunité", icon: "🛡️", desc: "Tomber malade souvent, énergie basse" },
      { label: "Soulager mes articulations", icon: "🦴", desc: "Raideurs, douleurs, mobilité" },
    ],
  },
  {
    id: "duration",
    question: "Depuis combien de temps ressentez-vous ça ?",
    subtitle: "Cela nous aide à calibrer votre protocole",
    options: [
      { label: "Quelques semaines", icon: "📅", desc: "Récent — on peut agir vite" },
      { label: "Quelques mois", icon: "🗓️", desc: "Installé — protocole progressif" },
      { label: "Depuis longtemps", icon: "⏳", desc: "Chronique — approche intensive" },
    ],
  },
  {
    id: "experience",
    question: "Avez-vous déjà pris des compléments alimentaires ?",
    subtitle: "On adapte nos recommandations à votre profil",
    options: [
      { label: "Jamais", icon: "🆕", desc: "Première fois — on part de zéro" },
      { label: "Oui, sans résultat", icon: "😔", desc: "Mauvaises formules ou mauvais dosages" },
      { label: "Oui, avec résultat", icon: "✅", desc: "Vous savez que ça fonctionne" },
    ],
  },
  {
    id: "age",
    question: "Quel est votre âge ?",
    subtitle: "Les besoins nutritionnels varient selon l'âge",
    options: [
      { label: "18-30 ans", icon: "🌱", desc: "Étudiants, actifs, sportifs" },
      { label: "30-45 ans", icon: "💼", desc: "Professionnels, parents actifs" },
      { label: "45-60 ans", icon: "🎯", desc: "Transition, prévention, énergie" },
      { label: "60+ ans", icon: "🌿", desc: "Vitalité, immunité, articulations" },
    ],
  },
];

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "#fff", borderBottom: "1px solid #E2EAE3", boxShadow: "0 2px 16px rgba(0,0,0,0.05)" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 60, padding: "0 20px", maxWidth: 1200, margin: "0 auto" }}>
        <a href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center" }}>
          <span style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 900, fontSize: 20, color: "#1A3F23", letterSpacing: "-0.03em" }}>OXY</span>
          <span style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 900, fontSize: 20, color: "#3D8B5A", letterSpacing: "-0.03em" }}>VYR</span>
        </a>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <ShieldCheck size={14} color="#3D8B5A" />
          <span style={{ fontSize: 12, color: "#4A5C4E", fontWeight: 500 }}>Diagnostic 100% gratuit — sans engagement</span>
        </div>
      </div>
    </nav>
  );
}

// ─── Progress bar ─────────────────────────────────────────────────────────────
function ProgressBar({ step, total }: { step: number; total: number }) {
  const pct = Math.round((step / total) * 100);
  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: "#3D8B5A" }}>Étape {step} sur {total}</span>
        <span style={{ fontSize: 12, color: "#9EA99F" }}>{pct}% complété</span>
      </div>
      <div style={{ height: 6, background: "#E8F0EA", borderRadius: 100, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${pct}%`, background: "linear-gradient(90deg, #1A3F23, #3D8B5A)", borderRadius: 100, transition: "width 0.4s cubic-bezier(0.4,0,0.2,1)" }} />
      </div>
    </div>
  );
}

// ─── Option card ──────────────────────────────────────────────────────────────
function OptionCard({ icon, label, desc, selected, onClick }: { icon: string; label: string; desc: string; selected: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} style={{
      width: "100%", background: selected ? "#F0FBF4" : "#fff",
      border: `2px solid ${selected ? "#1A3F23" : "#E2EAE3"}`,
      borderRadius: 16, padding: "16px 18px", cursor: "pointer", textAlign: "left",
      display: "flex", alignItems: "center", gap: 14, transition: "all 0.18s ease",
      boxShadow: selected ? "0 0 0 3px rgba(26,63,35,0.08)" : "0 1px 4px rgba(0,0,0,0.04)",
    }}>
      <span style={{ fontSize: 26, flexShrink: 0, lineHeight: 1 }}>{icon}</span>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: "#0D1B0F", marginBottom: 2 }}>{label}</div>
        <div style={{ fontSize: 12, color: "#6B7B6E" }}>{desc}</div>
      </div>
      <div style={{ width: 22, height: 22, borderRadius: "50%", border: `2px solid ${selected ? "#1A3F23" : "#D0D9D2"}`, background: selected ? "#1A3F23" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.18s" }}>
        {selected && <Check size={12} color="#fff" strokeWidth={3} />}
      </div>
    </button>
  );
}

// ─── Result product card ──────────────────────────────────────────────────────
function ResultCard({ product, label, labelColor = "#1A3F23", highlight = false }: { product: Product; label: string; labelColor?: string; highlight?: boolean }) {
  return (
    <div style={{ background: highlight ? "#F0FBF4" : "#fff", border: `2px solid ${highlight ? "#1A3F23" : "#E2EAE3"}`, borderRadius: 20, overflow: "hidden" }}>
      <div style={{ display: "flex", gap: 0, flexDirection: "column" }}>
        <div style={{ position: "relative" }}>
          <img src={product.img} alt={product.name} style={{ width: "100%", height: 160, objectFit: "cover", display: "block" }} />
          <div style={{ position: "absolute", top: 12, left: 12, background: labelColor, color: "#fff", fontSize: 10, fontWeight: 800, letterSpacing: "0.08em", padding: "4px 10px", borderRadius: 100 }}>
            {label}
          </div>
          {product.badge && (
            <div style={{ position: "absolute", top: 12, right: 12, background: "#fff", color: "#1A3F23", fontSize: 10, fontWeight: 800, padding: "4px 10px", borderRadius: 100, boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
              {product.badge}
            </div>
          )}
        </div>
        <div style={{ padding: "16px 18px 18px" }}>
          <div style={{ fontSize: 10, fontWeight: 800, color: "#3D8B5A", letterSpacing: "0.1em", marginBottom: 4 }}>{product.tag.toUpperCase()}</div>
          <div style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 800, fontSize: 16, color: "#0D1B0F", marginBottom: 6, lineHeight: 1.2 }}>{product.name}</div>
          <p style={{ fontSize: 12, color: "#4A5C4E", lineHeight: 1.55, margin: "0 0 14px" }}>{product.desc}</p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 900, fontSize: 20, color: "#1A3F23" }}>{product.price}</span>
            <a href={product.href} style={{ display: "inline-flex", alignItems: "center", gap: 6, background: highlight ? "#1A3F23" : "#F0F4F0", color: highlight ? "#fff" : "#1A3F23", fontSize: 12, fontWeight: 700, padding: "9px 16px", borderRadius: 100, textDecoration: "none", transition: "all 0.2s" }}>
              Ajouter <ArrowRight size={12} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Confetti ─────────────────────────────────────────────────────────────────
function Confetti() {
  const colors = ["#1A3F23", "#3D8B5A", "#7DD9A0", "#C14B2A", "#F5A623", "#5B6EBF"];
  const pieces = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    color: colors[i % colors.length],
    left: Math.random() * 100,
    delay: Math.random() * 0.8,
    size: Math.random() * 8 + 6,
    duration: Math.random() * 1.5 + 1.5,
  }));
  return (
    <div style={{ position: "fixed", top: 0, left: 0, right: 0, pointerEvents: "none", zIndex: 999, overflow: "hidden", height: "100vh" }}>
      {pieces.map(p => (
        <div key={p.id} style={{
          position: "absolute", top: -20, left: `${p.left}%`,
          width: p.size, height: p.size, background: p.color, borderRadius: 2,
          animation: `confettiFall ${p.duration}s ${p.delay}s ease-in forwards`,
        }} />
      ))}
      <style>{`
        @keyframes confettiFall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

// ─── Quiz step ────────────────────────────────────────────────────────────────
function QuizStep({ step, answers, onAnswer, onBack }: { step: typeof STEPS[0]; answers: Answers; onAnswer: (val: string) => void; onBack: () => void }) {
  const stepIndex = STEPS.findIndex(s => s.id === step.id);
  const current = (answers as Record<string, string | undefined>)[step.id];

  return (
    <div style={{ animation: "slideIn 0.3s ease forwards" }}>
      <style>{`@keyframes slideIn { from { opacity:0; transform:translateX(24px); } to { opacity:1; transform:translateX(0); } }`}</style>

      <ProgressBar step={stepIndex + 1} total={5} />

      {stepIndex > 0 && (
        <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", cursor: "pointer", color: "#6B7B6E", fontSize: 13, fontWeight: 600, padding: "0 0 20px", marginLeft: -4 }}>
          <ChevronLeft size={16} /> Retour
        </button>
      )}

      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 900, fontSize: "clamp(20px,4vw,28px)", color: "#0D1B0F", lineHeight: 1.2, marginBottom: 8, letterSpacing: "-0.02em" }}>
          {step.question}
        </h2>
        <p style={{ fontSize: 14, color: "#6B7B6E", margin: 0 }}>{step.subtitle}</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {step.options.map(opt => (
          <OptionCard
            key={opt.label}
            icon={opt.icon}
            label={opt.label}
            desc={opt.desc}
            selected={current === opt.label}
            onClick={() => onAnswer(opt.label)}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Email step ───────────────────────────────────────────────────────────────
function EmailStep({ answers, onSubmit, onBack }: { answers: Answers; onSubmit: (email: string, firstName: string) => void; onBack: () => void }) {
  const [email, setEmail] = useState(answers.email || "");
  const [firstName, setFirstName] = useState(answers.firstName || "");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@") || !email.includes(".")) {
      setError("Entrez une adresse email valide");
      return;
    }
    onSubmit(email, firstName);
  }

  return (
    <div style={{ animation: "slideIn 0.3s ease forwards" }}>
      <style>{`@keyframes slideIn { from { opacity:0; transform:translateX(24px); } to { opacity:1; transform:translateX(0); } }`}</style>

      <ProgressBar step={5} total={5} />

      <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", cursor: "pointer", color: "#6B7B6E", fontSize: 13, fontWeight: 600, padding: "0 0 20px", marginLeft: -4 }}>
        <ChevronLeft size={16} /> Retour
      </button>

      <div style={{ marginBottom: 28 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#E8F5EE", borderRadius: 100, padding: "6px 14px", marginBottom: 14 }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: "#1A3F23" }}>🎯 Votre profil est prêt !</span>
        </div>
        <h2 style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 900, fontSize: "clamp(20px,4vw,28px)", color: "#0D1B0F", lineHeight: 1.2, marginBottom: 8, letterSpacing: "-0.02em" }}>
          Où envoyer vos recommandations personnalisées ?
        </h2>
        <p style={{ fontSize: 14, color: "#6B7B6E", margin: 0, lineHeight: 1.6 }}>
          Votre protocole sur-mesure + 10% de réduction sur votre première commande.
        </p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div>
          <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#0D1B0F", marginBottom: 6 }}>Prénom (optionnel)</label>
          <input
            type="text"
            placeholder="Votre prénom"
            value={firstName}
            onChange={e => setFirstName(e.target.value)}
            style={{ width: "100%", padding: "13px 16px", border: "2px solid #E2EAE3", borderRadius: 12, fontSize: 15, fontFamily: "'Red Hat Text',sans-serif", color: "#0D1B0F", background: "#fff", outline: "none", boxSizing: "border-box", transition: "border-color 0.2s" }}
            onFocus={e => e.target.style.borderColor = "#1A3F23"}
            onBlur={e => e.target.style.borderColor = "#E2EAE3"}
          />
        </div>
        <div>
          <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#0D1B0F", marginBottom: 6 }}>Email *</label>
          <input
            ref={inputRef}
            type="email"
            placeholder="votre@email.com"
            value={email}
            onChange={e => { setEmail(e.target.value); setError(""); }}
            style={{ width: "100%", padding: "13px 16px", border: `2px solid ${error ? "#C14B2A" : "#E2EAE3"}`, borderRadius: 12, fontSize: 15, fontFamily: "'Red Hat Text',sans-serif", color: "#0D1B0F", background: "#fff", outline: "none", boxSizing: "border-box", transition: "border-color 0.2s" }}
            onFocus={e => e.target.style.borderColor = error ? "#C14B2A" : "#1A3F23"}
            onBlur={e => e.target.style.borderColor = error ? "#C14B2A" : "#E2EAE3"}
          />
          {error && <p style={{ margin: "6px 0 0", fontSize: 12, color: "#C14B2A" }}>{error}</p>}
        </div>

        <button type="submit" style={{ width: "100%", background: "#1A3F23", color: "#fff", fontFamily: "'Red Hat Display',sans-serif", fontWeight: 800, fontSize: 15, padding: "15px 20px", borderRadius: 100, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 4, transition: "background 0.2s" }}
          onMouseEnter={e => (e.currentTarget.style.background = "#2E6B42")}
          onMouseLeave={e => (e.currentTarget.style.background = "#1A3F23")}
        >
          Voir mes recommandations personnalisées <ArrowRight size={16} />
        </button>
      </form>

      <div style={{ marginTop: 16, display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
        {["🔒 Données protégées", "0 spam", "Désabonnement en 1 clic"].map(t => (
          <span key={t} style={{ fontSize: 11, color: "#9EA99F" }}>{t}</span>
        ))}
      </div>
    </div>
  );
}

// ─── Result page ──────────────────────────────────────────────────────────────
function ResultPage({ answers }: { answers: Answers }) {
  const { main, secondary, bundle, saving } = getRecommendation(answers);
  const persona = getPersona(answers);
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShowConfetti(false), 4000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{ animation: "fadeIn 0.5s ease forwards" }}>
      <style>{`@keyframes fadeIn { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }`}</style>
      {showConfetti && <Confetti />}

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 36 }}>
        <div style={{ width: 64, height: 64, background: "#E8F5EE", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontSize: 28 }}>🎯</div>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#E8F5EE", borderRadius: 100, padding: "6px 16px", marginBottom: 14 }}>
          <Check size={13} color="#1A3F23" strokeWidth={3} />
          <span style={{ fontSize: 12, fontWeight: 700, color: "#1A3F23" }}>Analyse complète — protocole personnalisé</span>
        </div>
        <h2 style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 900, fontSize: "clamp(22px,4vw,34px)", color: "#0D1B0F", lineHeight: 1.15, letterSpacing: "-0.02em", margin: "0 0 12px" }}>
          {persona}, voici votre protocole<br />
          <span style={{ color: "#3D8B5A" }}>sur-mesure OXYVYR</span>
        </h2>
        <p style={{ fontSize: 14, color: "#4A5C4E", lineHeight: 1.65, maxWidth: 460, margin: "0 auto" }}>
          Basé sur vos réponses : <strong>{answers.goal?.toLowerCase()}</strong>, depuis <strong>{answers.duration?.toLowerCase()}</strong>.
          Voici la combinaison qui vous correspond.
        </p>
      </div>

      {/* Recommandation principale */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.1em", color: "#1A3F23", marginBottom: 10 }}>✦ RECOMMANDATION PRINCIPALE</div>
        <ResultCard product={main} label="Priorité #1" labelColor="#1A3F23" highlight />
      </div>

      {/* Produit complémentaire */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.1em", color: "#5B6EBF", marginBottom: 10 }}>+ PRODUIT COMPLÉMENTAIRE</div>
        <ResultCard product={secondary} label="Associé recommandé" labelColor="#5B6EBF" />
      </div>

      {/* Bundle CTA */}
      <div style={{ background: "linear-gradient(135deg, #1A3F23 0%, #2E6B42 100%)", borderRadius: 24, padding: "28px 24px", marginBottom: 32 }}>
        <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.12em", color: "#7DD9A0", marginBottom: 10 }}>🔥 OFFRE RECOMMANDÉE POUR {persona.toUpperCase()}</div>
        <div style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 900, fontSize: 22, color: "#fff", lineHeight: 1.2, marginBottom: 8 }}>
          Pack Trio Essentiel<br />
          <span style={{ color: "#7DD9A0" }}>Économisez {saving}</span>
        </div>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.78)", lineHeight: 1.65, margin: "0 0 18px" }}>
          {main.name} + {secondary.name} + Vitamine D3+K2 réunis. La solution complète pour {answers.goal?.toLowerCase() ?? "votre objectif"}, avec un protocole de 3 mois optimisé.
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18, flexWrap: "wrap" }}>
          <span style={{ fontFamily: "'Red Hat Display',sans-serif", fontWeight: 900, fontSize: 28, color: "#fff" }}>49,90€</span>
          <span style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", textDecoration: "line-through" }}>{(main.priceNum + secondary.priceNum + PRODUCTS.vitamineDK.priceNum).toFixed(2).replace(".", ",")}€</span>
          <span style={{ background: "#C14B2A", color: "#fff", fontSize: 11, fontWeight: 800, padding: "4px 10px", borderRadius: 100 }}>−17%</span>
        </div>
        <a href={bundle.href} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "#fff", color: "#1A3F23", fontFamily: "'Red Hat Display',sans-serif", fontWeight: 800, fontSize: 15, padding: "14px 20px", borderRadius: 100, textDecoration: "none", transition: "background 0.2s" }}>
          Choisir le Pack Trio — 49,90€ <ArrowRight size={16} />
        </a>
      </div>

      {/* Trust */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginBottom: 32 }}>
        {[
          { icon: <Truck size={14} color="#3D8B5A" />, text: "Livraison offerte dès 40€" },
          { icon: <RotateCcw size={14} color="#3D8B5A" />, text: "Satisfait ou remboursé 30j" },
          { icon: <ShieldCheck size={14} color="#3D8B5A" />, text: "Paiement sécurisé" },
        ].map((t, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            {t.icon}
            <span style={{ fontSize: 12, color: "#4A5C4E", fontWeight: 500 }}>{t.text}</span>
          </div>
        ))}
      </div>

      {/* Social proof */}
      <div style={{ background: "#F5F7F5", borderRadius: 20, padding: "20px 22px", marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 2, marginBottom: 6 }}>
          {[1,2,3,4,5].map(s => <Star key={s} size={14} color="#F5A623" fill="#F5A623" />)}
        </div>
        <p style={{ fontSize: 13, color: "#3B4D3E", lineHeight: 1.7, margin: "0 0 10px", fontStyle: "italic" }}>
          "Après ce quiz, j'ai commandé le Pack Trio. En 3 semaines, je dors enfin 7h sans me réveiller. Les dosages sont sérieux, pas du tout comme les magnésiums en pharmacie."
        </p>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#0D1B0F" }}>Claire M. — Lyon · <span style={{ color: "#3D8B5A", fontWeight: 500 }}>Achat vérifié</span></div>
      </div>

      <div style={{ textAlign: "center" }}>
        <a href="/" style={{ fontSize: 13, color: "#6B7B6E", textDecoration: "underline" }}>← Retour à l'accueil</a>
      </div>
    </div>
  );
}

// ─── Main quiz page ───────────────────────────────────────────────────────────
export default function QuizPage() {
  const [currentStep, setCurrentStep] = useState(0); // 0-3 = quiz steps, 4 = email, 5 = result
  const [answers, setAnswers] = useState<Answers>({});
  const containerRef = useRef<HTMLDivElement>(null);

  function scrollTop() {
    containerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleAnswer(stepId: string, value: string) {
    setAnswers(prev => ({ ...prev, [stepId]: value }));
    setTimeout(() => {
      setCurrentStep(s => s + 1);
      scrollTop();
    }, 220);
  }

  function handleEmailSubmit(email: string, firstName: string) {
    setAnswers(prev => ({ ...prev, email, firstName }));
    setCurrentStep(5);
    scrollTop();
  }

  function handleBack() {
    setCurrentStep(s => s - 1);
    scrollTop();
  }

  return (
    <div style={{ background: "#FAFCFA", minHeight: "100vh" }}>
      <Navbar />
      <div style={{ paddingTop: 60 }}>
        <div ref={containerRef} style={{ maxWidth: 560, margin: "0 auto", padding: "40px 20px 80px" }}>

          {currentStep < STEPS.length && (
            <QuizStep
              step={STEPS[currentStep]}
              answers={answers}
              onAnswer={(val) => handleAnswer(STEPS[currentStep].id, val)}
              onBack={handleBack}
            />
          )}

          {currentStep === 4 && (
            <EmailStep
              answers={answers}
              onSubmit={handleEmailSubmit}
              onBack={handleBack}
            />
          )}

          {currentStep === 5 && (
            <ResultPage answers={answers} />
          )}

        </div>
      </div>
    </div>
  );
}
