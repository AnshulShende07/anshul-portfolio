export const PROFILE = {
  firstName: 'Anshul',
  lastName: 'Shende',
  fullName: 'Anshul Shende',
  brandWord: 'Anshul',
  headlineTop: 'Hi, I’m a',
  headlineMain: 'Java & Full Stack Developer',
  heroSubtitle:
    'I build clean, secure, and scalable web applications using Core Java, Spring Boot, RESTful APIs, MySQL, and React.js.',
  location: 'Pune, Maharashtra',
  phone: '+91 93731 88975',
  phoneHref: 'tel:+919373188975',
  email: 'anshulshende11@gmail.com',
  emailHref: 'mailto:anshulshende11@gmail.com',
  githubUrl: 'https://github.com/AnshulShende07',
  githubDisplay: 'github.com/AnshulShende07',
  linkedinUrl: 'https://linkedin.com/in/anshulshende07',
  linkedinDisplay: 'linkedin.com/in/anshulshende07',
  aboutParagraph:
    'MCA graduate and Java Backend / Full Stack Developer fresher based in Pune, Maharashtra, dedicated to writing clean, secure, maintainable code with Spring Boot, Spring Security, Hibernate/JPA, RESTful APIs, and MySQL.',
  roleLine: 'Java Developer • Spring Boot • REST APIs • Full Stack',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Expertise', href: '#expertise', id: 'expertise' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Credentials', href: '#certifications', id: 'certifications' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const EXPERTISE_CARDS = [
  {
    number: '01',
    title: 'Core Java & Backend',
    description:
      'Strong foundation in OOP, Collections Framework, Multithreading, Exception Handling, JDBC, JSP, Servlets, and clean MVC web architecture.',
    rotateClass: 'lg:rotate-6',
    positionClass: 'lg:top-[10px] lg:right-[4%]',
  },
  {
    number: '02',
    title: 'Spring Boot & REST APIs',
    description:
      'Designing secure, maintainable RESTful APIs with Spring Boot, Spring Core (IoC/DI), Spring MVC, Spring Security authentication, and JSON integration.',
    rotateClass: 'lg:-rotate-6',
    positionClass: 'lg:top-[440px] lg:left-[4%]',
  },
  {
    number: '03',
    title: 'Full-Stack & Frontend',
    description:
      'Building responsive, component-driven interfaces using React.js, JavaScript (ES6+), HTML5, CSS3, and Bootstrap seamlessly integrated with backend services.',
    rotateClass: 'lg:rotate-3',
    positionClass: 'lg:top-[720px] lg:right-[6%]',
  },
  {
    number: '04',
    title: 'Databases, Docker & Kafka',
    description:
      'Designing normalized MySQL schemas, stored procedures, and queries alongside MongoDB, SQLite, Docker containers, Maven builds, and Apache Kafka basics.',
    rotateClass: 'lg:-rotate-3',
    positionClass: 'lg:top-[1010px] lg:left-[8%]',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Core Java & Backend',
    subtitle: 'Server-side architecture & security',
    skills: [
      'Core Java',
      'OOP',
      'Collections Framework',
      'Exception Handling',
      'Multithreading',
      'File I/O',
      'JDBC',
      'JSP & Servlets',
      'Spring Boot',
      'Spring Security',
      'Spring Core (IoC / DI)',
      'Spring MVC',
      'Hibernate / JPA',
      'RESTful APIs',
    ],
  },
  {
    title: 'Frontend Technologies',
    subtitle: 'Semantic markup & modern UI',
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
      'DOM Manipulation',
      'React.js',
      'JSX & Hooks',
      'State Management',
      'Bootstrap',
      'Responsive Layouts',
    ],
  },
  {
    title: 'Database & ORM',
    subtitle: 'Relational & NoSQL persistence',
    skills: [
      'MySQL',
      'DDL / DML & Joins',
      'Stored Procedures',
      'Indexing',
      'Normalization',
      'JDBC Transactions',
      'Prepared Statements',
      'SQLite',
      'MongoDB',
      'Oracle (Basic)',
    ],
  },
  {
    title: 'Tools, Cloud & Supporting',
    subtitle: 'Delivery workflow, streaming & scripting',
    skills: [
      'Git & GitHub',
      'Maven',
      'Docker',
      'Apache Kafka',
      'Apache Tomcat',
      'Jira (Agile / Scrum)',
      'VS Code',
      'IntelliJ IDEA',
      'Eclipse IDE',
      'Python',
      'NumPy & Pandas',
      'PHP (Basic)',
    ],
  },
];

