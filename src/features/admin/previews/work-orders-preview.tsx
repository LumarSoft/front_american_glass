import { Plus } from 'lucide-react'
import { Button } from '@/src/components/ui/button'
import { Card } from '@/src/components/ui/card'
import { FilterChips } from '@/src/components/ui/filter-chips'
import { StatusBadge, type StatusTone } from '@/src/components/ui/status-badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/src/components/ui/table'
import { SectionPreview } from './section-preview'

type OrderStatus = 'Pendiente' | 'Esperando repuesto' | 'Confirmada' | 'En proceso' | 'Finalizada' | 'Cancelada'

const STATUS_TONE: Record<OrderStatus, StatusTone> = {
  Pendiente: 'warning',
  'Esperando repuesto': 'warning',
  Confirmada: 'info',
  'En proceso': 'info',
  Finalizada: 'success',
  Cancelada: 'neutral',
}

const ORDERS: {
  number: string
  client: string
  vehicle: string
  job: string
  technician: string
  place: string
  slot: string
  status: OrderStatus
}[] = [
  {
    number: 'OT-0104',
    client: 'Martín Gómez',
    vehicle: 'Toyota Hilux 2021 · AE123BC',
    job: 'Parabrisas c/ sensor',
    technician: 'Diego',
    place: 'Local',
    slot: 'Jue 03/12 09:00',
    status: 'Confirmada',
  },
  {
    number: 'OT-0103',
    client: 'Transportes del Sur SRL',
    vehicle: 'Mercedes Sprinter 2019 · AC456DE',
    job: 'Luneta',
    technician: 'Pablo',
    place: 'Domicilio · Av. Pellegrini 1450',
    slot: 'Hoy 10:30',
    status: 'En proceso',
  },
  {
    number: 'OT-0102',
    client: 'Carlos Ruiz',
    vehicle: 'Ford Ranger 2022 · AF678JK',
    job: 'Parabrisas c/ sensor',
    technician: '—',
    place: 'Domicilio · Funes',
    slot: 'Cuando llegue el repuesto',
    status: 'Esperando repuesto',
  },
  {
    number: 'OT-0101',
    client: 'Lucía Fernández',
    vehicle: 'VW Gol Trend 2016 · NOP345',
    job: 'Lateral delantero der.',
    technician: 'Diego',
    place: 'Local',
    slot: 'Ayer 12:00',
    status: 'Finalizada',
  },
  {
    number: 'OT-0098',
    client: 'Valeria Ortiz',
    vehicle: 'Chevrolet Onix 2018 · AA901LM',
    job: 'Parabrisas',
    technician: 'Pablo',
    place: 'Local',
    slot: '27/11 16:00',
    status: 'Cancelada',
  },
]

export function WorkOrdersPreview() {
  return (
    <SectionPreview
      href="/admin/ordenes"
      actions={
        <Button size="sm">
          <Plus />
          Nueva orden
        </Button>
      }
    >
      <FilterChips
        data-tour="filters"
        chips={[
          { label: 'Activas', count: 9 },
          { label: 'Pendientes', count: 1 },
          { label: 'Esperando repuesto', count: 1 },
          { label: 'Confirmadas', count: 5 },
          { label: 'En proceso', count: 2 },
          { label: 'Finalizadas', count: 58 },
          { label: 'Canceladas', count: 4 },
        ]}
      />

      <Card className="py-0" data-tour="table">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-4">Orden</TableHead>
              <TableHead>Cliente y vehículo</TableHead>
              <TableHead>Trabajo</TableHead>
              <TableHead>Técnico</TableHead>
              <TableHead>Modalidad</TableHead>
              <TableHead>Turno</TableHead>
              <TableHead className="pr-4">Estado</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ORDERS.map(order => (
              <TableRow key={order.number}>
                <TableCell className="pl-4 font-medium tabular-nums">{order.number}</TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium">{order.client}</span>
                    <span className="text-xs text-muted-foreground">{order.vehicle}</span>
                  </div>
                </TableCell>
                <TableCell>{order.job}</TableCell>
                <TableCell>{order.technician}</TableCell>
                <TableCell className="max-w-48 truncate">{order.place}</TableCell>
                <TableCell className="text-muted-foreground">{order.slot}</TableCell>
                <TableCell className="pr-4">
                  <StatusBadge tone={STATUS_TONE[order.status]}>{order.status}</StatusBadge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      <p className="text-sm text-muted-foreground" data-tour="closing">
        Al finalizar una orden se suben las fotos de antes y después, se descuenta el stock y el cliente recibe por
        WhatsApp el comprobante con la garantía.
      </p>
    </SectionPreview>
  )
}
