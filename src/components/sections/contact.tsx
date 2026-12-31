"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  Check,
  CircleDot,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";

import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section";
import { SITE } from "@/lib/site";

/**
 * Contact form — sends messages via Formsubmit.co, so the site needs no
 * backend.
 *
 * SECURITY NOTES:
 * - All inputs are controlled React state; dangerouslySetInnerHTML is not used
 *   here, so user text is never rendered as raw HTML.
 * - Posted with fetch rather than a native submit, so there is no redirect.
 * - The endpoint is built from SITE.email, a compile-time constant, never from
 *   a query parameter.
 * - formsubmit.co is the only origin allowed by connect-src / form-action in
 *   next.config.ts.
 * - _captcha is disabled for UX; Formsubmit still applies bot detection.
 *
 * The form keeps `noValidate` so validation messaging is styled and announced
 * consistently across browsers, which means the `required` attributes are
 * advisory only — validate() below is the actual gate.
 */

type FieldName = "name" | "email" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;

/** What the message is about. Sent with it, and named in the email subject. */
const TRACKS = [
  {
    label: "Security role",
    detail: "Security engineering and SOC analyst positions",
  },
  { label: "Partnership", detail: "OuraGrove, EdTech, and youth hackathons" },
  {
    label: "Research and speaking",
    detail: "Conferences, collaboration, and questions",
  },
];

