"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Send, Loader2, CheckCircle2, AlertCircle, Mail } from "lucide-react";
import { contact } from "@/lib/content";
import { submitContact } from "@/app/contact/actions";
import {
  initialContactState,
  type ContactState,
} from "@/app/contact/state";

const Q = contact.questions;

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-lime px-6 py-3 font-display text-lg text-navy transition-transform hover:-translate-y-0.5 disabled:cursor-progress disabled:opacity-70"
    >
      {pending ? (
        <Loader2 className="size-5 animate-spin" aria-hidden="true" />
      ) : (
        <Send className="size-5" aria-hidden="true" />
      )}
      {pending ? "Sending…" : "Send it"}
    </button>
  );
}

const fieldClass = (invalid: boolean) =>
  `w-full rounded-xl border bg-navy-800/70 px-4 py-3 text-cream placeholder:text-cream/30 ${
    invalid ? "border-orange" : "border-cream/15 focus:border-sky"
  }`;

/** One numbered question block, so the form reads as a short questionnaire. */
function Question({
  n,
  htmlFor,
  label,
  children,
  error,
}: {
  n: number;
  htmlFor: string;
  label: string;
  children: React.ReactNode;
  error?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={htmlFor}
        className="flex items-baseline gap-2 font-display text-lg text-cream/90"
      >
        <span aria-hidden="true" className="text-sm text-lime">
          {n}.
        </span>
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className="text-sm text-orange">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm({
  emailConfigured,
}: {
  emailConfigured: boolean;
}) {
  const reduce = useReducedMotion();
  const [state, formAction] = useActionState<ContactState, FormData>(
    submitContact,
    initialContactState,
  );

  // Mirrored so the mailto fallback can compose a body from the answers.
  const [draft, setDraft] = useState({
    role: Q.role.options[0],
    name: "",
    email: "",
    message: "",
  });

  const mailtoHref = () => {
    const body = [
      `${Q.role.label}\n${draft.role}`,
      `${Q.name.label}\n${draft.name}`,
      `${Q.email.label}\n${draft.email}`,
      `${Q.message.label}\n${draft.message}`,
    ].join("\n\n");
    return `mailto:${contact.email}?subject=${encodeURIComponent(
      `Website enquiry from ${draft.name || "a visitor"}`,
    )}&body=${encodeURIComponent(body)}`;
  };

  if (state.ok) {
    return (
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0.001 : 0.3 }}
        className="flex items-start gap-3 rounded-2xl border border-lime/40 bg-navy-800/70 px-6 py-6"
        role="status"
      >
        <CheckCircle2
          className="mt-0.5 size-5 shrink-0 text-lime"
          aria-hidden="true"
        />
        <p className="text-cream/85">{state.message}</p>
      </motion.div>
    );
  }

  const err = state.errors ?? {};
  const v = state.values;

  return (
    <form action={formAction} className="flex max-w-xl flex-col gap-6" noValidate>
      {/* Honeypot: hidden from people, tempting to naive bots. */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="website">Leave this blank</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Question n={1} htmlFor="role" label={Q.role.label}>
        <select
          id="role"
          name="role"
          defaultValue={v?.role ?? Q.role.options[0]}
          onChange={(e) => setDraft((d) => ({ ...d, role: e.target.value }))}
          className={fieldClass(false)}
        >
          {Q.role.options.map((o) => (
            <option key={o} value={o} className="bg-navy-800">
              {o}
            </option>
          ))}
        </select>
      </Question>

      <Question n={2} htmlFor="name" label={Q.name.label} error={err.name}>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder={Q.name.placeholder}
          defaultValue={v?.name}
          onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
          aria-invalid={Boolean(err.name)}
          aria-describedby={err.name ? "name-error" : undefined}
          className={fieldClass(Boolean(err.name))}
        />
      </Question>

      <Question n={3} htmlFor="email" label={Q.email.label} error={err.email}>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder={Q.email.placeholder}
          defaultValue={v?.email}
          onChange={(e) => setDraft((d) => ({ ...d, email: e.target.value }))}
          aria-invalid={Boolean(err.email)}
          aria-describedby={err.email ? "email-error" : undefined}
          className={fieldClass(Boolean(err.email))}
        />
      </Question>

      <Question n={4} htmlFor="message" label={Q.message.label} error={err.message}>
        <textarea
          id="message"
          name="message"
          rows={6}
          placeholder={Q.message.placeholder}
          defaultValue={v?.message}
          onChange={(e) => setDraft((d) => ({ ...d, message: e.target.value }))}
          aria-invalid={Boolean(err.message)}
          aria-describedby={err.message ? "message-error" : undefined}
          className={fieldClass(Boolean(err.message))}
        />
      </Question>

      {emailConfigured ? (
        <SubmitButton />
      ) : (
        /**
         * With no delivery key configured, the answers are handed to the
         * visitor's mail client instead, prefilled. The form still works; it
         * just posts through email rather than through us.
         */
        <a
          href={mailtoHref()}
          className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-lime px-6 py-3 font-display text-lg text-navy transition-transform hover:-translate-y-0.5"
        >
          <Mail className="size-5" aria-hidden="true" />
          Send it
        </a>
      )}

      <div aria-live="polite" className="min-h-6">
        <AnimatePresence>
          {state.message && !state.ok ? (
            <motion.p
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-start gap-2 text-sm text-orange"
            >
              <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {state.message}
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>

      <p className="text-sm text-cream/50">
        Prefer plain email? Write to{" "}
        <a
          href={`mailto:${contact.email}`}
          className="text-lime underline underline-offset-4"
        >
          {contact.email}
        </a>
        .
      </p>
    </form>
  );
}
