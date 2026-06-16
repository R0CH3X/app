import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MousePointerClick } from "lucide-react";
import ReelsChrome from "../components/ReelsChrome";
import FloatingHearts from "../components/FloatingHearts";

const AskOut = () => {
  const navigate = useNavigate();
  const [noPos, setNoPos] = useState({ top: "50%", left: "auto", right: "20px" });
  const [moved, setMoved] = useState(0);
  const noBtnRef = useRef(null);

  const dodgeNo = () => {
    const maxX = window.innerWidth - 90;
    const maxY = window.innerHeight - 60;
    const top = Math.max(60, Math.random() * maxY);
    const left = Math.max(20, Math.random() * maxX);
    setNoPos({ top: `${top}px`, left: `${left}px`, right: "auto" });
    setMoved((m) => m + 1);
  };

  // size shrinks each dodge
  const noSize = Math.max(0.55, 1 - moved * 0.06);

  const handleYes = () => navigate("/yay");

  return (
    <div className="pink-bg">
      <FloatingHearts count={10} />
      <ReelsChrome />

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
          <span role="img" aria-label="heart">💌</span>
        </div>

        <h1
          className="font-serif-display"
          style={{ color: "#4a1d2e", fontSize: 26, lineHeight: 1.25, margin: "0 0 28px", fontWeight: 600 }}
        >
          <span style={{ color: "#d6437a" }}>❀</span> ¿Quieres salir conmigo,
          <br /> Jazmín? <span style={{ color: "#d6437a" }}>❀</span>
        </h1>

        <button className="btn-yes" onClick={handleYes}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <MousePointerClick size={14} /> SÍ <span>♥</span>
          </span>
        </button>
      </div>

      <button
        ref={noBtnRef}
        className="btn-no"
        style={{ top: noPos.top, left: noPos.left, right: noPos.right, transform: `scale(${noSize})` }}
        onMouseEnter={dodgeNo}
        onTouchStart={dodgeNo}
        onClick={dodgeNo}
      >
        no 💔
      </button>
    </div>
  );
};

export default AskOut;
