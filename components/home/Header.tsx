import Image from "next/image";

import { CHECKOUT_URL } from "@/lib/checkout";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/70 bg-white/[0.82] px-4 py-3 shadow-[0_1px_24px_rgba(15,23,42,0.06)] backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4">
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 text-slate-950 transition hover:text-slate-700"
          aria-label="Laptop for Writers home"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center transition group-hover:-translate-y-0.5">
            <Image
              src="/logo-black.png"
              alt=""
              width={1024}
              height={1024}
              className="h-8 w-8 object-contain"
              sizes="32px"
              loading="eager"
            />
          </span>
          <span className="text-[0.9rem] font-semibold leading-none tracking-[-0.01em] sm:text-[1.05rem] md:text-[1.12rem]">
            Laptop for Writers
          </span>
        </a>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <a
            href="#tech-specs"
            className="hidden min-h-10 items-center justify-center rounded-full px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-950 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2 sm:inline-flex"
          >
            Tech Specs
          </a>
          <a
            href="#contact"
            className="inline-flex min-h-9 items-center justify-center rounded-full px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-950 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2 sm:min-h-10 sm:px-4 sm:text-sm"
          >
            Contact
          </a>
          <a
            href={CHECKOUT_URL}
            className="inline-flex min-h-9 items-center justify-center rounded-lg bg-slate-950 px-3.5 text-xs font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2 sm:min-h-11 sm:rounded-full sm:px-5 sm:text-sm"
          >
            Buy now
          </a>
        </div>
      </div>
    </header>
  );
}
