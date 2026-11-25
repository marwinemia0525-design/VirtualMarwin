/** Contact copy. The headline is the site's existing line. */
export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xbdellzv'

export const contactSection = {
  eyebrow: 'Contact',
  titleThin: "Let's Automate",
  titleBold: 'Your Business.',
  lede: "Ready to streamline your business with AI automation? Let's work together.",
  directTitle: 'Reach me directly',
  availability: 'I reply within 24 hours. I work on Manila time (GMT+8), which overlaps with AU, UK and US mornings.',
  cardTitle: 'Send me a message',
  cardBody: 'Tell me about your project. I will get back to you within 24 hours.',
}

export const contactForm = {
  name: 'Name',
  email: 'Email',
  message: 'Message',
  phName: 'Your name',
  phEmail: 'your@email.com',
  phMessage: 'Tell me about your project...',
  send: 'Send Message',
  sending: 'Sending...',
  hint: 'Your message goes to my inbox through Formspree.',
  errors: { name: 'Name is required', email: 'Email is required', emailBad: 'Please enter a valid email', message: 'Message is required' },
  failed: 'Something went wrong. Please try again or',
  failedLink: 'email me directly.',
  sentTitle: 'Message sent!',
  sentBody: 'I will get back to you within 24 hours.',
  again: 'Write another',
}

/** The FAQ on the contact page (draft copy for Marwin's approval). */
export const contactFaq = {
  title: 'FAQs',
  items: [
    { q: 'How fast do you reply?', a: 'Within 24 hours. I work on Manila time (GMT+8), which overlaps with AU, UK and US mornings.' },
    {
      q: 'What tools do you build with?',
      a: 'n8n, Make.com, Zapier and GoHighLevel, with Claude, OpenAI or Gemini for the AI steps, connected through APIs and webhooks. I pick the simplest tool that fits what you already use.',
    },
    { q: 'How does a project start?', a: 'A 30 minute call to map the manual work. Then you get a fixed quote and the scope in writing before anything is built.' },
    { q: 'Can you work inside my existing accounts?', a: 'Yes. I build inside live accounts without disturbing what already runs, and I log every change I make.' },
    { q: 'What do I get at handover?', a: 'A tested build, plus SOPs and process maps so your team can run it without me.' },
    { q: 'Are your case studies real?', a: 'Each one says plainly what is verified and what is not. Demos and test builds are labelled as such.' },
  ],
}
