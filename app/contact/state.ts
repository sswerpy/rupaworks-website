/**
 * Plain types + constants for the contact form. Kept out of `actions.ts`
 * because a `"use server"` file may only export async functions (Next 16
 * enforces this — a non-function export throws at module evaluation).
 */

export interface ContactState {
  ok: boolean;
  message?: string;
  /** Field-level errors, keyed by input name. */
  errors?: Partial<Record<"name" | "email" | "message", string>>;
  /** Echoed back so a failed submit doesn't wipe what was typed. */
  values?: { role: string; name: string; email: string; message: string };
}

export const initialContactState: ContactState = { ok: false };
