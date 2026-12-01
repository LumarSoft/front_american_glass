// Talking points for each section while its scope is agreed with American Glass: what the section is for,
// what they can decide or change, and questions to ask them. Shown above each preview; delete an entry when
// its real screen is built.

export interface SectionGuide {
  goal: string
  adjustable: string[]
  questions: string[]
}

export const SECTION_GUIDES: Record<string, SectionGuide> = {
  '/admin': {
    goal: 'Que al abrir el panel se vea en un vistazo cómo viene el día y qué necesita atención ya, sin entrar a cada sección.',
    adjustable: [
      'Qué números aparecen arriba (consultas, presupuestos, conversión, trabajos)',
      'Qué cosas entran en "Para atender"',
      'Si cada rol ve un inicio distinto (por ejemplo, el técnico solo sus trabajos)',
    ],
    questions: [
      '¿Qué es lo primero que miran a la mañana?',
      '¿Qué situación no se les puede pasar nunca (un cliente esperando, un turno sin técnico…)?',
      '¿Quiénes van a usar el panel todos los días?',
    ],
  },
  '/admin/estadisticas': {
    goal: 'Tener información para decidir: cuántas consultas llegan, cuántas terminan en trabajo, cuánto se factura y qué productores y técnicos rinden más.',
    adjustable: [
      'Indicadores y períodos (mes, trimestre, comparativo)',
      'Cortes: por servicio, canal, tipo de cliente, productor o técnico',
      'Qué se exporta a Excel',
    ],
    questions: [
      '¿Qué números miran hoy y de dónde los sacan?',
      '¿Les sirve comparar mes contra mes o prefieren otro período?',
      '¿Quién más tiene que ver estos datos (socios, contador)?',
    ],
  },
  '/admin/whatsapp': {
    goal: 'Ver todos los chats en un solo lugar, como WhatsApp Web: el asistente responde solo y una persona puede tomar el control de cualquier chat cuando hace falta.',
    adjustable: [
      'Filtros de la bandeja (piden asesor, con asesor, sin leer…)',
      'Cuándo el asistente pasa el chat a una persona',
      'Qué se puede enviar desde el panel (fotos, PDF, presupuestos)',
    ],
    questions: [
      '¿Cuántas consultas reciben por día y cuántas personas las atienden?',
      '¿Quieren seguir usando el WhatsApp del celular a la vez (coexistencia)?',
      '¿En qué casos prefieren que conteste siempre una persona?',
    ],
  },
  '/admin/presupuestos': {
    goal: 'Seguir cada presupuesto desde que se envía hasta que se acepta o vence, y completar a mano los que el asistente no pudo cotizar solo.',
    adjustable: [
      'Estados del presupuesto y días de validez',
      'Qué datos y condiciones lleva el PDF',
      'Cuándo un pedido pasa a cotización manual',
    ],
    questions: [
      '¿Qué datos lleva hoy un presupuesto suyo? ¿Tienen un modelo para mostrar?',
      '¿Cuántos días de validez le dan?',
      '¿Quién completa los presupuestos especiales?',
    ],
  },
  '/admin/clientes': {
    goal: 'Una ficha única por cliente con sus vehículos y todo su historial: conversaciones, presupuestos y trabajos. Se crea sola cuando escribe por WhatsApp.',
    adjustable: [
      'Tipos de cliente (particular, empresa, asegurado)',
      'Datos obligatorios de la ficha',
      'Cómo se busca (nombre, teléfono, patente)',
    ],
    questions: [
      '¿Qué datos necesitan sí o sí de un cliente (CUIT, mail, dirección)?',
      '¿Las empresas tienen varios vehículos o flotas?',
      '¿Tienen hoy una base de clientes para importar?',
    ],
  },
  '/admin/ordenes': {
    goal: 'Ordenar cada trabajo con su técnico, modalidad (local o domicilio), estado y fotos, y mandar al cliente el comprobante con garantía al terminar.',
    adjustable: [
      'Estados de la orden (pendiente, confirmada, en proceso, finalizada, cancelada)',
      'Qué lleva el comprobante y la garantía',
      'Qué carga el técnico desde el celular',
      'Si la orden sigue el estado del repuesto con el proveedor (pedido, en camino, recibido)',
    ],
    questions: [
      '¿Cómo registran hoy los trabajos?',
      '¿Qué garantía dan y qué necesita la aseguradora en el comprobante?',
      '¿El técnico va a usar el panel desde el celular?',
      '¿El cliente tiene que saber en qué estado está su repuesto mientras esperan al proveedor?',
    ],
  },
  '/admin/agenda': {
    goal: 'Ver los turnos por día, semana y técnico, y que el asistente ofrezca por WhatsApp solo los horarios libres.',
    adjustable: [
      'Franjas horarias y cuántos trabajos entran en cada una',
      'Horarios distintos para local y domicilio',
      'Recordatorio el día anterior y cómo se reprograma',
    ],
    questions: [
      '¿Cuántos trabajos pueden hacer por día y cuánto dura cada uno?',
      '¿Qué parte de los trabajos es a domicilio y a qué zonas van?',
      '¿Los clientes eligen el horario o se lo asigna la oficina?',
    ],
  },
  '/admin/stock': {
    goal: 'Saber qué cristales hay, que el stock se descuente solo al cerrar cada orden y avisar cuando algo está por debajo del mínimo.',
    adjustable: [
      'Stock mínimo por producto',
      'Tipos de movimiento (ingreso, egreso, ajuste)',
      'Si el cotizador muestra "en stock" o "a pedido"',
    ],
    questions: [
      '¿Controlan stock hoy? ¿Con qué sistema o planilla?',
      '¿Tienen el stock inicial por código para cargarlo?',
      '¿Cuánto tarda el proveedor en reponer?',
    ],
  },
  '/admin/catalogo': {
    goal: 'Cargar el catálogo de cristales y la lista de precios desde Excel, y definir las reglas que arman cada presupuesto. El asistente solo informa los precios que están acá.',
    adjustable: [
      'Formato de la planilla a importar',
      'Reglas de precio: domicilio por zona, forma de pago, descuentos',
      'Características que se tienen en cuenta (sensor, cámara, calefaccionado)',
    ],
    questions: [
      '¿De dónde sacan hoy los precios y la compatibilidad de cada cristal?',
      '¿Cada cuánto cambian los precios?',
      '¿Nos pueden pasar la planilla actual del proveedor?',
    ],
  },
  '/admin/productores': {
    goal: 'Registrar productores, compañías y empresas con convenio, saber qué trabajo derivó cada uno y aplicar sus condiciones especiales.',
    adjustable: [
      'Condiciones por convenio (precio, descuento, beneficio)',
      'Qué ve el productor de los trabajos que derivó',
      'El link de derivación de cada productor',
    ],
    questions: [
      '¿Trabajan con productores o aseguradoras? ¿Con cuántos?',
      '¿Cómo registran hoy quién derivó cada trabajo?',
      '¿Qué condiciones especiales tienen hoy los convenios?',
    ],
  },
  '/admin/configuracion/asistente': {
    goal: 'Que American Glass pueda editar lo que dice el asistente: su nombre, el saludo, los horarios y las preguntas frecuentes, sin pedírnoslo.',
    adjustable: [
      'Nombre y tono del asistente',
      'Preguntas frecuentes y sus respuestas',
      'Horarios de atención y el mensaje fuera de horario',
    ],
    questions: [
      '¿Cómo quieren que se llame el asistente y qué tono usar (vos o usted)?',
      '¿Cuáles son las preguntas que más les hacen?',
      '¿Qué tiene que pasar cuando escriben fuera de horario?',
    ],
  },
  '/admin/configuracion/notificaciones': {
    goal: 'Avisar al cliente en cada paso (presupuesto, turno, recordatorio, trabajo terminado) y recuperar ventas con el seguimiento automático y la encuesta.',
    adjustable: [
      'Qué avisos se mandan y en qué momento',
      'El texto de cada plantilla (Meta tiene que aprobarla)',
      'Qué alertas recibe el equipo',
    ],
    questions: [
      '¿Qué avisos les parecen útiles y cuáles serían demasiados?',
      '¿A las cuántas horas hacer el seguimiento de un presupuesto sin respuesta?',
      '¿Tienen perfil de Google para pedir reseñas?',
    ],
  },
  '/admin/configuracion/usuarios': {
    goal: 'Dar acceso al equipo con su rol (administración, atención, técnicos) y cargar a los técnicos con su capacidad, que la agenda usa para los turnos.',
    adjustable: [
      'Roles y qué ve cada uno',
      'Datos de cada técnico: días, horarios, zonas',
      'El acceso de los productores',
    ],
    questions: [
      '¿Quiénes van a usar el panel y con qué rol?',
      '¿Cuántos técnicos colocan y en qué horarios?',
      '¿Quién tiene que poder ver precios y estadísticas?',
    ],
  },
}

