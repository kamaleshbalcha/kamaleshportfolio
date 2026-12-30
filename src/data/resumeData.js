/**
 * Centralized resume & portfolio configuration for Balcha Venkata Kamalesh.
 * Update LinkedIn, GitHub, photo path, or certificate URLs right here before pushing to GitHub/Vercel.
 */

export const PROFILE = {
  fullName: 'Balcha Venkata Kamalesh',
  shortName: 'Kamalesh',
  brandMark: 'Kamalesh',
  signature: 'Balcha Venkata Kamalesh',
  eyebrow: "HI, I'M KAMALESH · ASSOCIATE SOFTWARE ENGINEER INTERN",
  heroLine1: 'Software',
  heroLine2: 'Engineer.',
  heroTagline: 'Building. Automating. Securing.',
  heroStatement:
    'Final-year CSE student building responsive web platforms while exploring ServiceNow, Microsoft Azure, and enterprise networking.',
  role: 'Associate Software Engineer',
  company: 'Gaint Pro Software Technologies',
  location: 'Guntur, India',
  phone: '+91 9676428107',
  email: 'kamaleshbalcha@gmail.com',
  // Replace these placeholder links with your actual profile URLs when ready
  linkedinUrl: 'https://www.linkedin.com/in/kamalesh-balcha-b74936286',
  linkedinLabel: 'linkedin.com/in/kamalesh-balcha-b74936286',
  githubUrl: 'https://github.com/kamaleshbalcha',
  githubLabel: 'github.com/kamaleshbalcha',
  // Optional: place your photo at public/profile.jpg to show a portrait in Hero & About
  portraitImage: '/profile.jpg',
  resumePdfUrl:
    'https://drive.google.com/file/d/1APK--fMYs_Oluyo2qDRkSlNysaejtVZE/view?usp=sharing',
  summary:
    'Final-year Computer Science and Engineering student (CGPA: 8.5) combining academic knowledge with hands-on industry experience as an Associate Software Engineer Intern at Gaint Pro Software Technologies. ServiceNow CSA and Microsoft Azure Fundamentals certified, with practical exposure to web development, networking and databases. Eager to solve real-world IT challenges, contribute to collaborative teams and grow through continuous learning.',
  languages: 'English (B1), Telugu (Native)',
  softSkills: [
    'Communication',
    'Problem-solving',
    'Teamwork',
    'Adaptability',
    'Presentation skills',
  ],
};

export const WHY_ME = {
  eyebrow: 'WHY ME',
  heading: 'Building solutions. Growing beyond boundaries.',
  description:
    'A final-year B.Tech CSE student combining live web development experience with ServiceNow CSA, Azure Fundamentals, and Cisco networking foundations.',
  leftMetrics: [
    {
      value: '2',
      label: 'CORE WEB & DATA SCIENCE PROJECTS',
    },
    {
      value: '7',
      label: 'VERIFIED TECHNICAL CERTIFICATIONS',
    },
  ],
  rightMetrics: [
    {
      value: '8.5',
      label: 'B.TECH CSE ACADEMIC CGPA (/ 10)',
    },
    {
      value: '5',
      label: 'INDUSTRY INTERNSHIPS & COHORTS',
    },
  ],
};

export const ABOUT = {
  eyebrow: 'ABOUT ME',
  headingLight: 'Beyond the code.',
  headingMuted: 'Always learning.',
  greeting: "Hello, I'm Balcha Venkata Kamalesh.",
  paragraphs: [
    'Final-year B.Tech student specializing in Computer Science and Engineering at KL Deemed to be University (CGPA: 8.5/10), with a strong foundation in software development, cybersecurity, cloud technologies, and enterprise solutions.',
    'Currently working as an Associate Software Engineer at Gaint Pro Software Technologies, gaining hands-on industry experience in website development, WordPress, HTML, CSS, and real-world project delivery.',
    'Certified as a ServiceNow System Administrator (CSA) and Microsoft Azure Fundamentals, with hands-on project experience in Agent-Based Real Estate Websites and Retail Sales Data Segmentation using K-Means Clustering.',
  ],
};

