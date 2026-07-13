"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

const NIGERIAN_STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue",
  "Borno", "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT",
  "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi",
  "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo",
  "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara",
];

type Props = {
  business: any | null;
  onClose: () => void;
  onSaved: () => void;
};

export default function BusinessForm({ business, onClose, onSaved }: Props) {
  const [form, setForm] = useState({
    business_name: business?.business_name || "",
    owner_name: business?.owner_name || "",
    category: business?.category || "",
    other_category: business?.other_category || "",
    description: business?.description || "",
    state: business?.state || "",
    address: business?.address || "",
    landmark: business?.landmark || "",
    phone: business?.phone || "",
    whatsapp: business?.whatsapp || "",
    email: business?.email || "",
    always_open: business?.always_open || false,
    hours_weekday: business?.hours_weekday || "",
    hours_saturday: business?.hours_saturday || "",
    hours_sunday: business?.hours_sunday || "",
    instagram: business?.instagram || "",
    facebook: business?.facebook || "",
    tiktok: business?.tiktok || "",
    plan: business?.plan || "free",
    is_verified: business?.is_verified || false,
    is_active: business?.is_active ?? true,
  });
  const [saving, setSaving] = useState(false);

  function update(field: string, value: any) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);

    const { error } = business
      ? await supabase.from("businesses").update(form).eq("id", business.id)
      : await supabase.from("businesses").insert([form]);

    setSaving(false);

    if (error) {
      alert("Save failed: " + error.message);
    } else {
      onSaved();
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">
            {business ? "Edit Business" : "Add Business"}
          </h2>
          <button onClick={onClose} className="text-gray-500 text-xl">
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Input label="Business Name" value={form.business_name} onChange={(v) => update("business_name", v)} required />
            <Input label="Owner Name" value={form.owner_name} onChange={(v) => update("owner_name", v)} />
            <Input label="Category" value={form.category} onChange={(v) => update("category", v)} required />
            <Input label="Other Category (if 'Other')" value={form.other_category} onChange={(v) => update("other_category", v)} />
          </div>

          <Textarea label="Description" value={form.description} onChange={(v) => update("description", v)} />

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium block mb-1">State</label>
              <select
                value={form.state}
                onChange={(e) => update("state", e.target.value)}
                className="w-full border rounded px-3 py-2"
                required
              >
                <option value="">Select state</option>
                {NIGERIAN_STATES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <Input label="Address" value={form.address} onChange={(v) => update("address", v)} />
            <Input label="Landmark" value={form.landmark} onChange={(v) => update("landmark", v)} />
            <Input label="Phone" value={form.phone} onChange={(v) => update("phone", v)} />
            <Input label="WhatsApp" value={form.whatsapp} onChange={(v) => update("whatsapp", v)} />
            <Input label="Email" value={form.email} onChange={(v) => update("email", v)} />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.always_open}
              onChange={(e) => update("always_open", e.target.checked)}
            />
            <label className="text-sm">Always open</label>
          </div>

          {!form.always_open && (
            <div className="grid grid-cols-3 gap-3">
              <Input label="Weekday Hours" value={form.hours_weekday} onChange={(v) => update("hours_weekday", v)} placeholder="8am - 6pm" />
              <Input label="Saturday Hours" value={form.hours_saturday} onChange={(v) => update("hours_saturday", v)} placeholder="9am - 4pm" />
              <Input label="Sunday Hours" value={form.hours_sunday} onChange={(v) => update("hours_sunday", v)} placeholder="Closed" />
            </div>
          )}

          <div className="grid grid-cols-3 gap-3">
            <Input label="Instagram" value={form.instagram} onChange={(v) => update("instagram", v)} />
            <Input label="Facebook" value={form.facebook} onChange={(v) => update("facebook", v)} />
            <Input label="TikTok" value={form.tiktok} onChange={(v) => update("tiktok", v)} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium block mb-1">Plan</label>
              <select
                value={form.plan}
                onChange={(e) => update("plan", e.target.value)}
                className="w-full border rounded px-3 py-2"
              >
                <option value="free">Free</option>
                <option value="featured">Featured</option>
                <option value="weekly_boost">Weekly Boost</option>
              </select>
            </div>
            <div className="flex items-end gap-4">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.is_verified}
                  onChange={(e) => update("is_verified", e.target.checked)}
                />
                Verified
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.is_active}
                  onChange={(e) => update("is_active", e.target.checked)}
                />
                Active
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded border">
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 rounded bg-black text-white font-medium"
            >
              {saving ? "Saving..." : business ? "Save Changes" : "Add Business"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

type InputProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  placeholder?: string;
};

function Input({ label, value, onChange, required = false, placeholder = "" }: InputProps) {
  return (
    <div>
      <label className="text-sm font-medium block mb-1">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        placeholder={placeholder}
        className="w-full border rounded px-3 py-2"
      />
    </div>
  );
}

type TextareaProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

function Textarea({ label, value, onChange }: TextareaProps) {
  return (
    <div>
      <label className="text-sm font-medium block mb-1">{label}</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
        className="w-full border rounded px-3 py-2"
      />
    </div>
  );
}