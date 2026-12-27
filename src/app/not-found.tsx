import Link from "next/link";
import { portfolio } from "@/data/portfolio";

export default function NotFound() {
  return (
    <main className="min-h-[100svh] w-full bg-[#101010] text-[#F0EEE9] flex flex-col items-center justify-center px-6 text-center">
      <p className="text-[11px] font-display tracking-[0.28em] text-[#B7A58A] uppercase">
        404 · SCENE NOT FOUND
      </p>
      <h1 className="mt-4 font-display text-4xl sm:text-6xl font-medium tracking-[-0.03em]">
        {portfolio.personal.name}
      </h1>
      <p className="mt-4 text-sm sm:text-base text-[#A3A3A3] max-w-md">
        The frame you are looking for is not part of this reel.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center border border-white/25 px-7 py-3.5 text-xs font-display tracking-[0.22em] uppercase hover:border-[#B7A58A] hover:text-[#B7A58A] transition-colors"
      >
        BACK TO PORTFOLIO
      </Link>
    </main>
  );
}
