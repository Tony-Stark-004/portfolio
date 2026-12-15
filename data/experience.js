export const experience = [
  {
    id: 1,
    company: "Wasserstoff RJ Innovations",
    role: "Software Engineer",
    period: "Jan 2025 — Present",
    location: "Gurugram, Haryana",
    bullets: [
      {
        title: "Bank, GST & TDS reconciliation",
        metric: "~65% auto-reconciled",
        text: "In a multi-tenant finance platform: mapped ledger parties to invoices so confidence-scored matching auto-reconciles ~65% of bank transactions, detecting TDS-deducted payments; matched GSTR-2B with invoices.",
      },
      {
        title: "LitLaw: Git-style legal documents",
        href: "https://litt.law/",
        metric: "500 MB uploads",
        text: "Version history and live co-editing built on SHA-512 content addressing, with reliable uploads up to 500 MB via direct-to-storage pre-signed uploads, AWS S3 / Azure fallback, and deduplication.",
      },
      {
        title: "LitLaw: streaming legal AI assistant",
        href: "https://litt.law/",
        metric: "<1s first token",
        text: "Real-time legal AI chat that streams responses, tool calls, and agent steps as it drafts and edits documents in the user's workspace, with human-in-the-loop approval of agent changes. First token in under 1s, 50+ concurrent streams, and resume-on-reconnect for slow networks, plus multi-channel alerts (email, SMS, in-app) via Redis pub/sub.",
      },
      {
        title: "ChaturAI: resume-parsing API",
        href: "https://www.youtube.com/watch?v=Dmvqi6xgjbY",
        metric: "300–400 resumes/day",
        text: "An AI recruitment platform whose parsing API converts 300–400 resumes a day into structured candidate profiles (skills, experience, education) in under 5s each.",
      },
    ],
    tags: ["Java", "Spring Boot", "Microservices", "PostgreSQL", "Redis", "RabbitMQ", "AWS", "Docker"],
  },
  {
    id: 2,
    company: "Rooba Finance",
    role: "Full Stack Engineer",
    period: "Jun 2023 — Jan 2025",
    location: "Gurugram, Haryana",
    bullets: [
      {
        title: "Token compliance platform",
        metric: "Enterprise clients",
        text: "Delivered a full-stack token compliance platform on Polygon blockchain, enabling regulated on-chain token transfers and compliance verification; adopted by enterprise clients in production.",
      },
      {
        title: "Automated KYC onboarding",
        text: "Integrated Idefy KYC verification (PAN, Aadhaar, face match) into user onboarding, automating identity checks and eliminating manual document review.",
      },
      {
        title: "Corporate verification",
        metric: "~70% less effort",
        text: "Automated MCA-based corporate verification, enabling instant business identity validation and reducing enterprise compliance verification effort by ~70%.",
      },
    ],
    tags: ["REST APIs", "PostgreSQL", "Blockchain", "KYC Integration", "React", "AWS"],
  },
];
