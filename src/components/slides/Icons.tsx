import React from 'react';

export const Star5: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = '#0F3C65',
}) => (
  <svg viewBox="0 0 100 100" className={className} fill={color} aria-hidden="true">
    <path d="M50 4 L62.5 36.5 L97 38.5 L70 59.5 L79 93 L50 74 L21 93 L30 59.5 L3 38.5 L37.5 36.5 Z" />
  </svg>
);

export const Starburst8: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = '#0F3C65',
}) => (
  <svg viewBox="0 0 100 100" className={className} fill={color} aria-hidden="true">
    <path d="M50 2 L55 38 L84 16 L62 45 L98 50 L62 55 L84 84 L55 62 L50 98 L45 62 L16 84 L38 55 L2 50 L38 45 L16 16 L45 38 Z" />
  </svg>
);

export const SparklePair: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = '#0F3C65',
}) => (
  <svg viewBox="0 0 64 54" className={className} fill="none" aria-hidden="true">
    {/* Larger tilted 4-point hand-drawn sparkle */}
    <path
      d="M36 6 C36.5 18 37.5 22 48 24 C37.5 26 36.5 30 35 42 C33.5 30 32.5 26 22 24 C32.5 22 33.5 18 36 6 Z"
      fill={color}
      transform="rotate(8 35 24)"
    />
    {/* Smaller 4-point sparkle */}
    <path
      d="M14 28 C14.4 33 15 35 19.5 36 C15 37 14.4 39 14 44 C13.6 39 13 37 8.5 36 C13 35 13.6 33 14 28 Z"
      fill={color}
      transform="rotate(6 14 36)"
    />
  </svg>
);

export const FolderWithCursor: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 180 140" className={className} fill="none" aria-hidden="true">
    {/* Left sparkles */}
    <path d="M24 38 L27 45 L34 46 L27 49 L26 56 L23 49 L16 48 L23 45 Z" stroke="#0F3C65" strokeWidth="1.5" />
    <path d="M13 55 L15 59 L19 60 L15 62 L14 66 L12 62 L8 61 L12 59 Z" stroke="#0F3C65" strokeWidth="1.4" />
    {/* Right sparkles */}
    <path d="M145 50 L147 56 L153 57 L147 59 L146 65 L144 59 L138 58 L144 56 Z" stroke="#0F3C65" strokeWidth="1.4" />
    <path d="M136 39 L137.5 42.5 L141 43 L137.5 44.5 L137 48 L135.5 44.5 L132 44 L135.5 42.5 Z" stroke="#0F3C65" strokeWidth="1.2" />

    {/* Tilted folder */}
    <g transform="rotate(-17 85 68)">
      {/* Back tab */}
      <path
        d="M36 32 C36 28.5 38.5 26 42 26 L62 26 C64.5 26 66.5 27.5 68 29.5 L72 34 L125 34 C128.5 34 131 36.5 131 40 L131 46 L36 46 Z"
        fill="#1E4B75"
      />
      {/* Front folder body */}
      <rect x="34" y="39" width="99" height="63" rx="6" fill="#0F3C65" />
    </g>

    {/* Cursor arrow at bottom-right of folder */}
    <path
      d="M126 88 L131 116 L137.5 108.5 L145 119 L149.5 116 L142 105.5 L151 103.5 Z"
      fill="#FFF2BD"
      stroke="#0F3C65"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
  </svg>
);

/* Page 2 Tool Icons (Monochrome cream #FFF2BD) */
export const ToolJiraIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 36 36" className={className} fill="#FFF2BD" aria-label="Jira">
    <path d="M31.2 4H17.3c0 3.5 2.8 6.3 6.3 6.3h2.6v2.5c0 3.5 2.8 6.3 6.3 6.3V5.3c0-.7-.6-1.3-1.3-1.3z" />
    <path d="M23.6 11.7H9.7c0 3.5 2.8 6.3 6.3 6.3h2.6v2.5c0 3.5 2.8 6.3 6.3 6.3V13c0-.7-.6-1.3-1.3-1.3z" opacity="0.88" />
    <path d="M16 19.4H2.1c0 3.5 2.8 6.3 6.3 6.3H11v2.5c0 3.5 2.8 6.3 6.3 6.3V20.7c0-.7-.6-1.3-1.3-1.3z" opacity="0.76" />
  </svg>
);

export const ToolClickUpIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 36 36" className={className} fill="#FFF2BD" aria-label="ClickUp">
    <path d="M7.5 23.6l3.6-2.8c1.9 2.5 4.2 3.7 6.9 3.7 2.7 0 4.9-1.2 6.8-3.6l3.7 2.7c-2.6 3.5-6 5.4-10.5 5.4-4.5 0-8-1.9-10.5-5.4z" />
    <path d="M18 11.4l-7.1 6.1-3-3.5L18 5.3l10.1 8.7-3 3.5-7.1-6.1z" />
  </svg>
);

