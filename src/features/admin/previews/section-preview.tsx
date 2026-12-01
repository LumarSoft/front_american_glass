import { notFound } from 'next/navigation'
import { getNavItem } from '../lib/nav-items'
import { SECTION_GUIDES } from './section-guides'
import { SectionTour } from '../components/section-tour'
import { SectionGuidePanel } from './section-guide-panel'

interface SectionPreviewProps {
  href: string
  // Replaces the menu label as the heading (e.g. a greeting on Inicio).
  title?: React.ReactNode
  actions?: React.ReactNode
  children: React.ReactNode
}

// Frame for a section shown with sample data while its scope is agreed with the client.
// Building the real screen means replacing the section's preview component, not this frame.
export function SectionPreview({ href, title, actions, children }: SectionPreviewProps) {
  const item = getNavItem(href)
  if (!item) notFound()
  const guide = SECTION_GUIDES[href]

  return (
    <div className="flex min-w-0 flex-col gap-5 p-4 md:p-6">
      {guide && <SectionGuidePanel href={href} guide={guide} />}

      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-xl font-semibold tracking-tight">{title ?? item.label}</h1>
          <p className="max-w-2xl text-sm text-muted-foreground">{item.description}</p>
        </div>
        <div className="flex flex-wrap gap-2" data-tour="actions">
          <SectionTour key={href} href={href} />
          {actions}
        </div>
      </div>

      {children}
    </div>
  )
}
