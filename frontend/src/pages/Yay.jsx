import React, { useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import ReelsChrome from "../components/ReelsChrome";

const Yay = () => {
  const navigate = useNavigate();

  const confetti = useMemo(() => {
    const colors = ["#d6437a", "#c084d6", "#f7b6cc", "#b8285f", "#9b59d0", "#ffd9e4"];
    return Array.from({ length: 70 }).map((_, i) => ({
      left: Math.random() * 100,
      delay: Math.random() * 1.5,
      duration: 2.5 + Math.random() * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotate: Math.random() * 360,
    }));
  }, []);

  return (
    <div className="pink-bg">
      <ReelsChrome />
      {confetti.map((c, i) => (
        <div
          key={i}
          className="confetti-piece"
          style={{
            left: `${c.left}%`,
            background: c.color,
            animationDelay: `${c.delay}s`,
            animationDuration: `${c.duration}s`,
            transform: `rotate(${c.rotate}deg)`,
            borderRadius: i % 3 === 0 ? "50%" : "2px",
          }}
        />
      ))}

      <div className="card-invite fade-in">
        <div
          style={{
            width: 110,
            height: 130,
            margin: "0 auto 22px",
            borderRadius: 18,
            background: "#d6437a",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "inset 0 0 0 2px #fff, 0 8px 18px -8px rgba(184, 40, 95, 0.45)",
            fontSize: 56,
          }}
        >
          <span role="img" aria-label="surprise">🥹</span>
        </div>

        <h1
          className="font-serif-display"
          style={{ color: "#4a1d2e", fontSize: 24, lineHeight: 1.25, margin: "0 0 10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.3 }}
        >
          ¿¿En serio dijiste que sí?? 😭
        </h1>
        <p style={{ color: "#6b3a4d", fontSize: 13, margin: "0 0 26px", fontStyle: "italic" }}>
          Ya estaba listo para que dijeras que no 😅
        </p>

        <button className="btn-yes" onClick={() => navigate("/date")}>
          okay okay! →
        </button>
      </div>
    </div>
  );
};

export default Yay;
