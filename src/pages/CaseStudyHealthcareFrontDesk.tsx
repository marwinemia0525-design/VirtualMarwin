import {
  FileText,
  MessageSquare,
  Users,
  ShieldCheck,
  PlayCircle,
} from "lucide-react";
import { CaseCTA, CaseFooter, CaseGallery, CaseHero, CasePage, CaseSection, CaseStats } from "@/site/components/case/Case";
import { shot } from "@/site/components/case/shots";
import { WireMap, type WireKind, type WireLane } from "@/site/components/case/WireMap";

const shot01 = shot("healthcare-front-desk/01-website-chat-widget");
const shot02 = shot("healthcare-front-desk/02-ai-receptionist-agent-workflow");
const shot03 = shot("healthcare-front-desk/03-ghl-intake-form");
const shot04 = shot("healthcare-front-desk/04-speed-to-lead-pipeline");
const shot05 = shot("healthcare-front-desk/05-appointment-booked-handler");
const shot06 = shot("healthcare-front-desk/06-manual-lead-sync-ghl-workflow");
const shot07 = shot("healthcare-front-desk/07-manual-lead-sync-n8n-workflow");
const shot08 = shot("healthcare-front-desk/08-ghl-calendar-setup");
const shot09 = shot("healthcare-front-desk/09-ghl-contacts-captured");
const shot10 = shot("healthcare-front-desk/10-ghl-custom-fields-schema");
const shot11 = shot("healthcare-front-desk/11-ghl-opportunities-pipeline");
const shot12 = shot("healthcare-front-desk/12-ghl-workflows-overview");
const shot13 = shot("healthcare-front-desk/13-customer-booked-appointment-trigger");
const shot14 = shot("healthcare-front-desk/14-form-webhook-trigger");
const shot15 = shot("healthcare-front-desk/15-n8n-project-workflows-list");
const shot16 = shot("healthcare-front-desk/16-supabase-leads-table");
const shot17 = shot("healthcare-front-desk/17-slack-high-urgency-alerts");

const stats = [
  { value: "~30", unit: "s", label: "form to fully-handled lead" },
  { value: "4", unit: "", label: "production workflows in concert" },
  { value: "16", unit: "", label: "real bugs found, fixed & documented" },
  { value: "24/7", unit: "", label: "both intake doors always open" },
];

const trace = [
  { t: "00.0s", text: "patient submits form", hl: '"tooth pain since yesterday, need to be seen today"' },
  { t: "00.4s", text: "webhook → normalize → consent gate", ok: "✓ sms+email consent" },
  { t: "02.1s", text: "CRM dedupe lookup", ok: "✓ contact resolved" },
  { t: "06.8s", text: "Claude triage", ok: "✓ urgency=high service=dental confidence=0.95" },
  { t: "09.3s", text: "CRM updated", ok: "✓ tagged, staged \"Ready to Book\"" },
  { t: "11.0s", text: "database write", ok: "✓ lead + event rows (tenant-isolated)" },
  { t: "24.6s", text: "outreach email sent", ok: "✓ AI-drafted for THIS patient, not a template" },
  { t: "29.8s", text: "front desk alerted", ok: "✓ Slack — contact ID only, no PHI" },
];

// The execution trace drawn as the pipeline: the timing sits on the edge into each step.
const traceKinds: Record<string, WireKind> = {
  "00.0s": "trigger",
  "06.8s": "ai",
  "24.6s": "output",
  "29.8s": "alert",
};
const wire: WireLane[] = [
  {
    steps: trace.map((row) => ({
      edge: row.t,
      title: row.text,
      sub: row.hl ?? row.ok,
      kind: traceKinds[row.t] ?? "step",
    })),
  },
];

const stack = [
  { layer: "Orchestration", choice: "n8n (self-hosted)", why: "4 workflows, 70+ nodes; surgical partial updates; execution logs as the source of truth" },
  { layer: "AI", choice: "Claude (Anthropic API)", why: "Haiku-class model for triage & the chat agent — fast, cheap, and entirely sufficient for classification + tool use" },
  { layer: "CRM", choice: "GoHighLevel (v2 API)", why: "Contacts, 17 custom fields, 6-stage pipeline, calendar + booking widget" },
  { layer: "Database", choice: "Supabase (Postgres)", why: "Leads + events tables with row-level security for clinic-level tenant isolation; daily-metrics view for reporting" },
  { layer: "Notifications", choice: "Slack webhooks", why: "Differentiated alerts: high-urgency, low-confidence, AI-booked — each tells staff exactly what to do next" },
  { layer: "Outreach", choice: "Gmail API + Twilio-ready SMS", why: "Per-channel consent gating; SMS ships behind a dry-run flag until a number is provisioned" },
];

