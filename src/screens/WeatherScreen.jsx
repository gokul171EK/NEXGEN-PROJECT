const FORECAST = [
  { day: "Today", icon: "⛅", high: 28, low: 19, rain: 20, wind: 12, humidity: 74, desc: "Partly Cloudy" },
  { day: "Tue", icon: "🌧️", high: 24, low: 17, rain: 80, wind: 18, humidity: 88, desc: "Heavy Rain" },
  { day: "Wed", icon: "🌩️", high: 22, low: 15, rain: 90, wind: 25, humidity: 92, desc: "Thunderstorm" },
  { day: "Thu", icon: "🌦️", high: 26, low: 16, rain: 40, wind: 10, humidity: 70, desc: "Light Showers" },
  { day: "Fri", icon: "🌤️", high: 30, low: 20, rain: 10, wind: 8, humidity: 55, desc: "Mostly Sunny" },
  { day: "Sat", icon: "☀️", high: 32, low: 21, rain: 5, wind: 7, humidity: 48, desc: "Clear" },
  { day: "Sun", icon: "☀️", high: 33, low: 22, rain: 5, wind: 6, humidity: 46, desc: "Clear" },
];

const ALERTS = [
  { type: "warning", icon: "🌩️", title: "Thunderstorm Warning", desc: "Heavy thunderstorms expected Wednesday. Avoid open field work. Harvest if crop is mature.", urgent: true },
  { type: "info", icon: "🌧️", title: "Rain Forecast (Tue–Wed)", desc: "Skip planned irrigation. Rain will provide adequate moisture. Protect fertilizers applied.", urgent: false },
  { type: "warning", icon: "💨", title: "Strong Wind Advisory", desc: "25 km/h winds Wednesday. Stake young plants. Risk of lodging in tall crops.", urgent: false },
];

export default function WeatherScreen({ navigate }) {
  return (
    <div style={{ minHeight: "100%", background: "#f5f7f5" }}>
      <div style={{ background: "linear-gradient(135deg, #1a237e, #3949ab, #5c6bc0)", padding: "52px 20px 24px" }}>
        <button className="back-btn" onClick={() => navigate("home")}>←</button>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h1 style={{ color: "white", fontSize: 20, fontWeight: 800 }}>🌤️ Weather Forecast</h1>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, marginTop: 3 }}>📍 Dharwad, Karnataka</p>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 42, fontWeight: 800, color: "white" }}>28°</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)" }}>Feels like 30°</div>
          </div>
        </div>

        {/* Current conditions row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginTop: 20 }}>
          {[
            { icon: "💧", label: "Humidity", val: "74%" },
            { icon: "💨", label: "Wind", val: "12km/h" },
            { icon: "🌧️", label: "Rain", val: "20%" },
            { icon: "☁️", label: "Cloud", val: "60%" },
          ].map((item, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.15)", borderRadius: 10, padding: "8px 4px", textAlign: "center", backdropFilter: "blur(4px)" }}>
              <div style={{ fontSize: 16 }}>{item.icon}</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "white", marginTop: 2 }}>{item.val}</div>
              <div style={{ fontSize: 9, color: "rgba(255,255,255,0.65)" }}>{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: 16 }}>
        {/* Alerts */}
        {ALERTS.map((alert, i) => (
          <div key={i} style={{ background: alert.urgent ? "#fff0f0" : "#fff8e6", border: `1px solid ${alert.urgent ? "#e74c3c44" : "#f5a62344"}`, borderLeft: `4px solid ${alert.urgent ? "#e74c3c" : "#f5a623"}`, borderRadius: 12, padding: "12px 14px", marginBottom: 10, display: "flex", gap: 10 }}>
            <span style={{ fontSize: 20 }}>{alert.icon}</span>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: alert.urgent ? "#7a1010" : "#7a5200", marginBottom: 3 }}>{alert.title}</div>
              <div style={{ fontSize: 11, color: alert.urgent ? "#9a3030" : "#7a6030", lineHeight: 1.5 }}>{alert.desc}</div>
            </div>
          </div>
        ))}

        {/* 7-Day Forecast */}
        <h3 style={{ fontSize: 13, fontWeight: 700, color: "#4a6550", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 10 }}>7-Day Forecast</h3>
        <div style={{ background: "white", borderRadius: 16, padding: 4, border: "1px solid #d8ead2", marginBottom: 14 }}>
          {FORECAST.map((day, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", padding: "12px 12px", borderBottom: i < FORECAST.length - 1 ? "1px solid #f0f4ef" : "none", gap: 12 }}>
              <div style={{ width: 40, fontSize: 12, fontWeight: 700, color: i === 0 ? "#1a8a47" : "#4a6550" }}>{day.day}</div>
              <div style={{ fontSize: 22, width: 28 }}>{day.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, color: "#4a6550" }}>{day.desc}</div>
                <div style={{ display: "flex", gap: 4, marginTop: 2 }}>
                  <span style={{ fontSize: 10, color: "#2196f3" }}>🌧️ {day.rain}%</span>
                  <span style={{ fontSize: 10, color: "#7a9580" }}>💨 {day.wind}km/h</span>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, fontSize: 13, fontWeight: 600 }}>
                <span style={{ color: "#e74c3c" }}>{day.high}°</span>
                <span style={{ color: "#7a9580" }}>{day.low}°</span>
              </div>
            </div>
          ))}
        </div>

        {/* Farming Advisory */}
        <div style={{ background: "linear-gradient(135deg, #e8f5e9, #f0fff4)", borderRadius: 16, padding: 16, border: "1px solid #a5d6a7" }}>
          <h3 style={{ fontSize: 13, fontWeight: 700, color: "#1b5e20", marginBottom: 12 }}>🌾 Farm Activity Advisory</h3>
          {[
            { day: "Today", activity: "Apply fungicide before rain. Check drain channels.", icon: "✅" },
            { day: "Tuesday", activity: "DO NOT irrigate. Rainfall expected. Check field drainage.", icon: "🚫" },
            { day: "Wednesday", activity: "STAY INDOORS. Thunderstorm. No field work advised.", icon: "⛔" },
            { day: "Thursday", activity: "Inspect crop for damage. Light field work okay.", icon: "⚠️" },
            { day: "Fri–Sun", activity: "Excellent harvest conditions. Spray fertilizer Saturday.", icon: "✅" },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "flex-start" }}>
              <span style={{ fontSize: 16 }}>{item.icon}</span>
              <div>
                <span style={{ fontSize: 12, fontWeight: 700, color: "#1b5e20" }}>{item.day}: </span>
                <span style={{ fontSize: 12, color: "#2e7d32" }}>{item.activity}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
