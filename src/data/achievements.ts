export interface AchievementItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  location?: string;
  description: string;
}

export interface GalleryPlaceholderItem {
  id: string;
  title: string;
  category: "NCC Camp" | "Certificate" | "Activity";
  caption: string;
  /**
   * Replace with actual photo path in /public/images/ncc/ and set hasImage: true
   */
  imagePath: string;
  hasImage: boolean;
}

export const LEADERSHIP_TRAITS = [
  "Leadership",
  "Teamwork",
  "Discipline",
  "Responsibility",
  "Communication",
  "Decision-making",
] as const;

export const NCC_ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "aivsc-2026",
    title: "All India Vayu Sainik Camp — AIVSC 2026",
    subtitle: "National-Level NCC Air Wing Representation",
    badge: "National Camp · 2026",
    location: "Air Force Station, Tambaram, Chennai",
    description:
      "Represented the West Bengal and Sikkim Directorate at the national-level NCC camp held at Air Force Station, Tambaram, Chennai.",
  },
  {
    id: "medical-attachment",
    title: "National Medical Attachment Camp",
    subtitle: "NCC Cadet Training & Emergency Preparedness",
    badge: "National Camp",
    description:
      "Participated in training focused on first aid, emergency response and healthcare awareness.",
  },
  {
    id: "ncc-air-wing",
    title: "National Cadet Corps — Air Wing",
    subtitle: "Camps, Drills & Cadet Leadership",
    badge: "NCC Air Wing",
    description:
      "Active participation in NCC camps, structured drills, and leadership activities that build resilience, accountability, and mission-focused teamwork.",
  },
];

export const ACHIEVEMENT_GALLERY: GalleryPlaceholderItem[] = [
  {
    id: "gallery-aivsc",
    title: "AIVSC 2026 — Air Force Station, Tambaram",
    category: "NCC Camp",
    caption: "Placeholder for All India Vayu Sainik Camp 2026 photograph.",
    imagePath: "/images/ncc/aivsc-2026.jpg",
    hasImage: false,
  },
  {
    id: "gallery-medical",
    title: "National Medical Attachment Camp",
    category: "NCC Camp",
    caption: "Placeholder for first aid & emergency response training photograph.",
    imagePath: "/images/ncc/medical-attachment.jpg",
    hasImage: false,
  },
  {
    id: "gallery-drill",
    title: "NCC Air Wing Drills & Parade",
    category: "Activity",
    caption: "Placeholder for Air Wing parade and team leadership activity photo.",
    imagePath: "/images/ncc/air-wing-drills.jpg",
    hasImage: false,
  },
  {
    id: "gallery-cert",
    title: "Camp Commendations & Certificates",
    category: "Certificate",
    caption: "Placeholder for NCC camp certificate / participation documentation.",
    imagePath: "/images/ncc/camp-certificate.jpg",
    hasImage: false,
  },
];
