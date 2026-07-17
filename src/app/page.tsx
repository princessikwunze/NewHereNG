"use client";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

const STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue",
  "Borno", "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT Abuja",
  "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi",
  "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo",
  "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara",
];
const CATEGORIES = [
  "Fashion Designer 🧵", "Mechanics 🔧", "Photographers 📸", "Hair & Makeup 💇",
  "Food & Pastries 🍰", "Electricians 💡", "Plumbers 🚰", "Carpenters 🪚",
  "Laundry 🧺", "Others 🗂️",
];

const CATEGORY_ICONS: Record<string, string> = {
  "Fashion Designer": "🧵",
  Mechanics: "🔧",
  Photographers: "📸",
  "Hair & Makeup": "💇",
  "Food & Pastries": "🍰",
  Electricians: "💡",
  Plumbers: "🚰",
  Carpenters: "🪚",
  Laundry: "🧺",
  Others: "🗂️",
};

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("");
  const [selectedState, setSelectedState] = useState("Nasarawa");
  const [showStatePicker, setShowStatePicker] = useState(false);
  const [locating, setLocating] = useState(false);
  const [businesses, setBusinesses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const router = useRouter();

  const fetchBusinesses = async () => {
    setLoading(true);
    let query = supabase
      .from("businesses")
      .select("*, business_photos(photo_url)")
      .eq("is_active", true)
      .order("created_at", { ascending: false });

    if (selectedState) {
      query = query.eq("state", selectedState);
    }
    if (activeCategory && activeCategory !== "Others") {
      const cat = activeCategory.endsWith("s")
        ? activeCategory.slice(0, -1)
        : activeCategory;
      query = query.eq("category", cat);
    }
    if (search) {
      query = query.ilike("business_name", "%" + search + "%");
    }

    const { data } = await query;
    setBusinesses(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchBusinesses();
  }, [selectedState, activeCategory]);

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") fetchBusinesses();
  };

  const handleUseLocation = () => {
    setLocating(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          fetch(
            "https://nominatim.openstreetmap.org/reverse?lat=" +
              lat +
              "&lon=" +
              lon +
              "&format=json"
          )
            .then((res) => res.json())
            .then((data) => {
              const state = data.address.state || "";
              if (state) setSelectedState(state.replace(" State", ""));
              setLocating(false);
            })
            .catch(() => setLocating(false));
        },
        () => {
          setLocating(false);
          alert("Location access denied. Please select your state manually.");
        }
      );
    } else {
      setLocating(false);
    }
  };

  const mapsUrl = (b: any) =>
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(b.business_name + " " + b.address + " " + b.state);

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#F5EFE3",
        fontFamily: "Inter, sans-serif",
        padding: "0",
        margin: "0",
      }}
    >
      {/* Header */}
      <div style={{ background: "#1B1A3A", padding: "16px 20px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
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
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#F5EFE3",
                  letterSpacing: 0.5,
                  lineHeight: 1.1,
                }}
              >
                NewHereNG
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: "rgba(245,239,227,0.5)",
                  fontStyle: "italic",
                  marginTop: 2,
                }}
              >
                Ask someone who has been there.
              </div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <a
              href="/pricing"
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: "rgba(245,239,227,0.7)",
                textDecoration: "none",
              }}
            >
              Pricing
            </a>
            <a
              href="/business/signup"
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: "#1B1A3A",
                background: "#E8B84B",
                padding: "8px 16px",
                borderRadius: 999,
                textDecoration: "none",
              }}
            >
              List your business
            </a>
          </div>
        </div>
      </div>

      {/* Hero */}
      <div
        style={{
          background: "#1B1A3A",
          padding: "28px 20px 32px",
          borderTop: "1px solid rgba(245,239,227,0.08)",
        }}
      >
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <h1
            style={{
              fontSize: 30,
              fontWeight: 700,
              color: "#F5EFE3",
              lineHeight: 1.2,
              margin: "0 0 10px",
            }}
          >
            New here?
            <br />
            Find someone you can trust.
          </h1>
          <p
            style={{
              fontSize: 14,
              color: "rgba(245,239,227,0.65)",
              margin: "0 0 20px",
            }}
          >
            Discover trusted local services anywhere in Nigeria through people
            who have actually used them.
          </p>

          {/* Search */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              background: "#fff",
              borderRadius: 12,
              padding: "12px 16px",
              marginBottom: 12,
            }}
          >
            <span style={{ fontSize: 16 }}>🔍</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleSearch}
              placeholder="Search businesses and press Enter..."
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
            <div
              onClick={() => setShowStatePicker(true)}
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(245,239,227,0.08)",
                borderRadius: 10,
                padding: "10px 14px",
                border: "1px solid rgba(245,239,227,0.15)",
                cursor: "pointer",
              }}
            >
              <span style={{ fontSize: 13, color: "#F5EFE3", fontWeight: 500 }}>
                {selectedState}, Nigeria
              </span>
              <span
                style={{
                  fontSize: 11,
                  color: "rgba(245,239,227,0.4)",
                  marginLeft: "auto",
                }}
              >
                change
              </span>
            </div>
            <button
              onClick={handleUseLocation}
              style={{
                background: "#1F4D3A",
                border: "none",
                borderRadius: 10,
                padding: "10px 16px",
                cursor: "pointer",
                color: "#fff",
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              {locating ? "Finding..." : "📍 Use my location"}
            </button>
          </div>
        </div>
      </div>

      {/* State picker modal */}
      {showStatePicker && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            zIndex: 50,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 700,
              background: "#F5EFE3",
              borderRadius: "24px 24px 0 0",
              padding: "20px 20px 40px",
              maxHeight: "70vh",
              overflowY: "auto",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 16,
              }}
            >
              <p
                style={{ fontSize: 16, fontWeight: 700, color: "#15151F", margin: 0 }}
              >
                Select your state
              </p>
              <button
                onClick={() => setShowStatePicker(false)}
                style={{
                  background: "none",
                  border: "none",
                  fontSize: 20,
                  cursor: "pointer",
                }}
              >
                X
              </button>
            </div>
            <div
              style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}
            >
              {STATES.map((state) => (
                <button
                  key={state}
                  onClick={() => {
                    setSelectedState(state);
                    setShowStatePicker(false);
                  }}
                  style={{
                    padding: "10px 14px",
                    borderRadius: 10,
                    fontSize: 13,
                    textAlign: "left" as const,
                    background: selectedState === state ? "#1B1A3A" : "#fff",
                    color: selectedState === state ? "#F5EFE3" : "#15151F",
                    border:
                      selectedState === state
                        ? "none"
                        : "1px solid rgba(21,21,31,0.1)",
                    cursor: "pointer",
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
      <div
        style={{
          background: "#15151F",
          padding: "14px 20px",
          display: "flex",
          gap: 8,
          overflowX: "auto",
        }}
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() =>
              setActiveCategory(activeCategory === cat ? "" : cat)
            }
            style={{
              padding: "8px 16px",
              borderRadius: 999,
              fontSize: 13,
              whiteSpace: "nowrap",
              background:
                activeCategory === cat
                  ? "#D4661E"
                  : "rgba(245,239,227,0.1)",
              color: "#F5EFE3",
              border:
                activeCategory === cat
                  ? "none"
                  : "1px solid rgba(245,239,227,0.15)",
              cursor: "pointer",
              fontWeight: activeCategory === cat ? 700 : 400,
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Others input */}
      {activeCategory === "Others" && (
        <div style={{ background: "#15151F", padding: "0 20px 14px" }}>
          <input
            placeholder="Describe the service you are looking for..."
            style={{
              width: "100%",
              padding: "10px 14px",
              borderRadius: 10,
              border: "1px solid rgba(245,239,227,0.2)",
              background: "rgba(245,239,227,0.08)",
              color: "#F5EFE3",
              fontSize: 14,
              outline: "none",
              boxSizing: "border-box" as const,
            }}
          />
        </div>
      )}

      {/* Business listings */}
      <div style={{ padding: "20px 20px 60px", maxWidth: 700, margin: "0 auto" }}>
        {activeCategory && (
          <p
            style={{ fontSize: 13, color: "#D4661E", fontWeight: 600, margin: "0 0 12px" }}
          >
            Showing: {activeCategory} in {selectedState}
          </p>
        )}

        {loading ? (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <p style={{ fontSize: 14, color: "rgba(21,21,31,0.5)" }}>
              Loading businesses...
            </p>
          </div>
        ) : businesses.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 20px" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>📍</div>
            <p
              style={{
                fontSize: 18,
                fontWeight: 700,
                color: "#15151F",
                margin: "0 0 8px",
              }}
            >
              No businesses listed yet in {selectedState}
            </p>
            <p
              style={{
                fontSize: 14,
                color: "rgba(21,21,31,0.55)",
                margin: "0 0 24px",
                lineHeight: 1.6,
              }}
            >
              Be the first to list your business and get discovered by clients
              who trust recommendations.
            </p>
            <a
              href="/business/signup"
              style={{
                display: "inline-block",
                padding: "12px 24px",
                background: "#1B1A3A",
                color: "#F5EFE3",
                borderRadius: 12,
                fontWeight: 600,
                fontSize: 14,
                textDecoration: "none",
              }}
            >
              List your business - it is free
            </a>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <p style={{ fontSize: 12, color: "rgba(21,21,31,0.45)", margin: 0 }}>
              {businesses.length} business
              {businesses.length > 1 ? "es" : ""} found in {selectedState}
            </p>
            {businesses.map((b) => (
             <div
  key={b.id}
  onClick={() => router.push(`/business/${b.id}`)}
  style={{
    background: "#fff",
    borderRadius: 16,
    overflow: "hidden",
    border: "1px solid rgba(21,21,31,0.06)",
    cursor: "pointer",
    boxShadow:
      b.plan === "featured"
        ? "0 4px 16px rgba(232,184,75,0.2)"
        : "0 2px 8px rgba(21,21,31,0.06)",
  }}
              >
                <div
                  style={{
                    height: 5,
                    background:
                      b.plan === "featured"
                        ? "#E8B84B"
                        : b.plan === "boost"
                        ? "#D4661E"
                        : "rgba(21,21,31,0.15)",
                  }}
                />

                {b.business_photos && b.business_photos.length > 0 && (
                  <img
                    src={b.business_photos[0].photo_url}
                    alt={b.business_name}
                    style={{
                      width: "100%",
                      height: 160,
                      objectFit: "cover" as const,
                    }}
                  />
                )}

                <div style={{ padding: 16 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                    }}
                  >
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 6,
                          marginBottom: 3,
                          flexWrap: "wrap" as const,
                        }}
                      >
                        <p
                          style={{
                            fontWeight: 700,
                            color: "#15151F",
                            margin: 0,
                            fontSize: 15,
                          }}
                        >
                          {b.business_name}
                        </p>
                        {b.plan === "featured" && (
                          <span
                            style={{
                              fontSize: 10,
                              fontWeight: 700,
                              color: "#1B1A3A",
                              background: "#E8B84B",
                              padding: "2px 6px",
                              borderRadius: 999,
                            }}
                          >
                            FEATURED
                          </span>
                        )}
                        {b.is_verified && (
                          <span
                            style={{
                              fontSize: 10,
                              fontWeight: 700,
                              color: "#fff",
                              background: "#1F4D3A",
                              padding: "2px 6px",
                              borderRadius: 999,
                            }}
                          >
                            VERIFIED
                          </span>
                        )}
                      </div>
                      <p
                        style={{
                          fontSize: 12,
                          color: "rgba(21,21,31,0.5)",
                          margin: "0 0 6px",
                        }}
                      >
                        {b.address}, {b.state}
                      </p>
                      <span
                        style={{
                          fontSize: 11,
                          color: "#fff",
                          background: "#1B1A3A",
                          padding: "2px 8px",
                          borderRadius: 999,
                          fontWeight: 600,
                        }}
                      >
                        {b.category}
                      </span>
                    </div>

                    <div style={{ flexShrink: 0, marginLeft: 8 }}>
                      <a
                        href={mapsUrl(b)}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          fontSize: 11,
                          fontWeight: 600,
                          color: "#fff",
                          background: "#1F4D3A",
                          padding: "4px 10px",
                          borderRadius: 8,
                          textDecoration: "none",
                          display: "inline-block",
                        }}
                      >
                        Directions
                      </a>
                    </div>
                  </div>

                  {b.description && (
                    <p
                      style={{
                        fontSize: 13,
                        color: "rgba(21,21,31,0.6)",
                        margin: "10px 0 0",
                        lineHeight: 1.5,
                      }}
                    >
                      {b.description}
                    </p>
                  )}

                  {(b.always_open || b.hours_weekday) && (
                    <p
                      style={{
                        fontSize: 12,
                        color: "#1F4D3A",
                        fontWeight: 500,
                        margin: "8px 0 0",
                      }}
                    >
                      {b.always_open ? "Open 24/7" : b.hours_weekday}
                    </p>
                  )}

                  <div
                    style={{
                      display: "flex",
                      gap: 8,
                      marginTop: 12,
                      flexWrap: "wrap" as const,
                    }}
                  >
                    <a
                      href={"tel:" + b.phone}
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: "#1B1A3A",
                        background: "#F5EFE3",
                        padding: "6px 12px",
                        borderRadius: 8,
                        textDecoration: "none",
                        border: "1px solid rgba(21,21,31,0.12)",
                      }}
                    >
                      Call
                    </a>
                    {b.whatsapp && (
                      <a
                       href={
                        onClick={(e) => e.stopPropagation()}
  target="_blank"
  rel="noreferrer"
  "https://wa.me/" +
  (() => {
    const digits = b.whatsapp.replace(/\D/g, "");
    if (digits.startsWith("0")) return "234" + digits.slice(1);
    if (digits.startsWith("234")) return digits;
    return "234" + digits;
  })()
}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          fontSize: 12,
                          fontWeight: 600,
                          color: "#fff",
                          background: "#25D366",
                          padding: "6px 12px",
                          borderRadius: 8,
                          textDecoration: "none",
                        }}
                      >
                        WhatsApp
                      </a>
                    )}
                  </div>

                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      marginTop: 12,
                      padding: "6px 12px",
                      borderRadius: 999,
                      background: "rgba(31,77,58,0.08)",
                      fontSize: 12,
                      color: "#1F4D3A",
                      fontWeight: 600,
                    }}
                  >
                    Ask someone who has used this business
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div
        style={{ background: "#1B1A3A", padding: "24px 20px", textAlign: "center" }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            marginBottom: 6,
          }}
        >
          <svg width="20" height="20" viewBox="0 0 84 84" fill="none">
            <path
              d="M 18 62 Q 40 62, 42 42 Q 44 22, 66 22"
              stroke="#D4661E"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="1 12"
            />
            <circle cx="18" cy="62" r="8" fill="#F5EFE3" />
            <circle cx="66" cy="22" r="12" fill="#E8B84B" />
          </svg>
          <span style={{ fontSize: 14, fontWeight: 700, color: "#F5EFE3" }}>
            NewHereNG
          </span>
        </div>
        <p style={{ fontSize: 12, color: "rgba(245,239,227,0.4)", margin: 0 }}>
          Ask someone who has been there.
        </p>
      
      </div>
    </main>
  );
}