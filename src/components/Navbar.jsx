import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Home", "Features", "About", "Contact"];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(255,255,255,0.95)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(0,0,0,0.08)" : "none",
      transition: "all 0.3s ease",
      padding: "0 2rem",
    }}>
      <div style={{
        maxWidth: 1200, margin: "0 auto",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 68,
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: "linear-gradient(135deg, #2563eb, #7c3aed)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M3 12L12 3L21 12V20C21 20.5523 20.5523 21 20 21H15V16H9V21H4C3.44772 21 3 20.5523 3 20V12Z"
                fill="white" />
            </svg>
          </div>
          <span style={{ fontWeight: 700, fontSize: 18, color: scrolled ? "#1a1a1a" : "#fff" }}>estateo</span>
        </div>

        {/* Desktop links */}
        <div style={{ display: "flex", gap: 4, background: scrolled ? "transparent" : "rgba(255,255,255,0.15)", borderRadius: 50, padding: "4px 8px" }}>
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{
              padding: "8px 18px", borderRadius: 50, fontSize: 14, fontWeight: 500,
              color: scrolled ? "#374151" : "#fff",
              textDecoration: "none", transition: "background 0.2s",
            }}
              onMouseEnter={e => e.target.style.background = "rgba(0,0,0,0.08)"}
              onMouseLeave={e => e.target.style.background = "transparent"}
            >{l}</a>
          ))}
        </div>

        {/* CTA */}
        <button style={{
          background: "#2563eb", color: "#fff",
          border: "none", borderRadius: 50,
          padding: "10px 24px", fontWeight: 600, fontSize: 14,
          cursor: "pointer", transition: "background 0.2s",
        }}
          onMouseEnter={e => e.target.style.background = "#1d4ed8"}
          onMouseLeave={e => e.target.style.background = "#2563eb"}
        >
          Start investing
        </button>
      </div>
    </nav>
  );
}
