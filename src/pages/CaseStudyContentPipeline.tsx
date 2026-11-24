import {
  AlertTriangle,
  ArrowRight,
  Bot,
  Bug,
  CheckCircle2,
  Image as ImageIcon,
  Layers,
  ListChecks,
  MessageSquare,
  ShieldCheck,
  Video,
} from "lucide-react";
import { CaseCTA, CaseFooter, CaseHero, CasePage, CaseSection, CaseStats } from "@/site/components/case/Case";
import { WireMap, type WireLane, type WireNode } from "@/site/components/case/WireMap";

const stats = [
  { value: "4", unit: "workflows", label: "independent n8n workflows, one shared queue" },
  { value: "1", unit: "queue", label: "a Google Sheet every step reads and writes" },
  { value: "2", unit: "human gates", label: "review in the queue, then approve on Telegram" },
  { value: "4", unit: "real bugs", label: "found and fixed before they made a bad post" },
  { value: "2", unit: "paths proven", label: "approve and disapprove, both verified live" },
];

const flow = [
  { label: "Drop a file", sub: "Google Drive folder", io: true },
  { label: "Watch", sub: "daily, opens a Draft row" },
  { label: "Write", sub: "AI copy plus hashtags" },
  { label: "Review", sub: "human edits, sets Ready" },
  { label: "Approve", sub: "Telegram, approve or not" },
  { label: "Publish", sub: "Facebook Graph API" },
  { label: "Posted row", sub: "real post id written back", io: true },
];

// The queue's path. The exits under Approve and Publish reuse this page's own wording (the gate and the
// honest status list); the not-yet-live publish paths are drawn dashed.
const flowExtras: Record<string, Partial<WireNode>> = {
  Write: { kind: "ai" },
  Approve: { kind: "decision", exits: [{ text: "Disapprove parks the row", extra: true }] },
  Publish: {
    exits: [
      { text: "Video publishing", pending: "has not published a real post yet", extra: true },
      { text: "Multi-image posts", pending: "not yet deployed or run live", extra: true },
    ],
  },
};
const wire: WireLane[] = [
  {
    steps: flow.map((s, i) => ({
      title: s.label,
      sub: s.sub,
      kind: s.io ? (i === 0 ? "trigger" : "output") : "step",
      ...flowExtras[s.label],
    })),
  },
];

const bugs = [
  {
    title: "The right id under the wrong field name",
    text: "Facebook's /photos response returns both id (the photo object) and post_id (the shape used everywhere else). The queue was saving id unconditionally, so every photo post recorded an id that pointed at nothing useful. Now it reads post_id first and falls back to id for the text path, which only ever returns the correct shape.",
  },
  {
    title: "A failure path that crashed instead of alerting",
    text: "Forcing a broken Drive link proved the download step had no error output wired. Instead of routing to the failure handler, it killed the whole execution, left the row stuck mid-publish, and sent no alert. That is the exact silent failure the design exists to prevent. Fixed, re-run, and confirmed on a real execution.",
  },
  {
    title: "A green run that wrote garbage",
    text: "The vision model returns a content block array, not a flat string. Reading it wrong produced the literal text [object Object] in the copy column on a run that reported success. Caught by opening the sheet and looking, not by trusting the status badge.",
  },
  {
    title: "A validator that passed and a runtime that did not",
    text: "A Sheets append step was missing its explicit column schema. It validated clean and failed only at runtime with a required-field error. Same bug had already been found and fixed in a sibling workflow days earlier, and this instance was missed. Fixed and verified with a real execution that queued two new files correctly.",
  },
];

const proven = [
  { ok: true, text: "Text posts published for real, with the post id written back to the queue" },
  { ok: true, text: "Photo posts published for real, after the post id bug was fixed" },
  { ok: true, text: "Approve path verified on a live execution: post goes out, row marked Posted" },
  { ok: true, text: "Disapprove path verified on a live execution: nothing publishes, row parked cleanly" },
  { ok: true, text: "Failure path verified: a forced download error routes to the handler and alerts" },
  { ok: false, text: "Video publishing is wired and statically checked, but has not published a real post yet" },
  { ok: false, text: "Multi-image posts are built and pass every offline check, not yet deployed or run live" },
  { ok: false, text: "The publisher reads as switched off right now, so nothing can post until someone turns it back on" },
];

