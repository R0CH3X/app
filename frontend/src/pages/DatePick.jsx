import React from "react";
import { useNavigate } from "react-router-dom";
import ReelsChrome from "../components/ReelsChrome";
import FloatingHearts from "../components/FloatingHearts";
import { useDate } from "../context/DateContext";

const times = [
  "12:00 PM (almuerzo)",
  "2:00 PM",
  "4:00 PM",
  "6:00 PM (la clásica)",
  "7:30 PM",
  "9:00 PM (cenita)",
];

const DatePick = () => {
  const navigate = useNavigate();
  const { day, setDay, time, setTime } = useDate();

  const canContinue = day && time;

  return (
    <div className="pink-bg">
      <FloatingHearts count={8} />
      <ReelsChrome />

      <div className="card-invite fade-in" style={{ textAlign: "left" }}>
        <div style={{ textAlign: "center", fontSize: 38, marginBottom: 8 }}>📅 🐾</div>
        <h1
          className="font-serif-display"
          style={{ color: "#4a1d2e", fontSize: 26, textAlign: "center", margin: "0 0 26px", fontWeight: 600 }}
        >
          Entonces... ¿cuándo estás libre?
        </h1>

        <label style={{ display: "block", color: "#6b3a4d", fontSize: 13, marginBottom: 6, fontWeight: 500 }}>
          Elige un día 🗓️
        </label>
        <input
          type="date"
          value={day}
          onChange={(e) => setDay(e.target.value)}
          className="input-pink"
          style={{ marginBottom: 18 }}
        />

        <label style={{ display: "block", color: "#6b3a4d", fontSize: 13, marginBottom: 6, fontWeight: 500 }}>
          ¿A qué hora? ⏰
        </label>
        <select
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="input-pink"
          style={{ marginBottom: 22, appearance: "none" }}
        >
          <option value="">Selecciona una hora...</option>
          {times.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        <button
          className="btn-yes"
          style={{ width: "100%", opacity: canContinue ? 1 : 0.5, cursor: canContinue ? "pointer" : "not-allowed" }}
          disabled={!canContinue}
          onClick={() => navigate("/food")}
        >
          ¡fijemos la fecha! ♥
        </button>
      </div>
    </div>
  );
};

export default DatePick;
