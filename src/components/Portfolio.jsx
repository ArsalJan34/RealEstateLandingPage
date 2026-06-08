import React from "react";

const tools = [
  {
    icon: "🗂️",
    title: "Unified Dashboard",
    desc: "Track all your properties, income, and growth metrics in one intuitive interface.",
    bg: "#fff",
    border: "#e2e8f0",
  },
  {
    icon: "🤝",
    title: "Collaborative",
    desc: "Sub-agents work together seamlessly to handle complex scenarios, achieving superior results.",
    bg: "#0f172a",
    dark: true,
  },
  {
    icon: "🌿",
    title: "Smart Homes, Smarter Investments",
    desc: "Data-driven insights to help you secure eco homes for the short-term market. High demand. High returns.",
    bg: "#f0fdf4",
    accent: "#16a34a",
  },
  {
    icon: "🏦",
    title: "From Single Assets to a Rental Empire",
    desc: "Our coordinated sub-agents handle the complexities of property management, leaving you with consistent monthly returns.",
    bg: "#fefce8",
    accent: "#ca8a04",
    cta: true,
  },
];

export default function Portfolio() {
  return (
    <section id="about" style={{ padding: "96px 2rem", background: "#fff" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <span style={{
            background: "#f3e8ff", color: "#7c3aed",
            fontSize: 12, fontWeight: 600, padding: "4px 16px",
            borderRadius: 50, textTransform: "uppercase",
            letterSpacing: "0.08em", display: "inline-block", marginBottom: 20,
          }}>PORTFOLIO TOOLS</span>
          <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 800, color: "#0f172a", marginBottom: 12 }}>
            Omni-channel, any task,
          </h2>
          <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 800, fontStyle: "italic", color: "#2563eb", marginBottom: 16 }}>
            multi-language
          </h2>
          <p style={{ color: "#64748b", fontSize: 16, maxWidth: 500, margin: "0 auto", lineHeight: 1.7 }}>
            Our assistant offers a human-like service that effortlessly blends in your process, completing nearly any task and collaborating with your team.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 20,
        }}>
          {tools.map((t) => (
            <div key={t.title} style={{
              background: t.bg,
              border: t.dark ? "none" : `1px solid ${t.border || "#e2e8f0"}`,
              borderRadius: 20, padding: 28,
              transition: "transform 0.2s",
            }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
            >
              <div style={{ fontSize: 28, marginBottom: 16 }}>{t.icon}</div>
              <h3 style={{ fontSize: 17, fontWeight: 700, color: t.dark ? "#fff" : "#0f172a", marginBottom: 10 }}>{t.title}</h3>
              <p style={{ fontSize: 14, color: t.dark ? "#94a3b8" : "#64748b", lineHeight: 1.7, marginBottom: t.cta ? 20 : 0 }}>{t.desc}</p>
              {t.cta && (
                <a href="#contact" style={{
                  display: "inline-block",
                  background: "#0f172a", color: "#fff",
                  padding: "10px 22px", borderRadius: 50,
                  fontSize: 13, fontWeight: 600, textDecoration: "none",
                  transition: "background 0.2s",
                }}
                  onMouseEnter={e => e.target.style.background = "#1e293b"}
                  onMouseLeave={e => e.target.style.background = "#0f172a"}
                >Start investing</a>
              )}
              {/* Mini chart for Collaborative card */}
              {t.dark && (
                <div style={{
                  marginTop: 20, borderRadius: 12,
                  background: "rgba(255,255,255,0.05)",
                  padding: 12, border: "1px solid rgba(255,255,255,0.08)",
                }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
                    {["Robert Wilson", "Jennifer Davis", "Elizabeth Taylor"].map((n) => (
                      <div key={n} style={{
                        width: 28, height: 28, borderRadius: "50%",
                        background: "linear-gradient(135deg, #818cf8, #a78bfa)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: "#fff", fontSize: 10, fontWeight: 700,
                      }}>{n.split(" ").map(w => w[0]).join("")}</div>
                    ))}
                  </div>
                  <div style={{ height: 2, background: "rgba(255,255,255,0.1)", borderRadius: 2 }}>
                    <div style={{ width: "72%", height: "100%", background: "#818cf8", borderRadius: 2 }} />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
