export const profile = {
  name: "Sumira Khatiwoda",
  initials: "SK",
  logoName: "Sumira",
  roles: [
    "Full-Stack Developer",
    "Junior Developer @ ZerobyZero Creatives",
    "ML Research Enthusiast",
  ],
  lede:
    "I’m a Full-Stack MERN Developer passionate about building modern, scalable, and intuitive web applications. I turn ideas into polished digital experiences from responsive React interfaces to robust Node.js backends, secure APIs, and seamless database integration.",
  email: "sumirakhatiwoda23@gmail.com",
  github: "https://github.com/sumirakhatiwoda23",
  linkedin: "https://www.linkedin.com/in/sumirraa-khatiwoda-a0b1671b2/",
  instagram: "https://www.instagram.com/sumirraa_khatiwoda/",
  facebook: "https://www.facebook.com/sumiraa.khatiwoda",
  tiktok: "https://www.tiktok.com/@sumira.khatiwoda",
  x: "https://x.com/Sumirakhatiwoda",
};

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#achievements", label: "Achievements" },
];

export const about = {
  caption: "< Just a girl who loves coding 🎀 />",
  heading: "Full Stack Developer",
  paragraphs: [
    "I'm a Full-Stack Developer and Computer Engineering graduate who enjoys turning ideas into practical, user-focused web applications. I work across the stack—from building responsive React and Next.js interfaces to developing secure Node.js APIs, integrating databases, and connecting payment gateways.",
    "Currently, I'm a Junior Developer at ZerobyZero Creatives, where I build and maintain client websites such as Temple Tiger Jungle Resort, develop CMS and SEO features, and work on Nabil Bank payment gateway integration.",
    "Alongside web development, I have experience with machine learning and computer vision, which has shaped how I approach problems: understand the data, break down the complexity, and build solutions that actually work. I'm always looking to grow by building real-world projects and writing clean, scalable code."
  ],
  meta: [
    { k: "Location", v: "Kathmandu, Nepal" },
    { k: "Education", v: "BCT, 2022–2026" },
    { k: "Experience", v: "Junior Developer @ ZerobyZero Creatives" },
    { k: "Focus", v: "Full-Stack & Payment Integration" },
    { k: "Email", v: "sumirakhatiwoda23@gmail.com" },
  ],
};

export const skillGroups = [
  {
    cat: "Frontend",
    color: "var(--violet)",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "TypeScript",
      "React.js",
      "Next.js",
      "React Router",
      "React Hooks",
      "Redux Toolkit",
      "Tailwind CSS",
    ],
  },
  {
    cat: "Backend",
    color: "var(--pink)",
    items: ["Node.js", "Express.js", "RESTful APIs", "JWT Authentication", "Mutual-TLS (mTLS)", "XML APIs"],
  },
  {
    cat: "Database",
    color: "var(--amber)",
    items: ["MongoDB", "Mongoose", "MongoDB Atlas", "PostgreSQL", "MySQL", "SQLite"],
  },
  {
    cat: "Services",
    color: "#10b981",
    items: ["Cloudinary", "eSewa Payment Gateway", "Nabil Bank (Compass Plus TKKPG)"],
  },
  {
    cat: "Tools & Deployment",
    color: "#3b82f6",
    items: ["Git", "GitHub", "VS Code", "Postman", "PM2", "Nginx", "Vercel", "Render"],
  },
  {
    cat: "Concepts",
    color: "#8b5cf6",
    items: ["State Management", "Authentication & Authorization", "Payment Integration", "Responsive Design"],
  },
];

export const experience = [
  {
    duration: "Nov 2026 – Present",
    title: "Junior Developer — ZerobyZero Creatives",
    sub: "Kathmandu, Nepal",
    desc: [
      "Develop and maintain production client websites with Next.js, React, TypeScript, and SQLite, including the Temple Tiger Jungle Resort website (templetigerjungleresort.com) — resort pages, packages, booking enquiries, blog, and admin dashboard — plus other hospitality-focused client websites.",
      "Integrated the Nabil Bank payment gateway (Compass Plus TKKPG / Flex): mutual-TLS client certificates, XML CreateOrder and GetOrderStatus, DES-ECB encrypted field handling, return/callback handlers, server-side order verification, and an admin payment management panel; validated with controlled NPR 1 TEST approve, decline, and cancel transactions.",
      "Built a blog admin SEO editor (focus keywords, canonical URLs, Open Graph images, redirects), structured data, and social preview images, and fixed responsive UI, accessibility, and typography issues across client sites.",
      "Maintained payment integration documentation, automated tests, health checks, backups, and fail-closed MOCK/TEST vs. production configuration for secrets.",
    ],
  },
];

