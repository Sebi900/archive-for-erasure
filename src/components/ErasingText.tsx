"use client";
import { useEffect, useMemo, useRef, useState } from "react";

export default function ErasingText({
  text,
  mode = "letters", // "letters" | "words"
  speed = 300, // ms between decay ticks
}: {
  text: string;
  mode?: "letters" | "words";
  speed?: number;
}) {
  const tokens = useMemo(
    () => (mode === "words" ? text.split(/(\s+)/) : [...text]),
    [text, mode]
  );
  const [opacities, setOpacities] = useState<number[]>([]);
  const timer = useRef<any>(null);

  useEffect(() => {
    setOpacities(Array(tokens.length).fill(1));
    clearInterval(timer.current);
    timer.current = setInterval(() => {
      setOpacities((prev) => {
        const i = Math.floor(Math.random() * prev.length);
        if (prev[i] <= 0) return prev;
        const next = prev.slice();
        next[i] = Math.max(0, prev[i] - 0.25);
        return next;
      });
    }, speed);
    return () => clearInterval(timer.current);
  }, [tokens.length, speed]);

  return (
    <div className="leading-7">
      {tokens.map((t, i) => (
        <span
          key={i}
          style={{ opacity: opacities[i], transition: "opacity 300ms" }}
        >
          {t}
        </span>
      ))}
    </div>
  );
}
