'use client'

import { useEffect, useState } from 'react'
import { StorageUnit } from '@/lib/mock-data'
import { generateAllAlerts, calculateInventoryStats } from '@/lib/vaccine-utils'
import { initializeVaccineBatches } from '@/lib/mock-data'
import { KPICard } from './kpi-card'
import { AlertsPanel } from './alerts-panel'
import { TemperatureChart } from './temperature-chart'
import { InventoryChart } from './inventory-chart'
import { StorageUnitsGrid } from './storage-units-grid'
import { Activity } from 'lucide-react'

export function DashboardClient() {
  const [units, setUnits] = useState<StorageUnit[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/storage-units')
        const data: StorageUnit[] = await response.json()
        setUnits(data)
        setLoading(false)
      } catch (error) {
        console.error('Failed to fetch storage units:', error)
        setLoading(false)
      }
    }

    fetchData()
    const interval = setInterval(fetchData, 5000)

    return () => clearInterval(interval)
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Activity className="w-12 h-12 animate-spin text-accent mx-auto mb-4" />
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  const batches = initializeVaccineBatches()
  const alerts = generateAllAlerts(units, batches)
  const stats = calculateInventoryStats(units)

  const criticalAlerts = alerts.filter((a) => a.level === 'critical').length

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Total Capacity"
          value={Math.round(stats.totalCapacity)}
          unit="units"
          description="Combined storage capacity"
          status="optimal"
        />
        <KPICard
          title="Current Stock"
          value={Math.round(stats.totalStock)}
          unit="units"
          description={`${stats.utilizationRate.toFixed(1)}% utilization`}
          status={stats.utilizationRate > 90 ? 'warning' : 'optimal'}
        />
        <KPICard
          title="Optimal Units"
          value={stats.unitsByStatus.optimal}
          unit={`/${stats.totalUnits}`}
          description="Operating normally"
          status="optimal"
        />
        <KPICard
          title="Critical Alerts"
          value={criticalAlerts}
          unit="active"
          description={criticalAlerts > 0 ? 'Require immediate attention' : 'All clear'}
          status={criticalAlerts > 0 ? 'critical' : 'optimal'}
        />
      </div>

      {/* Alerts Panel */}
      <AlertsPanel alerts={alerts} />

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TemperatureChart units={units} />
        <InventoryChart units={units} />
      </div>

      {/* Storage Units Grid */}
      <StorageUnitsGrid units={units} />
    </div>
  )
}
