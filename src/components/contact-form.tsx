"use client";

import { FormEvent, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CaretDown, Check, CircleNotch, WarningCircle } from "@phosphor-icons/react";

import { CopyEmail } from "@/components/copy-email";
import {
  CONTACT_EMAIL,
  CONTACT_SUBMIT_ERROR,
  type ContactFieldErrors,
  type ContactPayload,
  INQUIRY_OPTIONS,
  validateContactPayload,
} from "@/lib/contact";

const MESSAGE_MAX = 2000;

const initialFormState: ContactPayload = {
  name: "",
  email: "",
  company: "",
  inquiryType: "new_project",
  message: "",
  consent: false,
  hp_field: "",
};

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "error"; message: string }
  | { status: "success"; email: string };

function hasErrors(errors: ContactFieldErrors) {
  return Object.values(errors).some(Boolean);
}

const easing: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ContactForm() {
  const [form, setForm] = useState(initialFormState);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });
  const shouldReduceMotion = useReducedMotion();

  const isSubmitting = submitState.status === "submitting";
  const messageLength = form.message.length;

  function updateField<K extends keyof ContactPayload>(field: K, value: ContactPayload[K]) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validation = validateContactPayload(form);

    if (!validation.data || hasErrors(validation.errors)) {
      setErrors(validation.errors);
      setSubmitState({ status: "idle" });
      return;
    }

    setErrors({});
    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(validation.data),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        errors?: ContactFieldErrors;
      };

      if (response.ok && data.ok) {
        setSubmitState({ status: "success", email: validation.data.email });
        setForm(initialFormState);
        return;
      }

      if (data.errors) {
        setErrors(data.errors);
      }

      setSubmitState({
        status: "error",
        message: data.error ?? CONTACT_SUBMIT_ERROR,
      });
    } catch {
      setSubmitState({
        status: "error",
        message: CONTACT_SUBMIT_ERROR,
      });
    }
  }

  return (
    <motion.div className="contact-panel" layout>
      <AnimatePresence initial={false} mode="wait">
        {submitState.status === "success" ? (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            aria-live="polite"
            className="contact-success"
            exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -20 }}
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
            key="success"
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.45, ease: easing }}
          >
            <span className="contact-success-mark" aria-hidden="true">
              <Check size={18} weight="bold" />
            </span>
            <div className="contact-success-copy">
              <span className="eyebrow">Window opened</span>
              <h3>Message received.</h3>
              <p>
                We&apos;ll reply to {submitState.email} within one working day. If the topic is
                urgent, write directly to {CONTACT_EMAIL}.
              </p>
            </div>
            <button
              className="button button-secondary"
              onClick={() => setSubmitState({ status: "idle" })}
              type="button"
            >
              <span>Start another brief</span>
              <ArrowUpRight size={16} weight="bold" />
            </button>
          </motion.div>
        ) : (
          <motion.form
            animate={{ opacity: 1, y: 0 }}
            className="contact-form-card"
            exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -20 }}
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
            key="form"
            layout
            noValidate
            onSubmit={handleSubmit}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.45, ease: easing }}
          >
            <div className="contact-form-topline">
              <div>
                <span className="eyebrow">Start the conversation</span>
                <p className="contact-form-intro">
                  A short note is enough. Share the current problem, timeline, and what is already
                  in the way.
                </p>
              </div>
              <CopyEmail />
            </div>

            <div className="form-grid">
              <div className="field">
                <label className="field-label" htmlFor="name">
                  Name
                </label>
                <input
                  aria-describedby={errors.name ? "name-error" : undefined}
                  aria-invalid={Boolean(errors.name)}
                  autoComplete="name"
                  className={`form-control ${errors.name ? "field-invalid" : ""}`}
                  disabled={isSubmitting}
                  id="name"
                  onChange={(event) => updateField("name", event.target.value)}
                  placeholder="Your name"
                  type="text"
                  value={form.name}
                />
                {errors.name ? (
                  <span className="field-error" id="name-error">
                    {errors.name}
                  </span>
                ) : null}
              </div>

              <div className="field">
                <label className="field-label" htmlFor="email">
                  Email
                </label>
                <input
                  aria-describedby={errors.email ? "email-error" : undefined}
                  aria-invalid={Boolean(errors.email)}
                  autoComplete="email"
                  className={`form-control ${errors.email ? "field-invalid" : ""}`}
                  disabled={isSubmitting}
                  id="email"
                  onChange={(event) => updateField("email", event.target.value)}
                  placeholder="you@company.com"
                  type="email"
                  value={form.email}
                />
                {errors.email ? (
                  <span className="field-error" id="email-error">
                    {errors.email}
                  </span>
                ) : null}
              </div>

              <div className="field field-full">
                <label className="field-label" htmlFor="company">
                  Company <span className="field-optional">Optional</span>
                </label>
                <input
                  aria-describedby={errors.company ? "company-error" : undefined}
                  aria-invalid={Boolean(errors.company)}
                  autoComplete="organization"
                  className={`form-control ${errors.company ? "field-invalid" : ""}`}
                  disabled={isSubmitting}
                  id="company"
                  onChange={(event) => updateField("company", event.target.value)}
                  placeholder="Product team, operator, or studio"
                  type="text"
                  value={form.company}
                />
                {errors.company ? (
                  <span className="field-error" id="company-error">
                    {errors.company}
                  </span>
                ) : null}
              </div>

              <div className="field field-full">
                <label className="field-label" htmlFor="inquiryType">
                  Inquiry type
                </label>
                <div className="select-wrapper">
                  <select
                    aria-describedby={errors.inquiryType ? "inquiry-error" : undefined}
                    aria-invalid={Boolean(errors.inquiryType)}
                    className={`form-select ${errors.inquiryType ? "field-invalid" : ""}`}
                    disabled={isSubmitting}
                    id="inquiryType"
                    onChange={(event) =>
                      updateField(
                        "inquiryType",
                        event.target.value as ContactPayload["inquiryType"],
                      )
                    }
                    value={form.inquiryType}
                  >
                    {INQUIRY_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <span className="select-caret" aria-hidden="true">
                    <CaretDown size={16} weight="bold" />
                  </span>
                </div>
                {errors.inquiryType ? (
                  <span className="field-error" id="inquiry-error">
                    {errors.inquiryType}
                  </span>
                ) : null}
              </div>

              <div className="field field-full">
                <div className="field-label-row">
                  <label className="field-label" htmlFor="message">
                    Message
                  </label>
                  <span className="field-counter" aria-live="polite">
                    {messageLength} / {MESSAGE_MAX}
                  </span>
                </div>
                <textarea
                  aria-describedby={errors.message ? "message-error" : "message-note"}
                  aria-invalid={Boolean(errors.message)}
                  className={`form-textarea ${errors.message ? "field-invalid" : ""}`}
                  disabled={isSubmitting}
                  id="message"
                  maxLength={MESSAGE_MAX}
                  onChange={(event) => updateField("message", event.target.value)}
                  placeholder="What are you trying to ship, by when, and what's currently in the way?"
                  value={form.message}
                />
                {errors.message ? (
                  <span className="field-error" id="message-error">
                    {errors.message}
                  </span>
                ) : (
                  <span className="field-note" id="message-note">
                    Short, sharp context is enough. We can scope the rest together.
                  </span>
                )}
              </div>

              <div className="field field-full visually-hidden" aria-hidden="true">
                <label htmlFor="hp_field">Leave this field empty</label>
                <input
                  autoComplete="off"
                  id="hp_field"
                  onChange={(event) => updateField("hp_field", event.target.value)}
                  tabIndex={-1}
                  type="text"
                  value={form.hp_field}
                />
              </div>

              <div className="field field-full">
                <label className="consent-row" htmlFor="consent">
                  <span className="consent-check">
                    <input
                      checked={form.consent}
                      disabled={isSubmitting}
                      id="consent"
                      onChange={(event) => updateField("consent", event.target.checked)}
                      type="checkbox"
                    />
                    <span aria-hidden="true" className="consent-box">
                      <Check size={14} weight="bold" />
                    </span>
                  </span>
                  <span>I agree to be contacted regarding this request.</span>
                </label>
                {errors.consent ? <span className="field-error">{errors.consent}</span> : null}
              </div>
            </div>

            <AnimatePresence initial={false}>
              {submitState.status === "error" ? (
                <motion.p
                  animate={{ opacity: 1, y: 0 }}
                  className="form-alert form-alert-error"
                  exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -10 }}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                  role="alert"
                >
                  <WarningCircle size={16} weight="fill" />
                  <span>{submitState.message}</span>
                </motion.p>
              ) : null}
            </AnimatePresence>

            <div className="contact-form-actions">
              <button
                className="button button-accent button-full"
                disabled={isSubmitting}
                type="submit"
              >
                {isSubmitting ? (
                  <>
                    <CircleNotch className="spin-icon" size={16} weight="bold" />
                    <span>Sending now</span>
                  </>
                ) : (
                  <>
                    <span>Send the brief</span>
                    <ArrowUpRight size={16} weight="bold" />
                  </>
                )}
              </button>
              <span className="contact-form-caption">
                Usually answered within one working day.
              </span>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
