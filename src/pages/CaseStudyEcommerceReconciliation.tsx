import { Receipt, FileSpreadsheet, GitMerge } from "lucide-react";
import { CaseCTA, CaseFooter, CaseGallery, CaseHero, CasePage, CaseSection, CaseStats, type CaseShot } from "@/site/components/case/Case";
import { shot } from "@/site/components/case/shots";
import { WireMap, type WireLane } from "@/site/components/case/WireMap";

const shot01 = shot("ecommerce-reconciliation/01-reconciliation-detail-sheet");
const shot02 = shot("ecommerce-reconciliation/02-summary-kpi-sheet");
const shot03 = shot("ecommerce-reconciliation/03-n8n-canvas");

const stats = [
  { value: "10", unit: "", label: "orders reconciled in one pass" },
  { value: "5", unit: "", label: "distinct discrepancy types caught" },
  { value: "$72.77", unit: "", label: "unbooked deposits surfaced" },
  { value: "0", unit: "", label: "LLM calls, deterministic by design" },
];

// The pipeline trace: three parallel pulls, merge, reconcile, and a split output.
// The alert node reuses the stack table's own wording and is drawn dashed: not yet wired.
const wire: WireLane[] = [
  {
    steps: [
      {
        group: [
          { steps: [{ title: "Shopify: Get Orders", sub: "10 items in", kind: "trigger" }] },
          { steps: [{ title: "Stripe: Get Payouts", sub: "9 items in", kind: "trigger" }] },
          { steps: [{ title: "QBO: Get Ledger Entries", sub: "8 items in", kind: "trigger" }] },
        ],
      },
      { title: "Merge Sources (append)", sub: "27 items combined" },
      { title: "Reconcile Transactions", sub: "matched against fee, refund, and deposit rules", kind: "decision" },
      {
        group: [
          { steps: [{ title: "Sheets: Reconciliation Detail", sub: "10 rows out, one per order, status + flag reason", kind: "output" }] },
          {
            steps: [
              { title: "Sheets: Summary KPIs", sub: "1 roll up row: match rate, variance, unbooked deposits", kind: "output" },
              { title: "Slack or email when flagged_count > 0", pending: "documented, not yet wired", kind: "alert", extra: true },
            ],
          },
        ],
      },
    ],
  },
];

// Every row below is the actual output of the Reconcile Transactions node
// against the ten order mock dataset in the demo repo.
const detail = [
  { id: "O-1001", status: "MATCHED", flag: "none" },
  { id: "O-1002", status: "MATCHED", flag: "none" },
  { id: "O-1003", status: "MATCHED", flag: "none" },
  { id: "O-1004", status: "FLAGGED", flag: "REFUND_UNRECORDED (Shopify shows a refund, needs a QBO credit check)" },
  { id: "O-1005", status: "FLAGGED", flag: "MISSING_PAYOUT" },
  { id: "O-1006", status: "FLAGGED", flag: "FEE_MISMATCH ($5.42 variance vs expected 2.9% + $0.30)" },
  { id: "O-1007", status: "MATCHED", flag: "none" },
  { id: "O-1008", status: "FLAGGED", flag: "MISSING_LEDGER_ENTRY" },
  { id: "O-1009", status: "FLAGGED", flag: "LEDGER_MISMATCH ($27.00 variance vs Stripe net)" },
  { id: "O-1010", status: "MATCHED", flag: "none" },
];

const summary = [
  { k: "Orders processed", v: "10" },
  { k: "Matched", v: "5" },
  { k: "Flagged", v: "5" },
  { k: "Match rate", v: "50.0%" },
  { k: "Total fee variance", v: "$5.42" },
  { k: "Total ledger variance", v: "$27.00" },
  { k: "Unbooked deposits", v: "$72.77" },
];

const screenshots: CaseShot[] = [
  { image: shot01, title: "Reconciliation Detail sheet", text: "All 10 orders, one row each, status and flag reason spelled out in plain language, not an error code." },
  { image: shot02, title: "Summary KPI sheet", text: "The roll up row a bookkeeper or owner actually opens first: match rate, total variance, unbooked deposits." },
  { image: shot03, title: "n8n canvas", text: "The full five stage pipeline: three parallel source pulls, merge, reconcile, and a split output to both the detail log and the summary layer." },
];

