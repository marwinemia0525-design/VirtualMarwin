import marwinImage from "@/assets/marwin-emia.webp";

const CALENDLY = "https://calendly.com/marwinemia0525/30min";
const CV = "https://drive.google.com/file/d/1NOHqD0ggnzztQSckx_rH-0Jvh3aC3yhU/view?usp=sharing";

const Hero = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 sm:pt-20 pb-14 sm:pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto] gap-10 lg:gap-14 items-start">
        <div>
          <h1 className="font-display font-extrabold leading-[1.02] text-[clamp(2.5rem,6vw,4.75rem)] tracking-[-0.02em]">
            Automation judgment,
            <br />
            <span className="text-accent">earned on the floor.</span>
          </h1>

          <blockquote className="ops-measure mt-7 text-lg sm:text-xl leading-[1.7] text-muted-foreground">
            "What sets me apart is where that instinct comes from: I spent 7+ years running full branch operations, budgets, staff, collections, and reporting, before I ever touched a workflow tool. I know what a business actually needs automated, because I used to be the one drowning in the manual version of the work."
          </blockquote>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href={CV} target="_blank" rel="noopener noreferrer" className="ops-btn ops-btn-solid">
              Download CV
            </a>
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="ops-btn ops-btn-outline">
              Book a Call
            </a>
          </div>

          <p className="ops-mono mt-10 text-[11px] sm:text-xs tracking-wide leading-loose text-[hsl(var(--ink-faint))]">
            50+ WORKFLOWS BUILT&nbsp;&nbsp;·&nbsp;&nbsp;2,600+ EXECUTIONS&nbsp;&nbsp;·&nbsp;&nbsp;N8N, GOHIGHLEVEL, MAKE.COM, ZAPIER
          </p>
        </div>

        <div className="justify-self-start lg:justify-self-end">
          <div className="w-44 h-44 sm:w-56 sm:h-56 lg:w-72 lg:h-72 rounded-xl overflow-hidden border border-[color:var(--card-line)] shadow-[8px_8px_0_0_rgb(0_0_0/0.45),0_0_0_1px_hsl(var(--accent)/0.18)]">
            <img
              src={marwinImage}
              alt="Marwin G. Emia - AI Automation Specialist"
              loading="eager"
              decoding="async"
              {...({ fetchpriority: "high" } as Record<string, string>)}
              className="w-full h-full object-cover object-center"
              width={304}
              height={304}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
