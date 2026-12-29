import html5 from "@/assets/images/html5-original.svg";
import css3 from "@/assets/images/css3-original.svg";
import bootstrap from "@/assets/images/bootstrap-original.svg";
import reactLogo from "@/assets/images/react-original.svg";
import leetcode from "@/assets/images/leetcode-original.svg";
import nodejs from "@/assets/images/nodejs-original.svg";
import javascript from "@/assets/images/javascript-original.svg";
import mysql from "@/assets/images/mysql-original.svg";
import java from "@/assets/images/java-original.svg";
import reactnative from "@/assets/images/reactnative-original.svg";
import github from "@/assets/images/github-original.svg";
import codepen from "@/assets/images/codepen-original.svg";
import burpsuite from "@/assets/images/burpsuite-original.svg";
import postgresql from "@/assets/images/postgresql-original.svg";
import terraform from "@/assets/images/terraform-original.svg";
import kubernetes from "@/assets/images/kubernetes-original.svg";

// Icons are either a Bootstrap Icons class ("bi-…") or an imported SVG asset.
export const categories = [
  "Web Design",
  "Web Development",
  "Front-End",
  "Back-End",
  "Software Development",
  "Software Engineering",
  "Database Management",
  "Framework",
  "Library",
];

export const courses = [
  {
    slug: "html",
    name: "HTML",
    icon: html5,
    categories: ["Web Design", "Front-End"],
    level: "Beginner",
    shortDescription:
      "Learn the markup language used to structure every web page.",
    description:
      "HTML (HyperText Markup Language) is the code used to structure web pages and their content. This programme introduces document structure, semantic elements, links, media, tables, lists and web forms.",
    topics: [
      "HTML documents and file structure",
      "Head, body and semantic elements",
      "Paragraphs, links and images",
      "Tables and lists",
      "Forms and user input",
      "Element positioning",
    ],
    tutor: "Odunbaku Joshua",
    featured: false,
  },
  {
    slug: "css",
    name: "CSS",
    icon: css3,
    categories: ["Web Design", "Front-End"],
    level: "Beginner",
    shortDescription:
      "Style web pages with selectors, layout and visual presentation.",
    description:
      "CSS (Cascading Style Sheets) controls how HTML elements are displayed. This programme covers selectors, the box model, layout techniques and responsive styling fundamentals.",
    topics: [
      "CSS selectors and specificity",
      "Pseudo-elements and pseudo-classes",
      "External stylesheets",
      "Overriding styles and cascade",
      "Responsive styling fundamentals",
    ],
    tutor: "Odunbaku Joshua",
    featured: false,
  },
  {
    slug: "bootstrap",
    name: "Bootstrap",
    icon: bootstrap,
    categories: ["Framework", "Web Design", "Front-End"],
    level: "Beginner",
    shortDescription:
      "Build responsive, mobile-first interfaces with the Bootstrap framework.",
    description:
      "Bootstrap is a free front-end framework for faster and easier web development. This programme introduces the grid system, components and utility classes used to build responsive interfaces quickly.",
    topics: [
      "Mobile-first design and breakpoints",
      "Bootstrap grid system",
      "Navigation components",
      "Cards, tables and forms",
      "Buttons, badges and alerts",
      "Utility classes and helpers",
      "Customising themes and variables",
    ],
    tutor: "Ibrahim Adubi",
    featured: false,
  },
  {
    slug: "reactjs",
    name: "ReactJS",
    icon: reactLogo,
    categories: ["Library", "Web Development", "Front-End"],
    level: "Intermediate",
    shortDescription:
      "Build dynamic single-page applications with React components.",
    description:
      "React is a JavaScript library for building user interfaces, used to create single-page applications. This programme covers components, props, state, hooks, routing, forms and API integration.",
    note: "This programme includes topics from the JavaScript programme.",
    topics: [
      "React components and JSX",
      "Props and state",
      "Lifecycle and hooks",
      "Routing",
      "Forms and validation",
      "Calling backend services (axios)",
      "Higher-order components",
      "Deployment",
    ],
    tutor: "Ibrahim Adubi",
    featured: true,
  },
  {
    slug: "data-structures-and-algorithms",
    name: "Data Structures and Algorithms",
    icon: leetcode,
    categories: ["Database Management", "Web Development", "Back-End"],
    level: "Intermediate",
    shortDescription:
      "Understand how to organise data and write efficient programs.",
    description:
      "Learning data structures and algorithms enables efficient, optimised computer programs. This programme covers algorithm analysis, design techniques and core data structures.",
    note: "Discrete Mathematics is included as a prerequisite.",
    additionalInfo:
      "Materials used include Introduction to Algorithms (CLRS), Introduction to Algorithms: A Creative Approach (Udi Manber), and Discrete Mathematics & Its Applications (Kenneth H. Rosen).",
    topics: [
      "Analysis of algorithms (time and space complexity)",
      "Divide and conquer",
      "Probabilistic analysis",
      "Design of algorithms by induction",
      "Geometric algorithms",
      "Data structures",
      "Graph algorithms",
      "Parallel algorithms",
    ],
    tutor: "Ibrahim Adubi",
    featured: false,
  },
  {
    slug: "nodejs",
    name: "Node.js",
    icon: nodejs,
    categories: ["Database Management", "Web Development", "Back-End"],
    level: "Intermediate",
    shortDescription:
      "Build server-side applications with the Node.js runtime.",
    description:
      "Node.js is an open-source, cross-platform JavaScript runtime for running web applications outside the browser. This programme covers the file system, NPM modules, event emitters, Express.js and REST APIs.",
    note: "This programme includes topics from the JavaScript programme.",
    topics: [
      "Node.js fundamentals and NPM modules",
      "File system and streams",
      "Event emitters",
      "Web server with Express.js",
      "Middleware and routing",
      "MVC REST API",
      "Authentication and JWT",
      "Connecting to MySQL databases",
      "Async CRUD operations",
    ],
    tutor: "Ibrahim Adubi",
    featured: true,
  },
  {
    slug: "javascript",
    name: "JavaScript",
    icon: javascript,
    categories: ["Web Development", "Web Design", "Front-End"],
    level: "Beginner",
    shortDescription:
      "The programming language of the web: variables, functions, objects and more.",
    description:
      "JavaScript enables dynamic, interactive web content. This programme covers variables, data types, control flow, objects, arrays, functions, OOP and modern ES6 tooling.",
    topics: [
      "Variables, constants and data types",
      "Operators and control flow",
      "Objects and arrays",
      "Functions and scope",
      "Object-oriented programming",
      "ES6 tools (Webpack, Babel)",
    ],
    tutor: "Ibrahim Adubi",
    featured: true,
  },
  {
    slug: "mysql-database-management",
    name: "Database Management System (MySQL)",
    icon: mysql,
    categories: ["Database Management", "Web Development"],
    level: "Intermediate",
    shortDescription:
      "Design, build and maintain relational databases with MySQL.",
    description:
      "MySQL is a widely used open-source relational database management system based on SQL. This programme covers database design, security and data manipulation.",
    additionalInfo:
      "MySQL is ideal for both small and large applications and is maintained by Oracle.",
    topics: [
      "SQL fundamentals",
      "Relational database fundamentals",
      "DDL and data control language",
      "Database users and permissions",
      "Building database structures",
      "Multiple relational databases",
      "Data manipulation",
      "Database security and data protection",
    ],
    tutor: "Ibrahim Adubi",
    featured: false,
  },
  {
    slug: "java",
    name: "Java",
    icon: java,
    categories: ["Software Development", "Back-End"],
    level: "Intermediate",
    shortDescription:
      "Object-oriented programming and enterprise development with Java.",
    description:
      "Java is a class-based, object-oriented programming language used for enterprise and backend development. This programme spans core Java through the Spring framework.",
    topics: [
      "Java fundamentals and data types",
      "Control statements and methods",
      "Classes, objects and OOP",
      "Exception handling and strings",
      "Files, streams and serialization",
      "Algorithms: recursion, sorting, searching",
      "Collections and generics",
      "Multithreading and networking",
      "Spring framework and Hibernate",
      "Spring MVC and REST APIs",
    ],
    tutor: "Ibrahim Adubi",
    featured: false,
  },
  {
    slug: "mobile-app-development-react-native",
    name: "Mobile App Development with React Native",
    icon: reactnative,
    categories: ["Software Development"],
    level: "Intermediate",
    shortDescription:
      "Build cross-platform mobile applications with React Native.",
    description:
      "Mobile application development is the process of creating software for smartphones and tablets. This programme introduces building mobile apps with React Native.",
    topics: [
      "React Native fundamentals and components",
      "Expo and the React Native ecosystem",
      "Navigation and screens",
      "Styling and layout",
      "State management",
      "Accessing device features and APIs",
      "Building and publishing apps",
    ],
    tutor: "Ibrahim Adubi",
    featured: false,
  },
  {
    slug: "git-and-github",
    name: "Git & GitHub",
    icon: github,
    categories: ["Web Development"],
    level: "Beginner",
    shortDescription: "Version control fundamentals with Git and GitHub.",
    description:
      "GitHub is the largest host of source code in the world, powered by the open-source Git version control system. This programme covers the essential workflows used by professional development teams.",
    topics: [
      "Initialising repositories and cloning",
      "Staging and committing changes",
      "Branches, merging and history",
      "Remotes and pushing to GitHub",
      "Pull requests and code review",
      "Resolving merge conflicts",
      "Collaborative workflows",
    ],
    tutor: "Ibrahim Adubi",
    featured: false,
  },
  {
    slug: "web-programming",
    name: "Web Programming",
    icon: codepen,
    categories: ["Software Development", "Web Development"],
    level: "Intermediate",
    shortDescription:
      "Develop websites and web applications for the internet and intranets.",
    description:
      "Web development is the work involved in developing a website for the Internet or an intranet. This programme covers the end-to-end process of building web applications.",
    topics: [
      "How the web works: clients, servers and HTTP",
      "Front-end vs back-end development",
      "Forms, validation and user input",
      "Databases and data storage",
      "APIs and connecting services",
      "Testing and deployment",
    ],
    tutor: "Ibrahim Adubi",
    featured: false,
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    icon: burpsuite,
    categories: ["Software Engineering", "Back-End"],
    level: "Beginner",
    shortDescription:
      "Fundamentals of protecting systems, networks and data from cyber threats.",
    description:
      "Computer security (also called cybersecurity or information technology security) is the protection of computer systems and networks from malicious attack. This programme introduces the principles of securing digital systems.",
    tutor: "Ibrahim Adubi",
    featured: true,
    isNew: true,
    dedicatedPage: true,
    programmeName: "Cybersecurity Professional Training",
    fee: "₦500,000",
  },
  {
    slug: "sql",
    name: "SQL",
    icon: postgresql,
    categories: ["Database Management", "Web Development", "Back-End"],
    level: "Beginner",
    shortDescription: "Query and manage relational data with SQL.",
    description:
      "SQL is the standard language for relational database management systems, used to retrieve, update and manage data. This programme covers queries, table design, joins and transactions.",
    topics: [
      "Introduction and data & tables",
      "The SELECT statement",
      "DELETE and UPDATE statements",
      "Smart table design (normalisation)",
      "ALTER statement",
      "Advanced SELECT",
      "Multi-table operations and joins",
      "Subqueries and outer joins",
      "Constraints, views and transactions",
      "Database security",
    ],
    tutor: "Ibrahim Adubi",
    featured: false,
  },
  {
    slug: "system-design",
    name: "System Design",
    icon: terraform,
    categories: ["Software Engineering", "Back-End"],
    level: "Advanced",
    shortDescription:
      "Design scalable, reliable software systems and architectures.",
    description:
      "Software architecture is the set of structures needed to reason about a software system. This programme covers the building blocks of distributed systems design.",
    topics: [
      "Introduction to system design",
      "Client-server model and network protocols",
      "Storage, latency and throughput",
      "Availability, caching and proxies",
      "Load balancers and hashing",
      "Relational databases and key-value stores",
      "Replication, sharding and leader election",
      "Peer-to-peer networks",
      "Polling, streaming and pub/sub",
      "Rate limiting, logging and monitoring",
      "Security and HTTPS",
    ],
    tutor: "Ibrahim Adubi",
    featured: false,
  },
  {
    slug: "microservices",
    name: "Microservices",
    icon: kubernetes,
    categories: ["Software Development", "Back-End"],
    level: "Advanced",
    shortDescription:
      "Architect applications as small, independent services.",
    description:
      "Microservices are an architectural approach where software is composed of small independent services that communicate over well-defined APIs.",
    topics: [
      "Service decomposition and boundaries",
      "Inter-service communication (REST and messaging)",
      "API gateways and service discovery",
      "Data management per service",
      "Resilience: retries, circuit breakers and timeouts",
      "Monitoring, logging and observability",
      "Containers and deployment",
    ],
    tutor: "Ibrahim Adubi",
    featured: false,
  },
];

export const getCourseBySlug = (slug) =>
  courses.find((course) => course.slug === slug);

export const getFeaturedCourses = () =>
  courses.filter((course) => course.featured && !course.dedicatedPage);

export const getRelatedCourses = (course, limit = 3) =>
  courses
    .filter(
      (c) =>
        c.slug !== course.slug &&
        c.categories.some((cat) => course.categories.includes(cat)),
    )
    .slice(0, limit);
