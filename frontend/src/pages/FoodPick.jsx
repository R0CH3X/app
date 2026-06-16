import React from "react";
import { useNavigate } from "react-router-dom";
import ReelsChrome from "../components/ReelsChrome";
import FloatingHearts from "../components/FloatingHearts";
import { useDate } from "../context/DateContext";

const vibes = [
  { key: "pizza", label: "Pizza", emoji: "🍕" },
  { key: "sushi", label: "Sushi", emoji: "🍣" },
  { key: "burgers", label: "Burgers", emoji: "🍔" },
  { key: "pasta", label: "Pasta", emoji: "🍝" },
  { key: "tacos", label: "Tacos", emoji: "🌮" },
  { key: "ramen", label: "Ramen", emoji: "🍜" },
];

const FoodPick = () => {
  const navigate = useNavigate();
  const { vibe, setVibe } = useDate();

  const choose = (k) => {
    setVibe(k);
    setTimeout(() => navigate("/letter"), 420);
  };

  return (
    <div className="pink-bg">
      <FloatingHearts count={8} />
      <ReelsChrome />

      <div className="card-invite fade-in">
        <h1
          className="font-serif-display"
          style={{ color: "#4a1d2e", fontSize: 26, margin: "0 0 4px", fontWeight: 600 }}
        >
          ¿Qué se nos antoja? 🍽️✨
        </h1>
        <p style={{ color: "#6b3a4d", fontSize: 13, margin: "0 0 22px", fontStyle: "italic" }}>
          elige tu vibe
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
          {vibes.map((v) => (
            <div
              key={v.key}
              className={`vibe-card ${vibe === v.key ? "selected" : ""}`}
              onClick={() => choose(v.key)}
            >
              <div style={{ fontSize: 32, marginBottom: 4 }}>{v.emoji}</div>
              <div style={{ color: "#4a1d2e", fontSize: 13, fontFamily: "'Playfair Display', serif" }}>
                {v.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FoodPick;
