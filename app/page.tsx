import Image from "next/image";

import HeroProductCarousel from "@/components/home/HeroProductCarousel";
import { CHECKOUT_URL } from "@/lib/checkout";

const quickSpecs = ["14-inch laptop", "Focus OS", "8GB RAM", "256GB SSD"];

const techSpecs = [
  {
    category: "Size",
    value: "14\"",
  },
  {
    category: "Memory",
    value: "8GB RAM",
  },
  {
    category: "Storage",
    value: "256GB SSD",
  },
  {
    category: "Display",
    value: "1920x1080",
  },
  {
    category: "Processor",
    value: "Intel N4500",
  },
  {
    category: "Operating System",
    value: "Focus OS",
  },
  {
    category: "Keyboard",
    value: "English keyboard",
  },
  {
    category: "Finish",
    value: "Silver",
  },
];

const researchStats = [
  {
    stat: "23 min",
    copy: "is how long it takes the average person to refocus on a task after a single interruption.",
    source: "Gloria Mark, UC Irvine",
    href: "https://news.gallup.com/businessjournal/23146/too-many-interruptions-work.aspx",
  },
  {
    stat: "2.5 hrs",
    copy: "a day is the average time people spend on social media and video, more than double the hour most authors get to write.",
    source: "DataReportal / GWI, 2026",
    href: "https://datareportal.com/reports/digital-2026-global-overview-report",
  },
  {
    stat: "186×",
    copy: "a day is how often the average American checks their phone, about once every five waking minutes.",
    source: "Reviews.org, 2026",
    href: "https://www.reviews.org/mobile/cell-phone-addiction/",
  },
  {
    stat: "47%",
    copy: "of our waking hours are spent thinking about something other than what we are doing.",
    source: "Killingsworth & Gilbert, Harvard",
    href: "https://news.harvard.edu/gazette/story/2010/11/wandering-mind-not-a-happy-mind/",
  },
];

const distractionCostStudies = [
  {
    outcome: "Faster work, but more stress",
    copy: "When people are interrupted, they finish the task faster to compensate, but pay for it with more stress, frustration, time pressure, and effort.",
    source: "Mark, Gudith & Klocke, CHI 2008",
    href: "https://ics.uci.edu/~gmark/chi08-mark.pdf",
  },
  {
    outcome: "Unfinished work leaves a residue",
    copy: "Switching tasks before finishing leaves attention residue: part of your mind stays stuck on the last task, dragging down focus and accuracy on the next one.",
    source: "Leroy, OBHDP, 2009",
    href: "https://ideas.repec.org/a/eee/jobhdp/v109y2009i2p168-181.html",
  },
  {
    outcome: "Multitaskers filter distraction worse",
    copy: "A Stanford study found that heavy media multitaskers were more easily pulled off task by irrelevant information and worse at filtering it out.",
    source: "Ophir, Nass & Wagner, PNAS, 2009",
    href: "https://www.pnas.org/doi/10.1073/pnas.0903620106",
  },
];

const blockedItems = [
  "Social media feeds and short-form video",
  "Streaming and entertainment",
  "News sites and clickbait",
  "Games and app stores",
];

const allowedItems = [
  "Approved research and author websites only",
  "Reference tools and digital libraries",
  "Pre-installed writing and manuscript apps",
  "Grammar, dictionary, and style resources",
];

const benefits = [
  {
    title: "Make your writing hour count",
    copy: "Most authors get about an hour a day to write. Focus OS makes that hour impossible to waste, because there's nothing on the device but your manuscript and the tools that serve it.",
  },
  {
    title: "Distractions removed",
    copy: "Social media, short-form video, streaming, news, and games are blocked, so your laptop opens straight into writing mode, not distraction mode.",
  },
  {
    title: "A curated, writing-focused internet",
    copy: "A firewall built into Focus OS only allows a curated list of research and author websites, so the open internet can't derail your draft.",
  },
];

