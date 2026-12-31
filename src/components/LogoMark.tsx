/** The mark: an E whose middle arm is a lightning bolt. The letter takes the colour of the text around it. */
export function LogoMark({ size = 44, className }: { size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="4 1 43 46" aria-hidden="true">
      <path fill="currentColor" d="M6 4H42L38.5 13.5H17V34.5H42L38.5 44H6Z" />
      <path fill="#f05a28" d="M20 18.6H36.4L33.8 22H44.5L27 31.8 29.4 27.6H20Z" />
    </svg>
  )
}
