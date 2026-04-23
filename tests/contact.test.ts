import assert from "node:assert/strict";
import test from "node:test";

import { INQUIRY_OPTIONS, buildTelegramMessage, validateContactPayload } from "../src/lib/contact.ts";

test("validateContactPayload accepts a valid submission", () => {
  const result = validateContactPayload({
    name: "Aleksandr Nemkov",
    email: "hello@nmc.wtf",
    company: "NMC",
    inquiryType: "new_project",
    message: "We need a landing page and mobile product support.",
    consent: true,
    hp_field: "",
  });

  assert.ok(result.data);
  assert.deepEqual(result.errors, {});
  assert.equal(result.data?.inquiryType, "new_project");
});

test("validateContactPayload returns field errors for invalid input", () => {
  const result = validateContactPayload({
    name: "A",
    email: "bad-email",
    company: "x".repeat(121),
    inquiryType: "wrong",
    message: "short",
    consent: false,
    hp_field: "",
  });

  assert.equal(result.data, null);
  assert.equal(result.errors.name, "Please enter a name between 2 and 80 characters.");
  assert.equal(result.errors.email, "Please enter a valid email address.");
  assert.equal(result.errors.company, "Company name must be 120 characters or fewer.");
  assert.equal(result.errors.inquiryType, "Please select a valid inquiry type.");
  assert.equal(result.errors.message, "Message must be between 10 and 2000 characters.");
  assert.equal(result.errors.consent, "Consent is required before sending.");
});

test("buildTelegramMessage includes fallback for empty company", () => {
  const result = validateContactPayload({
    name: "Aleksandr Nemkov",
    email: "hello@nmc.wtf",
    company: "",
    inquiryType: "general",
    message: "General question about collaboration and timelines.",
    consent: true,
    hp_field: "",
  });

  assert.ok(result.data);

  const message = buildTelegramMessage(result.data!);

  assert.match(message, /<b>Type:<\/b> General/);
  assert.match(message, /<b>Company:<\/b> <i>Not provided<\/i>/);
  assert.match(
    message,
    /<b>Message:<\/b>\nGeneral question about collaboration and timelines\./,
  );
});

test("buildTelegramMessage escapes HTML-sensitive user input", () => {
  const result = validateContactPayload({
    name: "Alex <Founder>",
    email: "hello@nmc.wtf",
    company: "R&D > Ops",
    inquiryType: "general",
    message: "Need <AI> & automation support.",
    consent: true,
    hp_field: "",
  });

  assert.ok(result.data);

  const message = buildTelegramMessage(result.data!);

  assert.match(message, /Alex &lt;Founder&gt;/);
  assert.match(message, /R&amp;D &gt; Ops/);
  assert.match(message, /Need &lt;AI&gt; &amp; automation support\./);
});

test("validateContactPayload accepts the expanded inquiry types", () => {
  const supportedTypes = INQUIRY_OPTIONS.map((option) => option.value);

  for (const inquiryType of supportedTypes) {
    const result = validateContactPayload({
      name: "Aleksandr Nemkov",
      email: "hello@nmc.wtf",
      company: "NMC",
      inquiryType,
      message: `Checking support for ${inquiryType}.`,
      consent: true,
      hp_field: "",
    });

    assert.ok(result.data);
    assert.equal(result.data?.inquiryType, inquiryType);
  }
});
