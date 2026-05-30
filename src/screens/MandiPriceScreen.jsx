import { useState } from "react";

const PRICES = [
  { crop: "Wheat", icon: "🌾", price: 2240, prev: 2195, unit: "qtl", trend: "up", market: "Dharwad APMC", advice: "Sell Now", adviceColor: "#1a8a47" },
  { crop: "Soybean", icon: "🫘", price: 4820, prev: 4910, unit: "qtl", trend: "down", market: "Hubli APMC", advice: "Hold", adviceColor: "#f5a623" },
  { crop: "Cotton", icon: "🌸", price: 6780, prev: 6750, unit: "qtl", trend: "up", market: "Gadag APMC", advice: "Sell Now", adviceColor: "#1a8a47" },
  { crop: "Maize", icon: "🌽", price: 1860, prev: 1840, unit: "qtl", trend: "up", market: "Dharwad APMC", advice: "Good Price", adviceColor: "#2196f3" },
  { crop: "Onion", icon: "🧅", price: 1240, prev: 1450, unit: "qtl", trend: "down", market: "Hubli APMC", advice: "Wait 2 Weeks", adviceColor: "#e74c3c" },
  { crop: "Tomato", icon: "🍅", price: 880, prev: 760, unit: "qtl", trend: "up", market: "Dharwad APMC", advice: "Sell Now", adviceColor: "#1a8a47" },
  { crop: "Rice", icon: "🌾", price: 3150, prev: 3120, unit: "qtl", trend: "up", market: "Bijapur APMC", advice: "Sell Now", adviceColor: "#1a8a47" },
  { crop: "Groundnut", icon: "🥜", price: 5620, prev: 5580, unit: "qtl", trend: "up", market: "Haveri APMC", advice: "Good Price", adviceColor: "#2196f3" },
];

export default function MandiPriceScreen({ navigate }) {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const filtered = PRICES.filter(p => p.crop.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ minHeight: "100%", background: "#f5f7f5" }}>
      <div style={{ background: "linear-gradient(135deg, #1b5e20, #2e7d32, #388e3c)", padding: "52px 20px 20px" }}>
        <button className="back-btn" onClick={() => navigate("home")}>←</button>
        <h1 style={{ color: "white", fontSize: 20, fontWeight: 800 }}>📈 Live Mandi Prices</h1>
        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, marginTop: 3 }}>Real-time prices from APMC markets</p>
        <div style={{ background: "rgba(255,255,255,0.15)", borderRadius: 10, padding: "8px 12px", marginTop: 14, display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 16 }}>🔍</span>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search crop..."
            style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: "white", fontSize: 14, fontFamily: "'Sora', sans-serif" }} />
        </div>
      </div>

      <div style={{ padding: 16 }}>
        {/* Summary Alert */}
        <div style={{ background: "#d4f5e2", borderRadius: 12, padding: "12px 14px", marginBottom: 14, border: "1px solid #25c263", display: "flex", gap: 10, alignItems: "flex-start" }}>
          <span style={{ fontSize: 18 }}>💡</span>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#0d5c2e", marginBottom: 3 }}>Market Intelligence</div>
            <div style={{ fontSize: 12, color: "#1a4a2a", lineHeight: 1.5 }}>Wheat prices are up ₹45 today. Cotton is at a 3-month high. Good time to sell grain crops. Onion and soybean trending down — consider holding.</div>
          </div>
        </div>

        <h3 style={{ fontSize: 13, fontWeight: 700, color: "#4a6550", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 10 }}>Today's Prices</h3>
        <div style={{ fontSize: 10, color: "#7a9580", marginBottom: 10 }}>🕒 Last updated: Today, 11:30 AM · Source: Agmarknet</div>

        {filtered.map((item, i) => {
          const change = item.price - item.prev;
          const changePct = ((change / item.prev) * 100).toFixed(1);
          return (
            <div key={i} onClick={() => setSelected(selected === i ? null : i)}
              style={{ background: "white", borderRadius: 14, padding: "14px 16px", marginBottom: 8, border: "1px solid #d8ead2", cursor: "pointer" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: "#f0f7ec", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{item.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#1a2e1f" }}>{item.crop}</div>
                  <div style={{ fontSize: 11, color: "#7a9580" }}>{item.market}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 16, fontWeight: 800, color: "#1a2e1f" }}>₹{item.price.toLocaleString()}</div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: item.trend === "up" ? "#1a8a47" : "#e74c3c" }}>
                    {item.trend === "up" ? "▲" : "▼"} ₹{Math.abs(change)} ({changePct}%)
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 11, color: "#7a9580" }}>per {item.unit}</span>
                <span style={{ background: `${item.adviceColor}22`, color: item.adviceColor, fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 20 }}>
                  {item.advice}
                </span>
              </div>

              {selected === i && (
                <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid #eef2ec" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginBottom: 12 }}>
                    <div style={{ background: "#f5f7f5", borderRadius: 10, padding: "8px", textAlign: "center" }}>
                      <div style={{ fontSize: 10, color: "#7a9580", fontWeight: 600 }}>YESTERDAY</div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#4a6550" }}>₹{item.prev}</div>
                    </div>
                    <div style={{ background: "#f5f7f5", borderRadius: 10, padding: "8px", textAlign: "center" }}>
                      <div style={{ fontSize: 10, color: "#7a9580", fontWeight: 600 }}>7D AVG</div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#4a6550" }}>₹{Math.round(item.price * 0.97)}</div>
                    </div>
                    <div style={{ background: "#f5f7f5", borderRadius: 10, padding: "8px", textAlign: "center" }}>
                      <div style={{ fontSize: 10, color: "#7a9580", fontWeight: 600 }}>MSP</div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#4a6550" }}>₹{Math.round(item.price * 0.88)}</div>
                    </div>
                  </div>

                  {/* Mini price chart visual */}
                  <div style={{ height: 40, display: "flex", alignItems: "flex-end", gap: 3, marginBottom: 10 }}>
                    {[0.92, 0.94, 0.95, 0.93, 0.96, 0.97, 1].map((v, j) => (
                      <div key={j} style={{ flex: 1, height: `${v * 100}%`, background: j === 6 ? "#1a8a47" : "#d8ead2", borderRadius: "3px 3px 0 0", transition: "height 0.5s" }} />
                    ))}
                  </div>

                  <div style={{ display: "flex", gap: 8 }}>
                    <button style={{ flex: 1, padding: "10px", borderRadius: 10, background: "#d4f5e2", border: "none", color: "#0d5c2e", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "'Sora', sans-serif" }}>
                      🔔 Set Price Alert
                    </button>
                    <button style={{ flex: 1, padding: "10px", borderRadius: 10, background: "#e3f2fd", border: "none", color: "#1565c0", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "'Sora', sans-serif" }}>
                      📞 Contact Buyer
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
