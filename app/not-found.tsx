import { ButtonLink } from "@/components/Button";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-32 text-center">
      <p className="font-script text-6xl glow-text">404</p>
      <h1 className="mt-4 text-3xl font-bold">This page left the carnival</h1>
      <p className="mt-3 text-ink-2">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <ButtonLink href="/" className="mt-8">Back to home</ButtonLink>
    </div>
  );
}
