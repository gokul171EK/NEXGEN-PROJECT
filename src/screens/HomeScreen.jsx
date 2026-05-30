import { useState, useEffect } from "react";

const greetings = { en: "Good Morning", hi: "सुप्रभात", ta: "காலை வணக்கம்" };
const g = (lang, key) => ({ en: { greeting: "Good Morning", subtitle: "Here's your farm overview", weather: "Weather", temp: "28°C · Partly Cloudy", soil: "Soil Status", moisture: "Moisture: 68%", alerts: "Alerts", disease_risk: "Disease Risk Alert", disease_msg: "High humidity detected. Check wheat leaves for blight.", market: "Market Update", wheat_price: "Wheat ₹2,240/qtl ↑", quick_access: "Quick Access" }, hi: { greeting: "सुप्रभात", subtitle: "आपके खेत का अवलोकन", weather: "मौसम", temp: "28°C · आंशिक बादल", soil: "मिट्टी की स्थिति", moisture: "नमी: 68%", alerts: "अलर्ट", disease_risk: "रोग जोखिम चेतावनी", disease_msg: "उच्च आर्द्रता. गेहूं की पत्तियों की जांच करें.", market: "बाजार अपडेट", wheat_price: "गेहूं ₹2,240/क्विंटल ↑", quick_access: "त्वरित पहुँच" } }[lang] || {})[key] || key;

const QUICK_TILES = [
  { id: "disease", icon: "🔬", label: "Disease\nDetect", color: "#fff0f0", accent: "#e74c3c" },
  { id: "irrigation", icon: "💧", label: "Smart\nIrrigation", color: "#e3f2fd", accent: "#2196f3" },
  { id: "weather", icon: "🌤️", label: "Weather\nForecast", color: "#fff8e1", accent: "#f5a623" },
  { id: "mandi", icon: "📈", label: "Mandi\nPrices", color: "#e8f5e9", accent: "#1a8a47" },
  { id: "fertilizer", icon: "🌱", label: "Fertilizer\nAdvisor", color: "#f3e5f5", accent: "#8e24aa" },
  { id: "community", icon: "👥", label: "Farmer\nCommunity", color: "#fce4ec", accent: "#e91e63" },
  { id: "voice", icon: "🎙️", label: "Voice\nAssistant", color: "#e0f7fa", accent: "#00897b" },
  { id: "profile", icon: "👤", label: "My\nProfile", color: "#e8eaf6", accent: "#3949ab" },
];

