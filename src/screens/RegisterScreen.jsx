import { useState } from "react";

const T = {
  en: { title: "Create Account", tagline: "Join the Smart Farming Revolution", name: "Full Name", phone: "Phone Number", village: "Village / Town", password: "Create Password", confirm: "Confirm Password", register: "Register", back: "Already a Farmer? Login", acres: "Farm Size (Acres)", crops: "Primary Crops" },
  hi: { title: "खाता बनाएं", tagline: "स्मार्ट खेती क्रांति में शामिल हों", name: "पूरा नाम", phone: "फोन नंबर", village: "गांव / शहर", password: "पासवर्ड बनाएं", confirm: "पासवर्ड की पुष्टि", register: "पंजीकरण करें", back: "पहले से किसान? लॉगिन करें", acres: "खेत का आकार (एकड़)", crops: "प्राथमिक फसलें" },
  ta: { title: "கணக்கை உருவாக்கு", tagline: "ஸ்மார்ட் விவசாய புரட்சியில் சேரவும்", name: "முழு பெயர்", phone: "தொலைபேசி எண்", village: "கிராமம் / நகரம்", password: "கடவுச்சொல் உருவாக்கு", confirm: "கடவுச்சொல் உறுதிப்படுத்து", register: "பதிவு செய்", back: "ஏற்கனவே விவசாயி? உள்நுழை", acres: "பண்ணை அளவு (ஏக்கர்)", crops: "முதன்மை பயிர்கள்" },
};

const t = (lang, key) => (T[lang] || T.en)[key] || T.en[key];

const CROP_OPTIONS = ["Wheat", "Rice", "Soybean", "Cotton", "Sugarcane", "Maize", "Groundnut", "Tomato", "Onion", "Potato"];

