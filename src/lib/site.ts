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
  { href: "/research", label: "Research & R&D" },
  { href: "/contact", label: "Contact" },
] as const;

export const services = [
  {
    id: "ai",
    title: "AI-Powered Systems",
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
