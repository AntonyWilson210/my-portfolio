import { Link } from 'react-router-dom'

export function Logo({ onClick }) {
  return (
    <Link
      to="/#home"
      onClick={onClick}
      className="group inline-flex items-baseline gap-0.5 text-xl font-extrabold tracking-[-0.04em]"
    >
      <span className="text-ink">AW</span>
      <span className="text-primary transition-transform duration-300 group-hover:translate-y-[-2px]">
        .
      </span>
      <span className="sr-only"> — Antony Wilson, back to home</span>
    </Link>
  )
}
