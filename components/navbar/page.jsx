"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import NavbarLogo from "./NavbarLogo";
import styles from "./Navbar.module.css";
import Magnetic from "@/components/magnetic/Magnetic";

export default function Navbar({
  submitHref = "/submit",
  submissionsClosed = false,
  showSubmitButton = true,
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <Link href="/" className={styles.logo} aria-label="HackIN home">
        <NavbarLogo />
      </Link>

      {showSubmitButton &&
        (submissionsClosed ? (
          <span
            className={`${styles.button} ${styles.buttonClosed}`}
            aria-disabled="true"
          >
            Submissions Closed
          </span>
        ) : (
          <Magnetic>
            <Link href={submitHref} className={`${styles.button} btn-border-loop btn-arrow-submit`}>
              <span aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-[inherit]">
                <span className="btn-fill" />
              </span>
              <span className="btn-content">
                <span>Submit Work</span>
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
            </Link>
          </Magnetic>
        ))}
    </header>
  );
}
