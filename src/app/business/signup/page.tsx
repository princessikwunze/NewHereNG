"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

const STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue",
  "Borno", "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT Abuja",
  "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi",
  "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo",
  "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara",
];

const CATEGORIES = [
  "Fashion Designer 🧵", "Mechanic 🔧", "Photographer 📸", "Hair & Makeup 💇",
  "Food & Pastries 🍰", "Electrician 💡", "Plumber 🚰", "Carpenter 🪚",
  "Laundry 🧺", "Others 🗂️",
];

export default function BusinessSignup() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [locating, setLocating] = useState(false);
  const [otherCategory, setOtherCategory] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [showStatePicker, setShowStatePicker] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [photos, setPhotos] = useState<File[]>([]);
  const [alwaysOpen, setAlwaysOpen] = useState(false);
  const [error, setError] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [description, setDescription] = useState("");
  const [address, setAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [hoursWeekday, setHoursWeekday] = useState("");
  const [hoursSaturday, setHoursSaturday] = useState("");
  const [hoursSunday, setHoursSunday] = useState("");
  const [instagram, setInstagram] = useState("");
  const [facebook, setFacebook] = useState("");
  const [tiktok, setTiktok] = useState("");

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => { 
    if (e.target.files) {
      setPhotos(Array.from(e.target.files));
    }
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
  const [locating, setLocating] = useState(false);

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

  const handleSubmit = async () => {
    setError("");
    if (!businessName || !ownerName || !selectedCategory || !selectedState || !phone || !address) {
      setError("Please fill in all required fields marked with *");
      return;
    }
    setSubmitting(true);
    try {
      const insertData = {
        business_name: businessName,
        owner_name: ownerName,
        category: selectedCategory === "Others" ? otherCategory : selectedCategory,
        description: description,
        state: selectedState,
        address: address,
        landmark: landmark,
        phone: phone,
        whatsapp: whatsapp,
        email: email,
        always_open: alwaysOpen,
        hours_weekday: alwaysOpen ? "24/7" : hoursWeekday,
        hours_saturday: alwaysOpen ? "24/7" : hoursSaturday,
        hours_sunday: alwaysOpen ? "24/7" : hoursSunday,
        instagram: instagram,
        facebook: facebook,
        tiktok: tiktok,
        plan: "free",
        is_verified: false,
        is_active: false,
      };

      const result = await supabase.from("businesses").insert(insertData).select().single();

      if (result.error) {
        setError("Database error: " + result.error.message);
        setSubmitting(false);
        return;
      }

      const business = result.data;

      if (photos.length > 0 && business) {
        for (let i = 0; i < photos.length; i++) {
          const photo = photos[i];
          const fileExt = photo.name.split(".").pop();
          const fileName = business.id + "/" + Date.now() + i + "." + fileExt;
          const uploadResult = await supabase.storage.from("business-photos").upload(fileName, photo);
          if (!uploadResult.error) {
            const urlData = supabase.storage.from("business-photos").getPublicUrl(fileName);
            await supabase.from("business_photos").insert({
              business_id: business.id,
              photo_url: urlData.data.publicUrl,
            });
          }
        }
      }

      setSubmitted(true);
    } catch (err) {
      setError("Unexpected error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <main style={{ minHeight: "100vh", background: "#F5EFE3", fontFamily: "Inter, sans-serif", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 20px", textAlign: "center" }}>
        <div style={{ width: 72, height: 72, borderRadius: "50%", background: "#1F4D3A", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, marginBottom: 20, color: "#fff" }}>
          ✓
        </div>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: "#15151F", margin: "0 0 8px" }}>You are listed!</h2>
        <p style={{ fontSize: 14, color: "rgba(21,21,31,0.6)", margin: "0 0 8px", lineHeight: 1.6 }}>
          Your business is now live on NewHereNG. Clients across Nigeria can find you.
        </p>
        <div style={{ background: "#fff", borderRadius: 16, padding: 20, margin: "20px 0", border: "2px solid rgba(212,102,30,0.2)", maxWidth: 400, width: "100%" }}>
          <p style={{ fontSize: 14, fontWeight: 700, color: "#15151F", margin: "0 0 6px" }}>One thing missing</p>
          <p style={{ fontSize: 13, color: "rgba(21,21,31,0.6)", margin: "0 0 14px", lineHeight: 1.5 }}>
            Invite your first past customers to vouch for you.
          </p>
          <button style={{ width: "100%", padding: "11px 0", background: "#1F4D3A", color: "#fff", borderRadius: 10, border: "none", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            Invite past customers to vouch for you
          </button>
          <a href="/pricing" style={{ display: "block", width: "100%", padding: "11px 0", background: "#E8B84B", color: "#1B1A3A", borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: "pointer", textAlign: "center", textDecoration: "none", marginTop: 10, boxSizing: "border-box" }}>
            Upgrade to Featured - get found first
          </a>
        </div>
        <a href="/" style={{ fontSize: 13, color: "#1B1A3A", fontWeight: 600, textDecoration: "underline" }}>Back to home</a>
      </main>
    );
  }

  const inputStyle: React.CSSProperties = { width: "100%", padding: "11px 14px", borderRadius: 10, border: "1px solid rgba(21,21,31,0.15)", fontSize: 14, outline: "none", background: "#F5EFE3", color: "#15151F", boxSizing: "border-box" };
  const labelStyle = { fontSize: 12, fontWeight: 600, color: "rgba(21,21,31,0.6)", display: "block", marginBottom: 6 };
  const sectionStyle = { background: "#fff", borderRadius: 16, padding: 20, marginBottom: 16, border: "1px solid rgba(21,21,31,0.06)" };
  const sectionTitle = { fontSize: 13, fontWeight: 700, color: "#D4661E", textTransform: "uppercase", letterSpacing: 0.5, margin: "0 0 16px", fontFamily: "monospace" };

  return (
    <main style={{ minHeight: "100vh", background: "#F5EFE3", fontFamily: "Inter, sans-serif" }}>
      <div style={{ background: "#1B1A3A", padding: "16px 20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, maxWidth: 600, margin: "0 auto" }}>
          <a href="/" style={{ fontSize: 20, color: "#F5EFE3", textDecoration: "none" }}>&#8592;</a>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#F5EFE3" }}>NewHereNG</div>
            <div style={{ fontSize: 11, color: "rgba(245,239,227,0.5)", fontStyle: "italic" }}>List your business</div>
          </div>
        </div>
      </div>

      <div style={{ background: "#1B1A3A", padding: "20px 20px 28px", borderTop: "1px solid rgba(245,239,227,0.08)" }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: "#F5EFE3", margin: "0 0 6px" }}>Get found by clients near you</h1>
          <p style={{ fontSize: 13, color: "rgba(245,239,227,0.6)", margin: 0 }}>Takes about 3 minutes. Free to list.</p>
        </div>
      </div>

      <div style={{ padding: "24px 20px 60px", maxWidth: 600, margin: "0 auto" }}>
        {error && (
          <div style={{ background: "rgba(212,102,30,0.1)", border: "1px solid #D4661E", borderRadius: 10, padding: "12px 16px", marginBottom: 16, fontSize: 13, color: "#D4661E", fontWeight: 500 }}>
            {error}
          </div>
        )}

        <div style={sectionStyle}>
          <p style={sectionTitle}>Basic Information</p>
          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>Business name *</label>
            <input value={businessName} onChange={(e) => setBusinessName(e.target.value)} placeholder="e.g. Hassan's Fashion House" style={inputStyle} />
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>Your name *</label>
            <input value={ownerName} onChange={(e) => setOwnerName(e.target.value)} placeholder="e.g. Amina Bello" style={inputStyle} />
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>Category *</label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {CATEGORIES.map((cat) => (
                <button key={cat} onClick={() => setSelectedCategory(cat)} style={{ padding: "10px 12px", borderRadius: 10, fontSize: 13, background: selectedCategory === cat ? "#1B1A3A" : "#F5EFE3", color: selectedCategory === cat ? "#F5EFE3" : "rgba(21,21,31,0.7)", border: selectedCategory === cat ? "none" : "1px solid rgba(21,21,31,0.12)", cursor: "pointer", textAlign: "left", fontWeight: selectedCategory === cat ? 600 : 400 }}>
                  {cat}
                </button>
              ))}
            </div>
            {selectedCategory === "Others" && (
              <input value={otherCategory} onChange={(e) => setOtherCategory(e.target.value)} placeholder="Describe your service..." style={{ ...inputStyle, marginTop: 10, border: "1px solid #D4661E" }} />
            )}
          </div>
          <div>
            <label style={labelStyle}>Short description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Tell clients what makes your business special..." rows={3} style={{ ...inputStyle, resize: "none", fontFamily: "Inter, sans-serif" }} />
          </div>
        </div>

        <div style={sectionStyle}>
          <p style={sectionTitle}>Location</p>
          <button
  type="button"
  onClick={handleUseLocation}
  style={{
    background: "#1F4D3A",
    border: "none",
    borderRadius: 8,
    padding: "8px 14px",
    cursor: "pointer",
    color: "#fff",
    fontSize: 13,
    fontWeight: 600,
    marginBottom: 10,
  }}
>
  {locating ? "Finding..." : "📍 Use my current location"}
</button>
          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>State *</label>
            <button onClick={() => setShowStatePicker(true)} style={{ ...inputStyle, textAlign: "left", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", color: selectedState ? "#15151F" : "rgba(21,21,31,0.4)" }}>
              <span>{selectedState || "Select your state"}</span>
              <span>&#9660;</span>
            </button>
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>Area / street address *</label>
            <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="e.g. Opposite Total Filling Station, Sabon Tasha" style={inputStyle} />
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>Landmark</label>
            <input value={landmark} onChange={(e) => setLandmark(e.target.value)} placeholder="e.g. Behind Central Mosque, next to GTBank" style={inputStyle} />
          </div>
        </div>

        {showStatePicker && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 50, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
            <div style={{ width: "100%", maxWidth: 600, background: "#F5EFE3", borderRadius: "24px 24px 0 0", padding: "20px 20px 40px", maxHeight: "70vh", overflowY: "auto" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <p style={{ fontSize: 16, fontWeight: 700, color: "#15151F", margin: 0 }}>Select your state</p>
                <button onClick={() => setShowStatePicker(false)} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer" }}>X</button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {STATES.map((state) => (
                  <button key={state} onClick={() => { setSelectedState(state); setShowStatePicker(false); }} style={{ padding: "10px 14px", borderRadius: 10, fontSize: 13, textAlign: "left", background: selectedState === state ? "#1B1A3A" : "#fff", color: selectedState === state ? "#F5EFE3" : "#15151F", border: selectedState === state ? "none" : "1px solid rgba(21,21,31,0.1)", cursor: "pointer" }}>
                    {state}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        <div style={sectionStyle}>
          <p style={sectionTitle}>Contact Details</p>
          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>Phone number *</label>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="e.g. 08012345678" style={inputStyle} />
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>WhatsApp number (if different)</label>
            <input value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} placeholder="e.g. 08012345678" style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>Email address (optional)</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="e.g. amina@gmail.com" style={inputStyle} />
          </div>
        </div>

        <div style={sectionStyle}>
          <p style={sectionTitle}>Opening Hours</p>
          <button onClick={() => setAlwaysOpen(!alwaysOpen)} style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 14px", borderRadius: 10, marginBottom: 14, cursor: "pointer", background: alwaysOpen ? "#1F4D3A" : "#F5EFE3", border: alwaysOpen ? "none" : "1px solid rgba(21,21,31,0.15)" }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: alwaysOpen ? "#fff" : "#15151F" }}>Always open (24/7)</span>
            <div style={{ width: 40, height: 22, borderRadius: 999, background: alwaysOpen ? "#E8B84B" : "rgba(21,21,31,0.2)", position: "relative" }}>
              <div style={{ position: "absolute", width: 18, height: 18, borderRadius: "50%", background: "#fff", top: 2, left: alwaysOpen ? 20 : 2 }} />
            </div>
          </button>
          {!alwaysOpen && (
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                <span style={{ fontSize: 13, color: "#15151F", fontWeight: 500, minWidth: 120 }}>Mon - Fri</span>
                <input value={hoursWeekday} onChange={(e) => setHoursWeekday(e.target.value)} placeholder="e.g. 8am - 6pm or Closed" style={{ flex: 1, padding: "9px 12px", borderRadius: 10, border: "1px solid rgba(21,21,31,0.15)", fontSize: 13, outline: "none", background: "#F5EFE3", color: "#15151F" }} />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                <span style={{ fontSize: 13, color: "#15151F", fontWeight: 500, minWidth: 120 }}>Saturday</span>
                <input value={hoursSaturday} onChange={(e) => setHoursSaturday(e.target.value)} placeholder="e.g. 9am - 4pm or Closed" style={{ flex: 1, padding: "9px 12px", borderRadius: 10, border: "1px solid rgba(21,21,31,0.15)", fontSize: 13, outline: "none", background: "#F5EFE3", color: "#15151F" }} />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 13, color: "#15151F", fontWeight: 500, minWidth: 120 }}>Sunday</span>
                <input value={hoursSunday} onChange={(e) => setHoursSunday(e.target.value)} placeholder="e.g. Closed" style={{ flex: 1, padding: "9px 12px", borderRadius: 10, border: "1px solid rgba(21,21,31,0.15)", fontSize: 13, outline: "none", background: "#F5EFE3", color: "#15151F" }} />
              </div>
            </div>
          )}
          {alwaysOpen && (
            <div style={{ padding: "10px 14px", background: "rgba(31,77,58,0.08)", borderRadius: 10, fontSize: 13, color: "#1F4D3A", fontWeight: 500 }}>
              Your business will show as open 24 hours, 7 days a week
            </div>
          )}
        </div>

        <div style={sectionStyle}>
          <p style={sectionTitle}>Photos of Your Work</p>
          <p style={{ fontSize: 12, color: "rgba(21,21,31,0.5)", margin: "0 0 16px" }}>Add at least 3 photos. Businesses with photos get 4x more clicks.</p>
          <label style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, padding: "28px 20px", borderRadius: 12, border: "2px dashed rgba(21,21,31,0.2)", background: "#F5EFE3", cursor: "pointer", marginBottom: 12 }}>
            <span style={{ fontSize: 32 }}>📷</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: "#15151F" }}>Tap to upload photos</span>
            <span style={{ fontSize: 12, color: "rgba(21,21,31,0.5)" }}>JPG, PNG up to 5MB each</span>
            <input type="file" accept="image/*" multiple onChange={handlePhotoChange} style={{ display: "none" }} />
          </label>
          {photos.length > 0 && (
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
              {photos.map((photo, i) => (
                <div key={i} style={{ width: 80, height: 80, borderRadius: 10, overflow: "hidden", border: "1px solid rgba(21,21,31,0.1)" }}>
                  <img src={URL.createObjectURL(photo)} alt={"photo " + (i + 1)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
              ))}
              <p style={{ fontSize: 12, color: "#1F4D3A", fontWeight: 600, width: "100%", margin: "4px 0 0" }}>
                {photos.length} photo{photos.length > 1 ? "s" : ""} selected
              </p>
            </div>
          )}
        </div>

        <div style={sectionStyle}>
          <p style={sectionTitle}>Social Media (Optional)</p>
          <div style={{ marginBottom: 12 }}>
            <label style={labelStyle}>Instagram</label>
            <input value={instagram} onChange={(e) => setInstagram(e.target.value)} placeholder="@yourusername" style={inputStyle} />
          </div>
          <div style={{ marginBottom: 12 }}>
            <label style={labelStyle}>Facebook</label>
            <input value={facebook} onChange={(e) => setFacebook(e.target.value)} placeholder="facebook.com/yourpage" style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>TikTok</label>
            <input value={tiktok} onChange={(e) => setTiktok(e.target.value)} placeholder="@yourusername" style={inputStyle} />
          </div>
        </div>

        <div style={{ background: "rgba(27,26,58,0.04)", borderRadius: 12, padding: "14px 16px", marginBottom: 16, fontSize: 12, color: "rgba(21,21,31,0.55)", lineHeight: 1.6 }}>
          By listing your business you agree that the information provided is accurate and that past customers may leave honest reviews about your service.
        </div>

        <button onClick={handleSubmit} disabled={submitting} style={{ width: "100%", padding: "15px 0", borderRadius: 12, background: submitting ? "rgba(27,26,58,0.4)" : "#1B1A3A", color: "#F5EFE3", fontSize: 15, fontWeight: 700, border: "none", cursor: submitting ? "default" : "pointer", marginBottom: 10 }}>
          {submitting ? "Saving your business..." : "List my business - it is free"}
        </button>

        <p style={{ textAlign: "center", fontSize: 12, color: "rgba(21,21,31,0.45)", margin: 0 }}>
          You can edit your profile anytime after listing.
        </p>
      </div>
    </main>
  );
}
