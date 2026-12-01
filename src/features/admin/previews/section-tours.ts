// Guided tour of each section preview: every step highlights one part of the screen (marked with
// data-tour="<target>") and can ask some of the section's discovery questions, by their index in SECTION_GUIDES.
// buildTourSteps adds an intro step and a closing step that asks for comments and any question left out.

import { getNavItem } from '../lib/nav-items'
import { answerKey, notesKey, SECTION_GUIDES } from './section-guides'

interface TourStepDefinition {
  target: string
  title: string
  body: string
  questions?: number[]
}

export interface TourQuestion {
  key: string
  label: string
}

export interface TourStep {
  // CSS selector of the highlighted element; none for the intro and closing steps.
  target?: string
  title: string
  body: string
  questions: TourQuestion[]
}

const SECTION_TOURS: Record<string, TourStepDefinition[]> = {
  '/admin': [
    {
      target: 'kpis',
      title: 'Los números del día',
      body: 'Consultas que llegaron hoy, presupuestos enviados, cuántos se aceptan y los trabajos del día. Se pueden cambiar por los números que más les sirvan.',
      questions: [0],
    },
    {
      target: 'today-jobs',
      title: 'Trabajos de hoy',
      body: 'Los turnos confirmados del día, con el técnico y si el trabajo es en el local o a domicilio.',
      questions: [2],
    },
    {
      target: 'pending',
      title: 'Para atender',
      body: 'Lo que el asistente no pudo resolver solo: clientes que piden un asesor, pedidos para cotizar a mano, presupuestos sin respuesta y stock bajo.',
      questions: [1],
    },
  ],
  '/admin/estadisticas': [
    {
      target: 'period',
      title: 'Período',
      body: 'Todo se puede ver por mes, mes anterior o los últimos seis meses.',
      questions: [1],
    },
    {
      target: 'kpis',
      title: 'Indicadores principales',
      body: 'Consultas, porcentaje de presupuestos aceptados, monto cerrado y tiempo de respuesta, comparados con el mes anterior.',
      questions: [0],
    },
    {
      target: 'chart',
      title: 'Presupuestado vs. cerrado',
      body: 'Cuánto se presupuestó y cuánto se cerró cada mes, para ver la evolución.',
    },
    {
      target: 'messages',
      title: 'Mensajes de WhatsApp',
      body: 'El consumo del mes contra el plan de 2.000 mensajes, para que no haya sorpresas.',
    },
    {
      target: 'rankings',
      title: 'Productores y técnicos',
      body: 'Qué productores derivan más trabajo y cómo rinde cada técnico, con la calificación de la encuesta.',
    },
    {
      target: 'actions',
      title: 'Exportar a Excel',
      body: 'Todo se puede descargar para trabajarlo aparte o pasárselo al contador.',
      questions: [2],
    },
  ],
  '/admin/whatsapp': [
    {
      target: 'chat-list',
      title: 'Bandeja de chats',
      body: 'Todos los chats en un solo lugar, con búsqueda por nombre, teléfono o patente, y filtros: los que piden un asesor, los que ya atiende una persona y los sin leer.',
      questions: [0],
    },
    {
      target: 'chat-header',
      title: 'Tomar el control',
      body: 'Mientras responde el asistente, cualquiera del equipo puede tomar el chat: el asistente se pausa hasta que se lo devuelven.',
      questions: [2],
    },
    {
      target: 'messages',
      title: 'La conversación',
      body: 'El asistente pide la cédula, identifica el vehículo con IA, pregunta las características del cristal y manda el presupuesto en PDF.',
    },
    {
      target: 'composer',
      title: 'Responder desde el panel',
      body: 'Con el control tomado se escribe desde acá y se pueden mandar fotos, PDF o presupuestos. El número puede seguir usándose también desde el celular.',
      questions: [1],
    },
  ],
  '/admin/presupuestos': [
    {
      target: 'pending-quote',
      title: 'Pedidos por cotizar',
      body: 'Cuando el asistente no encuentra el cristal exacto o el caso necesita revisión, el pedido llega acá. Se completa y la plataforma le manda el PDF al cliente.',
      questions: [2],
    },
    {
      target: 'filters',
      title: 'Estados',
      body: 'Por cotizar, enviados, aceptados y vencidos. A las 48 horas sin respuesta sale un seguimiento automático.',
      questions: [1],
    },
    {
      target: 'table',
      title: 'Listado de presupuestos',
      body: 'Cada presupuesto con su número, cliente, vehículo, cristal, colocación y total.',
      questions: [0],
    },
  ],
  '/admin/clientes': [
    {
      target: 'search',
      title: 'Búsqueda',
      body: 'Cualquier cliente se encuentra por nombre, teléfono o patente.',
    },
    {
      target: 'table',
      title: 'Clientes',
      body: 'Se dan de alta solos cuando escriben por WhatsApp. Cada uno puede ser particular, empresa o asegurado, y tener varios vehículos.',
      questions: [1, 2],
    },
    {
      target: 'detail',
      title: 'Ficha del cliente',
      body: 'Sus vehículos y todo su historial: conversaciones, presupuestos, turnos y trabajos.',
      questions: [0],
    },
  ],
  '/admin/ordenes': [
    {
      target: 'filters',
      title: 'Estados de la orden',
      body: 'Pendiente, esperando repuesto, confirmada, en proceso, finalizada o cancelada.',
      questions: [3],
    },
    {
      target: 'table',
      title: 'Órdenes de trabajo',
      body: 'Cada trabajo con su cliente, vehículo, técnico, modalidad y turno. Se crea al aceptar un presupuesto o a mano.',
      questions: [0],
    },
    {
      target: 'closing',
      title: 'Al terminar el trabajo',
      body: 'El técnico sube las fotos de antes y después, el stock se descuenta solo y el cliente recibe el comprobante con la garantía.',
      questions: [1, 2],
    },
  ],
  '/admin/agenda': [
    {
      target: 'toolbar',
      title: 'Semana y técnicos',
      body: 'La agenda se ve por semana o por día, y se puede filtrar por técnico.',
    },
    {
      target: 'grid',
      title: 'Turnos',
      body: 'Cada turno con su cliente y trabajo. El color indica el técnico y "Dom." marca los trabajos a domicilio.',
      questions: [1],
    },
    {
      target: 'legend',
      title: 'Capacidad',
      body: 'Cada franja tiene un máximo de trabajos: el asistente ofrece por WhatsApp solo los horarios libres.',
      questions: [0, 2],
    },
  ],
  '/admin/stock': [
    {
      target: 'kpis',
      title: 'Resumen',
      body: 'Productos cargados, cuántos están bajo el mínimo, cuántos sin stock y el más vendido.',
    },
    {
      target: 'table',
      title: 'Stock por código',
      body: 'Cada cristal con su stock y su mínimo. Lo que no hay se ofrece como "a pedido".',
      questions: [0, 1],
    },
    {
      target: 'movements',
      title: 'Movimientos',
      body: 'Ingresos, egresos y ajustes. El stock se descuenta solo al cerrar cada orden.',
      questions: [2],
    },
  ],
  '/admin/catalogo': [
    {
      target: 'actions',
      title: 'Importar la lista de precios',
      body: 'Se sube la planilla del proveedor en Excel o CSV y la plataforma valida los datos antes de cargarlos.',
      questions: [2],
    },
    {
      target: 'import',
      title: 'Última importación',
      body: 'Cuántos productos se actualizaron y qué filas tenían errores para corregir.',
      questions: [1],
    },
    {
      target: 'rules',
      title: 'Reglas de precio',
      body: 'Recargo por domicilio según la zona, descuentos por forma de pago y convenios. Se aplican solas en cada presupuesto.',
    },
    {
      target: 'table',
      title: 'Catálogo',
      body: 'Cada cristal con sus vehículos compatibles, características, precio y colocación. El asistente solo informa lo que está acá.',
      questions: [0],
    },
  ],
  '/admin/productores': [
    {
      target: 'table',
      title: 'Productores y convenios',
      body: 'Cada productor, compañía o empresa con su condición especial, los trabajos que derivó y los que están en curso.',
      questions: [0, 2],
    },
    {
      target: 'link',
      title: 'Link de derivación',
      body: 'Cada productor tiene su link: el asegurado que escribe por ahí queda asignado a él, y el productor puede ver el estado de esos trabajos.',
      questions: [1],
    },
  ],
  '/admin/configuracion/asistente': [
    {
      target: 'identity',
      title: 'Identidad del asistente',
      body: 'Su nombre, el saludo y un interruptor para pausarlo.',
      questions: [0],
    },
    {
      target: 'hours',
      title: 'Horarios de atención',
      body: 'Fuera de horario el asistente avisa y deja el pedido registrado.',
      questions: [2],
    },
    {
      target: 'faqs',
      title: 'Preguntas frecuentes',
      body: 'El asistente responde solo con lo que está cargado acá, y American Glass lo puede editar sin pedírnoslo.',
      questions: [1],
    },
  ],
  '/admin/configuracion/notificaciones': [
    {
      target: 'client-notifications',
      title: 'Avisos al cliente',
      body: 'Presupuesto, turno, recordatorio, trabajo terminado, seguimiento y encuesta. Cada uno se prende o se apaga, y Meta aprueba el texto.',
      questions: [0, 1, 2],
    },
    {
      target: 'internal-alerts',
      title: 'Alertas internas',
      body: 'Lo que se le avisa al equipo: nuevas solicitudes, pedidos de asesor, turnos del día, stock bajo y calificaciones bajas.',
    },
  ],
  '/admin/configuracion/usuarios': [
    {
      target: 'table',
      title: 'Usuarios',
      body: 'Usuarios sin límite, cada uno con su rol.',
      questions: [0],
    },
    {
      target: 'roles',
      title: 'Qué ve cada rol',
      body: 'Administración ve todo, atención la parte comercial, el técnico sus trabajos y el productor solo lo que derivó.',
      questions: [2],
    },
    {
      target: 'technicians',
      title: 'Técnicos y capacidad',
      body: 'Días, horarios, capacidad y zonas de cada técnico. La agenda usa esto para calcular los turnos libres.',
      questions: [1],
    },
  ],
}

