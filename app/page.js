import { Suspense } from "react";
import { connection } from "next/server";
import Navbar from "@/components/navbar/page";
import Hero from "@/components/hero/page";
import Footer from "@/components/footer/page";
import HomeLiveShell from "@/components/home/HomeLiveShell";
import { getSubmissionConfig } from "@/lib/submission-config";

async function HomeContent() {
  await connection();
  const config = await getSubmissionConfig();

  return (
    <HomeLiveShell
      initialCountdownTarget={config.countdownTarget}
      initialSubmissionsClosed={config.submissionsClosed}
    />
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Suspense
        fallback={
          <>
            <Navbar />
            <main className="flex-1">
              <Hero />
            </main>
            <Footer />
          </>
        }
      >
        <HomeContent />
      </Suspense>
    </div>
  );
}
