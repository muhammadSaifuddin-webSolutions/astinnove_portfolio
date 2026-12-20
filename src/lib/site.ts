export const site = {
  name: "AstInnov",
  legalName: "Applied Sciences & Technological Innovations",
  tagline: "Transforming Ideas into Intelligent Solutions",
  description:
    "AstInnov (Applied Sciences and Technological Innovations) is a technology and innovation company advancing Computing, IT, Artificial Intelligence and Research & Development.",
  url: "https://astinnov.com",
  email: "info@astinnov.com",
  phone: "+92 340 9876341",
  phoneHref: "tel:+923409876341",
  whatsapp: "https://wa.me/923409876341",
  location: "Pakistan",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/works", label: "Works" },
  { href: "/pricing", label: "Pricing" },
] as const;

export const services = [
  {
    id: "ai",
    title: "AI Strategy & Mapping",
    summary: "Intelligent systems that learn, reason and adapt to solve complex problems.",
    detail: "Custom artificial intelligence solutions that bring intelligence to your products and operations.",
    items: [
      "Intelligent decision-support systems",
      "Natural language processing & chatbots",
      "Generative AI applications",
      "AI strategy & consulting",
    ],
  },
  {
    id: "software",
    title: "Software & Application Development",
    summary: "Robust, scalable software and applications built for web, mobile and enterprise.",
    detail: "Modern, secure and scalable software built to your requirements.",
    items: [
      "Web & mobile applications",
      "Enterprise & cloud software",
      "APIs & system integration",
      "UI/UX design",
    ],
  },
  {
    id: "automation",
    title: "Intelligent Automation",
    summary: "Automating processes with AI to boost efficiency, accuracy and productivity.",
    detail: "Combining AI with automation to streamline workflows and reduce manual effort.",
    items: [
      "Business process automation",
      "Document processing",
      "Smart workflows & RPA",
      "Monitoring & alerts",
    ],
  },
  {
    id: "vision",
    title: "Computer Vision",
    summary: "Systems that see and understand images and video for real-world applications.",
    detail: "Teaching machines to see, recognize and understand visual information.",
    items: [
      "Object detection & recognition",
      "Image & video analytics",
      "OCR & document vision",
      "Quality inspection systems",
    ],
  },
  {
    id: "ml",
    title: "Machine Learning & Data",
    summary: "Data-driven technologies that turn raw data into insight and prediction.",
    detail: "Turning data into insight, prediction and competitive advantage.",
    items: [
      "Predictive modelling",
      "Data engineering & pipelines",
      "Analytics dashboards",
      "Model deployment (MLOps)",
    ],
  },
  {
    id: "robotics",
    title: "Robotics & Emerging Computing",
    summary: "Exploring robotics and next-generation computing for the future.",
    detail: "Exploring the frontier of computing with robotics and next-generation technologies.",
    items: [
      "Robotics prototyping",
      "IoT & embedded systems",
      "Edge AI",
      "Emerging tech exploration",
    ],
  },
] as const;

export const sectors = [
  { title: "Academia", text: "Universities & research institutions" },
  { title: "Industry", text: "Manufacturing & technology sectors" },
  { title: "Businesses", text: "Startups, SMEs & enterprises" },
  { title: "Government", text: "Public sector organizations" },
] as const;

export const works = [
  {
    slug: "support-copilot",
    title: "Support Copilot for Academia",
    image: "/assets/ui/work-device.jpg",
    description: "An intelligent support assistant that helps academic teams answer recurring questions faster.",
    deliverables: "AI assistant, knowledge RAG",
    industry: "Academia",
  },
  {
    slug: "risk-copilot",
    title: "Underwriting Risk Copilot",
    image: "/assets/ui/work-car.jpg",
    description: "Built a triage assistant to summarize claims and flag high-risk patterns.",
    deliverables: "Use-case mapping, Prompt & UI patterns",
    industry: "Fintech",
  },
  {
    slug: "clinical-notes",
    title: "Clinical Note Summarizer",
    image: "/assets/ui/work-facets.jpg",
    description: "An assistant that answers pre-visit questions and summarizes clinical notes for review.",
    deliverables: "Pre-visit RAG, HIPAA-aligned workflows",
    industry: "Healthcare",
  },
  {
    slug: "catalog-engine",
    title: "Catalog Intelligence Engine",
    image: "/assets/ui/work-headset.jpg",
    description: "A catalog copilot that understands product attributes, shopper intent, and search context.",
    deliverables: "Data cleaning & embeddings",
    industry: "Ecommerce / Retail",
  },
] as const;

