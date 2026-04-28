import { useState, useEffect } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const SERVICES = [
  {
    nom: "Spa & Bien-être",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80",
    icon: "✦",
    description: "Un sanctuaire de sérénité avec soins sur mesure.",
  },
  {
    nom: "Restaurant Gastronomique",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
    icon: "✦",
    description: "Cuisine étoilée face à la Méditerranée.",
  },
  {
    nom: "Piscine Infinity",
    image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=600&q=80",
    icon: "✦",
    description: "Piscine à débordement avec vue panoramique sur la mer.",
  },
  {
    nom: "Conciergerie Privée",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80",
    icon: "✦",
    description: "Service personnalisé 24h/24, 7j/7 pour chaque désir.",
  },
];

const CHAMBRES = [
  {
    nom: "Suite Horizon",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
    prix: 480,
    description: "Vue mer panoramique, lit king-size, terrasse privée avec jacuzzi plein air.",
  },
  {
    nom: "Chambre Jardin",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    prix: 290,
    description: "Élégance provençale, accès direct au jardin d'oliviers, salle de bain en marbre.",
  },
  {
    nom: "Suite Royale",
    image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=80",
    prix: 980,
    description: "Notre fleuron absolu. Salon séparé, chef privé, butler attitré et vue à 360°.",
  },
];

// ─── LOGO ─────────────────────────────────────────────────────────────────────

function Logo({ dark = false }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="18" cy="18" r="17" stroke={dark ? "#C9A96E" : "#C9A96E"} strokeWidth="1.5" />
        <path d="M18 6 L22 16 H14 Z" fill={dark ? "#C9A96E" : "#C9A96E"} />
        <path d="M10 20 Q18 14 26 20 Q18 30 10 20Z" fill="none" stroke={dark ? "#C9A96E" : "#C9A96E"} strokeWidth="1.2" />
        <line x1="18" y1="16" x2="18" y2="28" stroke={dark ? "#C9A96E" : "#C9A96E"} strokeWidth="1" />
      </svg>
      <div>
        <div style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "18px",
          fontWeight: "700",
          letterSpacing: "0.12em",
          color: dark ? "#1a1a2e" : "#fff",
          lineHeight: 1.1,
        }}>
          BELMARE
        </div>
        <div style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "9px",
          letterSpacing: "0.35em",
          color: "#C9A96E",
          textTransform: "uppercase",
        }}>
          Hôtel & Spa
        </div>
      </div>
    </div>
  );
}

// ─── HEADER ──────────────────────────────────────────────────────────────────

function Header({ activeSection, setActiveSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = ["accueil", "services", "chambres", "contact"];

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(id);
    setMenuOpen(false);
  };

  return (
    <header style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      transition: "all 0.4s ease",
      background: scrolled ? "rgba(10,10,20,0.97)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(201,169,110,0.2)" : "none",
      padding: scrolled ? "12px 48px" : "24px 48px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
    }}>
      <Logo dark={false} />

      {/* Desktop nav */}
      <nav style={{ display: "flex", gap: "40px", alignItems: "center" }}>
        {navItems.map(item => (
          <button
            key={item}
            onClick={() => scrollTo(item)}
            style={{
              background: "none", border: "none", cursor: "pointer",
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "13px", letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: activeSection === item ? "#C9A96E" : "rgba(255,255,255,0.75)",
              transition: "color 0.3s",
              padding: "4px 0",
              borderBottom: activeSection === item ? "1px solid #C9A96E" : "1px solid transparent",
            }}
          >
            {item}
          </button>
        ))}
        <button
          onClick={() => scrollTo("contact")}
          style={{
            background: "transparent",
            border: "1px solid #C9A96E",
            color: "#C9A96E",
            padding: "8px 24px",
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "12px", letterSpacing: "0.2em",
            textTransform: "uppercase",
            cursor: "pointer",
            transition: "all 0.3s",
          }}
          onMouseEnter={e => { e.target.style.background = "#C9A96E"; e.target.style.color = "#0a0a14"; }}
          onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = "#C9A96E"; }}
        >
          Réserver
        </button>
      </nav>
    </header>
  );
}

