import { AlertTriangle, CopyCheck, SplitSquareHorizontal } from "lucide-react";
import { CaseCTA, CaseFooter, CaseGallery, CaseHero, CasePage, CaseSection, CaseStats, type CaseShot } from "@/site/components/case/Case";
import { shot } from "@/site/components/case/shots";
import { WireMap, type WireLane } from "@/site/components/case/WireMap";

const shot01 = shot("invoice-payment-reconciliation/01-n8n-canvas");
const shot02 = shot("invoice-payment-reconciliation/02-reconciliation-log-sheet");

const stats = [
  { value: "12", unit: "", label: "payments reconciled in one pass" },
  { value: "6", unit: "", label: "exception types, each caught once" },
  { value: "1", unit: "", label: "possible double charge surfaced" },
  { value: "0", unit: "", label: "LLM calls, deterministic by design" },
];

// The pipeline trace with its IF branch drawn as a split. The disabled notification stubs reuse
// the stack table's wording and are drawn dashed.
const wire: WireLane[] = [
  {
    steps: [
      { title: "Load Open Invoices (mock QuickBooks)", sub: "10 items in", kind: "trigger" },
      { title: "Aggregate Invoices to Single Item", sub: "1 item, the whole ledger" },
      { title: "Load Incoming Payments (mock Stripe/PayPal)", sub: "12 items in", kind: "trigger" },
      { title: "Reconcile Payment Against Invoice", sub: "12 items out, one classification each" },
      {
        title: "IF Matched",
        kind: "decision",
        extra: true,
        branches: [
          { label: "true", extra: true, steps: [{ title: "IF Matched → true", sub: "6 items, invoice marked paid", kind: "output" }] },
          {
            label: "false",
            extra: true,
            steps: [
              { title: "IF Matched → false", sub: "6 items, exception alert built", kind: "alert" },
              { title: "Slack and email nodes", pending: "built and routed, deliberately disabled", kind: "alert", extra: true },
            ],
          },
        ],
      },
      { title: "Merge Matched + Exceptions (append)", sub: "12 items, one row per payment" },
      { title: "Log to Reconciliation Sheet", sub: "12 rows written to a live Google Sheet", kind: "output" },
    ],
  },
];

// Every row below is the actual output of the Reconcile Payment Against Invoice
// node on the twelve payment mock dataset, read off a real run.
const detail = [
  { id: "PAY-501", status: "MATCHED", flag: "none" },
  { id: "PAY-502", status: "PARTIAL_PAYMENT", flag: "$1,500 received against a $1,800 invoice. Invoice stays open." },
  { id: "PAY-503", status: "MATCHED", flag: "none" },
  { id: "PAY-504", status: "OVERPAID", flag: "$1,000 received against a $950 invoice. Review for refund or credit." },
  { id: "PAY-505", status: "UNMATCHED_NO_REF", flag: "$875 from an unrecognised payer with no invoice reference at all." },
  { id: "PAY-506", status: "MATCHED", flag: "none" },
  { id: "PAY-507", status: "MATCHED", flag: "none" },
  { id: "PAY-508", status: "DUPLICATE_PAYMENT", flag: "High severity. INV-1008 is already marked paid and a second payment references it." },
  { id: "PAY-509", status: "CURRENCY_MISMATCH", flag: "Paid in USD against an invoice billed in EUR. Flagged for manual FX, not auto converted." },
  { id: "PAY-510", status: "MATCHED", flag: "none" },
  { id: "PAY-511", status: "MATCHED", flag: "none" },
  { id: "PAY-512", status: "UNMATCHED_INVOICE_NOT_FOUND", flag: "High severity. References INV-1099, which does not exist in the ledger." },
];

const summary = [
  { k: "Payments processed", v: "12" },
  { k: "Matched cleanly", v: "6" },
  { k: "Exceptions raised", v: "6" },
  { k: "Match rate", v: "50.0%" },
  { k: "High severity exceptions", v: "2" },
  { k: "Medium severity exceptions", v: "4" },
  { k: "Rows written to the audit log", v: "12" },
];

const screenshots: CaseShot[] = [
  {
    image: shot01,
    title: "n8n canvas, a real run",
    text: "Item counts sit on every connection: 10 invoices in, 12 payments in, a clean 6 and 6 split at the branch, 12 back out. The two greyed nodes are the notification stubs, marked deactivated rather than hidden.",
  },
  {
    image: shot02,
    title: "Reconciliation Log sheet",
    text: "One row per payment under a single 17 column header. Matched rows carry the accounting action and leave the alert columns blank; exception rows do the exact reverse.",
  },
];