export const PROJECTS = [
  {
    id: 'real-estate-web',
    index: '01',
    period: 'Jul 2026 – Present',
    category: 'WEB DEVELOPMENT • GAINT PRO & ACADEMIC',
    shortTitle: 'Real Estate Web',
    title: 'Agent-Based Real Estate Websites',
    stackLine: 'WordPress • HTML5 • CSS3 • Responsive UI',
    hook: 'Customizing agent-focused real estate web platforms with responsive mobile-first layouts and structured client requirements.',
    summary:
      'Developed and customized agent-based real estate websites using WordPress, HTML, and CSS with a focus on clean responsive grids across desktop, tablet, and mobile.',
    cardStats: [
      {
        num: '01',
        text: 'Custom WordPress themes tailored for property agents',
      },
      {
        num: '02',
        text: 'Semantic HTML5 & modular CSS3 responsive breakpoints',
      },
      {
        num: '03',
        text: 'Collaborative sprint delivery on live client requirements',
      },
    ],
    beats: [
      {
        label: 'THE PROBLEM',
        text: 'Real estate agents needed customized, fast-loading property showcase pages that worked reliably across smartphones, tablets, and desktop screens without rigid template constraints.',
      },
      {
        label: 'WHAT I BUILT',
        text: 'Developed and customized agent-based WordPress websites enhanced with hand-crafted HTML5 and CSS3, implementing responsive property cards, navigation menus, and inquiry layouts.',
      },
      {
        label: 'THE RESULT',
        text: 'Delivered adaptable, cross-device web interfaces aligned with project requirements while collaborating directly within Gaint Pro Software Technologies engineering workflows.',
      },
    ],
    tags: ['WordPress', 'HTML5', 'CSS3', 'Responsive Design', 'Agile'],
    githubUrl: 'https://github.com/kamaleshbalcha',
    browserUrl: 'kamalesh.dev / projects / real-estate-platform',
    browserLabel: 'WORDPRESS • RESPONSIVE LAYOUT SYSTEM',
    tabs: [
      {
        id: 'responsive',
        label: 'Responsive Grid',
        sourceLabel: 'TARGET BREAKPOINTS',
        sourceValue: 'Mobile · Tablet · Desktop',
        ruleLabel: 'UI ARCHITECTURE',
        ruleValue: 'WordPress + Custom CSS3',
        pipeline: ['Agent Brief', 'WordPress Setup', 'HTML/CSS Grid', 'Cross-Device QA'],
        statuses: ['Mobile 375px', 'Tablet 768px', 'Desktop 1440px', 'Live Ready'],
        code: `/* Responsive Agent Property Grid */
.property-showcase {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

@media (max-width: 768px) {
  .agent-hero { flex-direction: column; padding: 2rem 1.25rem; }
}`,
      },
      {
        id: 'workflow',
        label: 'Client Customization',
        sourceLabel: 'PLATFORM STACK',
        sourceValue: 'WordPress CMS · Custom Styles',
        ruleLabel: 'DELIVERY MODEL',
        ruleValue: 'Agile & Lifecycle Execution',
        pipeline: ['Requirements', 'Theme Customize', 'CSS Styling', 'Review'],
        statuses: ['Header Nav', 'Agent Bio', 'Listings Grid', 'Contact CTA'],
        code: `<!-- Agent Listing Card Component -->
<article class="agent-listing-card">
  <header class="listing-meta">
    <span class="badge">Featured Property</span>
    <h3>Verified Agent Showcase</h3>
  </header>
  <p>Responsive layout customized with semantic HTML5 & CSS3.</p>
</article>`,
      },
    ],
  },
  {
    id: 'retail-kmeans',
    index: '02',
    period: 'Academic Project',
    category: 'DATA SCIENCE • PYTHON & CLUSTERING',
    shortTitle: 'Retail Segmentation',
    title: 'Retail Sales Data Segmentation',
    stackLine: 'Python • PCA • Elbow Method • K-Means Clustering',
    hook: 'Uncovering regional sales and profit patterns by cleaning retail datasets, reducing dimensions with PCA, and clustering with K-Means.',
    summary:
      'Cleaned and scaled retail data, applied PCA and the Elbow Method, and used Python-based K-Means clustering to analyze sales, profit and regional performance.',
    cardStats: [
      {
        num: '01',
        text: 'Cleaned & standardized raw retail transaction datasets',
      },
      {
        num: '02',
        text: 'Applied PCA & Elbow Method to determine optimal k clusters',
      },
      {
        num: '03',
        text: 'Segmented sales, profit & regional performance insights',
      },
    ],
    beats: [
      {
        label: 'THE PROBLEM',
        text: 'Raw multi-regional retail sales records contained unscaled metrics and overlapping features, making it difficult to identify high-profit segments or underperforming regions.',
      },
      {
        label: 'WHAT I BUILT',
        text: 'Built a Python analytics workflow that cleaned missing values, scaled numerical features, reduced dimensionality via Principal Component Analysis (PCA), and selected cluster count using the Elbow Method.',
      },
      {
        label: 'THE RESULT',
        text: 'Grouped retail operations into distinct K-Means clusters, surfacing actionable comparisons across sales volume, profit margin, and regional performance.',
      },
    ],
    tags: ['Python', 'K-Means Clustering', 'PCA', 'Elbow Method', 'Data Scaling'],
    githubUrl: 'https://github.com/kamaleshbalcha',
    browserUrl: 'python / analytics / retail_kmeans_segmentation.py',
    browserLabel: 'PYTHON ML • PCA + K-MEANS PIPELINE',
    tabs: [
      {
        id: 'pca',
        label: 'PCA & Scaling',
        sourceLabel: 'INPUT DATASET',
        sourceValue: 'Retail Sales & Profit Records',
        ruleLabel: 'PREPROCESSING',
        ruleValue: 'StandardScaler + PCA',
        pipeline: ['Raw CSV', 'Clean Nulls', 'Feature Scale', 'PCA Projection'],
        statuses: ['Cleaned', 'Scaled', 'PCA Reduced', 'Validated'],
        code: `# Retail Data Cleaning & PCA Reduction
scaler = StandardScaler()
scaled_features = scaler.fit_transform(retail_df[["Sales", "Profit", "Quantity"]])

pca = PCA(n_components=2, random_state=42)
principal_components = pca.fit_transform(scaled_features)`,
      },
      {
        id: 'elbow',
        label: 'Elbow & K-Means',
        sourceLabel: 'OPTIMAL K',
        sourceValue: 'Elbow Inertia Curve',
        ruleLabel: 'CLUSTERING',
        ruleValue: 'KMeans(n_clusters=k)',
        pipeline: ['WCSS Loop', 'Elbow Point', 'Fit K-Means', 'Region Insights'],
        statuses: ['High Profit', 'Growth Region', 'Moderate', 'Review Needed'],
        code: `# Elbow Method & K-Means Segmentation
inertia = [KMeans(n_clusters=k, random_state=42).fit(principal_components).inertia_
           for k in range(1, 9)]

model = KMeans(n_clusters=4, random_state=42)
retail_df["Cluster"] = model.fit_predict(principal_components)
print(retail_df.groupby("Cluster")[["Sales", "Profit"]].mean())`,
      },
    ],
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'web-programming',
    eyebrow: 'CORE APPLICATION STACK',
    title: 'Programming & Web',
    description:
      'Building responsive websites and foundational software applications with semantic markup, styling, CMS customization, and core programming languages.',
    span: 7,
    hasPipeline: true,
    pipelineLabel: 'ILLUSTRATIVE WEB DELIVERY WORKFLOW',
    pipelineSteps: [
      { step: 'STRUCTURE', name: 'HTML5' },
      { step: 'STYLE', name: 'CSS3' },
      { step: 'CMS', name: 'WordPress' },
      { step: 'LOGIC', name: 'Java / Python' },
    ],
    items: [
      { name: 'HTML5', tier: 'PROFESSIONAL' },
      { name: 'CSS3', tier: 'PROFESSIONAL' },
      { name: 'WordPress', tier: 'PROFESSIONAL' },
      { name: 'Java', tier: 'ACADEMIC' },
      { name: 'C Language', tier: 'ACADEMIC' },
      { name: 'Python (Basic)', tier: 'PROJECTS' },
    ],
  },
  {
    id: 'databases-cloud',
    eyebrow: 'ENTERPRISE PLATFORMS & DATA',
    title: 'Databases & Platforms',
    description:
      'Relational database querying, ServiceNow administration, and foundational Microsoft Azure cloud and AI deployment concepts.',
    span: 5,
    hasPipeline: false,
    items: [
      { name: 'ServiceNow (CSA)', tier: 'CERTIFIED' },
      { name: 'Microsoft Azure', tier: 'CERTIFIED' },
      { name: 'MySQL', tier: 'PROJECTS' },
      { name: 'DBMS Concepts', tier: 'ACADEMIC' },
      { name: 'CI/CD Technologies', tier: 'PROJECTS' },
    ],
  },
  {
    id: 'networking',
    eyebrow: 'INFRASTRUCTURE & CONNECTIVITY',
    title: 'Networking & Security',
    description:
      'Hands-on simulation, configuration, and troubleshooting of enterprise network topologies from Cisco and Juniper virtual internships alongside cybersecurity foundations.',
    span: 6,
    hasPipeline: false,
    items: [
      { name: 'TCP/IP Fundamentals', tier: 'INTERNSHIP' },
      { name: 'IPv4 / IPv6', tier: 'INTERNSHIP' },
      { name: 'DHCP & LAN', tier: 'INTERNSHIP' },
      { name: 'Cisco Packet Tracer', tier: 'CERTIFIED' },
      { name: 'Juniper Device Config', tier: 'INTERNSHIP' },
      { name: 'Cybersecurity Foundations', tier: 'CORE' },
    ],
  },
  {
    id: 'methodologies',
    eyebrow: 'DELIVERY & COLLABORATION',
    title: 'Methodologies & Soft Skills',
    description:
      'Structured delivery practices paired with strong communication, teamwork, and presentation abilities across collaborative teams.',
    span: 6,
    hasPipeline: false,
    items: [
      { name: 'Agile & Scrum', tier: 'PROFESSIONAL' },
      { name: 'Change Management', tier: 'CERTIFIED' },
      { name: 'Project Lifecycle', tier: 'PROFESSIONAL' },
      { name: 'Problem-Solving', tier: 'CORE' },
      { name: 'Communication', tier: 'ENGLISH B1' },
      { name: 'Teamwork', tier: 'CORE' },
    ],
  },
];

