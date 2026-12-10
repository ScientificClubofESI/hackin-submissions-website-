"use client";

import { useEffect, useRef, useState } from "react";

const CHARS = "01_/#X";

function scrambleString(text, lockedCount = 0) {
  return text
    .split("")
    .map((ch, idx) => {
      if (ch === " ") return " ";
      if (idx < lockedCount) return ch;
      return CHARS[Math.floor(Math.random() * CHARS.length)];
    })
    .join("");
}

export default function ScrambleText({ text, className = "", onComplete }) {
  const [display, setDisplay] = useState(text);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onCompleteRef.current?.();
      return;
    }

    let frame = 0;
    const totalFrames = 16;
    const interval = setInterval(() => {
      frame += 1;
      const progress = frame / totalFrames;
      const lockedCount = frame <= 3 ? 0 : Math.floor(progress * text.length);

      setDisplay(scrambleString(text, lockedCount));

      if (frame >= totalFrames) {
        clearInterval(interval);
        setDisplay(text);
        onCompleteRef.current?.();
      }
    }, 42);

    return () => clearInterval(interval);
  }, [text]);

  return <span className={className}>{display}</span>;
}
