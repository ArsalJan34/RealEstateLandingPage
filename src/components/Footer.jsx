import React from "react";

const cols = [
  {
    heading: "Products",
    links: ["Investment Finder", "Rental Yield Calculator", "Property Management Guide"],
  },
  {
    heading: "Customers",
    links: ["Investor Success Stories", "Partnership Program"],
  },
  {
    heading: "Company",
    links: ["About Us", "Careers", "Press"],
  },
];

export default function Footer() {
  return (
    <footer style={{ background: "#0f172a", color: "#e2e8f0", padding: "64px 2rem 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48 }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: "linear-gradient(135deg, #2563eb, #7c3aed)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M3 12L12 3L21 12V20C21 20.5523 20.5523 21 20 21H15V16H9V21H4C3.44772 21 3 20.5523 3 20V12Z" fill="white" />
                </svg>
              </div>
              <span style={{ fontWeight: 700, fontSize: 18 }}>estateo</span>
            </div>
            <p style={{ color: "#64748b", fontSize: 14, lineHeight: 1.7, maxWidth: 260 }}>
              From property search to portfolio growth. Your trusted platform for smart real estate investments.
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
              {["𝕏", "in", "f"].map((s) => (
                <div key={s} style={{
                  width: 36, height: 36, borderRadius: 8,
                  background: "rgba(255,255,255,0.06)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer", fontSize: 14, fontWeight: 700,
                  transition: "background 0.2s",
                }}>{s}</div>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {cols.map((col) => (
            <div key={col.heading}>
              <h4 style={{ fontSize: 13, fontWeight: 700, color: "#fff", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 20 }}>
                {col.heading}
              </h4>
              {col.links.map((l) => (
                <a key={l} href="#" style={{
                  display: "block", color: "#64748b", fontSize: 14,
                  textDecoration: "none", marginBottom: 12, transition: "color 0.2s",
                }}
                  onMouseEnter={e => e.target.style.color = "#e2e8f0"}
                  onMouseLeave={e => e.target.style.color = "#64748b"}
                >{l}</a>
              ))}
            </div>
          ))}
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 24, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <p style={{ color: "#475569", fontSize: 13 }}>© 2025 Estateo. All rights reserved.</p>
          <div style={{ display: "flex", gap: 24 }}>
            {["Privacy Policy", "Terms of Service", "Cookie Settings"].map((l) => (
              <a key={l} href="#" style={{ color: "#475569", fontSize: 13, textDecoration: "none" }}
                onMouseEnter={e => e.target.style.color = "#94a3b8"}
                onMouseLeave={e => e.target.style.color = "#475569"}
              >{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
