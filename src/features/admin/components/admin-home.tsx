'use client'

import { CalendarCheck, FileText, MessagesSquare, TrendingUp, Wrench } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card'
import { StatCard } from '@/src/components/ui/stat-card'
import { StatusBadge, type StatusTone } from '@/src/components/ui/status-badge'
import { useCurrentUser } from '../hooks/use-current-user'
import { SectionPreview } from '../previews/section-preview'

const TODAY_JOBS: { time: string; client: string; vehicle: string; job: string; technician: string; place: string }[] =
  [
    {
      time: '09:00',
      client: 'Ezequiel Vera',
      vehicle: 'Renault Kangoo 2020',
      job: 'Luneta',
      technician: 'Diego',
      place: 'Local',
    },
    {
      time: '10:30',
      client: 'Transportes del Sur SRL',
      vehicle: 'Mercedes Sprinter 2019',
      job: 'Luneta',
      technician: 'Pablo',
      place: 'Domicilio',
    },
    {
      time: '12:00',
      client: 'Julieta Romero',
      vehicle: 'Renault Sandero 2019',
      job: 'Lateral delantero',
      technician: 'Diego',
      place: 'Local',
    },
    {
      time: '15:30',
      client: 'Hernán Quiroga',
      vehicle: 'Fiat Toro 2022',
      job: 'Parabrisas c/ sensor',
      technician: 'Pablo',
      place: 'Domicilio',
    },
  ]

const PENDING: { text: string; detail: string; tone: StatusTone; tag: string }[] = [
  {
    text: 'Sofía Herrera pidió hablar con un asesor',
    detail: 'WhatsApp · hace 5 min',
    tone: 'danger',
    tag: 'Asesor',
  },
  {
    text: 'Pedido sin coincidencia en el catálogo',
    detail: 'Peugeot 208 2023 · parabrisas con cámara',
    tone: 'warning',
    tag: 'Cotizar',
  },
  {
    text: 'Presupuesto P-0142 sin respuesta hace 48 h',
    detail: 'Se le envió el seguimiento automático',
    tone: 'info',
    tag: 'Seguimiento',
  },
  { text: 'Stock bajo: parabrisas FW04512', detail: 'Quedan 1 (mínimo 3)', tone: 'warning', tag: 'Stock' },
]

export function AdminHome() {
  const { data: user } = useCurrentUser()

  return (
    <SectionPreview href="/admin" title={user ? `Hola, ${user.name}` : 'Inicio'}>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4" data-tour="kpis">
        <StatCard label="Consultas hoy" value="23" hint="+4 que ayer" icon={MessagesSquare} />
        <StatCard label="Presupuestos enviados" value="11" hint="3 esperan cotización" icon={FileText} />
        <StatCard label="Conversión del mes" value="38 %" hint="presupuestos aceptados" icon={TrendingUp} />
        <StatCard label="Trabajos de hoy" value="4" hint="2 a domicilio" icon={Wrench} />
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3" data-tour="today-jobs">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarCheck className="size-4 text-muted-foreground" />
              Trabajos de hoy
            </CardTitle>
            <CardDescription>Turnos confirmados, por horario</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col divide-y">
            {TODAY_JOBS.map(job => (
              <div key={job.time} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
                <span className="w-12 font-display text-sm font-medium tabular-nums">{job.time}</span>
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-sm font-medium">{job.client}</span>
                  <span className="truncate text-xs text-muted-foreground">
                    {job.vehicle} · {job.job} · {job.technician}
                  </span>
                </div>
                <StatusBadge tone={job.place === 'Domicilio' ? 'info' : 'neutral'}>{job.place}</StatusBadge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2" data-tour="pending">
          <CardHeader>
            <CardTitle>Para atender</CardTitle>
            <CardDescription>Lo que el asistente no pudo resolver solo</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {PENDING.map(item => (
              <div key={item.text} className="flex items-start gap-3">
                <StatusBadge tone={item.tone} className="mt-0.5">
                  {item.tag}
                </StatusBadge>
                <div className="flex min-w-0 flex-col">
                  <span className="text-sm">{item.text}</span>
                  <span className="text-xs text-muted-foreground">{item.detail}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </SectionPreview>
  )
}
