import type { SVGProps } from 'react'

export function IconStatistic(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 23 30" width="100%" height="100%" fill="none" {...props}>
      <path
        d="M11.5 28.1667V11.5M21.5 28.1667V1.5M1.5 28.1667V21.5"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
