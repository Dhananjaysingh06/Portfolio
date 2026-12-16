export type ProjectFilterTag =
  | "All Projects"
  | "Machine Learning"
  | "Deep Learning"
  | "NLP"
  | "Generative AI"
  | "Full Stack";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  filters: Exclude<ProjectFilterTag, "All Projects">[];
  statusBadge?: string;
  isExperimental?: boolean;
  description: string;
  longDescription: string;
  highlightsTitle: string;
  highlights: string[];
  techStack: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  imagePath: string;
  architectureSummary: string;
}

export const PROJECT_FILTERS: ProjectFilterTag[] = [
  "All Projects",
  "Machine Learning",
  "Deep Learning",
  "NLP",
  "Generative AI",
  "Full Stack",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "finsight-ai",
    title: "FinSight AI — Smart Money Management System",
    subtitle: "AI-Powered Personal Finance & Analytics Platform",
    categoryLabel: "Artificial Intelligence, Machine Learning & Full-Stack Development",
    filters: ["Machine Learning", "Full Stack"],
    statusBadge: "Live Demo Available",
    description:
      "An AI-powered financial management platform designed to help users track expenses, manage budgets, monitor savings and receive personalized financial insights through machine learning.",
    longDescription:
      "FinSight AI combines a responsive React.js and Tailwind CSS frontend with a FastAPI REST backend and normalized PostgreSQL schema. Scikit-learn supervised models power automated expense categorization, spending pattern prediction, and tailored budgeting recommendations.",
    highlightsTitle: "Key Features",
    highlights: [
      "AI-powered expense categorization.",
      "Spending pattern prediction.",
      "Budget and savings management.",
      "Personalized financial recommendations.",
      "Interactive financial dashboards.",
      "RESTful API architecture.",
      "PostgreSQL database integration.",
      "Responsive user interface.",
    ],
    techStack: [
      "React.js",
      "FastAPI",
      "PostgreSQL",
      "Python",
      "Scikit-learn",
      "Tailwind CSS",
      "REST APIs",
    ],
    githubUrl: "https://github.com/Dhananjaysingh06/FinSightAI",
    liveDemoUrl: "https://ai-smart-money-manag-0umi.bolt.host/",
    imagePath: "/images/projects/finsight-ai.svg",
    architectureSummary:
      "React.js + Tailwind UI → FastAPI REST Services → Scikit-learn ML Inference + PostgreSQL Persistence",
  },
  {
    id: "ai-text-summarizer",
    title: "AI Text Summarizer",
    subtitle: "Extractive NLP Summarization Pipeline",
    categoryLabel: "Natural Language Processing",
    filters: ["NLP"],
    description:
      "An NLP-powered extractive text summarization application that converts lengthy textual content into concise and meaningful summaries while preserving essential context.",
    longDescription:
      "Built with Python and NLTK inside an interactive Streamlit interface, this application processes long-form text through segmentation, tokenization, stop-word filtering, and frequency-based sentence scoring to surface high-signal summaries without altering factual phrasing.",
    highlightsTitle: "Key Features",
    highlights: [
      "Text preprocessing.",
      "Sentence segmentation.",
      "Tokenization.",
      "Stop-word removal.",
      "Sentence scoring and ranking.",
      "Extractive text summarization.",
      "Interactive Streamlit interface.",
    ],
    techStack: ["Python", "NLTK", "NLP", "Streamlit"],
    githubUrl: "https://github.com/Dhananjaysingh06/ai-text-summarizer",
    imagePath: "/images/projects/ai-text-summarizer.svg",
    architectureSummary:
      "Raw Text Input → NLTK Tokenization & Stop-word Filtering → Sentence Scoring → Streamlit Interactive Output",
  },
  {
    id: "handwritten-text-generation",
    title: "Handwritten Text Generation",
    subtitle: "Neural Generative Exploration in PyTorch",
    categoryLabel: "Deep Learning and Generative AI",
    filters: ["Deep Learning", "Generative AI"],
    statusBadge: "Experimental",
    isExperimental: true,
    description:
      "An experimental deep learning project exploring the generation of handwritten text images using neural-network-based generative approaches.",
    longDescription:
      "An ongoing experimental deep learning study investigating image-space synthesis of handwritten text using PyTorch. Focuses on dataset preprocessing, character/text encoding pipelines, and neural training experiments across GAN and transformer-inspired architectures.",
    highlightsTitle: "Technical Areas Explored",
    highlights: [
      "Generative Adversarial Networks.",
      "Transformer-based approaches.",
      "Image preprocessing.",
      "Text encoding.",
      "Neural network training.",
      "Synthetic dataset generation.",
    ],
    techStack: ["Python", "PyTorch", "GANs", "Deep Learning"],
    githubUrl: "https://github.com/Dhananjaysingh06/Handwritten_Text_Generation",
    imagePath: "/images/projects/handwritten-text-gen.svg",
    architectureSummary:
      "Text Encoding + Preprocessed Stroke/Image Tensors → PyTorch Generative Training Experiments",
  },
];
