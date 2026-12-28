import { useId } from "react";

export function KkMonogramLogo({
  inverse = false,
  className = "",
}: {
  inverse?: boolean;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const gradId = `kk-gold-${uid}`;

  const strokePrimary = inverse ? `url(#${gradId})` : "#B58D4F";
  const fillBg = inverse ? "#231B16" : "#FAF6F0";
  const innerBorder = inverse ? "#D8B982" : "#6B4C35";
  const kPrimary = inverse ? `url(#${gradId})` : "#2F221A";
  const kSecondary = inverse ? "#F3E6D0" : "#B58D4F";

  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6CC9B" />
          <stop offset="50%" stopColor="#C7A061" />
          <stop offset="100%" stopColor="#9E763B" />
        </linearGradient>
      </defs>
      {/* Architectural outer frame */}
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="14"
        fill={fillBg}
        stroke={strokePrimary}
        strokeWidth="2.2"
      />
      {/* Balanced inner double border */}
      <rect
        x="6.5"
        y="6.5"
        width="51"
        height="51"
        rx="10.5"
        stroke={innerBorder}
        strokeWidth="1"
        strokeOpacity={inverse ? "0.42" : "0.28"}
      />
      {/* Left architectural K */}
      <path
        d="M15 16.5H20.5V30.2L31.4 16.5H38L26.2 31L38.6 47.5H31.8L20.5 32.5V47.5H15V16.5Z"
        fill={kPrimary}
      />
      {/* Interlocking right architectural K */}
      <path
        d="M32.4 16.5H37.8V28.8L47.5 16.5H53.4L42.5 30.2L53.8 47.5H47.6L37.8 32.8V47.5H32.4V16.5Z"
        fill={kSecondary}
      />
      {/* Subtle center plinth accent */}
      <rect x="28.5" y="51.5" width="7" height="1.8" rx="0.9" fill={strokePrimary} />
    </svg>
  );
}

export function PhoneBrandLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="20" fill="#1F6FEB" />
      <path
        d="M27.35 23.72l-2.66-.3a1.94 1.94 0 00-1.6.56l-1.91 1.91a14.6 14.6 0 01-6.59-6.59l1.92-1.92c.42-.42.62-1.01.55-1.6l-.3-2.65a1.95 1.95 0 00-1.94-1.73h-1.68a1.95 1.95 0 00-1.95 2.02c.51 8.21 7.12 14.82 15.33 15.33a1.95 1.95 0 002.02-1.95v-1.68c0-.99-.75-1.82-1.73-1.94l.64.54z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function WhatsAppBrandLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="20" fill="#25D366" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M28.48 11.48A11.88 11.88 0 0020.04 8C13.48 8 8.15 13.33 8.15 19.89c0 2.1.55 4.14 1.59 5.95L8.05 32l6.3-1.65a11.88 11.88 0 005.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.17-3.45-8.42zM20.04 29.8h-.01a9.86 9.86 0 01-5.03-1.38l-.36-.21-3.74.98 1-3.64-.24-.37a9.86 9.86 0 01-1.51-5.29c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 012.89 7c0 5.45-4.44 9.9-9.89 9.9zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function GmailBrandLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="20" fill="#FFFFFF" stroke="#E5DFD5" strokeWidth="1.2" />
      <g transform="translate(8, 11)">
        <path d="M1.64 18H5.45V8.73L0 4.64V16.36C0 17.27.73 18 1.64 18Z" fill="#4285F4" />
        <path d="M18.55 18H22.36C23.27 18 24 17.27 24 16.36V4.64L18.55 8.73V18Z" fill="#34A853" />
        <path
          d="M18.55 1.64V8.73L24 4.64V2.45C24 .43 21.69-.73 20.07.49L18.55 1.64Z"
          fill="#FBBC04"
        />
        <path d="M5.45 8.73V1.64L12 6.55L18.55 1.64V8.73L12 13.64L5.45 8.73Z" fill="#EA4335" />
        <path d="M0 2.45V4.64L5.45 8.73V1.64L3.93.49C2.31-.73 0 .43 0 2.45Z" fill="#C5221F" />
      </g>
    </svg>
  );
}

export function InstagramBrandLogo({ className = "" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const gradId = `ig-grad-${uid}`;
  const radialId = `ig-rad-${uid}`;

  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="6" y1="36" x2="34" y2="4" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F58529" />
          <stop offset="35%" stopColor="#DD2A7B" />
          <stop offset="70%" stopColor="#8134AF" />
          <stop offset="100%" stopColor="#515BD4" />
        </linearGradient>
        <radialGradient id={radialId} cx="30%" cy="107%" r="130%">
          <stop offset="0%" stopColor="#FDF497" />
          <stop offset="15%" stopColor="#FDF497" />
          <stop offset="45%" stopColor="#FD5949" />
          <stop offset="65%" stopColor="#D6249F" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <circle cx="20" cy="20" r="20" fill={`url(#${gradId})`} />
      <circle cx="20" cy="20" r="20" fill={`url(#${radialId})`} fillOpacity="0.65" />
      <rect x="10.5" y="10.5" width="19" height="19" rx="5.5" stroke="#FFFFFF" strokeWidth="2.1" />
      <circle cx="20" cy="20" r="4.6" stroke="#FFFFFF" strokeWidth="2.1" />
      <circle cx="25.2" cy="14.8" r="1.35" fill="#FFFFFF" />
    </svg>
  );
}
