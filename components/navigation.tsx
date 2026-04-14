'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Package, Database, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { ThemeToggle } from '@/components/theme-toggle'

export function Navigation() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const runId = typeof window === 'undefined' ? 'server-render' : 'client-render'

  // #region agent log
  fetch('http://127.0.0.1:7888/ingest/95b3f9f8-262d-4ef7-8632-87bdd9cf12e2',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'a12362'},body:JSON.stringify({sessionId:'a12362',runId,hypothesisId:'H5',location:'components/navigation.tsx:14',message:'Navigation render state',data:{pathname,mobileOpen,themeToggleInstances:2},timestamp:Date.now()})}).catch(()=>{})
  // #endregion

  const links = [
    { href: '/', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/storage-units', label: 'Storage Units', icon: Database },
    { href: '/inventory', label: 'Inventory', icon: Package },
  ]

  const isActive = (href: string) => pathname === href

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:block border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-8">
              <div className="font-bold text-lg">VaccineCare</div>
              <div className="flex items-center gap-4">
                {links.map((link) => {
                  const Icon = link.icon
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors text-sm ${
                        isActive(link.href)
                          ? 'bg-accent text-accent-foreground'
                          : 'text-muted-foreground hover:bg-muted'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {link.label}
                    </Link>
                  )
                })}
              </div>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="md:hidden border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            <div className="font-bold text-lg">VaccineCare</div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-2 hover:bg-muted rounded-lg"
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {mobileOpen && (
            <div className="pb-4 space-y-2 border-t border-border/50 mt-4 pt-4">
              {links.map((link) => {
                const Icon = link.icon
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors text-sm w-full ${
                      isActive(link.href)
                        ? 'bg-accent text-accent-foreground'
                        : 'text-muted-foreground hover:bg-muted'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {link.label}
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </nav>
    </>
  )
}
