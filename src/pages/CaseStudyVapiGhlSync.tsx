import { GitBranch, PhoneIncoming, ShieldAlert, UserCheck } from "lucide-react";
import { CaseCTA, CaseFooter, CaseHero, CasePage, CaseSection, CaseStats } from "@/site/components/case/Case";
import { WireMap, type WireLane } from "@/site/components/case/WireMap";

const stats = [
  { value: "4", unit: "", label: "call scenarios handled end to end" },
  { value: "0", unit: "", label: "duplicate contacts created" },
  { value: "200", unit: "", label: "always, so the voice platform never retries" },
  { value: "0", unit: "", label: "LLM calls, deterministic by design" },
];

// The path a matched repeat caller took through a live run: each stage and the detail read off it.
// Exit and branch labels reuse the response wording further down this page.
const wire: WireLane[] = [
  {
    steps: [
      { title: "Vapi Webhook (end-of-call-report)", sub: "1 call event in", kind: "trigger" },
      {
        title: "Is End-of-Call Report?",
        sub: "other event types acknowledged and dropped",
        kind: "decision",
        exits: [{ text: "ignored", extra: true }],
      },
      { title: "Extract & Normalize Call Data", sub: "nested payload flattened to one record" },
      {
        title: "Payload Has Usable Data?",
        sub: "no phone or call id → exception branch",
        kind: "decision",
        exits: [{ text: "logged_exception", extra: true }],
      },
      { title: "Normalize Phone (E.164)", sub: "+15551234567" },
      { title: "GHL: Search Contact by Phone", sub: "the dedup lookup, before any write" },
      {
        title: "Existing Contact Found?",
        sub: "true → update · false → create",
        kind: "decision",
        branches: [
          { label: "true", extra: true, steps: [{ title: "CONTACT_UPDATED", kind: "step", extra: true }] },
          { label: "false", extra: true, steps: [{ title: "CONTACT_CREATED", kind: "step", extra: true }] },
        ],
      },
      { title: "GHL: Add Call Note to Contact", sub: "transcript, summary, recording, outcome" },
      { title: "Respond: Synced", sub: "reports which branch it took", kind: "output" },
    ],
  },
];

// The four responses below are the literal JSON returned by the live webhook
// on 2026-08-05, one run per scenario.
const responses = [
  {
    scenario: "Repeat caller",
    input: "Known number, +15551234567",
    body: '{ "status": "synced", "contactId": "ghl_contact_001", "contactAction": "CONTACT_UPDATED", "outcome": "ready-to-schedule" }',
  },
  {
    scenario: "First-time caller",
    input: "Unknown number, +15559876543, transferred mid-call",
    body: '{ "status": "synced", "contactId": "ghl_contact_new_6543", "contactAction": "CONTACT_CREATED", "outcome": "emergency-transfer" }',
  },
  {
    scenario: "Incomplete payload",
    input: "Web widget call, no phone captured",
    body: '{ "status": "logged_exception", "exceptionType": "MISSING_PHONE" }',
  },
  {
    scenario: "Wrong event type",
    input: "A status-update event on the same URL",
    body: '{ "status": "ignored", "reason": "not an end-of-call-report event" }',
  },
];

const stack = [
  {
    layer: "Trigger",
    choice: "n8n Webhook, set as the Vapi Server URL",
    why: "Vapi fires many event types at one URL, so the first node after the trigger filters for end-of-call-report and drops the rest",
  },
  {
    layer: "Normalization",
    choice: "Code node, flattens call / artifact / analysis",
    why: "Vapi nests the useful fields three levels deep and structured output is optional per assistant, so derived fields fall back to endedReason when it is missing",
  },
  {
    layer: "Phone matching",
    choice: "Explicit E.164 normalization before every lookup",
    why: "CRM phone search is exact string. A missing country code silently creates a duplicate instead of throwing an error, which is the worst kind of bug",
  },
  {
    layer: "Dedup",
    choice: "Search, then branch to update or create",
    why: "The CRM's upsert endpoint is one call instead of two, but it hides the match decision. Branching makes it visible and gives a hook to report matched versus new",
  },
  {
    layer: "Call history",
    choice: "Notes for transcript and summary, custom fields for outcome",
    why: "Notes append and timestamp, so history accumulates. A custom field is single value and would be overwritten by the next call, destroying the record",
  },
  {
    layer: "GoHighLevel API",
    choice: "Mocked to the documented v2 response shapes",
    why: "No client account exists yet. Each mock node carries the exact production HTTP config in its notes, so going live is a node swap plus a credential",
  },
];

