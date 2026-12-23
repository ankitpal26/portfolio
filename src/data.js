export const profile = {
  name: "Ankit Pal",
  role: "Java Backend Developer",
  location: "Bengaluru, India",
  email: "ankitpal28090016@gmail.com",
  phone: "+91 8176939643",
  linkedin: "https://www.linkedin.com/in/ankit-pal-0004101b7/",
  github: "https://github.com/ankitpal26",
  intro:
    "I build scalable APIs, microservices and enterprise integrations with Java and Spring Boot. I have 3 years of experience, including my internship.",
  about: [
    "I started at Altimetrik as an intern, working close to the database. Writing queries and tracing bugs through Hibernate taught me to look at what happens after an API receives a request.",
    "Today I build services for staffing teams. My work ranges from making employee searches faster to keeping profiles up to date when a document changes in SharePoint. I design for the cases where an upstream service fails or a query has to handle more data.",
    "I’m currently exploring system design, AI agents and the Model Context Protocol (MCP).",
  ],
  education: "B.Tech in Computer Science Engineering",
  university: "Dr. A.P.J. Abdul Kalam Technical University, Uttar Pradesh",
  graduation: "2022",
  employer: "Altimetrik India Pvt Ltd",
  availability: "Open to full-time and freelance opportunities",
};
export const skills = [
  ["Programming Languages", "Java", "SQL", "Multithreading"],
  [
    "Backend Frameworks",
    "Spring Boot",
    "Spring MVC",
    "Hibernate",
    "JPA",
    "Spring Data JPA",
  ],
  ["Databases", "PostgreSQL", "MySQL", "Query optimization", "Caching"],
  [
    "Microservices and Messaging",
    "Kafka",
    "Microservices",
    "REST APIs",
    "Feign Client",
    "Batch processing",
  ],
  ["Cloud and DevOps", "Docker", "AWS S3", "Scheduled jobs"],
  ["Security", "Spring Security", "JWT"],
  [
    "Developer Tools",
    "Git",
    "GitHub",
    "Maven",
    "Postman",
    "IntelliJ IDEA",
    "Agile development",
  ],
  ["AI and Emerging Technologies", "AI agents", "MCP", "System design"],
];
export const jobs = [
  {
    role: "Associate Software Engineer",
    type: "Full-time",
    dates: "Jul 2024 – Present",
    items: [
      "Build Spring Boot REST APIs for employee search, staffing and project allocation.",
      "Integrate SuccessFactors through Feign Client and store documents in AWS S3.",
      "Tune PostgreSQL and MySQL queries and cache repeated lookups to reduce database load.",
    ],
    stack: ["Java", "Spring Boot", "PostgreSQL", "AWS S3", "Feign Client"],
  },
  {
    role: "Software Engineer Intern",
    type: "Internship",
    dates: "Oct 2023 – Jun 2024",
    items: [
      "Built repositories with JPA and Hibernate and optimized PostgreSQL queries.",
      "Helped test API integrations, review code and debug production issues.",
    ],
    stack: ["Java", "Hibernate", "JPA", "PostgreSQL"],
  },
];
export const projects = [
  {
    id: "finance-flow",
    title: "Finance Flow",
    category: "REST APIs",
    summary:
      "An expense tracker that lets users log purchases in bulk and project annual budgets.",
    flow: ["Expense API", "Spring Boot", "MySQL"],
    problem:
      "If a client retries a request after a timeout, the same purchase can appear twice.",
    approach:
      "The expense service checks the signed-in user’s request ID before creating a record. When it finds a match, it returns the existing expense.",
    proof:
      "The planning service projects annual budgets. Unit tests cover rounding, compound growth and allocations that don’t add up to 100%.",
    stack: ["Spring Boot", "Spring Security", "JPA", "MySQL"],
    repoUrl: "https://github.com/ankitpal26/finance_flow",
  },
  {
    id: "hotel-ratings",
    title: "Hotel Rating Microservices",
    category: "Microservices",
    summary:
      "A user profile API that brings hotel details and ratings together in one response.",
    flow: ["User API", "Ratings", "Hotels"],
    problem:
      "Ratings contain hotel IDs, but a profile page needs the details of each hotel a user reviewed.",
    approach:
      "The user service retrieves ratings with RestTemplate, then calls the hotel service through an OpenFeign client for each rating.",
    proof:
      "The client receives a profile with hotel details attached to each rating. The project also includes an API gateway and a Eureka service registry.",
    stack: ["Spring Boot", "OpenFeign", "Eureka", "MySQL"],
    repoUrl: "https://github.com/ankitpal26/Microservices",
  },
  {
    id: "redis-products",
    title: "Redis Product Cache",
    category: "Caching",
    summary:
      "A product API that caches individual items and the full catalog separately in Redis.",
    flow: ["Product API", "Spring Cache", "Redis"],
    problem:
      "Updating a product can leave stale data in both the item view and the catalog.",
    approach:
      "Spring Cache stores reads by product ID. An update refreshes that entry and invalidates the cached list so the next catalog request rebuilds it.",
    proof:
      "Tests check that a second read uses the cache and that a product update refreshes the cached value.",
    stack: ["Spring Boot", "Redis", "Spring Cache", "MySQL"],
    repoUrl: "https://github.com/ankitpal26/redis_cache",
  },
  {
    id: "blog-api",
    title: "Blog Publishing API",
    category: "REST APIs",
    summary:
      "A publishing backend with account registration, JWT sign-in, posts, categories and comments.",
    flow: ["REST API", "Spring Security", "MySQL"],
    problem:
      "Readers need to browse an author’s work or a single category without loading every post.",
    approach:
      "Spring Data JPA paginates posts by author or category. The service maps the results to response objects before returning them to the client.",
    proof:
      "The API supports creating, editing and deleting posts. Its authentication controller issues JWTs after sign-in.",
    stack: ["Spring Security", "JWT", "Spring Data JPA", "MySQL"],
    repoUrl: "https://github.com/ankitpal26/blog_app_apis",
  },
  {
    id: "dex-workbench",
    title: "DEX Workbench",
    category: "Microservices",
    summary:
      "A staffing backend that helps teams find employees, manage allocations and assign people to projects.",
    flow: ["REST API", "Spring Boot", "PostgreSQL"],
    problem:
      "Staffing teams needed to filter large employee datasets while managing assignments without slowing down searches.",
    approach:
      "I built Spring Boot services with dynamic filters and allocation logic. Feign Client connects to SuccessFactors OData APIs, and AWS S3 handles documents.",
    proof:
      "Query tuning and caching reduced repeated database work. Validation, structured errors and logging made failed requests easier to diagnose.",
    stack: ["Java", "Spring Boot", "PostgreSQL", "AWS S3"],
  },
  {
    id: "resume-sync",
    title: "Resume Synchronization Service",
    category: "Automation",
    summary:
      "A scheduled service that keeps employee profiles up to date by retrieving résumés from SharePoint.",
    flow: ["SharePoint", "Graph API", "Scheduler"],
    problem:
      "Manual downloads delayed profile updates and left staffing teams with outdated documents.",
    approach:
      "I built a Spring Boot scheduler that retrieves documents through Microsoft Graph and feeds them into the backend.",
    proof:
      "Automated retrieval replaced manual downloads. Retries handle temporary failures and logs help trace exceptions.",
    stack: ["Spring Boot", "Microsoft Graph API", "SharePoint"],
  },
];
export const services = [
  [
    "Java and Spring Boot Development",
    "Build a new backend or extend an existing Spring application.",
  ],
  [
    "REST API Development",
    "Design endpoints with clear contracts, validation and consistent errors.",
  ],
  [
    "Microservices Development",
    "Separate business workflows into services and connect them with APIs or messaging.",
  ],
  [
    "Database Optimization",
    "Trace slow requests, tune SQL and cache frequent reads.",
  ],
  [
    "Third-party API Integration",
    "Connect your product to external data, storage and document services.",
  ],
  [
    "Backend Bug Fixing and Maintenance",
    "Reproduce production issues, fix the cause and improve logging.",
  ],
];
