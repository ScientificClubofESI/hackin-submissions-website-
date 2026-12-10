import { Plus_Jakarta_Sans, Sarpanch } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const sarpanch = Sarpanch({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-sarpanch",
  display: "swap",
});

export const metadata = {
  title: "HackIN - Submit Your Work",
  description: "Submit your final HackIN prototype and pitch before the countdown hits zero.",
};

const background = [
  "radial-gradient(ellipse 34% 48% at 69% 104%, #00e5fa 0%, rgba(0,229,250,0.75) 35%, transparent 100%)",
  "radial-gradient(ellipse 55% 75% at 45% 105%, #0a9cf5 0%, transparent 100%)",
  "radial-gradient(ellipse 40% 80% at 47% 0%, #3f6cc4 0%, transparent 100%)",
  "linear-gradient(90deg, #02546f 0%, #045580 15%, #2c62ae 40%, #4256b4 68%, #4443a3 100%)",
].join(", ");

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${sarpanch.variable}`}>
      <body className="relative isolate min-h-screen font-[family-name:var(--font-jakarta)] antialiased">
        <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden" style={{ background }}>
          <div className="ambient-orb-a absolute -top-24 left-[12%] h-[360px] w-[360px] rounded-full bg-[#1ffafe]/18 blur-[110px]" />
          <div className="ambient-orb-b absolute -bottom-28 right-[10%] h-[420px] w-[420px] rounded-full bg-[#2568ff]/28 blur-[130px]" />
        </div>
        {children}
      </body>
    </html>
  );
}
