export type SkillLevel = "practical" | "foundational" | "exploring";

export interface SkillItem {
  name: string;
  level: SkillLevel;
  logoKey?: string;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName:
    | "Code2"
    | "BrainCircuit"
    | "Network"
    | "MessageSquareText"
    | "Sparkles"
    | "GitBranch"
    | "Globe"
    | "Boxes"
    | "Database"
    | "Cpu";
  accent: "blue" | "cyan" | "violet";
  spanClass?: string;
  summary: string;
  highlightBadge?: string;
  items: SkillItem[];
}

export const SKILL_LEVEL_META: Record<
  SkillLevel,
  { label: string; description: string; badgeClass: string }
> = {
  practical: {
    label: "Practical Experience",
    description: "Applied in projects, coursework implementations, or research pipelines.",
    badgeClass:
      "border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
  },
  foundational: {
    label: "Foundational Knowledge",
    description: "Core academic understanding and active algorithmic/conceptual practice.",
    badgeClass:
      "border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300",
  },
  exploring: {
    label: "Currently Exploring",
    description: "Ongoing self-directed study, experimentation, and prototype learning.",
    badgeClass:
      "border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300",
  },
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming-languages",
    title: "Programming Languages",
    subtitle: "Core engineering & algorithmic languages",
    iconName: "Code2",
    accent: "blue",
    spanClass: "lg:col-span-4",
    summary:
      "Primary languages used across AI/ML pipelines, backend services, database querying, and Java-based algorithmic problem solving.",
    items: [
      { name: "Java", level: "practical", logoKey: "java", note: "Primary DSA & OOP language" },
      { name: "Python", level: "practical", logoKey: "python", note: "ML, DL, NLP & FastAPI" },
      { name: "SQL", level: "practical", logoKey: "sql", note: "Relational queries & schema design" },
      { name: "JavaScript", level: "practical", logoKey: "javascript", note: "Frontend & React apps" },
      { name: "C", level: "foundational", logoKey: "c", note: "Systems & memory fundamentals" },
    ],
  },
  {
    id: "ai-ml",
    title: "Artificial Intelligence & Machine Learning",
    subtitle: "Classical ML, ensembles & evaluation",
    iconName: "BrainCircuit",
    accent: "cyan",
    spanClass: "lg:col-span-4",
    summary:
      "End-to-end supervised and unsupervised workflows including feature engineering, ensemble modeling, and systematic hyperparameter tuning.",
    items: [
      { name: "Supervised Learning", level: "practical" },
      { name: "Unsupervised Learning", level: "foundational" },
      { name: "Regression", level: "practical" },
      { name: "Classification", level: "practical" },
      { name: "Clustering", level: "foundational" },
      { name: "Decision Trees", level: "practical" },
      { name: "Random Forest", level: "practical" },
      { name: "Extra Trees", level: "practical" },
      { name: "Ensemble Learning", level: "practical" },
      { name: "Feature Engineering", level: "practical" },
      { name: "Model Evaluation", level: "practical" },
      { name: "Hyperparameter Tuning", level: "practical" },
    ],
  },
  {
    id: "deep-learning",
    title: "Deep Learning",
    subtitle: "Neural architectures & optimization",
    iconName: "Network",
    accent: "violet",
    spanClass: "lg:col-span-4",
    summary:
      "Neural network architectures spanning foundational feed-forward networks, CNNs, sequence models, and graph-based deep learning research.",
    items: [
      { name: "Artificial Neural Networks (ANN)", level: "practical" },
      { name: "Convolutional Neural Networks (CNN)", level: "foundational" },
      { name: "Recurrent Neural Networks (RNN)", level: "foundational" },
      { name: "Long Short-Term Memory (LSTM)", level: "foundational" },
      { name: "Graph Neural Networks (GNN)", level: "practical" },
      { name: "Generative Adversarial Networks (GAN)", level: "exploring" },
      { name: "Backpropagation", level: "foundational" },
      { name: "Activation Functions", level: "foundational" },
      { name: "Optimization Algorithms", level: "foundational" },
    ],
  },
  {
    id: "nlp",
    title: "Natural Language Processing",
    subtitle: "Text pipelines, embeddings & attention",
    iconName: "MessageSquareText",
    accent: "cyan",
    spanClass: "lg:col-span-4",
    summary:
      "Practical NLP text preprocessing, extractive summarization with NLTK, vector representations, and sequence attention concepts.",
    items: [
      { name: "Text Preprocessing", level: "practical" },
      { name: "Tokenization", level: "practical" },
      { name: "Stop-word Removal", level: "practical" },
      { name: "Stemming and Lemmatization", level: "practical" },
      { name: "TF-IDF", level: "practical" },
      { name: "Text Summarization", level: "practical" },
      { name: "Word Embeddings", level: "foundational" },
      { name: "Attention Mechanisms", level: "foundational" },
    ],
  },
  {
    id: "generative-ai",
    title: "Generative AI & Emerging Technologies",
    subtitle: "Ongoing exploration & prototype research",
    iconName: "Sparkles",
    accent: "violet",
    spanClass: "lg:col-span-4",
    highlightBadge: "Ongoing Exploration",
    summary:
      "Active study and experimental exploration of modern generative architectures, retrieval workflows, and agentic patterns.",
    items: [
      { name: "Generative AI", level: "exploring" },
      { name: "Large Language Models (LLMs)", level: "exploring" },
      { name: "Transformer Architecture", level: "foundational" },
      { name: "Prompt Engineering", level: "exploring" },
      { name: "Generative Adversarial Networks", level: "exploring" },
      { name: "Retrieval-Augmented Generation (RAG)", level: "exploring" },
      { name: "Diffusion Models", level: "exploring" },
      { name: "AI Agents", level: "exploring" },
    ],
  },
  {
    id: "dsa",
    title: "Data Structures & Algorithms",
    subtitle: "Primary DSA Language: Java",
    iconName: "GitBranch",
    accent: "blue",
    spanClass: "lg:col-span-4",
    highlightBadge: "Primary: Java",
    summary:
      "Structured problem-solving in Java emphasizing clean invariants, time/space complexity trade-offs, and continued practice in advanced paradigms.",
    items: [
      { name: "Arrays and Strings", level: "practical", logoKey: "java" },
      { name: "Linked Lists", level: "practical" },
      { name: "Stacks and Queues", level: "practical" },
      { name: "HashMap and HashSet", level: "practical" },
      { name: "Recursion", level: "practical" },
      { name: "Backtracking", level: "foundational" },
      { name: "Trees and Binary Search Trees", level: "foundational" },
      { name: "Searching and Sorting", level: "practical" },
      { name: "Two-Pointer Technique", level: "practical" },
      { name: "Sliding Window", level: "practical" },
      { name: "Time and Space Complexity", level: "practical" },
      { name: "Graph Algorithms", level: "exploring", note: "Continued practice" },
      { name: "Greedy Algorithms", level: "exploring", note: "Continued practice" },
      { name: "Dynamic Programming", level: "exploring", note: "Continued practice" },
    ],
  },
  {
    id: "fullstack",
    title: "Full-Stack Development",
    subtitle: "Frontend interfaces & RESTful backends",
    iconName: "Globe",
    accent: "blue",
    spanClass: "lg:col-span-4",
    summary:
      "Building responsive web interfaces with React and Tailwind CSS backed by FastAPI REST services.",
    items: [
      { name: "HTML5", level: "practical", logoKey: "html5" },
      { name: "CSS3", level: "practical", logoKey: "css3" },
      { name: "JavaScript", level: "practical", logoKey: "javascript" },
      { name: "React.js", level: "practical", logoKey: "react" },
      { name: "Tailwind CSS", level: "practical", logoKey: "tailwind" },
      { name: "FastAPI", level: "practical", logoKey: "fastapi" },
      { name: "RESTful APIs", level: "practical" },
    ],
  },
  {
    id: "libraries",
    title: "Libraries & Frameworks",
    subtitle: "Python data, ML, NLP & UI ecosystem",
    iconName: "Boxes",
    accent: "cyan",
    spanClass: "lg:col-span-4",
    summary:
      "Scientific computing, supervised learning, NLP pipelines, deep learning experimentation, and rapid ML web apps.",
    items: [
      { name: "Scikit-learn", level: "practical", logoKey: "scikitlearn" },
      { name: "NLTK", level: "practical", logoKey: "python" },
      { name: "Streamlit", level: "practical", logoKey: "streamlit" },
      { name: "NumPy", level: "practical", logoKey: "numpy" },
      { name: "PyTorch", level: "foundational", logoKey: "pytorch" },
    ],
  },
  {
    id: "databases-tools",
    title: "Databases & Developer Tools",
    subtitle: "Persistence, version control & IDEs",
    iconName: "Database",
    accent: "violet",
    spanClass: "lg:col-span-4",
    summary:
      "Relational schema design, SQL querying, Git workflows, and daily engineering environments.",
    items: [
      { name: "MySQL", level: "practical", logoKey: "mysql" },
      { name: "PostgreSQL", level: "practical", logoKey: "postgresql" },
      { name: "Git", level: "practical", logoKey: "git" },
      { name: "GitHub", level: "practical", logoKey: "github" },
      { name: "Visual Studio Code", level: "practical", logoKey: "vscode" },
      { name: "IntelliJ IDEA", level: "practical", logoKey: "intellij" },
    ],
  },
  {
    id: "cs-fundamentals",
    title: "Computer Science Fundamentals",
    subtitle: "Core systems & engineering theory",
    iconName: "Cpu",
    accent: "blue",
    spanClass: "lg:col-span-12",
    summary:
      "Academic grounding in object-oriented design, operating systems, relational databases, networking, and cybersecurity basics.",
    items: [
      { name: "Object-Oriented Programming", level: "practical" },
      { name: "Operating Systems", level: "foundational" },
      { name: "Database Management Systems", level: "practical" },
      { name: "Computer Networks", level: "foundational" },
      { name: "Cybersecurity Fundamentals", level: "foundational" },
    ],
  },
];
