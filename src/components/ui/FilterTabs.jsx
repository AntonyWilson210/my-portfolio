import { cn } from '../../lib/utils'

export function FilterTabs({ options, value, onChange, ariaLabel }) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-surface/70 p-1"
    >
      {options.map((option) => {
        const active = option.key === value
        return (
          <button
            key={option.key}
            type="button"
            onClick={() => onChange(option.key)}
            aria-pressed={active}
            className={cn(
              'whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold transition sm:text-[0.8rem]',
              active
                ? 'bg-primary text-primary-contrast shadow-sm'
                : 'text-muted hover:bg-surface-2 hover:text-ink',
            )}
          >
            {option.label}
            {typeof option.count === 'number' ? (
              <span
                className={cn(
                  'ml-1.5 rounded-full px-1.5 py-0.5 text-[0.65rem]',
                  active ? 'bg-black/15' : 'bg-surface-2 text-muted',
                )}
                aria-hidden="true"
              >
                {option.count}
              </span>
            ) : null}
          </button>
        )
      })}
    </div>
  )
}
