"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Eye, FileBadge2, X } from "lucide-react";
import { CERTIFICATIONS, type CertificateItem } from "@/data/certifications";
import { SectionHeading } from "./SectionHeading";

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="certifications" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials & Training"
          title="Verified"
          highlight="Certifications"
          subtitle="Structured training across Generative AI, Cybersecurity fundamentals, and Core Java programming—with interactive preview support."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="glass-panel glass-panel-hover flex flex-col justify-between rounded-3xl p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-500">
                    <Award className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono text-[11px] text-blue-600 dark:text-cyan-300">
                    {cert.category}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {cert.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-cyan-600 dark:text-cyan-400">
                  Issued by {cert.issuer}
                </p>
                {cert.durationOrScope && (
                  <p className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {cert.durationOrScope}
                  </p>
                )}
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {cert.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-200/70 pt-4 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600/90 to-cyan-500/90 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:brightness-110"
                >
                  <Eye className="h-4 w-4" />
                  Preview Certificate
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
            onClick={() => setSelectedCert(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-2xl rounded-3xl border border-cyan-500/30 bg-white p-6 shadow-2xl dark:bg-[#080d1c] sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/70 text-slate-600 hover:border-cyan-400 hover:text-cyan-400 dark:border-slate-700 dark:text-slate-300"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                <FileBadge2 className="h-4 w-4" />
                Certificate Preview
              </div>
              <h3
                id="cert-modal-title"
                className="mt-2 pr-10 font-display text-xl font-bold text-slate-900 dark:text-white sm:text-2xl"
              >
                {selectedCert.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                Issued by {selectedCert.issuer}
              </p>

              {selectedCert.hasUploadedAsset ? (
                <div className="mt-5 space-y-4">
                  <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-950 dark:border-slate-800 sm:h-80">
                    <Image
                      src={selectedCert.imagePath}
                      alt={selectedCert.title}
                      fill
                      sizes="640px"
                      className="object-contain"
                    />
                  </div>
                  <a
                    href={selectedCert.pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white"
                  >
                    Open Certificate PDF
                  </a>
                </div>
              ) : (
                <div className="mt-6 rounded-2xl border border-dashed border-cyan-500/35 bg-slate-100/70 p-6 dark:bg-slate-900/60">
                  <p className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    Certificate Asset Placeholder
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Add your scanned certificate image at{" "}
                    <code className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">
                      public{selectedCert.imagePath}
                    </code>{" "}
                    or PDF at{" "}
                    <code className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">
                      public{selectedCert.pdfPath}
                    </code>{" "}
                    and set{" "}
                    <code className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">
                      hasUploadedAsset: true
                    </code>{" "}
                    in{" "}
                    <code className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">
                      src/data/certifications.ts
                    </code>
                    .
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
