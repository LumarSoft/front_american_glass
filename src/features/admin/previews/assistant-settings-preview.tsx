import { Pencil, Plus } from 'lucide-react'
import { Button } from '@/src/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card'
import { Input } from '@/src/components/ui/input'
import { Label } from '@/src/components/ui/label'
import { Switch } from '@/src/components/ui/switch'
import { SectionPreview } from './section-preview'

const FAQS = [
  {
    question: '¿Cuánto tarda el cambio de parabrisas?',
    answer: 'Entre 1 y 2 horas. Recomendamos no lavar el vehículo durante 24 h.',
  },
  {
    question: '¿Hacen colocación a domicilio?',
    answer: 'Sí, en Rosario y Gran Rosario, con un recargo según la zona.',
  },
  {
    question: '¿Qué garantía tiene el trabajo?',
    answer: '12 meses sobre la colocación por filtraciones y ruidos.',
  },
  {
    question: '¿Qué medios de pago aceptan?',
    answer: 'Efectivo, transferencia, débito y crédito hasta en 3 cuotas.',
  },
]

const HOURS = [
  { days: 'Lunes a viernes', hours: '08:00 a 18:00' },
  { days: 'Sábados', hours: '08:00 a 13:00' },
  { days: 'Domingos y feriados', hours: 'Cerrado' },
]

export function AssistantSettingsPreview() {
  return (
    <SectionPreview href="/admin/configuracion/asistente">
      <div className="grid gap-4 lg:grid-cols-2">
        <Card data-tour="identity">
          <CardHeader>
            <CardTitle>Identidad</CardTitle>
            <CardDescription>Cómo se presenta el asistente en WhatsApp</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4 rounded-lg border p-3">
              <div className="flex flex-col">
                <span className="text-sm font-medium">Asistente activo</span>
                <span className="text-xs text-muted-foreground">Si lo pausás, los mensajes quedan para el equipo</span>
              </div>
              <Switch defaultChecked aria-label="Asistente activo" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="assistant-name">Nombre</Label>
              <Input id="assistant-name" defaultValue="Vidrio" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="assistant-welcome">Mensaje de bienvenida</Label>
              <Input
                id="assistant-welcome"
                defaultValue="¡Hola! Soy Vidrio, el asistente de American Glass. ¿En qué te ayudo?"
              />
            </div>
          </CardContent>
        </Card>

        <Card data-tour="hours">
          <CardHeader>
            <CardTitle>Horarios de atención</CardTitle>
            <CardDescription>Fuera de horario el asistente avisa y deja el pedido registrado</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col divide-y text-sm">
            {HOURS.map(row => (
              <div key={row.days} className="flex justify-between gap-4 py-2.5 first:pt-0 last:pb-0">
                <span>{row.days}</span>
                <span className="text-muted-foreground">{row.hours}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card data-tour="faqs">
        <CardHeader>
          <CardTitle>Preguntas frecuentes</CardTitle>
          <CardDescription>El asistente responde solo con lo que está cargado acá</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {FAQS.map(faq => (
            <div key={faq.question} className="flex items-start justify-between gap-3 rounded-lg border p-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-medium">{faq.question}</span>
                <span className="text-sm text-muted-foreground">{faq.answer}</span>
              </div>
              <Button variant="ghost" size="icon-sm" aria-label="Editar pregunta">
                <Pencil />
              </Button>
            </div>
          ))}
          <Button variant="outline" size="sm" className="self-start">
            <Plus />
            Agregar pregunta
          </Button>
        </CardContent>
      </Card>
    </SectionPreview>
  )
}