export const processSteps = [
  {
    number: "01 / 03",
    title: "Discover & Scope",
    text: "Align on problems, data reality, and success metrics. Opportunity brief, KPI model, phased roadmap, effort cost ranges.",
    meta: "3–7 DAYS",
    icon: "search",
  },
  {
    number: "02 / 03",
    title: "Prototype",
    text: "De-risk unknowns and validate value quickly. Clickable UX, tech spike, eval set and eval demo.",
    meta: "1–2 WEEKS",
    icon: "bolt",
  },
  {
    number: "03 / 03",
    title: "Build & Launch",
    text: "Harden, integrate, and ship to production with monitoring, handover, and a clear improvement loop.",
    meta: "4–8 WEEKS",
    icon: "rocket",
  },
] as const;

export const faqs = [
  {
    q: "What's the typical timeline from idea to v1?",
    a: "Most first versions move from discovery to a working prototype in a few weeks, then into a production-ready release once the success metrics are clear.",
  },
  {
    q: "What do we need to start?",
    a: "A clear problem statement, access to sample data or stakeholders who can explain the workflow, and a decision-maker who can review scope.",
  },
  {
    q: "Which models/stack do you use?",
    a: "We choose the stack around the problem: modern web and cloud platforms, retrieval pipelines, and the model that best fits accuracy, latency, privacy, and cost.",
  },
  {
    q: "Are model/API costs included in pricing?",
    a: "Project fees cover research, design, and engineering. Third-party model, hosting, and API usage are estimated up front and billed separately unless agreed otherwise.",
  },
] as const;

export const pricingPlans = [
  {
    name: "Starter Plan",
    audience: "For startups",
    price: "Custom",
    period: "/ project",
    featured: false,
    includes: [
      "Discovery workshop",
      "Opportunity brief",
      "Clickable UX",
      "1 data source & 1 integration",
    ],
    detail:
      "Prove value in two weeks with a clickable UX, tech spike, and a clear go/no-go roadmap.",
  },
  {
    name: "Enterprise Plan",
    audience: "For organizations",
    price: "Custom",
    period: "/ year",
    featured: true,
    includes: [
      "Everything in Starter",
      "CI/CD, tracing, alerts, guardrails",
      "Full eval dashboard",
      "3 data sources & 3 integrations",
    ],
    detail:
      "Compliance-ready delivery for complex orgs — multi-env releases, eval dashboards, and change management.",
  },
] as const;

export const team = [
  {
    role: "Research Lead",
    focus: "Applied research and problem framing",
    image: "/assets/ui/portrait-orange.jpg",
    featured: true,
  },
  {
    role: "AI / Agent Lead",
    focus: "Intelligent agents and model workflows",
    image: "/assets/ui/portrait-man.jpg",
  },
  {
    role: "Data Engineer",
    focus: "Pipelines, retrieval, and evaluation",
    image: "/assets/ui/portrait-man-2.jpg",
  },
  {
    role: "Solutions Architect",
    focus: "Systems, integrations, and delivery",
    image: "/assets/ui/portrait-woman.jpg",
  },
  {
    role: "Product Designer",
    focus: "Human-centered AI interfaces",
    image: "/assets/ui/portrait-woman-2.jpg",
  },
] as const;

export const testimonials = [
  {
    quote:
      "AstInnov moved our idea into a working prototype quickly, and the evaluation dashboards made every decision easier to explain.",
    name: "Academia Partner",
    role: "Research Collaboration",
    image: "/assets/ui/portrait-bw.jpg",
  },
  {
    quote:
      "The team translated a messy operational problem into a working system we could actually deploy, measure, and improve.",
    name: "Industry Partner",
    role: "Technology Program",
    image: "/assets/ui/portrait-man.jpg",
  },
  {
    quote:
      "They treated research as a working method. We left with a prototype, a roadmap, and a clear view of what production would take.",
    name: "Public Sector Partner",
    role: "Innovation Initiative",
    image: "/assets/ui/portrait-woman.jpg",
  },
] as const;

export const awards = [
  { year: "2026", title: "Applied AI Delivery", org: "Innovation in AI" },
  { year: "2025", title: "Research to Product", org: "Best AI Product Design" },
  { year: "2024", title: "Human-Centered Systems", org: "Data & AI Excellence" },
] as const;
