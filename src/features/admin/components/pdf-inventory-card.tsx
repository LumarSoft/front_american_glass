'use client'

import { useId } from 'react'
import { FileText, MessageCircle, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/src/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card'
import { Input } from '@/src/components/ui/input'
import { Label } from '@/src/components/ui/label'
import { Switch } from '@/src/components/ui/switch'
import { usePdfInventory } from '../hooks/use-pdf-inventory'
import type { PdfRow } from '../lib/pdf-inventory'

type TextField = Exclude<keyof PdfRow, 'sampleSent'>

const FIELDS: { field: TextField; label: string; placeholder: string }[] = [
  {
    field: 'kind',
    label: '¿Qué es este PDF?',
    placeholder: 'Ej.: presupuesto del proveedor, factura, orden de la aseguradora, remito',
  },
  { field: 'company', label: '¿De qué empresa viene?', placeholder: 'Ej.: el proveedor o la aseguradora que lo manda' },
  {
    field: 'where',
    label: '¿Dónde lo cargarían en el panel?',
    placeholder: 'Ej.: en la orden de trabajo, en stock, en el catálogo',
  },
  {
    field: 'purpose',
    label: '¿Para qué sirve? ¿Qué hay que hacer con sus datos?',
    placeholder: 'Ej.: avisarle al cliente que llegó el repuesto, actualizar el precio',
  },
]

// The most important open question: which PDFs they want to load, from whom, where and what for.
export function PdfInventoryCard() {
  const { rows, ready, updateRow, addRow, removeRow } = usePdfInventory()
  const id = useId()

  return (
    <Card className="border-primary/40 ring-1 ring-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <FileText className="size-5 text-primary" />
          Carga de PDFs: lo más importante
        </CardTitle>
        <CardDescription>
          American Glass trabaja con varios PDFs de distintas empresas (proveedores, aseguradoras…). Necesitamos saber
          cuáles son, de quién vienen, en qué parte del panel los cargarían y para qué sirve cada uno. Una fila por cada
          tipo de PDF y por cada empresa.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* Disabled until the saved answers arrive, so nothing typed meanwhile can overwrite them. */}
        <fieldset disabled={!ready} className="flex min-w-0 flex-col gap-3">
          <div className="flex items-start gap-2.5 rounded-lg bg-primary/8 px-3 py-2.5 text-sm">
            <MessageCircle className="mt-0.5 size-4 shrink-0 text-primary" />
            <p>
              <span className="font-medium">
                Pásenle a Nico por WhatsApp un PDF de ejemplo de cada tipo y de cada empresa.
              </span>{' '}
              <span className="text-muted-foreground">
                Con los archivos reales vemos qué datos se pueden sacar de cada uno.
              </span>
            </p>
          </div>

          {rows.map((row, index) => (
            <div key={index} className="flex flex-col gap-3 rounded-lg border p-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">PDF {index + 1}</span>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => removeRow(index)}
                  aria-label={`Quitar el PDF ${index + 1}`}
                >
                  <Trash2 />
                </Button>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {FIELDS.map(({ field, label, placeholder }) => (
                  <div key={field} className="flex flex-col gap-1.5">
                    <Label htmlFor={`${id}-${index}-${field}`}>{label}</Label>
                    <Input
                      id={`${id}-${index}-${field}`}
                      value={row[field]}
                      placeholder={placeholder}
                      onChange={event => updateRow(index, { [field]: event.target.value })}
                    />
                  </div>
                ))}
              </div>
              <label className="flex items-center gap-2.5 text-sm">
                <Switch
                  checked={row.sampleSent}
                  onCheckedChange={checked => updateRow(index, { sampleSent: checked })}
                />
                Ya le pasamos un ejemplo a Nico por WhatsApp
              </label>
            </div>
          ))}

          <Button variant="outline" size="sm" className="self-start" onClick={addRow}>
            <Plus />
            Agregar otro PDF
          </Button>
        </fieldset>
      </CardContent>
    </Card>
  )
}
