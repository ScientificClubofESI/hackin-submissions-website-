import { getMongoClient } from "@/lib/mongodb";

export const DEFAULT_COUNTDOWN_TARGET = "2026-12-12T10:00:00+01:00";

const CONFIG_DOC_ID = "submission_config";

/**
 * Reads submission settings (countdown target & open/closed status) from MongoDB,
 * falling back to defaults if the database is not yet configured.
 */
export async function getSubmissionConfig() {
  const fallback = {
    countdownTarget: DEFAULT_COUNTDOWN_TARGET,
    submissionsClosed: false,
  };

  if (!process.env.MONGODB_URI) {
    return fallback;
  }

  try {
    const client = await getMongoClient();
    const dbName = process.env.MONGODB_DB || "hackin";
    const doc = await client
      .db(dbName)
      .collection("settings")
      .findOne({ _id: CONFIG_DOC_ID });

    if (!doc) {
      return fallback;
    }

    return {
      countdownTarget:
        typeof doc.countdownTarget === "string" && doc.countdownTarget
          ? doc.countdownTarget
          : fallback.countdownTarget,
      submissionsClosed: Boolean(doc.submissionsClosed),
    };
  } catch (err) {
    console.error("Failed to read submission config from MongoDB:", err);
    return fallback;
  }
}

/**
 * Persists submission settings to MongoDB.
 */
export async function updateSubmissionConfig({
  countdownTarget,
  submissionsClosed,
}) {
  const client = await getMongoClient();
  const dbName = process.env.MONGODB_DB || "hackin";
  const updatedAt = new Date().toISOString();

  await client
    .db(dbName)
    .collection("settings")
    .updateOne(
      { _id: CONFIG_DOC_ID },
      {
        $set: {
          countdownTarget,
          submissionsClosed: Boolean(submissionsClosed),
          updatedAt,
        },
      },
      { upsert: true }
    );

  return {
    countdownTarget,
    submissionsClosed: Boolean(submissionsClosed),
    updatedAt,
  };
}
