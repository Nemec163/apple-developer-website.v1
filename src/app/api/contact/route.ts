import { NextRequest, NextResponse } from "next/server";

import {
  buildTelegramMessage,
  CONTACT_PIPELINE_ERROR,
  CONTACT_SUBMIT_ERROR,
  validateContactPayload,
} from "@/lib/contact";

const MAX_REQUESTS = 5;
const WINDOW_MS = 10 * 60 * 1000;

type RateLimitStore = Map<string, number[]>;

const globalForRateLimit = globalThis as typeof globalThis & {
  __nmcContactRateLimit?: RateLimitStore;
};

const rateLimitStore = globalForRateLimit.__nmcContactRateLimit ?? new Map<string, number[]>();

if (!globalForRateLimit.__nmcContactRateLimit) {
  globalForRateLimit.__nmcContactRateLimit = rateLimitStore;
}

function getClientIp(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for");

  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }

  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");

  if (!origin || !host) {
    return true;
  }

  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function checkRateLimit(ip: string) {
  const now = Date.now();
  const activeWindow = (rateLimitStore.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < WINDOW_MS,
  );

  if (activeWindow.length >= MAX_REQUESTS) {
    rateLimitStore.set(ip, activeWindow);

    return {
      allowed: false,
      retryAfter: Math.ceil((WINDOW_MS - (now - activeWindow[0])) / 1000),
    };
  }

  activeWindow.push(now);
  rateLimitStore.set(ip, activeWindow);

  return { allowed: true, retryAfter: 0 };
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "Forbidden origin." }, { status: 403 });
  }

  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const rawHoneypot =
    typeof payload === "object" &&
    payload !== null &&
    "hp_field" in payload &&
    typeof payload.hp_field === "string"
      ? payload.hp_field.trim()
      : "";

  if (rawHoneypot) {
    return NextResponse.json({ ok: true });
  }

  const rateLimit = checkRateLimit(getClientIp(request));

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again later." },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfter),
        },
      },
    );
  }

  const { data, errors } = validateContactPayload(payload);

  if (!data) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    return NextResponse.json(
      {
        ok: false,
        error: CONTACT_PIPELINE_ERROR,
      },
      { status: 500 },
    );
  }

  const telegramResponse = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      chat_id: chatId,
      text: buildTelegramMessage(data),
      parse_mode: "HTML",
      disable_web_page_preview: true,
    }),
  });

  if (!telegramResponse.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: CONTACT_SUBMIT_ERROR,
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
