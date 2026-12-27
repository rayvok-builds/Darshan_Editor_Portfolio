import { portfolio } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="relative w-full bg-[#0A0A0A]">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-14 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A3A3A3]">
        <p>
          © {portfolio.personal.copyrightYear} {portfolio.personal.name}. All
          rights reserved.
        </p>
        <p className="text-[#F0EEE9]/80">{portfolio.footer.closingLine}</p>
      </div>
    </footer>
  );
}