export default function HomeScreen({ navigate, user, language }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(t);
  }, []);

  const hour = time.getHours();
  const greeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";
  const greetingEmoji = hour < 12 ? "🌅" : hour < 17 ? "☀️" : "🌙";

  return (
    <div style={{ minHeight: "100%", background: "#f5f7f5" }}>
      {/* Hero Header */}
      <div style={{ background: "linear-gradient(135deg, #0d5c2e 0%, #1a8a47 60%, #25c263 100%)", padding: "32px 20px 24px", position: "relative", overflow: "hidden" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ position: "absolute", top: -40, right: -40, width: 180, height: 180, borderRadius: "50%", background: "rgba(255,255,255,0.06)" }} />
        <div style={{ position: "absolute", bottom: -60, left: -30, width: 140, height: 140, borderRadius: "50%", background: "rgba(255,255,255,0.04)" }} />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, fontWeight: 500 }}>{greetingEmoji} {greeting}</p>
            <h1 style={{ color: "white", fontSize: 22, fontWeight: 800, marginTop: 2 }}>{user?.name || "Farmer"}</h1>
            <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 12, marginTop: 3 }}>📍 {user?.village || "Your Farm"} • {user?.acres || 5.5} acres</p>
          </div>
          <div onClick={() => navigate("profile")} style={{ width: 44, height: 44, borderRadius: 14, background: "rgba(255,255,255,0.2)", border: "1.5px solid rgba(255,255,255,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, cursor: "pointer" }}>👤</div>
        </div>

        {/* Weather Strip */}
        <div style={{ marginTop: 18, background: "rgba(255,255,255,0.15)", borderRadius: 14, padding: "12px 16px", display: "flex", alignItems: "center", gap: 12, backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.2)" }}>
          <span style={{ fontSize: 28 }}>⛅</span>
          <div style={{ flex: 1 }}>
            <div style={{ color: "white", fontSize: 16, fontWeight: 700 }}>28°C · Partly Cloudy</div>
            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 11 }}>Humidity: 74% · Wind: 12 km/h</div>
          </div>
          <div onClick={() => navigate("weather")} style={{ background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.3)", color: "white", fontSize: 11, fontWeight: 600, padding: "6px 12px", borderRadius: 20, cursor: "pointer" }}>Details →</div>
        </div>
        </div>
      </div>

      <div style={{ padding: "16px", maxWidth: 1200, margin: "0 auto", width: "100%" }}>
        {/* Alert Card */}
        <div style={{ background: "#fff8e6", border: "1px solid #f5c842", borderRadius: 14, padding: "12px 14px", marginBottom: 14, display: "flex", gap: 10, alignItems: "flex-start" }}>
          <span style={{ fontSize: 20 }}>⚠️</span>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#7a5200" }}>Disease Risk Alert</div>
            <div style={{ fontSize: 12, color: "#7a6030", marginTop: 3 }}>High humidity detected. Check wheat leaves for blight symptoms.</div>
          </div>
          <button onClick={() => navigate("disease")} style={{ marginLeft: "auto", background: "#f5a623", border: "none", color: "white", fontSize: 11, fontWeight: 700, padding: "6px 10px", borderRadius: 8, cursor: "pointer", whiteSpace: "nowrap", fontFamily: "'Sora', sans-serif" }}>Check →</button>
        </div>

        {/* Soil & Irrigation Status */}
        <div className="responsive-grid" style={{ gridTemplateColumns: "1fr 1fr", marginBottom: 14 }}>
          <div onClick={() => navigate("irrigation")} style={{ background: "#e3f2fd", borderRadius: 14, padding: "14px", cursor: "pointer", border: "1px solid #90caf9" }}>
            <div style={{ fontSize: 24, marginBottom: 6 }}>💧</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#1565c0" }}>Soil Moisture</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#1565c0", marginTop: 2 }}>68%</div>
            <div style={{ fontSize: 11, color: "#1976d2", marginTop: 3 }}>Optimal ✓</div>
            <div style={{ height: 4, background: "#90caf9", borderRadius: 2, marginTop: 8 }}>
              <div style={{ width: "68%", height: "100%", background: "#2196f3", borderRadius: 2 }} />
            </div>
          </div>
          <div onClick={() => navigate("mandi")} style={{ background: "#e8f5e9", borderRadius: 14, padding: "14px", cursor: "pointer", border: "1px solid #a5d6a7" }}>
            <div style={{ fontSize: 24, marginBottom: 6 }}>📈</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#1b5e20" }}>Wheat Price</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#2e7d32", marginTop: 2 }}>₹2,240</div>
            <div style={{ fontSize: 11, color: "#388e3c", marginTop: 3 }}>↑ +₹45 today</div>
            <div style={{ fontSize: 10, color: "#1b5e20", marginTop: 6, background: "#c8e6c9", padding: "2px 6px", borderRadius: 6, display: "inline-block" }}>Good time to sell</div>
          </div>
        </div>

        {/* Quick Access Grid */}
        <div style={{ marginBottom: 6 }}>
          <h3 style={{ fontSize: 13, fontWeight: 700, color: "#4a6550", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 12 }}>Quick Access</h3>
          <div className="home-quick-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
            {QUICK_TILES.map(tile => (
              <div key={tile.id} onClick={() => navigate(tile.id)}
                style={{ background: tile.color, borderRadius: 14, padding: "12px 6px", textAlign: "center", cursor: "pointer", border: `1px solid ${tile.accent}22`, transition: "transform 0.15s" }}
                onMouseDown={e => e.currentTarget.style.transform = "scale(0.95)"}
                onMouseUp={e => e.currentTarget.style.transform = "scale(1)"}
                onTouchStart={e => e.currentTarget.style.transform = "scale(0.95)"}
                onTouchEnd={e => e.currentTarget.style.transform = "scale(1)"}>
                <div style={{ fontSize: 22, marginBottom: 6 }}>{tile.icon}</div>
                <div style={{ fontSize: 9.5, fontWeight: 700, color: tile.accent, lineHeight: 1.3, whiteSpace: "pre-line" }}>{tile.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div style={{ marginTop: 14 }}>
          <h3 style={{ fontSize: 13, fontWeight: 700, color: "#4a6550", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 10 }}>Recent Activity</h3>
          {[
            { icon: "🔬", text: "Disease scan completed — No issues found", time: "2h ago", color: "#d4f5e2" },
            { icon: "💧", text: "Irrigation scheduled for 6 AM tomorrow", time: "5h ago", color: "#e3f2fd" },
            { icon: "📊", text: "Market alert: Soybean price dropped 3%", time: "1d ago", color: "#fff3d6" },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: i < 2 ? "1px solid #eef2ec" : "none" }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: item.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{item.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, color: "#1a2e1f", fontWeight: 500, lineHeight: 1.4 }}>{item.text}</div>
                <div style={{ fontSize: 11, color: "#7a9580", marginTop: 2 }}>{item.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
