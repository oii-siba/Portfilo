import React from 'react';

export function TechIcon({ name, size = 18 }) {
  switch (name) {
    case 'react':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.8" fill="#0F172A" />
          <circle cx="12" cy="12" r="1.9" fill="#38BDF8" />
          <ellipse cx="12" cy="12" rx="7.6" ry="3.1" stroke="#38BDF8" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="7.6" ry="3.1" transform="rotate(60 12 12)" stroke="#38BDF8" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="7.6" ry="3.1" transform="rotate(120 12 12)" stroke="#38BDF8" strokeWidth="1.4" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#111111" />
          <path d="M8.5 16V8L16.5 18.2" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 8V13" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'javascript':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#FACC15" stroke="#111111" strokeWidth="1.4" />
          <path d="M11 11V16.2C11 17.3 10.2 18 9 18C8.2 18 7.6 17.6 7.3 17" stroke="#111111" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M17.2 12.2C16.8 11.4 16 11 15.1 11C13.9 11 13.2 11.7 13.2 12.6C13.2 13.6 14 14 15.2 14.4C16.5 14.8 17.3 15.3 17.3 16.4C17.3 17.4 16.4 18 15.1 18C13.9 18 13.1 17.4 12.8 16.6" stroke="#111111" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'typescript':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#2563EB" stroke="#111111" strokeWidth="1.4" />
          <text x="12" y="16" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#FFFFFF" fontFamily="sans-serif">
            TS
          </text>
        </svg>
      );
    case 'html':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 3L5.5 19L12 21L18.5 19L20 3H4Z" fill="#EA580C" stroke="#111111" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M16 7.5H8.5L9 11.5H15.2L14.7 15.8L12 16.6L9.3 15.8L9.1 14" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'css':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 3L5.5 19L12 21L18.5 19L20 3H4Z" fill="#2563EB" stroke="#111111" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M8 7.5H16L15.4 11.5H9.5M15.4 11.5L14.8 15.8L12 16.6L9.2 15.8L9 14" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.8" fill="#0F172A" />
          <path d="M12 7.2C9.8 7.2 8.5 8.2 8 10.4C8.8 9.4 9.7 9 10.8 9.2C11.4 9.4 11.8 9.8 12.3 10.3C13.1 11.1 14 12 16 12C18.2 12 19.5 11 20 8.8C19.2 9.8 18.3 10.2 17.2 10C16.6 9.8 16.2 9.4 15.7 8.9C14.9 8.1 14 7.2 12 7.2ZM8 12C5.8 12 4.5 13 4 15.2C4.8 14.2 5.7 13.8 6.8 14C7.4 14.2 7.8 14.6 8.3 15.1C9.1 15.9 10 16.8 12 16.8C14.2 16.8 15.5 15.8 16 13.6C15.2 14.6 14.3 15 13.2 14.8C12.6 14.6 12.2 14.2 11.7 13.7C10.9 12.9 10 12 8 12Z" fill="#38BDF8" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2.5L20 7V17L12 21.5L4 17V7L12 2.5Z" fill="#16A34A" stroke="#111111" strokeWidth="1.4" strokeLinejoin="round" />
          <text x="12" y="14.5" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#FFFFFF" fontFamily="sans-serif">
            JS
          </text>
        </svg>
      );
    case 'express':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="4" fill="#111111" />
          <text x="12" y="15" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FFFFFF" fontFamily="sans-serif">
            ex
          </text>
        </svg>
      );
    case 'python':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3C8.5 3 8.8 4.6 8.8 4.6V6.6H12.2V7.4H7.2C7.2 7.4 4.5 7.1 4.5 10.8C4.5 14.5 6.8 14.3 6.8 14.3H8.3V12.5C8.3 12.5 8.2 10.2 10.6 10.2H14.1C14.1 10.2 15.9 10.2 15.9 8.4V4.8C15.9 4.8 16.2 3 12 3Z" fill="#2563EB" />
          <path d="M12 21C15.5 21 15.2 19.4 15.2 19.4V17.4H11.8V16.6H16.8C16.8 16.6 19.5 16.9 19.5 13.2C19.5 9.5 17.2 9.7 17.2 9.7H15.7V11.5C15.7 11.5 15.8 13.8 13.4 13.8H9.9C9.9 13.8 8.1 13.8 8.1 15.6V19.2C8.1 19.2 7.8 21 12 21Z" fill="#EAB308" />
          <circle cx="10.2" cy="5" r="0.9" fill="#FFFFFF" />
          <circle cx="13.8" cy="19" r="0.9" fill="#FFFFFF" />
        </svg>
      );
    case 'apis':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="4" fill="#FF873D" stroke="#111111" strokeWidth="1.4" />
          <path d="M7.5 9.5L5 12L7.5 14.5M16.5 9.5L19 12L16.5 14.5M13.5 8L10.5 16" stroke="#111111" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'git':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="12" y="2.5" width="13.4" height="13.4" rx="2.5" transform="rotate(45 12 2.5)" fill="#EA580C" stroke="#111111" strokeWidth="1.3" />
          <circle cx="12" cy="8.5" r="1.4" fill="#FFFFFF" />
          <circle cx="12" cy="15.5" r="1.4" fill="#FFFFFF" />
          <circle cx="15.5" cy="12" r="1.4" fill="#FFFFFF" />
          <path d="M12 9.8V14.2M12.9 9.5L14.7 11.3" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      );
    case 'github':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="#111111" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      );
    case 'figma':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M9 3H12V9H9C7.34 9 6 7.66 6 6C6 4.34 7.34 3 9 3Z" fill="#F24E1E" />
          <path d="M12 3H15C16.66 3 18 4.34 18 6C18 7.66 16.66 9 15 9H12V3Z" fill="#FF7262" />
          <path d="M9 9H12V15H9C7.34 15 6 13.66 6 12C6 10.34 7.34 9 9 9Z" fill="#A259FF" />
          <path d="M9 15H12V18C12 19.66 10.66 21 9 21C7.34 21 6 19.66 6 18C6 16.34 7.34 15 9 15Z" fill="#0ACF83" />
          <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
        </svg>
      );
    case 'vscode':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M17.5 3L21 4.7V19.3L17.5 21L9 13.5L5.2 16.5L3.5 15.5V8.5L5.2 7.5L9 10.5L17.5 3Z" fill="#007ACC" stroke="#111111" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
      );
    case 'docker':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 13.5C3 17.5 6.2 20 11 20C16.5 20 20 17 21 12.5H18.5C18.2 11.6 17.4 11 16.5 11H3V13.5Z" fill="#0EA5E9" stroke="#111111" strokeWidth="1.3" strokeLinejoin="round" />
          <rect x="6" y="8" width="2.8" height="2.4" fill="#0EA5E9" stroke="#111111" strokeWidth="1.1" />
          <rect x="9.6" y="8" width="2.8" height="2.4" fill="#0EA5E9" stroke="#111111" strokeWidth="1.1" />
          <rect x="13.2" y="8" width="2.8" height="2.4" fill="#0EA5E9" stroke="#111111" strokeWidth="1.1" />
          <rect x="9.6" y="5" width="2.8" height="2.4" fill="#0EA5E9" stroke="#111111" strokeWidth="1.1" />
        </svg>
      );
    case 'firebase':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4.5 17.5L7.1 3.8C7.2 3.2 8.0 3.1 8.3 3.6L11.2 9.1L14.2 6.2C14.6 5.8 15.3 6.0 15.4 6.6L19.5 17.5L12.3 21.5C11.9 21.7 11.4 21.7 11.0 21.5L4.5 17.5Z" fill="#FFA000" />
          <path d="M4.5 17.5L14.2 6.2C14.6 5.8 15.3 6.0 15.4 6.6L19.5 17.5L12.3 21.5C11.9 21.7 11.4 21.7 11.0 21.5L4.5 17.5Z" fill="#FFCA28" />
          <path d="M4.5 17.5L11.2 9.1L8.3 3.6C8.0 3.1 7.2 3.2 7.1 3.8L4.5 17.5Z" fill="#F57C00" />
        </svg>
      );
    case 'robotics':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2.5L20 7V17L12 21.5L4 17V7L12 2.5Z" fill="#0EA5E9" fillOpacity="0.16" stroke="#0284C7" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 2.5V12M12 12L20 7M12 12L4 7" stroke="#0284C7" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="2.2" fill="#0284C7" />
        </svg>
      );
    default:
      return null;
  }
}
