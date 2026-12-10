"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Outfit } from "next/font/google";
import { submitProject } from "@/app/submit/actions";
import NavbarLogo from "@/components/navbar/NavbarLogo";

const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"] });

const fields = [
  { name: "team", label: "Team name", type: "text", placeholder: "e.g. Team Malek21" },
  { name: "figma", label: "Figma project link", type: "text", inputMode: "url", placeholder: "figma.com/design/... or https://..." },
  { name: "github", label: "GitHub repository link", type: "text", inputMode: "url", placeholder: "github.com/username/project or https://..." },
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
  return (
    <Link href="/" aria-label="Back to home" className="inline-block">
      <NavbarLogo className={`h-auto ${className}`} />
    </Link>
  );
}

export default function SubmissionForm({ submissionsClosed = false }) {
  const [values, setValues] = useState({ team: "", figma: "", github: "" });
  const [phase, setPhase] = useState("form");
  const [orbOrigin, setOrbOrigin] = useState(null);
  const [orbCentered, setOrbCentered] = useState(false);
  const [pieces, setPieces] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const submitBtnRef = useRef(null);

  const handleChange = (e) => {
    setError("");
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting || phase !== "form") return;

    setSubmitting(true);
    setError("");

    try {
      const result = await submitProject(values);
      if (!result?.ok) {
        setError(result?.error || "Could not submit your project. Please try again.");
        return;
      }

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setPieces(makeConfetti());
        setPhase("done");
        return;
      }

      const rect = submitBtnRef.current?.getBoundingClientRect();
      setOrbOrigin(
        rect
          ? {
              x: rect.left + rect.width / 2,
              y: rect.top + rect.height / 2,
              w: rect.width,
              h: rect.height,
            }
          : { x: window.innerWidth / 2, y: window.innerHeight / 2, w: 44, h: 44 }
      );
      setOrbCentered(false);
      setPhase("orb");
    } catch {
      setError("Network error while submitting. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    if (phase !== "orb") return;

    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setOrbCentered(true));
    });

    const t = setTimeout(() => {
      setPieces(makeConfetti());
      setPhase("done");
    }, 520);

    return () => {
      cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
      clearTimeout(t);
    };
  }, [phase]);

  useEffect(() => {
    if (pieces.length === 0) return;
    const t = setTimeout(() => setPieces([]), 3800);
    return () => clearTimeout(t);
  }, [pieces]);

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

      {submissionsClosed && (
        <div className="mx-auto flex min-h-svh max-w-2xl flex-col items-center justify-center px-5 py-10">
          <Logo className="mb-8 w-44 sm:mb-10 sm:w-52" />
          <div className="w-full rounded-3xl border border-cyan-300/60 bg-white/10 px-6 py-10 text-center shadow-xl backdrop-blur-xl sm:px-12">
            <h2 className="text-2xl font-medium sm:text-3xl">
              Submissions <span className="text-[#1EFAFF]">Closed</span>
            </h2>
            <p className="mt-3 text-sm text-white/75 sm:text-base">
              Project submissions are currently closed. Check back with the
              organizers if you need assistance.
            </p>
            <div className="mt-8 flex justify-center">
              <Link
                href="/"
                className="rounded-lg border border-[#0a2a7a] bg-[#1EFAFF] px-10 py-2.5 text-sm font-medium text-black transition hover:brightness-95"
              >
                Back to home
              </Link>
            </div>
          </div>
        </div>
      )}

      {!submissionsClosed && phase === "form" && (
        <div className="mx-auto flex min-h-screen max-w-3xl flex-col items-center px-5 pt-16 pb-10 sm:pt-24 sm:pb-14">
          <Logo className="mb-10 w-44 sm:mb-12 sm:w-52" />

          <form
            onSubmit={handleSubmit}
            className="relative w-full max-w-sm rounded-3xl border border-cyan-300/60 bg-white/10 px-5 py-8 shadow-xl backdrop-blur-xl transition sm:max-w-none sm:px-10"
          >
            <h2 className="text-center text-xl font-medium sm:text-3xl">
              submit your <span className="text-[#1EFAFF]">project</span> here
            </h2>
            <p className="mt-2 text-center text-[10px] text-white/40 sm:text-xs">
              Almost finished! Add your team details and share the links of your work
            </p>

            <div className="form-stagger mt-8 space-y-6">
              {fields.map((f) => (
                <div key={f.name} className="group">
                  <label htmlFor={f.name} className="mb-2 flex items-center gap-2 text-sm font-semibold transition-colors group-focus-within:text-[#1EFAFF]">
                    <span className="h-1 w-1 rounded-full bg-white transition-all duration-300 group-focus-within:scale-150 group-focus-within:bg-[#1EFAFF] group-focus-within:shadow-[0_0_8px_#1EFAFF]" />
                    {f.label} <span className="text-red-400">*</span>
                  </label>
                  <input
                    id={f.name}
                    name={f.name}
                    type={f.type}
                    inputMode={f.inputMode}
                    required
                    value={values[f.name]}
                    onChange={handleChange}
                    placeholder={f.placeholder}
                    className="w-full rounded-lg bg-white/30 px-4 py-2.5 text-sm text-white placeholder-white/50 outline-none ring-1 ring-transparent transition focus:bg-white/40 focus:ring-[#1EFAFF]"
                  />
                </div>
              ))}
            </div>

            {error && (
              <p
                role="alert"
                className="mt-6 rounded-xl border border-red-400/50 bg-red-500/20 px-4 py-2.5 text-center text-xs text-red-200 sm:text-sm"
              >
                {error}
              </p>
            )}

            <div className="mt-10 flex w-full flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/"
                className="btn-border-loop btn-arrow-return w-full rounded-lg border border-white/30 bg-white/10 px-8 py-2.5 text-center text-sm font-medium text-white transition hover:border-[#1EFAFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto sm:py-2"
              >
                <span aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-[inherit]">
                  <span className="btn-fill" />
                </span>
                <span className="btn-content">
                  <span aria-hidden="true" className="btn-arrow">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                  </span>
                  <span>Return</span>
                </span>
              </Link>
              <button
                ref={submitBtnRef}
                type="submit"
                disabled={submitting}
                className="btn-border-loop btn-arrow-submit w-full cursor-pointer rounded-lg border border-[#0a2a7a] bg-[#1EFAFF] px-8 py-2.5 text-sm font-medium text-black transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:py-2"
              >
                <span aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-[inherit]">
                  <span className="btn-fill" />
                </span>
                <span className="btn-content">
                  <span>{submitting ? "Submitting..." : "Submit your work"}</span>
                  <span aria-hidden="true" className="btn-arrow">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4 shrink-0"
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
              </button>
            </div>
          </form>
        </div>
      )}

      {phase === "orb" && orbOrigin && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50"
        >
          <span
            className="fixed -translate-x-1/2 -translate-y-1/2 bg-[#1EFAFF] shadow-[0_0_28px_rgba(30,250,255,0.75)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              left: orbCentered ? "50%" : `${orbOrigin.x}px`,
              top: orbCentered ? "50%" : `${orbOrigin.y}px`,
              width: orbCentered ? "44px" : `${orbOrigin.w}px`,
              height: orbCentered ? "44px" : `${orbOrigin.h}px`,
              borderRadius: orbCentered ? "9999px" : "8px",
            }}
          />
        </div>
      )}

      {pieces.length > 0 && (
        <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden motion-reduce:hidden" aria-hidden="true">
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

      {phase === "done" && (
        <div className="relative min-h-svh">
          <Logo className="absolute left-5 top-6 w-28 sm:left-12 sm:top-10 sm:w-36 lg:w-44" />

          <div className="flex min-h-svh items-center justify-center px-5">
            <div
              className="popup-circle-expand w-full max-w-md rounded-2xl border border-cyan-300/60 bg-white/10 px-6 py-10 shadow-xl backdrop-blur-xl sm:w-[60vw] sm:max-w-4xl sm:px-14 sm:py-14"
              role="status"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1EFAFF] sm:h-11 sm:w-11">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-6 sm:w-6" fill="none" stroke="#2f5f8f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path pathLength="1" className="checkmark-draw" d="M5 12.5l4.5 4.5L19 7.5" />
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
                  onClick={() => {
                    setValues({ team: "", figma: "", github: "" });
                    setError("");
                    setPhase("form");
                  }}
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
