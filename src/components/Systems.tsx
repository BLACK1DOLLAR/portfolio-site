"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import GradientSeam from "./GradientSeam";
import { withBasePath } from "@/lib/basePath";

type SystemLink = {
  label: "Repo" | "Demo" | "Write-up" | "Phone demo" | "Staff inbox";
  href: string;
};

type System = {
  index: string;
  category: string;
  name: string;
  /** Short name typed large across the card banner. */
  wordmark: string;
  /** Optional screenshot (path under /public); the wordmark sits over it. */
  image?: string;
  summary: string;
  stats: [string, string][];
  tags: string[];
  gradient: string;
  /** Rendered only when href is non-empty. */
  links?: SystemLink[];
};

const systems: System[] = [
  {
    index: "01",
    category: "AI / ML Engineering",
    name: "Ranvier AI",
    wordmark: "Ranvier AI",
    image: "/images/projects/ranvier.jpg",
    summary:
      "WhatsApp-accessible medical study copilot: textbook summaries, detailed explanations and multiple-choice drills, served by backend LLM inference with structured RAG retrieval over medical textbooks and a Redis cache for sub-second responses.",
    stats: [
      ["Sub-second", "Response latency"],
      ["RAG", "Over medical textbooks"],
    ],
    tags: ["Node.js", "Express", "Python", "Vector DBs", "Redis", "OpenAI API", "Webhooks"],
    gradient: "from-[#1c1330] via-[#0f0c1e] to-[#08080a]",
    links: [
      { label: "Repo", href: "" }, // TODO: Ranvier AI repo URL (or leave empty if private)
      { label: "Demo", href: "https://black1dollar.github.io/Ranviar-/" },
      { label: "Write-up", href: withBasePath("/case-studies/ranvier-ai/") },
    ],
  },
  {
    index: "02",
    category: "Full-Stack Web Architecture",
    name: "NIMSA South East Regional Portal & Voting Engine",
    wordmark: "NIMSA South East",
    image: "/images/projects/nimsa-southeast.jpg",
    summary:
      "The official regional portal for the Nigerian Medical Students' Association, South East, across 19 university chapters, with Paystack-backed member verification and dues collection, and a live-election voting engine with real-time leaderboards.",
    stats: [
      ["50,000+", "Verified votes processed"],
      ["19", "University chapters"],
    ],
    tags: ["Node.js", "Express", "React", "PostgreSQL", "EJS", "Paystack API", "Render"],
    gradient: "from-[#132018] via-[#0d1612] to-[#08080a]",
    links: [
      { label: "Repo", href: "" }, // TODO: portal repo URL (or leave empty if private)
      { label: "Demo", href: "https://www.nimsase.com.ng/" },
      { label: "Write-up", href: "" }, // TODO: write-up URL
    ],
  },
  {
    index: "03",
    category: "Health-Tech · Buildathon",
    name: "CoverMe",
    wordmark: "CoverMe",
    image: "/images/projects/coverme.jpg",
    summary:
      "A voice-first app for Nigerian NHIA and HMO enrollees when care goes wrong: hold to talk or type what happened, in English or Pidgin, and start a case with your HMO. Includes a rights guide and one-tap emergency help. Built with a team for the IntroTech Buildathon 2026.",
    stats: [
      ["English + Pidgin", "Voice or typed reports"],
      ["2026", "IntroTech Buildathon"],
    ],
    tags: ["Full-Stack", "Health-Tech", "Voice Input", "Team Build"],
    gradient: "from-[#2a1710] via-[#170f0c] to-[#08080a]",
    links: [
      { label: "Demo", href: "https://coverme-yd8v.onrender.com/" },
      { label: "Repo", href: "" }, // TODO: CoverMe repo URL (or leave empty if private)
    ],
  },
  {
    index: "04",
    category: "Workflow Automation",
    name: "FlowOps",
    wordmark: "FlowOps",
    image: "/images/projects/flowops.jpg",
    summary:
      "A visual workflow-automation builder: chain webhook, cron and manual triggers with branching, loops, waits, custom JavaScript and LLM steps (Anthropic, OpenAI-compatible or Gemini). Credentials are encrypted on the server, and every save is kept as a restorable version.",
    stats: [
      ["AES-256-GCM", "Encrypted credentials"],
      ["50", "Versions kept per workflow"],
    ],
    tags: ["React", "Webhooks", "Cron", "LLM Nodes", "Sandboxed JS"],
    gradient: "from-[#2e1a1a] via-[#3a201c] to-[#08080a]",
    links: [
      { label: "Repo", href: "" }, // TODO: FlowOps repo URL (or leave empty if private)
      { label: "Demo", href: "https://flowops-dzsr.onrender.com/" },
    ],
  },
  {
    index: "05",
    category: "AI Customer Support",
    name: "LiveSupport for Restaurants",
    wordmark: "LiveSupport",
    image: "/images/projects/livesupport.jpg",
    summary:
      "AI customer support for restaurants: WhatsApp and web chat in one inbox, an AI agent that answers from real order and menu data, and staff who handle the escalations. Auto, Assist and Manual modes let the restaurant decide how much the AI does on its own.",
    stats: [
      ["3", "AI modes: Auto, Assist, Manual"],
      ["~60", "Live-test scenarios on the real model"],
    ],
    tags: ["Node.js", "Express", "React", "PostgreSQL", "pgvector", "Redis", "Socket.io", "Gemini", "RAG"],
    gradient: "from-[#10252b] via-[#12303a] to-[#08080a]",
    links: [
      { label: "Phone demo", href: "https://livesupport-2khl.onrender.com/phone/" },
      { label: "Staff inbox", href: "https://livesupport-2khl.onrender.com/inbox" },
      { label: "Repo", href: "" }, // TODO: LiveSupport repo URL (or leave empty if private)
    ],
  },
  {
    index: "06",
    category: "Health-Tech · AI Assistant",
    name: "AI Doctor",
    wordmark: "AI Doctor",
    image: "/images/projects/ai-doctor.jpg",
    summary:
      "An AI health assistant: a clerking chat that asks one question at a time and hands over to human doctors, plus a cycle tracker and fitness & vitals tracking. It gives general guidance only and never prescribes; a red-flag check runs before the AI and routes emergencies straight to doctors.",
    stats: [
      ["Red-flag check", "Runs before the AI replies"],
      ["Gemini / Claude", "Switchable AI provider"],
    ],
    tags: ["React", "TypeScript", "Vite", "Tailwind", "Supabase", "Postgres RLS", "Realtime", "Edge Functions"],
    gradient: "from-[#10281f] via-[#143626] to-[#08080a]",
    links: [
      { label: "Demo", href: "https://aidoc-dyk9.onrender.com/" },
      { label: "Repo", href: "" }, // TODO: AI Doctor repo URL (or leave empty if private)
    ],
  },
];

