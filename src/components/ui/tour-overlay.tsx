'use client'

import { useEffect, useId, useRef, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { Button } from '@/src/components/ui/button'
import { useElementRect } from '@/src/hooks/use-element-rect'
import { useIsMobile } from '@/src/hooks/use-mobile'

const SPOTLIGHT_PADDING = 6
const EDGE = 16
const GAP = 12
const CARD_WIDTH = 380
const MIN_CARD_SPACE = 180

interface TourOverlayProps {
  // CSS selector of the element to highlight; without one the card shows centered over a dimmed page.
  target?: string
  title: string
  body: string
  index: number
  total: number
  onNext: () => void
  onPrev: () => void
  onClose: () => void
  children?: ReactNode
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

function getCardPosition(rect: DOMRect | null, isMobile: boolean): CSSProperties {
  const viewportWidth = window.innerWidth
  const viewportHeight = window.innerHeight
  if (isMobile) return { left: GAP, right: GAP, bottom: GAP, maxHeight: '60vh' }

  const width = Math.min(CARD_WIDTH, viewportWidth - 2 * EDGE)
  if (!rect) {
    return {
      width,
      left: (viewportWidth - width) / 2,
      top: '50%',
      translate: '0 -50%',
      maxHeight: viewportHeight - 2 * EDGE,
    }
  }

  const left = clamp(rect.left, EDGE, viewportWidth - width - EDGE)
  const spaceBelow = viewportHeight - rect.bottom - GAP - EDGE
  const spaceAbove = rect.top - GAP - EDGE
  if (spaceBelow >= MIN_CARD_SPACE && spaceBelow >= spaceAbove / 2) {
    return { width, left, top: rect.bottom + GAP, maxHeight: spaceBelow }
  }
  if (spaceAbove >= MIN_CARD_SPACE)
    return { width, left, bottom: viewportHeight - rect.top + GAP, maxHeight: spaceAbove }
  // The element fills the screen: keep the card in a corner over it.
  return { width, right: EDGE, bottom: EDGE, maxHeight: viewportHeight * 0.6 }
}

function isTyping(element: EventTarget): boolean {
  return element instanceof HTMLTextAreaElement || element instanceof HTMLInputElement
}

// One step of a guided tour: dims the page, highlights `target` and shows a card next to it.
export function TourOverlay({
  target,
  title,
  body,
  index,
  total,
  onNext,
  onPrev,
  onClose,
  children,
}: TourOverlayProps) {
  const isMobile = useIsMobile()
  // On phones the card sits at the bottom, so the highlighted part goes to the top of the screen.
  const rect = useElementRect(target, isMobile ? 'start' : 'center')
  const cardRef = useRef<HTMLDivElement>(null)
  const titleId = useId()
  const isLast = index === total - 1

  useEffect(() => {
    cardRef.current?.focus()
  }, [index])

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>): void {
    if (event.key === 'Escape') onClose()
    if (isTyping(event.target)) return
    if (event.key === 'ArrowRight') onNext()
    if (event.key === 'ArrowLeft' && index > 0) onPrev()
  }

  return createPortal(
    <div className="fixed inset-0 z-50" onKeyDown={handleKeyDown}>
      {rect ? (
        <div
          aria-hidden
          className="pointer-events-none fixed rounded-xl shadow-[0_0_0_9999px_var(--scrim)] ring-2 ring-primary transition-all duration-200"
          style={{
            top: rect.top - SPOTLIGHT_PADDING,
            left: rect.left - SPOTLIGHT_PADDING,
            width: rect.width + 2 * SPOTLIGHT_PADDING,
            height: rect.height + 2 * SPOTLIGHT_PADDING,
          }}
        />
      ) : (
        <div aria-hidden className="fixed inset-0 bg-scrim" />
      )}

      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="fixed flex flex-col gap-3 overflow-y-auto rounded-xl border bg-popover p-4 text-popover-foreground shadow-xl outline-none"
        style={getCardPosition(rect, isMobile)}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs text-muted-foreground tabular-nums">
            Paso {index + 1} de {total}
          </span>
          <Button variant="ghost" size="icon-xs" onClick={onClose} aria-label="Cerrar el recorrido">
            <X />
          </Button>
        </div>
        <div className="flex flex-col gap-1">
          <h2 id={titleId} className="font-display text-base font-semibold tracking-tight">
            {title}
          </h2>
          <p className="text-sm text-muted-foreground">{body}</p>
        </div>

        {children}

        <div className="flex items-center justify-between gap-2 pt-1">
          <Button variant="ghost" size="sm" onClick={onClose}>
            Saltar
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={onPrev} disabled={index === 0}>
              <ArrowLeft />
              Anterior
            </Button>
            <Button size="sm" onClick={onNext}>
              {isLast ? 'Terminar' : 'Siguiente'}
              {!isLast && <ArrowRight />}
            </Button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
