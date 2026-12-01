import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card'
import { StatusBadge, type StatusTone } from '@/src/components/ui/status-badge'
import { Switch } from '@/src/components/ui/switch'
import { SectionPreview } from './section-preview'

type TemplateStatus = 'Aprobada por Meta' | 'En revisión' | 'Interna'

const TEMPLATE_TONE: Record<TemplateStatus, StatusTone> = {
  'Aprobada por Meta': 'success',
  'En revisión': 'warning',
  Interna: 'neutral',
}

const CLIENT_NOTIFICATIONS: { name: string; when: string; example: string; status: TemplateStatus; on: boolean }[] = [
  {
    name: 'Presupuesto enviado',
    when: 'Al enviar un presupuesto',
    example: 'Hola Martín, te enviamos el presupuesto P-0152 por $ 412.000. Tiene validez hasta el 08/12.',
    status: 'Aprobada por Meta',
    on: true,
  },
  {
    name: 'Turno confirmado',
    when: 'Al asignar el turno',
    example: 'Tu turno quedó para el jueves 03/12 a las 09:00 en nuestro local de Av. Ejemplo 1234.',
    status: 'Aprobada por Meta',
    on: true,
  },
  {
    name: 'Recordatorio del turno',
    when: 'El día anterior, 18:00',
    example: 'Te recordamos tu turno de mañana a las 09:00. [Confirmo] [Pedir otro horario]',
    status: 'Aprobada por Meta',
    on: true,
  },
  {
    name: 'Trabajo terminado',
    when: 'Al finalizar la orden',
    example: '¡Listo! Te dejamos el comprobante con las fotos y la garantía de 12 meses.',
    status: 'En revisión',
    on: true,
  },
  {
    name: 'Seguimiento de presupuesto',
    when: '48 h sin respuesta',
    example: 'Hola Nicolás, ¿pudiste ver el presupuesto? Si querés, te reservamos un turno esta semana.',
    status: 'Aprobada por Meta',
    on: true,
  },
  {
    name: 'Encuesta de satisfacción',
    when: '1 día después del trabajo',
    example: '¿Cómo calificarías el trabajo del 1 al 5? Con 4 o 5 te invitamos a dejar una reseña en Google.',
    status: 'En revisión',
    on: false,
  },
]

const INTERNAL_ALERTS = [
  'Nueva solicitud por WhatsApp',
  'Cliente que pide hablar con un asesor',
  'Turnos del día (8:00)',
  'Stock bajo el mínimo',
  'Calificación baja en la encuesta',
]

export function NotificationSettingsPreview() {
  return (
    <SectionPreview href="/admin/configuracion/notificaciones">
      <Card data-tour="client-notifications">
        <CardHeader>
          <CardTitle>Avisos al cliente por WhatsApp</CardTitle>
          <CardDescription>
            Los avisos que salen fuera de una conversación usan plantillas que Meta tiene que aprobar
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {CLIENT_NOTIFICATIONS.map(notification => (
            <div key={notification.name} className="flex items-start gap-3 rounded-lg border p-3">
              <Switch defaultChecked={notification.on} aria-label={notification.name} className="mt-0.5" />
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-sm font-medium">{notification.name}</span>
                  <span className="text-xs text-muted-foreground">{notification.when}</span>
                  <StatusBadge tone={TEMPLATE_TONE[notification.status]} className="sm:ml-auto">
                    {notification.status}
                  </StatusBadge>
                </div>
                <p className="rounded-md bg-muted/60 px-2.5 py-1.5 text-sm text-muted-foreground">
                  {notification.example}
                </p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card data-tour="internal-alerts">
        <CardHeader>
          <CardTitle>Alertas internas</CardTitle>
          <CardDescription>Le llegan al equipo en el panel</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-2 sm:grid-cols-2">
          {INTERNAL_ALERTS.map(alert => (
            <label key={alert} className="flex items-center justify-between gap-3 rounded-lg border p-3 text-sm">
              {alert}
              <Switch defaultChecked aria-label={alert} />
            </label>
          ))}
        </CardContent>
      </Card>
    </SectionPreview>
  )
}
