"use server";

import { contact, site } from "@/lib/content";

export interface ContactState {
  ok: boolean;
  message?: string;
  /** Field-level errors, keyed by input name. */
  errors?: Partial<Record<"name" | "email" | "message", string>>;
  /** Echoed back so a failed submit doesn't wipe what was typed. */
  values?: { role: string; name: string; email: string; message: string };
}

export const initialContactState: ContactState = { ok: false };

const MAX = { name: 100, email: 200, message: 4000 };

/**
 * Deliberately hand-rolled rather than pulling in a validation library — three
 * fields don't justify the dependency. Not an RFC-complete email check; it
 * catches typos, and the real test is whether the reply lands.
 */
function validate(values: ContactState["values"]) {
  const errors: NonNullable<ContactState["errors"]> = {};
  if (!values) return errors;

  if (!values.name.trim()) errors.name = "Please tell us your name.";
  else if (values.name.length > MAX.name) errors.name = "That name is too long.";

  if (!values.email.trim()) errors.email = "We need an email to reply to.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "That doesn't look like an email address.";
  else if (values.email.length > MAX.email)
    errors.email = "That email is too long.";

  if (!values.message.trim()) errors.message = "Please write us a message.";
  else if (values.message.trim().length < 10)
    errors.message = "A little more detail would help us reply properly.";
  else if (values.message.length > MAX.message)
    errors.message = "That message is too long — please trim it a little.";

  return errors;
}

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: a field hidden from people but not from naive bots. Silently
  // succeed rather than reporting a block, so there's nothing to tune against.
  if (formData.get("website")) return { ok: true, message: "Thanks — we'll be in touch." };

  const values = {
    role: String(formData.get("role") ?? ""),
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  const errors = validate(values);
  if (Object.keys(errors).length) {
    return { ok: false, errors, values, message: "Please check the fields above." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? contact.email;

  // No key configured — the form UI already shows the mailto fallback, but a
  // direct POST can still land here. Say so plainly instead of pretending.
  if (!apiKey) {
    return {
      ok: false,
      values,
      message: `Email delivery isn't configured yet. Please write to ${contact.email} directly.`,
    };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `${site.name} website <onboarding@resend.dev>`,
        to: [to],
        reply_to: values.email,
        subject: `New message from ${values.name} via ${site.name}`,
        text: [
          `Name: ${values.name}`,
          `Email: ${values.email}`,
          "",
          values.message,
        ].join("\n"),
      }),
    });

    if (!res.ok) {
      const detail = await res.text();
      console.error("Resend rejected the message:", res.status, detail);
      return {
        ok: false,
        values,
        message: `We couldn't send that just now. Please email ${contact.email} instead.`,
      };
    }

    return {
      ok: true,
      message: "Thanks — your message is on its way. We'll reply by email.",
    };
  } catch (err) {
    console.error("Contact form delivery failed:", err);
    return {
      ok: false,
      values,
      message: `We couldn't send that just now. Please email ${contact.email} instead.`,
    };
  }
}
