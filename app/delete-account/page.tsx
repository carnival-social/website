import type { Metadata } from "next";
import Link from "next/link";
import { DeleteFlow } from "@/components/DeleteFlow";

export const metadata: Metadata = {
  title: "Delete your account",
  description: "Request deletion of your Carnival account and data. Verify your phone number with a one-time code.",
  robots: { index: true, follow: true },
};

export default function DeleteAccountPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-14">
      <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Delete your Carnival account</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2">
        You can delete your account and data here, without opening the app. Verify your phone number with a
        one-time code, then confirm. You can also delete in the app: <strong className="text-ink">Profile → Settings → Delete account</strong>.
      </p>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-5">
          <section className="rounded-3xl border border-line bg-surface p-6">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <span aria-hidden className="text-bad">✕</span> What gets deleted
            </h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-ink-2 marker:text-bad">
              <li>Your profile and photos</li>
              <li>Your matches and messages</li>
              <li>Your push notification tokens</li>
            </ul>
            <p className="mt-3 text-sm text-ink-3">Deleted permanently, straight away.</p>
          </section>
          <section className="rounded-3xl border border-line bg-surface p-6">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <span aria-hidden className="text-warn">!</span> What we keep
            </h2>
            <p className="mt-3 leading-relaxed text-ink-2">
              A minimal safety record: your phone number, an internal account ID, the time of deletion, and any
              reports made by or about you. This stops a reported person being paired with the same user again and
              lets us meet legal obligations. Backups are overwritten on a regular cycle.
            </p>
            <p className="mt-3 text-sm text-ink-3">
              Details in our <Link href="/privacy#6-retention" className="underline">Privacy Policy</Link>.
            </p>
          </section>
          <p className="text-sm text-ink-3">
            Can&apos;t verify your number? <Link href="/support" className="underline">Contact support</Link>.
          </p>
        </div>
        <DeleteFlow />
      </div>
    </div>
  );
}
