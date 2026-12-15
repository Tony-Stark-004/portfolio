import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const SITE_URL = "https://adityakumar-portfolioo.netlify.app";
const TITLE = "Aditya Kumar — Backend Software Engineer (Java, Spring Boot)";
const DESCRIPTION =
  "Backend Software Engineer with 3.5 years of experience building production SaaS with Java and Spring Boot: microservices, event-driven pipelines, and LLM integrations for fintech, legal-tech, and recruitment.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Backend Software Engineer", "Java Developer", "Java", "Spring Boot", "Microservices",
    "Hibernate", "Kafka", "RabbitMQ", "PostgreSQL", "Redis", "AWS", "Spring AI", "RAG",
    "Aditya Kumar", "Portfolio",
  ],
  authors: [{ name: "Aditya Kumar" }],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "Aditya Kumar",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <head>
        {/*
          Inline script runs synchronously before paint — reads saved theme
          from localStorage and sets data-theme on <html> BEFORE React hydrates.
          This prevents any flash of wrong theme (FOUC).
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('portfolio-theme-v3');
                  if (saved === 'light' || saved === 'dark') {
                    document.documentElement.setAttribute('data-theme', saved);
                  } else {
                    document.documentElement.setAttribute('data-theme', 'light');
                  }
                } catch(e) {
                  document.documentElement.setAttribute('data-theme', 'light');
                }
              })();
            `,
          }}
        />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
