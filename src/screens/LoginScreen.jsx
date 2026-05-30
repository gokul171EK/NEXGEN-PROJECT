import { useState } from "react";

const LANGUAGES = [
  { code: "en", label: "English", native: "English" },
  { code: "hi", label: "Hindi", native: "हिंदी" },
  { code: "ta", label: "Tamil", native: "தமிழ்" },
  { code: "te", label: "Telugu", native: "తెలుగు" },
  { code: "kn", label: "Kannada", native: "ಕನ್ನಡ" },
  { code: "mr", label: "Marathi", native: "मराठी" },
  { code: "bn", label: "Bengali", native: "বাংলা" },
  { code: "gu", label: "Gujarati", native: "ગુજરાતી" },
  { code: "pa", label: "Punjabi", native: "ਪੰਜਾਬੀ" },
  { code: "or", label: "Odia", native: "ଓଡ଼ିଆ" },
];

const T = {
  en: { welcome: "Welcome to Phytocare", tagline: "AI-Powered Smart Farming", phone: "Phone Number", password: "Password", login: "Login", register: "New Farmer? Register", select_lang: "Select Your Language" },
  hi: { welcome: "फाइटोकेयर में आपका स्वागत है", tagline: "AI-संचालित स्मार्ट खेती", phone: "फोन नंबर", password: "पासवर्ड", login: "लॉगिन", register: "नया किसान? पंजीकरण", select_lang: "अपनी भाषा चुनें" },
  ta: { welcome: "Phytocare-க்கு வரவேற்கிறோம்", tagline: "AI-இயக்கும் ஸ்மார்ட் விவசாயம்", phone: "தொலைபேசி எண்", password: "கடவுச்சொல்", login: "உள்நுழை", register: "புதிய விவசாயி? பதிவு", select_lang: "உங்கள் மொழியைத் தேர்வு" },
};

const t = (lang, key) => (T[lang] || T.en)[key] || T.en[key];

export default function LoginScreen({ onLogin, language, setLanguage, navigate }) {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showLangPicker, setShowLangPicker] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError("");
    if (!phone || !password) return setError("Please enter your phone number and password.");
    setLoading(true);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login failed. Please try again.");
      } else {
        // Save JWT token to localStorage for persistent session
        localStorage.setItem("phytocare_token", data.token);
        localStorage.setItem("phytocare_user", JSON.stringify(data.user));
        onLogin(data.user);
      }
    } catch (err) {
      setError("Cannot connect to server. Please make sure the backend is running.");
    }
    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleLogin();
  };

  return (
    <div style={{ minHeight: "100%", background: "linear-gradient(180deg, #0d5c2e 0%, #1a8a47 40%, #faf8f3 100%)", position: "relative", overflow: "hidden" }}>
      {/* Background decorations */}
      <div style={{ position: "absolute", top: -80, right: -80, width: 250, height: 250, borderRadius: "50%", background: "rgba(255,255,255,0.04)" }} />
      <div style={{ position: "absolute", top: 60, left: -60, width: 160, height: 160, borderRadius: "50%", background: "rgba(255,255,255,0.03)" }} />

      {/* Logo Section */}
      <div style={{ textAlign: "center", padding: "64px 24px 32px" }}>
        <div style={{ width: 90, height: 90, background: "rgba(255,255,255,0.15)", borderRadius: 28, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", backdropFilter: "blur(10px)", border: "1.5px solid rgba(255,255,255,0.2)", fontSize: 48 }}>🌿</div>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: "white", letterSpacing: -0.5, fontFamily: "'Sora', sans-serif" }}>Phytocare</h1>
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 14, marginTop: 6, fontWeight: 500 }}>{t(language, "tagline")}</p>

        {/* Language Selector */}
        <button onClick={() => setShowLangPicker(!showLangPicker)}
          style={{ marginTop: 16, background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.3)", color: "white", padding: "8px 18px", borderRadius: 20, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "'Sora', sans-serif", display: "inline-flex", alignItems: "center", gap: 6 }}>
          🌐 {LANGUAGES.find(l => l.code === language)?.native} ▾
        </button>

        {showLangPicker && (
          <div style={{ background: "white", borderRadius: 16, padding: 12, marginTop: 10, boxShadow: "0 8px 30px rgba(0,0,0,0.2)", maxHeight: 200, overflowY: "auto" }}>
            {LANGUAGES.map(lang => (
              <div key={lang.code} onClick={() => { setLanguage(lang.code); setShowLangPicker(false); }}
                style={{ padding: "10px 12px", borderRadius: 10, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", background: language === lang.code ? "#d4f5e2" : "transparent", marginBottom: 2 }}>
                <span style={{ fontSize: 14, color: "#1a2e1f", fontWeight: 600 }}>{lang.native}</span>
                <span style={{ fontSize: 12, color: "#7a9580" }}>{lang.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Login Card */}
      <div style={{ margin: "0 16px", background: "white", borderRadius: 24, padding: 24, boxShadow: "0 20px 60px rgba(0,0,0,0.15)", maxWidth: 480, marginLeft: "auto", marginRight: "auto" }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: "#1a2e1f", marginBottom: 20, textAlign: "center" }}>{t(language, "welcome")}</h2>

        <div style={{ marginBottom: 14 }}>
          <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#4a6550", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>{t(language, "phone")}</label>
          <div style={{ display: "flex", alignItems: "center", border: "1.5px solid #d8ead2", borderRadius: 10, overflow: "hidden", background: "#faf8f3" }}>
            <span style={{ padding: "12px 12px", fontSize: 14, color: "#4a6550", borderRight: "1px solid #d8ead2", background: "#f0f7ec" }}>+91</span>
            <input value={phone} onChange={e => setPhone(e.target.value)} onKeyDown={handleKeyDown} placeholder="Enter phone number"
              style={{ flex: 1, padding: "12px 14px", border: "none", outline: "none", fontSize: 14, fontFamily: "'Sora', sans-serif", background: "transparent" }} />
          </div>
        </div>

        <div style={{ marginBottom: 20 }}>
          <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#4a6550", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>{t(language, "password")}</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} onKeyDown={handleKeyDown} placeholder="••••••••"
            style={{ width: "100%", padding: "12px 14px", border: "1.5px solid #d8ead2", borderRadius: 10, fontSize: 14, fontFamily: "'Sora', sans-serif", outline: "none", background: "#faf8f3" }} />
        </div>

        {error && <div className="alert alert-red" style={{ marginBottom: 14 }}>⚠️ {error}</div>}

        <button className="btn-primary" onClick={handleLogin} disabled={loading}
          style={{ opacity: loading ? 0.7 : 1, cursor: loading ? "not-allowed" : "pointer" }}>
          {loading ? "Logging in..." : t(language, "login")}
        </button>
        <button className="btn-secondary" style={{ marginTop: 10 }} onClick={() => navigate("register")}>
          {t(language, "register")}
        </button>
      </div>

      {/* Footer */}
      <div style={{ textAlign: "center", padding: "20px", color: "rgba(0,0,0,0.4)", fontSize: 11 }}>
        Powered by AI • Secure & Private
      </div>
    </div>
  );
}
