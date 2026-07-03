"use client";
import { useState } from "react";

const STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue",
  "Borno", "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT Abuja",
  "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi",
  "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo",
  "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara",
];

const CATEGORIES = [
  { label: "Tailors", icon: "✂️" },
  { label: "Mechanics", icon: "🔧" },
  { label: "Photographers", icon: "📷" },
  { label: "Hair & Makeup", icon: "💄" },
  { label: "Food & Pastries", icon: "🍱" },
  { label: "Electricians", icon: "⚡" },
  { label: "Plumbers", icon: "🔩" },
  { label: "Carpenters", icon: "🪚" },
  { label: "Laundry", icon: "👕" },
  { label: "Others", icon: "➕" },
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("");
  const [selectedState, setSelectedState] = useState("Nasarawa");
  const [showStatePicker, setShowStatePicker] = useState(false);
  const [locating, setLocating] = useState(false);

  const handleUseLocation = () => {
    setLocating(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => {
          setSelectedState("Nasarawa");
          setLocating(false);
        },
        () => {
          setLocating(false);
          alert("Could not get your location. Please select your state manually.");
        }
      );
    } else {
      setLocating(false);
      alert("Location not supported on this device.");
    }
  };

  return (
    <main style={{
      minHeight: "100vh",
      background: "#F5EFE3",
      fontFamily: "Inter, sans-serif",
      padding: "0",
      margin: "0",
    }}>

      {/* Header */}
      <div style={{ background: "#1B1A3A", padding: "16px 20px" }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <svg width="36" height="36" viewBox="0 0 84 84" fill="none">
              <path d="M 18 62 Q 40 62, 42 42 Q 44 22, 66 22" stroke="#D4661E" strokeWidth="5" strokeLinecap="round" strokeDasharray="1 10"/>
              <circle cx="18" cy="62" r="9" fill="#F5EFE3"/>
              <circle cx="66" cy="22" r="13" fill="#E8B84B"/>
            </svg>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700, color: "#F5EFE3", letterSpacing: 0.5, lineHeight: 1.1 }}>
                NewHere<span style={{ color: "#D4661E", fontSize: 12, fontFamily: "monospace" }}>NG</span>
              </div>
              <div style={{ fontSize: 11, color: "rgba(245,239,227,0.5)", fontStyle: "italic", marginTop: 2 }}>
                Ask someone who&apos;s been there.
              </div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <a href="/pricing" style={{ fontSize: 12, fontWeight: 600, color: "rgba(245,239,227,0.7)", textDecoration: "none" }}>
              Pricing
            </a>
            <a href="/business/signup" style={{
              fontSize: 12, fontWeight: 600, color: "#1B1A3A",
              background: "#E8B84B", padding: "8px 16px", borderRadius: 999, textDecoration: "none",
            }}>
              List your business
            </a>
          </div>
        </div>
      </div>

      {/* Hero */}
      <div style={{ background: "#1B1A3A", padding: "28px 20px 32px", borderTop: "1px solid rgba(245,239,227,0.08)" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <h1 style={{ fontSize: 30, fontWeight: 700, color: "#F5EFE3", lineHeight: 1.2, margin: "0 0 10px" }}>
            New here?<br />Find someone you can trust.
          </h1>
          <p style={{ fontSize: 14, color: "rgba(245,239,227,0.65)", margin: "0 0 20px" }}>
            Discover trusted local services anywhere in Nigeria — recommended by people who&apos;ve actually used them.
          </p>

          {/* Search bar */}
          <div style={{
            display: "flex", alignItems: "center", gap: 10,
            background: "#fff", borderRadius: 12, padding: "12px 16px", marginBottom: 12,
          }}>
            <span style={{ fontSize: 16 }}>🔍</span>
            <input
              placeholder="Search tailors, mechanics, makeup artists..."
              style={{ flex: 1, border: "none", outline: "none", fontSize: 14, background: "transparent", color: "#15151F" }}
            />
          </div>

          {/* Location bar */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div
              onClick={() => setShowStatePicker(true)}
              style={{
                flex: 1, display: "flex", alignItems: "center", gap: 8,
                background: "rgba(245,239,227,0.08)", borderRadius: 10, padding: "10px 14px",
                border: "1px solid rgba(245,239,227,0.15)", cursor: "pointer",
              }}
            >
              <span style={{ fontSize: 14 }}>📍</span>
              <span style={{ fontSize: 13, color: "#F5EFE3", fontWeight: 500 }}>
                {selectedState}, Nigeria
              </span>
              <span style={{ fontSize: 11, color: "rgba(245,239,227,0.4)", marginLeft: "auto" }}>▼</span>
            </div>
            <button
              onClick={handleUseLocation}
              style={{
                background: "#1F4D3A", border: "none", borderRadius: 10,
                padding: "10px 16px", cursor: "pointer", color: "#fff", fontSize: 13, fontWeight: 600,
              }}
            >
              {locating ? "Finding..." : "Use my location"}
            </button>
          </div>
        </div>
      </div>

      {/* State picker modal */}
      {showStatePicker && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)",
          zIndex: 50, display: "flex", alignItems: "flex-end", justifyContent: "center",
        }}>
          <div style={{
            width: "100%", maxWidth: 700, background: "#F5EFE3",
            borderRadius: "24px 24px 0 0", padding: "20px 20px 40px", maxHeight: "70vh", overflowY: "auto",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <p style={{ fontSize: 16, fontWeight: 700, color: "#15151F", margin: 0 }}>Select your state</p>
              <button onClick={() => setShowStatePicker(false)} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: "#15151F" }}>✕</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {STATES.map((state) => (
                <button
                  key={state}
                  onClick={() => { setSelectedState(state); setShowStatePicker(false); }}
                  style={{
                    padding: "10px 14px", borderRadius: 10, fontSize: 13, textAlign: "left" as const,
                    background: selectedState === state ? "#1B1A3A" : "#fff",
                    color: selectedState === state ? "#F5EFE3" : "#15151F",
                    border: selectedState === state ? "none" : "1px solid rgba(21,21,31,0.1)",
                    cursor: "pointer", fontWeight: selectedState === state ? 700 : 400,
                  }}
                >
                  {state}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Categories */}
      <div style={{ background: "#15151F", padding: "14px 20px", display: "flex", gap: 8, overflowX: "auto" }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.label}
            onClick={() => setActiveCategory(activeCategory === cat.label ? "" : cat.label)}
            style={{
              padding: "8px 16px", borderRadius: 999, fontSize: 13, whiteSpace: "nowrap",
              background: activeCategory === cat.label ? "#D4661E" : "rgba(245,239,227,0.1)",
              color: "#F5EFE3",
              border: activeCategory === cat.label ? "none" : "1px solid rgba(245,239,227,0.15)",
              cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
              fontWeight: activeCategory === cat.label ? 700 : 400,
            }}
          >
            {cat.icon} {cat.label}
          </button>
        ))}
      </div>

      {/* Others input */}
      {activeCategory === "Others" && (
        <div style={{ background: "#15151F", padding: "0 20px 14px" }}>
          <input
            placeholder="Describe the service you're looking for..."
            style={{
              width: "100%", padding: "10px 14px", borderRadius: 10,
              border: "1px solid rgba(245,239,227,0.2)", background: "rgba(245,239,227,0.08)",
              color: "#F5EFE3", fontSize: 14, outline: "none", boxSizing: "border-box" as const,
            }}
          />
        </div>
      )}

      {/* Active category label */}
      {activeCategory && (
        <div style={{ padding: "12px 20px 0", maxWidth: 700, margin: "0 auto" }}>
          <p style={{ fontSize: 13, color: "#D4661E", fontWeight: 600, margin: 0 }}>
            Showing: {activeCategory} in {selectedState}
          </p>
        </div>
      )}

      {/* Empty state */}
      <div style={{ padding: "40px 20px 60px", maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>📍</div>
        <p style={{ fontSize: 18, fontWeight: 700, color: "#15151F", margin: "0 0 8px" }}>
          No businesses listed yet
          {activeCategory ? ` in ${activeCategory}` : ""}
          {selectedState ? ` in ${selectedState}` : ""}
        </p>
        <p style={{ fontSize: 14, color: "rgba(21,21,31,0.55)", margin: "0 0 24px", lineHeight: 1.6 }}>
          Be the first to list your business and get discovered by clients who trust recommendations.
        </p>
        <a href="/business/signup" style={{
          display: "inline-block", padding: "12px 24px", background: "#1B1A3A",
          color: "#F5EFE3", borderRadius: 12, fontWeight: 600, fontSize: 14, textDecoration: "none",
        }}>
          List your business — it&apos;s free
        </a>
      </div>

      {/* Footer */}
      <div style={{ background: "#1B1A3A", padding: "24px 20px", textAlign: "center" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 6 }}>
          <svg width="20" height="20" viewBox="0 0 84 84" fill="none">
            <path d="M 18 62 Q 40 62, 42 42 Q 44 22, 66 22" stroke="#D4661E" strokeWidth="6" strokeLinecap="round" strokeDasharray="1 12"/>
            <circle cx="18" cy="62" r="8" fill="#F5EFE3"/>
            <circle cx="66" cy="22" r="12" fill="#E8B84B"/>
          </svg>
          <span style={{ fontSize: 14, fontWeight: 700, color: "#F5EFE3" }}>
            NewHere<span style={{ color: "#D4661E", fontSize: 11, fontFamily: "monospace" }}>NG</span>
          </span>
        </div>
        <p style={{ fontSize: 12, color: "rgba(245,239,227,0.4)", margin: 0 }}>
          Ask someone who&apos;s been there.
        </p>
      </div>

    </main>
  );
}