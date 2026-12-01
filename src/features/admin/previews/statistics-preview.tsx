import { Download } from 'lucide-react'
import { Button } from '@/src/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card'
import { FilterChips } from '@/src/components/ui/filter-chips'
import { StatCard } from '@/src/components/ui/stat-card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/src/components/ui/table'
import { SectionPreview } from './section-preview'

const MONTHLY: { month: string; quoted: number; closed: number }[] = [
  { month: 'Jun', quoted: 9.8, closed: 3.9 },
  { month: 'Jul', quoted: 11.2, closed: 4.6 },
  { month: 'Ago', quoted: 10.4, closed: 4.1 },
  { month: 'Sep', quoted: 12.9, closed: 5.3 },
  { month: 'Oct', quoted: 14.1, closed: 5.8 },
  { month: 'Nov', quoted: 15.6, closed: 6.4 },
]
const MAX_MONTHLY = Math.max(...MONTHLY.map(row => row.quoted))

const BY_PRODUCER = [
  { name: 'Andrea Molina', company: 'Aseguradora Andina', jobs: 14, amount: '$ 3.920.000' },
  { name: 'Ricardo Paz', company: 'Seguros del Litoral', jobs: 9, amount: '$ 2.480.000' },
  { name: 'Gabriela Sosa', company: 'Productora independiente', jobs: 5, amount: '$ 1.310.000' },
]

const BY_TECHNICIAN = [
  { name: 'Diego', jobs: 31, onTime: '97 %', rating: '4,8' },
  { name: 'Pablo', jobs: 27, onTime: '93 %', rating: '4,6' },
]

const MESSAGES_USED = 1240
const MESSAGES_PLAN = 2000

export function StatisticsPreview() {
  return (
    <SectionPreview
      href="/admin/estadisticas"
      actions={
        <Button variant="outline" size="sm">
          <Download />
          Exportar a Excel
        </Button>
      }
    >
      <FilterChips
        data-tour="period"
        chips={[{ label: 'Este mes' }, { label: 'Mes anterior' }, { label: 'Últimos 6 meses' }]}
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4" data-tour="kpis">
        <StatCard label="Consultas" value="412" hint="+12 % vs. octubre" />
        <StatCard label="Presupuestos aceptados" value="38 %" hint="157 enviados · 60 aceptados" />
        <StatCard label="Monto cerrado" value="$ 6,4 M" hint="+10 % vs. octubre" />
        <StatCard label="Respuesta promedio" value="1 min" hint="asesor humano: 14 min" />
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3" data-tour="chart">
          <CardHeader>
            <CardTitle>Presupuestado vs. cerrado</CardTitle>
            <CardDescription>Millones de pesos por mes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex h-44 items-end gap-3">
              {MONTHLY.map(row => (
                <div key={row.month} className="flex flex-1 flex-col items-center gap-1.5">
                  <div className="flex h-36 w-full items-end justify-center gap-1">
                    <div
                      className="w-1/3 max-w-4 rounded-t-sm bg-chart-3"
                      style={{ height: `${(row.quoted / MAX_MONTHLY) * 100}%` }}
                      title={`Presupuestado: $ ${row.quoted} M`}
                    />
                    <div
                      className="w-1/3 max-w-4 rounded-t-sm bg-chart-1"
                      style={{ height: `${(row.closed / MAX_MONTHLY) * 100}%` }}
                      title={`Cerrado: $ ${row.closed} M`}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">{row.month}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-sm bg-chart-3" /> Presupuestado
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-sm bg-chart-1" /> Cerrado
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2" data-tour="messages">
          <CardHeader>
            <CardTitle>Mensajes de WhatsApp</CardTitle>
            <CardDescription>Consumo del mes del número principal</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between">
              <span className="font-display text-2xl font-semibold tabular-nums">
                {MESSAGES_USED.toLocaleString('es-AR')}
              </span>
              <span className="text-sm text-muted-foreground">de {MESSAGES_PLAN.toLocaleString('es-AR')}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${(MESSAGES_USED / MESSAGES_PLAN) * 100}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Al ritmo actual se llega a unos 1.650 mensajes a fin de mes, dentro del plan.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2" data-tour="rankings">
        <Card>
          <CardHeader>
            <CardTitle>Por productor</CardTitle>
            <CardDescription>Trabajos derivados este mes</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Productor</TableHead>
                  <TableHead className="text-right">Trabajos</TableHead>
                  <TableHead className="text-right">Monto</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {BY_PRODUCER.map(row => (
                  <TableRow key={row.name}>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium">{row.name}</span>
                        <span className="text-xs text-muted-foreground">{row.company}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right tabular-nums">{row.jobs}</TableCell>
                    <TableCell className="text-right tabular-nums">{row.amount}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Por técnico</CardTitle>
            <CardDescription>Trabajos terminados y calificación de la encuesta</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Técnico</TableHead>
                  <TableHead className="text-right">Trabajos</TableHead>
                  <TableHead className="text-right">A horario</TableHead>
                  <TableHead className="text-right">Calificación</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {BY_TECHNICIAN.map(row => (
                  <TableRow key={row.name}>
                    <TableCell className="font-medium">{row.name}</TableCell>
                    <TableCell className="text-right tabular-nums">{row.jobs}</TableCell>
                    <TableCell className="text-right tabular-nums">{row.onTime}</TableCell>
                    <TableCell className="text-right tabular-nums">{row.rating}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </SectionPreview>
  )
}