export default function RegisterScreen({ navigate, language, onLogin }) {
  const [form, setForm] = useState({ name: "", phone: "", village: "", password: "", confirm: "", acres: "", crops: [] });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  const toggleCrop = (crop) => {
    setForm(prev => ({
      ...prev,
      crops: prev.crops.includes(crop) ? prev.crops.filter(c => c !== crop) : [...prev.crops, crop]
    }));
  };

  const handleRegister = async () => {
    setError("");

    // Client-side validation
    if (!form.name.trim()) return setError("Please enter your name");
    if (!/^\d{10}$/.test(form.phone)) return setError("Please enter a valid 10-digit phone number");
    if (!form.village.trim()) return setError("Please enter your village/town");
    if (form.password.length < 4) return setError("Password must be at least 4 characters");
    if (form.password !== form.confirm) return setError("Passwords do not match");

    setLoading(true);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          village: form.village,
          acres: parseFloat(form.acres) || 0,
          crops: form.crops,
          password: form.password,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Registration failed. Please try again.");
      } else {
        // Save JWT and user data for persistent login
        localStorage.setItem("phytocare_token", data.token);
        localStorage.setItem("phytocare_user", JSON.stringify(data.user));
        setSuccess(true);
        setTimeout(() => { onLogin(data.user); }, 1500);
      }
    } catch (err) {
      setError("Cannot connect to server. Please make sure the backend is running.");
    }
    setLoading(false);
  };

  const inputStyle = {
    width: "100%", padding: "12px 14px", border: "1.5px solid #d8ead2", borderRadius: 10,
    fontSize: 14, fontFamily: "'Sora', sans-serif", outline: "none", background: "#faf8f3",
    boxSizing: "border-box"
  };

  const labelStyle = {
    display: "block", fontSize: 11, fontWeight: 700, color: "#4a6550",
    marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5
  };

  if (success) {
    return (
      <div style={{ minHeight: "100%", background: "linear-gradient(180deg, #0d5c2e 0%, #1a8a47 40%, #faf8f3 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center", padding: 40 }}>
          <div style={{ fontSize: 64, marginBottom: 20 }}>🎉</div>
          <h2 style={{ color: "white", fontSize: 22, fontWeight: 700, marginBottom: 10 }}>Registration Successful!</h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 14 }}>Your account has been saved. Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100%", background: "linear-gradient(180deg, #0d5c2e 0%, #1a8a47 40%, #faf8f3 100%)", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: -80, right: -80, width: 250, height: 250, borderRadius: "50%", background: "rgba(255,255,255,0.04)" }} />

      {/* Header */}
      <div style={{ textAlign: "center", padding: "40px 24px 20px" }}>
        <div style={{ width: 70, height: 70, background: "rgba(255,255,255,0.15)", borderRadius: 22, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px", backdropFilter: "blur(10px)", border: "1.5px solid rgba(255,255,255,0.2)", fontSize: 36 }}>🌱</div>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: "white", letterSpacing: -0.5, fontFamily: "'Sora', sans-serif" }}>{t(language, "title")}</h1>
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 13, marginTop: 6, fontWeight: 500 }}>{t(language, "tagline")}</p>
      </div>

      {/* Registration Form */}
      <div style={{ margin: "0 auto 20px", background: "white", borderRadius: 24, padding: 24, boxShadow: "0 20px 60px rgba(0,0,0,0.15)", maxWidth: 560, width: "calc(100% - 32px)" }}>

        <div style={{ marginBottom: 14 }}>
          <label style={labelStyle}>{t(language, "name")}</label>
          <input value={form.name} onChange={e => update("name", e.target.value)} placeholder="Enter your full name" style={inputStyle} />
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={labelStyle}>{t(language, "phone")}</label>
          <div style={{ display: "flex", alignItems: "center", border: "1.5px solid #d8ead2", borderRadius: 10, overflow: "hidden", background: "#faf8f3" }}>
            <span style={{ padding: "12px 12px", fontSize: 14, color: "#4a6550", borderRight: "1px solid #d8ead2", background: "#f0f7ec" }}>+91</span>
            <input value={form.phone} onChange={e => update("phone", e.target.value)} placeholder="10-digit number"
              style={{ flex: 1, padding: "12px 14px", border: "none", outline: "none", fontSize: 14, fontFamily: "'Sora', sans-serif", background: "transparent" }} />
          </div>
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={labelStyle}>{t(language, "village")}</label>
          <input value={form.village} onChange={e => update("village", e.target.value)} placeholder="Your village or town" style={inputStyle} />
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={labelStyle}>{t(language, "acres")}</label>
          <input type="number" value={form.acres} onChange={e => update("acres", e.target.value)} placeholder="e.g. 5.5" style={inputStyle} />
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={labelStyle}>{t(language, "crops")}</label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {CROP_OPTIONS.map(crop => (
              <button key={crop} onClick={() => toggleCrop(crop)}
                style={{
                  padding: "6px 14px", borderRadius: 20, fontSize: 12, fontWeight: 600, cursor: "pointer",
                  border: form.crops.includes(crop) ? "1.5px solid #1a8a47" : "1.5px solid #d8ead2",
                  background: form.crops.includes(crop) ? "#d4f5e2" : "#faf8f3",
                  color: form.crops.includes(crop) ? "#0d5c2e" : "#4a6550",
                  fontFamily: "'Sora', sans-serif", transition: "all 0.2s ease"
                }}>
                {crop}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={labelStyle}>{t(language, "password")}</label>
          <input type="password" value={form.password} onChange={e => update("password", e.target.value)} placeholder="Min 4 characters" style={inputStyle} />
        </div>

        <div style={{ marginBottom: 20 }}>
          <label style={labelStyle}>{t(language, "confirm")}</label>
          <input type="password" value={form.confirm} onChange={e => update("confirm", e.target.value)} placeholder="Re-enter password" style={inputStyle} />
        </div>

        {error && <div className="alert alert-red" style={{ marginBottom: 14 }}>⚠️ {error}</div>}

        <button className="btn-primary" onClick={handleRegister} disabled={loading}
          style={{ opacity: loading ? 0.7 : 1, cursor: loading ? "not-allowed" : "pointer" }}>
          {loading ? "Creating Account..." : t(language, "register")}
        </button>
        <button className="btn-secondary" style={{ marginTop: 10 }} onClick={() => navigate("login")} disabled={loading}>
          {t(language, "back")}
        </button>
      </div>

      <div style={{ textAlign: "center", padding: "10px 20px 20px", color: "rgba(0,0,0,0.4)", fontSize: 11 }}>
        Powered by AI • Secure & Private
      </div>
    </div>
  );
}