const CaseStudyVapiGhlSync = () => {
  return (
    <CasePage>
      <CaseHero
        eyebrow="Case Study · Voice AI & CRM Integration"
        title="The voice agent worked. Then it created a"
        accent="second contact for your best customer."
      >
        A Vapi to GoHighLevel call sync built in n8n. Every completed call is normalized,
        matched against the CRM by phone before anything is written, and either appended to
        the caller's existing record or filed as a new contact. The part that matters is the
        order of operations: search first, write second.
      </CaseHero>

      <div className="cx-intro-block">
        <WireMap
          lanes={wire}
          label="Call sync workflow, the path a matched repeat caller took"
          caption={<p className="cx-note">The path a matched repeat caller actually took through a live run.</p>}
        />
      </div>

      <CaseStats items={stats} />

      <CaseSection
        eyebrow="The Problem"
        title="The call ends and the data dies in a dashboard"
        lede={
          <>
            A voice agent generates a rich event on every conversation: who called, how long, what
            was said, what they wanted, whether it was transferred, whether anything needs a follow
            up. It sits in the voice platform's dashboard and never reaches the CRM the business
            actually runs on, unless somebody copies it across by hand. The naive fix, pushing
            every call straight into the CRM, is worse than doing nothing: a regular customer who
            calls four times becomes four contact records, and a CRM full of duplicates cannot be
            segmented, cannot be reported on, and quietly ruins every automation downstream of it.
          </>
        }
      />

      <CaseSection
        eyebrow="What I Built"
        title="Search before you write"
        lede={
          <>
            The whole build turns on one decision made in the right order. Before any contact is
            created, the workflow normalizes the caller's number to E.164 and searches the CRM for
            it. A hit updates that contact and appends the call as a note. A miss creates a new
            contact tagged as a voice AI lead. Either path converges on the same note append, so
            call history accumulates in one place regardless of how the caller entered the system.
          </>
        }
      >
        <div className="cx-stack">
          <div className="cx-card">
            <div className="cx-card__head">
              <span className="cx-icon">
                <UserCheck aria-hidden="true" />
              </span>
              <h3 className="cx-h3">The phone format is the whole ballgame</h3>
            </div>
            <p className="cx-p">
              CRM phone search is exact string matching. A number arriving as
              <span className="cx-mono cx-ink"> (555) 123-4567 </span> will not match a stored
              <span className="cx-mono cx-ink"> +15551234567</span>, and the failure mode is
              not an error, it is a silent duplicate. So normalization to E.164 is its own
              explicit step before every lookup, with a documented assumption about the default
              country code rather than a buried one. This is the single most common way these
              integrations break in production.
            </p>
          </div>
          <div className="cx-card">
            <div className="cx-card__head">
              <span className="cx-icon">
                <ShieldAlert aria-hidden="true" />
              </span>
              <h3 className="cx-h3">Refusing to write is a feature</h3>
            </div>
            <p className="cx-p">
              Some calls arrive with no caller identity at all: a web widget where the browser
              never had a number, a blocked caller ID, a dropped call sending a partial payload.
              The workflow deliberately does not create a contact for these. A record with no
              phone and no email can never be matched to the same person later, so it is not a
              lead, it is permanent clutter that pollutes every future dedup attempt. The
              exception is logged with its type and the raw payload instead, ready to route to a
              Slack channel or an inbox.
            </p>
          </div>
          <div className="cx-card">
            <div className="cx-card__head">
              <span className="cx-icon">
                <PhoneIncoming aria-hidden="true" />
              </span>
              <h3 className="cx-h3">Always answer 200, even when rejecting the data</h3>
            </div>
            <p className="cx-p">
              Voice platforms retry a webhook that does not get a fast success response. If the
              workflow returned an error on a payload it had already inspected and correctly
              decided to reject, the platform would resend that same broken payload on a loop.
              A handled exception is a successful outcome from the sender's point of view, so it
              returns 200 with a body explaining what was logged and why.
            </p>
          </div>
        </div>
      </CaseSection>

      <CaseSection
        eyebrow="Proof, Not Promises"
        title="Four scenarios, four responses, one workflow"
        lede={
          <>
            These are the literal JSON bodies the live webhook returned, one run per scenario. The
            first two are the ones worth reading together: the same workflow, given two different
            phone numbers, took two different branches and reported which one it took.
          </>
        }
      >
        <div className="cx-stack">
          {responses.map((r) => (
            <div key={r.scenario} className="cx-code">
              <div className="cx-code__bar cx-code__bar--start">
                <span className="cx-code__title">{r.scenario}</span>
                <span>{r.input}</span>
              </div>
              <div className="cx-code__body cx-json">{r.body}</div>
            </div>
          ))}
        </div>

        <p className="cx-p cx-follow">
          The note appended to the created contact was inspected on that same run. It carried the
          outcome, the duration, the appointment status, the AI summary, the recording URL, the
          full transcript, and the detail that matters most on an emergency call:{" "}
          <span className="cx-code-inline">Transferred: true to emergency-repair-line</span>.
          Tags resolved to voice AI lead and needs follow up, and all three custom fields carried
          the right values.
        </p>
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
                  <td className="is-mono is-accent">{row.choice}</td>
                  <td>{row.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CaseSection>

      <CaseSection eyebrow="What's Real And What Isn't" title="The honest boundary on this one">
        <div className="cx-stack">
          <div className="cx-iconline">
            <GitBranch aria-hidden="true" />
            <p className="cx-p">
              Every branch this workflow owns has executed on a live n8n instance: the event
              filter, the payload extraction, the data quality gate, the phone normalization,
              the search and the update-versus-create decision, the note construction, and the
              exception path. The responses above are what came back.
            </p>
          </div>
          <div className="cx-callout">
            <p className="cx-p">
              What has not been proven is GoHighLevel's real API behaviour. No client account was
              available, so the four CRM calls are mocked to GoHighLevel's documented v2 response
              shapes, with the exact production request config recorded in each node. That is
              enough to prove the dedup logic branches correctly, and it is not the same as
              having written a contact to a real CRM. Before a client go live, three things get
              verified against their account: the real search response envelope, that the custom
              fields exist on the contact object, and their duplicate-contact setting, which
              changes how matching behaves. Said plainly rather than dressed up, because a
              reviewer will find it in ten seconds and the claim is strong enough without it.
            </p>
          </div>
        </div>
      </CaseSection>

      <CaseSection
        eyebrow="Where It Goes Next"
        title="A credential and a webhook URL"
        lede={
          <>
            Going live is four steps that leave the logic untouched. Add the CRM API token as a
            credential and swap each mock node for the HTTP request already documented inside it.
            Create the three custom fields on the contact object. Point the voice assistant's
            server URL at the webhook and verify its signature before any business logic runs, so a
            forged call report cannot write into the CRM. Then add an idempotency check on the call
            id, so a retried webhook cannot append the same note twice.
          </>
        }
      />

      <CaseCTA
        title="Running a voice agent that isn't talking to your CRM?"
        to="/#contact"
        label="Let's talk"
        note="Built on synthetic call payloads; no real caller's data was used."
      >
        I build the integration layer between voice AI and the CRM you already run on, with
        dedup that holds up on the fourth call from the same customer.
      </CaseCTA>
      <CaseFooter />
    </CasePage>
  );
};

export default CaseStudyVapiGhlSync;
