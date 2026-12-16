import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Preloader } from "@/components/Preloader";
import { CustomCursor } from "@/components/CustomCursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { GsapEffects } from "@/components/GsapEffects";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: `${PROFILE.fullName} | ${PROFILE.professionalTitle}`,
  description:
    "Portfolio of Dhananjay Kumar Singh — B.Tech CSE (AI & ML) student, AI/ML Engineer, Full-Stack Developer, GNN Researcher, and Java DSA enthusiast.",
  keywords: [
    "Dhananjay Kumar Singh",
    "AI ML Engineer",
    "Software Developer",
    "Machine Learning Portfolio",
    "Deep Learning",
    "Graph Neural Networks",
    "FastAPI",
    "React.js",
    "Java DSA",
    "Narula Institute of Technology",
  ],
  authors: [{ name: PROFILE.fullName, url: PROFILE.githubUrl }],
  openGraph: {
    type: "website",
    title: `${PROFILE.fullName} | ${PROFILE.professionalTitle}`,
    description: PROFILE.tagline,
    url: PROFILE.siteUrl,
    siteName: `${PROFILE.brand} — ${PROFILE.fullName}`,
    images: [
      {
        url: PROFILE.profileImagePath,
        width: 800,
        height: 800,
        alt: PROFILE.fullName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.fullName} | ${PROFILE.professionalTitle}`,
    description: PROFILE.tagline,
    images: [PROFILE.profileImagePath],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.fullName,
    jobTitle: PROFILE.professionalTitle,
    url: PROFILE.siteUrl,
    email: `mailto:${PROFILE.email}`,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: PROFILE.institution,
    },
    sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl],
    knowsAbout: [
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "Natural Language Processing",
      "Graph Neural Networks",
      "Java",
      "Python",
      "React.js",
      "FastAPI",
    ],
  };

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="font-sans antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-xl focus:bg-cyan-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
          >
            Skip to main content
          </a>
          <Preloader />
          <CustomCursor />
          <ScrollProgress />
          <GsapEffects />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
