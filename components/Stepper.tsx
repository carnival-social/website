export function Stepper({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className="flex items-center" aria-label="Progress">
      {steps.map((s, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={s} className="flex flex-1 items-center last:flex-none" aria-current={active ? "step" : undefined}>
            <span className="flex items-center gap-2">
              <span
                className={`grid h-8 w-8 place-items-center rounded-full text-xs font-bold transition ${
                  done ? "bg-ok text-bg" : active ? "bg-primary text-white" : "border border-line text-ink-3"
                }`}
              >
                {done ? "✓" : i + 1}
              </span>
              <span className={`hidden text-sm sm:inline ${active ? "text-ink" : "text-ink-3"}`}>{s}</span>
            </span>
            {i < steps.length - 1 && <span className={`mx-3 h-px flex-1 ${done ? "bg-ok" : "bg-line"}`} />}
          </li>
        );
      })}
    </ol>
  );
}
