import Image from "next/image";
import { SITE } from "@/lib/site";

function StoreButton({
  href,
  icon,
  kicker,
  name,
}: {
  href: string;
  icon: string;
  kicker: string;
  name: string;
}) {
  return (
    <a
      href={href}
      className="group flex w-full items-center gap-4 rounded-2xl border border-line bg-surface px-4 py-3 sm:inline-flex sm:w-auto sm:min-w-[220px] transition hover:-translate-y-0.5 hover:border-primary-light hover:shadow-[0_12px_30px_-12px_#6d28d9aa] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-light"
    >
      <Image
        src={icon}
        alt=""
        width={40}
        height={40}
        className="h-10 w-10 shrink-0"
      />
      <span className="flex flex-col text-left leading-tight">
        <span className="text-[11px] font-medium uppercase tracking-wide text-ink-3">
          {kicker}
        </span>
        <span className="text-lg font-semibold text-ink">{name}</span>
      </span>
    </a>
  );
}

export function StoreButtons() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
      <StoreButton
        href={SITE.appStoreUrl}
        icon="/app-store.png"
        kicker="Download on the"
        name="App Store"
      />
      <StoreButton
        href={SITE.playStoreUrl}
        icon="/google-play.png"
        kicker="Get it on"
        name="Google Play"
      />
    </div>
  );
}
