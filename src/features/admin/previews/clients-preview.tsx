import { Car, Plus, Search } from 'lucide-react'
import { Button } from '@/src/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card'
import { Input } from '@/src/components/ui/input'
import { StatusBadge, type StatusTone } from '@/src/components/ui/status-badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/src/components/ui/table'
import { SectionPreview } from './section-preview'

type ClientType = 'Particular' | 'Empresa' | 'Asegurado'

const TYPE_TONE: Record<ClientType, StatusTone> = { Particular: 'neutral', Empresa: 'info', Asegurado: 'success' }

const CLIENTS: { name: string; type: ClientType; phone: string; plates: string[]; lastJob: string }[] = [
  {
    name: 'Martín Gómez',
    type: 'Particular',
    phone: '+54 9 341 555-0142',
    plates: ['AE123BC'],
    lastJob: 'Parabrisas · hoy',
  },
  {
    name: 'Transportes del Sur SRL',
    type: 'Empresa',
    phone: '+54 9 341 555-0170',
    plates: ['AC456DE', 'AD789FG', 'AB012HI'],
    lastJob: 'Luneta · hoy',
  },
  {
    name: 'Lucía Fernández',
    type: 'Asegurado',
    phone: '+54 9 341 555-0133',
    plates: ['NOP345'],
    lastJob: 'Lateral · ayer',
  },
  {
    name: 'Carlos Ruiz',
    type: 'Asegurado',
    phone: '+54 9 341 555-0161',
    plates: ['AF678JK'],
    lastJob: 'Parabrisas · sin turno',
  },
  { name: 'Valeria Ortiz', type: 'Particular', phone: '+54 9 341 555-0109', plates: ['AA901LM'], lastJob: '—' },
]

const HISTORY = [
  { date: '01/12', text: 'Presupuesto P-0152 aceptado · $ 412.000' },
  { date: '01/12', text: 'Turno: jueves 03/12 09:00 en el local' },
  { date: '14/03', text: 'Trabajo OT-0087 · cambio de luneta · finalizado' },
]

export function ClientsPreview() {
  return (
    <SectionPreview
      href="/admin/clientes"
      actions={
        <Button size="sm">
          <Plus />
          Nuevo cliente
        </Button>
      }
    >
      <div className="relative max-w-md" data-tour="search">
        <Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Buscar por nombre, teléfono o patente" className="pl-8" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1fr_340px]">
        <Card className="py-0" data-tour="table">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-4">Cliente</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Vehículos</TableHead>
                <TableHead className="pr-4">Último movimiento</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {CLIENTS.map((client, index) => (
                <TableRow key={client.name} data-state={index === 0 ? 'selected' : undefined}>
                  <TableCell className="pl-4">
                    <div className="flex flex-col">
                      <span className="font-medium">{client.name}</span>
                      <span className="text-xs text-muted-foreground">{client.phone}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <StatusBadge tone={TYPE_TONE[client.type]}>{client.type}</StatusBadge>
                  </TableCell>
                  <TableCell className="font-mono text-xs">{client.plates.join(' · ')}</TableCell>
                  <TableCell className="pr-4 text-muted-foreground">{client.lastJob}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        <Card data-tour="detail">
          <CardHeader>
            <CardTitle>Martín Gómez</CardTitle>
            <CardDescription>Particular · alta automática por WhatsApp el 14/03</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 text-sm">
            <div className="flex items-center gap-3 rounded-lg border p-2.5">
              <Car className="size-4 text-muted-foreground" />
              <div className="flex flex-col">
                <span className="font-medium">Toyota Hilux 2021</span>
                <span className="font-mono text-xs text-muted-foreground">AE123BC</span>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-xs font-medium text-muted-foreground uppercase">Historial</span>
              {HISTORY.map(entry => (
                <div key={entry.text} className="flex gap-3">
                  <span className="w-10 shrink-0 text-xs text-muted-foreground tabular-nums">{entry.date}</span>
                  <span>{entry.text}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </SectionPreview>
  )
}
