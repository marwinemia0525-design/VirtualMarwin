const testimonials = [
  {
    name: "Kuys RJ Villamer",
    role: "Mentor — Technical Virtual Assistants PH",
    badge: "n8n Ambassador 🇵🇭",
    content: "Marwin has shown strong dedication in learning automation and technical VA skills. His ability to understand workflows, build systems, and continuously improve makes him a promising automation specialist. He is reliable, resourceful, and committed to delivering quality work.",
  },
  {
    name: "Aireen Lucero",
    role: "Area Manager",
    content: "Marwin applies automation directly to his role as branch manager, from streamlining QR payment processing to identifying smarter ways to run daily operations.",
  },
  {
    name: "Rhea Caumpay",
    role: "Owner of FJ Alde Car Trading",
    content: "Marwin built our website and an AI agent for our Facebook page, giving us a professional online presence and a way to respond to customers automatically, any time of day.",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="border-t border-[color:var(--hairline)] max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <h2 className="font-display font-bold text-2xl sm:text-3xl">What People Say</h2>
      <p className="mt-2 text-sm sm:text-base text-muted-foreground">
        Kind words from mentors and clients who reached out to work with me.
      </p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
        {testimonials.map((t) => (
          <figure key={t.name} className="ops-card p-5 sm:p-6 flex flex-col">
            <blockquote className="text-sm leading-[1.7] text-muted-foreground flex-1">"{t.content}"</blockquote>
            <figcaption className="mt-5 pt-4 border-t border-[color:var(--hairline)]">
              <p className="text-sm font-semibold text-foreground">{t.name}</p>
              <p className="text-xs text-[hsl(var(--ink-faint))]">{t.role}</p>
              {"badge" in t && t.badge && (
                <p className="ops-mono mt-2 text-[10.5px] text-accent">{t.badge}</p>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