export const ToolNotionIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 36 36" className={className} fill="none" aria-label="Notion">
    <path
      d="M7.2 6.8L22.6 5.5c1.2-.1 2 .1 2.8.7l4.3 3c.6.4.8.7.8 1.2v19.2c0 1.1-.4 1.7-1.6 1.8l-19 1.1c-1.1.1-1.6-.2-2.2-1l-3.7-4.8c-.5-.7-.7-1.2-.7-1.9V8.5c0-.9.4-1.6 1.5-1.7h2.4z"
      stroke="#FFF2BD"
      strokeWidth="2.1"
      fill="rgba(255,242,189,0.08)"
    />
    <path d="M6.8 7.5l3.2 2.4c.5.4 1 .5 1.8.5l17.5-1" stroke="#FFF2BD" strokeWidth="1.8" />
    <path
      d="M14.2 26.8V15h2.3l5.7 8.4V15h2.2v11.8h-2.2l-5.8-8.5v8.5h-2.2z"
      fill="#FFF2BD"
    />
  </svg>
);

export const ToolAnalyticsIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 36 36" className={className} fill="#FFF2BD" aria-label="Google Analytics">
    <rect x="23.5" y="5" width="6.5" height="25" rx="3.25" />
    <rect x="14.5" y="14" width="6.5" height="16" rx="3.25" />
    <circle cx="8.75" cy="26.75" r="3.4" />
  </svg>
);

export const ToolFigmaIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 36 36" className={className} fill="none" stroke="#FFF2BD" strokeWidth="2.2" aria-label="Figma">
    <path d="M13 5h5v9h-5a4.5 4.5 0 0 1 0-9z" />
    <path d="M18 5h5a4.5 4.5 0 0 1 0 9h-5V5z" />
    <path d="M13 14h5v9h-5a4.5 4.5 0 0 1 0-9z" />
    <circle cx="22.5" cy="18.5" r="4.5" />
    <path d="M13 23h5v4.5a4.5 4.5 0 1 1-5-4.5z" />
  </svg>
);

export const ToolTrelloIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 36 36" className={className} fill="#FFF2BD" aria-label="Trello">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M7 4h22a3 3 0 0 1 3 3v22a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zm2.5 5a1.5 1.5 0 0 0-1.5 1.5v14A1.5 1.5 0 0 0 9.5 26h5a1.5 1.5 0 0 0 1.5-1.5v-14A1.5 1.5 0 0 0 14.5 9h-5zm12 0a1.5 1.5 0 0 0-1.5 1.5v8A1.5 1.5 0 0 0 21.5 20h5a1.5 1.5 0 0 0 1.5-1.5v-8A1.5 1.5 0 0 0 26.5 9h-5z"
    />
  </svg>
);

/* Page 4 Google Developer Group < > logo */
export const GdgLogo: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 64 36" className={className} fill="none" aria-label="Google Developer Group">
    {/* Left < : red top arm, blue bottom arm */}
    <path d="M24 7 L10 18" stroke="#EA4335" strokeWidth="6.5" strokeLinecap="round" />
    <path d="M10 18 L24 29" stroke="#4285F4" strokeWidth="6.5" strokeLinecap="round" />
    {/* Right > : green top arm, yellow bottom arm */}
    <path d="M40 7 L54 18" stroke="#34A853" strokeWidth="6.5" strokeLinecap="round" />
    <path d="M54 18 L40 29" stroke="#FBBC05" strokeWidth="6.5" strokeLinecap="round" />
  </svg>
);

/* Pages 6, 8, 10 Scope of Work box header icons (cream #FFF2BD) */
export const ScopeSearchIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#FFF2BD" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="M15.5 15.5 L20.5 20.5" />
  </svg>
);

export const ScopeListIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#FFF2BD" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
    <rect x="4" y="4.5" width="4.5" height="4.5" rx="0.8" />
    <rect x="4" y="14.5" width="4.5" height="4.5" rx="0.8" />
    <path d="M11.5 6.8 H20 M11.5 11.8 H20 M11.5 16.8 H20" />
  </svg>
);

export const ScopeDocIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#FFF2BD" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="4" y="3.5" width="15" height="17" rx="1.5" />
    <path d="M7.5 8 H14 M7.5 11.5 H12.5 M7.5 15 H11" />
    <path d="M14.5 16.5 L20 11 L21.5 12.5 L16 18 L14 18.5 Z" fill="#FFF2BD" stroke="none" />
  </svg>
);

