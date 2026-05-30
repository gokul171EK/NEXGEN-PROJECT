const NAV_ITEMS = [
  { id: "home", icon: "🏠", label: "Home" },
  { id: "disease", icon: "🔬", label: "Scan" },
  { id: "irrigation", icon: "💧", label: "Water" },
  { id: "mandi", icon: "📈", label: "Market" },
  { id: "voice", icon: "🎙️", label: "Voice" },
];

export default function NavBar({ currentScreen, navigate }) {
  return (
    <div style={{
      display: "flex",
      background: "white",
      borderTop: "1px solid #d8ead2",
      padding: "8px 0 16px",
      boxShadow: "0 -4px 20px rgba(0,0,0,0.06)",
    }}>
      {NAV_ITEMS.map(item => (
        <button key={item.id} onClick={() => navigate(item.id)}
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 3,
            padding: "6px 4px",
            cursor: "pointer",
            border: "none",
            background: "none",
            transition: "all 0.2s",
          }}>
          <div style={{
            fontSize: 22,
            transition: "transform 0.2s",
            transform: currentScreen === item.id ? "scale(1.2)" : "scale(1)",
            filter: currentScreen === item.id ? "none" : "grayscale(30%)",
          }}>
            {item.icon}
          </div>
          <span style={{
            fontSize: 9.5,
            fontWeight: 700,
            fontFamily: "'Sora', sans-serif",
            color: currentScreen === item.id ? "#1a8a47" : "#7a9580",
            transition: "color 0.2s",
          }}>
            {item.label}
          </span>
          {currentScreen === item.id && (
            <div style={{ width: 4, height: 4, borderRadius: "50%", background: "#1a8a47", marginTop: 1 }} />
          )}
        </button>
      ))}
    </div>
  );
}
