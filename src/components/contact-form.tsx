"use client";

import { FormEvent, useState } from "react";

import { CopyEmail } from "@/components/copy-email";
import {
  type ContactFieldErrors,
  type ContactPayload,
  INQUIRY_OPTIONS,
  validateContactPayload,
} from "@/lib/contact";
import { useLocale } from "@/lib/i18n";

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
  const { copy } = useLocale();
  const [form, setForm] = useState(initialFormState);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });

  const isSubmitting = submitState.status === "submitting";
  const messageLength = form.message.length;

  function updateField<K extends keyof ContactPayload>(field: K, value: ContactPayload[K]) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function localizeErrors(nextErrors: ContactFieldErrors) {
    const localized: ContactFieldErrors = {};

    for (const field of Object.keys(nextErrors) as Array<keyof ContactFieldErrors>) {
      localized[field] =
        field in copy.form.errors
          ? copy.form.errors[field as keyof typeof copy.form.errors]
          : nextErrors[field];
    }

    return localized;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validation = validateContactPayload(form);

    if (!validation.data || hasErrors(validation.errors)) {
      setErrors(localizeErrors(validation.errors));
      setSubmitState({ status: "idle" });
      return;
    }

    setErrors({});
    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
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
        setErrors(localizeErrors(data.errors));
      }

      setSubmitState({
        status: "error",
        message: copy.form.submitError,
      });
    } catch {
      setSubmitState({
        status: "error",
        message: copy.form.submitError,
      });
    }
  }

  if (submitState.status === "success") {
    return (
      <div className="form-card form-success" aria-live="polite">
        <span className="form-success-mark" aria-hidden="true">
          ✓
        </span>
        <span className="mono form-success-meta">{copy.form.successMeta}</span>
        <h3 className="form-success-h">{copy.form.successTitle}</h3>
        <p>
          {copy.form.successBody.split("{email}")[0]}
          <b>{submitState.email}</b>
          {copy.form.successBody.split("{email}")[1]}
        </p>
        <button
          className="form-submit"
          data-cursor="link"
          onClick={() => setSubmitState({ status: "idle" })}
          type="button"
        >
          <span>{copy.form.anotherBrief}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
            <path d="M7 17 17 7M9 7h8v8" />
          </svg>
        </button>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      <div className="form-topline">
        <div>
          <span className="mono form-topline-label">{copy.form.topline}</span>
          <p className="form-intro">{copy.form.intro}</p>
        </div>
        <CopyEmail />
      </div>

      <div className="form-grid">
        <div className="field">
          <label className="field-label" htmlFor="name">
            {copy.form.labels.name}
          </label>
          <input
            aria-describedby={errors.name ? "name-error" : undefined}
            aria-invalid={Boolean(errors.name)}
            autoComplete="name"
            className={`form-ctl ${errors.name ? "is-invalid" : ""}`}
            data-cursor="link"
            disabled={isSubmitting}
            id="name"
            onChange={(event) => updateField("name", event.target.value)}
            placeholder={copy.form.placeholders.name}
            type="text"
            value={form.name}
          />
          {errors.name ? (
            <span className="field-err" id="name-error">
              {errors.name}
            </span>
          ) : null}
        </div>

        <div className="field">
          <label className="field-label" htmlFor="email">
            {copy.form.labels.email}
          </label>
          <input
            aria-describedby={errors.email ? "email-error" : undefined}
            aria-invalid={Boolean(errors.email)}
            autoComplete="email"
            className={`form-ctl ${errors.email ? "is-invalid" : ""}`}
            data-cursor="link"
            disabled={isSubmitting}
            id="email"
            onChange={(event) => updateField("email", event.target.value)}
            placeholder={copy.form.placeholders.email}
            type="email"
            value={form.email}
          />
          {errors.email ? (
            <span className="field-err" id="email-error">
              {errors.email}
            </span>
          ) : null}
        </div>

        <div className="field field-full">
          <label className="field-label" htmlFor="company">
            {copy.form.labels.company} <span className="field-opt">{copy.form.labels.optional}</span>
          </label>
          <input
            aria-describedby={errors.company ? "company-error" : undefined}
            aria-invalid={Boolean(errors.company)}
            autoComplete="organization"
            className={`form-ctl ${errors.company ? "is-invalid" : ""}`}
            data-cursor="link"
            disabled={isSubmitting}
            id="company"
            onChange={(event) => updateField("company", event.target.value)}
            placeholder={copy.form.placeholders.company}
            type="text"
            value={form.company}
          />
          {errors.company ? (
            <span className="field-err" id="company-error">
              {errors.company}
            </span>
          ) : null}
        </div>

        <div className="field field-full">
          <label className="field-label" htmlFor="inquiryType">
            {copy.form.labels.inquiryType}
          </label>
          <div className="form-select-wrap">
            <select
              aria-describedby={errors.inquiryType ? "inquiry-error" : undefined}
              aria-invalid={Boolean(errors.inquiryType)}
              className={`form-ctl form-select ${errors.inquiryType ? "is-invalid" : ""}`}
              data-cursor="link"
              disabled={isSubmitting}
              id="inquiryType"
              onChange={(event) =>
                updateField("inquiryType", event.target.value as ContactPayload["inquiryType"])
              }
              value={form.inquiryType}
            >
              {INQUIRY_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {copy.form.inquiryOptions[option.value]}
                </option>
              ))}
            </select>
            <svg
              className="form-select-caret"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
          {errors.inquiryType ? (
            <span className="field-err" id="inquiry-error">
              {errors.inquiryType}
            </span>
          ) : null}
        </div>

        <div className="field field-full">
          <div className="field-label-row">
            <label className="field-label" htmlFor="message">
              {copy.form.labels.message}
            </label>
            <span className="field-count" aria-live="polite">
              {messageLength} / {MESSAGE_MAX}
            </span>
          </div>
          <textarea
            aria-describedby={errors.message ? "message-error" : "message-note"}
            aria-invalid={Boolean(errors.message)}
            className={`form-ctl form-textarea ${errors.message ? "is-invalid" : ""}`}
            data-cursor="link"
            disabled={isSubmitting}
            id="message"
            maxLength={MESSAGE_MAX}
            onChange={(event) => updateField("message", event.target.value)}
            placeholder={copy.form.placeholders.message}
            value={form.message}
          />
          {errors.message ? (
            <span className="field-err" id="message-error">
              {errors.message}
            </span>
          ) : (
            <span className="field-hint" id="message-note">
              {copy.form.hint}
            </span>
          )}
        </div>

        <div className="field field-full visually-hidden" aria-hidden="true">
          <label htmlFor="hp_field">{copy.form.labels.hp}</label>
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
          <label className="consent-row" htmlFor="consent" data-cursor="link">
            <span className="consent-check">
              <input
                checked={form.consent}
                disabled={isSubmitting}
                id="consent"
                onChange={(event) => updateField("consent", event.target.checked)}
                type="checkbox"
              />
              <span className="consent-box" aria-hidden="true">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5">
                  <path d="m5 12 5 5 9-11" />
                </svg>
              </span>
            </span>
            <span>{copy.form.consent}</span>
          </label>
          {errors.consent ? <span className="field-err">{errors.consent}</span> : null}
        </div>
      </div>

      <div className="form-actions">
        <button
          className="form-submit"
          data-cursor="mag"
          data-cursor-label={copy.form.cursorSend}
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? (
            <span>{copy.form.sending}</span>
          ) : (
            <>
              <span>{copy.form.send}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </>
          )}
        </button>
        <span className="form-caption">{copy.form.caption}</span>
      </div>

      {submitState.status === "error" ? <p className="field-err">{submitState.message}</p> : null}
    </form>
  );
}
