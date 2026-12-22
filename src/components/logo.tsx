/** ODA mark: three ascending bars on a brand tile. Decorative; the site name is text. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect width="32" height="32" rx="7" fill="#1d4ed8" />
      <rect x="7" y="17" width="4" height="8" rx="1" fill="#ffffff" />
      <rect x="14" y="12" width="4" height="13" rx="1" fill="#ffffff" />
      <rect x="21" y="7" width="4" height="18" rx="1" fill="#93c5fd" />
    </svg>
  );
}
