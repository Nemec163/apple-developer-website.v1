"use client";

import { FormEvent, useState } from "react";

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

export function ContactForm() {
  const [form, setForm] = useState(initialFormState);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });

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

  if (submitState.status === "success") {
    return (
      <div className="success-card" aria-live="polite">
        <span className="success-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <div>
          <h3>Message received.</h3>
          <p>
            Thanks — we&apos;ll reply to {submitState.email} within one business day. If you
            need a faster path, email us directly at {CONTACT_EMAIL}.
          </p>
        </div>
        <button
          className="ghost-button"
          onClick={() => setSubmitState({ status: "idle" })}
          type="button"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form-card" noValidate onSubmit={handleSubmit}>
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

        <div className="field-full">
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
            placeholder="Acme Inc."
            type="text"
            value={form.company}
          />
          {errors.company ? (
            <span className="field-error" id="company-error">
              {errors.company}
            </span>
          ) : null}
        </div>

        <div className="field-full">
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
                updateField("inquiryType", event.target.value as ContactPayload["inquiryType"])
              }
              value={form.inquiryType}
            >
              {INQUIRY_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              className="select-caret"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          {errors.inquiryType ? (
            <span className="field-error" id="inquiry-error">
              {errors.inquiryType}
            </span>
          ) : null}
        </div>

        <div className="field-full">
          <div className="field-label-row">
            <label className="field-label" htmlFor="message">
              Message
            </label>
            <span className="field-counter" aria-live="polite">
              {messageLength} / {MESSAGE_MAX}
            </span>
          </div>
          <textarea
            aria-describedby={errors.message ? "message-error" : undefined}
            aria-invalid={Boolean(errors.message)}
            className={`form-textarea ${errors.message ? "field-invalid" : ""}`}
            disabled={isSubmitting}
            id="message"
            maxLength={MESSAGE_MAX}
            onChange={(event) => updateField("message", event.target.value)}
            placeholder="Tell us about your project goals, timeline, and constraints."
            value={form.message}
          />
          {errors.message ? (
            <span className="field-error" id="message-error">
              {errors.message}
            </span>
          ) : null}
        </div>

        <div className="field-full visually-hidden" aria-hidden="true">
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

        <div className="field-full">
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
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M3.5 8.5l3 3L12.5 5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </span>
            <span>I agree to be contacted regarding my request.</span>
          </label>
          {errors.consent ? <span className="field-error">{errors.consent}</span> : null}
        </div>
      </div>

      {submitState.status === "error" ? (
        <p className="form-alert form-alert-error" role="alert">
          {submitState.message}
        </p>
      ) : null}

      <button
        className="button button-primary button-full"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? (
          <>
            <span className="button-spinner" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            Send message
            <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
              <path
                d="M4 8h8m0 0L8 4m4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </>
        )}
      </button>
    </form>
  );
}
