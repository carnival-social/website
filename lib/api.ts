// Talks to the Carnival backend (`/account-deletion/*`, `/support/web`) when
// NEXT_PUBLIC_API_BASE_URL is set; otherwise falls back to an in-browser mock so
// the UI can be previewed without a backend (see the dev panel in DeleteFlow).

export type ApiErrorCode =
  | "INVALID_PHONE"
  | "INVALID_OTP"
  | "OTP_EXPIRED"
  | "TOO_MANY_ATTEMPTS"
  | "RATE_LIMITED"
  | "NO_ACCOUNT"
  | "SESSION_EXPIRED"
  | "NETWORK";

export class ApiError extends Error {
  constructor(
    public code: ApiErrorCode,
    message: string,
    public attemptsLeft?: number,
  ) {
    super(message);
  }
}

/** Dev-only: force a failure to preview each UI state. */
export type MockScenario = "ok" | "wrong_otp" | "expired" | "rate_limited" | "network" | "no_account";
let scenario: MockScenario = "ok";
export const setMockScenario = (s: MockScenario) => {
  scenario = s;
  attempts = 5;
};

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "");
export const USING_MOCK_API = !API_BASE;

const MOCK_OTP = "123456";
const MAX_ATTEMPTS = 5;
let attempts = MAX_ATTEMPTS;
const wait = (ms = 700) => new Promise((r) => setTimeout(r, ms));

async function mockSendDeletionOtp(phone: string): Promise<void> {
  await wait();
  if (!/^[6-9]\d{9}$/.test(phone)) throw new ApiError("INVALID_PHONE", "Enter a valid 10-digit mobile number.");
  if (scenario === "network") throw new ApiError("NETWORK", "Couldn't reach the server. Check your connection and try again.");
  if (scenario === "rate_limited") throw new ApiError("RATE_LIMITED", "Too many requests. Please try again later.");
  attempts = MAX_ATTEMPTS;
}

async function mockVerifyDeletionOtp(_phone: string, otp: string): Promise<{ token: string }> {
  await wait();
  if (scenario === "network") throw new ApiError("NETWORK", "Couldn't reach the server. Check your connection and try again.");
  if (scenario === "expired") throw new ApiError("OTP_EXPIRED", "This code has expired. Request a new one.");
  if (attempts <= 0) throw new ApiError("TOO_MANY_ATTEMPTS", "Too many wrong attempts. Request a new code.");
  if (scenario === "wrong_otp" || otp !== MOCK_OTP) {
    attempts -= 1;
    if (attempts <= 0) throw new ApiError("TOO_MANY_ATTEMPTS", "Too many wrong attempts. Request a new code.");
    throw new ApiError("INVALID_OTP", "That code is incorrect.", attempts);
  }
  if (scenario === "no_account") throw new ApiError("NO_ACCOUNT", "We couldn't find a Carnival account for this number.");
  return { token: "mock-deletion-token" };
}

async function mockDeleteAccount(_token: string): Promise<void> {
  await wait(1100);
  if (scenario === "network") throw new ApiError("NETWORK", "Couldn't reach the server. Check your connection and try again.");
}

const NETWORK_MSG = "Couldn't reach the server. Check your connection and try again.";

async function post<T>(path: string, body: unknown): Promise<{ status: number; data: T & { error?: string; blockedUntil?: string } }> {
  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new ApiError("NETWORK", NETWORK_MSG);
  }
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data };
}

function throwFor(status: number, error?: string): never {
  switch (error) {
    case "INVALID_PHONE_NUMBER":
      throw new ApiError("INVALID_PHONE", "Enter a valid 10-digit mobile number.");
    case "INVALID_OTP":
    case "INVALID_OTP_FORMAT":
      throw new ApiError("INVALID_OTP", "That code is incorrect.");
    case "OTP_EXPIRED_OR_NOT_FOUND":
      throw new ApiError("OTP_EXPIRED", "This code has expired or wasn't sent. Request a new one.");
    case "TOO_MANY_VERIFY_ATTEMPTS":
      throw new ApiError("TOO_MANY_ATTEMPTS", "Too many wrong attempts. Request a new code.");
    case "OTP_SEND_COOLDOWN":
      throw new ApiError("RATE_LIMITED", "Please wait a moment before requesting another code.");
    case "OTP_SEND_BLOCKED":
    case "RATE_LIMITED":
      throw new ApiError("RATE_LIMITED", "Too many requests. Please try again later.");
    case "INVALID_DELETION_TOKEN":
      throw new ApiError("SESSION_EXPIRED", "Your verification expired. Please start again.");
  }
  if (status === 429) throw new ApiError("RATE_LIMITED", "Too many requests. Please try again later.");
  throw new Error("Something went wrong. Please try again.");
}

export async function sendDeletionOtp(phone: string): Promise<void> {
  if (USING_MOCK_API) return mockSendDeletionOtp(phone);
  if (!/^[6-9]\d{9}$/.test(phone)) throw new ApiError("INVALID_PHONE", "Enter a valid 10-digit mobile number.");
  const { status, data } = await post("/account-deletion/send-otp", { phoneNumber: phone });
  if (status !== 200) throwFor(status, data.error);
}

export async function verifyDeletionOtp(phone: string, otp: string): Promise<{ token: string }> {
  if (USING_MOCK_API) return mockVerifyDeletionOtp(phone, otp);
  const { status, data } = await post<{ deletionToken: string }>("/account-deletion/verify-otp", { phoneNumber: phone, otp });
  if (status !== 200 || !data.deletionToken) throwFor(status, data.error);
  return { token: data.deletionToken };
}

export async function deleteAccount(token: string): Promise<void> {
  if (USING_MOCK_API) return mockDeleteAccount(token);
  const { status, data } = await post("/account-deletion/confirm", { deletionToken: token });
  // 404 USER_NOT_FOUND = already deleted, which is the outcome the user wanted.
  if (status === 204 || status === 404) return;
  throwFor(status, data.error);
}

export async function submitContact(form: { name: string; email: string; message: string; company?: string }): Promise<void> {
  if (USING_MOCK_API) {
    await wait(800);
    return;
  }
  const { status } = await post("/support/web", {
    name: form.name.trim(),
    email: form.email.trim(),
    message: form.message.trim(),
    company: form.company ?? "",
  });
  if (status === 201) return;
  if (status === 429) throw new ApiError("RATE_LIMITED", "You've sent a few messages already. Please try again in a while.");
  if (status === 400) throw new Error("Please check your details and try again.");
  throw new Error("Something went wrong. Please try again.");
}
