/** Every word visitors read. Lines marked † assume clients get a monthly report. */

export const site = {
  name: "Alore Consulting Services",
  title: "Alore Consulting Services | Bookkeeping and accounting for small businesses",
  description:
    "Alore Consulting Services handles bookkeeping and accounting for small business owners, so your numbers are clear and up to date.",
};

export const cta = { label: "Get in touch", href: "#contact" };

export const menu = [
  { label: "What we do", href: "#services" },
  { label: "Who we are", href: "#who-we-are" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Questions", href: "#questions" },
];

export const hero = {
  heading: "Know where your business stands",
  text: site.description,
};

export const report = {
  heading: ["You run the shop.", "We keep the books."],
  // †
  text: "Each month you get a plain report showing what came in, what went out and what was left over.",
  title: "Your month, in one page",
  rows: [
    { label: "Sales", amount: 24800 },
    { label: "Stock and supplies", amount: -9300 },
    { label: "Wages", amount: -8200 },
    { label: "Rent and other costs", amount: -3100 },
  ],
  totalLabel: "Left over",
  note: "Sample report with made-up figures",
};

export const services = [
  {
    title: "Bookkeeping",
    text: "We record and organize what comes in and what goes out, so nothing piles up.",
  },
  {
    title: "Accounting",
    text: "We turn those records into reports you can read and use to make decisions.",
  },
];

export const about = {
  heading: "Who we are",
  // From the owner. Confirm the license is active before launch.
  lead: "Behind Alore Consulting Services is a CPA from California with over 25 years of experience.",
  text: "CPA stands for certified public accountant. It's a license a state gives to accountants who pass a national exam and meet its education and experience requirements.",
  picture: "An accountant's desk with ledgers, a calculator and a lamp, by a window that looks out on California hills and palm trees",
};

export const steps = {
  heading: "How it works",
  items: [
    {
      title: "Tell us about your business",
      text: "Send the form with what you do and what you need help with.",
    },
    {
      title: "We get your books in order",
      text: "We agree what's needed, then collect and organize your records.",
    },
    {
      title: "See where you stand",
      // †
      text: "You get a clear report each month, in plain words.",
    },
  ],
};

export const questions = {
  heading: "Common questions",
  items: [
    {
      question: "What's the difference between bookkeeping and accounting?",
      answer:
        "Bookkeeping is recording what your business earns and spends. Accounting is using those records to show how the business is doing. You can ask us about either or both.",
    },
    {
      question: "What if my books are behind?",
      answer:
        "Tell us roughly how far behind they are. The first step is working out what's there and what's missing.",
    },
    {
      question: "What do I need to get started?",
      answer:
        "Only the form. Please don't send any documents yet. We'll tell you what's needed and how to share it.",
    },
    {
      question: "How much does it cost?",
      answer:
        "It depends on the size of your business and the state of your records. Tell us a little about both and we can talk about price before you commit to anything.",
    },
  ],
};

export const contact = {
  heading: "Tell us about your business",
  text: "Send us a few details and we'll reply by email.",
  labels: {
    name: "Your name",
    email: "Email",
    business: "Business name",
    phone: "Phone (optional)",
    message: "What do you need help with?",
  },
  errors: {
    name: "Enter your name",
    email: "Enter an email address, like name@example.com",
    business: "Enter your business name",
    message: "Tell us what you need help with",
    messageTooLong: "Keep this under 2,000 characters",
  },
  note: "Please don't include tax IDs, bank details or documents.",
  send: "Send enquiry",
  sending: "Sending…",
  sentTitle: "Thanks, we've got your enquiry.",
  sentText: "We'll reply to the email address you gave.",
  failed: "Your enquiry wasn't sent. Check your connection and try again.",
  notConnected: "This form isn't connected yet, so nothing was sent.",
};

export const footer = {
  text: "Bookkeeping and accounting for small business owners.",
};