const bugs = [
  { title: "The real form payload was nothing like the test payload — and silently dropped every real patient.", fix: "Synthetic tests sent nested JSON with snake_case keys and boolean consents. The real CRM form webhook sends a flat payload, fields keyed by display label, checkboxes as [\"true\"]. Every synthetic test passed while every real patient was rejected as \"no consent.\" Caught by submitting the real form once and reading the raw webhook output, never trusting fixtures. The normalizer now handles all three payload shapes." },
  { title: "Persistence ran twice for high-urgency leads.", fix: "A lead with both consents fanned out to two outreach branches, dragging the database-write chain along with each: duplicate rows, double alerts. Fixed by decoupling persistence from outreach so it runs exactly once regardless of how many channels fire." },
  { title: "A consent gate with AND instead of OR blocked legitimate leads.", fix: "Email-only consenters were denied all outreach. Changed to OR at the gate, with each channel independently re-checking its own consent before sending." },
  { title: "The AI agent claimed success while its tools silently failed.", fix: "A broken tool node type still let the agent reply \"you're all set!\" This is why every result in this project is verified against execution logs, not chat output, and why there's a failsafe Slack alert if a booking succeeds but the downstream sync fails." },
  { title: "Malformed AI responses crashed the workflow.", fix: "A bare JSON.parse died whenever the model wrapped output in code fences. Now: fence-stripping, try/catch, and a parse-failure sentinel that routes the lead to human review with confidence 0 — a bad AI response becomes a review task, never a lost patient." },
  { title: "Chat availability displayed times in the wrong timezone.", fix: "Slot times now convert to clinic-local time and are verified side-by-side against the calendar UI." },
];

const hipaa = [
  { title: "No PHI in Slack", text: "Alerts carry a CRM contact ID and a link; staff click through to the system of record." },
  { title: "AI disclosure up front", text: "The receptionist's first message discloses AI processing before asking for any personal or health information." },
  { title: "Tenant isolation at the database layer", text: "Row-level security policies scope every read and write to the clinic." },
  { title: "Secrets hygiene", text: "Credentials out of docs folders, dead keys confirmed rotated, service-role keys only in the host's environment." },
];

const walkthroughs = [
  { label: "Part 1", url: "https://www.loom.com/share/915c8a670b1e40f69c25e7295be70124" },
  { label: "Part 2", url: "https://www.loom.com/share/0af2cc355ad74fe48f76f824438983b1" },
  { label: "Part 3", url: "https://www.loom.com/share/f032efd5c03e43fd91ff4fc5d8d25237" },
];

const screenshots = [
  { image: shot01, title: "Website Chat Widget", text: "The branded live chat widget — the always-on entry point for the AI front desk." },
  { image: shot02, title: "AI Receptionist Agent", text: "The n8n AI Agent behind the widget, running a Claude model wired with four tools so it can act, not just answer: submit_lead, check_availability, book_appointment, escalate_to_human." },
  { image: shot03, title: "Intake Form", text: "The GoHighLevel patient intake form — the second front door feeding the same speed-to-lead pipeline." },
  { image: shot04, title: "Speed-to-Lead Pipeline", text: "The full multi-branch n8n orchestration: dedupe, consent gate, AI urgency/confidence scoring, and routing by tier with tailored outreach." },
  { image: shot05, title: "Appointment Booked Handler", text: "Fires the moment a slot is booked, from any of three trigger paths: syncs the CRM stage, logs the event, and sends a confirmation email." },
  { image: shot06, title: "Manual Lead Sync — CRM Side", text: "The CRM-side trigger staff use to re-tag a miscategorized lead after a clarification call." },
  { image: shot07, title: "Manual Lead Sync — n8n Side", text: "The n8n side of the same workflow: the correction flows back into the CRM and database as the system of record." },
  { image: shot08, title: "Calendar Setup", text: "The booking calendar the AI receptionist and staff both check and book against." },
  { image: shot09, title: "Contacts Captured", text: "Every captured lead lands as a tagged contact — chat, form, or call, all in one place." },
  { image: shot10, title: "Custom Fields Schema", text: "The custom field schema tracking AI confidence, urgency rating, consent, and pipeline stage for every record." },
  { image: shot11, title: "Opportunities Pipeline", text: "The speed-to-lead opportunity pipeline board: Lead Intake → Ready to Book → Booked → Confirmed." },
  { image: shot12, title: "Workflows Overview", text: "The CRM-side workflows list — the automation layer sitting alongside the n8n orchestration." },
  { image: shot13, title: "Booking Calendar Trigger", text: "The CRM workflow watching the booking calendar, one of three trigger paths converging on the booked-appointment handler." },
  { image: shot14, title: "Form Webhook Trigger", text: "The CRM workflow firing on intake form submission — the second of the three trigger paths." },
  { image: shot15, title: "n8n Project Overview", text: "The full workflow map for the project, all living in one n8n project." },
  { image: shot16, title: "Leads Table (Database)", text: "Every lead logged to a persistent database table, independent of the CRM UI and n8n execution logs, so reporting survives regardless of what happens inside any one tool." },
  { image: shot17, title: "Slack Alerts", text: "High-urgency and low-confidence cases post directly to a dedicated Slack channel — staff see AI-booked confirmations and cases needing follow-up the moment they happen." },
];