export const FEATURED_PROJECTS = [
  {
    id: 'agriculture-portal',
    category: 'JAVA • FULL STACK • MVC',
    title: 'Agriculture Web Portal',
    period: 'Oct 2024 – Jan 2025',
    badgeLabel: 'Academic Project',
    shortDesc:
      'Full-stack multi-role web portal for farmers, sellers, and admins with session-based authentication, CRUD listings, and Apache Tomcat deployment.',
    highlights: [
      'Developed a full-stack web portal using Core Java, JDBC, MySQL, JSP, HTML, and CSS with MVC architecture.',
      'Implemented multi-role user system: farmer, seller, and admin modules with session-based authentication.',
      'Built CRUD operations for crops, tools, equipment, and fertilizer listings with MySQL as backend database.',
      'Designed a direct buy/sell module enabling farmers to contact admins and sellers, improving price discovery.',
      'Deployed on Apache Tomcat server; handled database connection pooling and query optimization for performance.',
    ],
    tags: ['Core Java', 'JDBC', 'MySQL', 'JSP', 'Tomcat'],
    tiltClass: 'hover:rotate-1',
    githubUrl: 'https://github.com/AnshulShende07',
  },
  {
    id: 'govtender-portal',
    category: 'PYTHON • DJANGO • SQLITE',
    title: 'GovTender Portal',
    period: 'Oct 2022 – Jan 2023',
    badgeLabel: 'Tender Management',
    shortDesc:
      'Multi-user tender management system enabling companies and vendors to publish tenders and submit validated bids with strict business logic.',
    highlights: [
      'Built a multi-user tender management system using Python and Django for companies and vendors.',
      'Implemented one-bid-per-vendor rule with server-side validation and business logic enforcement.',
      'Designed relational database schema in SQLite for tenders, bids, and vendor profiles.',
      'Created responsive UI using Bootstrap; integrated Django ORM for efficient database interactions.',
    ],
    tags: ['Python', 'Django', 'SQLite', 'Bootstrap', 'ORM'],
    tiltClass: 'hover:-rotate-1',
    githubUrl: 'https://github.com/AnshulShende07',
  },
  {
    id: 'number-plate-ocr',
    category: 'OCR • DOCKER • MONGODB',
    title: 'Number Plate Recognition System',
    period: 'March 2022',
    badgeLabel: 'Automated Logging',
    shortDesc:
      'Containerized automated vehicle entry/exit logging system pairing Tesseract OCR with a Python REST service and MongoDB timestamps.',
    highlights: [
      'Developed an automated vehicle entry/exit logging system using Python backend and JavaScript-based frontend.',
      'Integrated Tesseract OCR engine with a Python REST service to extract and process number plate data.',
      'Used MongoDB for storing vehicle records and timestamps; built query functions for entry/exit reports.',
      'Containerized the full application using Docker, ensuring consistent environment setup across deployments.',
    ],
    tags: ['Python', 'JavaScript', 'Tesseract OCR', 'MongoDB', 'Docker'],
    tiltClass: 'hover:rotate-1',
    githubUrl: 'https://github.com/AnshulShende07',
  },
];