const CaseStudyContentPipeline = () => {
  return (
    <CasePage>
      <CaseHero
        eyebrow="Case Study · AI Content Pipeline"
        title="Drop a file in a folder."
        accent="Approve the post on your phone."
        after={
          <div className="cx-prompt">
            <span>Draft</span>
            <ArrowRight aria-hidden="true" />
            <span>Ready</span>
            <ArrowRight aria-hidden="true" />
            <span>Posting</span>
            <ArrowRight aria-hidden="true" />
            <span>Posted</span>
            <span className="cx-dim">/* the whole system is this state machine */</span>
          </div>
        }
      >
        Posting consistently takes two kinds of work that do not scale together: writing
        on-voice captions, and actually getting media off a phone and onto the page on
        schedule. Most AI content tools solve half of that. They write the copy, you still
        touch every file and every post, and nothing stops you publishing something you never
        read. This pipeline closes both halves and keeps a human in front of the publish
        button.
      </CaseHero>

      <CaseStats items={stats} />

      <CaseSection
        eyebrow="The Pipeline"
        title="Four workflows that never step on each other"
        lede={
          <>
            There is no orchestrator handing work down a chain. Four independent n8n workflows and
            one local routine share a single content queue, and each one only ever acts on rows in
            a specific state. Any step can be skipped, redone by hand, or run out of order, and the
            system still behaves, because the queue is the only thing they agree on.
          </>
        }
      >
        <WireMap
          lanes={wire}
          label="Content pipeline stages"
          caption={
            <p className="cx-note">
              The AI steps can only ever produce a <code className="cx-code-inline">Draft</code>.
              Nothing the automation writes can flip itself to{" "}
              <code className="cx-code-inline">Ready</code>. That decision is always a person.
            </p>
          }
        />
      </CaseSection>

      <CaseSection
        eyebrow="Writing The Copy"
        title="Two paths, because a video is not an image"
        lede={
          <>
            An image can be described by a vision model in the cloud. A video cannot, not honestly,
            because a caption written from thumbnails is a guess. So the video half runs locally
            against the real transcript and posts its result back to the cloud through a webhook.
          </>
        }
      >
        <div className="cx-grid cx-grid--2">
          <div className="cx-card">
            <div className="cx-card__head">
              <span className="cx-icon">
                <ImageIcon aria-hidden="true" />
              </span>
              <h3 className="cx-h3">Images: cloud vision</h3>
            </div>
            <p className="cx-card__meta">Runs daily in n8n</p>
            <p className="cx-p">
              Claude looks at the actual image and writes copy plus hashtags in a fixed voice.
              The prompt carries explicit rules against overclaiming: describe only what is
              visually verifiable, never imply a client engagement that does not exist, never
              invent a detail the image does not show. Those rules exist because an early run
              produced copy that read like paid client work. That is the exact line the
              hand-written drafts had always been careful not to cross.
            </p>
          </div>
          <div className="cx-card cx-card--featured">
            <div className="cx-card__head">
              <span className="cx-icon">
                <Video aria-hidden="true" />
              </span>
              <h3 className="cx-h3">Video: local transcript</h3>
            </div>
            <p className="cx-card__meta">Runs on the machine, returns over a webhook</p>
            <p className="cx-p">
              The hosted n8n instance has no speech model, so this half runs locally. It pulls
              the video down, transcribes it with faster-whisper (borrowed from my video editing
              pipeline), writes copy from what was actually said, and posts the result to an
              intake webhook that files it on the right queue row. Same voice rules, same review
              gate, same everything downstream.
            </p>
          </div>
        </div>
      </CaseSection>

      <CaseSection
        eyebrow="The Gate"
        title="Two human checkpoints, not one"
        lede={
          <>
            Every automated content system I have seen has one review step. This one has two,
            because they catch different things.
          </>
        }
      >
        <div className="cx-grid cx-grid--3">
          <div className="cx-card">
            <span className="cx-icon">
              <ListChecks aria-hidden="true" />
            </span>
            <h3 className="cx-h3 cx-h3--sm">1. Review in the queue</h3>
            <p className="cx-p">
              The AI draft sits in the sheet. Read it, rewrite it, throw it out. Nothing moves
              until a person sets the row to Ready by hand.
            </p>
          </div>
          <div className="cx-card">
            <span className="cx-icon">
              <MessageSquare aria-hidden="true" />
            </span>
            <h3 className="cx-h3 cx-h3--sm">2. Approve on Telegram</h3>
            <p className="cx-p">
              The publisher sends the exact final copy to Telegram and waits. Approve publishes
              it. Disapprove parks the row and moves on. Both outcomes are handled, so there is
              no dead end either way.
            </p>
          </div>
          <div className="cx-card">
            <span className="cx-icon">
              <ShieldCheck aria-hidden="true" />
            </span>
            <h3 className="cx-h3 cx-h3--sm">Then, proof written back</h3>
            <p className="cx-p">
              On success the real post id from the platform goes back into the queue. Every post
              is traceable to the row that produced it. On failure the row records why, and an
              alert goes out.
            </p>
          </div>
        </div>
        <p className="cx-note cx-follow">
          The waiting step has a hard three day limit. An unanswered approval times out and
          resumes instead of holding an execution open forever with nothing visibly wrong.
        </p>
      </CaseSection>

      <CaseSection
        eyebrow="What Broke"
        title="Four bugs caught before they could make a bad post"
        lede={
          <>
            Not one of these was caught by reading a status badge. Two of the four happened on runs
            that reported success outright. Every one was found by opening the saved output and
            checking what it actually said.
          </>
        }
      >
        <div className="cx-grid cx-grid--2s">
          {bugs.map((b) => (
            <div key={b.title} className="cx-card">
              <span className="cx-icon">
                <Bug aria-hidden="true" />
              </span>
              <h3 className="cx-h3 cx-h3--sm">{b.title}</h3>
              <p className="cx-p">{b.text}</p>
            </div>
          ))}
        </div>
      </CaseSection>

      <CaseSection eyebrow="Extending It" title="Multi-image posts, added without touching what already worked">
        <div className="cx-grid cx-grid--2">
          <div className="cx-card">
            <span className="cx-icon">
              <Layers aria-hidden="true" />
            </span>
            <p className="cx-p">
              The system was built for single images and video first. Multi-image posts came
              later and needed three genuinely new things: file discovery that treats a folder of
              images as one post instead of several, a way to tell those queue items apart from
              every other kind, and a completely different publishing sequence (upload each image
              unpublished, collect the ids, then assemble one post from all of them).
            </p>
            <p className="cx-p">
              All of it went in as an isolated branch alongside the proven path. The single image
              and video routes were not modified. The biggest piece went through an independent
              review pass before deploying it, specifically to catch the class of bug listed
              above, which it did.
            </p>
          </div>
          <div className="cx-card cx-card--featured">
            <span className="cx-icon">
              <AlertTriangle aria-hidden="true" />
            </span>
            <h3 className="cx-h3 cx-h3--sm">And it is not proven yet</h3>
            <p className="cx-p">
              It passes every offline check available: topology and node parameter validation
              against the platform's own schemas with zero errors, plus a syntax check on every
              line of code in it. None of that exercises the grouping logic, the accumulated
              state, or the platform calls against real data.
            </p>
            <p className="cx-p">
              So it is written down as unverified and it stays that way until a real multi-image
              post publishes. Rounding that up to "done" would be the same failure the whole
              system is designed against.
            </p>
          </div>
        </div>
      </CaseSection>

      <CaseSection
        eyebrow="Honest Status"
        title="Proven, and not yet proven"
        lede={
          <>
            Pulled directly from the live instance rather than from any changelog, because
            activation state on this project has drifted from what a document claimed more than
            once. Verified 30 July 2026.
          </>
        }
      >
        <ul className="cx-list cx-list--ruled">
          {proven.map((p) => (
            <li key={p.text} className={p.ok ? undefined : "is-muted"}>
              {p.ok ? <CheckCircle2 aria-hidden="true" /> : <AlertTriangle aria-hidden="true" />}
              <span>{p.text}</span>
            </li>
          ))}
        </ul>
        <p className="cx-note cx-follow">
          Self-built and self-run against my own page, which is why the status can be this
          specific. The same discipline shows up in every project here: documented bugs, an
          honest activation state, and a person in front of anything that goes live.
        </p>
      </CaseSection>

      <CaseSection eyebrow="The Stack" title="Built on ordinary parts">
        <ul className="cx-chips">
          {[
            "n8n",
            "Google Sheets",
            "Google Drive",
            "Claude vision",
            "Groq",
            "faster-whisper",
            "Telegram approvals",
            "Facebook Graph API",
            "Claude Code as operator",
          ].map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="cx-iconline cx-follow">
          <Bot aria-hidden="true" />
          <p className="cx-p">
            Nothing exotic. The value is not in the parts, it is in the state machine holding
            them together and in refusing to let any of them publish on their own.
          </p>
        </div>
      </CaseSection>

      <CaseCTA title="Want a review-gated pipeline for your business?" to="/#contact" label="Book a free call">
        The same architecture works for content, leads, invoices, or anything else where the
        work should be automatic but the decision to send it should not be. Swap the source,
        swap the destination, keep the gate.
      </CaseCTA>
      <CaseFooter />
    </CasePage>
  );
};

export default CaseStudyContentPipeline;
