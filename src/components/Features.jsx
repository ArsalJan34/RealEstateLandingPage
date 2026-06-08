import React from "react";

const features = [
  {
    icon: "🏠",
    tag: "Smart Property",
    title: "AI Property Finder",
    desc: "AI-powered analysis identifies properties with the highest capital growth potential based on market trends and long-term value drivers.",
    color: "#eff6ff",
    accent: "#2563eb",
  },
  {
    icon: "📈",
    tag: "Growth Forecasting",
    title: "Predict Future Value",
    desc: "Forecast property value appreciation using data-driven models, historical performance, and real-time market indicators.",
    color: "#f0fdf4",
    accent: "#16a34a",
  },
  {
    icon: "💼",
    tag: "Portfolio Optimization",
    title: "Balance Your Portfolio",
    desc: "Build and rebalance a real estate portfolio designed to maximize long-term asset growth while managing risk across locations.",
    color: "#faf5ff",
    accent: "#7c3aed",
  },
];

export default function Features() {
  return (
    <section id="features" style={{ padding: "96px 2rem", background: "#fff" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <span style={{
            background: "#eff6ff", color: "#2563eb",
            fontSize: 12, fontWeight: 600, padding: "4px 16px",
            borderRadius: 50, letterSpacing: "0.08em",
            textTransform: "uppercase", display: "inline-block", marginBottom: 16,
          }}>
            INVESTMENTS
          </span>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 800, marginBottom: 16, color: "#0f172a" }}>
            Invest Today in Your<br />
            <span style={{ fontStyle: "italic", color: "#2563eb" }}>Dream House</span>
          </h2>
          <p style={{ color: "#64748b", fontSize: 17, maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>
            We combine real-time data with intuitive visual dashboards so you can pinpoint properties poised for growth.
          </p>
        </div>

        {/* Cards grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 24,
        }}>
          {features.map((f) => (
            <div key={f.tag} style={{
              background: f.color,
              border: `1px solid ${f.accent}22`,
              borderRadius: 20, padding: 32,
              transition: "transform 0.25s, box-shadow 0.25s",
              cursor: "default",
            }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.08)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div style={{
                width: 48, height: 48, borderRadius: 12,
                background: `${f.accent}18`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 22, marginBottom: 20,
              }}>{f.icon}</div>
              <span style={{
                fontSize: 11, fontWeight: 700, textTransform: "uppercase",
                letterSpacing: "0.1em", color: f.accent, marginBottom: 8, display: "block",
              }}>{f.tag}</span>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: "#0f172a", marginBottom: 12 }}>{f.title}</h3>
              <p style={{ color: "#64748b", fontSize: 15, lineHeight: 1.7, marginBottom: 20 }}>{f.desc}</p>
              <a href="#contact" style={{
                color: f.accent, fontWeight: 600, fontSize: 14,
                textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 4,
              }}>
                Find more →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
