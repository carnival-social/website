"use client";

import { useRef } from "react";

const LEN = 6;

export function OtpInput({
  value,
  onChange,
  disabled,
  invalid,
}: {
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
  invalid?: boolean;
}) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const digits = Array.from({ length: LEN }, (_, i) => value[i] ?? "");

  const set = (next: string, focus: number) => {
    onChange(next.slice(0, LEN));
    refs.current[Math.min(focus, LEN - 1)]?.focus();
  };

  return (
    <div className="flex justify-between gap-2 sm:gap-3" role="group" aria-label="6-digit code">
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          value={d}
          disabled={disabled}
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          maxLength={1}
          aria-label={`Digit ${i + 1}`}
          aria-invalid={invalid}
          className={`h-14 w-full min-w-0 rounded-xl border bg-bg text-center text-2xl font-semibold outline-none transition focus:border-primary-light focus:ring-2 focus:ring-primary/40 disabled:opacity-50 ${
            invalid ? "border-bad" : "border-line"
          }`}
          onChange={(e) => {
            const c = e.target.value.replace(/\D/g, "").slice(-1);
            if (!c) return;
            set(value.slice(0, i) + c + value.slice(i + 1), i + 1);
          }}
          onKeyDown={(e) => {
            if (e.key === "Backspace") {
              e.preventDefault();
              if (d) set(value.slice(0, i) + value.slice(i + 1), i);
              else if (i > 0) set(value.slice(0, i - 1) + value.slice(i), i - 1);
            } else if (e.key === "ArrowLeft") refs.current[i - 1]?.focus();
            else if (e.key === "ArrowRight") refs.current[i + 1]?.focus();
          }}
          onPaste={(e) => {
            const p = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, LEN);
            if (!p) return;
            e.preventDefault();
            set(p, p.length);
          }}
          onFocus={(e) => e.target.select()}
        />
      ))}
    </div>
  );
}
