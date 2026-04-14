'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/lib/theme-context'
import { Button } from '@/components/ui/button'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const runId = typeof window === 'undefined' ? 'server-render' : 'client-render'

  // #region agent log
  fetch('http://127.0.0.1:7888/ingest/95b3f9f8-262d-4ef7-8632-87bdd9cf12e2',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'a12362'},body:JSON.stringify({sessionId:'a12362',runId,hypothesisId:'H1',location:'components/theme-toggle.tsx:13',message:'ThemeToggle render state',data:{mounted,theme,hasWindow:typeof window !== 'undefined'},timestamp:Date.now()})}).catch(()=>{})
  // #endregion

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    // #region agent log
    fetch('http://127.0.0.1:7888/ingest/95b3f9f8-262d-4ef7-8632-87bdd9cf12e2',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'a12362'},body:JSON.stringify({sessionId:'a12362',runId,hypothesisId:'H2',location:'components/theme-toggle.tsx:22',message:'ThemeToggle fallback branch',data:{disabledPropLiteral:true,icon:'Sun'},timestamp:Date.now()})}).catch(()=>{})
    // #endregion
    return (
      <Button
        variant="ghost"
        size="icon"
        className="h-9 w-9"
        disabled
      >
        <Sun className="h-4 w-4" />
      </Button>
    )
  }

  // #region agent log
  fetch('http://127.0.0.1:7888/ingest/95b3f9f8-262d-4ef7-8632-87bdd9cf12e2',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'a12362'},body:JSON.stringify({sessionId:'a12362',runId,hypothesisId:'H3',location:'components/theme-toggle.tsx:38',message:'ThemeToggle interactive branch',data:{ariaLabel:`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`},timestamp:Date.now()})}).catch(()=>{})
  // #endregion
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="h-9 w-9"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      {theme === 'dark' ? (
        <Sun className="h-4 w-4" />
      ) : (
        <Moon className="h-4 w-4" />
      )}
    </Button>
  )
}
