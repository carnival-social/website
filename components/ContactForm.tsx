"use client";

import { useState } from "react";
import { Button } from "./Button";
import { submitContact } from "@/lib/api";

const field =
  "mt-2 w-full rounded-xl border bg-bg px-4 py-3 outline-none focus:border-primary-light focus:ring-2 focus:ring-primary/40";

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "", company: "" });
  const [errors, setErrors] = useState<Partial<Record<"name" | "email" | "message", string>>>({});
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validate = () => {
    const e: typeof errors = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email address.";
    if (form.message.trim().length < 10) e.message = "Please write at least 10 characters.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  if (sent)
    return (
      <div role="status" className="rounded-3xl border border-ok/40 bg-ok/10 p-7">
        <h3 className="text-lg font-semibold">Message sent</h3>
        <p className="mt-2 text-ink-2">Thanks, we&apos;ll reply to {form.email} as soon as we can.</p>
      </div>
    );

  return (
    <form
      noValidate
      className="space-y-5 rounded-3xl border border-line bg-surface p-6 sm:p-8"
      onSubmit={async (ev) => {
        ev.preventDefault();
        if (!validate()) return;
        setBusy(true);
        setSubmitError("");
        try {
          await submitContact(form);
          setSent(true);
        } catch (err) {
          setSubmitError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
        } finally {
          setBusy(false);
        }
      }}
    >
      {(["name", "email"] as const).map((k) => (
        <div key={k}>
          <label htmlFor={k} className="text-sm font-medium text-ink-2">{k === "name" ? "Name" : "Email"}</label>
          <input
            id={k}
            type={k === "email" ? "email" : "text"}
            value={form[k]}
            aria-invalid={!!errors[k]}
            onChange={(e) => setForm({ ...form, [k]: e.target.value })}
            className={`${field} ${errors[k] ? "border-bad" : "border-line"}`}
          />
          {errors[k] && <p className="mt-1.5 text-sm text-bad">{errors[k]}</p>}
        </div>
      ))}
      {/* Honeypot: off-screen and skipped by keyboard/screen readers; only bots fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.company}
          onChange={(e) => setForm({ ...form, company: e.target.value })}
        />
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium text-ink-2">Message</label>
        <textarea
          id="message"
          rows={5}
          value={form.message}
          aria-invalid={!!errors.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className={`${field} resize-y ${errors.message ? "border-bad" : "border-line"}`}
        />
        {errors.message && <p className="mt-1.5 text-sm text-bad">{errors.message}</p>}
      </div>
      {submitError && (
        <p role="alert" className="text-sm text-bad">{submitError}</p>
      )}
      <Button type="submit" disabled={busy} className="w-full">
        {busy ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
