"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AnimatedHourglass from "./AnimatedHourglass";

const DEFAULT_FREEZE_TARGET = "2026-12-12T10:00:00+01:00";

function getRemainingTime(targetMs) {
  const diff = Math.max(0, targetMs - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    mins: String(mins).padStart(2, "0"),
    secs: String(secs).padStart(2, "0"),
  };
}

export default function Hero({
  submitHref = "/submit",
  countdownTarget = DEFAULT_FREEZE_TARGET,
  submissionsClosed = false,
}) {
  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    mins: "00",
    secs: "00",
  });
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const parsed = new Date(countdownTarget).getTime();
    const targetMs = Number.isNaN(parsed)
      ? new Date(DEFAULT_FREEZE_TARGET).getTime()
      : parsed;

    const update = () => setTimeLeft(getRemainingTime(targetMs));
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [countdownTarget]);

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setExpanded(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [expanded]);

  const units = [
    { label: "DAYS", value: timeLeft.days, numberColor: "text-white" },
    { label: "HOURS", value: timeLeft.hours, numberColor: "text-[#2568ff]" },
    { label: "MINS", value: timeLeft.mins, numberColor: "text-[#1945aa]" },
    { label: "SECS", value: timeLeft.secs, numberColor: "text-[#02153b]" },
  ];

  return (
    <section
      id="home"
      className="hero-stagger mx-auto flex min-h-[calc(100svh-69px)] w-full max-w-[1015px] flex-col items-center justify-center gap-7 px-6 py-8 sm:gap-[45px] md:min-h-[calc(100svh-106px)] md:py-12"
    >
      <div className="flex w-full flex-col items-center gap-[18px] text-center sm:gap-[30px]">
        <h1 className="text-[28px] font-bold leading-[45px] text-white sm:text-[52px] sm:leading-[60px] lg:text-[68px] lg:leading-[76px]">
          <span className="text-[#1ffafe]">Lock</span>{" "}
          <span className="bg-gradient-to-r from-[#2568ff] to-[#1ffafe] bg-clip-text text-transparent">
            IN
          </span>{" "}
          What{" "}
          <span className="relative inline-block">
            You Built
            <span
              aria-hidden="true"
              className="underline-draw absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-[#1ffafe] sm:-bottom-2 sm:h-[5px]"
            />
          </span>
        </h1>

        <p className="max-w-[260px] text-[12px] font-normal leading-relaxed text-white/95 sm:max-w-[760px] sm:text-[18px] lg:max-w-[1015px] lg:text-[20px]">
          The 3-day sprint is over—now make it count. Submit your final prototype
          and pitch before the countdown hits zero
        </p>
      </div>

      {submissionsClosed ? (
        <span
          aria-disabled="true"
          className="inline-flex cursor-not-allowed items-center justify-center rounded-[9px] border border-white/25 bg-white/10 px-[30px] py-[8px] text-[14px] font-bold text-white/65 sm:rounded-[15px] sm:py-[10px] sm:text-[18px]"
        >
          Submissions Closed
        </span>
      ) : (
        <Link
          href={submitHref}
          className="btn-border-loop btn-arrow-submit inline-flex items-center justify-center rounded-[9px] border border-[#02153b] bg-[#1ad0d4] px-[30px] py-[8px] text-[14px] font-bold text-[#02153b] transition hover:-translate-y-0.5 sm:rounded-[15px] sm:py-[10px] sm:text-[18px]"
        >
          <span aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-[inherit]">
            <span className="btn-fill" />
          </span>
          <span className="btn-content">
            <span>Submit your work</span>
            <span aria-hidden="true" className="btn-arrow">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 shrink-0 sm:h-5 sm:w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </span>
        </Link>
      )}

      <div
        role="button"
        tabIndex={0}
        aria-label="Expand Submission Freeze Countdown"
        onClick={() => setExpanded(true)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setExpanded(true);
          }
        }}
        className="w-full max-w-[330px] cursor-pointer rounded-[18px] border border-[#1ffafe] bg-[#d9d9d9]/20 px-4 py-6 backdrop-blur-md transition duration-300 hover:border-[#1ffafe] hover:shadow-[0_0_32px_rgba(31,250,254,0.25)] sm:max-w-[845px] sm:rounded-[30px] sm:border-2 sm:px-6 sm:pt-4 sm:pb-12"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <AnimatedHourglass className="h-[22px] w-auto sm:h-[30px]" />
            <span className="text-[12px] font-bold text-white sm:text-[20px]">
              Submission Freeze Countdown
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#1ffafe] sm:h-2 sm:w-2"
            />
            <span className="font-[family-name:var(--font-sarpanch)] text-[12px] font-bold text-[#1ffafe] sm:text-[20px]">
              Live
            </span>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-4 gap-2.5 sm:mt-12 sm:flex sm:items-center sm:justify-center sm:gap-[32px] md:gap-[50px]">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="flex flex-col items-center justify-center rounded-[10px] border border-[#1ffafe] bg-[#d9d9d9]/32 px-2 py-2 transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_24px_rgba(31,250,254,0.28)] sm:h-[132px] sm:w-[139px] sm:rounded-[20px] sm:border-2 sm:px-4 sm:py-4"
            >
              <span
                className={`text-[29px] font-bold leading-none tabular-nums sm:text-[56px] md:text-[64px] ${unit.numberColor}`}
              >
                {unit.value}
              </span>
              <span className="mt-1.5 text-[9px] font-bold tracking-wide text-white uppercase sm:mt-3 sm:text-[20px]">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Submission Freeze Countdown"
          onClick={() => setExpanded(false)}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[#02153b]/80 p-4 backdrop-blur-xl sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[1120px] rounded-[24px] border-2 border-[#1ffafe] bg-[#d9d9d9]/20 px-5 py-8 shadow-[0_0_60px_rgba(31,250,254,0.25)] backdrop-blur-2xl sm:rounded-[36px] sm:px-12 sm:py-12"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 sm:gap-3.5">
                <AnimatedHourglass
                  color="#E0FCFF"
                  className="h-[26px] w-auto sm:h-[38px]"
                />
                <span className="text-[16px] font-bold text-white sm:text-[28px]">
                  Submission Freeze Countdown
                </span>
              </div>

              <div className="flex items-center gap-4 sm:gap-6">
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 animate-pulse rounded-full bg-[#1ffafe] sm:h-3 sm:w-3"
                  />
                  <span className="font-[family-name:var(--font-sarpanch)] text-[14px] font-bold text-[#1ffafe] sm:text-[26px]">
                    Live
                  </span>
                </div>

                <button
                  type="button"
                  aria-label="Close countdown popup"
                  onClick={() => setExpanded(false)}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#1ffafe]/60 bg-[#02153b]/70 text-white transition hover:bg-[#1ffafe] hover:text-[#02153b] sm:h-11 sm:w-11"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 sm:h-5 sm:w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:mt-14 sm:grid-cols-4 sm:gap-8">
              {units.map((unit) => (
                <div
                  key={unit.label}
                  className="flex flex-col items-center justify-center rounded-[18px] border-2 border-[#1ffafe] bg-[#d9d9d9]/32 px-4 py-6 sm:h-[220px] sm:rounded-[28px] sm:px-6 sm:py-8"
                >
                  <span
                    className={`text-[48px] font-bold leading-none tabular-nums sm:text-[84px] md:text-[96px] ${unit.numberColor}`}
                  >
                    {unit.value}
                  </span>
                  <span className="mt-2 text-[12px] font-bold tracking-wider text-white uppercase sm:mt-4 sm:text-[24px]">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