const stack = [
  {
    layer: "Orchestration",
    choice: "n8n",
    why: "Manual trigger for the demo, with the production webhook wired into the same pipeline so the trigger swaps without touching the logic",
  },
  {
    layer: "Matching logic",
    choice: "Deterministic rules (Code node)",
    why: "Comparing an amount, a currency, and an invoice status is exact work. An LLM here would add cost, latency, and a way to be confidently wrong",
  },
  {
    layer: "Payment sources",
    choice: "Stripe and PayPal webhooks",
    why: "Production swap for the current mock node. The webhook trigger already exists on the canvas; signature verification goes in immediately after it",
  },
  {
    layer: "Invoice ledger",
    choice: "QuickBooks Online / Xero, list open invoices",
    why: "Production swap for the mock node, on a schedule or short cache rather than a fetch per payment",
  },
  {
    layer: "Audit log",
    choice: "Google Sheets, live and running",
    why: "The record finance asks for in week one. Visible, sortable, and no new infrastructure for a small business",
  },
  {
    layer: "Alerting",
    choice: "Slack and email nodes, built and routed, deliberately disabled",
    why: "Wiring a demo to a real channel means posting fake finance alerts into someone's workspace on every run. Enabled per client at onboarding",
  },
];

const CaseStudyInvoiceReconciliation = () => {
  return (
    <CasePage>
      <CaseHero
        eyebrow="Case Study · Ops & Financial Systems Automation"
        title="The payment matched the invoice. The problem is the"
        accent="five times a month it doesn't."
      >
        An invoice and payment reconciliation engine built in n8n: every incoming Stripe or
        PayPal payment is matched against the open invoice ledger, clean matches close
        themselves, and everything else is sorted into one of six named exceptions, ranked by
        severity, and written to an audit log a bookkeeper can actually work from.
      </CaseHero>

      {/* Pipeline trace */}
      <div className="cx-intro-block">
        <WireMap
          lanes={wire}
          label="Invoice reconciliation pipeline, item counts from a real run"
          caption={<p className="cx-note">Item counts read off the nodes in a real run, not a diagram.</p>}
        />
      </div>

      <CaseStats items={stats} />

      <CaseSection
        eyebrow="The Problem"
        title="The payment event and the invoice live in different systems"
        lede={
          <>
            Agencies, consultants, contractors, clinics, and law firms invoice their clients and
            collect through Stripe or PayPal, then book the result in QuickBooks or Xero. Nothing
            connects the two. Someone opens the payments dashboard, opens the invoice list, and
            works down the column by eye. At ten or twenty invoices a week that is a standing
            thirty to sixty minute daily job. It scales linearly with revenue, which is the wrong
            direction for a task that produces nothing.
          </>
        }
      />

      <CaseSection
        eyebrow="What I Built"
        title="Six named outcomes instead of one red flag"
        lede={
          <>
            Every payment is classified into exactly one of seven states. A clean match marks the
            invoice paid and moves on. The other six are the ones worth paying for: a partial
            payment that must leave the invoice open, an overpayment that needs a refund decision,
            a currency mismatch, a duplicate payment against an already paid invoice, a payment
            carrying no invoice reference, and a payment referencing an invoice that does not
            exist. Each one arrives with the amounts, the invoice, and a plain sentence saying
            what to do next.
          </>
        }
      >
        <div className="cx-stack">
          <div className="cx-card">
            <div className="cx-card__head">
              <span className="cx-icon">
                <CopyCheck aria-hidden="true" />
              </span>
              <h3 className="cx-h3">The duplicate payment is the one that pays for the build</h3>
            </div>
            <p className="cx-p">
              A payment lands against an invoice that is already marked paid. Every other
              exception on this list costs someone time. This one costs a customer money, and
              the business usually finds out when the customer calls. It is flagged high
              severity and named as a possible double charge, not filed under "review". Payment
              processors retry webhooks on any non-2xx response, so this case is not
              hypothetical, it is Tuesday.
            </p>
          </div>
          <div className="cx-card">
            <div className="cx-card__head">
              <span className="cx-icon">
                <SplitSquareHorizontal aria-hidden="true" />
              </span>
              <h3 className="cx-h3">Flag the currency, don't convert it</h3>
            </div>
            <p className="cx-p">
              A payment in USD against an invoice billed in EUR could be auto converted. It
              isn't. Converting requires picking a rate source, the processor's rate, a market
              feed, or a fixed internal rate, and that is a decision with money attached that
              belongs to the business, not to the automation. The workflow flags it for manual
              FX handling and stops. Automating past the point where you have the authority to
              decide is how automations quietly produce wrong books.
            </p>
          </div>
        </div>
      </CaseSection>

      <CaseSection
        eyebrow="Proof, Not Promises"
        title="The actual output of a real run"
        lede={
          <>
            Twelve payments against a ten invoice ledger, built so every exception category fires
            exactly once. This is what the reconciliation node produced and what landed in the
            sheet, row for row.
          </>
        }
      >
        <h3 className="cx-sub">Reconciliation Log</h3>
        <div className="cx-table cx-table--stack">
          <table>
            <thead>
              <tr>
                <th>Payment</th>
                <th>Classification</th>
                <th>What it means</th>
              </tr>
            </thead>
            <tbody>
              {detail.map((row) => (
                <tr key={row.id}>
                  <td className="is-mono is-ink is-nowrap">{row.id}</td>
                  <td className={`is-mono is-nowrap ${row.status === "MATCHED" ? "is-dim" : "is-flag"}`}>{row.status}</td>
                  <td>{row.flag}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="cx-sub">Run Summary</h3>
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
            <CaseGallery items={screenshots} cols={2} />
          </div>
        )}
      </CaseSection>

      <CaseSection
        eyebrow="What The Test Suite Missed"
        title="A passing logic test is not a passing integration"
        lede={
          <>
            The classification rules were validated in a standalone script before anything was
            built in n8n, and those rules were correct. They stayed correct. What that test could
            not see was how n8n would actually execute them. Deploying to a live instance surfaced
            four configuration defects, every one of which would have produced an audit log that
            looked fine and was wrong.
          </>
        }
      >
        <div className="cx-table cx-table--stack">
          <table>
            <thead>
              <tr>
                <th>Defect</th>
                <th>What it would have produced</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Three Code nodes written per item but left in n8n's default run once for all items mode</td>
                <td className="is-mono is-accent">1 payment classified instead of 12</td>
              </tr>
              <tr>
                <td>Merge node set to combine and multiplex rather than append</td>
                <td className="is-mono is-accent">36 log rows, a cross join of both branches</td>
              </tr>
              <tr>
                <td>Both branches wired into the merge twice, directly and through the disabled nodes. Disabled nodes pass data through, so this double counted immediately</td>
                <td className="is-mono is-accent">Every payment logged twice</td>
              </tr>
              <tr>
                <td>Sheets resource locators missing their resolver flag</td>
                <td className="is-mono is-accent">Node cannot resolve the target sheet</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="cx-p cx-follow">
          A fifth issue was structural rather than a bug. The invoice load and the payment load
          ran as parallel branches while the reconciliation step depended on the invoice branch
          finishing first. That held, but by luck rather than by construction. The two loads are
          now chained so the ordering is explicit.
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

      <CaseSection eyebrow="What's Live And What Isn't" title="Said plainly, because the alternative is a demo that lies">
        <div className="cx-stack">
          <div className="cx-iconline">
            <AlertTriangle aria-hidden="true" />
            <p className="cx-p">
              The audit log is real. Payments are classified, exceptions are ranked by severity,
              and every result is written to a live Google Sheet through a real credential. That
              part runs.
            </p>
          </div>
          <div className="cx-callout">
            <p className="cx-p">
              The Slack alert and the customer receipt email sit on the canvas, wired into the
              right branches, and switched off on purpose. Pointing a demo at a live channel
              means posting six fake finance alerts into somebody's workspace every time it
              runs. So the honest description is that exceptions are classified, prioritised,
              and logged, with alerting built and ready to point at a channel, rather than
              "it alerts your finance team". Enabling it for a client is attaching a credential
              and naming a channel. The payment and invoice sources are mock nodes carrying mock
              data, so no real business's financials appear anywhere in this build.
            </p>
          </div>
        </div>
      </CaseSection>

      <CaseSection
        eyebrow="Where It Goes Next"
        title="From mock data to a real ledger"
        lede={
          <>
            Going live means four things, none of which touch the reconciliation logic. Point the
            Stripe or PayPal webhook at the trigger that already exists on the canvas and verify
            its signature before any business logic runs. Replace the invoice mock with a
            QuickBooks or Xero call for open invoices, cached or scheduled rather than fetched per
            payment. Replace the accounting mock with a real update invoice call. Then deduplicate
            on the payment ID, so a processor retrying a webhook can never process the same
            payment twice.
          </>
        }
      />

      <CaseCTA
        title="Still matching payments to invoices by eye?"
        to="/#contact"
        label="Let's talk"
        note="Built on synthetic invoice and payment data; no real business's financials were used."
      >
        I build reconciliation and ops automations that close the clean cases quietly and tell
        you exactly what's wrong with the rest.
      </CaseCTA>
      <CaseFooter />
    </CasePage>
  );
};

export default CaseStudyInvoiceReconciliation;
