import React, { useMemo } from "react";
import { Heart } from "lucide-react";

const FloatingHearts = ({ count = 14 }) => {
  const hearts = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 6,
        size: 10 + Math.random() * 14,
        duration: 5 + Math.random() * 4,
      })),
    [count]
  );
  return (
    <>
      {hearts.map((h, i) => (
        <Heart
          key={i}
          className="heart-float"
          fill="#b8285f"
          strokeWidth={0}
          style={{
            left: `${h.left}%`,
            bottom: 0,
            width: h.size,
            height: h.size,
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.duration}s`,
          }}
        />
      ))}
    </>
  );
};

export default FloatingHearts;
