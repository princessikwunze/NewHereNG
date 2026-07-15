"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import BusinessForm from "./BusinessForm";

// TEMPORARY password lock — replace with real auth later
const ADMIN_PASSWORD = "Princess@1105"; 
const ADMIN_PROFILE = {
  name: "Ikwunze Princess",
  email: "princessikwunze@gmail.com",
  phone: "09026194703",
  photoUrl: "", // add a hosted image URL here later if you want a real photo
};

type Business = {
  id: string;
  created_at: string;
  business_name: string;
  owner_name: string;
  category: string;
  other_category: string | null;
  description: string | null;
  state: string;
  address: string | null;
  landmark: string | null;
  phone: string | null;
  whatsapp: string | null;
  email: string | null;
  always_open: boolean;
  hours_weekday: string | null;
  hours_saturday: string | null;
  hours_sunday: string | null;
  instagram: string | null;
  facebook: string | null;
  tiktok: string | null;
  plan: string;
  is_verified: boolean;
  is_active: boolean;
};

export default function AdminPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingBusiness, setEditingBusiness] = useState<Business | null>(null);

  useEffect(() => {
    if (sessionStorage.getItem("admin_unlocked") === "true") {
      setUnlocked(true);
    }
  }, []);

  useEffect(() => {
    if (unlocked) fetchBusinesses();
  }, [unlocked]);

  async function fetchBusinesses() {
    setLoading(true);
    const { data, error } = await supabase
      .from("businesses")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
    } else {
      setBusinesses(data as Business[]);
    }
    setLoading(false);
  }

  function handlePasswordSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (passwordInput === ADMIN_PASSWORD) {
      sessionStorage.setItem("admin_unlocked", "true");
      setUnlocked(true);
      setPasswordError("");
    } else {
      setPasswordError("Incorrect password");
    }
  }

  async function toggleField(business: Business, field: "is_active" | "is_verified") {
    const { error } = await supabase
      .from("businesses")
      .update({ [field]: !business[field] })
      .eq("id", business.id);

    if (error) {
      alert("Update failed: " + error.message);
    } else {
      fetchBusinesses();
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this business permanently?")) return;
    const { error } = await supabase.from("businesses").delete().eq("id", id);
    if (error) {
      alert("Delete failed: " + error.message);
    } else {
      fetchBusinesses();
    }
  }

  if (!unlocked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <form
          onSubmit={handlePasswordSubmit}
          className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm"
        >
          <h1 className="text-xl font-bold mb-4 text-center">Admin Access</h1>
          <input
            type="password"
            value={passwordInput}
            onChange={(e) => setPasswordInput(e.target.value)}
            placeholder="Enter admin password"
            className="w-full border rounded px-3 py-2 mb-3"
            autoFocus
          />
          {passwordError && (
            <p className="text-red-500 text-sm mb-3">{passwordError}</p>
          )}
          <button
            type="submit"
            className="w-full bg-black text-white rounded py-2 font-medium"
          >
            Unlock
          </button>
        </form>
      </div>
    );
  }

  const filtered = businesses.filter(
    (b) =>
      b.business_name?.toLowerCase().includes(search.toLowerCase()) ||
      b.state?.toLowerCase().includes(search.toLowerCase()) ||
      b.category?.toLowerCase().includes(search.toLowerCase())
  );

  const stats = {
    total: businesses.length,
    active: businesses.filter((b) => b.is_active).length,
    pending: businesses.filter((b) => !b.is_active).length,
    verified: businesses.filter((b) => b.is_verified).length,
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div
  style={{
    display: "flex",
    alignItems: "center",
    gap: 16,
    background: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  }}
>
  {ADMIN_PROFILE.photoUrl ? (
    <img
      src={ADMIN_PROFILE.photoUrl}
      alt={ADMIN_PROFILE.name}
      style={{ width: 56, height: 56, borderRadius: "50%", objectFit: "cover" }}
    />
  ) : (
    <div
      style={{
        width: 56,
        height: 56,
        borderRadius: "50%",
        background: "#1B1A3A",
        color: "#F5EFE3",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 700,
        fontSize: 18,
      }}
    >
      IP
    </div>
  )}
  <div>
    <p style={{ fontWeight: 700, fontSize: 16, margin: 0 }}>{ADMIN_PROFILE.name}</p>
    <p style={{ fontSize: 13, color: "#666", margin: 0 }}>{ADMIN_PROFILE.email}</p>
    <p style={{ fontSize: 13, color: "#666", margin: 0 }}>{ADMIN_PROFILE.phone}</p>
  </div>
</div>
        <div className="flex justify-between items-center mb-6">
  <div className="flex items-center gap-4">
    <h1 className="text-2xl font-bold">NewHereNG Admin</h1>
    <a href="/" className="text-sm text-blue-600 underline">
      ← Back to Home
    </a>
  </div>
  <button
    onClick={() => {
      setEditingBusiness(null);
      setShowForm(true);
    }}
    className="bg-black text-white px-4 py-2 rounded font-medium"
  >
    + Add Business
  </button>
</div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <StatCard label="Total" value={stats.total} />
          <StatCard label="Active" value={stats.active} />
          <StatCard label="Pending" value={stats.pending} />
          <StatCard label="Verified" value={stats.verified} />
        </div>

        <input
          type="text"
          placeholder="Search by name, state, or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded px-3 py-2 mb-4"
        />

        {loading ? (
          <p>Loading businesses...</p>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-100 text-left">
                <tr>
                  <th className="p-3">Name</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">State</th>
                  <th className="p-3">Phone</th>
                  <th className="p-3">Plan</th>
                  <th className="p-3">Verified</th>
                  <th className="p-3">Active</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((b) => (
                  <tr key={b.id} className="border-t">
                    <td className="p-3 font-medium">{b.business_name}</td>
                    <td className="p-3">{b.category}</td>
                    <td className="p-3">{b.state}</td>
                    <td className="p-3">{b.phone}</td>
                    <td className="p-3 capitalize">{b.plan}</td>
                    <td className="p-3">
                      <button
                        onClick={() => toggleField(b, "is_verified")}
                        className={`px-2 py-1 rounded text-xs ${
                          b.is_verified
                            ? "bg-blue-100 text-blue-700"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        {b.is_verified ? "Verified" : "Not verified"}
                      </button>
                    </td>
                    <td className="p-3">
                      <button
                        onClick={() => toggleField(b, "is_active")}
                        className={`px-2 py-1 rounded text-xs ${
                          b.is_active
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {b.is_active ? "Active" : "Pending"}
                      </button>
                    </td>
                    <td className="p-3 space-x-2 whitespace-nowrap">
                      <button
                        onClick={() => {
                          setEditingBusiness(b);
                          setShowForm(true);
                        }}
                        className="text-blue-600 underline text-xs"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(b.id)}
                        className="text-red-600 underline text-xs"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <p className="p-4 text-center text-gray-500">No businesses found.</p>
            )}
          </div>
        )}
      </div>

      {showForm && (
        <BusinessForm
          business={editingBusiness}
          onClose={() => setShowForm(false)}
          onSaved={() => {
            setShowForm(false);
            fetchBusinesses();
          }}
        />
      )}
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 text-center">
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-gray-500 text-sm">{label}</p>
    </div>
  );
}