export const JOURNEY_MILESTONES = [
  {
    id: 'ssc',
    dialLabel: '2020',
    period: '2018 – 2020',
    kind: 'EDUCATION',
    badge: 'COMPLETED',
    badgeType: 'default',
    title: 'Secondary School Certificate (SSC)',
    org: 'Guntur Oxford EM School · Guntur, India · CGPA: 10.0 / 10',
    description:
      'Completed secondary education with a perfect 10.0 CGPA, establishing a strong academic foundation in mathematics and science.',
  },
  {
    id: 'intermediate',
    dialLabel: '2022',
    period: '2020 – 2022',
    kind: 'EDUCATION',
    badge: 'COMPLETED',
    badgeType: 'default',
    title: 'Intermediate Education',
    org: 'Sri Chaitanya Junior College · Guntur, India · CGPA: 7.5 / 10',
    description:
      'Graduated from junior college with a 7.5 CGPA while preparing for undergraduate engineering in computer science.',
  },
  {
    id: 'networking-2024',
    dialLabel: '2024',
    period: 'May – Sep 2024',
    kind: 'INTERNSHIPS',
    badge: 'COMPLETED',
    badgeType: 'default',
    title: 'Cisco & Juniper Networking Virtual Internships',
    org: 'Cisco Networking Academy (May–Jul 2024) · Juniper Networks (Jul–Sep 2024)',
    description:
      'Completed dual networking virtual cohorts covering Packet Tracer network simulation, troubleshooting, and network device configuration & management.',
  },
  {
    id: 'cloud-2025',
    dialLabel: '2025',
    period: 'May – Jul 2025',
    kind: 'INTERNSHIPS',
    badge: 'COMPLETED',
    badgeType: 'default',
    title: 'AI Azure Intern (Microsoft) & ServiceNow Cohort 2',
    org: 'Microsoft AI Azure Intern (May–Jun 2025) · ServiceNow Cohort 2 (Jun–Jul 2025)',
    description:
      'Completed a 4-week Microsoft internship focused on Azure Cloud, AI services, AI workflows, cloud deployment, and intelligent cloud solutions, followed by ServiceNow ITSM Cohort 2.',
  },
  {
    id: 'gaintpro',
    dialLabel: '2026',
    period: 'Jul 2026 – Present',
    kind: 'CURRENT ROLE',
    badge: 'CURRENT ROLE',
    badgeType: 'dark',
    title: 'Associate Software Engineer – Intern',
    org: 'Gaint Pro Software Technologies · WordPress · HTML · CSS',
    description:
      'Developing and customizing agent-based real estate websites using WordPress, HTML, and CSS while contributing to responsive layouts and project requirements.',
  },
  {
    id: 'btech',
    dialLabel: '2027',
    period: 'Aug 2023 – Jun 2027',
    kind: 'B.TECH CSE',
    badge: 'EXPECTED 2027',
    badgeType: 'blue',
    title: 'B.Tech in Computer Science & Engineering',
    org: 'KL Deemed to be University · CGPA: 8.5 / 10',
    description:
      'Final-year Computer Science & Engineering undergraduate combining strong academics (8.5 CGPA) with full-time software engineering readiness.',
  },
];

