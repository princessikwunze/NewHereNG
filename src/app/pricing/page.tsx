"use client";
import { useState } from "react";

export default function Pricing() {
  const [loading, setLoading] = useState("");

  const handlePayment = (plan: string, amount: number) => {
    setLoading(plan);
    const PaystackPop = (window as any).PaystackPop;
    if (!PaystackPop) {
      alert("Paystack not loaded yet, please try again.");
      setLoading("");
      return;
    }
    const handler = PaystackPop.setup({
      key: "pk_test_e62e04f1dc35da75d336e968d3d2941df2edc4e1",
      email: "business@newhereng.com",
      amount: amount * 100,
      currency: "NGN",
      ref: `newhereng_${plan}_${Date.now()}`,
      metadata: { plan },
      onClose: () => setLoading(""),
      callback: (response: any) => {
        setLoading("");
        window.location.href = `/payment/success?plan=${plan}&ref=${response.reference}`;
      },
    });
    handler.openIframe();
  };

  return (
    <>
      <script src="https://js.paystack.co/v1/inline.js" async />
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
            maxWidth: 700,
            margin: "0 auto",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <a href="/" style={{ fontSize: 20, color: "#F5EFE3", textDecoration: "none" }}>&#8592;</a>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#F5EFE3" }}>
                  NewHere<span style={{ color: "#D4661E", fontSize: 11, fontFamily: "monospace" }}>NG</span>
                </div>
                <div style={{ fontSize: 11, color: "rgba(245,239,227,0.5)", fontStyle: "italic" }}>
                  Upgrade your listing
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hero */}
        <div style={{ background: "#1B1A3A", padding: "24px 20px 32px", borderTop: "1px solid rgba(245,239,227,0.08)" }}>
          <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
            <h1 style={{ fontSize: 26, fontWeight: 700, color: "#F5EFE3", margin: "0 0 8px" }}>
              Get found first. Get trusted faster.
            </h1>
            <p style={{ fontSize: 14, color: "rgba(245,239,227,0.6)", margin: 0 }}>
              Free to list — pay only when you want more visibility and trust.
            </p>
          </div>
        </div>

        {/* How it works note */}
        <div style={{
          background: "rgba(31,77,58,0.08)",
          borderBottom: "1px solid rgba(31,77,58,0.12)",
          padding: "12px 20px",
          textAlign: "center",
          fontSize: 13,
          color: "#1F4D3A",
          fontWeight: 500,
        }}>
          &#128274; Verified badge is only available to Featured or Boost subscribers
        </div>

        {/* Plans */}
        <div style={{ padding: "24px 20px 60px", maxWidth: 700, margin: "0 auto" }}>

          {/* Free */}
          <div style={{
            background: "#fff",
            borderRadius: 16,
            overflow: "hidden",
            border: "1px solid rgba(21,21,31,0.08)",
            marginBottom: 16,
          }}>
            <div style={{ height: 5, background: "rgba(21,21,31,0.15)" }} />
            <div style={{ padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <div>
                  <p style={{ fontSize: 18, fontWeight: 700, color: "#15151F", margin: "0 0 2px" }}>Free</p>
                  <p style={{ fontSize: 13, color: "rgba(21,21,31,0.5)", margin: 0 }}>Always free, forever</p>
                </div>
                <p style={{ fontSize: 24, fontWeight: 700, color: "#15151F", margin: 0 }}>₦0</p>
              </div>
              {[
                "Basic business profile",
                "Up to 2 photos",
                "Past-customer chat & Q&A",
                "Standard search placement",
              ].map((f) => (
                <div key={f} style={{ display: "flex", gap: 8, marginBottom: 8, fontSize: 13, color: "#15151F" }}>
                  <span style={{ color: "#1F4D3A", fontWeight: 700 }}>✓</span> {f}
                </div>
              ))}
              <div style={{
                marginTop: 8,
                padding: "8px 12px",
                borderRadius: 8,
                background: "rgba(21,21,31,0.04)",
                fontSize: 12,
                color: "rgba(21,21,31,0.45)",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}>
                &#128683; No badges available on free plan
              </div>
              <div style={{
                marginTop: 12,
                padding: "10px 0",
                textAlign: "center",
                borderRadius: 10,
                background: "rgba(21,21,31,0.06)",
                fontSize: 13,
                color: "rgba(21,21,31,0.5)",
                fontWeight: 600,
              }}>
                Current plan
              </div>
            </div>
          </div>

          {/* Boost */}
          <div style={{
            background: "#fff",
            borderRadius: 16,
            overflow: "hidden",
            border: "2px solid #D4661E",
            marginBottom: 16,
          }}>
            <div style={{ height: 5, background: "#D4661E" }} />
            <div style={{ padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
                <div>
                  <p style={{ fontSize: 18, fontWeight: 700, color: "#15151F", margin: "0 0 2px" }}>Weekly Boost</p>
                  <p style={{ fontSize: 13, color: "rgba(21,21,31,0.5)", margin: 0 }}>No monthly commitment</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{ fontSize: 24, fontWeight: 700, color: "#D4661E", margin: 0 }}>₦1,000</p>
                  <p style={{ fontSize: 11, color: "rgba(21,21,31,0.4)", margin: 0 }}>/week</p>
                </div>
              </div>

              <div style={{ height: 1, background: "rgba(21,21,31,0.08)", margin: "16px 0" }} />

              {[
                "Pinned to top of category for 7 days",
                "Terracotta boost badge on your card",
                "Great for new businesses just starting",
                "Test the platform before committing monthly",
              ].map((f) => (
                <div key={f} style={{ display: "flex", gap: 8, marginBottom: 8, fontSize: 13, color: "#15151F" }}>
                  <span style={{ color: "#D4661E", fontWeight: 700 }}>✓</span> {f}
                </div>
              ))}

              {/* Verified add-on unlock */}
              <div style={{
                marginTop: 8,
                padding: "8px 12px",
                borderRadius: 8,
                background: "rgba(31,77,58,0.06)",
                fontSize: 12,
                color: "#1F4D3A",
                fontWeight: 500,
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}>
                &#128274; Unlocks Verified Badge add-on (+₦1,500/month)
              </div>

              <button
                onClick={() => handlePayment("boost", 1000)}
                disabled={loading === "boost"}
                style={{
                  marginTop: 16,
                  width: "100%",
                  padding: "13px 0",
                  borderRadius: 10,
                  background: loading === "boost" ? "rgba(212,102,30,0.3)" : "#D4661E",
                  color: "#fff",
                  fontSize: 14,
                  fontWeight: 700,
                  border: "none",
                  cursor: loading === "boost" ? "default" : "pointer",
                }}
              >
                {loading === "boost" ? "Opening payment..." : "Boost for a week — ₦1,000"}
              </button>

              {/* Verified add-on button */}
              <button
                onClick={() => handlePayment("boost-verified", 2500)}
                disabled={loading === "boost-verified"}
                style={{
                  marginTop: 8,
                  width: "100%",
                  padding: "11px 0",
                  borderRadius: 10,
                  background: "transparent",
                  color: "#1F4D3A",
                  fontSize: 13,
                  fontWeight: 600,
                  border: "2px solid #1F4D3A",
                  cursor: loading === "boost-verified" ? "default" : "pointer",
                }}
              >
                {loading === "boost-verified" ? "Opening payment..." : "Boost + Verified Badge — ₦2,500/week"}
              </button>
            </div>
          </div>

          {/* Featured */}
          <div style={{
            background: "#1B1A3A",
            borderRadius: 16,
            overflow: "hidden",
            marginBottom: 16,
            boxShadow: "0 8px 24px rgba(27,26,58,0.25)",
          }}>
            <div style={{ height: 5, background: "#E8B84B" }} />
            <div style={{ padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                    <p style={{ fontSize: 18, fontWeight: 700, color: "#F5EFE3", margin: 0 }}>Featured</p>
                    <span style={{
                      fontSize: 10,
                      fontWeight: 700,
                      color: "#1B1A3A",
                      background: "#E8B84B",
                      padding: "2px 8px",
                      borderRadius: 999,
                    }}>POPULAR</span>
                  </div>
                  <p style={{ fontSize: 13, color: "rgba(245,239,227,0.5)", margin: 0 }}>Monthly subscription</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{ fontSize: 24, fontWeight: 700, color: "#E8B84B", margin: 0 }}>₦4,000</p>
                  <p style={{ fontSize: 11, color: "rgba(245,239,227,0.4)", margin: 0 }}>/month</p>
                </div>
              </div>

              <div style={{ height: 1, background: "rgba(245,239,227,0.1)", margin: "16px 0" }} />

              {[
                "Top of category placement",
                "Up to 10 photos + cover photo",
                "Featured gold badge",
                "Vouch Request tool (20/month)",
                "Performance analytics dashboard",
                "Priority in past-customer chat list",
                "Specialties & signature service tags",
              ].map((f) => (
                <div key={f} style={{ display: "flex", gap: 8, marginBottom: 8, fontSize: 13, color: "#F5EFE3" }}>
                  <span style={{ color: "#E8B84B", fontWeight: 700 }}>✓</span> {f}
                </div>
              ))}

              {/* Verified unlock */}
              <div style={{
                marginTop: 8,
                padding: "8px 12px",
                borderRadius: 8,
                background: "rgba(31,77,58,0.3)",
                fontSize: 12,
                color: "#6FCF97",
                fontWeight: 500,
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}>
                &#128274; Unlocks Verified Badge add-on (+₦1,500/month)
              </div>

              <button
                onClick={() => handlePayment("featured", 4000)}
                disabled={loading === "featured"}
                style={{
                  marginTop: 16,
                  width: "100%",
                  padding: "13px 0",
                  borderRadius: 10,
                  background: loading === "featured" ? "rgba(232,184,75,0.5)" : "#E8B84B",
                  color: "#1B1A3A",
                  fontSize: 14,
                  fontWeight: 700,
                  border: "none",
                  cursor: loading === "featured" ? "default" : "pointer",
                }}
              >
                {loading === "featured" ? "Opening payment..." : "Go Featured — ₦4,000/month"}
              </button>

              {/* Featured + Verified bundle */}
              <button
                onClick={() => handlePayment("featured-verified", 5500)}
                disabled={loading === "featured-verified"}
                style={{
                  marginTop: 8,
                  width: "100%",
                  padding: "11px 0",
                  borderRadius: 10,
                  background: "transparent",
                  color: "#6FCF97",
                  fontSize: 13,
                  fontWeight: 600,
                  border: "2px solid #1F4D3A",
                  cursor: loading === "featured-verified" ? "default" : "pointer",
                }}
              >
                {loading === "featured-verified" ? "Opening payment..." : "Featured + Verified Badge — ₦5,500/month"}
              </button>
            </div>
          </div>

          {/* Comparison note */}
          <div style={{
            background: "#fff",
            borderRadius: 16,
            padding: 20,
            border: "1px solid rgba(21,21,31,0.08)",
          }}>
            <p style={{ fontSize: 14, fontWeight: 700, color: "#15151F", margin: "0 0 12px" }}>
              &#128161; Which plan is right for you?
            </p>
            {[
              { icon: "&#128640;", text: "Just starting out? Try Weekly Boost first — low risk, immediate visibility." },
              { icon: "&#9989;", text: "Getting regular clients? Go Featured — top placement pays for itself fast." },
              { icon: "&#128274;", text: "Want maximum trust? Add Verified on top — ID verification closes hesitant clients." },
            ].map((tip, i) => (
              <div key={i} style={{
                display: "flex",
                gap: 10,
                marginBottom: 10,
                fontSize: 13,
                color: "rgba(21,21,31,0.7)",
                lineHeight: 1.5,
              }}>
                <span dangerouslySetInnerHTML={{ __html: tip.icon }} />
                {tip.text}
              </div>
            ))}
          </div>

        </div>
      </main>
    </>
  );
}