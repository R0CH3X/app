import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MousePointerClick } from "lucide-react";
import axios from "axios";
import FloatingHearts from "../components/FloatingHearts";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const AskOut = () => {
  const navigate = useNavigate();
  const [hasMoved, setHasMoved] = useState(false);
  const [noPos, setNoPos] = useState({ top: "50%", left: "50%" });
  const [moved, setMoved] = useState(0);

  // Estimate "no" button size to keep it inside the viewport.
  const getBtnSize = () => {
    const isMobile = window.innerWidth < 600;
    return isMobile ? { w: 84, h: 44 } : { w: 96, h: 48 };
  };

  const dodgeNo = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const { w, h } = getBtnSize();
    const margin = 12;
    const maxX = Math.max(margin, window.innerWidth - w - margin);
    const maxY = Math.max(margin + 60, window.innerHeight - h - margin);
    const top = Math.max(60, Math.random() * maxY);
    const left = Math.max(margin, Math.random() * maxX);
    setHasMoved(true);
    setNoPos({ top: `${top}px`, left: `${left}px` });
    setMoved((m) => m + 1);
  };

  const noSize = Math.max(0.6, 1 - moved * 0.05);

  const handleYes = () => {
    // fire-and-forget notification
    axios.post(`${API}/notify/yes`).catch(() => {});
    navigate("/yay");
  };

  return (
    <div className="pink-bg">
      <FloatingHearts count={10} />

      <div className="card-invite fade-in">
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
          style={{
            color: "#4a1d2e",
            fontSize: "clamp(22px, 5.5vw, 26px)",
            lineHeight: 1.25,
            margin: "0 0 28px",
            fontWeight: 600,
          }}
        >
          <span style={{ color: "#d6437a" }}>❀</span> ¿Quieres salir conmigo,
          <br /> Jazmín? <span style={{ color: "#d6437a" }}>❀</span>
        </h1>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            alignItems: "center",
          }}
        >
          {!hasMoved && (
            <button
              className="btn-no"
              style={{
                position: "static",
                transform: "none",
              }}
              onClick={dodgeNo}
              onTouchStart={dodgeNo}
            >
              no 💔
            </button>
          )}
          <button className="btn-yes" onClick={handleYes}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <MousePointerClick size={14} /> SÍ <span>♥</span>
            </span>
          </button>
        </div>
      </div>

      {hasMoved && (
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
