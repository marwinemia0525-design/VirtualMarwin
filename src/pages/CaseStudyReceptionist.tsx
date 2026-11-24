import {
  PhoneCall,
  Flame,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { CaseCTA, CaseFooter, CaseHero, CasePage, CaseSection, CaseStats } from "@/site/components/case/Case";
import { WireMap, type WireLane } from "@/site/components/case/WireMap";

const metrics = [
  { value: "<24", unit: "h", label: "from first line of config to a verified live phone call" },
  { value: "65", unit: "s", label: "caller qualified, escalated & warm-transferred to a human" },
  { value: "<60", unit: "s", label: "web lead → scored → booked → loan officer alerted" },
  { value: "~$0.11", unit: "", label: "cost of the full qualified call, every call becomes a CRM record" },
];

// Each flow's chain, split into its nodes (the chain itself stays on the page as the caption).
const wires: Record<string, WireLane[]> = {
  A: [
    {
      steps: [
        { title: "inbound call", kind: "trigger" },
        {
          title: "qualify (intent + urgency)",
          kind: "decision",
          branches: [
            { label: "hot?", steps: [{ title: "warm-transfer a live human", kind: "alert" }] },
            { label: "else", steps: [{ title: "book against real calendar slots", kind: "output" }] },
          ],
        },
        { title: "end-of-call report", edge: "every call", kind: "output" },
      ],
    },
  ],
  B: [
    {
      steps: [
        { title: "any lead (web form · portal · Stella's calls)", kind: "trigger" },
        {
          title: "AI scores hot/warm/cold + confidence + reason",
          kind: "ai",
          branches: [
            { label: "hot", steps: [{ title: "auto-book + alert", kind: "alert" }] },
            { label: "warm", steps: [{ title: "personalized AI email", kind: "output" }] },
            { label: "cold", steps: [{ title: "reactivation queue", kind: "step" }] },
          ],
        },
      ],
    },
  ],
  C: [
    {
      steps: [
        { title: "CRM segment by last-touch", kind: "trigger" },
        { title: "daily run" },
        { title: "AI writes one email per lead, off what they originally asked about", kind: "ai" },
        { title: "responders return flagged \"reactivated\"", kind: "output" },
      ],
    },
  ],
};

const flows = [
  {
    key: "A",
    icon: PhoneCall,
    title: "Flow A — Stella, the AI receptionist",
    chain: "inbound call → qualify (intent + urgency) → hot? warm-transfer a live human · else book against real calendar slots → every call → end-of-call report",
    text: "Her first job isn't booking, it's recognizing a hot caller (a rate lock expiring, an investor with a closing deadline) and handing them to a loan processor while they're still on the line. She knows the brokerage's actual product shelf, and she's hard-ruled never to quote rates.",
  },
  {
    key: "B",
    icon: Flame,
    title: "Flow B — Speed-to-lead scoring",
    chain: "any lead (web form · portal · Stella's calls) → AI scores hot/warm/cold + confidence + reason → hot: auto-book + alert · warm: personalized AI email · cold: reactivation queue",
    text: "Every conversation Stella has becomes a scored pipeline record with a transcript summary. No call ever dies in a notepad, and the loan officer's alert includes the exact angle to open with.",
  },
  {
    key: "C",
    icon: RefreshCw,
    title: "Flow C — Cold lead reactivation",
    chain: "CRM segment by last-touch → daily run → AI writes one email per lead, off what they originally asked about → responders return flagged \"reactivated\"",
    text: "The buried money. Not a blast: each message is written from that lead's own history, and anyone who replies re-enters the pipeline with context attached.",
  },
];

const timeline = [
  { h: "H 0–2", title: "Research.", text: "Read the brokerage's site, mapped their real product shelf (including hard-money investor loans, their most time-sensitive callers), identified the three leak points." },
  { h: "H 2–10", title: "Backend.", text: "Built three n8n workflows: the voice-tool backend (4 webhook endpoints), speed-to-lead scoring with AI hot/warm/cold routing, and the reactivation engine. Log-first design, validated in 3–5 node increments." },
  { h: "H 10–14", title: "Verification round one.", text: "Simulated every tool payload end-to-end; found and fixed a timezone bug, a key-ordering bug, and a dead OAuth credential before any caller could meet them." },
  { h: "H 14–20", title: "Voice layer.", text: "Deployed the Vapi assistant via API from a version-controlled JSON definition: system prompt, tool schemas matched to the backend extractors, structured end-of-call data, warm-transfer config. Provisioned a real phone number." },
  { h: "H 20–24", title: "Live verification.", text: "Dialed the number, played a rate-lock borrower: qualified in seconds, transfer fired, Slack alert landed mid-call, and on hang-up the caller appeared in the CRM as a Hot 85% lead with a consult auto-booked. Diagnosed a carrier-network WebRTC issue along the way and shipped a documented workaround." },
];

const guardrails = [
  { title: "Log-first", text: "the record exists before any outreach is attempted — even failed calls become traceable CRM entries, never silence." },
  { title: "Compliance by prompt", text: "the agent never quotes rates or fees, defers numbers to licensed staff, and answers honestly if asked whether it's an AI." },
  { title: "Escalation over booking", text: "time-sensitive callers reach a human live; the calendar is the fallback, not the goal." },
  { title: "Everything as config", text: "the assistant deploys from versioned JSON in one command: reproducible, reviewable, portable to the client's own accounts." },
  { title: "Score with receipts", text: "every AI lead score ships with a confidence number and a written reason, both logged for review." },
];

const stack = ["Vapi (voice)", "ElevenLabs (voice clone)", "n8n (orchestration)", "Claude (lead scoring & drafting)", "GPT-4o (call brain)", "GoHighLevel-ready CRM layer", "Google Calendar", "Slack alerts", "Deepgram (transcription)"];

const CaseStudyReceptionist = () => {
  return (
    <CasePage>
      <CaseHero
        eyebrow="Case Study · AI Voice Automation"
        title="An AI receptionist for a mortgage brokerage."
        accent="Live on a real phone call in 24 hours."
      >
        An Arizona mortgage brokerage was losing deals at the phone: unanswered calls, cold
        leads dying in the CRM, hot borrowers stuck in voicemail. Instead of writing a
        proposal, I built the system, and verified it with a live call the same day.
      </CaseHero>

      {/* Call transcript */}
      <div className="cx-code cx-intro-block">
        <div className="cx-code__bar">
          <span>first verified call · inbound PSTN · 1m 05s · $0.11</span>
          <span className="cx-live">
            <i aria-hidden="true" /> LIVE
          </span>
        </div>
        <div className="cx-code__body cx-chat">
          <div className="cx-chat__line">
            <span className="cx-chat__who">Stella</span>
            <span>"Thanks for calling, this is Stella. How can I help you with your home loan today?"</span>
          </div>
          <div className="cx-chat__line">
            <span className="cx-chat__who cx-chat__who--caller">Caller</span>
            <span>"My rate lock expires Friday and I can't get hold of anyone, I need to talk to someone today."</span>
          </div>
          <div className="cx-chat__line">
            <span className="cx-chat__who">Stella</span>
            <span>"I can help with that. Let me get you straight to our loan processor, can I grab your callback number in case we get disconnected?"</span>
          </div>
          <div className="cx-chat__line cx-chat__line--system">
            <span className="cx-chat__who">system</span>
            <span>
              escalate_to_processor ✓ → Slack alert to processor →{" "}
              <b className="cx-hot">live warm transfer</b> → call logged, scored{" "}
              <b className="cx-hot">HOT 85%</b>, consult auto-booked
            </span>
          </div>
        </div>
      </div>

      <CaseStats items={metrics} />

      <CaseSection
        eyebrow="The Problem"
        title="Mortgage is a speed-to-lead business"
        lede={
          <>
            The first lender to respond usually wins the deal. This brokerage had three leak
            points: inbound calls hitting voicemail after hours, qualified leads not landing on a
            loan officer's calendar fast enough, and hundreds of cold leads sitting silently in
            the CRM. Every one of those is a commission walking to a competitor.
          </>
        }
      />

      <CaseSection
        eyebrow="The System"
        title="Three interlocking flows, one CRM as the system of record"
        lede="Orchestrated in n8n behind a Vapi voice agent."
      >
        <div className="cx-stack">
          {flows.map((f) => (
            <div key={f.title} className="cx-card">
              <div className="cx-card__head">
                <span className="cx-icon">
                  <f.icon aria-hidden="true" />
                </span>
                <h3 className="cx-h3">{f.title}</h3>
              </div>
              <WireMap
                lanes={wires[f.key]}
                label={f.title}
                extra
                className="cx-card__map"
                caption={<div className="cx-chain">{f.chain}</div>}
              />
              <p className="cx-p">{f.text}</p>
            </div>
          ))}
        </div>
      </CaseSection>

      <CaseSection eyebrow="24 Hours, Hour By Hour" title="From first commit to a live warm transfer">
        <ol className="cx-timeline">
          {timeline.map((t) => (
            <li key={t.h}>
              <div className="cx-timeline__h">{t.h}</div>
              <div className="cx-timeline__text">
                <strong className="cx-strong">{t.title}</strong> {t.text}
              </div>
            </li>
          ))}
        </ol>
      </CaseSection>

      <div className="cx-grid cx-grid--2 cx-pair">
        <CaseSection eyebrow="Stack" title="What it runs on">
          <ul className="cx-chips">
            {stack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </CaseSection>
        <CaseSection eyebrow="Engineering Choices" title="Built to fail safely, not just fail fast">
          <ul className="cx-list">
            {guardrails.map((g) => (
              <li key={g.title}>
                <ShieldCheck aria-hidden="true" />
                <span>
                  <strong className="cx-strong">{g.title}:</strong> {g.text}
                </span>
              </li>
            ))}
          </ul>
        </CaseSection>
      </div>

      <CaseCTA
        title="Want a phone line that never loses a lead?"
        to="/#contact"
        label="Let's talk"
        note={
          <>
            Client details anonymized — this system was built as a working test project for an
            Arizona mortgage brokerage. Metrics are from the actual verified calls, taken from
            platform logs.
          </>
        }
      >
        I build AI receptionists, speed-to-lead pipelines, and CRM automations that are
        verified live before you ever commit. This one took a day.
      </CaseCTA>
      <CaseFooter />
    </CasePage>
  );
};

export default CaseStudyReceptionist;
