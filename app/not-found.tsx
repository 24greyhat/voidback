import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="text-4xl font-light tracking-[-0.02em]">Page not found</h1>
      <Link
        href="/"
        className="text-sm tracking-wide underline decoration-[var(--cream-dim)] underline-offset-4 hover:decoration-[var(--cream)]"
      >
        Back to Voidback
      </Link>
    </main>
  );
}
