# Remove the Services section

The About section already displays services under "What I Bring to the Table" (5 expertise items: Full-Stack Workflow Automation, AI Integrations & Prompt Engineering, CRM Automation & Lead Capture, GoHighLevel Configuration & Funnels, Operational Efficiency Systems), so the dedicated Services section is redundant.

## Changes

1. **`src/pages/Index.tsx`** - Remove the `<Services />` import (line 8) and the `<Reveal eager><Services /></Reveal>` block (line 28). The Featured Case Study section becomes the first below-the-fold section.

2. **`src/components/Navbar.tsx`** - Remove the `{ href: "#services", label: "Services" }` entry from `navLinks` (line 7) so the nav reads: Logo | About | My Work | Contact.

3. **`src/components/Footer.tsx`** - Remove the `<a href="#services">Services</a>` link (line 26) from the footer nav.

4. **Optional cleanup** - Delete `src/components/Services.tsx` since it is no longer imported anywhere. (The file can stay if you prefer to keep it for future use.)

The Services section's anchor (`#services`) will no longer exist, so removing the nav links prevents dead anchor jumps. No visual design changes to other sections.

## Result

Section order becomes: Loader -> Hero -> Featured Case Study -> Portfolio -> About -> Experience -> Certifications -> Additional Certifications -> Tools -> Testimonials -> Contact.
