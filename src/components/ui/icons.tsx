/* oxlint-disable react/only-export-components -- icons are built by a factory; no fast refresh needed */
import type { ReactNode, SVGProps } from 'react'

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  /** Pixel size, applied to both width and height. */
  size?: number
  strokeWidth?: number
}

/**
 * Stroke icons on a 24px grid, matching the design canvas.
 * Decorative by default (`aria-hidden`); pass `aria-label` to make one meaningful.
 */
function createIcon(paths: ReactNode, defaultStrokeWidth = 1.75) {
  return function Icon({
    size = 24,
    strokeWidth = defaultStrokeWidth,
    ...rest
  }: IconProps) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden={rest['aria-label'] ? undefined : true}
        role={rest['aria-label'] ? 'img' : undefined}
        {...rest}
      >
        {paths}
      </svg>
    )
  }
}

export const PlusIcon = createIcon(<path d="M12 5v14M5 12h14" />, 2)

/** Keycap with rounded corners; the cross sits in the body's centre. */
export const BackspaceIcon = createIcon(
  <>
    <path d="M9 5.5h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5.6-6.1a1.3 1.3 0 0 1 0-1.8z" />
    <path d="M11.5 9.5l5 5M16.5 9.5l-5 5" />
  </>,
)

export const ChevronLeftIcon = createIcon(<path d="M15 5l-7 7 7 7" />, 2)

export const ChevronRightIcon = createIcon(<path d="M9 5l7 7-7 7" />, 2)

export const ShareIcon = createIcon(
  <>
    <path d="M12 16V4" />
    <path d="M8 8l4-4 4 4" />
    <path d="M5 13v6h14v-6" />
  </>,
)

export const CopyIcon = createIcon(
  <>
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15V5a1 1 0 0 1 1-1h9" />
  </>,
)

export const CalendarIcon = createIcon(
  <>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  </>,
  2,
)

export const ClockIcon = createIcon(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </>,
  2,
)

export const LockIcon = createIcon(
  <>
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </>,
  2,
)

export const TrophyIcon = createIcon(
  <>
    <path d="M8 21h8M12 17v4" />
    <path d="M7 4h10v5a5 5 0 0 1-10 0V4z" />
    <path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3" />
  </>,
  2,
)

export const PeopleIcon = createIcon(
  <>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6" />
    <path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2.5.5 4 2.5 4 6" />
  </>,
  2,
)

export const DownloadIcon = createIcon(
  <>
    <path d="M12 4v12" />
    <path d="M8 12l4 4 4-4" />
    <path d="M5 20h14" />
  </>,
)

export const UploadIcon = createIcon(
  <>
    <path d="M12 16V4" />
    <path d="M8 8l4-4 4 4" />
    <path d="M5 20h14" />
  </>,
)

export const CameraIcon = createIcon(
  <>
    <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
    <circle cx="12" cy="13" r="3.5" />
  </>,
)

export const TrashIcon = createIcon(
  <>
    <path d="M4 7h16" />
    <path d="M9 7V4h6v3" />
    <path d="M6 7l1 14h10l1-14" />
  </>,
)

export const CheckIcon = createIcon(<path d="M5 12l5 5 9-10" />, 2)

export const CloseIcon = createIcon(<path d="M6 6l12 12M18 6L6 18" />, 2)

export const LayersIcon = createIcon(
  <>
    <path d="M12 3l9 5-9 5-9-5 9-5z" />
    <path d="M3 12l9 5 9-5" />
    <path d="M3 16l9 5 9-5" />
  </>,
  2,
)

/* Tab bar */
export const LogIcon = createIcon(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 8v8M8 12h8" />
  </>,
)

export const StatsIcon = createIcon(
  <>
    <path d="M4 20h16" />
    <path d="M6 16v-5M11 16V7M16 16v-3M21 16V4" />
  </>,
)

export const FlagIcon = createIcon(
  <>
    <path d="M5 21v-16" />
    <path d="M5 5h13l-3 4 3 4H5" />
  </>,
)

export const MedalIcon = createIcon(
  <>
    <circle cx="12" cy="9" r="6" />
    <path d="M8.5 14l-1.5 7 5-3 5 3-1.5-7" />
  </>,
)

export const UserIcon = createIcon(
  <>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4 3.5-7 8-7s8 3 8 7" />
  </>,
)

/* Achievements */
export const MoonIcon = createIcon(
  <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />,
  2,
)

export const SunIcon = createIcon(
  <>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </>,
  2,
)

export const RefreshIcon = createIcon(
  <>
    <path d="M20 12a8 8 0 1 1-2.3-5.7" />
    <path d="M20 4v5h-5" />
  </>,
  2,
)

export const ZapIcon = createIcon(
  <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />,
  2,
)

/** A play triangle in a circle: opens an animated how-to. */
export const PlayCircleIcon = createIcon(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M10 8.8v6.4l5.2-3.2z" fill="currentColor" />
  </>,
)
