import { Plus } from 'lucide-react'
import { Button } from '@/src/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card'
import { StatusBadge, type StatusTone } from '@/src/components/ui/status-badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/src/components/ui/table'
import { SectionPreview } from './section-preview'

type Role = 'Administración' | 'Atención' | 'Técnico' | 'Productor'

const ROLE_TONE: Record<Role, StatusTone> = {
  Administración: 'info',
  Atención: 'success',
  Técnico: 'neutral',
  Productor: 'warning',
}

const USERS: { name: string; email: string; role: Role; lastSeen: string }[] = [
  { name: 'Roberto Álvarez', email: 'roberto@ejemplo.com', role: 'Administración', lastSeen: 'Ahora' },
  { name: 'Laura Giménez', email: 'laura@ejemplo.com', role: 'Atención', lastSeen: 'Hace 10 min' },
  { name: 'Diego Acosta', email: 'diego@ejemplo.com', role: 'Técnico', lastSeen: 'Hoy 08:12' },
  { name: 'Pablo Ríos', email: 'pablo@ejemplo.com', role: 'Técnico', lastSeen: 'Ayer' },
  { name: 'Andrea Molina', email: 'andrea@ejemplo.com', role: 'Productor', lastSeen: 'Hace 3 días' },
]

const ROLE_ACCESS: { role: Role; access: string }[] = [
  { role: 'Administración', access: 'Todo el panel, incluida la configuración y las estadísticas' },
  { role: 'Atención', access: 'WhatsApp, presupuestos, clientes, órdenes y agenda' },
  { role: 'Técnico', access: 'Sus órdenes y su agenda, con carga de fotos desde el celular' },
  { role: 'Productor', access: 'Solo el estado de los trabajos que derivó' },
]

const TECHNICIANS = [
  { name: 'Diego Acosta', schedule: 'Lun a sáb', capacity: '1 trabajo por franja', home: 'No' },
  { name: 'Pablo Ríos', schedule: 'Lun a vie', capacity: '1 trabajo por franja', home: 'Sí, Rosario y Funes' },
]

export function UserSettingsPreview() {
  return (
    <SectionPreview
      href="/admin/configuracion/usuarios"
      actions={
        <Button size="sm">
          <Plus />
          Invitar usuario
        </Button>
      }
    >
      <Card className="py-0" data-tour="table">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-4">Usuario</TableHead>
              <TableHead>Rol</TableHead>
              <TableHead className="pr-4">Último ingreso</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {USERS.map(user => (
              <TableRow key={user.email}>
                <TableCell className="pl-4">
                  <div className="flex flex-col">
                    <span className="font-medium">{user.name}</span>
                    <span className="text-xs text-muted-foreground">{user.email}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <StatusBadge tone={ROLE_TONE[user.role]}>{user.role}</StatusBadge>
                </TableCell>
                <TableCell className="pr-4 text-muted-foreground">{user.lastSeen}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card data-tour="roles">
          <CardHeader>
            <CardTitle>Qué ve cada rol</CardTitle>
            <CardDescription>Usuarios sin límite; cada uno entra con su rol</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2.5 text-sm">
            {ROLE_ACCESS.map(item => (
              <div key={item.role} className="flex items-start gap-3">
                <StatusBadge tone={ROLE_TONE[item.role]} className="mt-0.5 w-28 justify-center">
                  {item.role}
                </StatusBadge>
                <span className="text-muted-foreground">{item.access}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card data-tour="technicians">
          <CardHeader>
            <CardTitle>Técnicos y capacidad</CardTitle>
            <CardDescription>Con esto la agenda calcula los turnos libres</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {TECHNICIANS.map(technician => (
              <div key={technician.name} className="flex flex-col gap-0.5 rounded-lg border p-3 text-sm">
                <span className="font-medium">{technician.name}</span>
                <span className="text-muted-foreground">
                  {technician.schedule} · {technician.capacity} · A domicilio: {technician.home}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </SectionPreview>
  )
}