export function buildTourSteps(href: string): TourStep[] {
  const definitions = SECTION_TOURS[href]
  const guide = SECTION_GUIDES[href]
  const item = getNavItem(href)
  if (!definitions || !guide || !item) return []

  const toQuestion = (index: number): TourQuestion[] => {
    const label = guide.questions[index]
    return label ? [{ key: answerKey(href, label), label }] : []
  }
  const asked = new Set(definitions.flatMap(step => step.questions ?? []))
  const leftOut = guide.questions.flatMap((_, index) => (asked.has(index) ? [] : toQuestion(index)))

  return [
    {
      title: `Recorrido por ${item.label}`,
      body: `${guide.goal} Te mostramos cada parte de la pantalla y, de paso, algunas preguntas: lo que respondan queda guardado en Relevamiento.`,
      questions: [],
    },
    ...definitions.map(step => ({
      target: `[data-tour="${step.target}"]`,
      title: step.title,
      body: step.body,
      questions: (step.questions ?? []).flatMap(toQuestion),
    })),
    {
      title: '¿Qué les parece?',
      body: 'Todo lo que ven se puede cambiar. Cuéntennos qué agregarían, sacarían o harían distinto.',
      questions: [
        ...leftOut,
        { key: notesKey(href), label: '¿Qué les parece esta pantalla? ¿Qué agregarían o sacarían?' },
      ],
    },
  ]
}
