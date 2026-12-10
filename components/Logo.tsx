import Image from "next/image";
import Link from "next/link";

export function Logo({ size = 36 }: { size?: number }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Carnival home">
      <Image src="/logo.png" alt="" width={size} height={size} className="rounded-[22%]" priority />
      <span className="font-script text-2xl leading-none">Carnival</span>
    </Link>
  );
}
