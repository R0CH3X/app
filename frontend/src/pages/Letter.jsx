import React from "react";
import ReelsChrome from "../components/ReelsChrome";
import FloatingHearts from "../components/FloatingHearts";
import { useDate } from "../context/DateContext";
import { Heart } from "lucide-react";

const Letter = () => {
  const { day, time, vibe } = useDate();

  const prettyDate = day
    ? new Date(day + "T00:00:00").toLocaleDateString("es-ES", {
        weekday: "long",
        day: "numeric",
        month: "long",
      })
    : "el día que tú elijas";

  return (
    <div className="pink-bg">
      <FloatingHearts count={16} />
      <ReelsChrome />

      <div className="card-invite fade-in" style={{ maxWidth: 400 }}>
        <h1
          className="font-serif-display"
          style={{ color: "#4a1d2e", fontSize: 22, lineHeight: 1.35, margin: "0 0 14px", fontWeight: 600 }}
        >
          menos mal que no dijiste que no.
          <br /> prepárate, paso por ti 🚗
        </h1>

        <p style={{ color: "#6b3a4d", fontSize: 13, lineHeight: 1.55, margin: "0 0 8px" }}>
          ya sé, ya sé... el plan original era ir a <b>Nueva York</b> a verte
          disfrutar el <b>Juego 6 de las Finales con los Knicks</b> 🏀. La vida
          dijo otra cosa y al final no se va a poder esta vez 😅.
        </p>
        <p style={{ color: "#6b3a4d", fontSize: 13, lineHeight: 1.55, margin: "0 0 8px" }}>
          pero sé que <b>NY</b> es tu lugar — y la idea sigue en pie. tú dime
          cuándo y nos vamos. mientras tanto, esta primera cita va por mi cuenta:
          <b> {prettyDate}</b>{time ? <>, a las <b>{time}</b></> : null}
          {vibe ? <>, con vibe de <b>{vibe}</b> 🍴</> : null}.
        </p>

        <p style={{ color: "#6b3a4d", fontSize: 11, fontStyle: "italic", margin: "14px 0 10px" }}>
          P.D. la gente normal manda un mensajito. Yo te hice una página entera,
          en mi hora del almuerzo, solo para ti. No es gran cosa.
        </p>

        <div style={{ display: "flex", justifyContent: "center", gap: 6, margin: "10px 0 18px", color: "#b8285f" }}>
          <Heart size={14} fill="#b8285f" strokeWidth={0} />
          <Heart size={14} fill="#b8285f" strokeWidth={0} />
          <Heart size={14} fill="#b8285f" strokeWidth={0} />
          <Heart size={14} fill="#b8285f" strokeWidth={0} />
          <Heart size={14} fill="#b8285f" strokeWidth={0} />
        </div>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "#f56300",
            color: "white",
            padding: "8px 16px",
            borderRadius: 999,
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          <span style={{ width: 16, height: 16, background: "white", borderRadius: 4, display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#f56300", fontWeight: 800, fontSize: 11 }}>♥</span>
          Hecho con amor
        </div>
      </div>
    </div>
  );
};

export default Letter;
