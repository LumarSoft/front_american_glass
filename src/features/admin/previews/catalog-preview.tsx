import { CircleAlert, FileSpreadsheet, Search, Upload } from 'lucide-react'
import { Button } from '@/src/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card'
import { Input } from '@/src/components/ui/input'
import { StatusBadge } from '@/src/components/ui/status-badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/src/components/ui/table'
import { SectionPreview } from './section-preview'

const PRODUCTS: { code: string; type: string; fits: string; features: string[]; price: string; fitting: string }[] = [
  {
    code: 'FW04512',
    type: 'Parabrisas',
    fits: 'Toyota Hilux 2016–2024',
    features: ['Sensor de lluvia'],
    price: '$ 352.000',
    fitting: '$ 60.000',
  },
  {
    code: 'FW03877',
    type: 'Parabrisas',
    fits: 'VW Gol Trend 2009–2023',
    features: [],
    price: '$ 178.000',
    fitting: '$ 45.000',
  },
  {
    code: 'BW01290',
    type: 'Luneta',
    fits: 'Mercedes Sprinter 2012–2023',
    features: ['Calefaccionada'],
    price: '$ 238.500',
    fitting: '$ 60.000',
  },
  {
    code: 'FW05120',
    type: 'Parabrisas',
    fits: 'Peugeot 208 2020–2024',
    features: ['Cámara', 'Sensor de lluvia'],
    price: '$ 410.000',
    fitting: '$ 65.000',
  },
  {
    code: 'DD02233',
    type: 'Lateral',
    fits: 'VW Gol Trend 2009–2023',
    features: [],
    price: '$ 51.000',
    fitting: '$ 25.000',
  },
]

const PRICE_RULES = [
  { rule: 'Colocación a domicilio', value: '+ $ 15.000 en Rosario · + $ 30.000 en Gran Rosario' },
  { rule: 'Pago en efectivo o transferencia', value: '− 10 %' },
  { rule: 'Tarjeta en 3 cuotas', value: '+ 12 %' },
  { rule: 'Convenio Aseguradora Andina', value: '− 8 % sobre el cristal' },
]

export function CatalogPreview() {
  return (
    <SectionPreview
      href="/admin/catalogo"
      actions={
        <Button size="sm">
          <Upload />
          Importar lista de precios
        </Button>
      }
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <Card data-tour="import">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileSpreadsheet className="size-4 text-muted-foreground" />
              Última importación
            </CardTitle>
            <CardDescription>lista-precios-noviembre.xlsx · 28/11 por Laura</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2 text-sm">
            <div className="flex flex-wrap gap-2">
              <StatusBadge tone="success">1.245 productos actualizados</StatusBadge>
              <StatusBadge tone="warning">3 filas con errores</StatusBadge>
            </div>
            <p className="flex items-start gap-2 text-muted-foreground">
              <CircleAlert className="mt-0.5 size-4 shrink-0 text-warning" />
              Fila 214: falta el precio de colocación · Fila 530: año inválido · Fila 871: código repetido
            </p>
          </CardContent>
        </Card>

        <Card data-tour="rules">
          <CardHeader>
            <CardTitle>Reglas de precio</CardTitle>
            <CardDescription>Se aplican solas al armar cada presupuesto</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col divide-y text-sm">
            {PRICE_RULES.map(item => (
              <div
                key={item.rule}
                className="flex flex-wrap justify-between gap-x-4 gap-y-0.5 py-2 first:pt-0 last:pb-0"
              >
                <span>{item.rule}</span>
                <span className="text-muted-foreground">{item.value}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Buscar por código, marca, modelo o año" className="pl-8" />
      </div>

      <Card className="py-0" data-tour="table">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-4">Código</TableHead>
              <TableHead>Cristal</TableHead>
              <TableHead>Vehículos compatibles</TableHead>
              <TableHead>Características</TableHead>
              <TableHead className="text-right">Precio</TableHead>
              <TableHead className="pr-4 text-right">Colocación</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {PRODUCTS.map(product => (
              <TableRow key={product.code}>
                <TableCell className="pl-4 font-mono text-xs">{product.code}</TableCell>
                <TableCell className="font-medium">{product.type}</TableCell>
                <TableCell>{product.fits}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {product.features.length === 0 && <span className="text-muted-foreground">—</span>}
                    {product.features.map(feature => (
                      <StatusBadge key={feature} tone="neutral">
                        {feature}
                      </StatusBadge>
                    ))}
                  </div>
                </TableCell>
                <TableCell className="text-right tabular-nums">{product.price}</TableCell>
                <TableCell className="pr-4 text-right tabular-nums">{product.fitting}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </SectionPreview>
  )
}
