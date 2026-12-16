export interface ResearchMetric {
  id: string;
  value: number;
  decimals: number;
  suffix: string;
  label: string;
  detail: string;
}

export const RESEARCH_DATA = {
  title:
    "Graph-Based Deep Learning for Secondary and Tertiary Protein Structure Prediction",
  role: "Co-Author",
  year: "2026",
  format: "IEEE Format Manuscript",
  statusNote:
    "Manuscript prepared in IEEE format. Metrics below reflect results reported in the research paper and do not imply peer-reviewed publication or indexing.",
  description:
    "Research exploring graph-based deep learning approaches for predicting protein secondary and tertiary structures using Graph Neural Networks, edge-conditioned message passing, amino-acid features and Position-Specific Scoring Matrix profiles.",
  researchAreas: [
    "Graph Neural Networks",
    "Computational Biology",
    "Protein Structure Prediction",
    "Edge-Conditioned Message Passing",
    "Contact Map Prediction",
    "3D Coordinate Refinement",
    "Deep Learning",
  ],
  reportedMetrics: [
    {
      id: "q3-accuracy",
      value: 91.3,
      decimals: 1,
      suffix: "%",
      label: "Q3 Accuracy",
      detail: "Reported secondary structure 3-state accuracy in paper",
    },
    {
      id: "sov",
      value: 90.2,
      decimals: 1,
      suffix: "%",
      label: "SOV Score",
      detail: "Reported Segment Overlap score in paper",
    },
    {
      id: "rmsd",
      value: 2.4,
      decimals: 1,
      suffix: " Å",
      label: "Mean Cα RMSD",
      detail: "Reported backbone alpha-carbon root-mean-square deviation",
    },
  ] satisfies ResearchMetric[],
  /**
   * Replace with the uploaded IEEE manuscript PDF path, e.g.:
   * "/research/protein-structure-gnn-paper.pdf"
   */
  paperPdfPath: "/research/protein-structure-gnn-paper.pdf",
  paperAvailable: false,
} as const;
