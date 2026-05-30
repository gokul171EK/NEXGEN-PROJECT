import { useState, useEffect, useRef } from "react";

const COMMANDS = [
  { trigger: ["disease", "leaf", "crop sick", "roga"], response: "I detected possible Wheat Leaf Blight in your recent scan. Confidence: 87%. Recommend applying Mancozeb 75% WP @ 2g per litre of water. Spray this evening.", screen: "disease" },
  { trigger: ["weather", "rain", "forecast", "mausam"], response: "Tomorrow will be partly cloudy with 20% chance of rain. Wednesday has heavy thunderstorm warning. Avoid field work Wednesday. Today is a good day to spray fertilizer.", screen: "weather" },
  { trigger: ["price", "mandi", "wheat", "bhav"], response: "Wheat price today at Dharwad APMC is ₹2,240 per quintal, up ₹45 from yesterday. This is a good time to sell your wheat crop.", screen: "mandi" },
  { trigger: ["water", "irrigation", "soil moisture", "paani"], response: "Zone B Soybean field has low moisture at 42%. Irrigation is recommended today at 4 PM. Zone A wheat is optimal at 68%. No irrigation needed.", screen: "irrigation" },
  { trigger: ["fertilizer", "urea", "khad"], response: "For your wheat crop at current growth stage, apply Urea 50 kg/acre as top dressing. Mix with water for best absorption. Avoid application before rain.", screen: "fertilizer" },
  { trigger: ["help", "what can you do", "features"], response: "I can help you with crop disease detection, irrigation monitoring, weather forecasts, mandi prices, fertilizer advice, and connecting you with farmers. Just ask me anything!", screen: null },
];

const SUGGESTIONS = [
  "What's today's wheat price?",
  "Check my soil moisture",
  "Is it going to rain tomorrow?",
  "My crop has yellow leaves",
  "When should I irrigate?",
  "Fertilizer advice for wheat",
];

const LANGS = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिंदी" },
  { code: "ta", label: "தமிழ்" },
  { code: "te", label: "తెలుగు" },
];