export const projects = [
  {
    banner: "Temple Tiger",
    gradient: "linear-gradient(135deg, #14532d, #f59e0b)",
    cat: "Client Work · Next.js",
    name: "Temple Tiger Jungle Resort",
    stack: "Next.js 15, React 19, TypeScript, SQLite, Knex, TipTap, Nabil Bank Payment Gateway",
    desc: "Production resort website with packages, booking enquiries, blog, admin dashboard, SEO tooling, and Nabil Bank (Compass Plus TKKPG) payment integration with mutual-TLS, XML order APIs, and callback verification.",
    live: "https://templetigerjungleresort.com",
  },
  {
    banner: "QuickBlog",
    gradient: "linear-gradient(135deg, #7c3aed, #ec4899)",
    cat: "Full-Stack · MERN",
    name: "QuickBlog — Blogging Platform",
    stack: "React 19, Vite, Tailwind CSS, Express 5, MongoDB, JWT, Cloudinary",
    desc: "Full-stack blogging platform with category filters, instant search, admin-approved comments, newsletter subscriptions, a JWT-protected admin dashboard, rich-text editor, and an optional AI writing assistant.",
    live: "https://quickblog-c4yv.onrender.com",
    code: "https://github.com/sumirakhatiwoda23/Blogging-Platform",
  },
  {
    banner: "Paisa",
    gradient: "linear-gradient(135deg, #059669, #0ea5e9)",
    cat: "Full-Stack · SQL",
    name: "Paisa — Expense Ledger",
    stack: "React 19, Vite, Express 5, PostgreSQL, MySQL, SQLite, PDFKit",
    desc: "Expense tracker with a live remaining budget, category breakdown, searchable day-grouped ledger, and server-generated PDF reports. Supports PostgreSQL, MySQL 8, and a zero-setup SQLite fallback.",
    live: "https://paisa-expense-ledger.onrender.com",
    code: "https://github.com/sumirakhatiwoda23/expense-tracker",
  },
  {
    banner: "Medicare",
    image: "/projects/medicare.png",
    gradient: "linear-gradient(135deg, #7c3aed, #3b82f6)",
    cat: "MERN Stack",
    name: "Medicare — Appointment Booking",
    stack: "React.js, Node.js, Express.js, MongoDB, JWT, Cloudinary, eSewa",
    desc: "Full-stack doctor appointment booking platform with separate patient, admin, and doctor modules, role-based auth, and eSewa payments with HMAC-SHA256 verification.",
    live: "https://medicare-pi-six-35.vercel.app/",
    code: "https://github.com/sumirakhatiwoda23/medicare",
  },
  {
    banner: "E-Commerce",
    image: "/projects/ecommerce.png",
    gradient: "linear-gradient(135deg, #ec4899, #f59e0b)",
    cat: "MERN Stack",
    name: "E-Commerce Website",
    stack: "React.js, Redux Toolkit, Node.js, Express.js, MongoDB, JWT, Cloudinary, eSewa",
    desc: "E-commerce platform with customer storefront and admin dashboard — filtering, search, Redux-powered cart, eSewa checkout, and purchase-verified reviews.",
    live: "https://ecommerce-xdmk.vercel.app/",
    code: "https://github.com/sumirakhatiwoda23/Ecommerce",
  },
  {
    banner: "Academia",
    image: "/projects/student-management.png",
    gradient: "linear-gradient(135deg, #10b981, #3b82f6)",
    cat: "MERN Stack",
    name: "Academia — Student Management",
    stack: "React.js, Node.js, Express.js, MongoDB, JWT, Tailwind CSS",
    desc: "Role-based student management system with JWT auth, drag-and-drop avatar uploads, password-strength feedback, and paginated, searchable records.",
    live: "https://student-management-kappa-hazel.vercel.app/",
    code: "https://github.com/sumirakhatiwoda23/student-management",
  },
  {
    banner: "MealDB",
    image: "/projects/mealdb.png",
    gradient: "linear-gradient(135deg, #10b981, #3b82f6)",
    cat: "MERN Stack",
    name: "MealDB-Frontend React",
    stack: "React.js, Tailwind CSS",
    desc: "A responsive recipe browsing app built with React + Vite, powered by TheMealDB API. Browse by category, search meals, and view full recipes with video tutorials.",
    live: "https://meal-db-react-project.vercel.app/",
    code: "https://github.com/sumirakhatiwoda23/MealDB-React-Project",
  },
];

export const education = [
  {
    duration: "2022 – 2026",
    title: "Bachelor of Computer Engineering (BCT)",
    sub: "Kathmandu Engineering College, Tribhuvan University · Kathmandu, Nepal",
    desc: [],
  },
  {
    duration: "2019 – 2021",
    title: "Higher Secondary (Class 12)",
    sub: "Orient A-levels , Cambridge University · Kathmandu, Nepal",
    desc: [],
  },
  {
    duration: "Nov 2025 – May 2026",
    title: "Full Stack Web Development Training",
    sub: "Mindrisers Institute of Technology · Kathmandu, Nepal",
    desc: [],
    credential: "https://www.mindrisers.com.np/certificate/validate/MR-82052-MS",
  },
];

export const achievements = [
  {
    gradient: "linear-gradient(135deg, #7c3aed, #ec4899)",
    image: "/projects/posterpresentation1.png",
    tag: "Poster Presentation · Feb 2026",
    title: "Nepali Sign Language Detection",
    desc: "Presented a real-time hand gesture recognition system using deep learning and computer vision at the Khwopa National Conference.",
  },
  {
    gradient: "linear-gradient(135deg, #f59e0b, #ec4899)",
    image: "/projects/presentationpaper.png",
    tag: "Abstract Submission · Feb 2026",
    title: "MediPredict — Disease Prediction System",
    desc: "Presented a multiple disease prediction system demonstrating ML models for diabetes, heart disease, and Parkinson's disease at the Khwopa National Conference.",
  },
];