import { Suspense } from "react";
import { connection } from "next/server";
import Navbar from "@/components/navbar/page";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSubmissionConfig } from "@/lib/submission-config";
import AdminClient from "./AdminClient";

async function AdminContent() {
  await connection();
  const [authed, config] = await Promise.all([
    isAdminAuthenticated(),
    getSubmissionConfig(),
  ]);

  return <AdminClient isAuthenticated={authed} initialConfig={config} />;
}

export default function AdminPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar showSubmitButton={false} />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="flex min-h-[calc(100svh-106px)] items-center justify-center text-sm text-white/70">
              Loading admin console...
            </div>
          }
        >
          <AdminContent />
        </Suspense>
      </main>
    </div>
  );
}
