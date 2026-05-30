import { useState } from "react";

export function ProfileScreen({ navigate, user, setUser, onLogout, language }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || "Rajesh Kumar",
    phone: user?.phone || "9876543210",
    village: user?.village || "Dharwad",
    district: "Dharwad",
    state: "Karnataka",
    acres: "5.5",
    crops: "Wheat, Soybean",
    soilType: "Black Cotton Soil",
    soilPH: "6.8",
    irrigationType: "Drip + Flood",
    farmingExperience: "12 years",
  });

  const handleSave = () => {
    setUser({ ...user, ...form });
    setEditing(false);
  };

  return (
    <div style={{ minHeight: "100%", background: "#f5f7f5" }}>
      <div style={{ background: "linear-gradient(135deg, #1a237e, #3949ab)", padding: "52px 20px 24px" }}>
        <button className="back-btn" onClick={() => navigate("home")}>←</button>
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <div style={{ width: 64, height: 64, borderRadius: 20, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, border: "2px solid rgba(255,255,255,0.3)" }}>👨‍🌾</div>
          <div>
            <h1 style={{ color: "white", fontSize: 20, fontWeight: 800 }}>{form.name}</h1>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, marginTop: 3 }}>📍 {form.village}, {form.state}</p>
            <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
              <span style={{ background: "rgba(255,255,255,0.2)", color: "white", fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 10 }}>🌾 {form.acres} acres</span>
              <span style={{ background: "rgba(255,255,255,0.2)", color: "white", fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 10 }}>⏳ {form.farmingExperience}</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: 16 }}>
        <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
          <button onClick={() => setEditing(!editing)} className={editing ? "btn-secondary" : "btn-primary"} style={{ flex: 1 }}>
            {editing ? "✕ Cancel" : "✏️ Edit Profile"}
          </button>
          {editing && <button onClick={handleSave} className="btn-primary" style={{ flex: 1 }}>💾 Save</button>}
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginBottom: 14 }}>
          {[
            { icon: "🌾", label: "Acres", value: form.acres },
            { icon: "🌱", label: "Crops", value: "2" },
            { icon: "💧", label: "Zones", value: "3" },
          ].map((s, i) => (
            <div key={i} style={{ background: "white", borderRadius: 12, padding: "12px 8px", textAlign: "center", border: "1px solid #d8ead2" }}>
              <div style={{ fontSize: 24 }}>{s.icon}</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: "#1a2e1f", marginTop: 4 }}>{s.value}</div>
              <div style={{ fontSize: 10, color: "#7a9580", fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Personal Info */}
        <div style={{ background: "white", borderRadius: 16, padding: 16, marginBottom: 12, border: "1px solid #d8ead2" }}>
          <h3 style={{ fontSize: 13, fontWeight: 700, color: "#4a6550", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 14 }}>Personal Information</h3>
          {[
            { label: "Full Name", key: "name", icon: "👤" },
            { label: "Phone", key: "phone", icon: "📱" },
            { label: "Village/Town", key: "village", icon: "🏘️" },
            { label: "District", key: "district", icon: "📍" },
            { label: "State", key: "state", icon: "🗺️" },
          ].map(field => (
            <div key={field.key} style={{ marginBottom: 12 }}>
              <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 700, color: "#7a9580", textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 5 }}>
                <span>{field.icon}</span> {field.label}
              </label>
              {editing ? (
                <input value={form[field.key]} onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                  style={{ width: "100%", padding: "10px 12px", border: "1.5px solid #d8ead2", borderRadius: 10, fontSize: 13, fontFamily: "'Sora', sans-serif", outline: "none" }} />
              ) : (
                <div style={{ fontSize: 14, fontWeight: 600, color: "#1a2e1f", padding: "10px 12px", background: "#f5f7f5", borderRadius: 10 }}>{form[field.key]}</div>
              )}
            </div>
          ))}
        </div>

        {/* Farm Info */}
        <div style={{ background: "white", borderRadius: 16, padding: 16, marginBottom: 12, border: "1px solid #d8ead2" }}>
          <h3 style={{ fontSize: 13, fontWeight: 700, color: "#4a6550", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 14 }}>🌾 Farm Information</h3>
          {[
            { label: "Land (Acres)", key: "acres", icon: "📐" },
            { label: "Crops Cultivated", key: "crops", icon: "🌱" },
            { label: "Irrigation Type", key: "irrigationType", icon: "💧" },
            { label: "Experience", key: "farmingExperience", icon: "⏳" },
          ].map(field => (
            <div key={field.key} style={{ marginBottom: 12 }}>
              <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 700, color: "#7a9580", textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 5 }}>
                <span>{field.icon}</span> {field.label}
              </label>
              {editing ? (
                <input value={form[field.key]} onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                  style={{ width: "100%", padding: "10px 12px", border: "1.5px solid #d8ead2", borderRadius: 10, fontSize: 13, fontFamily: "'Sora', sans-serif", outline: "none" }} />
              ) : (
                <div style={{ fontSize: 14, fontWeight: 600, color: "#1a2e1f", padding: "10px 12px", background: "#f5f7f5", borderRadius: 10 }}>{form[field.key]}</div>
              )}
            </div>
          ))}
        </div>

        {/* Soil Info */}
        <div style={{ background: "white", borderRadius: 16, padding: 16, marginBottom: 12, border: "1px solid #d8ead2" }}>
          <h3 style={{ fontSize: 13, fontWeight: 700, color: "#4a6550", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 14 }}>🪨 Soil Information</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[
              { label: "Soil Type", value: form.soilType },
              { label: "pH Level", value: form.soilPH },
              { label: "Organic Matter", value: "2.4%" },
              { label: "Nitrogen (N)", value: "Medium" },
              { label: "Phosphorus (P)", value: "Low" },
              { label: "Potassium (K)", value: "High" },
            ].map((item, i) => (
              <div key={i} style={{ background: "#f5f7f5", borderRadius: 10, padding: "10px 12px" }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: "#7a9580", textTransform: "uppercase", letterSpacing: 0.4 }}>{item.label}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#1a2e1f", marginTop: 3 }}>{item.value}</div>
              </div>
            ))}
          </div>
        </div>

        <button onClick={onLogout} style={{ width: "100%", padding: 14, borderRadius: 10, border: "1.5px solid #e74c3c", background: "#fff0f0", color: "#e74c3c", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "'Sora', sans-serif" }}>
          🚪 Logout
        </button>
      </div>
    </div>
  );
}

export default ProfileScreen;