const stack = [
  {
    layer: "Orchestration",
    choice: "n8n",
    why: "Modular source nodes built to be swapped independently; merge and reconcile logic kept separate from the data pull",
  },
  {
    layer: "Matching logic",
    choice: "Deterministic rules (Code node)",
    why: "Fee percentage, refund pairing, and deposit variance are exact math, not something worth spending an LLM call on",
  },
  {
    layer: "Data sources",
    choice: "Shopify Admin API, Stripe Balance Transactions API, QuickBooks Online / Xero Accounting API",
    why: "Production swap for the current mock nodes. Each source stays independently swappable, so a real credential replaces a mock node with no downstream changes",
  },
  {
    layer: "Output",
    choice: "Google Sheets (Detail + Summary KPIs)",
    why: "Two layers on purpose: the sheet a bookkeeper works from, and the sheet an owner glances at",
  },
  {
    layer: "Alerting",
    choice: "Slack or email when flagged_count > 0 (documented, not yet wired)",
    why: "A bookkeeper doesn't need a ping on a clean close, only when something needs a decision",
  },
];

const CaseStudyEcommerceReconciliation = () => {
  return (
    <CasePage>
      <CaseHero
        eyebrow="Case Study · Ops & Financial Systems Automation"
        title="A monthly close automation that tells a bookkeeper"
        accent="exactly what's wrong, not just that something is."
      >
        An ecommerce accounting reconciliation engine built in n8n: pulls Shopify orders,
        Stripe payouts, and QuickBooks Online ledger entries into one pass, matches every
        transaction against exact fee and deposit rules, and surfaces only the ones that need
        a human decision, with the reason attached, not a generic red flag.
      </CaseHero>

      {/* Pipeline trace */}
      <div className="cx-intro-block">
        <WireMap
          lanes={wire}
          label="Reconciliation pipeline, item counts from a real run"
          caption={<p className="cx-note">Item counts read off the nodes in a real run, not a diagram.</p>}
        />
      </div>

      <CaseStats items={stats} />

      <CaseSection
        eyebrow="The Problem"
        title="Three systems that should agree, and don't"
        lede={
          <>
            Ecommerce sellers running Shopify, Stripe, and QuickBooks Online are reconciling three
            ledgers that were never designed to talk to each other. Stripe pulls its fee out before
            the payout ever lands. A refund shows up in Shopify the moment a seller clicks the
            button, but the matching credit in QuickBooks might never get entered. The bookkeeper
            closing the books ends up with three browser tabs open, manually eyeballing which order
            matches which payout matches which ledger line. It's the same failure pattern every
            single month, and it doesn't scale past a handful of orders.
          </>
        }
      />

      <CaseSection
        eyebrow="What I Built"
        title="One pass, three sources, rules that don't guess"
        lede={
          <>
            The workflow pulls all three sources in parallel so any one of them can be swapped for
            a real API call without touching the other two. Shopify orders, Stripe payouts, and
            QuickBooks ledger entries all merge into one dataset, then run through a reconciliation
            pass that checks three specific things: does the Stripe fee match the expected 2.9%
            plus $0.30, does the Stripe net deposit match what QuickBooks actually recorded, and
            does every side of a transaction exist at all (an order with no payout, a payout with
            no ledger entry, a refund that still needs its QuickBooks credit confirmed).
          </>
        }
      >
        <div className="cx-stack">
          <div className="cx-card">
            <div className="cx-card__head">
              <span className="cx-icon">
                <FileSpreadsheet aria-hidden="true" />
              </span>
              <h3 className="cx-h3">Detail first, summary second</h3>
            </div>
            <p className="cx-p">
              Every order gets one row in a Reconciliation Detail sheet: matched or flagged, and
              if flagged, exactly why. "FEE_MISMATCH ($5.42 variance vs expected 2.9% + $0.30)"
              tells a bookkeeper what to check first instead of just turning the row red. On top
              of that sits a Summary KPI roll up, orders processed, matched count, flagged count,
              match rate, total fee variance, total ledger variance, unbooked deposits, so an
              owner can see the health of the close in one row without opening the detail sheet
              at all.
            </p>
          </div>
          <div className="cx-card">
            <div className="cx-card__head">
              <span className="cx-icon">
                <GitMerge aria-hidden="true" />
              </span>
              <h3 className="cx-h3">Built on mock data, on purpose</h3>
            </div>
            <p className="cx-p">
              Ten sample orders carry five different discrepancy types baked in deliberately, so
              the pipeline can be demoed and screenshotted without putting a real seller's
              financials on screen. Every mock node has a comment showing the exact production
              swap: Shopify Admin API, Stripe Balance Transactions API, QuickBooks Online or Xero
              Accounting API. Moving this from demo to a live seller's stack is a credential swap
              and a trigger change, not a rebuild.
            </p>
          </div>
        </div>
      </CaseSection>

      <CaseSection
        eyebrow="Proof, Not Promises"
        title="The actual output of a real run"
        lede={
          <>
            Not a summary of what the system would do. This is what the reconciliation node wrote
            to the sheet, row for row, on the ten order dataset.
          </>
        }
      >
        <h3 className="cx-sub">Reconciliation Detail</h3>
        <div className="cx-table cx-table--stack">
          <table>
            <thead>
              <tr>
                <th>Order</th>
                <th>Status</th>
                <th>Flag reason</th>
              </tr>
            </thead>
            <tbody>
              {detail.map((row) => (
                <tr key={row.id}>
                  <td className="is-mono is-ink is-nowrap">{row.id}</td>
                  <td className={`is-mono is-nowrap ${row.status === "FLAGGED" ? "is-flag" : "is-dim"}`}>{row.status}</td>
                  <td>{row.flag}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="cx-sub">Summary KPIs</h3>
        <div className="cx-table cx-table--kv">
          <table>
            <tbody>
              {summary.map((row) => (
                <tr key={row.k}>
                  <td>{row.k}</td>
                  <td className="is-right is-nowrap">{row.v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {screenshots.length > 0 && (
          <div className="cx-follow cx-follow--lg">
            <CaseGallery items={screenshots} cols={3} />
          </div>
        )}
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

      <CaseSection eyebrow="Why This One's Different" title="Built to prove judgment, not just plumbing">
        <div className="cx-stack">
          <div className="cx-iconline">
            <Receipt aria-hidden="true" />
            <p className="cx-p">
              This build doesn't reach for an LLM because it doesn't need one. Matching a Stripe
              fee against 2.9% plus $0.30 is exact arithmetic, and pretending otherwise just
              adds a point of failure and a cost per row for no reason.
            </p>
          </div>
          <div className="cx-callout">
            <p className="cx-p">
              The judgment call here was scoping the automation to the 90% of the close that's
              mechanical, and leaving the last 10%, the actual decision on a flagged row, to the
              person who's accountable for the books. That's also why this page doesn't claim a
              live bug log or rehearsed timings like the other builds: this one hasn't been run
              against a real seller's data yet. Said plainly instead of dressed up.
            </p>
          </div>
        </div>
      </CaseSection>

      <CaseSection
        eyebrow="Where It Goes Next"
        title="From mock data to a real seller's stack"
        lede={
          <>
            The pipeline is source agnostic by design. Swapping in a live seller means three
            things: replace the three mock nodes with the documented API calls, replace the manual
            trigger with a schedule (daily, or timed to the actual monthly close) or a webhook, and
            wire the optional Slack or email alert so the owner only hears from the system when a
            row needs their judgment.
          </>
        }
      />

      <CaseCTA
        title="Want your monthly close to stop being a manual cross check?"
        to="/#contact"
        label="Let's talk"
        note="Built on synthetic order data; no real seller's financials were used."
      >
        I build reconciliation and ops automations that tell you exactly what's wrong and why,
        not just that something doesn't match.
      </CaseCTA>
      <CaseFooter />
    </CasePage>
  );
};

export default CaseStudyEcommerceReconciliation;
