import { Suspense } from "react";
import { connection } from "next/server";
import SubmissionForm from "@/components/submission form/page";
import { getSubmissionConfig } from "@/lib/submission-config";

async function SubmitContent() {
  await connection();
  const config = await getSubmissionConfig();
  return (
    <SubmissionForm
      key={crypto.randomUUID()}
      submissionsClosed={config.submissionsClosed}
    />
  );
}

export default function SubmitPage() {
  return (
    <Suspense fallback={<SubmissionForm />}>
      <SubmitContent />
    </Suspense>
  );
}