export default function VoiceAssistantScreen({ navigate, language }) {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState(null);
  const [history, setHistory] = useState([]);
  const [selectedLang, setSelectedLang] = useState(language || "en");
  const [processing, setProcessing] = useState(false);
  const pulseRef = useRef(null);

  const processQuery = (query) => {
    if (!query.trim()) return;
    setProcessing(true);

    const lowerQuery = query.toLowerCase();
    let matched = COMMANDS.find(cmd => cmd.trigger.some(t => lowerQuery.includes(t)));
    if (!matched) matched = { response: "I'm sorry, I didn't quite understand that. Could you ask about disease detection, weather, mandi prices, irrigation, or fertilizers?", screen: null };

    setTimeout(() => {
      const res = { query, ...matched };
      setResponse(res);
      setHistory(prev => [res, ...prev.slice(0, 4)]);
      setProcessing(false);
      setTranscript("");
    }, 800);
  };

  const handleMicClick = () => {
    if (listening) {
      setListening(false);
      if (transcript) processQuery(transcript);
    } else {
      setListening(true);
      setResponse(null);
      // Simulate voice input after 2.5 seconds
      setTimeout(() => {
        const demos = ["What is today's wheat price?", "Check my soil moisture levels", "Will it rain tomorrow?", "My wheat leaves have brown spots", "When should I water my soybean?"];
        const demo = demos[Math.floor(Math.random() * demos.length)];
        setTranscript(demo);
        setListening(false);
        processQuery(demo);
      }, 2500);
    }
  };

  return (
    <div style={{ minHeight: "100%", background: "#f5f7f5" }}>
      <div style={{ background: "linear-gradient(135deg, #00695c, #00897b, #26a69a)", padding: "52px 20px 20px" }}>
        <button className="back-btn" onClick={() => navigate("home")}>←</button>
        <h1 style={{ color: "white", fontSize: 20, fontWeight: 800 }}>🎙️ Voice Assistant</h1>
        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, marginTop: 3 }}>Speak in your language — I understand you</p>

        {/* Language selector */}
        <div style={{ display: "flex", gap: 6, marginTop: 14 }}>
          {LANGS.map(lang => (
            <button key={lang.code} onClick={() => setSelectedLang(lang.code)}
              style={{ padding: "5px 12px", borderRadius: 20, border: "none", fontSize: 11, fontWeight: 700, fontFamily: "'Sora', sans-serif", cursor: "pointer", background: selectedLang === lang.code ? "white" : "rgba(255,255,255,0.2)", color: selectedLang === lang.code ? "#00695c" : "white" }}>
              {lang.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: 16 }}>
        {/* Main Mic Button */}
        <div style={{ textAlign: "center", padding: "24px 0" }}>
          <div style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
            {listening && (
              <>
                <div style={{ position: "absolute", width: 120, height: 120, borderRadius: "50%", background: "#00897b22", animation: "pulse 1.5s ease infinite" }} />
                <div style={{ position: "absolute", width: 140, height: 140, borderRadius: "50%", background: "#00897b11", animation: "pulse 1.5s ease infinite 0.3s" }} />
              </>
            )}
            <button onClick={handleMicClick}
              style={{ width: 90, height: 90, borderRadius: "50%", border: "none", cursor: "pointer", fontSize: 36, transition: "all 0.2s", background: listening ? "linear-gradient(135deg, #e74c3c, #c0392b)" : "linear-gradient(135deg, #00897b, #00695c)", boxShadow: listening ? "0 0 30px rgba(231,76,60,0.4)" : "0 8px 30px rgba(0,137,123,0.4)", color: "white" }}>
              {processing ? "⏳" : listening ? "⏹️" : "🎤"}
            </button>
          </div>

          <div style={{ marginTop: 16, minHeight: 24 }}>
            {listening && <div style={{ fontSize: 13, color: "#00695c", fontWeight: 600, animation: "pulse 1s ease infinite" }}>Listening... Speak now</div>}
            {processing && <div style={{ fontSize: 13, color: "#7a9580" }}>Processing your request...</div>}
            {!listening && !processing && !transcript && <div style={{ fontSize: 13, color: "#7a9580" }}>Tap the mic to speak</div>}
            {transcript && !processing && <div style={{ fontSize: 14, color: "#1a2e1f", fontWeight: 600 }}>"{transcript}"</div>}
          </div>
        </div>

        {/* AI Response */}
        {response && (
          <div style={{ background: "white", borderRadius: 16, padding: 16, marginBottom: 14, border: "2px solid #00897b33" }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: 10, background: "#d4f5e2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🤖</div>
              <span style={{ fontSize: 12, fontWeight: 700, color: "#00695c" }}>Phytocare Assistant</span>
            </div>
            <p style={{ fontSize: 13, color: "#1a2e1f", lineHeight: 1.7 }}>{response.response}</p>
            {response.screen && (
              <button onClick={() => navigate(response.screen)} className="btn-secondary" style={{ marginTop: 12 }}>
                View Details →
              </button>
            )}
          </div>
        )}

        {/* Suggestions */}
        <h3 style={{ fontSize: 13, fontWeight: 700, color: "#4a6550", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 10 }}>Try Asking</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
          {SUGGESTIONS.map((s, i) => (
            <button key={i} onClick={() => processQuery(s)}
              style={{ padding: "8px 14px", background: "white", border: "1.5px solid #d8ead2", borderRadius: 20, fontSize: 12, color: "#4a6550", cursor: "pointer", fontFamily: "'Sora', sans-serif", fontWeight: 500 }}>
              {s}
            </button>
          ))}
        </div>

        {/* Type input */}
        <div style={{ background: "white", borderRadius: 14, padding: 12, border: "1px solid #d8ead2", display: "flex", gap: 8 }}>
          <input placeholder="Or type your question here..."
            onKeyDown={e => e.key === "Enter" && processQuery(e.target.value)}
            style={{ flex: 1, border: "none", outline: "none", fontSize: 13, fontFamily: "'Sora', sans-serif", color: "#1a2e1f" }} />
          <button style={{ background: "#00897b", border: "none", color: "white", padding: "8px 14px", borderRadius: 10, fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "'Sora', sans-serif" }}>Send</button>
        </div>

        {/* Recent queries */}
        {history.length > 0 && (
          <>
            <h3 style={{ fontSize: 13, fontWeight: 700, color: "#4a6550", textTransform: "uppercase", letterSpacing: 0.5, marginTop: 16, marginBottom: 10 }}>Recent Queries</h3>
            {history.slice(0, 3).map((h, i) => (
              <div key={i} onClick={() => processQuery(h.query)} style={{ background: "white", borderRadius: 12, padding: "10px 14px", marginBottom: 6, display: "flex", gap: 8, alignItems: "center", border: "1px solid #d8ead2", cursor: "pointer" }}>
                <span style={{ fontSize: 14 }}>🎤</span>
                <span style={{ fontSize: 12, color: "#4a6550", flex: 1 }}>{h.query}</span>
                <span style={{ fontSize: 11, color: "#7a9580" }}>↩</span>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
