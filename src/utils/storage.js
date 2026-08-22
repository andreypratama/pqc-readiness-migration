import {
  createDefaultAssessmentState,
  migrateAssessmentState,
  withUpdatedMeta
} from "./assessment.js";

export const STORAGE_KEY = "pqc-central-assessment";

export function loadAssessment() {
  if (typeof localStorage === "undefined") {
    return createDefaultAssessmentState();
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createDefaultAssessmentState();
    }

    return migrateAssessmentState(JSON.parse(raw));
  } catch {
    return createDefaultAssessmentState();
  }
}

export function saveAssessment(state) {
  if (typeof localStorage === "undefined") {
    return;
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(withUpdatedMeta(state)));
}

export function clearAssessment() {
  if (typeof localStorage !== "undefined") {
    localStorage.removeItem(STORAGE_KEY);
  }
}