// Duplicate "Cisco Networking Academy Networking Essentials" merged into one entry (#03) as requested
export const CERTIFICATIONS = [
  {
    index: '01',
    title: 'SAP Joule Studio',
    subtitle: 'Issued on Dec 21, 2026 · Expires on Dec 22, 2027',
    date: 'DEC 2026',
    status: 'VERIFIED',
    certificateUrl:
      'https://drive.google.com/file/d/16zRoQZh_-WXVu1T3EqPNjkskYrBKhLzR/view?usp=sharing',
  },
  {
    index: '02',
    title: 'ServiceNow Certified System Administrator (CSA)',
    subtitle: 'ServiceNow Platform Administration, ITSM & Change Management',
    date: 'FEB 2026',
    status: 'VERIFIED',
    certificateUrl:
      'https://drive.google.com/file/d/1aH-RDGLmaW5mv7JoF2PJKPYZUc71wlsk/view',
  },
  {
    index: '03',
    title: 'Microsoft Certified: Azure Fundamentals',
    subtitle: 'Core Azure Cloud Services, Architecture & Governance',
    date: 'JUN 2025',
    status: 'VERIFIED',
    certificateUrl:
      'https://drive.google.com/file/d/1VjKaqFwobfqHdq7uCVldf6L4CkDGkV2b/view',
  },
  {
    index: '04',
    title: 'Microsoft – AI Azure Internship Certificate',
    subtitle:
      '4-week internship on Azure Cloud, AI services, AI workflows, cloud deployment & intelligent cloud solutions',
    date: 'MAY – JUN 2025',
    status: 'VERIFIED',
    certificateUrl:
      'https://drive.google.com/file/d/1msR0GeTWhq2uwpbgykujSMvFfLeUMeoS/view?usp=sharing',
  },
  {
    index: '05',
    title: 'Cisco Networking Academy – Networking Essentials',
    subtitle: 'TCP/IP Fundamentals, IPv4/IPv6 Addressing, DHCP & LAN Switching',
    date: 'JUL 2024',
    status: 'VERIFIED',
    certificateUrl:
      'https://drive.google.com/file/d/1X1HBH82_BekHhxQZualIPFKgfNrCjURb/view',
  },
  {
    index: '06',
    title: 'Cisco Networking Academy – Introduction to Packet Tracer',
    subtitle: 'Network Topology Simulation, Configuration & Troubleshooting',
    date: 'JUL 2024',
    status: 'VERIFIED',
    certificateUrl:
      'https://drive.google.com/file/d/1GH5QO5_D85knuUMX1UdpKyn1i5YN1OER/view',
  },
  {
    index: '07',
    title: 'Cambridge English – Linguaskill General (CEFR B1)',
    subtitle: 'Verified Professional English Communication Proficiency',
    date: 'MAY 2024',
    status: 'VERIFIED',
    certificateUrl:
      'https://drive.google.com/file/d/1Gk6SJgP5b9JSQk_i_dfChJHhF7Cd6x1g/view',
  },
];

