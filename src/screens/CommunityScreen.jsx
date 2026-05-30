import { useState } from "react";

const FARMERS = [
  { id: 1, name: "Suresh Patil", village: "Gadag", avatar: "👨‍🌾", online: true, lastMsg: "What fertilizer for cotton?", time: "2m", unread: 2 },
  { id: 2, name: "Meena Devi", village: "Bidar", avatar: "👩‍🌾", online: true, lastMsg: "Rain forecast looks bad this week", time: "15m", unread: 0 },
  { id: 3, name: "Krishnamurthy", village: "Bellary", avatar: "🧑‍🌾", online: false, lastMsg: "Thanks for the disease tip!", time: "2h", unread: 0 },
  { id: 4, name: "Lakshmi Bai", village: "Mysuru", avatar: "👩‍🌾", online: false, lastMsg: "When to harvest groundnuts?", time: "1d", unread: 0 },
];

const FEED = [
  { id: 1, user: "Suresh Patil", avatar: "👨‍🌾", village: "Gadag", time: "30m ago", text: "Friends, the wheat prices at Hubli APMC are ₹2,280 today. Better than Dharwad by ₹40.", likes: 12, comments: 5, tag: "Market" },
  { id: 2, user: "Dr. Ramesh (AgriExpert)", avatar: "👨‍💼", village: "KVK Dharwad", time: "1h ago", text: "ADVISORY: High humidity this week. Apply Mancozeb 75% WP to wheat crops. Use protective gear. Spray during evening hours for best results.", likes: 34, comments: 8, tag: "Expert Tip", isExpert: true },
  { id: 3, user: "Meena Devi", avatar: "👩‍🌾", village: "Bidar", time: "3h ago", text: "My rice crop looks healthy after following the irrigation schedule from Phytocare AI. Highly recommend the soil moisture monitoring feature!", likes: 22, comments: 3, tag: "Success Story" },
  { id: 4, user: "Raju Farmer", avatar: "🧑‍🌾", village: "Haveri", time: "5h ago", text: "Lost some crops to blight last season. This season detecting early using the app. Already spotted early signs in field 2. Taking action now.", likes: 18, comments: 11, tag: "Disease Alert" },
];