const approvedSiteGroups = [
  {
    category: "Research",
    sites: [
      { title: "Wikipedia", domain: "wikipedia.org", favicon: "/approved-sites/wikipedia.png" },
      { title: "Britannica", domain: "britannica.com", favicon: "/approved-sites/britannica.png" },
      { title: "Library of Congress", domain: "loc.gov", favicon: "/approved-sites/loc.png" },
      { title: "JSTOR", domain: "jstor.org", favicon: "/approved-sites/jstor.png" },
    ],
  },
  {
    category: "Writing apps",
    sites: [
      { title: "Reedsy", domain: "reedsy.com", favicon: "/approved-sites/reedsy.png" },
      { title: "Novlr", domain: "novlr.com", favicon: "/approved-sites/novlr.png" },
      { title: "Dabble", domain: "dabblewriter.com", favicon: "/approved-sites/dabblewriter.png" },
      { title: "Celtx", domain: "celtx.com", favicon: "/approved-sites/celtx.png" },
    ],
  },
  {
    category: "Grammar & reference",
    sites: [
      { title: "Dictionary.com", domain: "dictionary.com", favicon: "/approved-sites/dictionary.png" },
      { title: "Merriam-Webster", domain: "merriam-webster.com", favicon: "/approved-sites/merriam-webster.png" },
      { title: "GrammarBook.com", domain: "grammarbook.com", favicon: "/approved-sites/grammarbook.png" },
      { title: "WordCounter", domain: "wordcounter.net", favicon: "/approved-sites/wordcounter.jpg" },
    ],
  },
];

const laptopImages = [
  {
    src: "/laptop/laptop-extra.jpg",
    alt: "Laptop for Writers 14-inch laptop open from the back",
    label: "Clean shell",
  },
  {
    src: "/laptop/laptop-angle.jpg",
    alt: "Laptop for Writers 14-inch laptop keyboard view",
    label: "Keyboard view",
  },
  {
    src: "/laptop/laptop-side.jpg",
    alt: "Laptop for Writers 14-inch laptop side profile",
    label: "Side profile",
  },
  {
    src: "/laptop/laptop-open-side.jpg",
    alt: "Laptop for Writers 14-inch laptop port detail",
    label: "Port detail",
  },
];

const heroLaptopImages = [
  laptopImages[0],
  laptopImages[1],
  laptopImages[2],
  laptopImages[3],
  {
    src: "/laptop/laptop-detail.jpg",
    alt: "Laptop for Writers 14-inch laptop detail view",
    label: "Detail view",
  },
];

const faqs = [
  {
    question: "Can I use social media or YouTube on Laptop for Writers?",
    answer:
      "No. Focus OS blocks social media, short-form video, streaming, news, and games. The device is built to open into writing mode so your limited writing time is not lost to feeds.",
  },
  {
    question: "What can I actually do on it?",
    answer:
      "Write, research, and edit. Focus OS allows a curated list of research and author websites and comes with writing apps pre-installed, so you have everything you need to draft and revise a book or script.",
  },
  {
    question: "Why block everything else?",
    answer:
      "Because focus is finite. Most authors get about an hour a day to write, and a single interruption can take more than 20 minutes to recover from. Removing the distraction entirely is the surest way to actually finish your manuscript.",
  },
  {
    question: "What if a website I need is not on the approved list?",
    answer:
      "Email support@laptopforwriters.com to request it. We review requests and add sites that fit the research and writing purpose of Laptop for Writers.",
  },
];

function ExternalArticleIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="h-3.5 w-3.5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    >
      <path d="M6 4H4.75A2.75 2.75 0 0 0 2 6.75v4.5A2.75 2.75 0 0 0 4.75 14h4.5A2.75 2.75 0 0 0 12 11.25V10" />
      <path d="M9 2h5v5" />
      <path d="M8 8 14 2" />
    </svg>
  );
}

