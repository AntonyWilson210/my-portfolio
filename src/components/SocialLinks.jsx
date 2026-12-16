import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { cn } from '../lib/utils'

export function SocialLinks({ profile, className, iconClassName = 'size-[1.15rem]' }) {
  const links = [
    {
      label: 'GitHub',
      href: profile.githubUrl,
      Icon: FaGithub,
    },
    {
      label: 'LinkedIn',
      href: profile.linkedinUrl,
      Icon: FaLinkedinIn,
    },
  ]

  return (
    <ul className={cn('flex items-center gap-2', className)}>
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} — opens in a new tab`}
            title={label}
            className="icon-btn border border-line bg-surface/70 hover:-translate-y-0.5 hover:border-primary/40"
          >
            <Icon className={iconClassName} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}
