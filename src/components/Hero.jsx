import React from "react";

export default function Hero() {
  return (
    <section id="home" style={{
      minHeight: "100vh", position: "relative",
      display: "flex", alignItems: "center", justifyContent: "center",
      overflow: "hidden",
    }}>
      {/* Background */}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(160deg, #0f1729 0%, #1e3a5f 40%, #2563eb 100%)",
        zIndex: 0,
      }} />
      {/* Grid overlay */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 1, opacity: 0.07,
        backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />

      {/* Content */}
      <div style={{
        position: "relative", zIndex: 2, textAlign: "center",
        maxWidth: 780, padding: "0 2rem",
      }}>
        {/* Badge */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(255,255,255,0.12)", borderRadius: 50,
          padding: "6px 16px", marginBottom: 32, border: "1px solid rgba(255,255,255,0.2)",
        }}>
          <span style={{
            width: 8, height: 8, borderRadius: "50%",
            background: "#4ade80", display: "inline-block",
            boxShadow: "0 0 8px #4ade80",
          }} />
          <span style={{ color: "#e2e8f0", fontSize: 13, fontWeight: 500 }}>
            AI-Powered Property Analytics
          </span>
        </div>

        <h1 style={{ fontSize: "clamp(2.4rem, 6vw, 4rem)", fontWeight: 800, color: "#fff", lineHeight: 1.1, marginBottom: 16 }}>
          Discover high-growth<br />
          property{" "}
          <span style={{ fontStyle: "italic", color: "#93c5fd" }}>investments</span>
        </h1>
        <p style={{ fontSize: 18, color: "#94a3b8", maxWidth: 520, margin: "0 auto 40px", lineHeight: 1.7 }}>
          Smart analytics and real-time data to help you pinpoint the highest-potential properties poised for growth.
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <a href="#contact" style={{
            background: "#2563eb", color: "#fff",
            padding: "14px 32px", borderRadius: 50, fontWeight: 600, fontSize: 15,
            textDecoration: "none", transition: "transform 0.2s, background 0.2s",
            display: "inline-block",
          }}
            onMouseEnter={e => { e.target.style.background = "#1d4ed8"; e.target.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.target.style.background = "#2563eb"; e.target.style.transform = "translateY(0)"; }}
          >
            Start investing now
          </a>
          <a href="#features" style={{
            background: "rgba(255,255,255,0.1)", color: "#fff",
            padding: "14px 32px", borderRadius: 50, fontWeight: 600, fontSize: 15,
            textDecoration: "none", border: "1px solid rgba(255,255,255,0.2)",
            display: "inline-block",
          }}
            onMouseEnter={e => e.target.style.background = "rgba(255,255,255,0.18)"}
            onMouseLeave={e => e.target.style.background = "rgba(255,255,255,0.1)"}
          >
            Learn more
          </a>
        </div>

        {/* Floating stat cards */}
        <div style={{
          display: "flex", gap: 16, justifyContent: "center",
          marginTop: 56, flexWrap: "wrap",
        }}>
          {[
            { label: "Occupancy Rate", value: "74%", change: "+13%", color: "#4ade80" },
            { label: "Revenue", value: "$96,437", change: "+18.4%", color: "#4ade80" },
            { label: "Projected ROI", value: "24.5%", change: "+3.2%", color: "#4ade80" },
          ].map((stat) => (
            <div key={stat.label} style={{
              background: "rgba(255,255,255,0.07)",
              backdropFilter: "blur(16px)",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: 16, padding: "16px 24px", textAlign: "left", minWidth: 160,
            }}>
              <p style={{ color: "#94a3b8", fontSize: 12, fontWeight: 500, marginBottom: 4 }}>{stat.label}</p>
              <p style={{ color: "#fff", fontSize: 22, fontWeight: 700 }}>{stat.value}</p>
              <p style={{ color: stat.color, fontSize: 12, marginTop: 4 }}>▲ {stat.change}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
