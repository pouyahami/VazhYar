import type { SVGProps } from 'react'

export default function BrandMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 96 72" fill="none" role="img" aria-label="نشان پل واژیار" {...props}>
      <path d="M7 8H42C51 8 58 13 63 21L48 31C44 25 39 22 32 22H7V8Z" fill="#315D78" />
      <path d="M89 8H54C45 8 38 13 33 21L48 31C52 25 57 22 64 22H89V8Z" fill="#C65338" />
      <path d="M7 40C23 40 34 35 48 26C62 35 73 40 89 40V55C71 55 59 49 48 42C37 49 25 55 7 55V40Z" fill="#315D78" />
      <path d="M89 40C73 40 62 35 48 26L48 42C59 49 71 55 89 55V40Z" fill="#C65338" />
      <path d="M29 56C29 39 37 29 48 29C59 29 67 39 67 56" stroke="#202321" strokeWidth="10" strokeLinecap="butt" />
      <path d="M7 63H89" stroke="currentColor" strokeOpacity=".16" strokeWidth="1.5" />
    </svg>
  )
}
