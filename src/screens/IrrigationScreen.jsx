import { useState } from "react";

const ZONES = [
  { id: 1, name: "Zone A - Wheat", moisture: 68, status: "Optimal", lastWatered: "6h ago", nextScheduled: "Tomorrow 6 AM", icon: "🌾", color: "#e8f5e9", accent: "#1a8a47" },
  { id: 2, name: "Zone B - Soybean", moisture: 42, status: "Low", lastWatered: "18h ago", nextScheduled: "Today 4 PM", icon: "🫘", color: "#fff3d6", accent: "#f5a623" },
  { id: 3, name: "Zone C - Vegetables", moisture: 82, status: "High", lastWatered: "2h ago", nextScheduled: "Tomorrow 8 AM", icon: "🥦", color: "#e3f2fd", accent: "#2196f3" },
];

export default function IrrigationScreen({ navigate, language }) {
  const [activeZone, setActiveZone] = useState(null);
  const [autoMode, setAutoMode] = useState(true);
  const [irrigating, setIrrigating] = useState({});

  const toggleIrrigation = (id) => {
    setIrrigating(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div style={{ minHeight: "100%", background: "#f5f7f5" }}>
      <div style={{ background: "linear-gradient(135deg, #1565c0, #2196f3)", padding: "52px 20px 20px" }}>
        <button className="back-btn" onClick={() => navigate("home")}>←</button>
        <h1 style={{ color: "white", fontSize: 20, fontWeight: 800 }}>💧 Smart Irrigation</h1>
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 12, marginTop: 4 }}>Real-time soil moisture monitoring</p>
      </div>

      <div style={{ padding: 16 }}>
        {/* Overall Summary */}
        <div style={{ background: "white", borderRadius: 16, padding: 16, marginBottom: 14, border: "1px solid #d8ead2" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1a2e1f" }}>Field Overview</h3>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 12, color: "#7a9580" }}>Auto Mode</span>
              <div onClick={() => setAutoMode(!autoMode)} style={{ width: 44, height: 24, background: autoMode ? "#1a8a47" : "#d0d7d3", borderRadius: 12, cursor: "pointer", position: "relative", transition: "background 0.2s" }}>
                <div style={{ position: "absolute", top: 2, left: autoMode ? 22 : 2, width: 20, height: 20, background: "white", borderRadius: "50%", transition: "left 0.2s", boxShadow: "0 1px 4px rgba(0,0,0,0.2)" }} />
              </div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
            {[
              { label: "Avg Moisture", value: "64%", icon: "💧", color: "#e3f2fd", textColor: "#1565c0" },
              { label: "Water Saved", value: "28%", icon: "♻️", color: "#e8f5e9", textColor: "#1b5e20" },
              { label: "Next Irrigation", value: "4 PM", icon: "⏰", color: "#fff3d6", textColor: "#7a5200" },
            ].map((stat, i) => (
              <div key={i} style={{ background: stat.color, borderRadius: 12, padding: "10px 8px", textAlign: "center" }}>
                <div style={{ fontSize: 20 }}>{stat.icon}</div>
                <div style={{ fontSize: 16, fontWeight: 800, color: stat.textColor, marginTop: 4 }}>{stat.value}</div>
                <div style={{ fontSize: 9.5, color: stat.textColor, opacity: 0.8, marginTop: 2, fontWeight: 600 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Zones */}
        <h3 style={{ fontSize: 13, fontWeight: 700, color: "#4a6550", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 10 }}>Irrigation Zones</h3>

        {ZONES.map(zone => (
          <div key={zone.id} style={{ background: "white", borderRadius: 16, padding: 16, marginBottom: 10, border: `1px solid ${zone.accent}33`, cursor: "pointer" }}
            onClick={() => setActiveZone(activeZone?.id === zone.id ? null : zone)}>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: zone.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{zone.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#1a2e1f" }}>{zone.name}</div>
                <div style={{ fontSize: 11, color: "#7a9580", marginTop: 2 }}>Last watered: {zone.lastWatered}</div>
              </div>
              <span className={`badge badge-${zone.status === "Optimal" ? "green" : zone.status === "Low" ? "amber" : "blue"}`}>{zone.status}</span>
            </div>

            {/* Moisture Bar */}
            <div style={{ marginTop: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 11, color: "#7a9580" }}>Soil Moisture</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: zone.accent }}>{zone.moisture}%</span>
              </div>
              <div style={{ height: 8, background: "#eef2ec", borderRadius: 4, overflow: "hidden" }}>
                <div style={{ width: `${zone.moisture}%`, height: "100%", background: `linear-gradient(90deg, ${zone.accent}88, ${zone.accent})`, borderRadius: 4, transition: "width 1s ease" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
                <span style={{ fontSize: 10, color: "#aab8a5" }}>Dry</span>
                <span style={{ fontSize: 10, color: "#7a9580" }}>Optimal: 55–75%</span>
                <span style={{ fontSize: 10, color: "#aab8a5" }}>Wet</span>
              </div>
            </div>

            {activeZone?.id === zone.id && (
              <div style={{ marginTop: 14, borderTop: "1px solid #eef2ec", paddingTop: 14 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
                  <div style={{ background: "#f5f7f5", borderRadius: 10, padding: "10px 12px" }}>
                    <div style={{ fontSize: 10, color: "#7a9580", fontWeight: 600 }}>NEXT SCHEDULED</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#1a2e1f", marginTop: 3 }}>{zone.nextScheduled}</div>
                  </div>
                  <div style={{ background: "#f5f7f5", borderRadius: 10, padding: "10px 12px" }}>
                    <div style={{ fontSize: 10, color: "#7a9580", fontWeight: 600 }}>RECOMMENDED</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#1a2e1f", marginTop: 3 }}>{zone.moisture < 50 ? "Irrigate Now" : zone.moisture > 75 ? "Skip Next" : "On Schedule"}</div>
                  </div>
                </div>

                {zone.status === "Low" && (
                  <div style={{ background: "#fff3d6", border: "1px solid #f5a623", borderRadius: 10, padding: "10px 12px", marginBottom: 10, fontSize: 12, color: "#7a5200" }}>
                    ⚠️ Moisture critically low! Recommend immediate irrigation to prevent crop stress.
                  </div>
                )}

                <button onClick={() => toggleIrrigation(zone.id)}
                  style={{ width: "100%", padding: "12px", borderRadius: 10, border: "none", cursor: "pointer", fontSize: 14, fontWeight: 700, fontFamily: "'Sora', sans-serif", background: irrigating[zone.id] ? "#e74c3c" : "#1a8a47", color: "white", transition: "background 0.2s" }}>
                  {irrigating[zone.id] ? "🛑 Stop Irrigation" : "▶️ Start Irrigation Now"}
                </button>
              </div>
            )}
          </div>
        ))}

        {/* AI Recommendation */}
        <div style={{ background: "linear-gradient(135deg, #e3f2fd, #f0f9ff)", borderRadius: 16, padding: 16, border: "1px solid #90caf9" }}>
          <h3 style={{ fontSize: 13, fontWeight: 700, color: "#1565c0", marginBottom: 10 }}>🤖 AI Irrigation Insights</h3>
          <p style={{ fontSize: 12, color: "#1976d2", lineHeight: 1.6, marginBottom: 10 }}>Based on current soil moisture, weather forecast (rain expected in 3 days), and crop growth stage, the AI recommends:</p>
          {[
            "Skip Zone A irrigation — rain expected tomorrow",
            "Immediate irrigation needed for Zone B (soybean critical stage)",
            "Zone C at optimal levels — maintain current schedule",
          ].map((rec, i) => (
            <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8, fontSize: 12, color: "#1565c0" }}>
              <span>💡</span><span>{rec}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
