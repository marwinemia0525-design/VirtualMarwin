const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[color:var(--hairline)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-wrap items-center justify-between gap-4">
        <p className="ops-mono text-xs text-[hsl(var(--ink-faint))]">
          © {currentYear} Marwin G. Emia. All rights reserved.
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 ops-mono text-xs">
          <a href="#case-study" className="ops-nav-link">Work</a>
          <a href="#about" className="ops-nav-link">About</a>
          <a href="#certifications" className="ops-nav-link">Certifications</a>
          <a href="#contact" className="ops-nav-link">Contact</a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
