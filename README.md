<<<<<<< HEAD
# Dhananjay Kumar Singh — AI/ML Engineer & Software Developer Portfolio

A production-ready, interactive personal portfolio website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Three.js**, **GSAP**, and **Lucide React**.

## Features

- **Interactive 3D Visualizations**: Custom WebGL neural network topology with animated signal pulses in the hero section and an educational 3D protein backbone structure in the research section.
- **Futuristic Glassmorphism & Theme Support**: Midnight-blue & deep obsidian dark theme with electric blue/cyan/violet accents, light mode toggle, custom desktop cursor, and `prefers-reduced-motion` support.
- **Centralized Configuration**: Update personal info, skills, projects, research metadata, DSA challenge progress, education, certifications, and NCC gallery assets directly inside `src/data/`.
- **Live GitHub Dashboard**: Fetches real public profile, repository, and language distribution data from the GitHub REST API with loading states and graceful fallbacks.
- **Zero Paid Services Required**: Deployable directly on Vercel with zero paid APIs.

## Project Structure

```text
├── public/
│   ├── images/
│   │   ├── profile.jpg
│   │   ├── projects/          # Project preview visuals
│   │   └── ncc/               # Replaceable NCC photo placeholders
│   ├── certificates/          # Replaceable certificate images/PDFs
│   ├── research/              # Research paper PDF slot
│   ├── resume/                # Resume PDF for direct download
│   └── ASSETS_GUIDE.md
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── icon.svg           # Custom DKS favicon
│   │   ├── layout.tsx         # SEO metadata, fonts, JSON-LD Person schema
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── three/             # Three.js NeuralNetworkCanvas & ProteinStructureCanvas
│   │   └── ...                # Navbar, Hero, About, Skills, Projects, Research, Coding, GitHub, Education, Certifications, Achievements, Contact, Footer
│   ├── data/                  # Centralized portfolio configuration files
│   └── lib/
└── package.json
```

## Local Installation

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Typecheck and build for production
npm run typecheck
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Updating Replaceable Assets & Config

1. **LeetCode URL & 150-Day Coding Tracker**: Edit `src/data/coding.ts`.
2. **Research Paper PDF**: Place your PDF at `public/research/protein-structure-gnn-paper.pdf` and set `paperAvailable: true` in `src/data/research.ts`.
3. **Certificates**: Place certificate images/PDFs in `public/certificates/` and set `hasUploadedAsset: true` in `src/data/certifications.ts`.
4. **NCC & Achievement Photos**: Place photos in `public/images/ncc/` and set `hasImage: true` in `src/data/achievements.ts`.
5. **Optional Contact Form Endpoint**: Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_CONTACT_ENDPOINT` if you connect Formspree or Web3Forms; otherwise the validated form opens a pre-filled `mailto:` draft.

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default Next.js build settings (`npm run build`).
4. Optionally set `NEXT_PUBLIC_SITE_URL` in Vercel Environment Variables to your production domain for `sitemap.xml` and Open Graph URLs.
5. Click **Deploy**.
=======
# Portfolio
My Portfolio
>>>>>>> b47bf581cdb00f3b3bdae45b66a7362d2840b15e
