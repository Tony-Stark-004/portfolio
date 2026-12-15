export const projects = [
  {
    id: "ecom",
    number: "01",
    title: "E-Commerce Microservices Platform",
    description:
      "A production-style e-commerce backend split into 7 independent Spring Boot services (User, Product, Order, and Notification behind an API Gateway, with Config Server and Eureka), each owning its own data and deployment lifecycle.",
    highlights: [
      { icon: "⚡", text: "Async order notifications via RabbitMQ + Spring Cloud Stream with durable queues" },
      { icon: "🛡️", text: "Fault tolerance with Resilience4j circuit breakers and retries; Redis-backed rate limiting at the API Gateway" },
      { icon: "🔒", text: "OAuth2 / JWT security via Keycloak with centralized authentication at the gateway" },
      { icon: "📊", text: "Observability: Prometheus metrics, Loki logs, Zipkin tracing, Grafana dashboards" },
      { icon: "🔄", text: "Jenkins CI/CD: parallel Docker builds, Docker Hub push, SSH deploy with immutable image tags" },
      { icon: "🐳", text: "15+ containers orchestrated with Docker Compose for single-command local deployment" },
    ],
    tech: [
      "Java 21", "Spring Boot", "Spring Cloud", "Eureka", "API Gateway",
      "Keycloak", "RabbitMQ", "Redis", "MongoDB", "PostgreSQL", "Resilience4j",
      "Prometheus", "Grafana", "Zipkin", "Loki", "Docker", "Jenkins",
    ],
    youtubeUrl: "https://www.youtube.com/watch?v=SvC2JqENiGI",
    posterAspect: "8 / 3", // thumbnail has thick black borders top & bottom
    githubUrl: "https://github.com/Tony-Stark-004/microservice-ecom-0-deploy",
    repos: [
      { icon: "🔧", name: "microservice-ecom-0-deploy", desc: "Deploy & Docker Compose", url: "https://github.com/Tony-Stark-004/microservice-ecom-0-deploy" },
      { icon: "⚙️", name: "microservice-ecom-1-configserver", desc: "Config Server", url: "https://github.com/Tony-Stark-004/microservice-ecom-1-configserver" },
      { icon: "🔍", name: "microservice-ecom-2-servicediscovery", desc: "Service Discovery (Eureka)", url: "https://github.com/Tony-Stark-004/microservice-ecom-2-servicediscovery" },
      { icon: "🌐", name: "microservice-ecom-3-apigateway", desc: "API Gateway", url: "https://github.com/Tony-Stark-004/microservice-ecom-3-apigateway" },
      { icon: "👤", name: "microservice-ecom-4-user", desc: "User Service", url: "https://github.com/Tony-Stark-004/microservice-ecom-4-user" },
      { icon: "📦", name: "microservice-ecom-5-product", desc: "Product Service", url: "https://github.com/Tony-Stark-004/microservice-ecom-5-product" },
      { icon: "🛒", name: "microservice-ecom-6-order", desc: "Order Service", url: "https://github.com/Tony-Stark-004/microservice-ecom-6-order" },
      { icon: "🔔", name: "microservice-ecom-7-notification", desc: "Notification Service", url: "https://github.com/Tony-Stark-004/microservice-ecom-7-notification" },
    ],
  },
  {
    id: "helpdesk",
    number: "02",
    title: "AI Helpdesk Backend",
    description:
      "An AI helpdesk assistant (Liza) that handles support end-to-end: answers FAQs from a knowledge base, creates and tracks tickets in PostgreSQL, sends email notifications, and remembers conversation history across sessions.",
    highlights: [
      { icon: "🧠", text: "RAG pipeline: FAQ embeddings in pgvector with cosine similarity search to ground LLM responses and reduce hallucinations" },
      { icon: "🔧", text: "Spring AI tool calling: the model invokes Java methods (createTicket, getTicket, sendEmail) to take real actions" },
      { icon: "💬", text: "JDBC-backed persistent chat memory per session, so conversations survive restarts" },
      { icon: "🤖", text: "Dual LLM support: Google Gemini (cloud) + Ollama llama3.2 (local inference)" },
    ],
    tech: [
      "Java 21", "Spring Boot 4", "Spring AI", "RAG", "Tool Calling",
      "Google Gemini", "Ollama", "pgvector", "PostgreSQL", "Docker",
    ],
    youtubeUrl: "https://www.youtube.com/watch?v=UgYqoJtaIQI",
    posterAspect: "1.9 / 1", // thin black border at the bottom of the thumbnail
    githubUrl: "https://github.com/Tony-Stark-004/helpdesk-ai",
    repos: [
      { icon: "🤖", name: "helpdesk-ai", desc: "AI Helpdesk Backend: full source", url: "https://github.com/Tony-Stark-004/helpdesk-ai" },
    ],
  },
];
