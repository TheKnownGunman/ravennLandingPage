"use client";

import { useMemo } from "react";

export default function StarField({ count = 80 }: { count?: number }) {
  const stars = useMemo(() => (
    Array.from({ length: count }, (_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 1.5 + 0.5,
      delay: `${Math.random() * 5}s`,
      duration: `${Math.random() * 4 + 3}s`,
      opacity: Math.random() * 0.5 + 0.2,
    }))
  ), [count]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-slate-300"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            opacity: star.opacity,
            animation: `pulse ${star.duration} ${star.delay} ease-in-out infinite alternate`,
          }}
        />
      ))}
    </div>
  );
}
