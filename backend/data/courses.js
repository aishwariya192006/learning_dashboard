const baseCourses = [
  // Programming Languages
  {
    id: 1,
    title: "Java Programming Fundamentals",
    description: "Learn core Java concepts, object-oriented programming, and build foundational applications.",
    level: "Beginner",
    duration: 25,
    category: "Programming",
    skills: ["Java", "OOP", "Data Types"]
  },
  {
    id: 2,
    title: "Advanced Java Programming",
    description: "Deep dive into multi-threading, concurrency, and advanced Java APIs for enterprise applications.",
    level: "Advanced",
    duration: 35,
    category: "Programming",
    skills: ["Java", "Concurrency", "JVM"]
  },
  {
    id: 3,
    title: "Python for Beginners",
    description: "Start programming from scratch with Python. Learn syntax, structures, and basic algorithms.",
    level: "Beginner",
    duration: 20,
    category: "Programming",
    skills: ["Python", "Scripting", "Fundamentals"]
  },
  {
    id: 4,
    title: "C++ Masterclass",
    description: "Comprehensive guide to C++. From memory management to object-oriented principles.",
    level: "Intermediate",
    duration: 40,
    category: "Programming",
    skills: ["C++", "Memory Management", "Algorithms"]
  },
  {
    id: 5,
    title: "Go Programming Language",
    description: "Learn Go for high-performance and concurrent backend development.",
    level: "Intermediate",
    duration: 25,
    category: "Programming",
    skills: ["Go", "Concurrency", "Backend"]
  },
  {
    id: 6,
    title: "Rust for Systems Programming",
    description: "Explore memory safety and performance with the Rust programming language.",
    level: "Advanced",
    duration: 45,
    category: "Programming",
    skills: ["Rust", "Systems Programming", "Memory Safety"]
  },
  {
    id: 7,
    title: "Modern JavaScript (ES6+)",
    description: "Master modern JavaScript features, arrow functions, promises, and async/await.",
    level: "Intermediate",
    duration: 15,
    category: "Programming",
    skills: ["JavaScript", "ES6", "Async Web"]
  },
  {
    id: 8,
    title: "Introduction to C#",
    description: "Learn the fundamentals of C# and the .NET framework.",
    level: "Beginner",
    duration: 30,
    category: "Programming",
    skills: ["C#", ".NET", "Windows Dev"]
  },
  {
    id: 9,
    title: "TypeScript Crash Course",
    description: "Add static typing to your JavaScript projects with TypeScript.",
    level: "Intermediate",
    duration: 12,
    category: "Programming",
    skills: ["TypeScript", "Types", "JavaScript"]
  },
  {
    id: 10,
    title: "Ruby on Rails Fundamentals",
    description: "Learn to build web applications quickly using Ruby on Rails.",
    level: "Intermediate",
    duration: 35,
    category: "Programming",
    skills: ["Ruby", "Rails", "Web Dev"]
  },

  // Web Development
  {
    id: 11,
    title: "HTML & CSS Core Concepts",
    description: "Build responsive and accessible websites using modern HTML5 and CSS3.",
    level: "Beginner",
    duration: 20,
    category: "Web Development",
    skills: ["HTML", "CSS", "UI"]
  },
  {
    id: 12,
    title: "React.js Complete Guide",
    description: "Dive deep into React hooks, state management, and modern UI development.",
    level: "Intermediate",
    duration: 45,
    category: "Web Development",
    skills: ["React", "JavaScript", "Frontend"]
  },
  {
    id: 13,
    title: "Advanced React Patterns",
    description: "Master advanced design patterns in React for scalable applications.",
    level: "Advanced",
    duration: 25,
    category: "Web Development",
    skills: ["React", "Design Patterns", "Performance"]
  },
  {
    id: 14,
    title: "Vue.js Bootcamp",
    description: "Learn Vue.js from scratch. Understand reactivity, components, and Vuex.",
    level: "Intermediate",
    duration: 30,
    category: "Web Development",
    skills: ["Vue.js", "Frontend", "JavaScript"]
  },
  {
    id: 15,
    title: "Angular Framework Essentials",
    description: "Build enterprise-grade single page applications with Angular and TypeScript.",
    level: "Advanced",
    duration: 50,
    category: "Web Development",
    skills: ["Angular", "TypeScript", "Enterprise Dev"]
  },
  {
    id: 16,
    title: "Node.js API Development",
    description: "Create scalable RESTful APIs using Node.js and Express.",
    level: "Intermediate",
    duration: 35,
    category: "Web Development",
    skills: ["Node.js", "Express", "Backend"]
  },
  {
    id: 17,
    title: "Advanced Node.js Backend Development",
    description: "Learn Node.js eventloop, streams, clustering, and microservices architecture.",
    level: "Advanced",
    duration: 40,
    category: "Web Development",
    skills: ["Node.js", "Microservices", "Performance"]
  },
  {
    id: 18,
    title: "Full Stack Web Development (MERN)",
    description: "Build complete end-to-end applications using MongoDB, Express, React, and Node.",
    level: "Advanced",
    duration: 60,
    category: "Web Development",
    skills: ["MERN", "Full Stack", "JavaScript"]
  },
  {
    id: 19,
    title: "Tailwind CSS Styling",
    description: "Rapidly build modern websites without ever leaving your HTML with Tailwind CSS.",
    level: "Intermediate",
    duration: 15,
    category: "Web Development",
    skills: ["Tailwind CSS", "Design", "CSS"]
  },
  {
    id: 20,
    title: "Next.js for Production",
    description: "Build server-side rendered and static React applications with Next.js.",
    level: "Advanced",
    duration: 40,
    category: "Web Development",
    skills: ["Next.js", "React", "SSR"]
  },

  // Data Science
  {
    id: 21,
    title: "Python for Data Science",
    description: "Learn Pandas, NumPy, and Matplotlib to analyze and visualize data effectively.",
    level: "Intermediate",
    duration: 40,
    category: "Data Science",
    skills: ["Python", "Pandas", "Data Analysis"]
  },
  {
    id: 22,
    title: "Data Visualization Masterclass",
    description: "Create compelling data narratives using Tableau and PowerBI.",
    level: "Beginner",
    duration: 25,
    category: "Data Science",
    skills: ["Tableau", "PowerBI", "Analytics"]
  },
  {
    id: 23,
    title: "Advanced SQL for Data Analysts",
    description: "Write complex queries, use window functions, and optimize database performance.",
    level: "Advanced",
    duration: 30,
    category: "Data Science",
    skills: ["SQL", "Databases", "Analytics"]
  },
  {
    id: 24,
    title: "Statistics for Data Science",
    description: "Probability, hypothesis testing, and statistical modeling for data science.",
    level: "Intermediate",
    duration: 35,
    category: "Data Science",
    skills: ["Statistics", "Math", "Modeling"]
  },
  {
    id: 25,
    title: "R Programming for Data Analysis",
    description: "A comprehensive guide to analyzing and visualizing data with R.",
    level: "Intermediate",
    duration: 30,
    category: "Data Science",
    skills: ["R", "Data Analysis", "Statistics"]
  },
  {
    id: 26,
    title: "Time Series Forecasting",
    description: "Learn to predict future values based on previously observed data points.",
    level: "Advanced",
    duration: 35,
    category: "Data Science",
    skills: ["Time Series", "Python", "Forecasting"]
  },
  {
    id: 27,
    title: "Big Data processing with Spark",
    description: "Use Apache Spark to process massive datasets distributed across clusters.",
    level: "Advanced",
    duration: 45,
    category: "Data Science",
    skills: ["Apache Spark", "Big Data", "Data Engineering"]
  },
  {
    id: 28,
    title: "Data Engineering Foundations",
    description: "Build scalable ETL pipelines to aggregate, transform, and store data.",
    level: "Intermediate",
    duration: 40,
    category: "Data Science",
    skills: ["ETL", "Data Pipelines", "Engineering"]
  },
  {
    id: 29,
    title: "A/B Testing for Data Science",
    description: "Design experiments, determine sample sizes, and evaluate test results.",
    level: "Intermediate",
    duration: 20,
    category: "Data Science",
    skills: ["A/B Testing", "Experimentation", "Analytics"]
  },
  {
    id: 30,
    title: "Natural Language Processing (NLP)",
    description: "Process and analyze unstructured text data using modern NLP techniques.",
    level: "Advanced",
    duration: 45,
    category: "Data Science",
    skills: ["NLP", "Text Analysis", "Python"]
  },

  // Artificial Intelligence & Machine Learning
  {
    id: 31,
    title: "Machine Learning with Python",
    description: "Understand supervised and unsupervised learning using Scikit-Learn.",
    level: "Intermediate",
    duration: 45,
    category: "Artificial Intelligence",
    skills: ["Machine Learning", "Scikit-Learn", "Python"]
  },
  {
    id: 32,
    title: "Deep Learning with Neural Networks",
    description: "Build custom neural networks from scratch and understand the math behind them.",
    level: "Advanced",
    duration: 50,
    category: "Artificial Intelligence",
    skills: ["Deep Learning", "Neural Networks", "Math"]
  },
  {
    id: 33,
    title: "PyTorch Complete Masterclass",
    description: "Develop deep learning models and custom architectures using PyTorch.",
    level: "Advanced",
    duration: 40,
    category: "Artificial Intelligence",
    skills: ["PyTorch", "Deep Learning", "AI Model"]
  },
  {
    id: 34,
    title: "TensorFlow 2.0 Bootcamp",
    description: "Train CNNs, RNNs, and GANs using Google's TensorFlow framework.",
    level: "Advanced",
    duration: 45,
    category: "Artificial Intelligence",
    skills: ["TensorFlow", "Deep Learning", "CNN"]
  },
  {
    id: 35,
    title: "Computer Vision Basics",
    description: "Process images and extract features using OpenCV and deep learning.",
    level: "Intermediate",
    duration: 35,
    category: "Artificial Intelligence",
    skills: ["Computer Vision", "OpenCV", "AI"]
  },
  {
    id: 36,
    title: "Reinforcement Learning Fundamentals",
    description: "Train agents to make decisions by maximizing rewards in an environment.",
    level: "Advanced",
    duration: 50,
    category: "Artificial Intelligence",
    skills: ["Reinforcement Learning", "AI Agent", "Algorithms"]
  },
  {
    id: 37,
    title: "Generative AI with Transformers",
    description: "Understand the architecture behind LLMs and build text generation models.",
    level: "Advanced",
    duration: 60,
    category: "Artificial Intelligence",
    skills: ["Generative AI", "LLM", "Transformers"]
  },
  {
    id: 38,
    title: "AI for Business Leaders",
    description: "Understand how to leverage AI to solve enterprise problems without writing code.",
    level: "Beginner",
    duration: 15,
    category: "Artificial Intelligence",
    skills: ["Business Strategy", "AI Knowledge", "Management"]
  },
  {
    id: 39,
    title: "Introduction to Artificial Intelligence",
    description: "A sweeping overview of AI concepts, history, and basic algorithms.",
    level: "Beginner",
    duration: 20,
    category: "Artificial Intelligence",
    skills: ["AI Fundamentals", "Concepts", "Overview"]
  },
  {
    id: 40,
    title: "Deploying Machine Learning Models",
    description: "Take models trained in notebooks and deploy them to production APIs.",
    level: "Advanced",
    duration: 35,
    category: "Machine Learning",
    skills: ["Model Deployment", "MLOps", "Production AI"]
  },

  // Cloud Computing
  {
    id: 41,
    title: "Cloud Computing with AWS",
    description: "Learn core AWS services including EC2, S3, RDS, and Lambda.",
    level: "Intermediate",
    duration: 40,
    category: "Cloud Computing",
    skills: ["AWS", "Cloud Fundamentals", "Infrastructure"]
  },
  {
    id: 42,
    title: "Azure Cloud Architectures",
    description: "Design secure, scalable, and resilient solutions on Microsoft Azure.",
    level: "Advanced",
    duration: 50,
    category: "Cloud Computing",
    skills: ["Azure", "System Architecture", "Cloud Dev"]
  },
  {
    id: 43,
    title: "Google Cloud Platform Fundamentals",
    description: "Explore computing, storage, and networking on GCP.",
    level: "Intermediate",
    duration: 30,
    category: "Cloud Computing",
    skills: ["GCP", "Cloud Storage", "Cloud Networks"]
  },
  {
    id: 44,
    title: "Serverless Applications on AWS",
    description: "Build robust backend applications using AWS Lambda, API Gateway, and DynamoDB.",
    level: "Advanced",
    duration: 45,
    category: "Cloud Computing",
    skills: ["Serverless", "AWS Lambda", "Backend Dev"]
  },
  {
    id: 45,
    title: "Cloud Security Essentials",
    description: "Secure your cloud environments across AWS, Azure, and GCP.",
    level: "Intermediate",
    duration: 35,
    category: "Cloud Computing",
    skills: ["Cloud Security", "IAM", "Compliance"]
  },
  {
    id: 46,
    title: "Infrastructure as Code with Terraform",
    description: "Provision and manage multi-cloud infrastructure using Hashicorp Terraform.",
    level: "Advanced",
    duration: 40,
    category: "Cloud Computing",
    skills: ["Terraform", "IaC", "DevOps"]
  },
  {
    id: 47,
    title: "AWS Solutions Architect Preparation",
    description: "Comprehensive guide to passing the AWS Certified Solutions Architect Associate exam.",
    level: "Advanced",
    duration: 65,
    category: "Cloud Computing",
    skills: ["AWS Cert", "Systems Design", "Cloud Architecture"]
  },
  {
    id: 48,
    title: "Introduction to Cloud Computing",
    description: "Understand the basics of cloud models (IaaS, PaaS, SaaS) and deployment.",
    level: "Beginner",
    duration: 15,
    category: "Cloud Computing",
    skills: ["Cloud Concepts", "IaaS", "SaaS"]
  },
  {
    id: 49,
    title: "Cloud Data Warehousing (Snowflake)",
    description: "Learn to build modern, cloud-native data warehouses using Snowflake.",
    level: "Intermediate",
    duration: 35,
    category: "Cloud Computing",
    skills: ["Snowflake", "Data Engineering", "SQL"]
  },
  {
    id: 50,
    title: "Migrating to the Cloud",
    description: "Strategies for migrating legacy applications to cloud-native platforms.",
    level: "Advanced",
    duration: 30,
    category: "Cloud Computing",
    skills: ["Cloud Migration", "Enterprise IT", "Strategy"]
  },

  // DevOps
  {
    id: 51,
    title: "Docker and Kubernetes Fundamentals",
    description: "Containerize applications using Docker and orchestrate them with Kubernetes.",
    level: "Intermediate",
    duration: 45,
    category: "DevOps",
    skills: ["Docker", "Kubernetes", "Containers"]
  },
  {
    id: 52,
    title: "CI/CD Pipelines with Jenkins",
    description: "Automate build, test, and deployment phases using Jenkins.",
    level: "Intermediate",
    duration: 35,
    category: "DevOps",
    skills: ["Jenkins", "CI/CD", "Automation"]
  },
  {
    id: 53,
    title: "Git and Version Control",
    description: "Learn Git branching, rebasing, resolving conflicts, and GitHub collaboration.",
    level: "Beginner",
    duration: 15,
    category: "DevOps",
    skills: ["Git", "Version Control", "Collaboration"]
  },
  {
    id: 54,
    title: "Advanced Kubernetes Administration",
    description: "Manage large-scale Kubernetes clusters, RBAC, networking, and storage.",
    level: "Advanced",
    duration: 60,
    category: "DevOps",
    skills: ["Kubernetes Admin", "Cluster Management", "Orchestration"]
  },
  {
    id: 55,
    title: "Monitoring with Prometheus & Grafana",
    description: "Set up comprehensive observability for microservices infrastructures.",
    level: "Intermediate",
    duration: 25,
    category: "DevOps",
    skills: ["Prometheus", "Grafana", "Observability"]
  },
  {
    id: 56,
    title: "GitHub Actions Masterclass",
    description: "Create complex CI/CD workflows natively within GitHub repositories.",
    level: "Intermediate",
    duration: 30,
    category: "DevOps",
    skills: ["GitHub Actions", "CI/CD", "DevOps"]
  },
  {
    id: 57,
    title: "Site Reliability Engineering (SRE)",
    description: "Service Level Objectives, error budgets, and maintaining reliable systems.",
    level: "Advanced",
    duration: 40,
    category: "DevOps",
    skills: ["SRE", "Reliability", "Systems Desing"]
  },
  {
    id: 58,
    title: "Linux Administration for DevOps",
    description: "Essential Linux commands, shell scripting, and system admin skills.",
    level: "Intermediate",
    duration: 35,
    category: "DevOps",
    skills: ["Linux", "Bash Scripting", "SysAdmin"]
  },
  {
    id: 59,
    title: "Configuration Management (Ansible)",
    description: "Automate server configuration and software deployment identically across machines.",
    level: "Intermediate",
    duration: 40,
    category: "DevOps",
    skills: ["Ansible", "Automation", "Config Management"]
  },
  {
    id: 60,
    title: "DevSecOps Fundamentals",
    description: "Integrate security scanning and practices into your DevOps automated pipelines.",
    level: "Advanced",
    duration: 35,
    category: "DevOps",
    skills: ["Security", "DevSecOps", "AppSec"]
  },

  // Mobile App Development
  {
    id: 61,
    title: "Android App Development with Kotlin",
    description: "Build native UI, manage application state, and connect to APIs in Android.",
    level: "Intermediate",
    duration: 50,
    category: "Mobile App Development",
    skills: ["Kotlin", "Android SDK", "Mobile UI"]
  },
  {
    id: 62,
    title: "iOS Development with Swift",
    description: "Master Swift and SwiftUI to build dynamic iOS applications.",
    level: "Intermediate",
    duration: 55,
    category: "Mobile App Development",
    skills: ["Swift", "iOS", "SwiftUI"]
  },
  {
    id: 63,
    title: "React Native Complete Masterclass",
    description: "Build cross-platform applications targeting both iOS and Android using React.",
    level: "Intermediate",
    duration: 60,
    category: "Mobile App Development",
    skills: ["React Native", "Cross-Platform", "JavaScript"]
  },
  {
    id: 64,
    title: "Flutter for Beginners",
    description: "Learn the Dart programming language and build beautiful UIs with Flutter.",
    level: "Beginner",
    duration: 40,
    category: "Mobile App Development",
    skills: ["Flutter", "Dart", "UI Design"]
  },
  {
    id: 65,
    title: "Advanced Flutter Architecture",
    description: "State management (BLoC, Riverpod), testing, and complex layouts in Flutter.",
    level: "Advanced",
    duration: 45,
    category: "Mobile App Development",
    skills: ["Flutter", "State Management", "Testing"]
  },
  {
    id: 66,
    title: "Mobile Game Development (Unity)",
    description: "Build 2D and 3D games tailored for mobile devices using C#.",
    level: "Intermediate",
    duration: 50,
    category: "Mobile App Development",
    skills: ["Unity", "Game Dev", "C#"]
  },
  {
    id: 67,
    title: "Publishing Apps to Stores",
    description: "Navigate the Apple App Store and Google Play Store submission processes.",
    level: "Beginner",
    duration: 10,
    category: "Mobile App Development",
    skills: ["App Launch", "App Store", "Google Play"]
  },
  {
    id: 68,
    title: "Mobile UI/UX Design Fundamentals",
    description: "Design intuitive interfaces tailored for touch screens using Figma.",
    level: "Beginner",
    duration: 25,
    category: "Mobile App Development",
    skills: ["UI/UX", "Figma", "Design"]
  },
  {
    id: 69,
    title: "Advanced iOS Core Data",
    description: "Persist complex data architectures natively inside iOS apps.",
    level: "Advanced",
    duration: 35,
    category: "Mobile App Development",
    skills: ["Core Data", "iOS Storage", "Swift"]
  },
  {
    id: 70,
    title: "Performance Optimization for Mobile",
    description: "Identify battery drains, memory leaks, and frame drops in mobile apps.",
    level: "Advanced",
    duration: 30,
    category: "Mobile App Development",
    skills: ["Optimization", "Profiling", "Performance"]
  },

  // Cybersecurity
  {
    id: 71,
    title: "Cybersecurity Basics",
    description: "Learn foundational security principles, threat assessment, and internet safety.",
    level: "Beginner",
    duration: 20,
    category: "Cybersecurity",
    skills: ["Security Fundamentals", "Threat Analysis", "Network Security"]
  },
  {
    id: 72,
    title: "Ethical Hacking Penetration Testing",
    description: "Use Kali Linux to find and exploit vulnerabilities in target systems.",
    level: "Advanced",
    duration: 55,
    category: "Cybersecurity",
    skills: ["Ethical Hacking", "Kali Linux", "Exploitation"]
  },
  {
    id: 73,
    title: "Web Application Security",
    description: "Protect applications against OWASP Top 10 vulnerabilities like XSS and SQLi.",
    level: "Intermediate",
    duration: 40,
    category: "Cybersecurity",
    skills: ["AppSec", "OWASP", "Web Dev"]
  },
  {
    id: 74,
    title: "Network Security Fundamentals",
    description: "Configure firewalls, VPNs, and Intrusion Detection Systems (IDS).",
    level: "Intermediate",
    duration: 35,
    category: "Cybersecurity",
    skills: ["Networking", "Firewalls", "Security"]
  },
  {
    id: 75,
    title: "Cryptography Mastery",
    description: "Understand encryption standards, public key infrastructure, and hashing.",
    level: "Advanced",
    duration: 45,
    category: "Cybersecurity",
    skills: ["Cryptography", "Encryption", "Math"]
  },
  {
    id: 76,
    title: "Incident Response and Forensics",
    description: "Detect breaches, contain threats, and analyze digital evidence.",
    level: "Advanced",
    duration: 50,
    category: "Cybersecurity",
    skills: ["Digital Forensics", "Incident Response", "Security Ops"]
  },
  {
    id: 77,
    title: "Social Engineering Attacks",
    description: "Understand the psychology behind phishing and human-layer attacks.",
    level: "Beginner",
    duration: 15,
    category: "Cybersecurity",
    skills: ["Social Engineering", "Phishing", "Psychology"]
  },
  {
    id: 78,
    title: "Cloud Security Architecture",
    description: "Design secure implementations across modern cloud providers.",
    level: "Advanced",
    duration: 40,
    category: "Cybersecurity",
    skills: ["Cloud Security", "Enterprise Design", "Infrastructure"]
  },
  {
    id: 79,
    title: "Identity and Access Management",
    description: "Implement OAuth, SAML, and robust permission management systems.",
    level: "Intermediate",
    duration: 25,
    category: "Cybersecurity",
    skills: ["IAM", "OAuth", "SAML"]
  },
  {
    id: 80,
    title: "Certified Information Systems Security Professional (CISSP)",
    description: "Preparation guide for managing and designing enterprise security.",
    level: "Advanced",
    duration: 80,
    category: "Cybersecurity",
    skills: ["CISSP", "Enterprise Security", "Management"]
  },

  // Database Management & System Design
  {
    id: 81,
    title: "SQL and Database Design",
    description: "Learn fundamental relational database architectures and SQL commands.",
    level: "Beginner",
    duration: 25,
    category: "Database Management",
    skills: ["SQL", "Relational DB", "Schema Design"]
  },
  {
    id: 82,
    title: "System Design Fundamentals",
    description: "Design scalable distributed systems, caching layers, and load balancers.",
    level: "Advanced",
    duration: 45,
    category: "Database Management",
    skills: ["System Design", "Scalability", "Architecture"]
  },
  {
    id: 83,
    title: "MongoDB Complete Developer Course",
    description: "Master document databases, aggregation pipelines, and indexing.",
    level: "Intermediate",
    duration: 35,
    category: "Database Management",
    skills: ["MongoDB", "NoSQL", "Database"]
  },
  {
    id: 84,
    title: "Database Performance Tuning",
    description: "Analyze query execution plans, optimize indexes, and understand locks.",
    level: "Advanced",
    duration: 40,
    category: "Database Management",
    skills: ["Performance", "Database Admin", "Query Opt"]
  },
  {
    id: 85,
    title: "PostgreSQL Masterclass",
    description: "Deep dive into Postgres features, JSON types, and advanced relations.",
    level: "Intermediate",
    duration: 40,
    category: "Database Management",
    skills: ["PostgreSQL", "SQL Dev", "Relational DB"]
  },
  {
    id: 86,
    title: "Graph Databases with Neo4j",
    description: "Model complex relationships and explore the Cypher query language.",
    level: "Advanced",
    duration: 30,
    category: "Database Management",
    skills: ["Graph DB", "Neo4j", "Data Modeling"]
  },
  {
    id: 87,
    title: "Redis & In-Memory Databases",
    description: "Utilize Redis for high-performance caching, pub/sub, and session storage.",
    level: "Intermediate",
    duration: 20,
    category: "Database Management",
    skills: ["Redis", "Caching", "Databases"]
  },
  {
    id: 88,
    title: "Microservices Architecture",
    description: "Decouple monolithic applications into independently deployable services.",
    level: "Advanced",
    duration: 45,
    category: "Database Management",
    skills: ["Microservices", "Design", "Backend Dev"]
  },
  {
    id: 89,
    title: "Data Structures and Algorithms",
    description: "A comprehensive guide to stacks, queues, trees, graphs, and sorting.",
    level: "Intermediate",
    duration: 50,
    category: "Programming",
    skills: ["Algorithms", "Data Structures", "Problem Solving"]
  },
  {
    id: 90,
    title: "Dynamic Programming Architectures",
    description: "Master complex algorithmic constraints using memoization and tabulation.",
    level: "Advanced",
    duration: 40,
    category: "Programming",
    skills: ["Dynamic Programming", "Algorithms", "Optimization"]
  },

  // Bonus Core Tech Skills
  {
    id: 91,
    title: "Bash Scripting & Automation",
    description: "Automate repetitive tasks and system orchestration using Bash scripts.",
    level: "Intermediate",
    duration: 25,
    category: "DevOps",
    skills: ["Bash", "Linux", "Scripting"]
  },
  {
    id: 92,
    title: "Vim / Neovim Masterclass",
    description: "Enhance your coding speed by mastering modern terminal editors.",
    level: "Intermediate",
    duration: 15,
    category: "Programming Tools",
    skills: ["Vim", "Productivity", "Editor"]
  },
  {
    id: 93,
    title: "GraphQL APIs",
    description: "Design efficient communication layers as an alternative to REST APIs.",
    level: "Intermediate",
    duration: 30,
    category: "Web Development",
    skills: ["GraphQL", "APIs", "Backend"]
  },
  {
    id: 94,
    title: "WebAssembly (Wasm) Foundations",
    description: "Run high-performance C/C++/Rust code directly in a web browser.",
    level: "Advanced",
    duration: 35,
    category: "Web Development",
    skills: ["WebAssembly", "Performance", "Frontend"]
  },
  {
    id: 95,
    title: "Unreal Engine 5 Core Fundamentals",
    description: "Build incredibly realistic 3D games and simulations using Blueprints.",
    level: "Advanced",
    duration: 60,
    category: "Programming",
    skills: ["Unreal Engine", "Game Design", "3D"]
  },
  {
    id: 96,
    title: "AR/VR Development (Oculus/Meta)",
    description: "Develop immersive virtual and augmented reality experiences.",
    level: "Advanced",
    duration: 45,
    category: "Programming",
    skills: ["Virtual Reality", "Game Dev", "Spatial Comp"]
  },
  {
    id: 97,
    title: "Elasticsearch for Developers",
    description: "Implement highly capable full-text search engines in applications.",
    level: "Intermediate",
    duration: 30,
    category: "Database Management",
    skills: ["Elasticsearch", "Search DB", "Analytics"]
  },
  {
    id: 98,
    title: "Apache Kafka Streaming",
    description: "Build robust distributed event streaming architectures.",
    level: "Advanced",
    duration: 40,
    category: "Data Science",
    skills: ["Kafka", "Data Streaming", "Big Data"]
  },
  {
    id: 99,
    title: "Blockchain & Web3 Fundamentals",
    description: "Understand cryptocurrencies, smart contracts, and decentralized apps.",
    level: "Intermediate",
    duration: 35,
    category: "Programming Languages",
    skills: ["Blockchain", "Web3", "Solidity"]
  },
  {
    id: 100,
    title: "Quantum Computing Concepts",
    description: "Learn the foundational physics and logic gates underlying quantum dev.",
    level: "Advanced",
    duration: 30,
    category: "Programming",
    skills: ["Quantum", "Physics", "Math"]
  }
];

// Helper to generate dynamic modules for courses that don't have them
export const courses = baseCourses.map(course => {
  if (course.modules) return course;

  const numModules = Math.floor(Math.random() * 3) + 4; // 4 to 6 modules
  const modules = [];

  for (let i = 1; i <= numModules; i++) {
    const numLessons = Math.floor(Math.random() * 3) + 3; // 3 to 5 lessons
    const lessons = [];

    for (let j = 1; j <= numLessons; j++) {
      lessons.push({
        id: `c${course.id}-m${i}-l${j}`,
        title: `${course.category} Concept ${i}.${j}`,
        video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", // Safe placeholder video
        duration: `${Math.floor(Math.random() * 10) + 5} min`
      });
    }

    modules.push({
      id: `c${course.id}-m${i}`,
      moduleTitle: `Module ${i} - ${course.title} Essentials`,
      lessons
    });
  }

  return { ...course, modules };
});