/** Deliberately permissive: catches empty or typo'd input without rejecting valid exotic addresses. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: Record<FieldName, string>): FieldErrors {
  const errors: FieldErrors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.message.trim()) {
    errors.message = "Please enter a message.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Please add a little more detail (at least 10 characters).";
  }

  return errors;
}

export function ContactSection() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    organization: "",
    message: "",
  });
  const [track, setTrack] = useState(TRACKS[0].label);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sending, setSending] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastExiting, setToastExiting] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  // Toast dismissal timers, tracked so back-to-back submits don't leave a
  // previous toast's timers running (which would dismiss the new one early)
  // and so nothing fires after unmount.
  const toastTimers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearToastTimers = () => {
    toastTimers.current.forEach(clearTimeout);
    toastTimers.current = [];
  };

  useEffect(() => clearToastTimers, []);

  const showToast = () => {
    clearToastTimers();
    setToastVisible(true);
    setToastExiting(false);
    toastTimers.current.push(setTimeout(() => setToastExiting(true), 3500));
    toastTimers.current.push(
      setTimeout(() => {
        setToastVisible(false);
        setToastExiting(false);
      }, 3800)
    );
  };

  /** Clear a field's error as soon as the user starts correcting it. */
  const updateField = (field: FieldName | "organization", value: string) => {
    setFormState((s) => ({ ...s, [field]: value }));
    setErrors((prev) => {
      if (field === "organization" || !prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const nextErrors = validate(formState);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      // Move focus to the first problem so keyboard and screen reader users
      // land on it rather than having to hunt.
      const firstInvalid = (["name", "email", "message"] as const).find(
        (field) => nextErrors[field]
      );
      const refs = { name: nameRef, email: emailRef, message: messageRef };
      if (firstInvalid) refs[firstInvalid].current?.focus();
      return;
    }

    setErrors({});
    setSendFailed(false);
    setSending(true);

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${SITE.email}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: formState.name.trim(),
            email: formState.email.trim(),
            organization: formState.organization.trim(),
            topic: track,
            message: formState.message.trim(),
            _subject: `Portfolio contact (${track}) — ${formState.name.trim()}`,
            _captcha: "false",
            _template: "table",
          }),
        }
      );

      if (response.ok) {
        showToast();
        setFormState({ name: "", email: "", organization: "", message: "" });
      } else {
        setSendFailed(true);
      }
    } catch {
      setSendFailed(true);
    } finally {
      setSending(false);
    }
  };

  const fieldClasses = (field?: FieldName) =>
    `w-full rounded-lg border bg-background px-4 py-3 text-base text-foreground transition-colors placeholder:text-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent sm:text-sm ${
      field && errors[field] ? "border-danger" : "border-border-strong"
    }`;

  const errorClasses =
    "mt-1.5 flex items-center gap-1.5 text-xs text-danger";

  const details = [
    { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: MapPin, label: "Location", value: SITE.location },
    { icon: CircleDot, label: "Availability", value: SITE.availability },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="band-dark border-t-4 border-t-brand"
    >
      {/*
        NOTE: the toast at the bottom of this file is intentionally rendered
        outside the ScrollReveal below. ScrollReveal's animation leaves a
        non-none `transform` on its wrapper, which makes that wrapper the
        containing block for any `position: fixed` descendant — the toast would
        anchor to the section instead of the viewport.
      */}
      <ScrollReveal>
        <div className="container-page py-16 sm:py-24">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Contact"
                title="Ready to build resilient security together?"
                titleId="contact-heading"
                description="Whether you have a role, a question, or just want to talk security, I'd like to hear from you."
              />

              <fieldset className="mt-8 space-y-2.5">
                <legend className="mb-3 text-sm font-medium text-foreground">
                  What is this about?
                </legend>
                {TRACKS.map(({ label, detail }) => (
                  <label
                    key={label}
                    className="block cursor-pointer rounded-xl border border-border bg-surface p-4 transition-colors hover:border-border-strong has-checked:border-brand has-checked:bg-surface-2 has-focus-visible:ring-2 has-focus-visible:ring-accent"
                  >
                    <input
                      type="radio"
                      name="track"
                      value={label}
                      checked={track === label}
                      onChange={() => setTrack(label)}
                      className="sr-only"
                    />
                    <span className="block text-sm font-bold text-foreground">
                      {label}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted">
                      {detail}
                    </span>
                  </label>
                ))}
              </fieldset>

              <dl className="mt-8 space-y-3 text-sm">
                {details.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-center gap-3">
                    <dt>
                      <Icon className="size-4 text-accent" aria-hidden="true" />
                      <span className="sr-only">{label}</span>
                    </dt>
                    <dd>
                      {href ? (
                        <a
                          href={href}
                          className="inline-block rounded py-1 text-foreground underline underline-offset-4 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <form
              onSubmit={handleSubmit}
              className="card space-y-5 rounded-2xl p-6 sm:p-8 lg:col-span-7"
              noValidate
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  ref={nameRef}
                  type="text"
                  required
                  autoComplete="name"
                  value={formState.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  className={fieldClasses("name")}
                  placeholder="Your name"
                />
                {errors.name && (
                  <p id="contact-name-error" className={errorClasses}>
                    <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  ref={emailRef}
                  type="email"
                  required
                  autoComplete="email"
                  value={formState.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? "contact-email-error" : undefined
                  }
                  className={fieldClasses("email")}
                  placeholder="you@example.com"
                />
                {errors.email && (
                  <p id="contact-email-error" className={errorClasses}>
                    <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-organization"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  Organization <span className="text-muted">(optional)</span>
                </label>
                <input
                  id="contact-organization"
                  type="text"
                  autoComplete="organization"
                  value={formState.organization}
                  onChange={(e) => updateField("organization", e.target.value)}
                  className={fieldClasses()}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  ref={messageRef}
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "contact-message-error" : undefined
                  }
                  className={`${fieldClasses("message")} resize-none`}
                  placeholder="Describe the role or the question..."
                />
                {errors.message && (
                  <p id="contact-message-error" className={errorClasses}>
                    <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
                    {errors.message}
                  </p>
                )}
              </div>

              <div>
                <Button type="submit" size="lg" disabled={sending} className="w-full">
                  {sending ? (
                    <>
                      <Loader2 className="animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send aria-hidden="true" />
                      Send message
                    </>
                  )}
                </Button>

                {/*
                  A failure stays put, next to the button, with another way to
                  reach me. A toast would vanish before it could be acted on.
                */}
                <div role="alert">
                  {sendFailed && (
                    <p className="mt-4 text-sm leading-relaxed text-danger">
                      Your message didn&apos;t send. Try again, or email{" "}
                      <a
                        href={`mailto:${SITE.email}`}
                        className="rounded underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        {SITE.email}
                      </a>
                      .
                    </p>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>
      </ScrollReveal>

      {/*
        Outside ScrollReveal so `fixed` resolves against the viewport. The live
        region is always mounted: one inserted together with its text is not
        reliably announced.
      */}
      <div role="status" className="fixed bottom-6 right-6 z-50">
        {toastVisible && (
          <div
            className={`flex items-center gap-2 rounded-lg border border-success/30 bg-card px-4 py-3 text-sm font-medium text-success shadow-lg ${
              toastExiting ? "animate-toast-out" : "animate-toast-in"
            }`}
          >
            <Check className="h-4 w-4" aria-hidden="true" />
            Message sent
          </div>
        )}
      </div>
    </section>
  );
}