export default function Home() {
  return (
    <main id="top" className="w-full bg-white text-slate-950">
      <section className="overflow-hidden border-b border-slate-200 bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_74%,#f7fafc_100%)]">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.03fr_0.97fr] lg:items-center lg:px-8 lg:py-16">
          <div className="max-w-3xl">
            <p className="reveal-up mb-5 inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800">
              Built for focused writing
            </p>
            <h1 className="reveal-up reveal-delay-1 max-w-4xl text-4xl font-semibold leading-[1.02] tracking-normal text-slate-950 sm:text-5xl lg:text-6xl">
              A laptop that keeps you writing.
            </h1>
            <p className="reveal-up reveal-delay-2 mt-6 max-w-2xl text-lg leading-8 text-slate-700 sm:text-xl">
              Laptop for Writers is a 14-inch laptop running Focus OS, a distraction-free operating system that blocks social media, video, news, and entertainment. Only research and author tools open, so the one hour a day you have to write is spent writing.
            </p>
            <div className="reveal-up reveal-delay-3 mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href={CHECKOUT_URL}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-slate-950 px-7 text-base font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2"
              >
                Buy now
              </a>
              <a
                href="#included"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-300 px-7 text-base font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:border-slate-950 hover:bg-white focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2"
              >
                See what is included
              </a>
            </div>
            <div className="reveal-up reveal-delay-4 mt-8 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
              {quickSpecs.map((spec) => (
                <div key={spec} className="border-l-2 border-sky-500 pl-3 text-sm font-semibold text-slate-800">
                  {spec}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:pl-4">
            <div className="hero-device overflow-hidden rounded-lg border border-slate-200 bg-[#f8fbff] shadow-[0_28px_90px_rgba(15,23,42,0.16)]">
              <HeroProductCarousel images={heroLaptopImages} />
              <div className="flex items-center justify-between gap-4 border-t border-slate-200 bg-white/72 px-5 py-4">
                <div>
                  <p className="text-sm font-medium text-slate-500">Laptop for Writers</p>
                  <p className="text-3xl font-semibold text-slate-950">$599</p>
                </div>
                <p className="max-w-52 text-right text-sm leading-6 text-slate-600">
                  Includes your laptop and Focus OS setup.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid w-full max-w-7xl gap-4 px-4 py-6 sm:grid-cols-3 sm:px-6 lg:px-8">
          {benefits.map((benefit) => (
            <article key={benefit.title} className="scroll-reveal lift-card rounded-lg border border-slate-200 bg-white p-5 hover:border-sky-200">
              <h2 className="text-lg font-semibold text-slate-950">{benefit.title}</h2>
              <p className="mt-3 leading-7 text-slate-600">{benefit.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-b border-slate-200 bg-slate-950 text-white">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:px-8 lg:py-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-300">The distraction crisis</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
              Distraction is the reason most books never get written.
            </h2>
            <p className="mt-5 leading-8 text-slate-300">
              If you only have an hour a day to write, a single trip to a feed can swallow it. The research on how distraction fractures focus is sobering.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {researchStats.map((item) => (
              <a
                key={item.copy}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="scroll-reveal lift-card dark-lift rounded-lg border border-white/10 bg-white/[0.06] p-5 transition hover:border-sky-300/40 hover:bg-white/[0.1] focus:outline-none focus:ring-2 focus:ring-white"
              >
                <p className="text-4xl font-semibold text-white">{item.stat}</p>
                <p className="mt-3 text-sm leading-6 text-slate-200">{item.copy}</p>
                <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">
                  <span>{item.source}</span>
                  <ExternalArticleIcon />
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-[linear-gradient(180deg,#f7fbff_0%,#eef6ff_100%)]">
        <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-700">What distraction costs writers</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
              When your hour gets scattered, the draft never grows.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-700">
              Finishing a book or script takes sustained, uninterrupted attention. Studies on interruptions, task-switching, and multitasking all point the same way: every distraction has a cost, and that cost is paid out of your writing time.
            </p>
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {distractionCostStudies.map((study) => (
              <a
                key={study.outcome}
                href={study.href}
                target="_blank"
                rel="noreferrer"
                className="scroll-reveal lift-card rounded-lg border border-slate-200 bg-white p-6 transition hover:border-sky-300 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2"
              >
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-sky-700">
                  <span>{study.source}</span>
                  <ExternalArticleIcon />
                </p>
                <h3 className="mt-4 text-xl font-semibold leading-7 text-slate-950">{study.outcome}</h3>
                <p className="mt-4 leading-7 text-slate-700">{study.copy}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="included" className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:px-8 lg:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-700">Write without the noise</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
              Protect your focus with Laptop for Writers.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-700">
              Reclaim your writing hour. Laptop for Writers gives you the research and author tools you need while shutting out the endless feeds, autoplay video, and digital traps that quietly eat your time.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="scroll-reveal lift-card rounded-lg border border-rose-200 bg-rose-50 p-6">
              <h3 className="text-xl font-semibold text-rose-950">Designed to block</h3>
              <ul className="mt-5 space-y-3">
                {blockedItems.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-rose-950">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-rose-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="scroll-reveal lift-card rounded-lg border border-emerald-200 bg-emerald-50 p-6">
              <h3 className="text-xl font-semibold text-emerald-950">Allowed for writing</h3>
              <ul className="mt-5 space-y-3">
                {allowedItems.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-emerald-950">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-700">The approved list</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
              Our firewall only allows research and author websites.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-700">
              Laptop for Writers uses an approved whitelist of websites. If a site is not on that list, our built-in firewall blocks it. The examples shown here are some of the research, writing, and reference sites you can reach.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://pagecow.com/browse"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:border-slate-950 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2"
              >
                View our whitelist
              </a>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {approvedSiteGroups.map((group) => (
              <article key={group.category} className="scroll-reveal lift-card rounded-lg border border-slate-200 bg-white p-5">
                <h3 className="text-lg font-semibold text-slate-950">{group.category}</h3>
                <div className="mt-4 space-y-3">
                  {group.sites.map((site) => (
                    <div key={site.domain} className="flex items-center gap-3 rounded-md bg-white p-3 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(15,23,42,0.08)]">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white ring-1 ring-slate-200">
                        <Image
                          src={site.favicon}
                          alt={`${site.title} favicon`}
                          width={24}
                          height={24}
                          loading="eager"
                          unoptimized
                          className="h-6 w-6 object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-950">{site.title}</p>
                        <p className="truncate text-xs text-slate-500">{site.domain}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="tech-specs" className="scroll-mt-20 border-b border-slate-200 bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)]">
        <div className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-700">Tech Specs</p>
          <div className="scroll-reveal mt-8 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
            {techSpecs.map((spec) => (
              <div
                key={spec.category}
                className="grid gap-2 border-b border-slate-200 px-5 py-4 last:border-b-0 sm:grid-cols-[0.36fr_0.64fr] sm:px-6"
              >
                <p className="text-sm font-semibold text-slate-500">{spec.category}</p>
                <p className="text-base font-semibold text-slate-950">{spec.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-[#f8fbff]">
        <div className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6 lg:py-20">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.18em] text-sky-700">FAQ</p>
          <div className="scroll-reveal mt-8 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group bg-white p-6 transition open:bg-slate-50">
                <summary className="cursor-pointer list-none text-lg font-semibold text-slate-950">
                  {faq.question}
                </summary>
                <p className="mt-4 leading-7 text-slate-700">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 border-b border-slate-200 bg-white">
        <div className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.18em] text-sky-700">Contact</p>
          <h2 className="mt-4 text-center text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
            Still have questions?
          </h2>
          <p className="scroll-reveal mx-auto mt-6 max-w-2xl text-center text-lg leading-8 text-slate-700">
            Email us at{" "}
            <a
              href="mailto:support@laptopforwriters.com"
              className="font-semibold text-slate-950 underline decoration-sky-400 decoration-2 underline-offset-4 transition hover:text-sky-800"
            >
              support@laptopforwriters.com
            </a>{" "}
          </p>
        </div>
      </section>

      <section className="bg-[linear-gradient(135deg,#020617_0%,#0f172a_58%,#083344_100%)] px-4 py-14 text-white sm:px-6 lg:px-8">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-300">Ready to write</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
              Protect your writing hour with Laptop for Writers
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-slate-300">
              Laptop for Writers keeps your writing time focused, quiet, and free of distractions.
            </p>
          </div>
          <a
            href={CHECKOUT_URL}
            className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-white px-7 text-base font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-950"
          >
            Buy now
          </a>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-slate-50 px-4 py-5 sm:px-6 lg:px-8">
        <p className="mx-auto max-w-5xl text-center text-xs leading-5 text-slate-500">
          Laptop for Writers is owned and operated by McCarty Ventures Inc.
        </p>
      </footer>
    </main>
  );
}
