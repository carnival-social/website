import { DeviceFrame } from "./DeviceFrame";

// Swap the files in /public/screenshots (1320x2868 PNGs) to update the gallery.
export const SCREENSHOTS = [
  { src: "/screenshots/01.png", label: "Sign in with your phone number" },
  { src: "/screenshots/02.png", label: "The Wheel lobby" },
  { src: "/screenshots/03.png", label: "Paired with someone nearby" },
  { src: "/screenshots/04.png", label: "It's a match" },
  { src: "/screenshots/05.png", label: "Chat with your matches" },
  { src: "/screenshots/06.png", label: "Report or unmatch anytime" },
];

export function Screenshots() {
  return (
    <section aria-labelledby="shots" className="mt-28">
      <div className="mx-auto max-w-6xl px-5">
        <h2 id="shots" className="text-3xl font-bold md:text-4xl">
          See it in action
        </h2>
      </div>
      <ul
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto px-[var(--gutter)] pb-8 scroll-px-[var(--gutter)] [--gutter:1.25rem] md:[--gutter:max(1.25rem,calc((100vw-72rem)/2+1.25rem))]"
        tabIndex={0}
        aria-label="App screenshots"
      >
        {SCREENSHOTS.map((s) => (
          <li key={s.src} className="w-[220px] shrink-0 snap-start md:w-[250px]">
            <DeviceFrame src={s.src} label={s.label} />
            <p className="mt-4 text-center text-sm text-ink-2">{s.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
