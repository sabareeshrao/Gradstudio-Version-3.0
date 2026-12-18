/* Original concise subject introductions; Wikipedia links are supplementary reading. */
(()=>{
"use strict";
const subjects={
  "machine-learning": [
    "Machine_learning",
    "Machine learning develops models that learn patterns from data to make predictions or decisions. It brings together statistics, algorithms and evaluation to solve problems without explicitly programming every rule."
  ],
  "deep-learning": [
    "Deep_learning",
    "Deep learning uses neural networks with multiple layers to learn useful representations from data. It powers many modern advances in language, vision and speech."
  ],
  "reinforcement-learning": [
    "Reinforcement_learning",
    "Reinforcement learning studies how an agent learns to make decisions through interaction with an environment. Rewards provide feedback about which actions lead to better long-term outcomes."
  ],
  "natural-language-processing": [
    "Natural_language_processing",
    "Natural language processing enables computers to analyze, understand and generate human language. It connects linguistic structure with statistical and neural methods."
  ],
  "computer-vision": [
    "Computer_vision",
    "Computer vision develops methods for interpreting images and video. Its applications include recognition, detection, segmentation and visual measurement."
  ],
  "speech-and-audio-ai": [
    "Speech_recognition",
    "Speech and audio AI applies computational models to sound. It covers speech recognition, synthesis, audio classification and the analysis of acoustic signals."
  ],
  "expert-systems": [
    "Expert_system",
    "Expert systems encode specialized knowledge and inference rules to assist decision-making. They aim to reproduce aspects of human expertise in a defined domain."
  ],
  "knowledge-representation-and-reasoning": [
    "Knowledge_representation_and_reasoning",
    "Knowledge representation and reasoning studies how facts, relationships and rules can be expressed so computers can draw conclusions and answer questions."
  ],
  "evolutionary-computing": [
    "Evolutionary_computation",
    "Evolutionary computing uses populations of candidate solutions, variation and selection to search for effective answers to optimization problems."
  ],
  "fuzzy-logic": [
    "Fuzzy_logic",
    "Fuzzy logic represents degrees of truth rather than only true or false values. It is useful when categories and decision boundaries are gradual or imprecise."
  ],
  "probabilistic-ai": [
    "Probabilistic_programming",
    "Probabilistic AI models uncertainty explicitly using probability distributions and inference. It supports reasoning and prediction when observations are incomplete or noisy."
  ],
  "automated-planning-and-scheduling": [
    "Automated_planning_and_scheduling",
    "Automated planning and scheduling determines which actions should occur, in what order and under which constraints, to achieve a goal efficiently."
  ],
  "computational-intelligence": [
    "Computational_intelligence",
    "Computational intelligence explores adaptive approaches to difficult problems, including neural networks, fuzzy systems and evolutionary optimization."
  ],
  "generative-ai": [
    "Generative_artificial_intelligence",
    "Generative AI learns patterns in existing data and uses them to create new text, images, audio, code and other content."
  ],
  "large-language-models": [
    "Large_language_model",
    "Large language models learn statistical patterns in text and other token sequences. They can generate language, answer questions and support a wide range of language-based tasks."
  ],
  "multimodal-ai": [
    "Multimodal_learning",
    "Multimodal AI combines information from different kinds of inputs, such as text, images, audio and video, to build richer representations and responses."
  ],
  "agentic-ai": [
    "Intelligent_agent",
    "Agentic AI focuses on systems that pursue goals through planning, tool use, feedback and successive actions, rather than producing only a single response."
  ],
  "multi-agent-systems": [
    "Multi-agent_system",
    "Multi-agent systems study how multiple autonomous agents cooperate, compete and coordinate. Their collective behavior can solve problems that are difficult for a single agent."
  ],
  "retrieval-augmented-generation": [
    "Retrieval-augmented_generation",
    "Retrieval-augmented generation combines information retrieval with generative models. Relevant external material is supplied to the model to help ground its responses."
  ],
  "explainable-ai": [
    "Explainable_artificial_intelligence",
    "Explainable AI develops ways to understand and communicate how AI models produce their outputs, helping people examine behavior, limitations and potential failures."
  ],
  "neuro-symbolic-ai": [
    "Neuro-symbolic_AI",
    "Neuro-symbolic AI combines neural learning with explicit symbols, rules and reasoning to connect pattern recognition with structured knowledge."
  ],
  "embodied-ai": [
    "Embodied_intelligence",
    "Embodied AI studies intelligent behavior through interaction between an agent, its body and its environment. Perception and action form a continuous feedback loop."
  ],
  "artificial-general-intelligence": [
    "Artificial_general_intelligence",
    "Artificial general intelligence refers to hypothetical AI with broad capabilities across many intellectual tasks. Research explores generalization, reasoning and adaptation beyond narrow applications."
  ],
  "ai-engineering": [
    "?AI engineering",
    "AI engineering turns AI models into useful, dependable software systems. It integrates data, model development, evaluation, deployment and product requirements."
  ],
  "mlops": [
    "MLOps",
    "MLOps applies engineering practices to the machine learning lifecycle, including experimentation, deployment, monitoring, reproducibility and model maintenance."
  ],
  "llmops": [
    "?LLMOps",
    "LLMOps focuses on operating language-model applications reliably, including prompt and model versioning, evaluation, observability, cost and deployment."
  ],
  "edge-ai": [
    "Edge_computing",
    "Edge AI runs AI workloads close to where data is produced, such as phones, sensors or embedded devices, reducing network dependence and often improving latency."
  ],
  "ai-infrastructure-and-accelerated-computing": [
    "Hardware_acceleration",
    "AI infrastructure provides the compute, storage and networking needed to train and serve models. Accelerated computing uses specialized hardware and parallel execution to improve performance."
  ],
  "ai-safety-security-and-alignment": [
    "AI_safety",
    "AI safety, security and alignment study how to build AI systems that behave as intended, resist misuse and reduce harmful or unintended outcomes."
  ],
  "pytorch": [
    "PyTorch",
    "PyTorch is a machine learning framework for tensor computation, automatic differentiation and neural network development. It supports research, training and deployment."
  ],
  "tensorflow": [
    "TensorFlow",
    "TensorFlow is a machine learning framework for building, training and deploying models using numerical computation and automatic differentiation."
  ],
  "hugging-face": [
    "Hugging_Face",
    "Hugging Face provides tools and a community platform for sharing models, datasets and machine learning applications, including transformer-based models."
  ],
  "langchain": [
    "LangChain",
    "LangChain provides components for building language-model applications that connect models to data, tools and multi-step workflows."
  ],
  "cuda-programming": [
    "CUDA",
    "CUDA is a parallel computing platform and programming model for NVIDIA GPUs. It enables developers to execute many computational operations concurrently on graphics processors."
  ],
  "python": [
    "Python_(programming_language)",
    "Python is a general-purpose programming language known for readable syntax and a rich library ecosystem. It is widely used in automation, backend development, data science and AI."
  ],
  "java": [
    "Java_(programming_language)",
    "Java is a general-purpose, statically typed programming language that runs on the Java Virtual Machine. It is widely used for backend services, enterprise applications and large software systems."
  ],
  "javascript": [
    "JavaScript",
    "JavaScript is the programming language of interactive web pages and also runs outside the browser. It supports event-driven applications, asynchronous operations and server-side development."
  ],
  "typescript": [
    "TypeScript",
    "TypeScript extends JavaScript with static type checking. It helps developers model data, detect mistakes earlier and maintain larger applications while compiling to JavaScript."
  ],
  "c": [
    "C_(programming_language)",
    "C is a systems programming language that gives developers direct control over memory and low-level operations. It is fundamental to operating systems, embedded software and many runtime libraries."
  ],
  "cpp": [
    "C%2B%2B",
    "C++ combines low-level control with high-level abstractions, including classes, templates and generic programming. It is used where performance and resource management matter."
  ],
  "csharp": [
    "C_Sharp_(programming_language)",
    "C# is a statically typed programming language in the .NET ecosystem. It supports application development, web services, games and asynchronous programming."
  ],
  "go": [
    "Go_(programming_language)",
    "Go is a compiled programming language designed for simplicity, concurrency and practical software engineering. It is popular for cloud services, networking and command-line tools."
  ],
  "rust": [
    "Rust_(programming_language)",
    "Rust is a systems programming language designed for performance and memory safety. Its ownership model helps prevent many memory errors without a garbage collector."
  ],
  "kotlin": [
    "Kotlin_(programming_language)",
    "Kotlin is a statically typed language with concise syntax and null-safety features. It is widely used for Android development and JVM-based applications."
  ],
  "swift": [
    "Swift_(programming_language)",
    "Swift is a compiled programming language used especially in Apple-platform development. It emphasizes expressive syntax, type safety and performance."
  ],
  "php": [
    "PHP",
    "PHP is a server-side scripting language widely used to generate dynamic websites and build web applications. It integrates with databases and web servers."
  ],
  "r": [
    "R_(programming_language)",
    "R is a programming language and environment for statistical computing, data analysis and visualization. Its package ecosystem supports research and applied statistics."
  ],
  "html": [
    "HTML",
    "HTML defines the structure and meaning of web documents using elements such as headings, links, forms and images. Browsers interpret this markup to present pages."
  ],
  "css": [
    "CSS",
    "CSS controls the appearance and layout of web documents. It enables responsive designs, typography, spacing, colors and visual presentation across screen sizes."
  ],
  "react": [
    "React_(software)",
    "React is a JavaScript library for building user interfaces from reusable components. It uses state and declarative rendering to keep the interface synchronized with data."
  ],
  "angular": [
    "Angular_(web_framework)",
    "Angular is a TypeScript-based web application framework offering components, routing, dependency injection and tools for building structured applications."
  ],
  "vuejs": [
    "Vue.js",
    "Vue.js is a progressive JavaScript framework for building reactive user interfaces. It combines declarative templates, components and state-driven updates."
  ],
  "nextjs": [
    "Next.js",
    "Next.js is a React framework for building web applications with routing, server rendering, static generation and full-stack capabilities."
  ],
  "nodejs": [
    "Node.js",
    "Node.js is a JavaScript runtime that executes code outside the browser. Its event-driven architecture is useful for servers, network applications and development tools."
  ],
  "spring-boot": [
    "Spring_Boot",
    "Spring Boot simplifies building Spring-based Java applications through auto-configuration and integrated application tooling. It is widely used for backend services and APIs."
  ],
  "django": [
    "Django_(web_framework)",
    "Django is a Python web framework that provides routing, database models, templates, authentication and other components for building web applications."
  ],
  "fastapi": [
    "FastAPI",
    "FastAPI is a Python web framework for building APIs using type annotations, validation and automatic API documentation. It supports synchronous and asynchronous code."
  ],
  "dotnet": [
    ".NET",
    ".NET is a software development platform providing runtimes, libraries and tools for web, desktop, cloud and other applications across multiple languages."
  ],
  "flutter": [
    "Flutter_(software)",
    "Flutter is a UI toolkit for building applications across multiple platforms from a shared Dart codebase. It provides its own rendering system and composable widgets."
  ],
  "bootstrap": [
    "Bootstrap_(front-end_framework)",
    "Bootstrap is a frontend toolkit offering responsive layout utilities and reusable interface components for developing websites."
  ],
  "sass": [
    "Sass_(style_sheet_language)",
    "Sass extends CSS with features such as variables, nesting and mixins, then compiles to standard CSS for the browser."
  ],
  "jquery": [
    "jQuery",
    "jQuery is a JavaScript library that simplifies DOM manipulation, events and asynchronous web requests. It remains common in many established web applications."
  ],
  "ui-ux-design": [
    "User_experience_design",
    "UI and UX design focus on how interfaces look, behave and support user goals. They combine interaction design, accessibility, usability and research."
  ],
  "game-development": [
    "Video_game_development",
    "Game development combines programming, graphics, design and audio to create interactive experiences. It includes game loops, physics, input, assets and player interaction."
  ],
  "aws": [
    "Amazon_Web_Services",
    "Amazon Web Services is a cloud computing platform offering on-demand compute, storage, databases, networking and managed services."
  ],
  "azure": [
    "Microsoft_Azure",
    "Microsoft Azure is a cloud computing platform for hosting applications, managing data and operating infrastructure and managed services."
  ],
  "google-cloud-platform": [
    "Google_Cloud_Platform",
    "Google Cloud Platform provides cloud infrastructure, data processing, application hosting and machine learning services for building and operating software."
  ],
  "docker": [
    "Docker_(software)",
    "Docker packages applications and their dependencies into containers. It helps reproduce environments and distribute software consistently across development and deployment."
  ],
  "kubernetes": [
    "Kubernetes",
    "Kubernetes orchestrates containerized applications across clusters of machines. It manages deployment, scaling, networking and recovery from failures."
  ],
  "terraform": [
    "Terraform_(software)",
    "Terraform is an infrastructure-as-code tool that defines and manages infrastructure using declarative configuration. It plans changes before applying them to providers."
  ],
  "jenkins": [
    "Jenkins_(software)",
    "Jenkins is an automation server commonly used to build, test and deliver software through configurable continuous integration and delivery pipelines."
  ],
  "github-actions": [
    "GitHub_Actions",
    "GitHub Actions automates repository workflows such as testing, building and deployment using events, jobs and reusable actions."
  ],
  "ansible": [
    "Ansible_(software)",
    "Ansible automates configuration, application deployment and infrastructure tasks. Its playbooks describe repeatable operations across managed systems."
  ],
  "linux": [
    "Linux",
    "Linux is an open-source operating system kernel used in many distributions. Its ecosystem supports servers, desktops, embedded devices and cloud infrastructure."
  ],
  "bash": [
    "Bash_(Unix_shell)",
    "Bash is a command-line shell and scripting language used to run programs, manipulate files and automate repetitive tasks on Unix-like systems."
  ],
  "sql": [
    "SQL",
    "SQL (Structured Query Language) is a language for working with relational databases. It lets you retrieve, filter, combine and modify structured data, define database schemas and manage transactions."
  ],
  "postgresql": [
    "PostgreSQL",
    "PostgreSQL is an open-source relational database system with strong SQL support, transactions, extensibility and advanced data types."
  ],
  "mysql": [
    "MySQL",
    "MySQL is a relational database management system widely used for web applications and business software. It organizes data into tables and supports SQL queries and transactions."
  ],
  "mongodb": [
    "MongoDB",
    "MongoDB is a document-oriented database that stores flexible, structured documents. It supports indexing, aggregation and distributed deployments."
  ],
  "redis": [
    "Redis",
    "Redis is an in-memory data store offering structures such as strings, hashes, lists and sorted sets. It is often used for caching, coordination and fast data access."
  ],
  "apache-kafka": [
    "Apache_Kafka",
    "Apache Kafka is a distributed event-streaming platform. It stores streams of records and lets producers and consumers exchange events at scale."
  ],
  "apache-spark": [
    "Apache_Spark",
    "Apache Spark is a distributed computing engine for processing large datasets. It supports batch processing, SQL, streaming and machine learning workloads."
  ],
  "elasticsearch": [
    "Elasticsearch",
    "Elasticsearch is a distributed search and analytics engine built around inverted indexes. It supports full-text retrieval, filtering and aggregation over large datasets."
  ],
  "snowflake": [
    "Snowflake_Inc.",
    "Snowflake provides a cloud data platform for storing, querying and sharing data. Its architecture separates storage from compute for analytical workloads."
  ],
  "data-engineering": [
    "Data_engineering",
    "Data engineering builds reliable systems for collecting, transforming, storing and delivering data. It supports analytics, machine learning and operational applications."
  ],
  "data-analytics": [
    "Data_analysis",
    "Data analytics uses data processing, statistics and visualization to answer questions and support decisions. It turns raw information into interpretable evidence."
  ],
  "sqlite": [
    "SQLite",
    "SQLite is an embedded relational database engine that stores a database in a file. It provides SQL and transactions without a separate database server."
  ],
  "xml": [
    "XML",
    "XML is a markup language for representing structured information using nested elements and attributes. It is used for documents, configuration and data exchange."
  ],
  "json": [
    "JSON",
    "JSON is a lightweight text format for exchanging structured data using objects, arrays and primitive values. It is widely used in APIs and configuration."
  ],
  "vector-databases": [
    "Vector_database",
    "Vector databases store numerical embeddings and support similarity searches. They help retrieve semantically related content in applications such as recommendations and RAG."
  ],
  "graph-databases": [
    "Graph_database",
    "Graph databases represent entities as nodes and relationships as edges. They support queries that explore connections, paths and patterns between related data."
  ],
  "data-structures-and-algorithms": [
    "Data_structure",
    "Data structures organize information, while algorithms specify steps for solving problems. Together they help developers reason about correctness, efficiency and resource use."
  ],
  "system-design": [
    "Systems_design",
    "System design translates requirements into an architecture of components, interfaces and data flows. It balances scalability, reliability, performance and maintainability."
  ],
  "computer-networking": [
    "Computer_network",
    "Computer networking studies how devices exchange information through protocols and communication links. It covers addressing, routing, transport and application communication."
  ],
  "operating-systems": [
    "Operating_system",
    "Operating systems manage hardware resources and provide services to programs. They handle processes, memory, storage, scheduling and device access."
  ],
  "computer-architecture": [
    "Computer_architecture",
    "Computer architecture studies how processors, memory and instruction sets work together to execute programs, balancing performance, cost and power."
  ],
  "computer-hardware": [
    "Computer_hardware",
    "Computer hardware covers the physical components of computing systems, including processors, memory, storage, interfaces and peripherals."
  ],
  "distributed-systems": [
    "Distributed_computing",
    "Distributed systems coordinate multiple computers to provide a shared service or complete a task. They must handle communication delays, concurrency and partial failures."
  ],
  "microservices": [
    "Microservices",
    "Microservices organize software as independently deployable services that communicate through interfaces. They introduce trade-offs in coordination, data consistency and operations."
  ],
  "api-engineering": [
    "API",
    "API engineering designs and maintains interfaces through which software components communicate. It includes contracts, authentication, versioning, error handling and reliability."
  ],
  "raspberry-pi": [
    "Raspberry_Pi",
    "Raspberry Pi is a family of compact computers used for learning, prototyping and embedded projects. It supports general-purpose computing and hardware interfacing."
  ],
  "internet-of-things": [
    "Internet_of_things",
    "The Internet of Things connects physical devices, sensors and actuators to software and networks. It enables monitoring, data collection and automated actions."
  ],
  "embedded-systems": [
    "Embedded_system",
    "Embedded systems are computers integrated into devices to perform specific functions, often under constraints on timing, memory, power and hardware resources."
  ],
  "blockchain": [
    "Blockchain",
    "Blockchain records transactions or other data in linked blocks maintained through network protocols. It explores distributed trust, consensus and tamper-evident records."
  ],
  "parallel-computing": [
    "Parallel_computing",
    "Parallel computing divides work into operations that execute concurrently. It seeks to improve performance while managing coordination and shared resources."
  ],
  "high-performance-computing": [
    "High-performance_computing",
    "High-performance computing uses powerful processors, accelerators and clusters to solve computationally demanding problems through parallelism and efficient resource use."
  ],
  "cybersecurity": [
    "Computer_security",
    "Cybersecurity protects systems, networks and data against unauthorized access, disruption and misuse. It combines technical controls, monitoring and risk management."
  ],
  "software-testing": [
    "Software_testing",
    "Software testing evaluates whether software behaves as expected and reveals defects. It includes unit, integration, end-to-end and other verification techniques."
  ],
  "git-and-github": [
    "Git",
    "Git tracks changes to source code and supports branching and collaboration. GitHub provides a platform for hosting Git repositories, reviewing code and coordinating development."
  ],
  "site-reliability-engineering": [
    "Site_reliability_engineering",
    "Site reliability engineering applies software engineering to operating dependable services. It uses monitoring, service objectives, automation and incident response to manage reliability."
  ],
  "software-architecture": [
    "Software_architecture",
    "Software architecture defines the major structures and design decisions of a software system, including components, dependencies, interfaces and quality trade-offs."
  ],
  "playwright": [
    "Playwright_(software)",
    "Playwright is a browser automation framework for testing web applications across browser engines. It supports interacting with pages, assertions and automated workflows."
  ],
  "cryptography": [
    "Cryptography",
    "Cryptography develops mathematical techniques for protecting information. It supports confidentiality, integrity, authentication and secure communication."
  ],
  "data-science": [
    "Data_science",
    "Data science combines statistics, computation and domain knowledge to extract insights from data. It includes exploration, modeling, experimentation and communication."
  ],
  "numpy": [
    "NumPy",
    "NumPy is a Python library for numerical computing based on multidimensional arrays. It provides efficient array operations, broadcasting and mathematical routines."
  ],
  "pandas": [
    "Pandas_(software)",
    "Pandas is a Python library for manipulating and analyzing structured data. Its Series and DataFrame objects support filtering, grouping, joining and data cleaning."
  ],
  "scipy": [
    "SciPy",
    "SciPy provides scientific computing routines for Python, including optimization, integration, interpolation, signal processing and statistical methods."
  ],
  "matplotlib": [
    "Matplotlib",
    "Matplotlib is a Python plotting library for creating statistical charts, scientific figures and customized visualizations."
  ],
  "statistics": [
    "Statistics",
    "Statistics studies how to collect, summarize and interpret data under uncertainty. It provides methods for estimation, hypothesis testing and drawing evidence-based conclusions."
  ],
  "mathematics": [
    "Mathematics",
    "Mathematics studies patterns, quantities, structures and logical relationships. It provides foundations for computation, modeling, optimization and scientific reasoning."
  ],
  "microsoft-excel": [
    "Microsoft_Excel",
    "Microsoft Excel is a spreadsheet application for organizing data, performing calculations and creating reports and charts using formulas, tables and analytical tools."
  ],
  "power-bi": [
    "Microsoft_Power_BI",
    "Power BI is a business intelligence platform for connecting data sources, building data models and creating interactive reports and dashboards."
  ],
  "quantum-computing": [
    "Quantum_computing",
    "Quantum computing uses quantum states, gates and measurements to process information. It explores algorithms and hardware that exploit quantum mechanical behavior."
  ],
  "frontend": [
    "Front-end_web_development",
    "Frontend development builds the part of an application users interact with. It combines web standards, interface components, accessibility, state management and performance."
  ],
  "backend-development": [
    "?Backend development",
    "Backend development builds the server-side systems behind applications, including APIs, databases, authentication, business logic and reliable infrastructure."
  ],
  "full-stack-development": [
    "?Full stack development",
    "Full stack development connects user interfaces, server-side logic, databases and deployment. It focuses on delivering complete applications across the layers of a software system."
  ],
  "devops": [
    "DevOps",
    "DevOps integrates software development and operations through automation, collaboration and continuous delivery. It aims to make software changes safer and more reliable."
  ],
  "cloud-computing": [
    "Cloud_computing",
    "Cloud computing delivers computing resources over networks on demand. It includes infrastructure, managed platforms and software services with flexible capacity."
  ],
  "computer-science": [
    "Computer_science",
    "Computer science studies computation, algorithms, information and computing systems. It provides theoretical and practical foundations for solving problems with computers."
  ],
  "bi-analyst": [
    "Business_intelligence",
    "Business intelligence analysts transform organizational data into reports, dashboards and insights that support business decisions and performance measurement."
  ],
  "product-manager": [
    "Product_management",
    "Product management guides a product from problem discovery through prioritization, development and evaluation. It balances user needs, business goals and technical feasibility."
  ],
  "forward-deployed-engineer": [
    "?Forward deployed engineer",
    "Forward deployed engineers work closely with customers to adapt, integrate and deliver technical solutions in real operational environments."
  ],
  "claude-code": [
    "?Claude Code",
    "Claude Code is an AI coding tool designed to help developers understand codebases, make edits, run commands and work through software development tasks."
  ],
  "codex": [
    "?OpenAI Codex",
    "Codex is an AI coding system from OpenAI that assists with understanding, writing and modifying software, including working through tasks in repositories."
  ],
  "vibe-coding": [
    "Vibe_coding",
    "Vibe coding is an AI-assisted approach in which developers describe intended software behavior in natural language and iteratively refine generated code."
  ],
  "prompt-engineering": [
    "Prompt_engineering",
    "Prompt engineering designs instructions and context for generative AI models to guide outputs. It involves testing, refining and evaluating prompts for particular tasks."
  ],
  "inference-engineering": [
    "?Machine learning inference",
    "Inference engineering focuses on running trained models efficiently in production, balancing latency, throughput, memory consumption, cost and output quality."
  ],
  "android": [
    "Android_(operating_system)",
    "Android is a mobile operating system and application platform. Android development covers interfaces, lifecycle, device services, data storage and application delivery."
  ],
  "ios": [
    "IOS",
    "iOS is Apple's mobile operating system for iPhone. iOS development covers native interfaces, app lifecycle, device capabilities and distribution."
  ],
  "react-native": [
    "React_Native",
    "React Native is a framework for building mobile applications using React and JavaScript or TypeScript, with interfaces backed by native platform components."
  ],
  "swift-ui": [
    "SwiftUI",
    "SwiftUI is Apple's declarative framework for building user interfaces across its platforms. Views describe how the interface should respond to changes in state."
  ],
  "aspnet-core": [
    "ASP.NET_Core",
    "ASP.NET Core is a cross-platform .NET framework for building web applications and APIs. It includes middleware, routing, dependency injection and hosting infrastructure."
  ],
  "laravel": [
    "Laravel",
    "Laravel is a PHP web framework offering routing, database access, templating, authentication and application tooling for structured web development."
  ],
  "ruby": [
    "Ruby_(programming_language)",
    "Ruby is a dynamic, object-oriented programming language designed for expressive and readable code. It is used in scripting, automation and web applications."
  ],
  "ruby-on-rails": [
    "Ruby_on_Rails",
    "Ruby on Rails is a web application framework that emphasizes convention over configuration. It provides integrated tools for routing, database models, views and testing."
  ],
  "graphql": [
    "GraphQL",
    "GraphQL is a query language and execution model for APIs. Clients request the fields they need through a typed schema rather than fixed response shapes."
  ],
  "cloudflare": [
    "Cloudflare",
    "Cloudflare provides network services for delivering, protecting and accelerating websites and applications, including DNS, content delivery and edge computing."
  ],
  "design-system": [
    "Design_system",
    "Design systems define reusable interface components, design tokens, patterns and guidelines to make products consistent, accessible and easier to maintain."
  ],
  "seo": [
    "Search_engine_optimization",
    "Search engine optimization improves how web content can be discovered and understood by search engines through technical quality, structure and relevant content."
  ],
  "devsecops": [
    "DevSecOps",
    "DevSecOps integrates security practices into development and operations, including automated checks, dependency review, secure deployment and continuous monitoring."
  ],
  "software-design-architecture": [
    "Software_design",
    "Software design and architecture study how to structure software, assign responsibilities and select abstractions that support changing requirements and long-term maintainability."
  ],
  "python-data-analysis": [
    "?Data analysis with Python",
    "Python data analysis uses libraries such as pandas, NumPy and Matplotlib to clean, transform, explore and visualize datasets."
  ],
  "r-programming": [
    "R_(programming_language)",
    "R programming focuses on writing statistical and analytical workflows using R, including data manipulation, visualization, modeling and reproducible reports."
  ],
  "scikit-learn": [
    "Scikit-learn",
    "Scikit-learn provides Python tools for classical machine learning, preprocessing, model selection and evaluation."
  ],
  "keras": [
    "Keras",
    "Keras provides high-level APIs for constructing and training neural networks."
  ],
  "langgraph": [
    "?LangGraph",
    "LangGraph models stateful language-model and agent workflows as graphs of connected steps."
  ],
  "llamaindex": [
    "?LlamaIndex",
    "LlamaIndex helps connect language models to external data through ingestion, indexing, retrieval and query workflows."
  ],
  "ollama": [
    "?Ollama",
    "Ollama provides tools for running and managing language models locally."
  ],
  "vllm": [
    "?vLLM",
    "vLLM is a model-serving engine focused on efficient language-model inference and memory management."
  ],
  "opencv": [
    "OpenCV",
    "OpenCV is a computer vision library for image processing, visual recognition and video analysis."
  ],
  "mlflow": [
    "MLflow",
    "MLflow provides tools for tracking experiments, managing models and supporting machine learning lifecycles."
  ],
  "jupyter": [
    "Project_Jupyter",
    "Jupyter provides interactive notebooks that combine code, explanations and computational results."
  ],
  "jax": [
    "Google_JAX",
    "JAX provides array computation and transformations such as automatic differentiation and compilation for numerical and machine learning workloads."
  ],
  "xgboost": [
    "XGBoost",
    "XGBoost implements efficient gradient-boosted decision tree methods for supervised learning."
  ],
  "crewai": [
    "?CrewAI",
    "CrewAI provides abstractions for organizing AI agents into coordinated workflows."
  ],
  "microsoft-agent-framework": [
    "?Microsoft Agent Framework",
    "Microsoft Agent Framework provides tools for creating and orchestrating AI agents and workflows."
  ],
  "openai-agents-sdk": [
    "?OpenAI Agents SDK",
    "The OpenAI Agents SDK provides tools for building agent workflows with model calls, tools, handoffs and tracing."
  ],
  "google-adk": [
    "?Google Agent Development Kit",
    "Google's Agent Development Kit provides tools for developing and orchestrating AI agents."
  ],
  "dspy": [
    "?DSPy",
    "DSPy provides a programming approach for composing and optimizing language-model pipelines."
  ],
  "onnx-runtime": [
    "?ONNX Runtime",
    "ONNX Runtime executes machine learning models across different hardware and deployment environments."
  ],
  "tensorrt": [
    "TensorRT",
    "TensorRT optimizes neural network inference on NVIDIA hardware."
  ],
  "ray": [
    "Ray_(software)",
    "Ray provides distributed computing tools for scaling Python and machine learning workloads."
  ],
  "deepspeed": [
    "?DeepSpeed",
    "DeepSpeed provides optimizations for training and serving large deep learning models."
  ],
  "kubeflow": [
    "Kubeflow",
    "Kubeflow provides components for running machine learning workflows on Kubernetes."
  ],
  "seaborn": [
    "?Seaborn Python",
    "Seaborn is a Python library for statistical visualization built on Matplotlib."
  ],
  "plotly": [
    "Plotly",
    "Plotly provides interactive visualization tools for charts, dashboards and analytical applications."
  ],
  "polars": [
    "Polars_(software)",
    "Polars provides a DataFrame engine for efficient data processing and analytical queries."
  ],
  "sympy": [
    "SymPy",
    "SymPy is a Python library for symbolic mathematics, including algebra, calculus and equation solving."
  ],
  "statsmodels": [
    "Statsmodels",
    "Statsmodels provides Python tools for statistical estimation, testing and modeling."
  ],
  "numba": [
    "Numba",
    "Numba compiles numerical Python functions to improve execution performance."
  ],
  "cupy": [
    "CuPy",
    "CuPy provides GPU-accelerated array operations with a NumPy-like interface."
  ],
  "dask": [
    "Dask_(software)",
    "Dask supports parallel and distributed computation with Python arrays, DataFrames and tasks."
  ],
  "apache-arrow": [
    "Apache_Arrow",
    "Apache Arrow defines a columnar data format and tools for efficient analytical data exchange."
  ],
  "duckdb": [
    "DuckDB",
    "DuckDB is an embedded analytical database designed for efficient SQL queries over tabular data."
  ],
  "networkx": [
    "NetworkX",
    "NetworkX is a Python library for constructing and analyzing graphs and networks."
  ],
  "joblib": [
    "?Joblib Python",
    "Joblib provides Python utilities for parallel execution, caching and persistence of computational results."
  ]
};
const aliases={"backend":"backend-development","full-stack":"full-stack-development","frontend-development":"frontend","swiftui":"swift-ui","asp-net-core":"aspnet-core","design-systems":"design-system","product-management":"product-manager","software-design-and-architecture":"software-design-architecture","vue-js":"vuejs","c-plus-plus":"cpp","c-sharp":"csharp"};
function lookup(slug){return subjects[aliases[slug]||slug];}
function linkFor(article){return article.startsWith("?")?"https://en.wikipedia.org/wiki/Special:Search?search="+encodeURIComponent(article.slice(1)):"https://en.wikipedia.org/wiki/"+article;}
function mount(title,slug){
 const entry=lookup(slug);if(!entry||!title||!title.textContent.trim())return;
 const parent=title.parentElement;if(!parent||parent.querySelector(":scope > .gs-subject-introduction"))return;
 const generic=[...parent.children].find(n=>n.tagName==="P"&&/^(?:Choose a section to see its lessons\.|Choose any topic\.?)$/i.test(n.textContent.trim()));
 const intro=document.createElement("div");intro.className="gs-subject-introduction";
 const description=document.createElement("div");description.className="gs-subject-intro-copy";description.textContent=entry[1];
 const chip=document.createElement("a");chip.className="gs-wikipedia-chip";chip.href=linkFor(entry[0]);chip.target="_blank";chip.rel="noopener noreferrer";chip.textContent="Wikipedia ↗";chip.setAttribute("aria-label","Wikipedia: "+title.textContent.trim()+" (opens in a new tab)");
 intro.append(description,chip);
 if(generic)generic.replaceWith(intro);else title.after(intro);
}
function scan(){
 const path=location.pathname;
 if(/\/subjects\/learning\/workspace\/(?:index\.html)?$/.test(path)){
  const params=new URLSearchParams(location.search);if(document.body.classList.contains("learning"))return;
  mount(document.querySelector("#overview #subject-title"),params.get("subject")||"machine-learning");return;
 }
 const match=path.match(/\/subjects\/(?:artificial-intelligence|non-artificial-intelligence)\/([^/]+)\/(?:index\.html|sections\.html)?$/);
 if(match){mount(document.querySelector(".gs-subject-hero h1, #overview #subject-title, main h1"),match[1]);return;}
 if(/\/subjects\/(?:index\.html)?$/.test(path))for(const detail of document.querySelectorAll(".missing-detail[id^='missing-detail-']"))mount(detail.querySelector("h2"),detail.id.slice("missing-detail-".length));
}
function start(){scan();let pending=false;new MutationObserver(()=>{if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;scan()});}).observe(document.body,{subtree:true,childList:true,characterData:true});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();
})();
