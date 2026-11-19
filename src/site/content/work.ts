export type CaseStudyCard = {
  to: string
  audience: string
  tags: string[]
  diagram: 'branch' | 'route' | 'split' | 'gate' | 'merge' | 'audit' | 'sync'
  title: string
  text: string
  steps: string[]
}

/** The seven case study cards: title, text and steps are the site's existing copy, word for word. */
export const caseStudies: CaseStudyCard[] = [
  {
    to: "/case-studies/ai-receptionist",
    audience: "client",
    tags: ["CLIENT", "VAPI + N8N"],
    diagram: "branch" ,
    title: "An AI receptionist, live on a real call in 24 hours",
    text: "Built and shipped a Vapi voice agent plus n8n speed-to-lead pipeline for a mortgage brokerage, verified with a live inbound call the same day: qualified, warm-transferred, and logged to the CRM as a hot lead in 65 seconds.",
    steps: ["Inbound Call (Vapi)", "AI Qualifies Lead", "Book or Transfer", "Logged to CRM"],
  },
  {
    to: "/case-studies/healthcare-front-desk",
    audience: "client",
    tags: ["CLIENT", "GHL + CLAUDE"],
    diagram: "route" ,
    title: "An AI front desk that books patients in 30 seconds",
    text: "A healthcare speed-to-lead system for a demo clinic: web form and conversational AI intake, LLM triage with human-review fallback, real calendar booking, verified against execution logs, with 16 real bugs found and fixed along the way.",
    steps: ["Patient Submits Form", "GHL Dedupe Lookup", "Claude Triage", "Booked + Alert Sent"],
  },
  {
    to: "/case-studies/dwinvideo",
    audience: "recruiter",
    tags: ["RECRUITER", "AI AGENT PIPELINE"],
    diagram: "split" ,
    title: "DwinVideo: an AI-operated video editing pipeline",
    text: "Raw talking-head in, branded short out. Transcription-driven cuts, karaoke captions, motion graphics as code, -14 LUFS audio mastering, and a premium bespoke edit tier, run end-to-end by an AI agent watching a Drive folder.",
    steps: ["Raw Video Dropped (Drive)", "Transcribe + Auto-Cut", "Captions + Graphics", "Final.mp4 Delivered"],
  },
  {
    to: "/case-studies/content-pipeline",
    audience: "client recruiter",
    tags: ["CLIENT + RECRUITER", "N8N"],
    diagram: "gate" ,
    title: "A content pipeline that cannot publish without you",
    text: "Drop a file in a Drive folder, get an AI-written draft, review it, approve it on Telegram, and only then does it go live. Four n8n workflows on one shared queue, with four real bugs documented and an honest account of what is proven and what is not.",
    steps: ["File Dropped (Drive)", "AI Drafts Copy (Claude)", "Human Approves (Telegram)", "Published (FB API)"],
  },
  {
    to: "/case-studies/ecommerce-reconciliation",
    audience: "client recruiter",
    tags: ["CLIENT + RECRUITER", "N8N"],
    diagram: "merge" ,
    title: "A monthly close that closes itself, until it can't",
    text: "Built an n8n reconciliation engine that pulls Shopify orders, Stripe payouts, and QuickBooks Online ledger entries into one pass, matches them against exact fee and deposit rules, and flags only the transactions a bookkeeper actually needs to look at, each one with the specific reason attached.",
    steps: ["Pull Shopify + Stripe + QBO", "Merge Sources", "Reconcile (Code Node)", "Matched vs Flagged"],
  },
  {
    to: "/case-studies/invoice-reconciliation",
    audience: "client recruiter",
    tags: ["CLIENT + RECRUITER", "N8N"],
    diagram: "audit" ,
    title: "Invoice reconciliation that names the problem",
    text: "Every Stripe and PayPal payment matched against the open invoice ledger, sorted into one of six named exceptions ranked by severity, and written to a live audit log. Catches the partial payment, the currency mismatch, and the duplicate that would otherwise reach the customer as a double charge.",
    steps: ["Load Invoices + Payments", "Reconcile (Code Node)", "Matched vs Exception", "Logged to Audit Sheet"],
  },
  {
    to: "/case-studies/vapi-ghl-sync",
    audience: "client",
    tags: ["CLIENT", "VAPI + GHL"],
    diagram: "sync" ,
    title: "Voice AI call data into the CRM, without duplicates",
    text: "A Vapi to GoHighLevel sync in n8n that searches by phone before it writes, so a repeat caller updates their existing record instead of becoming a second one. Handles transfers, blocked caller ID, and payloads too incomplete to safely store.",
    steps: ["Vapi Webhook (Call Ends)", "Normalize + Search Contact", "Update or Create (GHL)", "Synced Response"],
  },
]