export default function Systems() {
  return (
    <section id="systems" className="relative bg-bg py-28 md:py-36 px-6 md:px-10 overflow-hidden">
      <GradientSeam color="rgba(201,255,91,0.35)" flip />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-16">
          <span className="uppercase tracking-[0.3em] text-xs text-accent">
            Featured Systems
          </span>
          <h2 className="font-display text-4xl md:text-6xl mt-4 max-w-3xl text-balance">
            AI products, payment-ready platforms &amp; workflow automation.
          </h2>
          <p className="text-fg-dim text-base md:text-lg leading-relaxed mt-6 max-w-2xl">
            Recent products built end to end: a WhatsApp AI study assistant, a Paystack-backed
            association portal, a workflow-automation builder, an AI support desk for restaurants,
            an AI health assistant, and an app for health-plan enrollees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {systems.map((s, i) => (
            <motion.article
              key={s.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: "easeOut" }}
              className="group relative flex flex-col border border-line bg-bg-alt overflow-hidden md:[&:last-child:nth-child(odd)]:col-span-2"
            >
              <div className={`relative h-52 w-full overflow-hidden bg-gradient-to-br ${s.gradient}`}>
                {s.image && (
                  <Image
                    src={withBasePath(s.image)}
                    alt={`Screenshot of ${s.name}`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                )}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,90,43,0.18),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(201,255,91,0.10),transparent_50%)] transition-transform duration-700 ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <span className="absolute top-5 left-5 font-display text-2xl text-white/50 drop-shadow-lg">
                  {s.index}
                </span>
                <span
                  aria-hidden
                  className="absolute bottom-5 left-5 right-5 font-display text-4xl md:text-5xl leading-none tracking-tight text-white drop-shadow-lg text-balance"
                >
                  {s.wordmark}
                </span>
                <span className="absolute top-5 right-5 max-w-[60%] text-right text-[10px] uppercase tracking-widest px-3 py-1 border border-white/40 text-white bg-black/30 backdrop-blur-sm">
                  {s.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6 md:p-7">
                <h3 className="font-display text-2xl md:text-3xl mb-3 text-balance">{s.name}</h3>
                <p className="text-sm text-fg-dim leading-relaxed mb-6">{s.summary}</p>

                <div className="grid grid-cols-2 gap-6 border-t border-line pt-6 mb-6">
                  {s.stats.map(([stat, label]) => (
                    <div key={label}>
                      <div className="font-display text-2xl md:text-3xl">{stat}</div>
                      <div className="text-fg-dim text-[11px] uppercase tracking-widest mt-2">
                        {label}
                      </div>
                    </div>
                  ))}
                </div>

                {s.links?.some((l) => l.href) && (
                  <div className="flex flex-wrap gap-x-5 gap-y-2 mb-6">
                    {s.links
                      .filter((l) => l.href)
                      .map((l) => {
                        const external = /^https?:\/\//.test(l.href);
                        return (
                          <a
                            key={l.label}
                            href={l.href}
                            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            data-cursor-hover
                            aria-label={`${s.name}: ${l.label}`}
                            className="group/link inline-flex min-h-11 items-center text-xs uppercase tracking-widest hover:text-accent transition-colors"
                          >
                            <span className="border-b border-fg/40 pb-1 group-hover/link:border-accent transition-colors">
                              {l.label} <span aria-hidden>↗</span>
                            </span>
                          </a>
                        );
                      })}
                  </div>
                )}

                <div className="mt-auto flex flex-wrap gap-2">
                  {s.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] uppercase tracking-wide text-fg-dim border border-line px-2.5 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
