export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#F5EFE3",
      fontFamily: "Inter, sans-serif",
      padding: "0",
      margin: "0",
    }}>

      {/* Header */}
      <div style={{
        background: "#1B1A3A",
        padding: "16px 20px",
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
        }}>
          {/* Logo — hard left */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <svg width="36" height="36" viewBox="0 0 84 84" fill="none">
              <path
                d="M 18 62 Q 40 62, 42 42 Q 44 22, 66 22"
                stroke="#D4661E"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray="1 10"
              />
              <circle cx="18" cy="62" r="9" fill="#F5EFE3" />
              <circle cx="66" cy="22" r="13" fill="#E8B84B" />
            </svg>
            <div>
              <div style={{
                fontSize: 18,
                fontWeight: 700,
                color: "#F5EFE3",
                letterSpacing: 0.5,
                lineHeight: 1.1,
              }}>
                NewHere<span style={{ color: "#D4661E", fontSize: 12, fontFamily: "monospace" }}>NG</span>
              </div>
              <div style={{
                fontSize: 11,
                color: "rgba(245,239,227,0.5)",
                fontStyle: "italic",
                marginTop: 2,
              }}>
                Ask someone who&apos;s been there.
              </div>
            </div>
          </div>

          {/* List your business — hard right */}
          <a href="/business/signup" style={{
            fontSize: 12,
            fontWeight: 600,
            color: "#1B1A3A",
            background: "#E8B84B",
            padding: "8px 16px",
            borderRadius: 999,
            textDecoration: "none",
            flexShrink: 0,
          }}>
            List your business
          </a>
        </div>
      </div>

      {/* Hero */}
      <div style={{
        background: "#1B1A3A",
        padding: "28px 20px 32px",
        borderTop: "1px solid rgba(245,239,227,0.08)",
      }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <h1 style={{
            fontSize: 30,
            fontWeight: 700,
            color: "#F5EFE3",
            lineHeight: 1.2,
            margin: "0 0 10px",
          }}>
            New here?<br />Find someone you can trust.
          </h1>
          <p style={{ fontSize: 14, color: "rgba(245,239,227,0.65)", margin: "0 0 20px" }}>
            Discover trusted local services near you - recommended by people who&apos;ve actually used them.
          </p>

          {/* Search bar */}
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            background: "#fff",
            borderRadius: 12,
            padding: "12px 16px",
            marginBottom: 12,
          }}>
            <span style={{ fontSize: 16 }}>&#128269;</span>
            <input
              placeholder="Search tailors, mechanics, makeup artists..."
              style={{
                flex: 1,
                border: "none",
                outline: "none",
                fontSize: 14,
                background: "transparent",
                color: "#15151F",
              }}
            />
          </div>

          {/* Location bar */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(245,239,227,0.08)",
              borderRadius: 10,
              padding: "10px 14px",
              border: "1px solid rgba(245,239,227,0.15)",
              cursor: "pointer",
            }}>
              <span style={{ fontSize: 14 }}>&#128205;</span>
              <span style={{ fontSize: 13, color: "#F5EFE3", fontWeight: 500 }}>
                Near you, Lafia
              </span>
              <span style={{ fontSize: 11, color: "rgba(245,239,227,0.4)", marginLeft: "auto" }}>
                &#9660;
              </span>
            </div>
            <button style={{
              background: "#1F4D3A",
              border: "none",
              borderRadius: 10,
              padding: "10px 16px",
              cursor: "pointer",
              color: "#fff",
              fontSize: 13,
              fontWeight: 600,
            }}>
              Use my location
            </button>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div style={{
        background: "#15151F",
        padding: "14px 20px",
        display: "flex",
        gap: 8,
        overflowX: "auto",
      }}>
        {[
          { label: "Tailors", icon: "&#9986;" },
          { label: "Mechanics", icon: "&#128295;" },
          { label: "Photographers", icon: "&#128247;" },
          { label: "Hair & Makeup", icon: "&#10024;" },
          { label: "Caterers", icon: "&#127859;" },
          { label: "Electricians", icon: "&#9889;" },
          { label: "Plumbers", icon: "&#128296;" },
          { label: "Carpenters", icon: "&#128296;" },
          { label: "Tutors", icon: "&#128218;" },
          { label: "Laundry", icon: "&#128086;" },
        ].map((cat) => (
          <button
            key={cat.label}
            style={{
              padding: "8px 16px",
              borderRadius: 999,
              fontSize: 13,
              whiteSpace: "nowrap",
              background: "rgba(245,239,227,0.1)",
              color: "#F5EFE3",
              border: "1px solid rgba(245,239,227,0.15)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <span dangerouslySetInnerHTML={{ __html: cat.icon }} />
            {cat.label}
          </button>
        ))}
      </div>

      {/* Empty state */}
      <div style={{
        padding: "60px 20px",
        maxWidth: 700,
        margin: "0 auto",
        textAlign: "center",
      }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>&#128205;</div>
        <p style={{
          fontSize: 18,
          fontWeight: 700,
          color: "#15151F",
          margin: "0 0 8px",
        }}>
          No businesses listed yet
        </p>
        <p style={{
          fontSize: 14,
          color: "rgba(21,21,31,0.55)",
          margin: "0 0 24px",
          lineHeight: 1.6,
        }}>
          Be the first to list your business near you and get discovered by clients who trust recommendations.
        </p>
        <a href="/business/signup" style={{
          display: "inline-block",
          padding: "12px 24px",
          background: "#1B1A3A",
          color: "#F5EFE3",
          borderRadius: 12,
          fontWeight: 600,
          fontSize: 14,
          textDecoration: "none",
        }}>
          List your business — it&apos;s free
        </a>
      </div>

      {/* Footer */}
      <div style={{
        background: "#1B1A3A",
        padding: "24px 20px",
        textAlign: "center",
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          marginBottom: 6,
        }}>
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
