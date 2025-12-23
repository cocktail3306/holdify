import React, { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import Home from "./pages/Home";
import DashboardPage from "./pages/DashboardPage";

/* API base can be configured via Vite env */
const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

export default function App() {
  const [selectedTraits, setSelectedTraits] = useState([]);
  const [specialBadges, setSpecialBadges] = useState([]);
  const [randomCount, setRandomCount] = useState(0);
  const [totalXp, setTotalXp] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  const isConnected = selectedTraits.length > 0;

  async function handleConnect() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/connect`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({})
      });
      if (!res.ok) throw new Error(`Server error ${res.status}`);
      const data = await res.json();
      setSelectedTraits(data.selectedTraits || []);
      setSpecialBadges(data.specialBadges || []);
      setRandomCount(data.randomCount || 0);
      setTotalXp(data.totalXp || 0);
      setTotalPoints(data.totalPoints || 0);

      // Redirect to dashboard page after successful connect
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      setError("Failed to connect. Please try again.");
      alert("Network error: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleDisconnect() {
    // clear session/state (placeholder for real disconnect)
    setSelectedTraits([]);
    setSpecialBadges([]);
    setRandomCount(0);
    setTotalXp(0);
    setTotalPoints(0);
    setError(null);
    navigate("/");
  }

  return (
    <div className="app">
      <Header
        onConnect={handleConnect}
        onDisconnect={handleDisconnect}
        loading={loading}
        isConnected={isConnected}
      />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/dashboard"
            element={
              <DashboardPage
                selectedTraits={selectedTraits}
                specialBadges={specialBadges}
                randomCount={randomCount}
                totalXp={totalXp}
                totalPoints={totalPoints}
              />
            }
          />
          {/* fallback to home */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
    </div>
  );
}