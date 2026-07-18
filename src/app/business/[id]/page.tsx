"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function BusinessDetail() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [business, setBusiness] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBusiness() {
      const { data, error } = await supabase
        .from("businesses")
        .select("*, business_photos(photo_url)")
        .eq("id", id)
        .single();

      if (!error) setBusiness(data);
      setLoading(false);
    }
    fetchBusiness();
  }, [id]);

  if (loading) {
    return (
      <div style={{ padding: 40, textAlign: "center" }}>
        <p>Loading...</p>
      </div>
    );
  }

  if (!business) {
    return (
      <div style={{ padding: 40, textAlign: "center" }}>
        <p>Business not found.</p>
        <a href="/" style={{ color: "#1F4D3A" }}>← Back to Home</a>
      </div>
    );
  }

  const whatsappNumber = business.whatsapp
    ? (() => {
        const digits = business.whatsapp.replace(/\D/g, "");
        if (digits.startsWith("0")) return "234" + digits.slice(1);
        if (digits.startsWith("234")) return digits;
        return "234" + digits;
      })()
    : "";

  return (
    <div style={{ maxWidth: 700, margin: "0 auto", padding: "20px 16px 60px" }}>
      
       <a href="/"
        style={{
          display: "inline-block",
          marginBottom: 16,
          color: "#1F4D3A",
          textDecoration: "none",
          fontSize: 14,
          fontWeight: 600,
        }}
      >
        ← Back to Home
      </a>

      {business.business_photos && business.business_photos.length > 0 && (
        <div
          style={{
            display: "flex",
            gap: 8,
            overflowX: "auto",
            marginBottom: 20,
            borderRadius: 16,
          }}
        >
          {business.business_photos.map((photo: any, i: number) => (
            <img
              key={i}
              src={photo.photo_url}
              alt={business.business_name}
              style={{
                width: i === 0 ? "100%" : 160,
                height: 220,
                objectFit: "cover",
                borderRadius: 12,
                flexShrink: 0,
              }}
            />
          ))}
        </div>
      )}

      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, margin: 0 }}>
          {business.business_name}
        </h1>
        {business.is_verified && (
          <span
            style={{
              fontSize: 11,
              background: "#1F4D3A",
              color: "#fff",
              padding: "3px 8px",
              borderRadius: 6,
              fontWeight: 600,
            }}
          >
            ✓ Verified
          </span>
        )}
      </div>

      <p style={{ fontSize: 14, color: "rgba(21,21,31,0.6)", margin: "4px 0 16px" }}>
        {business.category} · {business.state}
      </p>

      {business.description && (
        <p style={{ fontSize: 15, lineHeight: 1.6, marginBottom: 20 }}>
          {business.description}
        </p>
      )}

      <div
        style={{
          display: "flex",
          gap: 10,
          marginBottom: 24,
          flexWrap: "wrap",
        }}
      >
        {business.phone && (
          
            href={"tel:" + business.phone}
            style={{
              background: "#1F4D3A",
              color: "#fff",
              padding: "10px 18px",
              borderRadius: 8,
              textDecoration: "none",
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            Call
          </a>
        )}
        {business.whatsapp && (
          
            href={"https://wa.me/" + whatsappNumber}
            target="_blank"
            rel="noreferrer"
            style={{
              background: "#25D366",
              color: "#fff",
              padding: "10px 18px",
              borderRadius: 8,
              textDecoration: "none",
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            WhatsApp
          </a>
        )}
      </div>

      <div
        style={{
          background: "#F5EFE3",
          borderRadius: 12,
          padding: 16,
          marginBottom: 20,
        }}
      >
        <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 10 }}>Location</h3>
        <p style={{ fontSize: 14, margin: "0 0 4px" }}>{business.address}</p>
        {business.landmark && (
          <p style={{ fontSize: 13, color: "rgba(21,21,31,0.6)", margin: 0 }}>
            Landmark: {business.landmark}
          </p>
        )}
      </div>

      {!business.always_open && (
        <div style={{ marginBottom: 20 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 10 }}>Hours</h3>
          <p style={{ fontSize: 14, margin: "0 0 4px" }}>Weekdays: {business.hours_weekday}</p>
          <p style={{ fontSize: 14, margin: "0 0 4px" }}>Saturday: {business.hours_saturday}</p>
          <p style={{ fontSize: 14, margin: 0 }}>Sunday: {business.hours_sunday}</p>
        </div>
      )}

      {(business.instagram || business.facebook || business.tiktok) && (
        <div style={{ display: "flex", gap: 12 }}>
          {business.instagram && (
            <a href={business.instagram} target="_blank" rel="noreferrer" style={{ fontSize: 14, color: "#1F4D3A" }}>
              Instagram
            </a>
          )}
          {business.facebook && (
            <a href={business.facebook} target="_blank" rel="noreferrer" style={{ fontSize: 14, color: "#1F4D3A" }}>
              Facebook
            </a>
          )}
          {business.tiktok && (
            <a href={business.tiktok} target="_blank" rel="noreferrer" style={{ fontSize: 14, color: "#1F4D3A" }}>
              TikTok
            </a>
          )}
        </div>
      )}
    </div>
  );
}