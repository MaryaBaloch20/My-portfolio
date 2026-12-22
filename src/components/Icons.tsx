type IconProps = { size?: number; filled?: boolean }

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export const XIcon = ({ size = 20, filled }: IconProps) =>
  filled ? (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8.27 3a1 1 0 0 1 .8.41l4.27 5.82l5.95-5.94a1 1 0 0 1 1.5 1.32l-.09.1l-6.16 6.16l6.26 8.54a1 1 0 0 1-.7 1.58l-.1.01h-4.27a1 1 0 0 1-.8-.41l-4.28-5.83l-5.94 5.95a1 1 0 0 1-1.5-1.32l.08-.1l6.16-6.16l-6.26-8.54a1 1 0 0 1 .7-1.58l.11-.01h4.27z" />
    </svg>
  ) : (
    <svg width={size} height={size} viewBox="0 0 24 24" {...stroke} aria-hidden="true">
      <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
      <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
    </svg>
  )

export const LinkedInIcon = ({ size = 22, filled }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...stroke} aria-hidden="true">
    <rect x="3.5" y="3.5" width="17" height="17" rx="1.6" fill={filled ? 'currentColor' : 'none'} />
    <g stroke={filled ? 'var(--bg)' : 'currentColor'}>
      <path d="M8.2 11v5" />
      <path d="M8.2 8v.01" />
      <path d="M12 16v-5" />
      <path d="M15.8 16v-3a1.9 1.9 0 0 0 -3.8 0" />
    </g>
  </svg>
)

export const WhatsAppIcon = ({ size = 22, filled }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...stroke} aria-hidden="true">
    <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" fill={filled ? 'currentColor' : 'none'} />
    <path
      d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1"
      stroke={filled ? 'var(--bg)' : 'currentColor'}
    />
  </svg>
)

export const SparkleIcon = ({ size = 22, filled }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...stroke} aria-hidden="true">
    <path
      d="M10 6.5c.55 3.6 1.9 4.95 5.5 5.5c-3.6 .55 -4.95 1.9 -5.5 5.5c-.55 -3.6 -1.9 -4.95 -5.5 -5.5c3.6 -.55 4.95 -1.9 5.5 -5.5z"
      fill={filled ? 'currentColor' : 'none'}
    />
    <path d="M17.5 2.5v4M15.5 4.5h4" strokeWidth={filled ? 2.2 : 1.7} />
    <path d="M20.5 7v2.6M19.2 8.3h2.6" strokeWidth={filled ? 2.2 : 1.7} />
  </svg>
)

export const PhoneCallIcon = ({ size = 18 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14.5 2.5a7.5 7.5 0 0 1 7 7M14.5 6.2a3.8 3.8 0 0 1 3.3 3.3" />
    <path d="M20.6 16.5v2.8a1.9 1.9 0 0 1-2.1 1.9 18.7 18.7 0 0 1-8.2-2.9 18.4 18.4 0 0 1-5.7-5.7 18.7 18.7 0 0 1-2.9-8.2A1.9 1.9 0 0 1 3.6 2.3h2.8a1.9 1.9 0 0 1 1.9 1.6c.1.9.4 1.8.7 2.7a1.9 1.9 0 0 1-.4 2L7.4 9.8a15.2 15.2 0 0 0 5.7 5.7l1.2-1.2a1.9 1.9 0 0 1 2-.4c.9.3 1.8.6 2.7.7a1.9 1.9 0 0 1 1.6 1.9Z" />
  </svg>
)

export const MenuIcon = ({ size = 24 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <path d="M3.5 6.5h17M3.5 12h17M3.5 17.5h17" />
  </svg>
)

export const CloseIcon = ({ size = 24 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <path d="M5 5l14 14M19 5L5 19" />
  </svg>
)
