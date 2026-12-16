# Public Assets Guide

Replace any placeholder assets below with your verified files and toggle the corresponding `hasUploadedAsset` / `hasImage` / `paperAvailable` flag in `src/data/`:

- Profile Photo: `public/images/profile.jpg` (Already populated)
- Resume PDF: `public/resume/Dhananjay_Kumar_Singh_Resume.pdf` (Already populated)
- Research Paper PDF: `public/research/protein-structure-gnn-paper.pdf` -> update `paperAvailable: true` in `src/data/research.ts`
- Certificates:
  - `public/certificates/generative-ai-training.png` or `.pdf`
  - `public/certificates/basic-cyber-security.png` or `.pdf`
  - `public/certificates/java-crio.png` or `.pdf`
  -> update `hasUploadedAsset: true` in `src/data/certifications.ts`
- NCC & Achievement Photographs:
  - `public/images/ncc/aivsc-2026.jpg`
  - `public/images/ncc/medical-attachment.jpg`
  - `public/images/ncc/air-wing-drills.jpg`
  - `public/images/ncc/camp-certificate.jpg`
  -> update `hasImage: true` in `src/data/achievements.ts`
