// Skills in `coreSkills` are highlighted on the page.
export const coreSkills = new Set([
  "Core Java", "Spring Boot", "Microservices", "Hibernate", "Kafka",
  "PostgreSQL", "Redis", "AWS (EC2, S3, ECR, SQS)", "Docker",
]);

export const skillGroups = [
  {
    label: "Languages",
    skills: ["Core Java", "JavaScript", "TypeScript", "SQL"],
  },
  {
    label: "Backend",
    skills: [
      "Spring Boot", "Spring MVC", "Spring Data JPA", "Hibernate",
      "Spring Cloud", "Spring Security", "Spring AI", "Node.js", "Express.js",
    ],
  },
  {
    label: "Data & Messaging",
    skills: ["PostgreSQL", "MongoDB", "Redis", "Kafka", "RabbitMQ"],
  },
  {
    label: "Cloud & DevOps",
    skills: ["AWS (EC2, S3, ECR, SQS)", "Docker", "Jenkins", "CI/CD", "Linux"],
  },
  {
    label: "Testing & Tools",
    skills: ["JUnit", "Mockito", "Maven", "Git", "GitHub", "Postman", "IntelliJ IDEA"],
  },
  {
    label: "Frontend",
    skills: ["React", "Redux", "Next.js"],
  },
  {
    label: "Concepts",
    wide: true,
    skills: [
      "Microservices", "REST APIs", "OOP", "Multithreading", "Collections",
      "Design Patterns", "Distributed Systems", "Scalability", "Caching",
      "Rate Limiting", "Fault Tolerance", "Generative AI", "RAG",
      "Agile/Scrum", "Data Structures & Algorithms",
    ],
  },
];
