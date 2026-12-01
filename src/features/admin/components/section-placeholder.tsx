import { notFound } from 'next/navigation'
import { getNavItem } from '../lib/nav-items'
import { PanelPlaceholder } from './panel-placeholder'

interface SectionPlaceholderProps {
  href: string
}

// Empty state for a panel section that is in the menu but not built yet; its text comes from nav-items.
export function SectionPlaceholder({ href }: SectionPlaceholderProps) {
  const item = getNavItem(href)
  if (!item) notFound()

  return (
    <div className="flex flex-col gap-6 p-6">
      <PanelPlaceholder icon={item.icon} title={item.label} description={item.description} />
    </div>
  )
}
