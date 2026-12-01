import { cn } from '@/src/lib/utils'

export interface FilterChip {
  label: string
  count?: number
}

interface FilterChipsProps {
  chips: FilterChip[]
  activeIndex?: number
  className?: string
}

// Row of filter pills (Todos, Pendientes, …) with an optional count each.
export function FilterChips({ chips, activeIndex = 0, className }: FilterChipsProps) {
  return (
    <div className={cn('flex flex-wrap gap-1.5', className)}>
      {chips.map((chip, index) => (
        <button
          key={chip.label}
          type="button"
          className={cn(
            'inline-flex h-7 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors',
            index === activeIndex
              ? 'border-primary/30 bg-primary/10 text-primary'
              : 'text-muted-foreground hover:bg-muted hover:text-foreground',
          )}
        >
          {chip.label}
          {chip.count !== undefined && <span className="tabular-nums opacity-70">{chip.count}</span>}
        </button>
      ))}
    </div>
  )
}
