import {
  Bell,
  Bot,
  CalendarDays,
  ChartColumn,
  ClipboardList,
  FileText,
  Handshake,
  House,
  ListChecks,
  MessagesSquare,
  Package,
  Tags,
  UserCog,
  Users,
  type LucideIcon,
} from 'lucide-react'

export interface NavItem {
  href: string
  label: string
  icon: LucideIcon
  // What the section will do; shown under its heading.
  description: string
  // Draws attention in the menu (bouncing icon and a dot) until the section is open.
  highlight?: boolean
}

export interface NavGroup {
  label?: string
  items: NavItem[]
}

// Panel sections, one per area of the scope agreed with American Glass (modules M1–M9).
export const NAV_GROUPS: NavGroup[] = [
  {
    items: [
      {
        href: '/admin',
        label: 'Inicio',
        icon: House,
        description: 'Acá vas a ver el resumen del día: consultas, presupuestos y trabajos.',
      },
      {
        href: '/admin/relevamiento',
        label: 'Relevamiento',
        icon: ListChecks,
        highlight: true,
        description: 'Las preguntas para American Glass con sus respuestas, para descargarlas y mandárnoslas.',
      },
      {
        href: '/admin/estadisticas',
        label: 'Estadísticas',
        icon: ChartColumn,
        description:
          'Indicadores por período, productor y técnico, comparativo mensual, consumo de mensajes y exportación a Excel.',
      },
    ],
  },
  {
    label: 'Atención',
    items: [
      {
        href: '/admin/whatsapp',
        label: 'WhatsApp',
        icon: MessagesSquare,
        description: 'Los chats de WhatsApp: el asistente responde solo y el equipo toma el control cuando hace falta.',
      },
      {
        href: '/admin/presupuestos',
        label: 'Presupuestos',
        icon: FileText,
        description: 'Presupuestos enviados y aceptados, y los pedidos que el asistente no pudo cotizar solo.',
      },
      {
        href: '/admin/clientes',
        label: 'Clientes',
        icon: Users,
        description: 'La ficha de cada cliente con sus vehículos, conversaciones, presupuestos y trabajos.',
      },
    ],
  },
  {
    label: 'Operación',
    items: [
      {
        href: '/admin/ordenes',
        label: 'Órdenes de trabajo',
        icon: ClipboardList,
        description: 'Los trabajos con su estado, técnico, fotos antes y después y comprobante.',
      },
      {
        href: '/admin/agenda',
        label: 'Agenda',
        icon: CalendarDays,
        description: 'Los turnos por día, por semana y por técnico.',
      },
      {
        href: '/admin/stock',
        label: 'Stock',
        icon: Package,
        description: 'El stock por código de cristal, con sus movimientos y alertas de stock mínimo.',
      },
    ],
  },
  {
    label: 'Comercial',
    items: [
      {
        href: '/admin/catalogo',
        label: 'Catálogo y precios',
        icon: Tags,
        description: 'El catálogo de cristales, la importación de la lista de precios y las reglas de precio.',
      },
      {
        href: '/admin/productores',
        label: 'Productores y convenios',
        icon: Handshake,
        description: 'Productores, compañías y convenios, con sus links de derivación y los trabajos que derivaron.',
      },
    ],
  },
  {
    label: 'Configuración',
    items: [
      {
        href: '/admin/configuracion/asistente',
        label: 'Asistente',
        icon: Bot,
        description: 'Las preguntas frecuentes, los horarios y los textos del asistente de WhatsApp.',
      },
      {
        href: '/admin/configuracion/notificaciones',
        label: 'Notificaciones',
        icon: Bell,
        description: 'Las plantillas de los avisos al cliente, el seguimiento de presupuestos y la encuesta.',
      },
      {
        href: '/admin/configuracion/usuarios',
        label: 'Usuarios y equipo',
        icon: UserCog,
        description: 'Los usuarios del panel con sus roles, y los técnicos con su capacidad por franja horaria.',
      },
    ],
  },
]

export const NAV_ITEMS: NavItem[] = NAV_GROUPS.flatMap(group => group.items)

// A section stays active on its sub-pages (e.g. a client's detail under /admin/clientes).
export function isNavItemActive(item: NavItem, pathname: string): boolean {
  if (item.href === '/admin') return pathname === '/admin'
  return pathname === item.href || pathname.startsWith(`${item.href}/`)
}

export function getNavItem(href: string): NavItem | undefined {
  return NAV_ITEMS.find(item => item.href === href)
}

export function getNavTitle(pathname: string): string {
  return NAV_ITEMS.find(item => isNavItemActive(item, pathname))?.label ?? 'Panel'
}
