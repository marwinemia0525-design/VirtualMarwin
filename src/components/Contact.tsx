import { CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";


const FORMSPREE_ENDPOINT = "https://formspree.io/f/xbdellzv";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string>("");
  const { toast } = useToast();

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Please enter a valid email";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitError("");
    setIsSubmitting(true);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });
      if (!res.ok) throw new Error("Request failed");

      setIsSubmitted(true);
      toast({
        title: "Message sent!",
        description: "I will get back to you within 24 hours.",
      });
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch {
      setSubmitError("Something went wrong. Please try again or email me directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const field =
    "w-full px-4 py-3 rounded-xl bg-[color:var(--card-fill)] border text-foreground placeholder:text-muted-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 transition-colors text-sm";

  return (
    <section id="contact" className="border-t border-[color:var(--hairline)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <h2 className="font-display font-bold text-2xl sm:text-3xl">Let's Automate Your Business.</h2>
        <p className="ops-measure mt-3 text-sm sm:text-base leading-[1.7] text-muted-foreground">
          Ready to streamline your business with AI automation? Let's work together.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="https://calendly.com/marwinemia0525/30min" target="_blank" rel="noopener noreferrer" className="ops-btn ops-btn-solid">
            Schedule Call
          </a>
          <a href="mailto:marwinemia0525@gmail.com" className="ops-btn ops-btn-outline">
            Email Me
          </a>
          <a
            href="https://www.upwork.com/freelancers/~0176000d5826043a12"
            target="_blank"
            rel="noopener noreferrer"
            className="ops-btn ops-btn-outline"
          >
            Hire Me on Upwork
          </a>
          <a
            href="https://www.linkedin.com/in/marwin-emia-74a8aa366"
            target="_blank"
            rel="noopener noreferrer"
            className="ops-btn ops-btn-outline"
          >
            LinkedIn
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            {isSubmitted ? (
              <div className="ops-card p-6 sm:p-8 text-center" role="status">
                <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12 text-accent mx-auto mb-3 sm:mb-4" />
                <h3 className="font-display text-base sm:text-lg font-semibold text-foreground mb-2">Message sent!</h3>
                <p className="text-xs sm:text-sm text-muted-foreground">I will get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-xs sm:text-sm font-medium text-foreground mb-1.5">Name</label>
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => { setFormData({ ...formData, name: e.target.value }); setErrors({ ...errors, name: "" }); }}
                    className={`${field} ${errors.name ? "border-destructive" : "border-[color:var(--card-line)]"}`}
                    placeholder="Your name"
                  />
                  {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs sm:text-sm font-medium text-foreground mb-1.5">Email</label>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => { setFormData({ ...formData, email: e.target.value }); setErrors({ ...errors, email: "" }); }}
                    className={`${field} ${errors.email ? "border-destructive" : "border-[color:var(--card-line)]"}`}
                    placeholder="your@email.com"
                  />
                  {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="message" className="block text-xs sm:text-sm font-medium text-foreground mb-1.5">Message</label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => { setFormData({ ...formData, message: e.target.value }); setErrors({ ...errors, message: "" }); }}
                    className={`${field} resize-none ${errors.message ? "border-destructive" : "border-[color:var(--card-line)]"}`}
                    placeholder="Tell me about your project..."
                  />
                  {errors.message && <p className="text-xs text-destructive mt-1">{errors.message}</p>}
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="ops-btn ops-btn-solid w-full disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
                {submitError && (
                  <p className="text-xs sm:text-sm text-destructive text-center mt-2" role="alert">
                    {submitError}
                  </p>
                )}
              </form>
            )}
          </div>

          <dl className="space-y-0 border-t border-[color:var(--hairline)] self-start">
            <div className="py-4 border-b border-[color:var(--hairline)]">
              <dt className="ops-mono text-[11px] tracking-wide text-[hsl(var(--ink-faint))] uppercase">Email</dt>
              <dd className="mt-1 text-sm font-medium">
                <a href="mailto:marwinemia0525@gmail.com" className="ops-nav-link text-foreground hover:text-accent">marwinemia0525@gmail.com</a>
              </dd>
            </div>
            <div className="py-4 border-b border-[color:var(--hairline)]">
              <dt className="ops-mono text-[11px] tracking-wide text-[hsl(var(--ink-faint))] uppercase">Phone</dt>
              <dd className="mt-1 text-sm font-medium">
                <a href="tel:+639300531734" className="ops-nav-link text-foreground hover:text-accent">+63 930 053 1734</a>
              </dd>
            </div>
            <div className="py-4 border-b border-[color:var(--hairline)]">
              <dt className="ops-mono text-[11px] tracking-wide text-[hsl(var(--ink-faint))] uppercase">Location</dt>
              <dd className="mt-1 text-sm font-medium text-foreground">Davao del Sur, Philippines</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
};

export default Contact;