// Asked in the reminder that opens with the panel until it has an answer.
export const DOMAIN_DECISION_QUESTION =
  '¿Usamos su dominio actual (rearmando la página pública) o compramos un dominio aparte para la parte administrativa?'

// Topics that are not one section of the panel: how American Glass works today and what still is not clear to us.
export interface DiscoveryTopic {
  id: string
  title: string
  intro: string
  questions: string[]
}

export const GENERAL_TOPICS: DiscoveryTopic[] = [
  {
    id: 'dominio',
    title: 'Dominio y sitio web',
    intro:
      'American Glass ya tiene su página web. Hay que definir en qué dominio va a funcionar la plataforma: usar el suyo (y rearmar la página pública, más linda y pensada para darse a conocer) o comprar un dominio aparte para la parte administrativa.',
    questions: [
      DOMAIN_DECISION_QUESTION,
      '¿Quién administra hoy el dominio y dónde está registrado? ¿Nos pueden dar acceso?',
      '¿Quién maneja hoy la página web y los mails con ese dominio? (para no cortar nada si se mueve)',
    ],
  },
  {
    id: 'proveedores',
    title: 'Proveedores y repuestos',
    intro:
      'American Glass coloca los cristales, pero los compra a otros proveedores. Queremos entender ese circuito: cómo se hacen los pedidos y cómo mantener al cliente informado del estado de su repuesto. Los PDFs van en el bloque "Carga de PDFs", arriba de todo.',
    questions: [
      '¿A qué proveedores les compran los cristales? ¿Cuántos son y cómo les hacen los pedidos (WhatsApp, mail, un sistema del proveedor)?',
      '¿Quién le presenta presupuestos o facturas a quién: American Glass al proveedor, a la aseguradora o al cliente?',
      '¿Qué estados tiene un repuesto (pedido, confirmado, en camino, recibido) y quién los actualiza?',
      '¿El proveedor les avisa cuándo llega el repuesto (mail, portal, WhatsApp) o hay que preguntarle?',
      '¿Qué le quieren avisar al cliente sobre su repuesto y en qué momento?',
      '¿Los precios del catálogo salen de la lista de un proveedor o de varios? ¿Cómo comparan precios entre proveedores?',
    ],
  },
  {
    id: 'seguros',
    title: 'Trabajos por seguro',
    intro:
      'Parte de los trabajos llegan por siniestros de cristales. Queremos entender cómo es el circuito con la aseguradora y el productor, de punta a punta.',
    questions: [
      '¿Cómo es hoy el circuito de un trabajo por seguro: quién autoriza, qué documentos pide la aseguradora y cuánto tarda?',
      '¿Quién paga el trabajo y a quién se le factura en cada caso (aseguradora, asegurado, productor)?',
      '¿La aseguradora les manda una orden en PDF? ¿Qué datos trae?',
      '¿Con qué aseguradoras trabajan más seguido?',
    ],
  },
  {
    id: 'hoy',
    title: 'Cómo trabajan hoy',
    intro: 'Para no duplicar trabajo y saber por dónde empezar.',
    questions: [
      '¿Usan algún sistema para stock, facturación o turnos? ¿Cuál? ¿Permite exportar datos o tiene API?',
      '¿Qué es lo que más les cuesta hoy: perder consultas, tardar en cotizar, el orden de los turnos, el stock o el seguimiento de los repuestos?',
      '¿Quién va a ser la persona de American Glass que valide los flujos y los textos?',
    ],
  },
]

export function answerKey(scope: string, question: string): string {
  return `${scope}::${question}`
}

export function notesKey(scope: string): string {
  return `${scope}::notas`
}