// ─── ACCUEIL ─────────────────────────────────────────────────────────────────

function Accueil() {
  return (
    <section id="accueil" style={{
      height: "100vh", position: "relative",
      display: "flex", alignItems: "center", justifyContent: "center",
      overflow: "hidden",
    }}>
      {/* Background image */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=90')",
        backgroundSize: "cover", backgroundPosition: "center",
        filter: "brightness(0.45)",
      }} />

      {/* Overlay gradient */}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to bottom, rgba(10,10,20,0.3) 0%, rgba(10,10,20,0.15) 40%, rgba(10,10,20,0.6) 100%)",
      }} />

      {/* Content */}
      <div style={{
        position: "relative", textAlign: "center", color: "#fff",
        animation: "fadeInUp 1.2s ease both",
      }}>
        <p style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "13px", letterSpacing: "0.4em",
          textTransform: "uppercase", color: "#C9A96E",
          marginBottom: "20px",
        }}>
          Côte d'Azur · Depuis 1924
        </p>
        <h1 style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "clamp(52px, 8vw, 96px)",
          fontWeight: "400",
          lineHeight: 1.05,
          letterSpacing: "0.04em",
          margin: "0 0 24px",
          textShadow: "0 4px 32px rgba(0,0,0,0.4)",
        }}>
          L'Art de Vivre<br />
          <em style={{ fontStyle: "italic" }}>au Bord de Mer</em>
        </h1>
        <p style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "20px", fontWeight: "300",
          color: "rgba(255,255,255,0.8)",
          marginBottom: "48px", maxWidth: "520px",
          marginLeft: "auto", marginRight: "auto",
          lineHeight: 1.6,
        }}>
          Un palace d'exception niché sur les hauteurs de la Méditerranée, où chaque séjour devient une œuvre d'art.
        </p>
        <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
          <button
            onClick={() => document.getElementById("chambres")?.scrollIntoView({ behavior: "smooth" })}
            style={{
              background: "#C9A96E", border: "none", color: "#0a0a14",
              padding: "16px 48px",
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "14px", letterSpacing: "0.2em",
              textTransform: "uppercase", cursor: "pointer",
              transition: "all 0.3s",
            }}
            onMouseEnter={e => e.target.style.background = "#b8935a"}
            onMouseLeave={e => e.target.style.background = "#C9A96E"}
          >
            Découvrir
          </button>
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            style={{
              background: "transparent", border: "1px solid rgba(255,255,255,0.5)",
              color: "#fff",
              padding: "16px 48px",
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "14px", letterSpacing: "0.2em",
              textTransform: "uppercase", cursor: "pointer",
              transition: "all 0.3s",
            }}
            onMouseEnter={e => { e.target.style.borderColor = "#C9A96E"; e.target.style.color = "#C9A96E"; }}
            onMouseLeave={e => { e.target.style.borderColor = "rgba(255,255,255,0.5)"; e.target.style.color = "#fff"; }}
          >
            Réserver
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute", bottom: "40px", left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: "8px",
        animation: "pulse 2s ease-in-out infinite",
      }}>
        <div style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "11px", letterSpacing: "0.3em", color: "rgba(255,255,255,0.5)",
          textTransform: "uppercase",
        }}>Scroll</div>
        <div style={{
          width: "1px", height: "40px",
          background: "linear-gradient(to bottom, rgba(201,169,110,0.8), transparent)",
        }} />
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&display=swap');
        @keyframes fadeInUp { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
        @keyframes pulse { 0%,100%{opacity:0.6} 50%{opacity:1} }
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; background: #0a0a14; }
      `}</style>
    </section>
  );
}

// ─── SERVICE CARD ─────────────────────────────────────────────────────────────

function ServiceCard({ nom, image, description }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative", overflow: "hidden",
        cursor: "pointer",
        height: "320px",
        transition: "transform 0.4s ease",
        transform: hovered ? "scale(1.02)" : "scale(1)",
      }}
    >
      <img
        src={image}
        alt={nom}
        style={{
          width: "100%", height: "100%", objectFit: "cover",
          transition: "transform 0.6s ease",
          transform: hovered ? "scale(1.08)" : "scale(1)",
        }}
      />
      <div style={{
        position: "absolute", inset: 0,
        background: hovered
          ? "linear-gradient(to top, rgba(10,10,20,0.92) 0%, rgba(10,10,20,0.5) 60%, transparent)"
          : "linear-gradient(to top, rgba(10,10,20,0.7) 0%, transparent 60%)",
        transition: "all 0.4s ease",
        display: "flex", flexDirection: "column", justifyContent: "flex-end",
        padding: "28px",
      }}>
        <div style={{
          width: "30px", height: "1px", background: "#C9A96E",
          marginBottom: "12px",
        }} />
        <h3 style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "22px", fontWeight: "400",
          color: "#fff", margin: "0 0 8px",
        }}>
          {nom}
        </h3>
        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "15px", color: "rgba(255,255,255,0.75)",
          margin: 0, lineHeight: 1.5,
          opacity: hovered ? 1 : 0,
          transform: hovered ? "translateY(0)" : "translateY(10px)",
          transition: "all 0.4s ease",
        }}>
          {description}
        </p>
      </div>
    </div>
  );
}

// ─── SERVICES ────────────────────────────────────────────────────────────────

function Services() {
  return (
    <section id="services" style={{
      background: "#0a0a14",
      padding: "120px 48px",
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "72px" }}>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "12px", letterSpacing: "0.4em",
            textTransform: "uppercase", color: "#C9A96E",
            marginBottom: "16px",
          }}>
            Nos Prestations
          </p>
          <h2 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(36px, 5vw, 56px)",
            fontWeight: "400", color: "#fff",
            margin: "0 0 20px", lineHeight: 1.2,
          }}>
            Une Expérience<br />
            <em style={{ color: "#C9A96E" }}>Incomparable</em>
          </h2>
          <div style={{ width: "60px", height: "1px", background: "#C9A96E", margin: "0 auto" }} />
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "3px",
        }}>
          {SERVICES.map(service => (
            <ServiceCard key={service.nom} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CHAMBRE CARD ────────────────────────────────────────────────────────────

function ChambreCard({ nom, image, prix, description }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#0f0f1e",
        border: "1px solid rgba(201,169,110,0.15)",
        overflow: "hidden",
        transition: "all 0.4s ease",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hovered ? "0 24px 64px rgba(0,0,0,0.5)" : "none",
      }}
    >
      <div style={{ position: "relative", height: "260px", overflow: "hidden" }}>
        <img
          src={image}
          alt={nom}
          style={{
            width: "100%", height: "100%", objectFit: "cover",
            transition: "transform 0.6s ease",
            transform: hovered ? "scale(1.06)" : "scale(1)",
          }}
        />
        <div style={{
          position: "absolute", top: "20px", right: "20px",
          background: "rgba(10,10,20,0.85)", backdropFilter: "blur(8px)",
          border: "1px solid rgba(201,169,110,0.4)",
          padding: "8px 16px",
        }}>
          <span style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "18px", color: "#C9A96E",
          }}>
            {prix}€
          </span>
          <span style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "11px", color: "rgba(255,255,255,0.5)",
            display: "block", letterSpacing: "0.15em",
          }}>
            / nuit
          </span>
        </div>
      </div>

      <div style={{ padding: "32px" }}>
        <div style={{ width: "24px", height: "1px", background: "#C9A96E", marginBottom: "16px" }} />
        <h3 style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "24px", fontWeight: "400",
          color: "#fff", margin: "0 0 12px",
        }}>
          {nom}
        </h3>
        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "16px", color: "rgba(255,255,255,0.65)",
          margin: "0 0 28px", lineHeight: 1.6,
        }}>
          {description}
        </p>
        <button
          onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          style={{
            background: "transparent",
            border: "1px solid rgba(201,169,110,0.5)",
            color: "#C9A96E",
            padding: "12px 32px",
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "12px", letterSpacing: "0.2em",
            textTransform: "uppercase",
            cursor: "pointer",
            transition: "all 0.3s",
            width: "100%",
          }}
          onMouseEnter={e => { e.target.style.background = "#C9A96E"; e.target.style.color = "#0a0a14"; }}
          onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = "#C9A96E"; }}
        >
          Réserver cette chambre
        </button>
      </div>
    </div>
  );
}

// ─── CHAMBRES ────────────────────────────────────────────────────────────────

function Chambres() {
  return (
    <section id="chambres" style={{
      background: "#070710",
      padding: "120px 48px",
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "72px" }}>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "12px", letterSpacing: "0.4em",
            textTransform: "uppercase", color: "#C9A96E",
            marginBottom: "16px",
          }}>
            Hébergements
          </p>
          <h2 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(36px, 5vw, 56px)",
            fontWeight: "400", color: "#fff",
            margin: "0 0 20px",
          }}>
            Nos Chambres & Suites
          </h2>
          <div style={{ width: "60px", height: "1px", background: "#C9A96E", margin: "0 auto" }} />
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "24px",
        }}>
          {CHAMBRES.map(chambre => (
            <ChambreCard key={chambre.nom} {...chambre} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT ─────────────────────────────────────────────────────────────────

function Contact() {
  const [form, setForm] = useState({ nom: "", email: "", dates: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ nom: "", email: "", dates: "", message: "" });
  };

  const inputStyle = {
    width: "100%", background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(201,169,110,0.25)",
    color: "#fff",
    padding: "14px 18px",
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: "16px",
    outline: "none",
    transition: "border-color 0.3s",
  };

  return (
    <section id="contact" style={{
      background: "#0a0a14",
      padding: "120px 48px",
      position: "relative", overflow: "hidden",
    }}>
      {/* Decorative background text */}
      <div style={{
        position: "absolute", top: "40px", right: "-20px",
        fontFamily: "'Playfair Display', serif",
        fontSize: "200px", fontWeight: "700",
        color: "rgba(201,169,110,0.03)",
        lineHeight: 1, userSelect: "none", pointerEvents: "none",
      }}>
        BELMARE
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative" }}>
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "start",
        }}>
          {/* Left info */}
          <div>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "12px", letterSpacing: "0.4em",
              textTransform: "uppercase", color: "#C9A96E",
              marginBottom: "16px",
            }}>
              Contact & Réservations
            </p>
            <h2 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(36px, 4vw, 52px)",
              fontWeight: "400", color: "#fff",
              margin: "0 0 32px", lineHeight: 1.2,
            }}>
              Planifiez<br />
              <em style={{ color: "#C9A96E" }}>Votre Séjour</em>
            </h2>
            <div style={{ width: "60px", height: "1px", background: "#C9A96E", marginBottom: "40px" }} />

            {[
              ["Adresse", "12 Promenade des Palmiers\n06000 Nice, France"],
              ["Téléphone", "+33 4 93 00 00 00"],
              ["Email", "reservation@hotel-belmare.fr"],
              ["Check-in / Check-out", "15h00 – 12h00"],
            ].map(([label, value]) => (
              <div key={label} style={{ marginBottom: "28px" }}>
                <p style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "11px", letterSpacing: "0.3em",
                  textTransform: "uppercase", color: "#C9A96E",
                  margin: "0 0 6px",
                }}>
                  {label}
                </p>
                <p style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "17px", color: "rgba(255,255,255,0.8)",
                  margin: 0, lineHeight: 1.5,
                  whiteSpace: "pre-line",
                }}>
                  {value}
                </p>
              </div>
            ))}
          </div>

          {/* Right form */}
          <div>
            {sent ? (
              <div style={{
                padding: "48px", textAlign: "center",
                border: "1px solid rgba(201,169,110,0.3)",
                background: "rgba(201,169,110,0.05)",
              }}>
                <div style={{ fontSize: "32px", marginBottom: "16px", color: "#C9A96E" }}>✦</div>
                <p style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "22px", color: "#fff", margin: "0 0 12px",
                }}>
                  Demande reçue
                </p>
                <p style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "16px", color: "rgba(255,255,255,0.6)",
                }}>
                  Notre équipe vous contactera dans les 24 heures.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {[
                  { key: "nom", label: "Nom complet", type: "text" },
                  { key: "email", label: "Adresse email", type: "email" },
                  { key: "dates", label: "Dates souhaitées", type: "text" },
                ].map(({ key, label, type }) => (
                  <div key={key}>
                    <label style={{
                      display: "block",
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "11px", letterSpacing: "0.3em",
                      textTransform: "uppercase", color: "#C9A96E",
                      marginBottom: "8px",
                    }}>
                      {label}
                    </label>
                    <input
                      type={type}
                      value={form[key]}
                      onChange={e => setForm({ ...form, [key]: e.target.value })}
                      required
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = "rgba(201,169,110,0.7)"}
                      onBlur={e => e.target.style.borderColor = "rgba(201,169,110,0.25)"}
                    />
                  </div>
                ))}
                <div>
                  <label style={{
                    display: "block",
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "11px", letterSpacing: "0.3em",
                    textTransform: "uppercase", color: "#C9A96E",
                    marginBottom: "8px",
                  }}>
                    Message
                  </label>
                  <textarea
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    rows={5}
                    style={{ ...inputStyle, resize: "vertical" }}
                    onFocus={e => e.target.style.borderColor = "rgba(201,169,110,0.7)"}
                    onBlur={e => e.target.style.borderColor = "rgba(201,169,110,0.25)"}
                  />
                </div>
                <button
                  type="submit"
                  style={{
                    background: "#C9A96E", border: "none", color: "#0a0a14",
                    padding: "16px 40px",
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "14px", letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    transition: "all 0.3s",
                    marginTop: "8px",
                  }}
                  onMouseEnter={e => e.target.style.background = "#b8935a"}
                  onMouseLeave={e => e.target.style.background = "#C9A96E"}
                >
                  Envoyer ma demande
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer style={{
      background: "#070710",
      borderTop: "1px solid rgba(201,169,110,0.15)",
      padding: "48px",
      display: "flex", justifyContent: "space-between", alignItems: "center",
    }}>
      <Logo dark={false} />
      <p style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: "13px", color: "rgba(255,255,255,0.3)",
        margin: 0, letterSpacing: "0.05em",
      }}>
        © 2024 Hôtel Belmare. Tous droits réservés.
      </p>
      <div style={{ display: "flex", gap: "20px" }}>
        {["Mentions légales", "Politique de confidentialité"].map(t => (
          <a key={t} href="#" style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "12px", color: "rgba(255,255,255,0.35)",
            textDecoration: "none", letterSpacing: "0.05em",
            transition: "color 0.3s",
          }}
            onMouseEnter={e => e.target.style.color = "#C9A96E"}
            onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.35)"}
          >
            {t}
          </a>
        ))}
      </div>
    </footer>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [activeSection, setActiveSection] = useState("accueil");

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); });
      },
      { threshold: 0.5 }
    );
    ["accueil", "services", "chambres", "contact"].forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      <Accueil />
      <Services />
      <Chambres />
      <Contact />
      <Footer />
    </div>
  );
}