export const SYSTEM_LOGS = [
  {
    title: "Master of Computer Applications (MCA)",
    subtitle: "ASM's IBMR College, Pune • 2023 – 2025",
    pill: 'Postgrad',
    url: '#about',
  },
  {
    title: 'Bachelor of Computer Applications (BCA)',
    subtitle: 'Dr. Ambedkar College, Nagpur • 2019 – 2022',
    pill: 'Graduate',
    url: '#about',
  },
  {
    title: 'Rising Phoenix Students Society Club',
    subtitle: 'Workshops, coding events & team leadership',
    pill: 'Leadership',
    url: '#certifications',
  },
  {
    title: 'Core CS Coursework',
    subtitle: 'DSA, DBMS, Software Engineering, Web Tech, OOP',
    pill: 'CS Core',
    url: '#skills',
  },
  {
    title: 'Languages Spoken',
    subtitle: 'English (Professional) • Hindi & Marathi (Native)',
    pill: '3 Languages',
    url: '#contact',
  },
  {
    title: 'GitHub & LinkedIn Profiles',
    subtitle: 'AnshulShende07 • Open to Java & Full-Stack roles',
    pill: 'Connect',
    url: 'https://github.com/AnshulShende07',
    external: true,
  },
];

export const CREDENTIALS = [
  {
    id: '01',
    category: 'CERTIFICATION',
    title: 'Machine Learning with Python (ML0101EN)',
    issuer: 'IBM — Cognitive Class / Developer Skills Network',
    date: 'Sept 2026',
    nodeLabel: 'VERIFIED CREDENTIAL',
    details:
      'Regression, classification, clustering, and model evaluation using Python, NumPy, and Pandas.',
    sysId: 'ID: 06513a33fef04ac784899b428a1c74e7',
    verifyUrl: 'https://courses.cognitiveclass.ai/certificates/06513a33fef04ac784899b428a1c74e7',
    verifyText: 'Verify on Cognitive Class',
  },
  {
    id: '02',
    category: 'INTENSIVE PROGRAM',
    title: 'Full Stack Developer Certification',
    issuer: 'Naresh IT Technologies, Hyderabad',
    date: 'July 2022 – December 2022',
    nodeLabel: '6-MONTH TRAINING',
    details:
      'Core Java, Advanced Java, JSP, Servlets, Spring, Hibernate, MySQL, and HTML/CSS with multiple deployed Java web apps.',
    sysId: 'JAVA FULL STACK • COMPLETED',
    verifyUrl: null,
    verifyText: 'Completed Curriculum',
  },
  {
    id: '03',
    category: 'DEGREE',
    title: 'Master of Computer Applications (MCA)',
    issuer: "ASM's IBMR College, Pune",
    date: '2023 – 2025',
    nodeLabel: 'POSTGRADUATE DEGREE',
    details:
      'Relevant Coursework: Data Structures & Algorithms, DBMS, Software Engineering, Web Technologies, and OOP with Java.',
    sysId: 'COMPUTER SCIENCE • PUNE',
    verifyUrl: null,
    verifyText: 'Academic Credential',
  },
  {
    id: '04',
    category: 'DEGREE',
    title: 'Bachelor of Computer Applications (BCA)',
    issuer: 'Dr. Ambedkar College, Nagpur',
    date: '2019 – 2022',
    nodeLabel: 'UNDERGRADUATE DEGREE',
    details:
      'Strong fundamentals in programming, database management, and end-to-end software development.',
    sysId: 'COMPUTER SCIENCE • NAGPUR',
    verifyUrl: null,
    verifyText: 'Academic Credential',
  },
  {
    id: '05',
    category: 'LEADERSHIP',
    title: 'Rising Phoenix Students Society Club',
    issuer: 'Dr. Ambedkar College, Nagpur',
    date: 'Member',
    nodeLabel: 'EXTRACURRICULAR',
    details:
      'Organized technical workshops and coding events; developed strong team collaboration and leadership skills.',
    sysId: 'COMMUNITY • WORKSHOPS',
    verifyUrl: null,
    verifyText: 'Club Membership',
  },
];
