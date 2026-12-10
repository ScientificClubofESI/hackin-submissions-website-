"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Outfit } from "next/font/google";

const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"] });

const fields = [
  { name: "team", label: "Team name", type: "text", placeholder: "e.g. Team Malek21" },
  { name: "figma", label: "Figma project link", type: "url", placeholder: "https://www.figma.com/design/..." },
  { name: "github", label: "GitHub repository link", type: "url", placeholder: "https://github.com/username/project" },
];

const COLORS = ["#1EFAFF", "#ff4d8d", "#ffd93d", "#4dff88", "#ff9f43", "#ffffff"];

function makeConfetti(count = 70) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 1.2,
    duration: 2 + Math.random() * 1.6,
    dx: Math.round((Math.random() - 0.5) * 160),
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    w: 4 + Math.random() * 4,
    h: 8 + Math.random() * 8,
  }));
}

function Logo({ className = "" }) {
  // File lives in /public/logo.svg
  return (
    <Image src="/logo.png" alt="HackIn" width={300} height={80} priority className={`h-auto ${className}`} />
  );
}

export default function SubmissionForm() {
  const [values, setValues] = useState({ team: "", figma: "", github: "" });
  // "form" -> "confetti" -> "loading" -> "done"
  const [phase, setPhase] = useState("form");
  const [pieces, setPieces] = useState([]);

  const handleChange = (e) =>
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    // TODO: await fetch("/api/submit", { method: "POST", body: JSON.stringify(values) });
    setPieces(makeConfetti());
    setPhase("confetti");
  };

  useEffect(() => {
    let t;
    if (phase === "confetti") t = setTimeout(() => setPhase("loading"), 3200);
    if (phase === "loading") t = setTimeout(() => setPhase("done"), 2200);
    return () => clearTimeout(t);
  }, [phase]);

  return (
    <section
      className={`${outfit.className} relative min-h-svh overflow-hidden text-white antialiased
        bg-[#0f5fc0] bg-[url('/04-a.png')] bg-cover bg-center bg-no-repeat`}
    >
      <style>{`
        @keyframes hk-fall {
          0%   { transform: translate3d(0,-10vh,0) rotate(0deg); opacity: 1; }
          100% { transform: translate3d(var(--dx),110vh,0) rotate(720deg); opacity: 1; }
        }
        @keyframes hk-grow { from { width: 0 } to { width: 100% } }
        @keyframes hk-pop {
          from { opacity: 0; transform: scale(.95) translateY(8px) }
          to   { opacity: 1; transform: none }
        }
      `}</style>

      {/* 1) FORM */}
      {phase === "form" && (
        <div className="mx-auto flex min-h-screen max-w-3xl flex-col items-center px-5 py-10 sm:py-14">
          <Logo className="mb-8 w-44 sm:mb-10 sm:w-52" />

          <form
            onSubmit={handleSubmit}
            className="w-full max-w-sm rounded-3xl border border-cyan-300/60 bg-white/10 px-5 py-8 shadow-xl backdrop-blur-xl sm:max-w-none sm:px-10"
          >
            <h2 className="text-center text-xl font-medium sm:text-3xl">
              submit your <span className="text-[#1EFAFF]">project</span> here
            </h2>
            <p className="mt-2 text-center text-[10px] text-white/40 sm:text-xs">
              Almost finished! Add your team details and share the links of your work
            </p>

            <div className="mt-8 space-y-6">
              {fields.map((f) => (
                <div key={f.name}>
                  <label htmlFor={f.name} className="mb-2 flex items-center gap-2 text-sm font-semibold">
                    <span className="h-1 w-1 rounded-full bg-white" />
                    {f.label} <span className="text-red-400">*</span>
                  </label>
                  <input
                    id={f.name}
                    name={f.name}
                    type={f.type}
                    required
                    value={values[f.name]}
                    onChange={handleChange}
                    placeholder={f.placeholder}
                    className="w-full rounded-lg bg-white/30 px-4 py-2.5 text-sm text-white placeholder-white/50 outline-none ring-1 ring-transparent transition focus:bg-white/40 focus:ring-[#1EFAFF]"
                  />
                </div>
              ))}
            </div>

            <div className="mt-10 flex justify-center">
              <button
                type="submit"
                className="w-full rounded-lg border border-[#0a2a7a] bg-[#1EFAFF] px-10 py-2.5 text-sm font-medium text-black transition hover:brightness-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto sm:py-2"
              >
                Submit your work
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 2) CONFETTI */}
      {phase === "confetti" && (
        <div className="pointer-events-none fixed inset-0 overflow-hidden motion-reduce:hidden" aria-hidden="true">
          {pieces.map((p) => (
            <span
              key={p.id}
              className="absolute top-0 block rounded-[1px]"
              style={{
                left: `${p.left}%`,
                width: p.w,
                height: p.h,
                background: p.color,
                "--dx": `${p.dx}px`,
                animation: `hk-fall ${p.duration}s ${p.delay}s linear both`,
              }}
            />
          ))}
        </div>
      )}

      {/* 3) LOADING BAR */}
      {phase === "loading" && (
        <div className="flex min-h-screen items-center justify-center px-6">
          <div
            className="h-1.5 w-full max-w-md overflow-hidden rounded-full bg-white/20"
            role="progressbar"
            aria-label="Submitting your project"
          >
            <div
              className="h-full rounded-full bg-[linear-gradient(90deg,#1EEBF1,#22B1FF,#1476D1,#0539A1)]"
              style={{ animation: "hk-grow 2s ease-in-out forwards" }}
            />
          </div>
        </div>
      )}

      {/* 4) SUBMISSION COMPLETED */}
      {phase === "done" && (
        <div className="relative min-h-svh">
          <Logo className="absolute left-5 top-6 w-28 sm:left-12 sm:top-10 sm:w-36 lg:w-44" />

          <div className="flex min-h-svh items-center justify-center px-5">
            <div
              className="w-full max-w-md rounded-2xl border border-cyan-300/60 bg-white/10 px-6 py-10 shadow-xl backdrop-blur-xl sm:w-[60vw] sm:max-w-4xl sm:px-14 sm:py-14"
              style={{ animation: "hk-pop .5s ease-out both" }}
              role="status"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1EFAFF] sm:h-11 sm:w-11">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-6 sm:w-6" fill="none" stroke="#2f5f8f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <h2 className="text-2xl font-medium sm:text-4xl lg:text-5xl">
                  Submission <span className="text-[#1EFAFF]">Completed!</span>
                </h2>
              </div>

              <p className="mx-auto mt-8 max-w-xl text-center text-sm leading-relaxed text-white sm:mt-10 sm:text-base">
                <span className="text-[#1EFAFF]">Remember:</span> a great pitch tells a story.
                Start with the problem, show your solution, and finish with the impact it could make.
              </p>

              <div className="mt-10 flex justify-center sm:mt-14">
                <Link
                  href="/"
                  className="w-full rounded-lg border border-[#0a2a7a] bg-[#1EFAFF] px-10 py-2.5 text-center text-sm font-medium text-black transition hover:brightness-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-56"
                >
                  Back to home
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