const performance = [
  { beat: "Form submission → triaged, logged, staff alerted, patient emailed", measured: "25–35 s" },
  { beat: "Chat answer to a plain question", measured: "5–10 s" },
  { beat: "Chat reads live calendar availability", measured: "~10 s" },
  { beat: "Chat books a real appointment (calendar entry + confirmation)", measured: "~15 s" },
  { beat: "Staff correction in CRM → reporting database synced", measured: "~7 s" },
];

const CaseStudyHealthcareFrontDesk = () => {
  return (
    <CasePage>
      <CaseHero
        eyebrow="Case Study · AI & Workflow Automation"
        title="An AI front desk that answers, triages, and"
        accent="books patients in thirty seconds."
      >
        A healthcare speed-to-lead system built end-to-end for a demo clinic, Brightwell
        Health: web form and conversational AI intake, LLM triage with a human-review
        fallback, real calendar booking, and a CRM plus database plus Slack spine, every
        claim verified against execution logs, not chatbot transcripts.
      </CaseHero>

      {/* Execution trace, drawn as the pipeline it ran through */}
      <div className="cx-intro-block">
        <WireMap
          lanes={wire}
          label="Execution trace of one real form submission"
          caption={<p className="cx-note">One real submission, rehearsal-verified timings. No human touched it.</p>}
        />
      </div>

      <CaseStats items={stats} />

      <CaseSection
        eyebrow="Watch It Work"
        title="Three-part video walkthrough"
        lede={
          <>
            The execution trace above is real, but a Loom of the system running is worth more than
            a table. Three short recordings cover the build end to end.
          </>
        }
      >
        <div className="cx-videos">
          {walkthroughs.map((w) => (
            <a key={w.label} href={w.url} target="_blank" rel="noopener noreferrer" className="btn-line cx-btn-line">
              <PlayCircle aria-hidden="true" />
              {w.label}
            </a>
          ))}
        </div>
      </CaseSection>

      <CaseSection
        eyebrow="The Problem"
        title="The clinic that responds first wins the patient"
        lede={
          <>
            Most clinics respond in hours: a front desk juggling phones, forms landing in an
            unwatched inbox, after-hours inquiries waiting until morning. Every hour of delay is
            patients booking elsewhere. The brief I set myself: a system where every inquiry,
            form or conversation, 3 PM or 3 AM, is triaged, logged, routed, and answered in under
            a minute, with humans pulled in exactly when judgment is needed and never for data
            entry.
          </>
        }
      />

      <CaseSection
        eyebrow="What I Built"
        title="One pipeline, two front doors"
        lede={
          <>
            Patients arrive two ways: some fill out the appointment form, some open the chat and
            just talk. Both roads feed the same speed-to-lead pipeline, so triage, logging, and
            follow-up behave identically no matter how a patient shows up.
          </>
        }
      >
        <div className="cx-stack">
          <div className="cx-card">
            <div className="cx-card__head">
              <span className="cx-icon">
                <FileText aria-hidden="true" />
              </span>
              <h3 className="cx-h3">The form path</h3>
            </div>
            <p className="cx-p">
              A submission hits the intake webhook and gets normalized (the pipeline handles
              three different payload shapes), passes a consent gate, and is deduplicated
              against the CRM. Claude reads the patient's free-text reason, not keyword
              matching, and returns urgency (high, medium, low), a service line, and a
              confidence score. High-urgency leads get an urgent, same-day-slot email written
              by a second AI call about their specific complaint; routine inquiries get a
              gentler nurture note. The front desk's Slack alert fires last, deliberately
              carrying only a CRM contact ID and a link, no patient details in channels that
              don't need them.
            </p>
          </div>
          <div className="cx-card">
            <div className="cx-card__head">
              <span className="cx-icon">
                <MessageSquare aria-hidden="true" />
              </span>
              <h3 className="cx-h3">The chat path</h3>
            </div>
            <p className="cx-p">
              The AI receptionist discloses it's an AI in its first message, offers a human
              anytime, and carries a real conversation: it answers FAQs without hallucinating
              specifics, gives 911/ER guidance on emergency language, reads live open slots
              from the actual booking calendar, and books real appointments — contact created,
              calendar entry made, confirmation email sent, database updated. A booked chat
              patient is flagged already_booked so the pipeline sends a booking confirmation
              instead of redundant "come book with us" outreach.
            </p>
          </div>
          <div className="cx-card">
            <div className="cx-card__head">
              <span className="cx-icon">
                <Users aria-hidden="true" />
              </span>
              <h3 className="cx-h3">The humans stay in the loop, efficiently</h3>
            </div>
            <p className="cx-p">
              When triage confidence is below 0.5, the system doesn't guess: it alerts staff,
              while still logging the lead with the AI's low-confidence read so nothing is
              lost. And when front desk corrects the record in the CRM after a clarification
              call, a watcher workflow syncs their correction back to the reporting database in
              seconds. The human corrects once; every system follows.
            </p>
          </div>
        </div>
      </CaseSection>

      <CaseSection
        eyebrow="Proof, Not Promises"
        title="The system, screenshot by screenshot"
        lede="Every claim above traces back to a real screen. Click any image to open it full size."
      >
        <CaseGallery items={screenshots} cols={3} />
      </CaseSection>

      <CaseSection eyebrow="Under The Hood" title="The stack, and why each piece">
        <div className="cx-table cx-table--stack">
          <table>
            <thead>
              <tr>
                <th>Layer</th>
                <th>Choice</th>
                <th>Why</th>
              </tr>
            </thead>
            <tbody>
              {stack.map((row) => (
                <tr key={row.layer}>
                  <td className="is-strong">{row.layer}</td>
                  <td className="is-mono is-accent is-nowrap">{row.choice}</td>
                  <td>{row.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CaseSection>

      <CaseSection
        eyebrow="The Engineering Nobody Sees In The Demo"
        title="16 real bugs, found the hard way"
        lede={
          <>
            The demo looks effortless because the failure modes were found and fixed. A sample of
            the ones that matter:
          </>
        }
      >
        <ol className="cx-bugs">
          {bugs.map((b) => (
            <li key={b.title}>
              <p className="cx-bugs__title">{b.title}</p>
              <p className="cx-p">{b.fix}</p>
            </li>
          ))}
        </ol>
      </CaseSection>

      <CaseSection
        eyebrow="Built HIPAA-Ready, Claimed Honestly"
        title="A demo with synthetic data, architected for the day it isn't"
      >
        <ul className="cx-list cx-list--ruled">
          {hipaa.map((h) => (
            <li key={h.title}>
              <ShieldCheck aria-hidden="true" />
              <span>
                <strong className="cx-strong">{h.title}:</strong> {h.text}
              </span>
            </li>
          ))}
        </ul>
        <div className="cx-callout cx-follow">
          <p className="cx-p">
            <strong className="cx-strong">The honest line I use with prospects:</strong>{" "}
            the architecture is HIPAA-ready; full compliance for production additionally
            requires signed BAAs with the AI and database vendors, a contracts step handled
            during onboarding, not a rebuild. Claiming readiness rather than compliance is
            itself part of the craft.
          </p>
        </div>
      </CaseSection>

      <CaseSection eyebrow="Verified Performance" title="Read from execution logs, not conversation">
        <div className="cx-table">
          <table>
            <thead>
              <tr>
                <th>Beat</th>
                <th>Measured</th>
              </tr>
            </thead>
            <tbody>
              {performance.map((row) => (
                <tr key={row.beat}>
                  <td>{row.beat}</td>
                  <td className="is-mono is-accent is-nowrap">{row.measured}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="cx-p cx-follow">
          All timings from a full live rehearsal, read from execution logs. The system checks
          the logs, not the conversation — a principle, not a preference.
        </p>
      </CaseSection>

      <CaseSection
        eyebrow="Where It Goes Next"
        title="Everything around the appointment"
        lede={
          <>
            Intake, triage, booking, and confirmation run today. The scoped next layer is
            everything around the appointment: nurture sequences for not-ready-yet leads,
            post-visit follow-up, and no-show recovery. The pipeline is clinic-agnostic by
            design, onboarding another practice is a configuration change, not a rebuild.
          </>
        }
      />

      <CaseCTA
        title="Want your front desk to never miss a patient?"
        to="/#contact"
        label="Let's talk"
        note="Brightwell Health is a fictional demo clinic; no real patient data was used."
      >
        I build AI intake, triage, and booking systems that are verified against execution
        logs, not chatbot transcripts. Demo video available on request.
      </CaseCTA>
      <CaseFooter />
    </CasePage>
  );
};

export default CaseStudyHealthcareFrontDesk;
