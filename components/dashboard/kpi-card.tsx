'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AlertTriangle, TrendingUp, AlertCircle } from 'lucide-react'

interface KPICardProps {
  title: string
  value: string | number
  unit?: string
  description?: string
  trend?: number
  status?: 'optimal' | 'warning' | 'critical'
  icon?: React.ReactNode
}

export function KPICard({
  title,
  value,
  unit,
  description,
  trend,
  status = 'optimal',
  icon,
}: KPICardProps) {
  const statusColors = {
    optimal: 'border-l-4 border-l-green-500',
    warning: 'border-l-4 border-l-yellow-500',
    critical: 'border-l-4 border-l-red-500',
  }

  const statusIcons = {
    optimal: null,
    warning: <AlertTriangle className="w-4 h-4 text-yellow-500" />,
    critical: <AlertCircle className="w-4 h-4 text-red-500" />,
  }

  return (
    <Card className={`${statusColors[status]}`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className="flex items-center gap-2">
          {statusIcons[status]}
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">
          {value}
          {unit && <span className="text-lg text-muted-foreground ml-1">{unit}</span>}
        </div>
        {description && <p className="text-xs text-muted-foreground mt-1">{description}</p>}
        {trend !== undefined && (
          <div className="flex items-center gap-1 mt-2">
            <TrendingUp className="w-4 h-4 text-accent" />
            <span className="text-xs text-accent">{trend > 0 ? '+' : ''}{trend}%</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
