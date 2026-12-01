import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/src/components/ui/button'
import { Card } from '@/src/components/ui/card'
import { FilterChips } from '@/src/components/ui/filter-chips'
import { cn } from '@/src/lib/utils'
import { SectionPreview } from './section-preview'

const DAYS = ['Lun 30', 'Mar 01', 'Mié 02', 'Jue 03', 'Vie 04', 'Sáb 05']
const TODAY_INDEX = 1
const SLOTS = ['08:00', '09:00', '10:30', '12:00', '14:00', '15:30', '17:00']

type Technician = 'Diego' | 'Pablo'

const TECHNICIAN_CLASSES: Record<Technician, string> = {
  Diego: 'border-chart-1/40 bg-chart-1/12',
  Pablo: 'border-chart-2/40 bg-chart-2/15',
}

// Key: "<day index>-<slot>".
const APPOINTMENTS: Record<string, { client: string; job: string; technician: Technician; home?: boolean }> = {
  '0-08:00': { client: 'G. Ibáñez', job: 'Parabrisas', technician: 'Pablo' },
  '0-12:00': { client: 'L. Fernández', job: 'Lateral', technician: 'Diego' },
  '1-09:00': { client: 'E. Vera', job: 'Luneta', technician: 'Diego' },
  '1-10:30': { client: 'Transp. del Sur', job: 'Luneta', technician: 'Pablo', home: true },
  '1-12:00': { client: 'J. Romero', job: 'Lateral', technician: 'Diego' },
  '1-15:30': { client: 'H. Quiroga', job: 'Parabrisas', technician: 'Pablo', home: true },
  '2-09:00': { client: 'R. Medina', job: 'Luneta', technician: 'Diego', home: true },
  '3-09:00': { client: 'M. Gómez', job: 'Parabrisas', technician: 'Diego' },
  '3-12:00': { client: 'A. Castro', job: 'Parabrisas', technician: 'Pablo' },
  '4-10:30': { client: 'P. Luna', job: 'Lateral', technician: 'Diego' },
  '4-17:00': { client: 'F. Díaz', job: 'Parabrisas', technician: 'Pablo', home: true },
  '5-09:00': { client: 'M. Acuña', job: 'Luneta', technician: 'Diego' },
}

export function SchedulePreview() {
  return (
    <SectionPreview href="/admin/agenda">
      <div className="flex flex-wrap items-center justify-between gap-3" data-tour="toolbar">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon-sm" aria-label="Semana anterior">
            <ChevronLeft />
          </Button>
          <span className="text-sm font-medium">30 de noviembre al 5 de diciembre</span>
          <Button variant="outline" size="icon-sm" aria-label="Semana siguiente">
            <ChevronRight />
          </Button>
        </div>
        <div className="flex flex-wrap gap-3">
          <FilterChips chips={[{ label: 'Semana' }, { label: 'Día' }]} />
          <FilterChips chips={[{ label: 'Todos los técnicos' }, { label: 'Diego' }, { label: 'Pablo' }]} />
        </div>
      </div>

      <Card className="overflow-x-auto py-0" data-tour="grid">
        <div className="grid min-w-[720px] grid-cols-[64px_repeat(6,1fr)]">
          <div className="border-b" />
          {DAYS.map((day, index) => (
            <div
              key={day}
              className={cn(
                'border-b border-l px-2 py-2 text-center text-xs font-medium',
                index === TODAY_INDEX && 'bg-primary/8 text-primary',
              )}
            >
              {day}
            </div>
          ))}
          {SLOTS.map(slot => (
            <div key={slot} className="contents">
              <div className="border-b px-2 py-2 text-right text-xs text-muted-foreground tabular-nums">{slot}</div>
              {DAYS.map((day, dayIndex) => {
                const appointment = APPOINTMENTS[`${dayIndex}-${slot}`]
                return (
                  <div key={day} className="min-h-14 border-b border-l p-1">
                    {appointment && (
                      <div
                        className={cn(
                          'flex h-full flex-col rounded-md border px-1.5 py-1 text-[11px] leading-tight',
                          TECHNICIAN_CLASSES[appointment.technician],
                        )}
                      >
                        <span className="truncate font-medium">{appointment.client}</span>
                        <span className="truncate text-muted-foreground">
                          {appointment.job}
                          {appointment.home && ' · Dom.'}
                        </span>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </Card>

      <div className="flex flex-wrap gap-4 text-xs text-muted-foreground" data-tour="legend">
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm bg-chart-1" /> Diego
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm bg-chart-2" /> Pablo
        </span>
        <span>Capacidad: 2 trabajos por franja · el asistente ofrece por WhatsApp solo las franjas libres.</span>
      </div>
    </SectionPreview>
  )
}
