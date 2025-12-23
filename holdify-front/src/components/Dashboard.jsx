import React from "react";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";
function absUrl(imgPath) {
  if (!imgPath) return "";
  if (imgPath.startsWith("http://") || imgPath.startsWith("https://")) return imgPath;
  return `${API_BASE}${imgPath}`;
}

export default function Dashboard({ selectedTraits, specialBadges, randomCount, totalXp, totalPoints }) {
  return (
    <section className="dashboard">
      <div className="summary">
        Number of selected traits: {randomCount}
        <div>Total XP: {totalXp}</div>
        <div>Total points: {totalPoints}</div>
      </div>

      <h3>Selected Traits</h3>
      {selectedTraits.length === 0 ? (
        <div className="empty">No traits selected. Click Connect to simulate a wallet.</div>
      ) : (
        <div className="grid">
          {selectedTraits.map((t, idx) => (
            <div key={idx} className="card">
              <div className="img-wrap">
                <img src={absUrl(t.image)} alt={`${t.name} - ${t.type}`} />
                {t.badgeImage && (
                  <img
                    src={`${API_BASE}/ressources/${t.badgeImage}.png`}
                    alt={`${t.name} badge`}
                    className="badge-overlay"
                  />
                )}
              </div>
              <div className="meta">
                <div className="name">{t.name}</div>
                <div className="type">{t.type}</div>
                <div className="xp">XP: {t.xp ?? 0}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      <h3>Special Badges</h3>
      {specialBadges.length === 0 ? (
        <div className="empty">No special badges earned.</div>
      ) : (
        <div className="grid badges">
          {specialBadges.map((b, idx) => (
            <div key={idx} className="card badge-card">
              <div className="img-wrap">
                <img src={absUrl(b.image)} alt={`${b.badgeName} - ${b.type}`} />
              </div>
              <div className="meta">
                <div className="name">{b.badgeName}</div>
                <div className="type">{b.type}</div>
                <div className="mult">Multiplier: x{b.multiplier ?? 1}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}