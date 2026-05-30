import { useState, useRef } from "react";

const DISEASES = [
  { name: "Wheat Leaf Blight", confidence: 87, severity: "Moderate", treatment: "Apply Mancozeb 75% WP @ 2g/litre water. Spray in evening.", fertilizer: "Reduce Nitrogen. Apply Potassium Sulphate.", icon: "🌾", color: "#fff3d6", accent: "#f5a623" },
  { name: "Powdery Mildew", confidence: 73, severity: "Low", treatment: "Spray Sulfur 80% WP @ 3g/litre or Hexaconazole 5% EC.", fertilizer: "Apply Calcium & Magnesium foliar spray.", icon: "🍃", color: "#f3e5f5", accent: "#8e24aa" },
  { name: "Healthy Crop", confidence: 95, severity: "None", treatment: "No treatment required. Continue regular monitoring.", fertilizer: "Maintain current fertilization schedule.", icon: "✅", color: "#d4f5e2", accent: "#1a8a47" },
];

export default function DiseaseDetectionScreen({ navigate, language }) {
  const [stage, setStage] = useState("upload"); // upload | analyzing | result
  const [result, setResult] = useState(null);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setUploadedImage(ev.target.result);
        startAnalysis();
      };
      reader.readAsDataURL(file);
    }
  };

  const startAnalysis = () => {
    setStage("analyzing");
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setResult(DISEASES[0]);
          setStage("result");
          return 100;
        }
        return prev + 4;
      });
    }, 80);
  };

  const demoAnalysis = () => {
    setUploadedImage(null);
    startAnalysis();
  };

  return (
    <div style={{ minHeight: "100%", background: "#f5f7f5" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #c0392b, #e74c3c)", padding: "52px 20px 20px" }}>
        <button className="back-btn" onClick={() => navigate("home")}>←</button>
        <h1 style={{ color: "white", fontSize: 20, fontWeight: 800 }}>🔬 Disease Detection</h1>
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 12, marginTop: 4 }}>AI-powered crop disease analysis</p>
      </div>

      <div style={{ padding: 16 }}>
        {stage === "upload" && (
          <>
            <div style={{ background: "white", borderRadius: 16, padding: 20, marginBottom: 14, border: "2px dashed #d8ead2", textAlign: "center", cursor: "pointer" }}
              onClick={() => fileRef.current?.click()}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>📷</div>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: "#1a2e1f", marginBottom: 6 }}>Upload Leaf Image</h3>
              <p style={{ fontSize: 12, color: "#7a9580", lineHeight: 1.6 }}>Take a clear photo of the affected leaf. Our AI will identify diseases instantly.</p>
              <input ref={fileRef} type="file" accept="image/*" onChange={handleImageUpload} style={{ display: "none" }} />
              <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
                <button className="btn-primary" style={{ flex: 1 }} onClick={e => { e.stopPropagation(); fileRef.current?.click(); }}>📷 Camera</button>
                <button className="btn-secondary" style={{ flex: 1 }} onClick={e => { e.stopPropagation(); fileRef.current?.click(); }}>🖼️ Gallery</button>
              </div>
            </div>

            <div style={{ background: "#e8f5e9", borderRadius: 14, padding: 14, marginBottom: 14 }}>
              <h4 style={{ fontSize: 13, fontWeight: 700, color: "#1b5e20", marginBottom: 8 }}>Tips for Best Results</h4>
              {["Use natural daylight or good artificial light", "Capture the affected area clearly", "Avoid blurry or dark images", "Include both healthy and diseased portions"].map((tip, i) => (
                <div key={i} style={{ fontSize: 12, color: "#2e7d32", marginBottom: 5, display: "flex", gap: 8, alignItems: "flex-start" }}>
                  <span>•</span><span>{tip}</span>
                </div>
              ))}
            </div>

            <button className="btn-amber" style={{ width: "100%" }} onClick={demoAnalysis}>🧪 Try Demo Analysis</button>

            {/* Common Diseases */}
            <div style={{ marginTop: 16 }}>
              <h3 style={{ fontSize: 13, fontWeight: 700, color: "#4a6550", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 10 }}>Common Diseases This Season</h3>
              {[
                { name: "Wheat Leaf Blight", risk: "High", icon: "🌾", desc: "Favored by high humidity" },
                { name: "Rice Blast", risk: "Medium", icon: "🌾", desc: "Check panicle emergence stage" },
                { name: "Powdery Mildew", risk: "Low", icon: "🍃", desc: "Cool dry weather triggers" },
              ].map((d, i) => (
                <div key={i} style={{ background: "white", borderRadius: 12, padding: "12px 14px", marginBottom: 8, display: "flex", gap: 12, alignItems: "center", border: "1px solid #d8ead2" }}>
                  <span style={{ fontSize: 24 }}>{d.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#1a2e1f" }}>{d.name}</div>
                    <div style={{ fontSize: 11, color: "#7a9580" }}>{d.desc}</div>
                  </div>
                  <span className={`badge badge-${d.risk === "High" ? "red" : d.risk === "Medium" ? "amber" : "green"}`}>{d.risk}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {stage === "analyzing" && (
          <div style={{ background: "white", borderRadius: 20, padding: 30, textAlign: "center", marginTop: 20 }}>
            <div style={{ fontSize: 64, marginBottom: 16, animation: "pulse 1s ease infinite" }}>🔬</div>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: "#1a2e1f", marginBottom: 8 }}>Analyzing Image...</h2>
            <p style={{ fontSize: 13, color: "#7a9580", marginBottom: 24 }}>Our AI is examining your crop leaf for disease patterns</p>

            <div style={{ height: 8, background: "#d8ead2", borderRadius: 4, overflow: "hidden", marginBottom: 12 }}>
              <div style={{ width: `${progress}%`, height: "100%", background: "linear-gradient(90deg, #1a8a47, #25c263)", borderRadius: 4, transition: "width 0.1s" }} />
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#1a8a47" }}>{progress}% Complete</div>

            <div style={{ marginTop: 24, textAlign: "left" }}>
              {["Preprocessing image...", "Running CNN model...", "Comparing disease patterns...", "Generating recommendations..."].map((step, i) => (
                <div key={i} style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10, opacity: progress > i * 25 ? 1 : 0.3 }}>
                  <span style={{ fontSize: 16 }}>{progress > (i + 1) * 25 ? "✅" : progress > i * 25 ? "⏳" : "⭕"}</span>
                  <span style={{ fontSize: 12, color: "#4a6550" }}>{step}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {stage === "result" && result && (
          <>
            {/* Result Card */}
            <div style={{ background: result.color, borderRadius: 20, padding: 20, marginBottom: 14, border: `2px solid ${result.accent}44` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: result.accent, textTransform: "uppercase", letterSpacing: 0.5 }}>AI Diagnosis</div>
                  <h2 style={{ fontSize: 20, fontWeight: 800, color: "#1a2e1f", marginTop: 4 }}>{result.name}</h2>
                </div>
                <span style={{ fontSize: 36 }}>{result.icon}</span>
              </div>

              <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
                <div style={{ flex: 1, background: "rgba(255,255,255,0.7)", borderRadius: 10, padding: 10, textAlign: "center" }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: result.accent }}>{result.confidence}%</div>
                  <div style={{ fontSize: 10, color: "#7a9580", fontWeight: 600 }}>CONFIDENCE</div>
                </div>
                <div style={{ flex: 1, background: "rgba(255,255,255,0.7)", borderRadius: 10, padding: 10, textAlign: "center" }}>
                  <div style={{ fontSize: 15, fontWeight: 800, color: result.severity === "None" ? "#1a8a47" : result.severity === "Moderate" ? "#f5a623" : "#e74c3c" }}>{result.severity}</div>
                  <div style={{ fontSize: 10, color: "#7a9580", fontWeight: 600 }}>SEVERITY</div>
                </div>
              </div>
            </div>

            {/* Treatment */}
            <div style={{ background: "white", borderRadius: 16, padding: 16, marginBottom: 12, border: "1px solid #d8ead2" }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1a2e1f", marginBottom: 10, display: "flex", gap: 8 }}>💊 Treatment Recommendation</h3>
              <p style={{ fontSize: 13, color: "#4a6550", lineHeight: 1.6 }}>{result.treatment}</p>
            </div>

            {/* Fertilizer */}
            <div style={{ background: "white", borderRadius: 16, padding: 16, marginBottom: 12, border: "1px solid #d8ead2" }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1a2e1f", marginBottom: 10, display: "flex", gap: 8 }}>🌱 Fertilizer Advice</h3>
              <p style={{ fontSize: 13, color: "#4a6550", lineHeight: 1.6 }}>{result.fertilizer}</p>
              <button className="btn-secondary" style={{ marginTop: 12 }} onClick={() => navigate("fertilizer")}>View Detailed Fertilizer Plan →</button>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn-primary" style={{ flex: 1 }} onClick={() => setStage("upload")}>📷 Scan Again</button>
              <button className="btn-secondary" style={{ flex: 1 }} onClick={() => navigate("community")}>👥 Ask Community</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
