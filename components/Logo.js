export default function Logo({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" role="img" aria-label="GrocMatch logo">
      <rect width="40" height="40" rx="10" fill="#1f9d55" />
      <path d="M9 15h22l-2.5 13a3 3 0 0 1-3 2.4H14.5a3 3 0 0 1-3-2.4L9 15Z" fill="#fff" />
      <path d="M15 15a5 5 0 0 1 10 0" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
      <path d="m15.5 23 3 3 6-6" fill="none" stroke="#1f9d55" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
