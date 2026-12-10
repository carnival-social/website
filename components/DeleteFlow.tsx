"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button, ButtonLink } from "./Button";
import { OtpInput } from "./OtpInput";
import { Stepper } from "./Stepper";
import {
  ApiError,
  deleteAccount,
  sendDeletionOtp,
  setMockScenario,
  USING_MOCK_API,
  verifyDeletionOtp,
  type MockScenario,
} from "@/lib/api";

const STEPS = ["Phone", "Verify", "Confirm", "Done"];
const RESEND_SECONDS = 30;
const maskPhone = (p: string) => `+91 ${p.slice(0, 2)}••••••${p.slice(-2)}`;

export function DeleteFlow() {
  const [step, setStep] = useState(0);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [token, setToken] = useState("");
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldError, setFieldError] = useState(false);
  const [attemptsLeft, setAttemptsLeft] = useState<number | null>(null);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    setFieldError(false);
    try {
      await fn();
    } catch (e) {
      if (e instanceof ApiError) {
        setError(e.message);
        setFieldError(true);
        if (e.attemptsLeft !== undefined) setAttemptsLeft(e.attemptsLeft);
        if (e.code === "INVALID_OTP") setOtp("");
        if (e.code === "NO_ACCOUNT") {
          setOtp("");
        }
      } else setError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const sendOtp = () =>
    run(async () => {
      await sendDeletionOtp(phone);
      setOtp("");
      setAttemptsLeft(null);
      setCooldown(RESEND_SECONDS);
      setStep(1);
    });

  const verify = () =>
    run(async () => {
      const res = await verifyDeletionOtp(phone, otp);
      setToken(res.token);
      setStep(2);
    });

  const confirmDelete = () =>
    run(async () => {
      await deleteAccount(token);
      setStep(3);
    });

  const restart = () => {
    setStep(0);
    setOtp("");
    setTyped("");
    setError(null);
    setFieldError(false);
  };

  return (
    <div className="rounded-3xl border border-line bg-surface p-6 sm:p-9">
      <Stepper steps={STEPS} current={step} />

      <div className="mt-9" aria-live="polite">
        {step === 0 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (phone.length === 10) sendOtp();
            }}
          >
            <h2 className="text-2xl font-bold">Enter your phone number</h2>
            <p className="mt-2 text-ink-2">
              Use the number you sign in to Carnival with. We&apos;ll send a one-time code to verify it&apos;s you.
            </p>
            <label htmlFor="phone" className="mt-7 block text-sm font-medium text-ink-2">
              Mobile number
            </label>
            <div
              className={`mt-2 flex overflow-hidden rounded-xl border bg-bg focus-within:border-primary-light focus-within:ring-2 focus-within:ring-primary/40 ${
                fieldError ? "border-bad" : "border-line"
              }`}
            >
              <span className="grid place-items-center border-r border-line px-4 text-ink-2">+91</span>
              <input
                id="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="98765 43210"
                aria-invalid={fieldError}
                aria-describedby={error ? "flow-error" : undefined}
                className="w-full bg-transparent px-4 py-3.5 text-lg outline-none placeholder:text-ink-3/60"
              />
            </div>
            <ErrorText text={error} />
            <Button type="submit" className="mt-6 w-full" disabled={busy || phone.length !== 10}>
              {busy ? <Spinner /> : null} Send OTP
            </Button>
            <p className="mt-4 text-center text-xs text-ink-3">
              If this number has an account, we&apos;ve sent a code to it.
            </p>
          </form>
        )}

        {step === 1 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (otp.length === 6) verify();
            }}
          >
            <h2 className="text-2xl font-bold">Enter the 6-digit code</h2>
            <p className="mt-2 text-ink-2">
              We sent a code to <strong className="text-ink">{maskPhone(phone)}</strong>.
            </p>
            <div className="mt-7">
              <OtpInput value={otp} onChange={setOtp} disabled={busy} invalid={fieldError} />
            </div>
            <ErrorText text={error} />
            {attemptsLeft !== null && attemptsLeft > 0 && (
              <p className="mt-1 text-sm text-ink-3">
                {attemptsLeft} attempt{attemptsLeft === 1 ? "" : "s"} left.
              </p>
            )}
            <Button type="submit" className="mt-6 w-full" disabled={busy || otp.length !== 6}>
              {busy ? <Spinner /> : null} Verify
            </Button>
            <div className="mt-5 flex items-center justify-between text-sm">
              <button type="button" className="text-ink-2 underline-offset-4 hover:underline" onClick={restart}>
                Change number
              </button>
              <button
                type="button"
                disabled={cooldown > 0 || busy}
                onClick={sendOtp}
                className="text-primary-light underline-offset-4 enabled:hover:underline disabled:text-ink-3"
              >
                {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend code"}
              </button>
            </div>
          </form>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-2xl font-bold">Delete your account?</h2>
            <div role="alert" className="mt-5 rounded-2xl border border-bad/40 bg-bad/10 p-5 text-sm leading-relaxed text-red-100">
              <strong className="block text-base text-white">This is permanent and cannot be undone.</strong>
              Your profile, photos, matches and messages for {maskPhone(phone)} will be deleted straight away.
            </div>
            <label htmlFor="confirm" className="mt-7 block text-sm font-medium text-ink-2">
              Type <span className="font-bold text-white">DELETE</span> to confirm
            </label>
            <input
              id="confirm"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              autoComplete="off"
              autoCapitalize="characters"
              className="mt-2 w-full rounded-xl border border-line bg-bg px-4 py-3.5 text-lg outline-none focus:border-bad focus:ring-2 focus:ring-bad/30"
            />
            <ErrorText text={error} />
            <Button variant="danger" className="mt-6 w-full" disabled={busy || typed.trim() !== "DELETE"} onClick={confirmDelete}>
              {busy ? <Spinner /> : null} Delete my account
            </Button>
            <button type="button" className="mt-4 block w-full text-center text-sm text-ink-2 hover:underline" onClick={restart}>
              Cancel, keep my account
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="py-4 text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-ok/15 text-3xl text-ok">✓</span>
            <h2 className="mt-6 text-2xl font-bold">Your account has been deleted</h2>
            <p className="mx-auto mt-3 max-w-sm text-ink-2">
              Your profile, photos, matches and messages are gone. You&apos;ll be signed out of the app on your devices.
              You&apos;re welcome back any time with a fresh account.
            </p>
            <p className="mx-auto mt-3 max-w-sm text-sm text-ink-3">
              See <Link href="/privacy#6-retention" className="underline">Retention</Link> for the minimal safety record we keep.
            </p>
            <ButtonLink href="/" variant="ghost" className="mt-8">
              Back to home
            </ButtonLink>
          </div>
        )}
      </div>

      {process.env.NODE_ENV !== "production" && USING_MOCK_API && <DevPanel />}
    </div>
  );
}

function ErrorText({ text }: { text: string | null }) {
  if (!text) return null;
  return (
    <p id="flow-error" role="alert" className="mt-3 text-sm text-bad">
      {text}
    </p>
  );
}

function Spinner() {
  return <span aria-hidden className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />;
}

// Dev only: preview each error state. Hidden in production builds.
function DevPanel() {
  const [s, setS] = useState<MockScenario>("ok");
  return (
    <div className="mt-9 rounded-xl border border-dashed border-warn/50 p-4 text-xs text-ink-2">
      <label htmlFor="scenario" className="font-semibold text-warn">
        Dev only: mock scenario (OTP 123456 succeeds)
      </label>
      <select
        id="scenario"
        value={s}
        onChange={(e) => {
          const v = e.target.value as MockScenario;
          setS(v);
          setMockScenario(v);
        }}
        className="mt-2 block w-full rounded-lg border border-line bg-bg px-3 py-2"
      >
        <option value="ok">Everything works</option>
        <option value="wrong_otp">Wrong OTP</option>
        <option value="expired">OTP expired</option>
        <option value="rate_limited">Rate limited</option>
        <option value="network">Network error</option>
        <option value="no_account">No account for number</option>
      </select>
    </div>
  );
}
