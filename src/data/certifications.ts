export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  durationOrScope?: string;
  category: string;
  summary: string;
  /**
   * Replace with actual uploaded certificate image or PDF in /public/certificates/
   */
  imagePath: string;
  pdfPath: string;
  hasUploadedAsset: boolean;
}

export const CERTIFICATIONS: CertificateItem[] = [
  {
    id: "generative-ai-ardent",
    title: "Generative AI Training — 30 Hours",
    issuer: "Ardent Computech Pvt. Ltd.",
    durationOrScope: "30 Hours Intensive Training",
    category: "Generative AI",
    summary:
      "Structured 30-hour training program introducing generative AI concepts, prompt design, and foundational workflows.",
    imagePath: "/certificates/generative-ai-training.png",
    pdfPath: "/certificates/generative-ai-training.pdf",
    hasUploadedAsset: false,
  },
  {
    id: "cyber-security-nielit-ncc",
    title: "Basic Cyber Security Course",
    issuer: "NIELIT and NCC",
    durationOrScope: "Joint Certification Program",
    category: "Cybersecurity",
    summary:
      "Foundational cybersecurity awareness and digital safety curriculum conducted jointly by NIELIT and the National Cadet Corps.",
    imagePath: "/certificates/basic-cyber-security.png",
    pdfPath: "/certificates/basic-cyber-security.pdf",
    hasUploadedAsset: false,
  },
  {
    id: "java-crio",
    title: "Java Programming Course for Beginners",
    issuer: "Crio.Do",
    durationOrScope: "Core Java & OOP Foundations",
    category: "Java Programming",
    summary:
      "Hands-on Java fundamentals covering syntax, object-oriented programming principles, and structured problem solving.",
    imagePath: "/certificates/java-crio.png",
    pdfPath: "/certificates/java-crio.pdf",
    hasUploadedAsset: false,
  },
];
