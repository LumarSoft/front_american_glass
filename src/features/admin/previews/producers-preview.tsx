import { Link2, Plus } from 'lucide-react'
import { Button } from '@/src/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card'
import { FilterChips } from '@/src/components/ui/filter-chips'
import { StatusBadge } from '@/src/components/ui/status-badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/src/components/ui/table'
import { SectionPreview } from './section-preview'

const PRODUCERS: { name: string; company: string; agreement: string; month: number; total: number; active: number }[] =
  [
    {
      name: 'Andrea Molina',
      company: 'Aseguradora Andina',
      agreement: '− 8 % sobre el cristal',
      month: 14,
      total: 96,
      active: 3,
    },
    {
      name: 'Ricardo Paz',
      company: 'Seguros del Litoral',
      agreement: 'Colocación sin cargo',
      month: 9,
      total: 61,
      active: 2,
    },
    {
      name: 'Gabriela Sosa',
      company: 'Productora independiente',
      agreement: '—',
      month: 5,
      total: 22,
      active: 1,
    },
    {
      name: 'Transportes del Sur SRL',
      company: 'Empresa con convenio',
      agreement: 'Precio de flota',
      month: 4,
      total: 18,
      active: 1,
    },
  ]

export function ProducersPreview() {
  return (
    <SectionPreview
      href="/admin/productores"
      actions={
        <Button size="sm">
          <Plus />
          Nuevo productor o convenio
        </Button>
      }
    >
      <FilterChips
        chips={[
          { label: 'Todos', count: 12 },
          { label: 'Productores', count: 8 },
          { label: 'Compañías', count: 2 },
          { label: 'Empresas', count: 2 },
        ]}
      />

      <Card className="py-0" data-tour="table">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-4">Productor o empresa</TableHead>
              <TableHead>Condición especial</TableHead>
              <TableHead className="text-right">Este mes</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead>En curso</TableHead>
              <TableHead className="pr-4 text-right">Link de derivación</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {PRODUCERS.map(producer => (
              <TableRow key={producer.name}>
                <TableCell className="pl-4">
                  <div className="flex flex-col">
                    <span className="font-medium">{producer.name}</span>
                    <span className="text-xs text-muted-foreground">{producer.company}</span>
                  </div>
                </TableCell>
                <TableCell>{producer.agreement}</TableCell>
                <TableCell className="text-right tabular-nums">{producer.month}</TableCell>
                <TableCell className="text-right tabular-nums">{producer.total}</TableCell>
                <TableCell>
                  <StatusBadge tone="info">{producer.active} trabajos</StatusBadge>
                </TableCell>
                <TableCell className="pr-4 text-right">
                  <Button variant="outline" size="xs">
                    <Link2 />
                    Copiar link
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      <Card data-tour="link">
        <CardHeader>
          <CardTitle>Cómo funciona el link de derivación</CardTitle>
          <CardDescription>
            Cada productor comparte su link con el asegurado. Quien escribe por ese link queda asignado al productor,
            con su condición especial aplicada al presupuesto, y el productor puede consultar el estado de esos
            trabajos.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <code className="rounded-md bg-muted px-2 py-1 font-mono text-xs">
            wa.me/5493415550100?text=Ref%20AMOLINA
          </code>
        </CardContent>
      </Card>
    </SectionPreview>
  )
}
