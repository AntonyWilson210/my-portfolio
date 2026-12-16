import { cn } from '../lib/utils'

export function SectionHeading({ eyebrow, title, description, id, className, align = 'left' }) {
  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      <p className={cn('eyebrow', align === 'center' && 'justify-center')}>
        <span className="eyebrow-line" aria-hidden="true" />
        {eyebrow}
        <span className="eyebrow-line" aria-hidden="true" />
      </p>
      <h2
        id={id}
        className="mt-4 text-3xl font-bold tracking-[-0.03em] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-[0.98rem] leading-7 text-muted sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  )
}
