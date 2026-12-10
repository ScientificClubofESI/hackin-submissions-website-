"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/navbar/page";
import Hero from "@/components/hero/page";
import Footer from "@/components/footer/page";

const POLL_INTERVAL_MS = 5000;

export default function HomeLiveShell({
  initialCountdownTarget,
  initialSubmissionsClosed = false,
}) {
  const [config, setConfig] = useState({
    countdownTarget: initialCountdownTarget,
    submissionsClosed: initialSubmissionsClosed,
  });

  useEffect(() => {
    let active = true;

    const refreshConfig = async () => {
      try {
        const res = await fetch("/api/config", { cache: "no-store" });
        if (!res.ok) return;
        const next = await res.json();
        if (!active) return;

        setConfig((prev) => {
          if (
            prev.countdownTarget === next.countdownTarget &&
            prev.submissionsClosed === next.submissionsClosed
          ) {
            return prev;
          }
          return {
            countdownTarget: next.countdownTarget,
            submissionsClosed: Boolean(next.submissionsClosed),
          };
        });
      } catch {
        // Ignore transient network errors during background polling.
      }
    };

    const intervalId = setInterval(refreshConfig, POLL_INTERVAL_MS);
    const onVisibilityOrFocus = () => {
      if (document.visibilityState === "visible") {
        refreshConfig();
      }
    };

    window.addEventListener("focus", onVisibilityOrFocus);
    document.addEventListener("visibilitychange", onVisibilityOrFocus);

    return () => {
      active = false;
      clearInterval(intervalId);
      window.removeEventListener("focus", onVisibilityOrFocus);
      document.removeEventListener("visibilitychange", onVisibilityOrFocus);
    };
  }, []);

  return (
    <>
      <Navbar submissionsClosed={config.submissionsClosed} />
      <main className="flex-1">
        <Hero
          countdownTarget={config.countdownTarget}
          submissionsClosed={config.submissionsClosed}
        />
      </main>
      <Footer submissionsClosed={config.submissionsClosed} />
    </>
  );
}