export default function CommunityScreen({ navigate, user }) {
  const [tab, setTab] = useState("feed");
  const [newPost, setNewPost] = useState("");
  const [likedPosts, setLikedPosts] = useState({});
  const [chatTarget, setChatTarget] = useState(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    { from: "them", text: "Hello! What fertilizer schedule do you follow for cotton?" },
    { from: "me", text: "I use NPK 19:19:19 at sowing, then urea at 30 days." },
  ]);

  const toggleLike = (id) => setLikedPosts(prev => ({ ...prev, [id]: !prev[id] }));

  const sendMessage = () => {
    if (message.trim()) {
      setMessages(prev => [...prev, { from: "me", text: message }]);
      setMessage("");
      setTimeout(() => setMessages(prev => [...prev, { from: "them", text: "Thanks for sharing! Very helpful 🙏" }]), 1200);
    }
  };

  if (chatTarget) {
    return (
      <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
        <div style={{ background: "linear-gradient(135deg, #e91e63, #ad1457)", padding: "52px 20px 16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button className="back-btn" onClick={() => setChatTarget(null)}>←</button>
            <div style={{ width: 38, height: 38, borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{chatTarget.avatar}</div>
            <div>
              <div style={{ color: "white", fontSize: 15, fontWeight: 700 }}>{chatTarget.name}</div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 11 }}>{chatTarget.online ? "🟢 Online" : `${chatTarget.village}`}</div>
            </div>
            <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
              <button style={{ background: "rgba(255,255,255,0.2)", border: "none", color: "white", width: 34, height: 34, borderRadius: 10, fontSize: 16, cursor: "pointer" }}>📞</button>
              <button style={{ background: "rgba(255,255,255,0.2)", border: "none", color: "white", width: 34, height: 34, borderRadius: 10, fontSize: 16, cursor: "pointer" }}>📹</button>
            </div>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "12px 16px", background: "#f5f7f5" }}>
          {messages.map((msg, i) => (
            <div key={i} style={{ marginBottom: 10, display: "flex", justifyContent: msg.from === "me" ? "flex-end" : "flex-start" }}>
              <div style={{ maxWidth: "75%", padding: "10px 14px", borderRadius: msg.from === "me" ? "14px 14px 4px 14px" : "14px 14px 14px 4px", background: msg.from === "me" ? "#1a8a47" : "white", color: msg.from === "me" ? "white" : "#1a2e1f", fontSize: 13, lineHeight: 1.5, boxShadow: "0 1px 4px rgba(0,0,0,0.08)", border: msg.from !== "me" ? "1px solid #d8ead2" : "none" }}>
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        <div style={{ padding: "12px 16px", background: "white", borderTop: "1px solid #d8ead2", display: "flex", gap: 10 }}>
          <button style={{ background: "#f0f7ec", border: "none", width: 40, height: 40, borderRadius: 10, fontSize: 18, cursor: "pointer" }}>🎤</button>
          <input value={message} onChange={e => setMessage(e.target.value)} onKeyDown={e => e.key === "Enter" && sendMessage()}
            placeholder="Type a message..."
            style={{ flex: 1, padding: "10px 14px", border: "1.5px solid #d8ead2", borderRadius: 10, fontSize: 13, fontFamily: "'Sora', sans-serif", outline: "none" }} />
          <button onClick={sendMessage} style={{ background: "#1a8a47", border: "none", width: 40, height: 40, borderRadius: 10, color: "white", fontSize: 18, cursor: "pointer" }}>➤</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100%", background: "#f5f7f5" }}>
      <div style={{ background: "linear-gradient(135deg, #880e4f, #e91e63)", padding: "52px 20px 16px" }}>
        <button className="back-btn" onClick={() => navigate("home")}>←</button>
        <h1 style={{ color: "white", fontSize: 20, fontWeight: 800 }}>👥 Farmer Community</h1>
        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, marginTop: 3 }}>Connect, learn & share with farmers</p>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", background: "white", borderBottom: "1px solid #d8ead2" }}>
        {["feed", "messages", "experts"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{ flex: 1, padding: "12px 0", border: "none", background: "none", fontSize: 12, fontWeight: 700, fontFamily: "'Sora', sans-serif", color: tab === t ? "#e91e63" : "#7a9580", borderBottom: `2px solid ${tab === t ? "#e91e63" : "transparent"}`, cursor: "pointer", textTransform: "capitalize" }}>{t}</button>
        ))}
      </div>

      <div style={{ padding: 16 }}>
        {tab === "feed" && (
          <>
            {/* Post composer */}
            <div style={{ background: "white", borderRadius: 14, padding: 14, marginBottom: 14, border: "1px solid #d8ead2" }}>
              <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#e8f5e9", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>👨‍🌾</div>
                <input value={newPost} onChange={e => setNewPost(e.target.value)} placeholder="Share a farming tip, question or update..."
                  style={{ flex: 1, padding: "8px 12px", border: "1.5px solid #d8ead2", borderRadius: 20, fontSize: 12, fontFamily: "'Sora', sans-serif", outline: "none" }} />
              </div>
              <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                {["📷 Photo", "🎤 Voice", "📊 Data"].map((btn, i) => (
                  <button key={i} style={{ background: "#f0f7ec", border: "none", color: "#4a6550", fontSize: 11, fontWeight: 600, padding: "6px 10px", borderRadius: 8, cursor: "pointer", fontFamily: "'Sora', sans-serif" }}>{btn}</button>
                ))}
              </div>
            </div>

            {FEED.map((post, i) => (
              <div key={i} style={{ background: "white", borderRadius: 14, padding: 14, marginBottom: 10, border: post.isExpert ? "2px solid #1a8a4744" : "1px solid #d8ead2" }}>
                <div style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 10 }}>
                  <div style={{ width: 38, height: 38, borderRadius: "50%", background: post.isExpert ? "#d4f5e2" : "#f0f7ec", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{post.avatar}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: "#1a2e1f" }}>{post.user}</span>
                      {post.isExpert && <span style={{ background: "#d4f5e2", color: "#0d5c2e", fontSize: 9, fontWeight: 700, padding: "2px 6px", borderRadius: 8 }}>EXPERT</span>}
                    </div>
                    <div style={{ fontSize: 11, color: "#7a9580" }}>{post.village} · {post.time}</div>
                  </div>
                  <span style={{ background: "#f0f7ec", color: "#4a6550", fontSize: 10, fontWeight: 600, padding: "3px 8px", borderRadius: 10 }}>{post.tag}</span>
                </div>
                <p style={{ fontSize: 13, color: "#1a2e1f", lineHeight: 1.6, marginBottom: 10 }}>{post.text}</p>
                <div style={{ display: "flex", gap: 16, borderTop: "1px solid #f0f4ef", paddingTop: 10 }}>
                  <button onClick={() => toggleLike(post.id)} style={{ background: "none", border: "none", fontSize: 12, color: likedPosts[post.id] ? "#e91e63" : "#7a9580", cursor: "pointer", fontFamily: "'Sora', sans-serif", fontWeight: 600 }}>
                    {likedPosts[post.id] ? "❤️" : "🤍"} {post.likes + (likedPosts[post.id] ? 1 : 0)}
                  </button>
                  <button style={{ background: "none", border: "none", fontSize: 12, color: "#7a9580", cursor: "pointer", fontFamily: "'Sora', sans-serif", fontWeight: 600 }}>💬 {post.comments}</button>
                  <button style={{ background: "none", border: "none", fontSize: 12, color: "#7a9580", cursor: "pointer", fontFamily: "'Sora', sans-serif", fontWeight: 600 }}>🔗 Share</button>
                </div>
              </div>
            ))}
          </>
        )}

        {tab === "messages" && (
          <>
            {FARMERS.map((farmer, i) => (
              <div key={i} onClick={() => setChatTarget(farmer)} style={{ background: "white", borderRadius: 14, padding: "14px", marginBottom: 8, display: "flex", gap: 12, alignItems: "center", cursor: "pointer", border: "1px solid #d8ead2" }}>
                <div style={{ position: "relative" }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#f0f7ec", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>{farmer.avatar}</div>
                  {farmer.online && <div style={{ position: "absolute", bottom: 2, right: 2, width: 10, height: 10, background: "#25c263", borderRadius: "50%", border: "2px solid white" }} />}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontSize: 14, fontWeight: 700, color: "#1a2e1f" }}>{farmer.name}</span>
                    <span style={{ fontSize: 11, color: "#7a9580" }}>{farmer.time}</span>
                  </div>
                  <div style={{ fontSize: 11, color: "#7a9580", marginTop: 1 }}>📍 {farmer.village}</div>
                  <div style={{ fontSize: 12, color: "#4a6550", marginTop: 3 }}>{farmer.lastMsg}</div>
                </div>
                {farmer.unread > 0 && <div style={{ width: 20, height: 20, background: "#e91e63", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "white", fontWeight: 700 }}>{farmer.unread}</div>}
              </div>
            ))}
          </>
        )}

        {tab === "experts" && (
          <>
            <div style={{ background: "#d4f5e2", borderRadius: 12, padding: "12px 14px", marginBottom: 14, border: "1px solid #25c263", fontSize: 12, color: "#0d5c2e" }}>
              👨‍🔬 Connect with certified agronomists and KVK experts for personalized crop advice.
            </div>
            {[
              { name: "Dr. Ramesh Kumar", role: "Plant Pathologist", org: "KVK Dharwad", speciality: "Disease & Pest Management", available: true },
              { name: "Dr. Sunita Rao", role: "Soil Scientist", org: "ICAR-IARI", speciality: "Soil Health & Fertilizers", available: true },
              { name: "Mr. Arjun Singh", role: "Irrigation Engineer", org: "NABARD", speciality: "Water Management", available: false },
              { name: "Dr. Priya Nair", role: "Agricultural Economist", org: "MANAGE Hyderabad", speciality: "Market & Finance", available: true },
            ].map((expert, i) => (
              <div key={i} style={{ background: "white", borderRadius: 14, padding: 14, marginBottom: 10, border: "1px solid #d8ead2" }}>
                <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 10 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 14, background: "#d4f5e2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>👨‍🔬</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: "#1a2e1f" }}>{expert.name}</div>
                    <div style={{ fontSize: 11, color: "#4a6550" }}>{expert.role} · {expert.org}</div>
                    <div style={{ fontSize: 11, color: "#7a9580" }}>🔬 {expert.speciality}</div>
                  </div>
                  <span style={{ background: expert.available ? "#d4f5e2" : "#f0f0f0", color: expert.available ? "#0d5c2e" : "#7a9580", fontSize: 10, fontWeight: 700, padding: "4px 8px", borderRadius: 20 }}>{expert.available ? "Available" : "Offline"}</span>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button style={{ flex: 1, padding: "8px", background: expert.available ? "#d4f5e2" : "#f0f0f0", border: "none", borderRadius: 8, color: expert.available ? "#0d5c2e" : "#7a9580", fontSize: 12, fontWeight: 700, cursor: expert.available ? "pointer" : "not-allowed", fontFamily: "'Sora', sans-serif" }}>💬 Chat</button>
                  <button style={{ flex: 1, padding: "8px", background: expert.available ? "#e3f2fd" : "#f0f0f0", border: "none", borderRadius: 8, color: expert.available ? "#1565c0" : "#7a9580", fontSize: 12, fontWeight: 700, cursor: expert.available ? "pointer" : "not-allowed", fontFamily: "'Sora', sans-serif" }}>📞 Call</button>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
