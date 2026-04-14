'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { StorageUnit, STORAGE_REQUIREMENTS } from '@/lib/mock-data'
import { Thermometer, Droplets, Package } from 'lucide-react'
import { checkStorageUnitHealth } from '@/lib/vaccine-utils'

interface StorageUnitsGridProps {
  units: StorageUnit[]
}

function UnitCard({ unit }: { unit: StorageUnit }) {
  const { status } = checkStorageUnitHealth(unit)
  const requirements = STORAGE_REQUIREMENTS[unit.vaccineId]

  const statusColor = {
    optimal: 'border-t-2 border-t-green-500/50 bg-green-500/5',
    warning: 'border-t-2 border-t-yellow-500/50 bg-yellow-500/5',
    critical: 'border-t-2 border-t-red-500/50 bg-red-500/5',
  }

  const tempInRange =
    unit.currentTemp >= requirements.min && unit.currentTemp <= requirements.max

  return (
    <div className={`p-4 rounded-lg border border-muted/50 ${statusColor[status]}`}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-sm">{unit.name}</h3>
          <p className="text-xs text-muted-foreground">{unit.warehouseName}</p>
        </div>
        <span
          className={`px-2 py-1 rounded text-xs font-medium ${
            status === 'optimal'
              ? 'bg-green-500/20 text-green-400'
              : status === 'warning'
                ? 'bg-yellow-500/20 text-yellow-400'
                : 'bg-red-500/20 text-red-400'
          }`}
        >
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 text-sm">
        <div className={`p-2 rounded bg-muted/50 ${!tempInRange ? 'ring-1 ring-red-500/50' : ''}`}>
          <div className="flex items-center gap-1 text-muted-foreground text-xs">
            <Thermometer className="w-3 h-3" />
            Temp
          </div>
          <p className="font-semibold mt-1">{unit.currentTemp.toFixed(1)}°C</p>
          <p className="text-xs text-muted-foreground">
            {requirements.min}~{requirements.max}°C
          </p>
        </div>

        <div className="p-2 rounded bg-muted/50">
          <div className="flex items-center gap-1 text-muted-foreground text-xs">
            <Droplets className="w-3 h-3" />
            Humidity
          </div>
          <p className="font-semibold mt-1">{unit.humidity.toFixed(1)}%</p>
          <p className="text-xs text-muted-foreground">&lt;60%</p>
        </div>

        <div className="p-2 rounded bg-muted/50">
          <div className="flex items-center gap-1 text-muted-foreground text-xs">
            <Package className="w-3 h-3" />
            Stock
          </div>
          <p className="font-semibold mt-1">{Math.round(unit.currentStock)}</p>
          <p className="text-xs text-muted-foreground">
            {Math.round((unit.currentStock / unit.capacity) * 100)}% cap
          </p>
        </div>
      </div>
    </div>
  )
}

export function StorageUnitsGrid({ units }: StorageUnitsGridProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Storage Units Status</CardTitle>
        <CardDescription>Real-time monitoring of all storage devices</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {units.map((unit) => (
            <UnitCard key={unit.id} unit={unit} />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
