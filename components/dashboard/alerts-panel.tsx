'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert } from '@/lib/vaccine-utils'
import { AlertCircle, AlertTriangle, Info } from 'lucide-react'
import { ScrollArea } from '@/components/ui/scroll-area'

interface AlertsPanelProps {
  alerts: Alert[]
}

export function AlertsPanel({ alerts }: AlertsPanelProps) {
  const groupedAlerts = {
    critical: alerts.filter((a) => a.level === 'critical'),
    warning: alerts.filter((a) => a.level === 'warning'),
    info: alerts.filter((a) => a.level === 'info'),
  }

  const AlertIcon = ({ level }: { level: 'critical' | 'warning' | 'info' }) => {
    const icons = {
      critical: <AlertCircle className="w-5 h-5 text-red-500" />,
      warning: <AlertTriangle className="w-5 h-5 text-yellow-500" />,
      info: <Info className="w-5 h-5 text-blue-500" />,
    }
    return icons[level]
  }

  const totalAlerts = alerts.length
  const criticalCount = groupedAlerts.critical.length

  return (
    <Card className="col-span-1 lg:col-span-2">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>System Alerts</CardTitle>
            <CardDescription>
              {totalAlerts === 0 ? 'All systems operational' : `${criticalCount} critical, ${groupedAlerts.warning.length} warnings`}
            </CardDescription>
          </div>
          {criticalCount > 0 && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-1">
              <span className="text-red-500 font-semibold">{criticalCount}</span>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-72">
          {totalAlerts === 0 ? (
            <div className="flex items-center justify-center h-32 text-muted-foreground">
              <div className="text-center">
                <p className="text-sm">No active alerts</p>
                <p className="text-xs text-muted-foreground/70 mt-1">All storage units operating normally</p>
              </div>
            </div>
          ) : (
            <div className="space-y-2 pr-4">
              {Object.entries(groupedAlerts).map(([level, levelAlerts]) =>
                levelAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="flex gap-3 p-3 rounded-lg bg-muted/50 border border-muted/80 hover:bg-muted transition-colors"
                  >
                    <AlertIcon level={alert.level as any} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-foreground line-clamp-2">
                        {alert.message}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {alert.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
