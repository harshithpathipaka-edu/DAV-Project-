export const profile = {
  name: "Harshith Pathipaka",
  initials: "HKP",
  role: "Student developer & builder",
  tagline: "I build useful apps for student life.",
  intro:
    "I'm Harshith Pathipaka — a student developer turning ideas into practical tools. HKPHub is my corner of the internet for the things I build, break, and learn.",
  githubHandle: "harshithpathipaka-edu",
  githubUrl: "https://github.com/harshithpathipaka-edu",
  availability: "Open to collaboration",
};

export const projectFilters = ["All", "Web apps", "Cloud", "Experiments", "Coursework"];

export const projects = [
  {
    name: "GitHub Repo Dashboard",
    repo: "DAV-Project-",
    fullName: "harshithpathipaka-edu/DAV-Project-",
    category: "Web apps",
    status: "Live",
    featured: true,
    liveUrl: "https://github-repo-dashboard-rho.vercel.app",
    blurb: "A calmer way to read open-source projects.",
    description:
      "Search, compare, and inspect GitHub repositories with live activity, contributor, issue, and language signals — all in one decision-ready workspace.",
    tags: ["React", "Vite", "GitHub API", "Serverless"],
    accent: "blue",
  },
  {
    name: "Region Latency Comparator",
    repo: "region-lattency",
    fullName: "harshithpathipaka-edu/region-lattency",
    category: "Cloud",
    status: "Live",
    featured: true,
    liveUrl: "https://region-lattency.vercel.app",
    blurb: "See which cloud region is fastest from where you are.",
    description:
      "A browser-based latency experiment that measures response times across AWS regions and turns the numbers into an easy-to-scan comparison.",
    tags: ["Cloud", "AWS", "Networking", "Web"],
    accent: "lime",
  },
  {
    name: "AI Coding Lab",
    repo: "AI-Assistant-Coding-Lab",
    fullName: "harshithpathipaka-edu/AI-Assistant-Coding-Lab",
    category: "Experiments",
    status: "In progress",
    featured: true,
    liveUrl: "",
    blurb: "Learning how AI changes the way we build.",
    description:
      "A hands-on lab for testing AI-assisted coding workflows, prompts, and small automation ideas — documenting what works and what does not.",
    tags: ["AI", "Agents", "Experiments"],
    accent: "violet",
  },
  {
    name: "OS-CN Product Lab",
    repo: "OS-CN",
    fullName: "harshithpathipaka-edu/OS-CN",
    category: "Web apps",
    status: "In progress",
    featured: false,
    liveUrl: "",
    blurb: "Product experiments at the edge of systems and networks.",
    description:
      "A product-minded exploration of image safety, networks, and everyday web experiences — built to learn how ideas become usable products.",
    tags: ["JavaScript", "Product", "Web"],
    accent: "amber",
  },
  {
    name: "Cloud Latency Comparator",
    repo: "cloud-region-latency-comparator",
    fullName: "harshithpathipaka-edu/cloud-region-latency-comparator",
    category: "Cloud",
    status: "Experiment",
    featured: false,
    liveUrl: "",
    blurb: "A focused comparator for cloud region latency.",
    description:
      "A lightweight HTML experiment for comparing how cloud regions respond across different connections and locations.",
    tags: ["HTML", "Cloud", "Performance"],
    accent: "blue",
  },
  {
    name: "Health Care Concept",
    repo: "Health-Care-",
    fullName: "harshithpathipaka-edu/Health-Care-",
    category: "Experiments",
    status: "Concept",
    featured: false,
    liveUrl: "",
    blurb: "Exploring simpler health-care experiences.",
    description:
      "A student exploration of how clearer, calmer digital experiences could make everyday health-care tasks easier to understand.",
    tags: ["Product", "Health", "UX"],
    accent: "rose",
  },
  {
    name: "Data Analytics Notebooks",
    repo: "DAV-Assignments",
    fullName: "harshithpathipaka-edu/DAV-Assignments",
    category: "Coursework",
    status: "Learning",
    featured: false,
    liveUrl: "",
    blurb: "Learning data by getting hands dirty.",
    description:
      "Notebook-based coursework and experiments from my data analytics journey — cleaning, plotting, and asking better questions of data.",
    tags: ["Python", "Jupyter", "Data"],
    accent: "amber",
  },
];

export const apps = [
  {
    name: "HKPHub",
    kind: "Personal hub",
    status: "Shipping now",
    tone: "lime",
    summary: "A home for my projects, apps, and student identity — designed to grow as I do.",
    href: "",
  },
  {
    name: "Repo Dashboard",
    kind: "Developer tool",
    status: "Live",
    tone: "blue",
    summary: "Open-source discovery with live repository health signals and side-by-side comparison.",
    href: "https://github-repo-dashboard-rho.vercel.app",
  },
  {
    name: "Region Latency",
    kind: "Cloud experiment",
    status: "Live",
    tone: "lime",
    summary: "A quick way to compare AWS region response times from the browser.",
    href: "https://region-lattency.vercel.app",
  },
  {
    name: "ImageGuard",
    kind: "Product concept",
    status: "Exploring",
    tone: "violet",
    summary: "An early product idea around image safety and everyday web experiences.",
    href: "",
  },
];

export const skillGroups = [
  {
    label: "Frontend",
    items: ["React", "Vite", "Tailwind CSS", "JavaScript", "HTML & CSS"],
  },
  {
    label: "Backend & data",
    items: ["Node.js", "Express", "REST APIs", "GitHub API", "Python notebooks"],
  },
  {
    label: "Cloud & delivery",
    items: ["Vercel", "Serverless functions", "Git & GitHub", "AWS fundamentals"],
  },
];

export const principles = [
  {
    number: "01",
    title: "Learn by shipping",
    body: "Small, real projects teach faster than perfect plans. I would rather put a working idea in front of people and improve it.",
  },
  {
    number: "02",
    title: "Make it useful",
    body: "Every app starts with a simple question: does this make a student's day a little clearer, faster, or less frustrating?",
  },
  {
    number: "03",
    title: "Build in public",
    body: "HKPHub is a living record of progress — the finished features, the rough edges, and everything learned in between.",
  },
];
