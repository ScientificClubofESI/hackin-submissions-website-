import Image from "next/image";
import { FiMapPin, FiMail, FiCalendar } from "react-icons/fi";
import { FaInstagram, FaFacebookSquare, FaLinkedin, FaYoutube, FaTwitter } from "react-icons/fa";
import NavbarLogo from "@/components/navbar/NavbarLogo";
import ScrollReveal from "@/components/scroll-reveal/ScrollReveal";
import Magnetic from "@/components/magnetic/Magnetic";

const socials  = [
  { name: "Instagram", Icon: FaInstagram, href: "https://www.instagram.com/cse.club" },
  { name: "Facebook", Icon: FaFacebookSquare , href: "https://web.facebook.com/club.scientifique.esi" },
  { name: "LinkedIn", Icon: FaLinkedin, href: "https://www.linkedin.com/company/cse-club/posts/" },
  { name: "YouTube", Icon: FaYoutube, href: "https://www.youtube.com/@ClubScientifiqueESI-CSE" },
  { name: "X", Icon: FaTwitter, href: "https://x.com/CSESI_Club" },
];

const details = [
  { Icon: FiMapPin, text: "ESI - Ecole Nationale Supérieure d’Informatique" },
  { Icon: FiMail, text: "cse@esi.dz", href: "mailto:cse@esi.dz" },
  { Icon: FiCalendar, text: "10-12 December, 2026" },
];

export default function Footer({
  submitHref = "/submit",
  submissionsClosed = false,
}) {
  return (
    <footer className="w-full font-['Satoshi',system-ui,sans-serif] text-white">
      <div className="mx-auto grid max-w-[1440px] justify-items-center gap-10 px-6 py-12 text-center lg:min-h-[396px] lg:grid-cols-[1fr_1fr_285px] lg:items-start lg:justify-items-start lg:gap-8 lg:py-0 lg:pl-16 lg:pr-[50px] lg:text-left xl:grid-cols-[473px_1fr_285px] xl:gap-0 xl:pl-[104px]">
        <ScrollReveal className="flex flex-col items-center lg:items-start lg:pt-12">
          <div aria-label="HackIN">
            <NavbarLogo className="h-auto w-[270px] drop-shadow-[0_0_24px_rgba(0,229,250,0.6)]" />
          </div>
          <Image
            src="/CSE LOGO.svg"
            alt="Club Scientifique de l'ESI"
            width={225}
            height={85}
            className="mt-11 h-auto w-[225px] lg:ml-[30px]"
          />
          <ul className="mt-9 flex gap-3 lg:ml-[28px]">
            {socials.map(({ name, href, Icon }, idx) => (
              <li
                key={href}
                style={{ transitionDelay: `${idx * 45}ms` }}
              >
                <a
                  href={href}
                  aria-label={name}
                  className="block rounded-full p-2 text-[#00f5ff] transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:scale-110 hover:bg-white/10 hover:text-white"
                >
                  <Icon className="h-7 w-7 sm:h-8 sm:w-8" />
                </a>
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <ScrollReveal delay={120} className="hidden lg:block lg:pt-[108px]">
          <h3 className="text-xl font-bold text-[#00f5ff]">Details</h3>
          <ul className="mt-5 space-y-5 text-[15px] text-[#04153a]">
            {details.map(({ Icon, text, href }) => (
              <li key={text} className="flex items-center gap-3">
                <Icon className="h-5 w-5 shrink-0 text-[#00f5ff]" />
                {href ? (
                  <a href={href} className="hover:underline">{text}</a>
                ) : (
                  <span>{text}</span>
                )}
              </li>
            ))}
          </ul>
        </ScrollReveal>
        <ScrollReveal
          delay={240}
          className="hidden h-[226px] w-full max-w-[285px] flex-col items-center justify-between rounded-2xl border border-[#00f5ff]/60 bg-white/30 p-9 text-center backdrop-blur-md lg:mt-[66px] lg:flex"
        >
          <h3 className="text-2xl font-bold leading-8 [text-shadow:0_0_8px_rgba(255,255,255,0.5)]">
            <span className="text-[#04153a] [text-shadow:none]">Lock IN</span> what
            <br />
            you built
          </h3>
          {submissionsClosed ? (
            <span
              aria-disabled="true"
              className="w-full cursor-not-allowed rounded-2xl border border-white/25 bg-white/10 py-3 text-base font-bold text-white/65"
            >
              Submissions Closed
            </span>
          ) : (
            <Magnetic className="w-full">
              <a
                href={submitHref}
                className="btn-border-loop btn-arrow-submit inline-flex w-full items-center justify-center rounded-2xl border border-[#00f5ff] bg-[#02143a] py-3 text-lg font-bold text-[#00f5ff] transition"
              >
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
              </a>
            </Magnetic>
          )}
        </ScrollReveal>
      </div>
    </footer>
  );
}