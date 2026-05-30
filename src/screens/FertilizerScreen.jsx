import { useState } from "react";

const RECS = {
  Wheat: {
    "Black Cotton Soil": {
      base: "NPK 12:32:16 @ 50 kg/acre as basal dose",
      top: "Urea 50 kg/acre at 25–30 days after sowing",
      micro: "Zinc Sulphate 5 kg/acre + Borax 1 kg/acre",
      organic: "FYM 5 tonnes/acre or Vermicompost 2 tonnes/acre",
      dos: ["Apply basal before sowing", "Split nitrogen application", "Use certified fertilizers", "Apply Zinc if deficiency seen"],
      donts: ["Don't over-apply Urea", "Avoid fertilizer near roots", "Don't spray during hot sun"],
    },
    "Red Loamy Soil": {
      base: "NPK 10:26:26 @ 60 kg/acre as basal dose",
      top: "Urea 40 kg/acre + MOP 20 kg/acre at 30 days",
      micro: "Zinc Sulphate 10 kg/acre + Sulphur 15 kg/acre",
      organic: "Compost 4 tonnes/acre",
      dos: ["Increase potassium for sandy soils", "Apply lime if pH < 6"],
      donts: ["Avoid excess phosphorus", "Don't skip micronutrients"],
    },
  },
  Soybean: {
    "Black Cotton Soil": {
      base: "NPK 20:60:20 @ 40 kg/acre as basal dose",
      top: "DAP 25 kg/acre at flowering stage",
      micro: "Molybdenum 0.5 kg/acre + Boron foliar spray",
      organic: "Rhizobium + PSB biofertilizer seed treatment",
      dos: ["Use Rhizobium inoculant", "Maintain soil pH 6.5–7.0"],
      donts: ["Avoid excess nitrogen (fixes own N)", "Don't waterlog"],
    },
  },
};

export default function FertilizerScreen({ navigate }) {
  const [crop, setCrop] = useState("Wheat");
  const [soil, setSoil] = useState("Black Cotton Soil");
  const [stage, setStage] = useState("Sowing");
  const [showResult, setShowResult] = useState(false);

  const rec = RECS[crop]?.[soil] || RECS.Wheat["Black Cotton Soil"];

  return (
    <div style={{ minHeight: "100%", background: "#f5f7f5" }}>
      <div style={{ background: "linear-gradient(135deg, #4a148c, #7b1fa2, #9c27b0)", padding: "52px 20px 20px" }}>
        <button className="back-btn" onClick={() => navigate("home")}>←</button>
        <h1 style={{ color: "white", fontSize: 20, fontWeight: 800 }}>🌱 Fertilizer Advisor</h1>
        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, marginTop: 3 }}>AI-powered fertilizer recommendations</p>
      </div>

      <div style={{ padding: 16 }}>
        {/* Input Card */}
        <div style={{ background: "white", borderRadius: 16, padding: 16, marginBottom: 14, border: "1px solid #d8ead2" }}>
          <h3 style={{ fontSize: 13, fontWeight: 700, color: "#4a6550", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 14 }}>Crop & Soil Details</h3>

          <div style={{ marginBottom: 12 }}>
            <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#7a9580", textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 6 }}>🌾 Crop Type</label>
            <select value={crop} onChange={e => { setCrop(e.target.value); setShowResult(false); }} className="form-select">
              {["Wheat", "Soybean", "Cotton", "Rice", "Maize", "Sugarcane", "Groundnut"].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>

          <div style={{ marginBottom: 12 }}>
            <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#7a9580", textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 6 }}>🪨 Soil Type</label>
            <select value={soil} onChange={e => { setSoil(e.target.value); setShowResult(false); }} className="form-select">
              {["Black Cotton Soil", "Red Loamy Soil", "Sandy Loam", "Clay Soil", "Alluvial Soil"].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#7a9580", textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 6 }}>📅 Growth Stage</label>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {["Sowing", "Vegetative", "Flowering", "Fruiting", "Harvest"].map(s => (
                <button key={s} onClick={() => { setStage(s); setShowResult(false); }}
                  style={{ padding: "7px 14px", borderRadius: 20, border: "none", fontSize: 11, fontWeight: 700, fontFamily: "'Sora', sans-serif", cursor: "pointer", background: stage === s ? "#8e24aa" : "#f3e5f5", color: stage === s ? "white" : "#6a1b9a" }}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          <button className="btn-primary" onClick={() => setShowResult(true)}>🤖 Get AI Recommendations</button>
        </div>

        {showResult && rec && (
          <>
            <div style={{ background: "#f3e5f5", borderRadius: 14, padding: "12px 14px", marginBottom: 14, border: "1px solid #ce93d8" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#6a1b9a", marginBottom: 4 }}>📊 AI Fertilizer Plan</div>
              <div style={{ fontSize: 11, color: "#7b1fa2" }}>For {crop} on {soil} at {stage} stage</div>
            </div>

            {[
              { icon: "🌱", title: "Basal Dose (At Sowing)", content: rec.base, color: "#e8f5e9", accent: "#1b5e20" },
              { icon: "🌿", title: "Top Dressing", content: rec.top, color: "#e3f2fd", accent: "#1565c0" },
              { icon: "⚗️", title: "Micronutrients", content: rec.micro, color: "#fff8e1", accent: "#f57f17" },
              { icon: "♻️", title: "Organic Matter", content: rec.organic, color: "#fce4ec", accent: "#880e4f" },
            ].map((item, i) => (
              <div key={i} style={{ background: "white", borderRadius: 14, padding: 14, marginBottom: 10, border: "1px solid #d8ead2" }}>
                <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: item.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{item.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: item.accent, marginBottom: 4 }}>{item.title}</div>
                    <div style={{ fontSize: 12, color: "#4a6550", lineHeight: 1.6 }}>{item.content}</div>
                  </div>
                </div>
              </div>
            ))}

            {/* Dos and Don'ts */}
            <div style={{ background: "white", borderRadius: 16, padding: 16, border: "1px solid #d8ead2" }}>
              <h3 style={{ fontSize: 13, fontWeight: 700, color: "#4a6550", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 12 }}>Best Practices</h3>
              <div style={{ marginBottom: 12 }}>
                {rec.dos?.map((d, i) => (
                  <div key={i} style={{ display: "flex", gap: 8, marginBottom: 7, fontSize: 12, color: "#1b5e20" }}>
                    <span>✅</span><span>{d}</span>
                  </div>
                ))}
              </div>
              {rec.donts?.map((d, i) => (
                <div key={i} style={{ display: "flex", gap: 8, marginBottom: 7, fontSize: 12, color: "#7a1010" }}>
                  <span>❌</span><span>{d}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