export const ScopePeopleIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="#FFF2BD" aria-hidden="true">
    <circle cx="6.5" cy="7" r="2.2" />
    <circle cx="12" cy="6.2" r="2.3" />
    <circle cx="17.5" cy="7" r="2.2" />
    <path d="M4 11.5 C4 10.4 5 9.8 6.5 9.8 C8 9.8 9 10.4 9 11.5 V15.5 H8 V20 H5 V15.5 H4 Z" />
    <path d="M9.5 11 C9.5 9.8 10.5 9.2 12 9.2 C13.5 9.2 14.5 9.8 14.5 11 V15.5 H13.5 V20 H10.5 V15.5 H9.5 Z" />
    <path d="M15 11.5 C15 10.4 16 9.8 17.5 9.8 C19 9.8 20 10.4 20 11.5 V15.5 H19 V20 H16 V15.5 H15 Z" />
  </svg>
);

export const ScopeCheckIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#FFF2BD" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="8.5" />
    <path d="M8.5 12.2 L10.8 14.5 L15.8 9.5" />
  </svg>
);

/* Page 11 Contact Icons (navy #0F3C65) */
export const ContactWhatsAppIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="#0F3C65" aria-hidden="true">
    <path d="M12 2.5a9.3 9.3 0 0 0-8.1 13.8L2.8 21l4.9-1.2A9.3 9.3 0 1 0 12 2.5zm4.8 13.1c-.2.6-1.2 1.1-1.7 1.2-.5.1-1 .1-1.7-.1-.4-.1-1-.3-1.7-.7-2.8-1.2-4.6-4.1-4.8-4.3-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 .9-2.2.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.4.2.5.7 1.8.8 1.9.1.2.1.3 0 .5-.1.2-.2.3-.3.5-.2.2-.3.3-.4.5-.2.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.5 1.5.3.1.5.1.7-.1.2-.2.8-.9 1-1.3.2-.3.4-.3.7-.2.3.1 1.8.9 2.1 1 .3.2.5.2.6.4.1.2.1.8-.1 1.4z" />
  </svg>
);

export const ContactInstagramIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#0F3C65" strokeWidth="2" aria-hidden="true">
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="1.1" fill="#0F3C65" stroke="none" />
  </svg>
);

export const ContactLinkedInIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="#0F3C65" aria-hidden="true">
    <circle cx="5.2" cy="5.5" r="2" />
    <rect x="3.4" y="9" width="3.6" height="11.5" rx="0.5" />
    <path d="M9.6 9h3.4v1.6h.1c.5-.9 1.7-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5v6.3h-3.6v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9v5.7H9.6V9z" />
  </svg>
);

export const ContactGmailIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="#0F3C65" aria-hidden="true">
    <path d="M3 6.5C3 5.4 3.9 4.5 5 4.5c.6 0 1.2.3 1.6.7L12 9.8l5.4-4.6c.4-.4 1-.7 1.6-.7 1.1 0 2 .9 2 2v11c0 1.1-.9 2-2 2h-2.5v-8.4L12 14.9 7.5 11.1v8.4H5c-1.1 0-2-.9-2-2v-11z" />
  </svg>
);

export const ContactGitHubIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="#0F3C65" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2.5C6.75 2.5 2.5 6.75 2.5 12c0 4.2 2.72 7.76 6.5 9.02.48.09.65-.21.65-.46 0-.23-.01-.84-.01-1.65-2.64.57-3.2-1.27-3.2-1.27-.43-1.1-1.06-1.39-1.06-1.39-.87-.59.07-.58.07-.58.96.07 1.47.99 1.47.99.85 1.46 2.24 1.04 2.79.79.09-.62.33-1.04.61-1.28-2.11-.24-4.33-1.06-4.33-4.7 0-1.04.37-1.89.98-2.56-.1-.24-.42-1.21.09-2.52 0 0 .8-.26 2.62.98a9.1 9.1 0 0 1 4.76 0c1.82-1.24 2.62-.98 2.62-.98.51 1.31.19 2.28.09 2.52.61.67.98 1.52.98 2.56 0 3.65-2.22 4.46-4.34 4.69.34.29.65.87.65 1.76 0 1.27-.01 2.3-.01 2.61 0 .25.17.55.66.46A9.503 9.503 0 0 0 21.5 12c0-5.25-4.25-9.5-9.5-9.5z"
    />
  </svg>
);

export const CursorPointer: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 28 32" className={className} fill="none" aria-hidden="true">
    <path
      d="M5 3 L9 25 L14 19 L20 28 L23.5 25.5 L17.5 16.5 L25 14.5 Z"
      fill="#FFF2BD"
      stroke="#0F3C65"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);
