import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MousePointerClick } from "lucide-react";
import FloatingHearts from "../components/FloatingHearts";

const AskOut = () => {
  const navigate = useNavigate();
  const [hasMoved, setHasMoved] = useState(false);
  const [noPos, setNoPos] = useState(null); // null = stick over the YES button (in-card)
  const [moved, setMoved] = useState(0);
  const cardRef = useRef(null);

  const dodgeNo = () => {
    const maxX = window.innerWidth - 90;
    const maxY = window.innerHeight - 60;
    const top = Math.max(60, Math.random() * maxY);
    const left = Math.max(20, Math.random() * maxX);
    setHasMoved(true);
    setNoPos({ top: `${top}px`, left: `${left}px` });
    setMoved((m) => m + 1);
  };

  const noSize = Math.max(0.55, 1 - moved * 0.06);

  const handleYes = () => navigate("/yay");

  return (
    <div className="pink-bg">
      <FloatingHearts count={10} />

      <div className="card-invite fade-in" ref={cardRef}>
        <div
          style={{
            width: 110,
            height: 130,
            margin: "0 auto 22px",
            borderRadius: 18,
            background: "linear-gradient(160deg, #ffd9e4 0%, #f7b6cc 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "inset 0 0 0 2px #fff, 0 8px 18px -8px rgba(184, 40, 95, 0.35)",
            fontSize: 56,
          }}
        >
          <span role="img" aria-label="carta">💌</span>
        </div>

        <h1
          className="font-serif-display"
          style={{ color: "#4a1d2e", fontSize: 26, lineHeight: 1.25, margin: "0 0 28px", fontWeight: 600 }}
        >
          <span style={{ color: "#d6437a" }}>❀</span> ¿Quieres salir conmigo,
          <br /> Jazmín? <span style={{ color: "#d6437a" }}>❀</span>
        </h1>

        <div style={{ position: "relative", display: "inline-block" }}>
          <button className="btn-yes" onClick={handleYes}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <MousePointerClick size={14} /> SÍ <span>♥</span>
            </span>
          </button>

          {!hasMoved && (
            <button
              className="btn-no"
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
              }}
              onMouseEnter={dodgeNo}
              onTouchStart={dodgeNo}
              onClick={dodgeNo}
            >
              no 💔
            </button>
          )}
        </div>
      </div>

      {hasMoved && noPos && (
        <button
          className="btn-no"
          style={{
            top: noPos.top,
            left: noPos.left,
            right: "auto",
            transform: `scale(${noSize})`,
          }}
          onMouseEnter={dodgeNo}
          onTouchStart={dodgeNo}
          onClick={dodgeNo}
        >
          no 💔
        </button>
      )}
    </div>
  );
};

export default AskOut;
