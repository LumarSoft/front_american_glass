'use client'

import { useEffect, useState } from 'react'

// Scrolls the element that matches `selector` into view (`align` like scrollIntoView's `block`) and follows its
// position on screen (scroll and resize). Returns null when there is no selector or no matching element.
export function useElementRect(selector: string | undefined, align: ScrollLogicalPosition = 'center'): DOMRect | null {
  const [rect, setRect] = useState<{ selector: string; rect: DOMRect } | null>(null)

  useEffect(() => {
    if (!selector) return
    const element = document.querySelector(selector)
    if (!element) return

    element.scrollIntoView({ block: align, behavior: 'smooth' })
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setRect({ selector, rect: element.getBoundingClientRect() }))
    }
    update()
    window.addEventListener('resize', update)
    window.addEventListener('scroll', update, true)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', update)
      window.removeEventListener('scroll', update, true)
    }
  }, [selector, align])

  // Ignore a rect measured for a previous selector.
  return selector && rect?.selector === selector ? rect.rect : null
}
