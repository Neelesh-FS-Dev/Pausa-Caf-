// Olive leaf line-art sprig, reusable in corners. Decorative, so it is hidden from assistive tech.
export function OliveSprig({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 160"
      fill="none"
      stroke="var(--olive)"
      strokeWidth="1.2"
      strokeLinecap="round"
      className={className}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path d="M60 158C58 110 62 60 84 8" />
      <path d="M60 130c-18-4-30-16-32-34 18 2 30 14 32 34z" />
      <path d="M60 110c16-4 26-16 28-34-18 2-28 14-28 34z" />
      <path d="M61 86c-14-4-22-14-22-28 14 2 22 12 22 28z" />
      <path d="M61 70c12-4 19-12 19-24-12 2-19 10-19 24z" />
      <path d="M62 50c-8-3-12-9-12-17 8 1 12 7 12 17z" />
    </svg>
  )
}