export const INTERNSHIPS_RESUME = [
  {
    org: 'Gaint Pro Software Technologies',
    role: 'Associate Software Engineer – Intern',
    period: 'Jul 2026 – Present',
    bullets: [
      'Develop and customize agent-based real estate websites using WordPress, HTML and CSS.',
      'Contribute to responsive website development and collaborate on project requirements.',
    ],
  },
  {
    org: 'ServiceNow Virtual Internship – Cohort 2',
    role: 'ServiceNow Platform & ITSM',
    period: 'Jun – Jul 2025',
    bullets: ['ServiceNow platform fundamentals and IT service management exposure.'],
  },
  {
    org: 'Microsoft',
    role: 'AI Azure Intern',
    period: 'May 2025 – Jun 2025',
    bullets: [
      'Completed a 4-week internship focused on Azure Cloud, AI services, and hands-on implementation of intelligent cloud solutions.',
      'Strengthened skills in AI workflows, cloud deployment, and Azure-based project building.',
    ],
  },
  {
    org: 'Juniper Networks Virtual Internship',
    role: 'Networking Infrastructure',
    period: 'Jul – Sep 2024',
    bullets: ['Network device configuration and management.'],
  },
  {
    org: 'Cisco Networking Virtual Internship',
    role: 'Packet Tracer & Simulation',
    period: 'May – Jul 2024',
    bullets: ['Network simulation, configuration and troubleshooting using Packet Tracer.'],
  },
];

