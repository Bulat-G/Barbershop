import type { SVGProps } from 'react'

export function IconMenu(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 40" width="100%" height="100%" fill="none" {...props}>
      <path
        d="M35 16.6667H5M35 10H5M35 23.3333H5M35 30H5"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
