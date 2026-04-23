export const INQUIRY_OPTIONS = [
  { value: "new_project", label: "New project from scratch" },
  { value: "rebuild", label: "Rebuild / optimization of existing system" },
  { value: "ai_automation", label: "AI automation" },
  { value: "soc2_readiness", label: "SOC 2 technical audit / refactor" },
  { value: "consulting", label: "Consulting / architecture review" },
  { value: "general", label: "General" },
] as const;

export const CONTACT_EMAIL = "hello@nmc.wtf";
export const CONTACT_PIPELINE_ERROR =
  `Contact pipeline is not configured. Please email us directly at ${CONTACT_EMAIL}.`;
export const CONTACT_SUBMIT_ERROR =
  `Something went wrong. Please email us directly at ${CONTACT_EMAIL}.`;

export type InquiryType = (typeof INQUIRY_OPTIONS)[number]["value"];

export type ContactPayload = {
  name: string;
  email: string;
  company: string;
  inquiryType: InquiryType;
  message: string;
  consent: boolean;
  hp_field: string;
};

export type ContactFieldErrors = Partial<
  Record<keyof ContactPayload, string>
>;

type ValidationResult = {
  data: ContactPayload | null;
  errors: ContactFieldErrors;
};

function normalizeString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function isInquiryType(value: string): value is InquiryType {
  return INQUIRY_OPTIONS.some((option) => option.value === value);
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function validateContactPayload(input: unknown): ValidationResult {
  const payload: Record<string, unknown> =
    typeof input === "object" && input !== null ? (input as Record<string, unknown>) : {};

  const name = normalizeString(payload.name);
  const email = normalizeString(payload.email);
  const company = normalizeString(payload.company);
  const rawInquiryType = normalizeString(payload.inquiryType);
  const message = normalizeString(payload.message);
  const hp_field = normalizeString(payload.hp_field);
  const consent = payload.consent === true;

  const errors: ContactFieldErrors = {};

  if (name.length < 2 || name.length > 80) {
    errors.name = "Please enter a name between 2 and 80 characters.";
  }

  if (!isValidEmail(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (company.length > 120) {
    errors.company = "Company name must be 120 characters or fewer.";
  }

  const inquiryType = isInquiryType(rawInquiryType) ? rawInquiryType : null;

  if (!inquiryType) {
    errors.inquiryType = "Please select a valid inquiry type.";
  }

  if (message.length < 10 || message.length > 2000) {
    errors.message = "Message must be between 10 and 2000 characters.";
  }

  if (!consent) {
    errors.consent = "Consent is required before sending.";
  }

  if (Object.keys(errors).length > 0 || !inquiryType) {
    return { data: null, errors };
  }

  return {
    data: {
      name,
      email,
      company,
      inquiryType,
      message,
      consent,
      hp_field,
    },
    errors: {},
  };
}

export function getInquiryLabel(value: InquiryType) {
  return INQUIRY_OPTIONS.find((option) => option.value === value)?.label ?? value;
}

function escapeTelegramHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function buildTelegramMessage(payload: ContactPayload) {
  const company = payload.company
    ? escapeTelegramHtml(payload.company)
    : "<i>Not provided</i>";

  return [
    "<b>New inquiry — NMC</b>",
    "",
    `<b>Type:</b> ${escapeTelegramHtml(getInquiryLabel(payload.inquiryType))}`,
    `<b>Name:</b> ${escapeTelegramHtml(payload.name)}`,
    `<b>Email:</b> ${escapeTelegramHtml(payload.email)}`,
    `<b>Company:</b> ${company}`,
    "",
    "<b>Message:</b>",
    escapeTelegramHtml(payload.message),
  ].join("\n");
}
