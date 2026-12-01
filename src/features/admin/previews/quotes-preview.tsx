import { CircleAlert, Plus } from 'lucide-react'
import { Button } from '@/src/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card'
import { FilterChips } from '@/src/components/ui/filter-chips'
import { StatusBadge, type StatusTone } from '@/src/components/ui/status-badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/src/components/ui/table'
import { SectionPreview } from './section-preview'

type QuoteStatus = 'Por cotizar' | 'Enviado' | 'Aceptado' | 'Vencido'

const STATUS_TONE: Record<QuoteStatus, StatusTone> = {
  'Por cotizar': 'warning',
  Enviado: 'info',
  Aceptado: 'success',
  Vencido: 'neutral',
}

const QUOTES: {
  number: string
  client: string
  vehicle: string
  glass: string
  place: string
  total: string
  status: QuoteStatus
  date: string
}[] = [
  {
    number: '—',
    client: 'Sofía Herrera',
    vehicle: 'Peugeot 208 2023',
    glass: 'Parabrisas c/ cámara',
    place: 'Local',
    total: '—',
    status: 'Por cotizar',
    date: 'Hoy 10:12',
  },
  {
    number: 'P-0152',
    client: 'Martín Gómez',
    vehicle: 'Toyota Hilux 2021',
    glass: 'Parabrisas c/ sensor',
    place: 'Local',
    total: '$ 412.000',
    status: 'Aceptado',
    date: 'Hoy 10:34',
  },
  {
    number: 'P-0151',
    client: 'Ferretería Central SA',
    vehicle: 'Fiat Fiorino 2021',
    glass: 'Parabrisas',
    place: 'Domicilio',
    total: '$ 221.000',
    status: 'Enviado',
    date: 'Hoy 09:58',
  },
  {
    number: 'P-0149',
    client: 'Carlos Ruiz',
    vehicle: 'Ford Ranger 2022',
    glass: 'Parabrisas c/ sensor',
    place: 'Domicilio',
    total: '$ 455.000',
    status: 'Aceptado',
    date: 'Ayer',
  },
  {
    number: 'P-0142',
    client: 'Nicolás Benítez',
    vehicle: 'Fiat Cronos 2020',
    glass: 'Lateral trasero izq.',
    place: 'Local',
    total: '$ 96.000',
    status: 'Enviado',
    date: 'Hace 2 días',
  },
  {
    number: 'P-0128',
    client: 'Valeria Ortiz',
    vehicle: 'Chevrolet Onix 2018',
    glass: 'Parabrisas',
    place: 'Local',
    total: '$ 238.000',
    status: 'Vencido',
    date: 'Hace 9 días',
  },
]

export function QuotesPreview() {
  return (
    <SectionPreview
      href="/admin/presupuestos"
      actions={
        <Button size="sm">
          <Plus />
          Nuevo presupuesto
        </Button>
      }
    >
      <Card className="border-warning/40 bg-warning/5" data-tour="pending-quote">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CircleAlert className="size-4 text-warning" />1 pedido espera cotización
          </CardTitle>
          <CardDescription>
            Sofía Herrera · Peugeot 208 2023 · parabrisas con cámara: no hay coincidencia exacta en el catálogo. Al
            completarlo, la plataforma le envía el PDF por WhatsApp.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button size="sm" variant="outline">
            Completar presupuesto
          </Button>
        </CardContent>
      </Card>

      <FilterChips
        data-tour="filters"
        chips={[
          { label: 'Todos', count: 157 },
          { label: 'Por cotizar', count: 1 },
          { label: 'Enviados', count: 64 },
          { label: 'Aceptados', count: 60 },
          { label: 'Vencidos', count: 32 },
        ]}
      />

      <Card className="py-0" data-tour="table">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-4">Nº</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>Cristal</TableHead>
              <TableHead>Colocación</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="pr-4">Fecha</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {QUOTES.map(quote => (
              <TableRow key={quote.client}>
                <TableCell className="pl-4 font-medium tabular-nums">{quote.number}</TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium">{quote.client}</span>
                    <span className="text-xs text-muted-foreground">{quote.vehicle}</span>
                  </div>
                </TableCell>
                <TableCell>{quote.glass}</TableCell>
                <TableCell>{quote.place}</TableCell>
                <TableCell className="text-right tabular-nums">{quote.total}</TableCell>
                <TableCell>
                  <StatusBadge tone={STATUS_TONE[quote.status]}>{quote.status}</StatusBadge>
                </TableCell>
                <TableCell className="pr-4 text-muted-foreground">{quote.date}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </SectionPreview>
  )
}