export const EDUCATION_RESUME = [
  {
    school: 'KL Deemed to be University',
    degree: 'B.Tech, Computer Science & Engineering (CSE)',
    period: 'Aug 2023 – Jun 2027',
    score: 'CGPA: 8.5/10 (Expected graduation: 2027)',
    cgpaValue: '8.5',
    cgpaPct: '85%',
    status: 'EXPECTED 2027',
    detail:
      'Final-year Computer Science & Engineering undergraduate focusing on software development, cloud technologies, and cybersecurity.',
  },
  {
    school: 'Sri Chaitanya Junior College',
    degree: 'Intermediate',
    period: '2020 – 2022',
    score: 'CGPA: 7.5/10',
    cgpaValue: '7.5',
    cgpaPct: '75%',
    status: 'COMPLETED',
    detail:
      'Completed pre-university intermediate studies with a 7.5/10 CGPA and strong analytical foundations.',
  },
  {
    school: 'Guntur Oxford EM School',
    degree: 'SSC',
    period: '2018 – 2020',
    score: 'CGPA: 10.0/10',
    cgpaValue: '10.0',
    cgpaPct: '100%',
    status: 'COMPLETED',
    detail:
      'Graduated secondary school with a perfect 10.0/10 CGPA across core academic subjects.',
  },
];
