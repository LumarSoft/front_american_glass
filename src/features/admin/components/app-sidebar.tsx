'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LogOut, RotateCcw } from 'lucide-react'
import { BrandName } from '@/src/components/brand-name'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/src/components/ui/sidebar'
import { Skeleton } from '@/src/components/ui/skeleton'
import { cn } from '@/src/lib/utils'
import { useAuth } from '../context/auth-context'
import { useCurrentUser } from '../hooks/use-current-user'
import { useResetPanelBrowserData } from '../hooks/use-reset-panel-browser-data'
import { NAV_GROUPS, isNavItemActive } from '../lib/nav-items'
import { RESET_TOURS_ACCENT } from './reset-tours-accent'

export function AppSidebar() {
  const pathname = usePathname()
  const { logout } = useAuth()
  const resetBrowserData = useResetPanelBrowserData()
  const { data: user, isLoading } = useCurrentUser()
  const { setOpenMobile } = useSidebar()

  return (
    <Sidebar variant="inset">
      <SidebarHeader className="px-4 py-4">
        <BrandName className="text-lg" />
        <span className="text-xs text-muted-foreground">Panel de administración</span>
      </SidebarHeader>

      <SidebarContent>
        {NAV_GROUPS.map((group, index) => (
          <SidebarGroup key={group.label ?? index}>
            {group.label && <SidebarGroupLabel>{group.label}</SidebarGroupLabel>}
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map(item => {
                  const isActive = isNavItemActive(item, pathname)
                  const calling = item.highlight && !isActive
                  return (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton asChild isActive={isActive} tooltip={item.label}>
                        <Link
                          href={item.href}
                          onClick={() => setOpenMobile(false)}
                          className={cn(calling && 'font-medium text-primary')}
                        >
                          <item.icon className={cn(calling && 'motion-safe:animate-bounce')} />
                          <span>{item.label}</span>
                          {calling && (
                            <span className="relative ml-auto flex size-2">
                              <span className="absolute inline-flex size-full rounded-full bg-primary opacity-75 motion-safe:animate-ping" />
                              <span className="relative inline-flex size-2 rounded-full bg-primary" />
                            </span>
                          )}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter>
        <div className="flex flex-col gap-0.5 px-2 py-1.5">
          {isLoading ? (
            <>
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-3 w-36" />
            </>
          ) : (
            <>
              <span className="truncate text-sm font-medium">{user?.name}</span>
              <span className="truncate text-xs text-muted-foreground">{user?.email}</span>
            </>
          )}
        </div>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={resetBrowserData.reset}
              disabled={resetBrowserData.disabled}
              tooltip="Reiniciar recorridos"
              className={RESET_TOURS_ACCENT}
            >
              <RotateCcw />
              <span>Reiniciar recorridos</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={logout}>
              <LogOut />
              <span>Cerrar sesión</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
