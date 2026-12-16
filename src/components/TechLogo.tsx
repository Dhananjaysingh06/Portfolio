"use client";

import React from "react";

interface TechLogoProps {
  logoKey?: string;
  className?: string;
}

export function TechLogo({ logoKey, className = "h-4 w-4" }: TechLogoProps) {
  switch (logoKey) {
    case "java":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M8.5 17.5c3.5 1 7.5.5 8.5-.8M7.5 14.5c3 .8 6.8.5 7.8-.5M10.5 11.5c1.8.5 4.2.3 5-.4"
            stroke="#f97316"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M12.5 3.5c1 1.5-1.5 2.5-.5 4 1-1.2 2.2-2.2 1.5-3.5M9.5 4.5c.8 1.2-1 2-.3 3.2"
            stroke="#38bdf8"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M6 19.5c3.8 1.4 9.5 1.2 12-.4"
            stroke="#ef4444"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 3c-3.3 0-3.5 1.4-3.5 3v2h7v1H6.5C4.6 9 3 10.4 3 12.5s1.6 3.5 3.5 3.5H8v-2c0-1.6 1.3-3 3-3h4c1.4 0 2.5-1.1 2.5-2.5V6c0-1.6-1.5-3-5.5-3Z"
            fill="#3b82f6"
          />
          <path
            d="M12 21c3.3 0 3.5-1.4 3.5-3v-2h-7v-1h9c1.9 0 3.5-1.4 3.5-3.5S19.4 8 17.5 8H16v2c0 1.6-1.3 3-3 3H9c-1.4 0-2.5 1.1-2.5 2.5V18c0 1.6 1.5 3 5.5 3Z"
            fill="#facc15"
          />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" fill="#facc15" />
          <path
            d="M10.5 12.5v4.2c0 1.1-.6 1.8-1.6 1.8-.6 0-1.1-.2-1.4-.6M13.8 17.4c.4.6 1.1 1.1 2.1 1.1 1.1 0 1.9-.6 1.9-1.5 0-1-.7-1.4-1.8-1.8l-.6-.2c-.8-.3-1.3-.7-1.3-1.4 0-.8.7-1.4 1.7-1.4.8 0 1.4.3 1.8.9"
            stroke="#0f172a"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "c":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z"
            fill="#2563eb"
          />
          <path
            d="M15.2 9.4a4.2 4.2 0 1 0 0 5.2"
            stroke="#ffffff"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case "sql":
    case "postgresql":
    case "mysql":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" stroke="#38bdf8" strokeWidth="1.8" />
          <path
            d="M5 6.5v11c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-11"
            stroke="#38bdf8"
            strokeWidth="1.8"
          />
          <path
            d="M5 12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8"
            stroke="#818cf8"
            strokeWidth="1.6"
          />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#06b6d4" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#06b6d4" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(60 12 12)"
            stroke="#06b6d4"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(120 12 12)"
            stroke="#06b6d4"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 6c-2.7 0-4.4 1.3-5 4 1-.9 2.1-1.3 3.4-1 1 .2 1.7.9 2.4 1.7 1.1 1.1 2.3 2.3 4.7 2.3 2.7 0 4.4-1.3 5-4-1 .9-2.1 1.3-3.4 1-1-.2-1.7-.9-2.4-1.7C15.6 7.2 14.4 6 12 6Zm-5 6c-2.7 0-4.4 1.3-5 4 1-.9 2.1-1.3 3.4-1 1 .2 1.7.9 2.4 1.7 1.1 1.1 2.3 2.3 4.7 2.3 2.7 0 4.4-1.3 5-4-1 .9-2.1 1.3-3.4 1-1-.2-1.7-.9-2.4-1.7C10.6 13.2 9.4 12 7 12Z"
            fill="#06b6d4"
          />
        </svg>
      );
    case "fastapi":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="#10b981" />
          <path d="M13 6.5 8.5 13h3.5l-1 4.5 4.5-6.5H12l1-4.5Z" fill="#ffffff" />
        </svg>
      );
    case "pytorch":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M16.2 7.8a6 6 0 1 1-8.4 0l3.7-3.7 1.4 1.4-3.7 3.7a4 4 0 1 0 5.6 0l1.4-1.4Z"
            fill="#ee4c2c"
          />
          <circle cx="15.2" cy="6.2" r="1.2" fill="#ee4c2c" />
        </svg>
      );
    case "scikitlearn":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="9.5" cy="12" r="6" fill="#f97316" fillOpacity="0.88" />
          <circle cx="15.5" cy="12" r="4.5" fill="#38bdf8" fillOpacity="0.88" />
        </svg>
      );
    case "streamlit":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 4 20 9l-8 5-8-5 8-5Z" fill="#ff4b4b" />
          <path d="M4 13l8 5 8-5-8 7-8-7Z" fill="#ff7c7c" />
        </svg>
      );
    case "numpy":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3Z" stroke="#38bdf8" strokeWidth="1.8" />
          <path d="M12 3v9m0 0 8-4.5M12 12 4 7.5M12 12v9" stroke="#3b82f6" strokeWidth="1.5" />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect
            x="12"
            y="2.5"
            width="13.4"
            height="13.4"
            rx="2"
            transform="rotate(45 12 2.5)"
            fill="#f05032"
          />
          <circle cx="10" cy="10" r="1.4" fill="#fff" />
          <circle cx="14.5" cy="14.5" r="1.4" fill="#fff" />
          <circle cx="10" cy="15.5" r="1.4" fill="#fff" />
          <path d="M10 10v5.5M10 10l4.5 4.5" stroke="#fff" strokeWidth="1.4" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.72 0 0 .84-.27 2.75 1.05A9.35 9.35 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.6.69.49A10.24 10.24 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"
          />
        </svg>
      );
    case "html5":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3Z" fill="#e34f26" />
          <path d="M8 7.5h8l-.3 2.5H10.5l.2 2.2h4.7l-.5 4.5-2.9.9-2.9-.9-.2-2h2.2l.1 1 .8.3.8-.3.2-1.8H8.4L8 7.5Z" fill="#fff" />
        </svg>
      );
    case "css3":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3Z" fill="#264de4" />
          <path d="M7.8 7.5h8.4l-.4 2.3H10l.2 2h5.3l-.5 4.8-3 1-3-1-.2-2h2.2l.1 1 .9.3.9-.3.2-1.8H8.3l-.5-6.3Z" fill="#fff" />
        </svg>
      );
    case "vscode":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="m17.5 3.2-9.8 9.2L4.2 9.7 2.8 11l3.6 3-3.6 3 1.4 1.3 3.5-2.7 9.8 9.2 3.7-1.8V5l-3.7-1.8Zm-.3 4.8v8l-5.2-4 5.2-4Z" fill="#007acc" />
        </svg>
      );
    case "intellij":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" fill="#0f172a" stroke="#8b5cf6" strokeWidth="1.5" />
          <path d="M7 17h5M8 7v6M14 7v4.5c0 1.2-.8 2-2 2" stroke="#ec4899" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}
