"use client";
import { useState } from "react";

export default function BusinessSignup() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <main style={{
        minHeight: "100vh",
        background: "#F5EFE3",
        fontFamily: "Inter, sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 20px",
        textAlign: "center",
      }}>
        <div style={{
          width: 72,
          height: 72,
          borderRadius: "50%",
          background: "#1F4D3A",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 32,
          marginBottom: 20,
        }}>
          &#10003;
        </div>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: "#15151F", margin: "0 0 8px" }}>
          You&apos;re listed!
        </h2>
        <p style={{ fontSize: 14, color: "rgba(21,21,31,0.6)", margin: "0 0 8px", lineHeight: 1.6 }}>
          Your business is now live on NewHereNG. Clients near Lafia can find you.
        </p>
        <div style={{
          background: "#fff",
          borderRadius: 16,
          padding: 20,
          margin: "20px 0",
          border: "2px solid rgba(212,102,30,0.2)",
          maxWidth: 400,
          width: "100%",
        }}>
          <p style={{ fontSize: 14, fontWeight: 700, color: "#15151F", margin: "0 0 6px" }}>
            One thing missing &#128073;
          </p>
          <p style={{ fontSize: 13, color: "rgba(21,21,31,0.6)", margin: "0 0 14px", lineHeight: 1.5 }}>
            Clients trust businesses more when they can talk to someone who&apos;s used you before. Invite your first past customers to opt in.
          </p>
          <button style={{
            width: "100%",
            padding: "11px 0",
            background: "#1F4D3A",
            color: "#fff",
            borderRadius: 10,
            border: "none",
            fontSize: 13,
            fontWeight: 600,
            cursor: "pointer",
          }}>
            &#128172; Invite past customers to vouch for you
            <a href="/pricing" style={{
  display: "block",
  width: "100%",
  padding: "11px 0",
  background: "#E8B84B",
  color: "#1B1A3A",
  borderRadius: 10,
  border: "none",
  fontSize: 13,
  fontWeight: 700,
  cursor: "pointer",
  textAlign: "center" as const,
  textDecoration: "none",
  marginTop: 10,
  boxSizing: "border-box" as const,
}}>
  &#11088; Upgrade to Featured — get found first
