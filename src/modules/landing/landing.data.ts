export const NAV_LINKS = [
  { label: "Product", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Security", href: "#security" },
  { label: "Pricing", href: "#" },
] as const;

export const LOGOS = [
  { name: "Velora", label: "Velora Retail" },
  { name: "Northwind", label: "Northwind Labs" },
  { name: "Lumen", label: "Lumen Studio" },
  { name: "Cobalt", label: "Cobalt Group" },
  { name: "Marea", label: "Marea Inc." },
  { name: "ArcBridge", label: "ArcBridge" },
] as const;

export interface Feature {
  icon: string;
  title: string;
  body: string;
}
export const FEATURES: Feature[] = [
  {
    icon: "LayoutDashboard",
    title: "Unified Dashboard",
    body: "Every KPI in one place. Real-time revenue, conversion, stock and team metrics — no spreadsheet juggling.",
  },
  {
    icon: "Users",
    title: "Smart CRM",
    body: "Track leads, customers and deals in a visual pipeline. Automated follow-ups keep every relationship warm.",
  },
  {
    icon: "Package",
    title: "Inventory Control",
    body: "Multi-location stock, automatic reorder triggers and supplier sync — know exactly what you have and where.",
  },
  {
    icon: "Workflow",
    title: "Automation Engine",
    body: "Build no-code flows that connect sales, inventory and logistics. Save hours of repetitive manual work every week.",
  },
  {
    icon: "PieChart",
    title: "Deep Analytics",
    body: "Profit margins, customer LTV, sales velocity — interactive charts that turn raw data into confident decisions.",
  },
  {
    icon: "Sparkles",
    title: "Built-in AI",
    body: "Ask anything about your business in plain language. DivCode AI surfaces the insights you didn't know to look for.",
  },
];

export type MockupKey = "MockDashboard" | "MockCRM" | "MockInventory" | "MockAutomation";

export interface ShowcaseRow {
  tag: string;
  title: string;
  body: string;
  mockup: MockupKey;
  accent: string;
}
export const SHOWCASE: ShowcaseRow[] = [
  {
    tag: "Dashboard",
    title: "Your command center, always up to date",
    body: "One view to rule them all. Revenue, sales, inventory health and AI alerts — live, with zero manual refresh.",
    mockup: "MockDashboard",
    accent: "#24bbe5",
  },
  {
    tag: "CRM",
    title: "Every customer. Every conversation. Every deal.",
    body: "From first touch to loyal advocate. DivCode keeps the full customer journey in clear sight so nothing slips through the cracks.",
    mockup: "MockCRM",
    accent: "#62c4b0",
  },
  {
    tag: "Inventory",
    title: "Always know what you have and what you need",
    body: "Multi-warehouse, batch tracking, automatic reorder — inventory that runs itself so you can focus on selling.",
    mockup: "MockInventory",
    accent: "#548fcc",
  },
  {
    tag: "Automation",
    title: "Make your business run without you in the loop",
    body: "Connect any event to any action. New order? Reserve stock, invoice the customer and update the CRM — automatically.",
    mockup: "MockAutomation",
    accent: "#24bbe5",
  },
];

export interface Stat {
  value: string;
  label: string;
}
export const STATS: Stat[] = [
  { value: "3.4×", label: "faster month-end close" },
  { value: "60%", label: "less manual data entry" },
  { value: "2 hrs", label: "saved per team member daily" },
  { value: "99.9%", label: "uptime SLA" },
];

export interface Step {
  n: string;
  title: string;
  body: string;
}
export const STEPS: Step[] = [
  {
    n: "01",
    title: "Connect your data",
    body: "Import from your existing tools in minutes. CSV, API or native connectors — no developer required.",
  },
  {
    n: "02",
    title: "Configure your workspace",
    body: "Set up your team, roles and dashboards. DivCode adapts to your workflow, not the other way around.",
  },
  {
    n: "03",
    title: "Run your business smarter",
    body: "Make decisions with live data, automated alerts and AI insights — from day one.",
  },
];

export interface Badge {
  icon: string;
  label: string;
}
export const BADGES: Badge[] = [
  { icon: "ShieldCheck", label: "SOC 2 Type II" },
  { icon: "Lock", label: "End-to-end encryption" },
  { icon: "Globe", label: "GDPR & CCPA" },
  { icon: "Cpu", label: "Zero-trust architecture" },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  stars: number;
}
export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "We replaced four separate tools with DivCode and our ops team went from overwhelmed to proactive in under a month.",
    name: "Mariana Solís",
    role: "COO, Velora Retail",
    stars: 5,
  },
  {
    quote: "The AI assistant is genuinely useful. I ask 'what were my top-margin products last quarter?' and I get a real answer in seconds.",
    name: "Daniel Herrera",
    role: "Founder, Northwind Labs",
    stars: 5,
  },
  {
    quote: "Inventory used to be our biggest headache. Now I get alerts before we run out. It's like having a full-time ops manager.",
    name: "Sofía Ramírez",
    role: "Ops Director, Lumen Studio",
    stars: 5,
  },
  {
    quote: "Onboarding was fast and support is genuinely responsive. We were live in two days. Two days.",
    name: "Tomás Vega",
    role: "CEO, Cobalt Group",
    stars: 5,
  },
  {
    quote: "The automation engine saved us 12+ hours of manual work every week. That's time back with our customers.",
    name: "Lucía Mendez",
    role: "Head of Operations, Marea Inc.",
    stars: 5,
  },
  {
    quote: "Finally a platform that grows with us. We started with 5 users, now we're 40, and performance hasn't skipped a beat.",
    name: "Carlos Fuentes",
    role: "CTO, ArcBridge",
    stars: 5,
  },
];

export interface FAQ {
  q: string;
  a: string;
}
export const FAQS: FAQ[] = [
  {
    q: "How long does it take to get started?",
    a: "Most teams are fully operational within 48 hours. Our guided setup and live onboarding support means zero downtime during the switch.",
  },
  {
    q: "Can I migrate from my current tools?",
    a: "Yes. DivCode includes native importers for the most common platforms and a universal CSV import. Our team will handle any custom migrations.",
  },
  {
    q: "Is my data secure?",
    a: "DivCode is SOC 2 Type II certified, end-to-end encrypted, and fully GDPR & CCPA compliant. Your data is never sold or shared.",
  },
  {
    q: "Does DivCode work for my industry?",
    a: "DivCode is built for product-based businesses — retail, wholesale, e-commerce, and distribution. If you have inventory and customers, DivCode fits.",
  },
  {
    q: "What happens if I outgrow my plan?",
    a: "Scale up in one click. There are no data migrations, no downtime, and no re-onboarding when you upgrade.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes — 14 days, full access, no credit card required. If you need more time, just ask.",
  },
];

export interface FooterCol {
  label: string;
  links: { label: string; href: string }[];
}
export const FOOTER_COLS: FooterCol[] = [
  {
    label: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "How it works", href: "#how" },
      { label: "Security", href: "#security" },
      { label: "Changelog", href: "#" },
    ],
  },
  {
    label: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    label: "Legal",
    links: [
      { label: "Privacy policy", href: "#" },
      { label: "Terms of service", href: "#" },
      { label: "Cookies", href: "#" },
      { label: "Compliance", href: "#" },
    ],
  },
];
