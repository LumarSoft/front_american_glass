import type { LucideIcon } from 'lucide-react'
import { Card, CardContent } from '@/src/components/ui/card'
import { cn } from '@/src/lib/utils'

interface StatCardProps {
  label: string
  value: string
  hint?: string
  icon?: LucideIcon
  className?: string
}

// A single figure with its label, for dashboards and section summaries.
export function StatCard({ label, value, hint, icon: Icon, className }: StatCardProps) {
  return (
    <Card size="sm" className={cn('gap-1', className)}>
      <CardContent className="flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2 text-sm text-muted-foreground">
          <span>{label}</span>
          {Icon && <Icon className="size-4" />}
        </div>
        <span className="font-display text-2xl font-semibold tracking-tight">{value}</span>
        {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
      </CardContent>
    </Card>
  )
}
