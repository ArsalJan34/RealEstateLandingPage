import React from "react";

const steps = [
  {
    num: "01",
    title: "Market Analytics",
    desc: "Analyze neighborhood trends, price histories, and economic indicators to identify areas with rising property values. Track economic shifts to pinpoint high-growth zones before the competition.",
  },
  {
    num: "02",
    title: "Predictive Insights",
    desc: "Use AI-driven forecasting to spot properties that match your growth goals and investment criteria. Leverage AI-driven modeling to identify off-market gems aligned with your long-term capital goals.",
    featured: true,
  },
  {
    num: "03",
    title: "Actionable Recommendations",
    desc: "Receive clear, data-backed suggestions on properties likely to deliver strong capital gains. Access data-backed investment roadmaps designed to maximize your portfolio's appreciation and yield.",
  },
];

export default function Insights() {
  return (
    <section style={{ padding: "96px 2rem", background: "#f8fafc" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
          {/* Left */}
          <div>
            <span style={{
              background: "#ecfdf5", color: "#059669",
              fontSize: 12, fontWeight: 600, padding: "4px 14px",
              borderRadius: 50, textTransform: "uppercase",
              letterSpacing: "0.08em", display: "inline-block", marginBottom: 20,
            }}>EXCLUSIVE</span>
            <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 800, color: "#0f172a", marginBottom: 12 }}>
              Data-driven property{" "}
              <span style={{ fontStyle: "italic", color: "#2563eb" }}>insights</span>
            </h2>
            <p style={{ color: "#64748b", fontSize: 16, lineHeight: 1.7, marginBottom: 40, maxWidth: 440 }}>
              Our platform leverages smart analytics and market trends to help you find high-potential investments with real-time visual dashboards.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {steps.map((s) => (
                <div key={s.num} style={{
                  background: s.featured ? "#0f172a" : "#fff",
                  border: s.featured ? "none" : "1px solid #e2e8f0",
                  borderRadius: 16, padding: "20px 24px",
                  display: "flex", gap: 20, alignItems: "flex-start",
                }}>
                  <span style={{
                    fontSize: 13, fontWeight: 700,
                    color: s.featured ? "#60a5fa" : "#94a3b8",
                    minWidth: 28, marginTop: 2,
                  }}>{s.num}</span>
                  <div>
                    <h4 style={{ fontSize: 15, fontWeight: 700, color: s.featured ? "#fff" : "#0f172a", marginBottom: 6 }}>
                      {s.featured && (
                        <span style={{
                          fontSize: 16, marginRight: 8,
                          background: "#1e40af", padding: "2px 8px", borderRadius: 6,
                        }}>📊</span>
                      )}
                      {s.title}
                    </h4>
                    <p style={{ fontSize: 13, color: s.featured ? "#94a3b8" : "#64748b", lineHeight: 1.6 }}>{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Revenue card */}
          <div>
            <div style={{
              background: "linear-gradient(135deg, #eff6ff 0%, #f5f3ff 100%)",
              borderRadius: 24, padding: 32, border: "1px solid #e2e8f0",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                <div>
                  <p style={{ color: "#64748b", fontSize: 14, marginBottom: 4 }}>Revenue</p>
                  <p style={{ fontSize: 36, fontWeight: 800, color: "#0f172a" }}>$96,437</p>
                  <p style={{ color: "#16a34a", fontSize: 14, fontWeight: 600, marginTop: 4 }}>
                    ▲ 18.4% <span style={{ color: "#94a3b8", fontWeight: 400 }}>vs last week</span>
                  </p>
                </div>
                <div style={{
                  background: "#dcfce7", color: "#16a34a",
                  padding: "6px 14px", borderRadius: 50, fontSize: 13, fontWeight: 600,
                }}>+20%</div>
              </div>

              {/* Bar chart visual */}
              <div style={{ display: "flex", gap: 8, alignItems: "flex-end", height: 120, marginTop: 32 }}>
                {[
                  { day: "Mon", h: 55, highlight: false },
                  { day: "Tue", h: 70, highlight: false },
                  { day: "Wed", h: 50, highlight: false },
                  { day: "Thu", h: 80, highlight: false },
                  { day: "Fri", h: 100, highlight: true },
                  { day: "Sat", h: 65, highlight: false },
                  { day: "Sun", h: 45, highlight: false },
                ].map((b) => (
                  <div key={b.day} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                    <div style={{
                      width: "100%", height: `${b.h}%`,
                      background: b.highlight ? "#2563eb" : "#bfdbfe",
                      borderRadius: 6,
                      transition: "background 0.2s",
                    }} />
                    <span style={{ fontSize: 11, color: "#94a3b8", fontWeight: 500 }}>{b.day}</span>
                  </div>
                ))}
              </div>

              {/* Agent card */}
              <div style={{
                background: "#fff", borderRadius: 12, padding: "12px 16px",
                marginTop: 20, display: "flex", justifyContent: "space-between",
                alignItems: "center", border: "1px solid #e2e8f0",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: "50%",
                    background: "linear-gradient(135deg, #818cf8, #a78bfa)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#fff", fontWeight: 700, fontSize: 13,
                  }}>BW</div>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: 13, color: "#0f172a" }}>Bruce Walker</p>
                    <p style={{ fontSize: 11, color: "#94a3b8" }}>Lead Agent</p>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{ fontWeight: 700, fontSize: 15, color: "#0f172a" }}>$242,491</p>
                  <div style={{ display: "flex", gap: 4, justifyContent: "flex-end", marginTop: 2 }}>
                    {[...Array(4)].map((_, i) => (
                      <span key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ade80" }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
