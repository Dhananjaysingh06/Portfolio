export interface AboutHighlight {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName:
    | "GraduationCap"
    | "Calendar"
    | "Microscope"
    | "Layers"
    | "Code2"
    | "Shield";
}

export const PROFILE = {
  brand: "DKS",
  fullName: "Dhananjay Kumar Singh",
  shortName: "Dhananjay Singh",
  professionalTitle: "AI/ML Engineer | Software Developer",
  specialization: "Artificial Intelligence and Machine Learning",
  educationSummary: "B.Tech in Computer Science and Engineering (AI & ML)",
  institution: "Narula Institute of Technology",
  graduationYear: "2027",
  cgpa: "7.55",
  email: "dhananjayksingh2016@gmail.com",
  githubUsername: "Dhananjaysingh06",
  githubUrl: "https://github.com/Dhananjaysingh06",
  linkedinUrl: "https://www.linkedin.com/in/dhananjay-singh-dks-9094782a8/",
  resumePath: "/resume/Dhananjay_Kumar_Singh_Resume.pdf",
  profileImagePath: "/images/profile.jpg",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://dhananjay-singh.vercel.app",
  tagline:
    "Transforming Data into Intelligence, Algorithms into Solutions, and Ideas into Impact.",
  heroIntro:
    "I am a final-year Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning, passionate about building intelligent systems, solving complex computational problems and developing impactful software solutions.",
  typingRoles: [
    "AI/ML Engineer",
    "Software Developer",
    "Java & DSA Enthusiast",
    "Deep Learning Explorer",
    "Generative AI Enthusiast",
    "NLP Developer",
  ],
  aboutParagraphs: [
    "I am Dhananjay Kumar Singh, a final-year B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Narula Institute of Technology.",
    "My technical interests revolve around Machine Learning, Deep Learning, Natural Language Processing, Generative AI, Graph Neural Networks and Software Engineering. I enjoy developing intelligent applications that combine data-driven decision-making with efficient software architecture.",
    "Alongside AI development, I actively strengthen my problem-solving abilities through Data Structures and Algorithms in Java, focusing on algorithmic efficiency, optimization and scalable solutions.",
    "My experience includes developing full-stack AI applications, working on graph-based deep learning research for protein structure prediction and participating in national-level NCC activities that have strengthened my discipline, teamwork and leadership abilities.",
    "I am committed to continuous learning and building technology that solves meaningful real-world problems.",
  ],
  aboutHighlights: [
    {
      id: "btech",
      title: "B.Tech CSE (AI & ML)",
      subtitle: "Narula Institute of Technology",
      description: "Core specialization in Artificial Intelligence, Machine Learning, and Computer Science.",
      iconName: "GraduationCap",
    },
    {
      id: "batch",
      title: "2027 Graduating Batch",
      subtitle: "CGPA: 7.55",
      description: "Final-year undergraduate focused on engineering rigor and applied AI systems.",
      iconName: "Calendar",
    },
    {
      id: "research",
      title: "AI/ML Research",
      subtitle: "GNN & Computational Biology",
      description: "Co-authored IEEE-format research on graph-based protein structure prediction.",
      iconName: "Microscope",
    },
    {
      id: "fullstack",
      title: "Full-Stack Development",
      subtitle: "React.js, FastAPI & PostgreSQL",
      description: "End-to-end engineering combining clean UI architecture with scalable REST APIs.",
      iconName: "Layers",
    },
    {
      id: "java-dsa",
      title: "Java Problem Solving",
      subtitle: "150 Days of Coding",
      description: "Consistent practice in Data Structures, Algorithms, and complexity optimization.",
      iconName: "Code2",
    },
    {
      id: "ncc",
      title: "National-Level NCC Participation",
      subtitle: "Air Wing · AIVSC 2026",
      description: "Represented West Bengal & Sikkim Directorate at Air Force Station, Tambaram.",
      iconName: "Shield",
    },
  ] satisfies AboutHighlight[],
  contactHeading: "Let's Build Something Intelligent Together.",
  contactMessage:
    "I am open to Software Development, AI/ML Engineering, research collaborations, internships and full-time opportunities. Feel free to connect with me to discuss technology, innovative ideas or potential collaborations.",
  footerTitle: "Dhananjay Kumar Singh — AI/ML & Software Development",
  footerTagline: "Powered by Curiosity. Driven by Discipline. Built with Code.",
} as const;