</a>
          </button>
        </div>
        <a href="/" style={{
          fontSize: 13,
          color: "#1B1A3A",
          fontWeight: 600,
          textDecoration: "underline",
        }}>
          See how my profile looks to clients
        </a>
      </main>
    );
  }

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
          maxWidth: 600,
          margin: "0 auto",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <a href="/" style={{
              fontSize: 20,
              color: "#F5EFE3",
              textDecoration: "none",
              lineHeight: 1,
            }}>&#8592;</a>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#F5EFE3" }}>
                NewHere<span style={{ color: "#D4661E", fontSize: 11, fontFamily: "monospace" }}>NG</span>
              </div>
              <div style={{ fontSize: 11, color: "rgba(245,239,227,0.5)", fontStyle: "italic" }}>
                List your business
              </div>
            </div>
          </div>
          <div style={{
            fontSize: 11,
            color: "rgba(245,239,227,0.5)",
            fontFamily: "monospace",
          }}>
            Free to start
          </div>
        </div>
      </div>

      {/* Intro */}
      <div style={{
        background: "#1B1A3A",
        padding: "20px 20px 28px",
        borderTop: "1px solid rgba(245,239,227,0.08)",
      }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h1 style={{
            fontSize: 24,
            fontWeight: 700,
            color: "#F5EFE3",
            margin: "0 0 6px",
            lineHeight: 1.2,
          }}>
            Get found by clients near you
          </h1>
          <p style={{ fontSize: 13, color: "rgba(245,239,227,0.6)", margin: 0 }}>
            Takes about 3 minutes. Free to list — pay only when you want extra visibility.
          </p>
        </div>
      </div>

      {/* Form */}
      <div style={{ padding: "24px 20px 60px", maxWidth: 600, margin: "0 auto" }}>

        {/* Section: Basic Info */}
        <div style={{
          background: "#fff",
          borderRadius: 16,
          padding: 20,
          marginBottom: 16,
          border: "1px solid rgba(21,21,31,0.06)",
        }}>
          <p style={{
            fontSize: 13,
            fontWeight: 700,
            color: "#D4661E",
            textTransform: "uppercase",
            letterSpacing: 0.5,
            margin: "0 0 16px",
            fontFamily: "monospace",
          }}>
            Basic Information
          </p>

          {/* Business name */}
          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: "rgba(21,21,31,0.6)", display: "block", marginBottom: 6 }}>
              Business name *
            </label>
            <input
              placeholder="e.g. Hassan's Fashion House"
              style={{
                width: "100%",
                padding: "11px 14px",
                borderRadius: 10,
                border: "1px solid rgba(21,21,31,0.15)",
                fontSize: 14,
                outline: "none",
                background: "#F5EFE3",
                color: "#15151F",
                boxSizing: "border-box" as const,
              }}
            />
          </div>

          {/* Owner name */}
          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: "rgba(21,21,31,0.6)", display: "block", marginBottom: 6 }}>
              Your name (owner / contact person) *
            </label>
            <input
              placeholder="e.g. Amina Bello"
              style={{
                width: "100%",
                padding: "11px 14px",
                borderRadius: 10,
                border: "1px solid rgba(21,21,31,0.15)",
                fontSize: 14,
                outline: "none",
                background: "#F5EFE3",
                color: "#15151F",
                boxSizing: "border-box" as const,
              }}
            />
          </div>

          {/* Category */}
          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: "rgba(21,21,31,0.6)", display: "block", marginBottom: 8 }}>
              Category *
            </label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {["Tailor", "Mechanic", "Photographer", "Hair & Makeup", "Caterer", "Electrician", "Plumber", "Carpenter", "Tutor", "Laundry"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: "10px 12px",
                    borderRadius: 10,
                    fontSize: 13,
                    background: selectedCategory === cat ? "#1B1A3A" : "#F5EFE3",
                    color: selectedCategory === cat ? "#F5EFE3" : "rgba(21,21,31,0.7)",
                    border: selectedCategory === cat ? "none" : "1px solid rgba(21,21,31,0.12)",
                    cursor: "pointer",
                    textAlign: "left" as const,
                    fontWeight: selectedCategory === cat ? 600 : 400,
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Short description */}
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: "rgba(21,21,31,0.6)", display: "block", marginBottom: 6 }}>
              Short description
            </label>
            <textarea
              placeholder="Tell clients what makes your business special — e.g. 'Specialise in native wears and fast turnarounds. 5 years experience.'"
              rows={3}
              style={{
                width: "100%",
                padding: "11px 14px",
                borderRadius: 10,
                border: "1px solid rgba(21,21,31,0.15)",
                fontSize: 14,
                outline: "none",
                background: "#F5EFE3",
                color: "#15151F",
                boxSizing: "border-box" as const,
                resize: "none" as const,
                fontFamily: "Inter, sans-serif",
              }}
            />
          </div>
        </div>

        {/* Section: Location */}
        <div style={{
          background: "#fff",
          borderRadius: 16,
          padding: 20,
          marginBottom: 16,
          border: "1px solid rgba(21,21,31,0.06)",
        }}>
          <p style={{
            fontSize: 13,
            fontWeight: 700,
            color: "#D4661E",
            textTransform: "uppercase",
            letterSpacing: 0.5,
            margin: "0 0 16px",
            fontFamily: "monospace",
          }}>
            Location
          </p>

          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: "rgba(21,21,31,0.6)", display: "block", marginBottom: 6 }}>
              Area / street address *
            </label>
            <input
              placeholder="e.g. Opposite Total Filling Station, Sabon Tasha, Lafia"
              style={{
                width: "100%",
                padding: "11px 14px",
                borderRadius: 10,
                border: "1px solid rgba(21,21,31,0.15)",
                fontSize: 14,
                outline: "none",
                background: "#F5EFE3",
                color: "#15151F",
                boxSizing: "border-box" as const,
              }}
            />
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: "rgba(21,21,31,0.6)", display: "block", marginBottom: 6 }}>
              Landmark (helps clients find you)
            </label>
            <input
              placeholder="e.g. Behind Central Mosque, next to GTBank"
              style={{
                width: "100%",
                padding: "11px 14px",
                borderRadius: 10,
                border: "1px solid rgba(21,21,31,0.15)",
                fontSize: 14,
                outline: "none",
                background: "#F5EFE3",
                color: "#15151F",
                boxSizing: "border-box" as const,
              }}
            />
          </div>

          <button style={{
            width: "100%",
            padding: "11px 0",
            background: "#1F4D3A",
            color: "#fff",
            borderRadius: 10,
            border: "none",
            fontSize: 13,
            fontWeight: 600,
            cursor: "pointer",
          }}>
            &#128205; Use my current location
          </button>
        </div>

        {/* Section: Contact */}
        <div style={{
          background: "#fff",
          borderRadius: 16,
          padding: 20,
          marginBottom: 16,
          border: "1px solid rgba(21,21,31,0.06)",
        }}>
          <p style={{
            fontSize: 13,
            fontWeight: 700,
            color: "#D4661E",
            textTransform: "uppercase",
            letterSpacing: 0.5,
            margin: "0 0 16px",
            fontFamily: "monospace",
          }}>
            Contact Details
          </p>

          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: "rgba(21,21,31,0.6)", display: "block", marginBottom: 6 }}>
              Phone number *
            </label>
            <input
              placeholder="e.g. 08012345678"
              style={{
                width: "100%",
                padding: "11px 14px",
                borderRadius: 10,
                border: "1px solid rgba(21,21,31,0.15)",
                fontSize: 14,
                outline: "none",
                background: "#F5EFE3",
                color: "#15151F",
                boxSizing: "border-box" as const,
              }}
            />
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: "rgba(21,21,31,0.6)", display: "block", marginBottom: 6 }}>
              WhatsApp number (if different)
            </label>
            <input
              placeholder="e.g. 08012345678"
              style={{
                width: "100%",
                padding: "11px 14px",
                borderRadius: 10,
                border: "1px solid rgba(21,21,31,0.15)",
                fontSize: 14,
                outline: "none",
                background: "#F5EFE3",
                color: "#15151F",
                boxSizing: "border-box" as const,
              }}
            />
          </div>

          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: "rgba(21,21,31,0.6)", display: "block", marginBottom: 6 }}>
              Email address (optional)
            </label>
            <input
              placeholder="e.g. amina@gmail.com"
              style={{
                width: "100%",
                padding: "11px 14px",
                borderRadius: 10,
                border: "1px solid rgba(21,21,31,0.15)",
                fontSize: 14,
                outline: "none",
                background: "#F5EFE3",
                color: "#15151F",
                boxSizing: "border-box" as const,
              }}
            />
          </div>
        </div>

        {/* Section: Hours */}
        <div style={{
          background: "#fff",
          borderRadius: 16,
          padding: 20,
          marginBottom: 16,
          border: "1px solid rgba(21,21,31,0.06)",
        }}>
          <p style={{
            fontSize: 13,
            fontWeight: 700,
            color: "#D4661E",
            textTransform: "uppercase",
            letterSpacing: 0.5,
            margin: "0 0 16px",
            fontFamily: "monospace",
          }}>
            Opening Hours
          </p>

          {[
            { day: "Monday – Friday", placeholder: "e.g. 8am – 6pm" },
            { day: "Saturday", placeholder: "e.g. 9am – 4pm" },
            { day: "Sunday", placeholder: "e.g. Closed" },
          ].map((row) => (
            <div key={row.day} style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 10,
            }}>
              <span style={{ fontSize: 13, color: "#15151F", fontWeight: 500, minWidth: 120 }}>
                {row.day}
              </span>
              <input
                placeholder={row.placeholder}
                style={{
                  flex: 1,
                  padding: "9px 12px",
                  borderRadius: 10,
                  border: "1px solid rgba(21,21,31,0.15)",
                  fontSize: 13,
                  outline: "none",
                  background: "#F5EFE3",
                  color: "#15151F",
                }}
              />
            </div>
          ))}
        </div>

        {/* Section: Photos */}
        <div style={{
          background: "#fff",
          borderRadius: 16,
          padding: 20,
          marginBottom: 16,
          border: "1px solid rgba(21,21,31,0.06)",
        }}>
          <p style={{
            fontSize: 13,
            fontWeight: 700,
            color: "#D4661E",
            textTransform: "uppercase",
            letterSpacing: 0.5,
            margin: "0 0 4px",
            fontFamily: "monospace",
          }}>
            Photos of Your Work
          </p>
          <p style={{ fontSize: 12, color: "rgba(21,21,31,0.5)", margin: "0 0 16px" }}>
            Add at least 3 photos. Businesses with photos get 4x more clicks.
          </p>

          {/* Upload area */}
          <label style={{
            display: "flex",
            flexDirection: "column" as const,
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            padding: "28px 20px",
            borderRadius: 12,
            border: "2px dashed rgba(21,21,31,0.2)",
            background: "#F5EFE3",
            cursor: "pointer",
            marginBottom: 12,
          }}>
            <span style={{ fontSize: 32 }}>&#128247;</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: "#15151F" }}>
              Tap to upload photos
            </span>
            <span style={{ fontSize: 12, color: "rgba(21,21,31,0.5)" }}>
              JPG, PNG up to 5MB each
            </span>
            <input
              type="file"
              accept="image/*"
              multiple
              style={{ display: "none" }}
            />
          </label>

          {/* Photo tip */}
          <div style={{
            background: "rgba(31,77,58,0.06)",
            borderRadius: 10,
            padding: "10px 14px",
            fontSize: 12,
            color: "#1F4D3A",
            lineHeight: 1.5,
          }}>
            &#128161; <strong>Tip:</strong> Best photos show your actual work — finished outfits, repaired engines, event shots. Avoid blurry or dark photos.
          </div>
        </div>

        {/* Section: Social */}
        <div style={{
          background: "#fff",
          borderRadius: 16,
          padding: 20,
          marginBottom: 16,
          border: "1px solid rgba(21,21,31,0.06)",
        }}>
          <p style={{
            fontSize: 13,
            fontWeight: 700,
            color: "#D4661E",
            textTransform: "uppercase",
            letterSpacing: 0.5,
            margin: "0 0 6px",
            fontFamily: "monospace",
          }}>
            Social Media (Optional)
          </p>
          <p style={{ fontSize: 12, color: "rgba(21,21,31,0.5)", margin: "0 0 16px" }}>
            Add links so clients can see more of your work.
          </p>

          {[
            { label: "Instagram", placeholder: "@yourusername" },
            { label: "Facebook", placeholder: "facebook.com/yourpage" },
            { label: "TikTok", placeholder: "@yourusername" },
          ].map((social) => (
            <div key={social.label} style={{ marginBottom: 12 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: "rgba(21,21,31,0.6)", display: "block", marginBottom: 5 }}>
                {social.label}
              </label>
              <input
                placeholder={social.placeholder}
                style={{
                  width: "100%",
                  padding: "10px 14px",
                  borderRadius: 10,
                  border: "1px solid rgba(21,21,31,0.15)",
                  fontSize: 13,
                  outline: "none",
                  background: "#F5EFE3",
                  color: "#15151F",
                  boxSizing: "border-box" as const,
                }}
              />
            </div>
          ))}
        </div>

        {/* Terms + Submit */}
        <div style={{
          background: "rgba(27,26,58,0.04)",
          borderRadius: 12,
          padding: "14px 16px",
          marginBottom: 16,
          fontSize: 12,
          color: "rgba(21,21,31,0.55)",
          lineHeight: 1.6,
        }}>
          By listing your business you agree that the information provided is accurate and that past customers may leave honest reviews about your service.
        </div>

        <button
          onClick={() => setSubmitted(true)}
          style={{
            width: "100%",
            padding: "15px 0",
            borderRadius: 12,
            background: "#1B1A3A",
            color: "#F5EFE3",
            fontSize: 15,
            fontWeight: 700,
            border: "none",
            cursor: "pointer",
            marginBottom: 10,
          }}
        >
          List my business — it&apos;s free
        </button>

        <p style={{ textAlign: "center", fontSize: 12, color: "rgba(21,21,31,0.45)", margin: 0 }}>
          You can edit your profile anytime after listing.
        </p>
      </div>

    </main>
  );
}