import { StoreButtons } from "@/components/StoreButtons";
import { DeviceFrame } from "@/components/DeviceFrame";
import { Screenshots } from "@/components/Screenshots";

const steps = [
  { n: "1", title: "The Wheel opens", body: "Every day, for a short window, the Wheel opens in your area." },
  { n: "2", title: "Get paired", body: "You're paired with someone nearby who fits what you're both looking for." },
  { n: "3", title: "Lock or spin", body: "Like what you see? Lock. Not feeling it? Spin on to the next person." },
  { n: "4", title: "Match and chat", body: "When you both lock, it's a match and you can start talking." },
];

const safety = [
  { title: "18+ only", body: "Carnival is for adults aged 18 and over." },
  { title: "Report or unmatch", body: "Available in every chat, any time. Reports are reviewed." },
  { title: "Your details stay private", body: "Other users never see your phone number or exact location." },
  { title: "You're in control", body: "Delete your account whenever you like, in the app or on the web." },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-primary/30 blur-[120px]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-10 pt-16 md:grid-cols-[1.1fr_0.9fr] md:pt-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Now on iOS and Android
            </p>
            <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
              Spin the Wheel,
              <br />
              <span className="glow-text font-script font-normal">meet someone nearby</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-2">
              Carnival turns dating into a daily event. When the Wheel opens, you&apos;re paired with
              people close to you. Lock to match, then chat.
            </p>
            <div id="download" className="mt-9 scroll-mt-40">
              <StoreButtons />
            </div>
          </div>
          <div className="mx-auto w-[min(70vw,300px)] md:w-[300px] md:rotate-3">
            <DeviceFrame src="/screenshots/02.png" label="The Wheel lobby" />
          </div>
        </div>
      </section>

      <section id="how-it-works" aria-labelledby="how" className="mx-auto mt-24 max-w-6xl scroll-mt-24 px-5">
        <h2 id="how" className="text-3xl font-bold md:text-4xl">How it works</h2>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.n} className="rounded-3xl border border-line bg-surface p-6">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-primary text-sm font-bold">{s.n}</span>
              <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <Screenshots />

      <section id="safety" aria-labelledby="safe" className="mx-auto mt-16 max-w-6xl scroll-mt-24 px-5">
        <h2 id="safe" className="text-3xl font-bold md:text-4xl">Built with safety in mind</h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2">
          {safety.map((s) => (
            <li key={s.title} className="rounded-3xl border border-line bg-gradient-to-br from-elevated to-surface p-7">
              <h3 className="text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-ink-2">{s.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
