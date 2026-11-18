import { useState } from "react";
import { Link } from "react-router-dom";
import OpsDiagram, { type OpsDiagramKind } from "./OpsDiagram";

type Audience = "all" | "recruiter" | "client";

type SystemCard = {
  to: string;
  audience: string;
  tags: string[];
  diagram: OpsDiagramKind;
  title: string;
  text: string;
  steps: string[];
};

const caseStudies: SystemCard[] = [
  {
    to: "/case-studies/ai-receptionist",
    audience: "client",
    tags: ["CLIENT", "VAPI + N8N"],
    diagram: "branch" as const,
    title: "An AI receptionist, live on a real call in 24 hours",
    text: "Built and shipped a Vapi voice agent plus n8n speed-to-lead pipeline for a mortgage brokerage, verified with a live inbound call the same day: qualified, warm-transferred, and logged to the CRM as a hot lead in 65 seconds.",
    steps: ["Inbound Call (Vapi)", "AI Qualifies Lead", "Book or Transfer", "Logged to CRM"],
  },
  {
    to: "/case-studies/healthcare-front-desk",
    audience: "client",
    tags: ["CLIENT", "GHL + CLAUDE"],
    diagram: "route" as const,
    title: "An AI front desk that books patients in 30 seconds",
    text: "A healthcare speed-to-lead system for a demo clinic: web form and conversational AI intake, LLM triage with human-review fallback, real calendar booking, verified against execution logs, with 16 real bugs found and fixed along the way.",
    steps: ["Patient Submits Form", "GHL Dedupe Lookup", "Claude Triage", "Booked + Alert Sent"],
  },
  {
    to: "/case-studies/dwinvideo",
    audience: "recruiter",
    tags: ["RECRUITER", "AI AGENT PIPELINE"],
    diagram: "split" as const,
    title: "DwinVideo: an AI-operated video editing pipeline",
    text: "Raw talking-head in, branded short out. Transcription-driven cuts, karaoke captions, motion graphics as code, -14 LUFS audio mastering, and a premium bespoke edit tier, run end-to-end by an AI agent watching a Drive folder.",
    steps: ["Raw Video Dropped (Drive)", "Transcribe + Auto-Cut", "Captions + Graphics", "Final.mp4 Delivered"],
  },
  {
    to: "/case-studies/content-pipeline",
    audience: "client recruiter",
    tags: ["CLIENT + RECRUITER", "N8N"],
    diagram: "gate" as const,
    title: "A content pipeline that cannot publish without you",
    text: "Drop a file in a Drive folder, get an AI-written draft, review it, approve it on Telegram, and only then does it go live. Four n8n workflows on one shared queue, with four real bugs documented and an honest account of what is proven and what is not.",
    steps: ["File Dropped (Drive)", "AI Drafts Copy (Claude)", "Human Approves (Telegram)", "Published (FB API)"],
  },
  {
    to: "/case-studies/ecommerce-reconciliation",
    audience: "client recruiter",
    tags: ["CLIENT + RECRUITER", "N8N"],
    diagram: "merge" as const,
    title: "A monthly close that closes itself, until it can't",
    text: "Built an n8n reconciliation engine that pulls Shopify orders, Stripe payouts, and QuickBooks Online ledger entries into one pass, matches them against exact fee and deposit rules, and flags only the transactions a bookkeeper actually needs to look at, each one with the specific reason attached.",
    steps: ["Pull Shopify + Stripe + QBO", "Merge Sources", "Reconcile (Code Node)", "Matched vs Flagged"],
  },
  {
    to: "/case-studies/invoice-reconciliation",
    audience: "client recruiter",
    tags: ["CLIENT + RECRUITER", "N8N"],
    diagram: "audit" as const,
    title: "Invoice reconciliation that names the problem",
    text: "Every Stripe and PayPal payment matched against the open invoice ledger, sorted into one of six named exceptions ranked by severity, and written to a live audit log. Catches the partial payment, the currency mismatch, and the duplicate that would otherwise reach the customer as a double charge.",
    steps: ["Load Invoices + Payments", "Reconcile (Code Node)", "Matched vs Exception", "Logged to Audit Sheet"],
  },
  {
    to: "/case-studies/vapi-ghl-sync",
    audience: "client",
    tags: ["CLIENT", "VAPI + GHL"],
    diagram: "sync" as const,
    title: "Voice AI call data into the CRM, without duplicates",
    text: "A Vapi to GoHighLevel sync in n8n that searches by phone before it writes, so a repeat caller updates their existing record instead of becoming a second one. Handles transfers, blocked caller ID, and payloads too incomplete to safely store.",
    steps: ["Vapi Webhook (Call Ends)", "Normalize + Search Contact", "Update or Create (GHL)", "Synced Response"],
  },
];

