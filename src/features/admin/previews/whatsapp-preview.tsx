import { Bot, FileText, Hand, Image as ImageIcon, Paperclip, Search, Send } from 'lucide-react'
import { Button } from '@/src/components/ui/button'
import { Card } from '@/src/components/ui/card'
import { FilterChips } from '@/src/components/ui/filter-chips'
import { Input } from '@/src/components/ui/input'
import { StatusBadge, type StatusTone } from '@/src/components/ui/status-badge'
import { cn } from '@/src/lib/utils'
import { SectionPreview } from './section-preview'

const CHATS: { name: string; last: string; time: string; unread?: number; tag: string; tone: StatusTone }[] = [
  {
    name: 'Martín Gómez',
    last: 'Perfecto, el jueves a las 9 me queda bien',
    time: '10:42',
    unread: 2,
    tag: 'Asistente',
    tone: 'info',
  },
  { name: 'Sofía Herrera', last: 'Quiero hablar con una persona', time: '10:37', tag: 'Pide asesor', tone: 'danger' },
  {
    name: 'Ferretería Central SA',
    last: '📎 Presupuesto P-0151.pdf',
    time: '09:58',
    tag: 'Asesor: Laura',
    tone: 'success',
  },
  { name: '+54 9 341 555-0198', last: '🎤 Nota de voz (0:24)', time: '09:15', tag: 'Asistente', tone: 'info' },
  { name: 'Lucía Fernández', last: '¡Gracias! Quedó impecable', time: 'Ayer', tag: 'Cerrada', tone: 'neutral' },
]

type Author = 'client' | 'bot' | 'agent'

const MESSAGES: { from: Author; text: string; time: string; attachment?: 'image' | 'pdf' }[] = [
  { from: 'client', text: 'Hola, necesito cambiar el parabrisas de mi camioneta', time: '10:30' },
  {
    from: 'bot',
    text: '¡Hola Martín! Soy Vidrio, el asistente de American Glass. ¿Me mandás una foto de la cédula del vehículo así lo identifico?',
    time: '10:30',
  },
  { from: 'client', text: 'Foto de la cédula', time: '10:32', attachment: 'image' },
  {
    from: 'bot',
    text: 'Listo: Toyota Hilux 2021, patente AE123BC. ¿El parabrisas tiene sensor de lluvia?',
    time: '10:32',
  },
  { from: 'client', text: 'Sí, tiene sensor', time: '10:33' },
  {
    from: 'bot',
    text: 'Te paso el presupuesto con colocación en nuestro local. Tiene validez por 7 días.',
    time: '10:34',
    attachment: 'pdf',
  },
  { from: 'client', text: 'Perfecto, el jueves a las 9 me queda bien', time: '10:42' },
]

const AUTHOR_LABEL: Record<Author, string> = { client: 'Cliente', bot: 'Asistente', agent: 'Asesor' }

export function WhatsAppPreview() {
  return (
    <SectionPreview href="/admin/whatsapp">
      <Card className="grid gap-0 overflow-hidden p-0 lg:grid-cols-[320px_1fr]">
        <div className="flex flex-col border-b lg:border-r lg:border-b-0" data-tour="chat-list">
          <div className="flex flex-col gap-2.5 border-b p-3">
            <div className="relative">
              <Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Buscar por nombre, teléfono o patente" className="pl-8" />
            </div>
            <FilterChips
              chips={[
                { label: 'Todas', count: 18 },
                { label: 'Piden asesor', count: 1 },
                { label: 'Con asesor', count: 3 },
                { label: 'Sin leer', count: 4 },
              ]}
            />
          </div>
          <ul className="flex flex-col">
            {CHATS.map((chat, index) => (
              <li
                key={chat.name}
                className={cn('flex gap-3 border-b px-3 py-2.5 last:border-b-0', index === 0 && 'bg-accent')}
              >
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground">
                  {chat.name.startsWith('+') ? '#' : chat.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-medium">{chat.name}</span>
                    <span className="shrink-0 text-xs text-muted-foreground">{chat.time}</span>
                  </div>
                  <span className="truncate text-xs text-muted-foreground">{chat.last}</span>
                  <div className="flex items-center justify-between">
                    <StatusBadge tone={chat.tone}>{chat.tag}</StatusBadge>
                    {chat.unread && (
                      <span className="flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                        {chat.unread}
                      </span>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex min-w-0 flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b p-3" data-tour="chat-header">
            <div className="flex flex-col">
              <span className="text-sm font-medium">Martín Gómez</span>
              <span className="text-xs text-muted-foreground">+54 9 341 555-0142 · Toyota Hilux 2021 · AE123BC</span>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge tone="info">
                <Bot className="size-3" /> Responde el asistente
              </StatusBadge>
              <Button size="sm">
                <Hand />
                Tomar el control
              </Button>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-2 bg-muted/40 p-4" data-tour="messages">
            {MESSAGES.map((message, index) => (
              <div
                key={index}
                className={cn(
                  'flex max-w-[85%] flex-col gap-1 rounded-xl px-3 py-2 text-sm shadow-xs sm:max-w-[70%]',
                  message.from === 'client'
                    ? 'self-start rounded-tl-sm bg-card'
                    : 'self-end rounded-tr-sm bg-primary/12 dark:bg-primary/20',
                )}
              >
                {message.from !== 'client' && (
                  <span className="text-[11px] font-medium text-primary">{AUTHOR_LABEL[message.from]}</span>
                )}
                {message.attachment === 'image' && (
                  <div className="flex h-24 w-40 items-center justify-center gap-1.5 rounded-lg bg-muted text-xs text-muted-foreground">
                    <ImageIcon className="size-4" /> cedula.jpg
                  </div>
                )}
                {message.attachment === 'pdf' && (
                  <div className="flex items-center gap-2 rounded-lg bg-card px-2.5 py-2 text-xs">
                    <FileText className="size-4 text-destructive" /> Presupuesto P-0152.pdf · $ 412.000
                  </div>
                )}
                <span>{message.text}</span>
                <span className="self-end text-[10px] text-muted-foreground">{message.time}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 border-t p-3" data-tour="composer">
            <Button variant="ghost" size="icon" aria-label="Adjuntar foto, PDF o presupuesto">
              <Paperclip />
            </Button>
            <Input placeholder="Tomá el control para escribir…" disabled className="flex-1" />
            <Button size="icon" disabled aria-label="Enviar">
              <Send />
            </Button>
          </div>
        </div>
      </Card>
    </SectionPreview>
  )
}
