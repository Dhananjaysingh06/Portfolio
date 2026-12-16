export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  field: string;
  duration: string;
  scoreLabel: string;
  scoreValue: string;
  location: string;
  highlights: string[];
  current?: boolean;
}

export const EDUCATION: EducationEntry[] = [
  {
    id: "btech",
    degree: "Bachelor of Technology (B.Tech)",
    institution: "Narula Institute of Technology",
    field: "Computer Science and Engineering — Artificial Intelligence and Machine Learning",
    duration: "2023–2027 (Expected)",
    scoreLabel: "CGPA",
    scoreValue: "7.55",
    location: "Kolkata, West Bengal",
    current: true,
    highlights: [
      "Specialization in Artificial Intelligence, Machine Learning, Deep Learning, and NLP.",
      "Co-authored IEEE-format research paper on Graph-Based Deep Learning for Protein Structure Prediction.",
      "Active NCC Air Wing Cadet representing West Bengal & Sikkim Directorate at national camp.",
    ],
  },
  {
    id: "class-12",
    degree: "Intermediate — Class XII",
    institution: "Oxford Public School, Ranchi",
    field: "Physics, Chemistry and Mathematics (PCM)",
    duration: "2021–2023",
    scoreLabel: "Score",
    scoreValue: "75%",
    location: "Ranchi, Jharkhand",
    highlights: [
      "Built analytical foundation in calculus, linear algebra, mechanics, and computational problem solving.",
    ],
  },
  {
    id: "class-10",
    degree: "Matriculation — Class X",
    institution: "Oxford Public School, Ranchi",
    field: "Secondary School Curriculum",
    duration: "2020–2021",
    scoreLabel: "Score",
    scoreValue: "74.5%",
    location: "Ranchi, Jharkhand",
    highlights: [
      "Developed early interest in mathematics, science, and foundational computing.",
    ],
  },
];
