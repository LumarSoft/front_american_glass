import { ArrowDownLeft, ArrowUpRight, Plus, Search, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/src/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card'
import { Input } from '@/src/components/ui/input'
import { StatCard } from '@/src/components/ui/stat-card'
import { StatusBadge, type StatusTone } from '@/src/components/ui/status-badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/src/components/ui/table'
import { SectionPreview } from './section-preview'

const PRODUCTS: { code: string; name: string; fits: string; stock: number; min: number }[] = [
  { code: 'FW04512', name: 'Parabrisas c/ sensor', fits: 'Toyota Hilux 2016–2024', stock: 1, min: 3 },
  { code: 'FW03877', name: 'Parabrisas', fits: 'VW Gol Trend 2009–2023', stock: 6, min: 3 },
  { code: 'BW01290', name: 'Luneta térmica', fits: 'Mercedes Sprinter 2012–2023', stock: 2, min: 1 },
  { code: 'FW05120', name: 'Parabrisas c/ cámara', fits: 'Peugeot 208 2020–2024', stock: 0, min: 2 },
  { code: 'DD02233', name: 'Lateral del. der.', fits: 'VW Gol Trend 2009–2023', stock: 4, min: 2 },
  { code: 'FW04780', name: 'Parabrisas c/ sensor', fits: 'Ford Ranger 2019–2024', stock: 3, min: 2 },
]

function stockStatus(stock: number, min: number): { label: string; tone: StatusTone } {
  if (stock === 0) return { label: 'A pedido', tone: 'danger' }
  if (stock < min) return { label: 'Bajo mínimo', tone: 'warning' }
  return { label: 'En stock', tone: 'success' }
}

const MOVEMENTS: { kind: 'in' | 'out'; text: string; detail: string }[] = [
  { kind: 'out', text: '−1 DD02233', detail: 'OT-0101 finalizada · ayer' },
  { kind: 'in', text: '+4 FW04780', detail: 'Ingreso de proveedor · 28/11' },
  { kind: 'out', text: '−1 FW04512', detail: 'OT-0099 finalizada · 27/11' },
]

export function StockPreview() {
  return (
    <SectionPreview
      href="/admin/stock"
      actions={
        <>
          <Button size="sm" variant="outline">
            <SlidersHorizontal />
            Ajuste
          </Button>
          <Button size="sm">
            <Plus />
            Registrar ingreso
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4" data-tour="kpis">
        <StatCard label="Productos" value="186" hint="con stock cargado" />
        <StatCard label="Bajo mínimo" value="7" hint="conviene reponer" />
        <StatCard label="Sin stock" value="3" hint="se cotizan a pedido" />
        <StatCard label="Más vendido" value="FW03877" hint="Gol Trend · 9 este mes" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1fr_300px]">
        <div className="flex flex-col gap-3">
          <div className="relative max-w-md">
            <Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Buscar por código o vehículo" className="pl-8" />
          </div>
          <Card className="py-0" data-tour="table">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-4">Código</TableHead>
                  <TableHead>Producto</TableHead>
                  <TableHead className="text-right">Stock</TableHead>
                  <TableHead className="text-right">Mínimo</TableHead>
                  <TableHead className="pr-4">Estado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {PRODUCTS.map(product => {
                  const status = stockStatus(product.stock, product.min)
                  return (
                    <TableRow key={product.code}>
                      <TableCell className="pl-4 font-mono text-xs">{product.code}</TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-medium">{product.name}</span>
                          <span className="text-xs text-muted-foreground">{product.fits}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-medium tabular-nums">{product.stock}</TableCell>
                      <TableCell className="text-right text-muted-foreground tabular-nums">{product.min}</TableCell>
                      <TableCell className="pr-4">
                        <StatusBadge tone={status.tone}>{status.label}</StatusBadge>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </Card>
        </div>

        <Card data-tour="movements">
          <CardHeader>
            <CardTitle>Últimos movimientos</CardTitle>
            <CardDescription>El stock se descuenta solo al cerrar cada orden</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {MOVEMENTS.map(movement => (
              <div key={movement.text + movement.detail} className="flex items-start gap-2.5">
                {movement.kind === 'in' ? (
                  <ArrowDownLeft className="mt-0.5 size-4 text-success" />
                ) : (
                  <ArrowUpRight className="mt-0.5 size-4 text-muted-foreground" />
                )}
                <div className="flex flex-col">
                  <span className="font-mono text-xs font-medium">{movement.text}</span>
                  <span className="text-xs text-muted-foreground">{movement.detail}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </SectionPreview>
  )
}
