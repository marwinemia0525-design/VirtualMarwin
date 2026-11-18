import portraitImage from "@/assets/marwin-portrait.webp";

const CALENDLY = "https://calendly.com/marwinemia0525/30min";
const LINKEDIN = "https://www.linkedin.com/in/marwin-emia-74a8aa366";

const roles = [
  {
    title: "AI Workflow & Automation Specialist",
    company: "Tara Ai Community (formerly Technical Virtual Assistants PH)",
    period: "2025 — Present",
  },
  {
    title: "Branch Manager & Operations Lead",
    company: "Desmark Corp & Premio Corp",
    period: "2017 — 2024",
  },
];

const About = () => {
  return (
    <section id="about" className="border-t border-[color:var(--hairline)] max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] gap-10 lg:gap-14 items-start">
        <div className="w-full max-w-xs lg:max-w-none">
          <div className="rounded-xl overflow-hidden border border-[color:var(--card-line)] shadow-[8px_8px_0_0_rgb(0_0_0/0.45)]">
            <img
              src={portraitImage}
              alt="Marwin G. Emia - AI Automation Specialist"
              className="w-full h-auto object-cover"
              loading="lazy"
              width={768}
              height={1024}
            />
          </div>
        </div>

        <div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl">AI Workflow &amp; Automation Specialist</h2>
          <p className="mt-2 text-base sm:text-lg font-semibold text-muted-foreground">
            Automation Consultant for Agencies &amp; Service Businesses
          </p>

          <div className="ops-measure mt-6 space-y-4 text-sm sm:text-base text-muted-foreground leading-[1.7]">
            <p>
              I'm Marwin Emia, an AI &amp; Workflow Automation Specialist building multi-step pipelines with n8n, Make.com, Zapier, GoHighLevel, and AI integrations (ChatGPT, Claude, Gemini, Grok), from lead capture flows and CRM automations to full operational systems.
            </p>
            <p>
              That judgment is already running in production. At Desmark Digos, I built and maintain a live payment monitoring system: five interconnected n8n workflows that classify incoming payment screenshots with AI, cross-check them against a Google Sheets aging ledger, and alert collectors in real time. It's not a demo, it's the system my own branch runs on every day.
            </p>
          </div>

          <ul className="mt-8 border-t border-[color:var(--hairline)]">
            {roles.map((r) => (
              <li key={r.title} className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 py-3 border-b border-[color:var(--hairline)]">
                <div>
                  <p className="text-sm font-semibold text-foreground">{r.title}</p>
                  <p className="text-sm text-muted-foreground">{r.company}</p>
                </div>
                <p className="ops-mono text-[11px] text-[hsl(var(--ink-faint))]">{r.period}</p>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="mailto:marwinemia0525@gmail.com" className="ops-btn ops-btn-outline">Email Me</a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="ops-btn ops-btn-outline">LinkedIn</a>
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="ops-btn ops-btn-solid">Book a Free Call</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
