export function BrandMark({ className = 'w-9 h-9' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Minimalist camera outline inspired by Harsha Photography's original logo */}
      <rect
        x="6"
        y="17"
        width="52"
        height="36"
        rx="6"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <path
        d="M21 17L24.5 11H39.5L43 17"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="49" cy="25" r="2" fill="#D4B483" />
      <circle
        cx="32"
        cy="35"
        r="11.5"
        stroke="#D4B483"
        strokeWidth="2"
      />
      {/* Stylized H monogram inside the lens */}
      <path
        d="M28.2 30.2V39.8M35.8 30.2V39.8M28.2 35H35.8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
