import { useState, useEffect } from "react";
import LoginScreen from "./screens/LoginScreen";
import HomeScreen from "./screens/HomeScreen";
import ProfileScreen from "./screens/ProfileScreen";
import DiseaseDetectionScreen from "./screens/DiseaseDetectionScreen";
import IrrigationScreen from "./screens/IrrigationScreen";
import WeatherScreen from "./screens/WeatherScreen";
import MandiPriceScreen from "./screens/MandiPriceScreen";
import CommunityScreen from "./screens/CommunityScreen";
import VoiceAssistantScreen from "./screens/VoiceAssistantScreen";
import FertilizerScreen from "./screens/FertilizerScreen";
import RegisterScreen from "./screens/RegisterScreen";
import NavBar from "./components/NavBar";
import "./styles/global.css";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState("login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [language, setLanguage] = useState("en");
  const [user, setUser] = useState(null);

  // Auto-login: restore session from localStorage on app start
  useEffect(() => {
    const savedUser = localStorage.getItem("phytocare_user");
    const savedToken = localStorage.getItem("phytocare_token");
    if (savedUser && savedToken) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
        setIsLoggedIn(true);
        setCurrentScreen("home");
      } catch (e) {
        localStorage.removeItem("phytocare_user");
        localStorage.removeItem("phytocare_token");
      }
    }
  }, []);

  const navigate = (screen) => setCurrentScreen(screen);

  const handleLogin = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
    setCurrentScreen("home");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setCurrentScreen("login");
    localStorage.removeItem("phytocare_token");
    localStorage.removeItem("phytocare_user");
  };

  const screens = {
    login: <LoginScreen onLogin={handleLogin} language={language} setLanguage={setLanguage} navigate={navigate} />,
    home: <HomeScreen navigate={navigate} user={user} language={language} />,
    profile: <ProfileScreen navigate={navigate} user={user} setUser={setUser} language={language} onLogout={handleLogout} />,
    disease: <DiseaseDetectionScreen navigate={navigate} language={language} />,
    irrigation: <IrrigationScreen navigate={navigate} language={language} />,
    weather: <WeatherScreen navigate={navigate} language={language} />,
    mandi: <MandiPriceScreen navigate={navigate} language={language} />,
    community: <CommunityScreen navigate={navigate} user={user} language={language} />,
    voice: <VoiceAssistantScreen navigate={navigate} language={language} />,
    fertilizer: <FertilizerScreen navigate={navigate} language={language} />,
    register: <RegisterScreen navigate={navigate} language={language} onLogin={handleLogin} />,
  };

  return (
    <div className="app-shell">
      <div className="mobile-frame">
        <div className="screen-content">
          {screens[currentScreen] || screens["home"]}
        </div>
        {isLoggedIn && currentScreen !== "login" && (
          <NavBar currentScreen={currentScreen} navigate={navigate} language={language} />
        )}
      </div>
    </div>
  );
}
