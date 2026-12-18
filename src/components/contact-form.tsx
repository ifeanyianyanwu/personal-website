"use client";

import { useActionState } from "react";
import { sendMessage, type ContactState } from "@/lib/contact";
import { links } from "@/content/site";

const initial: ContactState = { status: "idle" };

const field =
  "w-full border-b-2 border-current/40 bg-transparent pb-2 pt-1 text-lg transition placeholder:text-current/45 focus:border-current";

/** Contact form for the baby blue footers. Colors come from the surface (`text-on-sky`). */
export function ContactForm({ className = "" }: { className?: string }) {
  const [state, action, pending] = useActionState(sendMessage, initial);

  if (state.status === "sent") {
    return (
      <p role="status" className={`text-lede max-w-[40ch] ${className}`}>
        Thanks, your message is on its way. I&apos;ll reply to the email you gave.
      </p>
    );
  }

  const err = state.errors ?? {};
  const v = state.values;

  return (
    <form action={action} noValidate className={`grid max-w-2xl gap-7 md:grid-cols-2 ${className}`}>
      <Field id="contact-name" label="Name" error={err.name}>
        <input id="contact-name" name="name" defaultValue={v?.name} autoComplete="name" required maxLength={100} className={field} aria-invalid={!!err.name} aria-describedby={err.name ? "contact-name-error" : undefined} />
      </Field>
      <Field id="contact-email" label="Email" error={err.email}>
        <input id="contact-email" name="email" type="email" defaultValue={v?.email} autoComplete="email" required maxLength={200} className={field} aria-invalid={!!err.email} aria-describedby={err.email ? "contact-email-error" : undefined} />
      </Field>
      <Field id="contact-message" label="Message" error={err.message} className="md:col-span-2">
        <textarea id="contact-message" name="message" defaultValue={v?.message} required rows={4} maxLength={5000} className={`${field} resize-y`} aria-invalid={!!err.message} aria-describedby={err.message ? "contact-message-error" : undefined} />
      </Field>

      {/* Honeypot: hidden from people and screen readers, filled in by bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 md:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-12 items-center justify-center rounded-full bg-on-sky px-7 text-[0.95rem] font-semibold text-sky transition hover:opacity-90 disabled:opacity-60 max-sm:w-full"
        >
          {pending ? "Sending…" : "Send message"}
        </button>
        <p aria-live="polite" className="text-[0.95rem]">
          {state.status === "error" && (
            <>
              That didn&apos;t send. Please try again, or{" "}
              <a href={links.linkedin} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                message me on LinkedIn
              </a>
              .
            </>
          )}
        </p>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  className = "",
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="text-eyebrow opacity-70">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-[0.9rem] font-medium">
          {error}
        </p>
      )}
    </div>
  );
}
