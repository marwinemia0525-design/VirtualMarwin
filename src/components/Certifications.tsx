// Compact credentials block for the console. Every verify URL below is carried
// over unchanged from the previous Certifications and AdditionalCertifications
// components. Credentials without a public verification page stay as plain text.

type Linked = { title: string; meta: string; url: string };
type Plain = { title: string; meta: string };

const flagship: Linked[] = [
  {
    title: "HighLevel CRM — Full Training",
    meta: "Technical Virtual Assistants PH · May 2026",
    url: "https://my-certificates.com/certificates/69fa98ebe5f6646f56d478cf",
  },
  {
    title: "AI Automation with n8n — Full Training",
    meta: "Technical Virtual Assistants PH · May 2026",
    url: "https://my-certificates.com/certificates/69f4ab00cc6437df9d9f7d26",
  },
  {
    title: "No Code Automation with Zapier — Full Training",
    meta: "Technical Virtual Assistants PH · March 2026",
    url: "https://my-certificates.com/certificates/69b01e1d1a2231f63bf7eeb7",
  },
  {
    title: "No Code Automation with Make.com — Full Training",
    meta: "Technical Virtual Assistants PH · April 2026",
    url: "https://my-certificates.com/certificates/69cf9091395a8c8f35c7806c",
  },
];

const additional: Linked[] = [
  { title: "Claude Code 101", meta: "Anthropic Academy · June 25, 2026", url: "https://verify.skilljar.com/c/4yzdksdz7b6g" },
  { title: "Claude Code in Action", meta: "Anthropic Education · June 26, 2026", url: "https://verify.skilljar.com/c/rkd3mwyj8pmu" },
  { title: "Model Context Protocol: Advanced Topics", meta: "Anthropic Education · June 27, 2026", url: "https://verify.skilljar.com/c/9ujm6y8iinrv" },
  { title: "Introduction to Agent Skills", meta: "Anthropic Education · June 27, 2026", url: "https://verify.skilljar.com/c/u7sw5sh75c6x" },
  { title: "Introduction to Claude Cowork", meta: "Anthropic Education · June 26, 2026", url: "https://verify.skilljar.com/c/eqctkrvprhk8" },
  { title: "In Practice: AI, Testing & Best Practices", meta: "n8n Education Team · June 21, 2026", url: "https://learn.n8n.io/certificates/d9272f1a6b9548509b8bc81b4eaa0a2d" },
  { title: "Prompt Engineering — Full Training", meta: "Technical Virtual Assistants PH · April 14, 2026", url: "https://my-certificates.com/certificates/69dde353395a8c8f35d0f4bb" },
  { title: "WordPress Web Page Building and Maintenance", meta: "Technical Virtual Assistants PH · May 6, 2026", url: "https://my-certificates.com/certificates/69fac26d10b8479ec0addd3b" },
];

const unlinked: Plain[] = [
  { title: "Masterclass Virtual Assistant (MVA) — Completion", meta: "Surge Marketplace · May 2025 · 40 Hours" },
  { title: "Masterclass Virtual Assistant (MVA) — Attendance", meta: "Surge Marketplace · May 2025" },
  { title: "Best in Content Plan Award", meta: "Surge Freelancing Marketplace · May 2025" },
  { title: "DavSur Free Virtual Assistant Workshop", meta: "Digos City · September 2025" },
  { title: "Civil Service Eligibility — Professional Level", meta: "CSC Region XI · Rating: 80.26% · March 2022" },
];

const education = {
  degree: "Bachelor of Arts",
  major: "Major in English",
  school: "Southeastern College of Padada",
  period: "2017",
};

const LinkedRow = ({ c }: { c: Linked }) => (
  <li>
    <a
      href={c.url}
      target="_blank"
      rel="noopener noreferrer"
      className="ops-nav-link group flex flex-col gap-0.5 py-3 border-b border-[color:var(--hairline)]"
    >
      <span className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors">{c.title}</span>
      <span className="ops-mono text-[11px] text-[hsl(var(--ink-faint))]">{c.meta}</span>
    </a>
  </li>
);

const Certifications = () => {
  return (
    <section id="certifications" className="border-t border-[color:var(--hairline)] max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <h2 className="font-display font-bold text-2xl sm:text-3xl">Certifications &amp; Verified Skills</h2>
      <p className="mt-2 text-sm sm:text-base text-muted-foreground">Proof of Skills &amp; Continuous Learning</p>

      <div className="mt-8 grid md:grid-cols-2 gap-x-10 gap-y-8 items-start">
        <div className="space-y-8">
          <div>
            <h3 className="ops-mono text-[11px] tracking-wide text-[hsl(var(--ink-faint))] uppercase">Verify flagship credentials</h3>
            <ul>
              {flagship.map((c) => (
                <LinkedRow key={c.url} c={c} />
              ))}
            </ul>
          </div>
          <div>
            <h3 className="ops-mono text-[11px] tracking-wide text-[hsl(var(--ink-faint))] uppercase">Other credentials</h3>
            <ul>
              {unlinked.map((c) => (
                <li key={c.title} className="flex flex-col gap-0.5 py-3 border-b border-[color:var(--hairline)]">
                  <span className="text-sm font-semibold text-foreground">{c.title}</span>
                  <span className="ops-mono text-[11px] text-[hsl(var(--ink-faint))]">{c.meta}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="space-y-8">
          <div>
            <h3 className="ops-mono text-[11px] tracking-wide text-[hsl(var(--ink-faint))] uppercase">Additional certifications</h3>
            <ul>
              {additional.map((c) => (
                <LinkedRow key={c.url} c={c} />
              ))}
            </ul>
          </div>
          <div>
            <h3 className="ops-mono text-[11px] tracking-wide text-[hsl(var(--ink-faint))] uppercase">Education</h3>
            <div className="py-3">
              <p className="text-sm font-semibold text-foreground">{education.degree}</p>
              <p className="text-sm text-muted-foreground">{education.major}</p>
              <p className="text-sm text-muted-foreground mt-1">{education.school}</p>
              <p className="ops-mono text-[11px] text-[hsl(var(--ink-faint))] mt-1">{education.period}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
