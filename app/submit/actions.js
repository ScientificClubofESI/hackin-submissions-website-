"use server";

import { getMongoClient } from "@/lib/mongodb";
import { appendSubmissionToSheets } from "@/lib/google-sheets";
import { getSubmissionConfig } from "@/lib/submission-config";

function clean(value) {
  return typeof value === "string" ? value.trim() : "";
}

function normalizeLink(value) {
  const trimmed = clean(value);
  if (!trimmed) return "";

  const candidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    if (!parsed.hostname || !parsed.hostname.includes(".")) {
      return "";
    }
    return parsed.toString();
  } catch {
    return "";
  }
}

/**
 * Validates and persists a project submission to MongoDB and Google Sheets.
 */
export async function submitProject(formData) {
  const config = await getSubmissionConfig();
  if (config.submissionsClosed) {
    return {
      ok: false,
      error: "Submissions are currently closed.",
    };
  }

  const team = clean(formData?.team);
  const rawFigma = clean(formData?.figma);
  const rawGithub = clean(formData?.github);

  if (!team || !rawFigma || !rawGithub) {
    return {
      ok: false,
      error: "Please fill in all required fields before submitting.",
    };
  }

  const figma = normalizeLink(rawFigma);
  if (!figma) {
    return {
      ok: false,
      error: "Please enter a valid Figma link (e.g. figma.com/...).",
    };
  }

  const github = normalizeLink(rawGithub);
  if (!github) {
    return {
      ok: false,
      error: "Please enter a valid GitHub link (e.g. github.com/...).",
    };
  }

  const createdAt = new Date().toISOString();
  const record = {
    team,
    figma,
    github,
    createdAt,
  };

  try {
    const client = await getMongoClient();
    const dbName = process.env.MONGODB_DB || "hackin";
    const collectionName = process.env.MONGODB_COLLECTION || "submissions";
    await client.db(dbName).collection(collectionName).insertOne(record);
  } catch (err) {
    console.error("MongoDB insert failed:", err);
    return {
      ok: false,
      error: "Could not save your submission. Please try again.",
    };
  }

  try {
    const sheetsResult = await appendSubmissionToSheets(record);
    if (sheetsResult.skipped) {
      console.warn(sheetsResult.reason);
    }
  } catch (err) {
    console.error("Google Sheets append failed:", err);
    return {
      ok: false,
      error:
        "Saved to database, but failed to update Google Sheets. Check server logs.",
    };
  }

  return { ok: true };
}
