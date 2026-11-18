import { useState } from "react";
import { Menu, X } from "lucide-react";

const CALENDLY = "https://calendly.com/marwinemia0525/30min";
const CV = "https://drive.google.com/file/d/1NOHqD0ggnzztQSckx_rH-0Jvh3aC3yhU/view?usp=sharing";

const navLinks = [
  { href: "#case-study", label: "Systems" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="ops-chrome sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        <a href="#main" className="font-display font-bold text-lg tracking-tight" aria-label="Marwin Emia, top of page">
          MARWIN<span className="text-accent">.</span>EMIA
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm" aria-label="Primary">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="ops-nav-link">
              {l.label}
            </a>
          ))}
          <a href="/roi" className="ops-nav-link">ROI Calculator</a>
          <a href={CV} target="_blank" rel="noopener noreferrer" className="ops-nav-link">Download CV</a>
          <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="ops-btn ops-btn-outline ops-btn-sm">
            Book a Call
          </a>
        </nav>

        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full ops-nav-link"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="md:hidden border-t border-[color:var(--hairline)] bg-background">
          <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} onClick={close} className="ops-nav-link py-3 text-sm">
                {l.label}
              </a>
            ))}
            <a href="/roi" onClick={close} className="ops-nav-link py-3 text-sm">ROI Calculator</a>
            <a href={CV} target="_blank" rel="noopener noreferrer" onClick={close} className="ops-nav-link py-3 text-sm">Download CV</a>
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" onClick={close} className="ops-btn ops-btn-solid mt-2">
              Book a Call
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
