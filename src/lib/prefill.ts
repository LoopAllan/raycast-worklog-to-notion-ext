import { ACTIONS } from "./actions";

export interface Prefill {
  timeStart?: string;
  timeEnd?: string;
  action?: string;
  ticket?: string;
  description?: string;
}

const PREFILL_FIELDS = ["timeStart", "timeEnd", "action", "ticket", "description"] as const;

/**
 * Reads form values passed in through a deeplink's launchContext. The context is
 * untrusted input, so only known string fields survive; an action outside the
 * list is dropped because the dropdown could not show it anyway.
 */
export function parsePrefill(context: unknown): Prefill {
  if (typeof context !== "object" || context === null || Array.isArray(context)) {
    return {};
  }
  const source = context as Record<string, unknown>;
  const prefill: Prefill = {};
  for (const field of PREFILL_FIELDS) {
    const value = source[field];
    if (typeof value === "string") {
      prefill[field] = value;
    }
  }
  if (prefill.action !== undefined && !(ACTIONS as readonly string[]).includes(prefill.action)) {
    delete prefill.action;
  }
  return prefill;
}