const N8N_URL = "https://n8n-automatewithmarwin2026-30r8.onrender.com/";

const filters: { value: Audience; label: string }[] = [
  { value: "all", label: "All" },
  { value: "recruiter", label: "For Recruiters" },
  { value: "client", label: "For Clients" },
];

const FeaturedCaseStudy = () => {
  const [filter, setFilter] = useState<Audience>("all");

  const n8nVisible = filter === "all" || filter === "recruiter";
  const visibleCases = caseStudies.filter(
    (c) => filter === "all" || c.audience.split(" ").includes(filter),
  );
  const count = visibleCases.length + (n8nVisible ? 1 : 0);

  return (
    <section id="case-study" className="border-t border-[color:var(--hairline)] max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <div className="flex flex-wrap items-end justify-between gap-6 mb-8">
        <div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl">Systems in Production</h2>
          <p className="mt-2 text-sm sm:text-base text-muted-foreground">
            Case studies and live infrastructure, filtered by who needs to see them first.
          </p>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter systems by audience">
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
              className="ops-filter"
              aria-pressed={filter === f.value}
              onClick={() => setFilter(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {count} {count === 1 ? "system" : "systems"} shown.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {visibleCases.map((cs) => (
          <article key={cs.to} className="ops-card relative overflow-hidden flex flex-col">
            <div className="ops-card-media">
              <div className="aspect-video">
                <OpsDiagram kind={cs.diagram} />
              </div>
              <ol className="ops-mono flex flex-wrap content-start gap-x-2 gap-y-1 px-5 sm:px-6 pb-4 min-h-[4.5rem] text-[10.5px] tracking-wide text-[hsl(var(--ink-faint))] [counter-reset:step]">
                {cs.steps.map((s) => (
                  <li key={s} className="after:content-['\2192'] after:ml-2 after:opacity-60 last:after:content-none last:text-[hsl(var(--ink-soft))]">
                    {s}
                  </li>
                ))}
              </ol>
            </div>
            <div className="p-5 sm:p-6 flex flex-col flex-1">
              <div className="flex flex-wrap gap-1.5 mb-3" aria-hidden="true">
                {cs.tags.map((t) => (
                  <span key={t} className="ops-chip">{t}</span>
                ))}
              </div>
              <h3 className="font-display font-bold text-lg">{cs.title}</h3>
              <p className="mt-3 text-sm leading-[1.65] text-muted-foreground flex-1">{cs.text}</p>
              <Link
                to={cs.to}
                className="ops-link mt-4 inline-flex items-center gap-1 text-sm font-semibold after:absolute after:inset-0 after:content-['']"
              >
                Read the case study
              </Link>
            </div>
          </article>
        ))}

        {n8nVisible && (
          <article className="ops-card relative overflow-hidden flex flex-col">
            <div className="ops-card-media">
              <div className="aspect-video">
                <OpsDiagram kind="pulse" />
              </div>
            </div>
            <div className="p-5 sm:p-6 flex flex-col flex-1">
              <div className="flex flex-wrap gap-1.5 mb-3" aria-hidden="true">
                <span className="ops-chip">RECRUITER</span>
                <span className="ops-chip">INFRASTRUCTURE</span>
              </div>
              <h3 className="font-display font-bold text-lg">Self-Hosted n8n Instance</h3>
              <p className="mt-3 text-sm leading-[1.65] text-muted-foreground flex-1">
                Live production, self-hosted on Render. Not a sandbox demo: a real instance I run and maintain myself.
              </p>
              <a
                href={N8N_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ops-link mt-4 inline-flex items-center gap-1 text-sm font-semibold after:absolute after:inset-0 after:content-['']"
              >
                Open the live instance
              </a>
            </div>
          </article>
        )}
      </div>
    </section>
  );
};

export default FeaturedCaseStudy;
