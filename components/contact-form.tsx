"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import {
  submitContact,
  initialContactState,
  type ContactState,
} from "@/app/contact/actions";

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
      {pending ? "Sending…" : "Send message"}
    </button>
  );
}

const fieldClass = (invalid: boolean) =>
  `w-full rounded-xl border bg-navy-800/70 px-4 py-3 text-cream placeholder:text-cream/30 ${
    invalid ? "border-orange" : "border-cream/15 focus:border-sky"
  }`;

export function ContactForm({ fallbackEmail }: { fallbackEmail: string }) {
  const reduce = useReducedMotion();
  const [state, formAction] = useActionState<ContactState, FormData>(
    submitContact,
    initialContactState,
  );

  if (state.ok) {
    return (
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0.001 : 0.3 }}
        className="flex items-start gap-3 rounded-2xl border border-lime/40 bg-navy-800/70 px-6 py-6"
        role="status"
      >
        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-lime" aria-hidden="true" />
        <p className="text-cream/85">{state.message}</p>
      </motion.div>
    );
  }

  const err = state.errors ?? {};
  const v = state.values;

  return (
    <form action={formAction} className="flex max-w-xl flex-col gap-5" noValidate>
      {/* Honeypot — hidden from people, tempting to naive bots. */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="website">Leave this blank</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="font-display text-lg text-cream/90">
          Your name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          defaultValue={v?.name}
          aria-invalid={Boolean(err.name)}
          aria-describedby={err.name ? "name-error" : undefined}
          className={fieldClass(Boolean(err.name))}
        />
        {err.name ? (
          <p id="name-error" className="text-sm text-orange">
            {err.name}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="font-display text-lg text-cream/90">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={v?.email}
          aria-invalid={Boolean(err.email)}
          aria-describedby={err.email ? "email-error" : undefined}
          className={fieldClass(Boolean(err.email))}
        />
        {err.email ? (
          <p id="email-error" className="text-sm text-orange">
            {err.email}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="font-display text-lg text-cream/90">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          defaultValue={v?.message}
          placeholder="Tell us about your school, or what you'd like to ask."
          aria-invalid={Boolean(err.message)}
          aria-describedby={err.message ? "message-error" : undefined}
          className={fieldClass(Boolean(err.message))}
        />
        {err.message ? (
          <p id="message-error" className="text-sm text-orange">
            {err.message}
          </p>
        ) : null}
      </div>

      <SubmitButton />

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
        Prefer email? Write to{" "}
        <a
          href={`mailto:${fallbackEmail}`}
          className="text-lime underline underline-offset-4"
        >
          {fallbackEmail}
        </a>
        .
      </p>
    </form>
  );
}
