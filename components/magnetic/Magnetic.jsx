"use client";

import { useRef, useState } from "react";

export default function Magnetic({
  children,
  className = "inline-block",
  strength = 14,
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2 * strength;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2 * strength;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      <div
        style={{
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
          transition:
            offset.x === 0 && offset.y === 0
              ? "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)"
              : "transform 0.14s ease-out",
        }}
      >
        {children}
      </div>
    </div>
  );
}
