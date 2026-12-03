type Props = { className?: string };

/** Geometrik "M" monogramı — header, footer və menyuda istifadə olunur. */
export function Monogram({ className }: Props) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="Mübariz Liseyi monogramı"
    >
      <rect width="64" height="64" rx="14" fill="#0b1117" />
      <path
        d="M14 46V18h5.2l12.8 20.2L44.8 18H50v28h-5.4V27.6L32.9 44.6h-1.8L19.4 27.6V46H14Z"
        fill="#c79a4e"
      />
      <rect x="14" y="50" width="36" height="2.4" rx="1.2" fill="#f5f2ea" opacity="0.85" />
    </svg>
  );
}
