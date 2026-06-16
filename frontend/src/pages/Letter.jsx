import React from "react";
import FloatingHearts from "../components/FloatingHearts";
import { useDate } from "../context/DateContext";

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

      <div className="card-invite fade-in" style={{ maxWidth: 420 }}>
        <div style={{ textAlign: "center", fontSize: 42, marginBottom: 12 }}>💌</div>

        <h1
          className="font-serif-display"
          style={{ color: "#4a1d2e", fontSize: 22, lineHeight: 1.35, margin: "0 0 14px", fontWeight: 600, textAlign: "center" }}
        >
          menos mal que no dijiste que no.
        </h1>

        <p style={{ color: "#6b3a4d", fontSize: 13.5, lineHeight: 1.6, margin: "0 0 10px" }}>
          no sé qué mala suerte tenemos para que los <b>Knicks</b> ganaran en 5
          🏀. En el fondo quería que perdieran para poder ir contigo a
          <b> Nueva York</b> a verlos jugar el Juego 6 de las Finales… pero
          supongo que el universo no quería que fuéramos esta vez.
        </p>

        <p style={{ color: "#6b3a4d", fontSize: 13.5, lineHeight: 1.6, margin: "0 0 10px" }}>
          pero no importa, igual sé que te encanta <b>NY</b> y la idea sigue en
          pie. tú dime cuándo y nos vamos. esta primera cita queda fijada para
          <b> {prettyDate}</b>{time ? <>, paso por ti a las <b>{time}</b></> : null}
          {vibe ? <>, con vibe de <b>{vibe}</b></> : null}.
        </p>

        <p style={{ color: "#6b3a4d", fontSize: 11.5, fontStyle: "italic", margin: "16px 0 14px", textAlign: "center" }}>
          P.D. La gente normal manda un mensajito de texto aburrido. Yo preferí
          programarte una página entera solo para ti. No es la gran cosa.
        </p>

        <div style={{ textAlign: "center", fontSize: 22 }}>💌</div>
      </div>
    </div>
  );
};

export default Letter;
