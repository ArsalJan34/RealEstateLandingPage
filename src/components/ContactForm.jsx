import React, { useState } from "react";
import { db } from "../firebase";
import { ref, push } from "firebase/database";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "", budget: "" });
  const [status, setStatus] = useState(null); // null | "loading" | "success" | "error"

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus("loading");
    try {
      await push(ref(db, "contacts"), {
        ...form,
        timestamp: new Date().toISOString(),
      });
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "", budget: "" });
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  const inputStyle = {
    width: "100%", padding: "14px 18px",
    border: "1px solid #e2e8f0", borderRadius: 12,
    fontSize: 15, color: "#0f172a", background: "#fff",
    outline: "none", transition: "border 0.2s",
    fontFamily: "Inter, sans-serif",
  };

  const labelStyle = {
    display: "block", fontSize: 13, fontWeight: 600,
    color: "#374151", marginBottom: 6,
  };

  return (
    <section id="contact" style={{ padding: "96px 2rem", background: "#f8fafc" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }}>

        {/* Left: info */}
        <div>
          <span style={{
            background: "#eff6ff", color: "#2563eb",
            fontSize: 12, fontWeight: 600, padding: "4px 14px",
            borderRadius: 50, textTransform: "uppercase",
            letterSpacing: "0.08em", display: "inline-block", marginBottom: 20,
          }}>GET IN TOUCH</span>
          <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 800, color: "#0f172a", marginBottom: 16 }}>
            Start your investment<br />
            <span style={{ fontStyle: "italic", color: "#2563eb" }}>journey today</span>
          </h2>
          <p style={{ color: "#64748b", fontSize: 16, lineHeight: 1.7, marginBottom: 40 }}>
            Have questions about a property or want to get started? Our team is ready to help you find your next high-growth investment.
          </p>

          {/* Contact info items */}
          {[
            { icon: "📍", label: "Address", value: "123 Investment Ave, New York, NY 10001" },
            { icon: "📞", label: "Phone", value: "+1 (800) 555-0199" },
            { icon: "✉️", label: "Email", value: "hello@estateo.com" },
          ].map((c) => (
            <div key={c.label} style={{ display: "flex", gap: 16, marginBottom: 20 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: "#eff6ff", display: "flex",
                alignItems: "center", justifyContent: "center", fontSize: 18,
                flexShrink: 0,
              }}>{c.icon}</div>
              <div>
                <p style={{ fontSize: 12, color: "#94a3b8", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{c.label}</p>
                <p style={{ fontSize: 15, color: "#0f172a", fontWeight: 500, marginTop: 2 }}>{c.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Form */}
        <div style={{
          background: "#fff", borderRadius: 24,
          padding: 40, border: "1px solid #e2e8f0",
          boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
        }}>
          <h3 style={{ fontSize: 20, fontWeight: 700, color: "#0f172a", marginBottom: 28 }}>Send us a message</h3>

          {status === "success" ? (
            <div style={{
              background: "#f0fdf4", border: "1px solid #86efac",
              borderRadius: 16, padding: 32, textAlign: "center",
            }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
              <h4 style={{ color: "#166534", fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Message sent!</h4>
              <p style={{ color: "#15803d", fontSize: 15 }}>We'll get back to you within 24 hours.</p>
              <button onClick={() => setStatus(null)} style={{
                marginTop: 24, background: "#16a34a", color: "#fff",
                border: "none", borderRadius: 50, padding: "12px 28px",
                fontSize: 14, fontWeight: 600, cursor: "pointer",
              }}>Send another</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                <div>
                  <label style={labelStyle}>Full Name *</label>
                  <input
                    name="name" value={form.name} onChange={handleChange}
                    placeholder="John Smith" required style={inputStyle}
                    onFocus={e => e.target.style.border = "1px solid #2563eb"}
                    onBlur={e => e.target.style.border = "1px solid #e2e8f0"}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Email Address *</label>
                  <input
                    type="email" name="email" value={form.email} onChange={handleChange}
                    placeholder="john@email.com" required style={inputStyle}
                    onFocus={e => e.target.style.border = "1px solid #2563eb"}
                    onBlur={e => e.target.style.border = "1px solid #e2e8f0"}
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                <div>
                  <label style={labelStyle}>Phone Number</label>
                  <input
                    name="phone" value={form.phone} onChange={handleChange}
                    placeholder="+1 (555) 000-0000" style={inputStyle}
                    onFocus={e => e.target.style.border = "1px solid #2563eb"}
                    onBlur={e => e.target.style.border = "1px solid #e2e8f0"}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Investment Budget</label>
                  <select name="budget" value={form.budget} onChange={handleChange} style={inputStyle}>
                    <option value="">Select range</option>
                    <option value="under-100k">Under $100k</option>
                    <option value="100k-500k">$100k – $500k</option>
                    <option value="500k-1m">$500k – $1M</option>
                    <option value="over-1m">Over $1M</option>
                  </select>
                </div>
              </div>

              <div style={{ marginBottom: 24 }}>
                <label style={labelStyle}>Message *</label>
                <textarea
                  name="message" value={form.message} onChange={handleChange}
                  placeholder="Tell us about the type of property you're looking for..."
                  required rows={5}
                  style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }}
                  onFocus={e => e.target.style.border = "1px solid #2563eb"}
                  onBlur={e => e.target.style.border = "1px solid #e2e8f0"}
                />
              </div>

              {status === "error" && (
                <p style={{ color: "#dc2626", fontSize: 14, marginBottom: 16 }}>
                  Something went wrong. Please try again.
                </p>
              )}

              <button type="submit" disabled={status === "loading"} style={{
                width: "100%", background: status === "loading" ? "#93c5fd" : "#2563eb",
                color: "#fff", border: "none", borderRadius: 50,
                padding: "16px", fontSize: 16, fontWeight: 700,
                cursor: status === "loading" ? "not-allowed" : "pointer",
                transition: "background 0.2s",
              }}
                onMouseEnter={e => { if (status !== "loading") e.target.style.background = "#1d4ed8"; }}
                onMouseLeave={e => { if (status !== "loading") e.target.style.background = "#2563eb"; }}
              >
                {status === "loading" ? "Sending..." : "Send Message →"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
