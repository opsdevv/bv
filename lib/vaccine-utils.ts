import {
  StorageUnit,
  VaccineBatch,
  STORAGE_REQUIREMENTS,
  VACCINES,
} from './mock-data'

export type AlertLevel = 'critical' | 'warning' | 'info'
export type AlertType =
  | 'temperature'
  | 'humidity'
  | 'expiry'
  | 'low_stock'
  | 'maintenance'

export interface Alert {
  id: string
  type: AlertType
  level: AlertLevel
  message: string
  timestamp: Date
  unitId?: string
  unitName?: string
}

// Check if storage unit is within acceptable range
export function checkStorageUnitHealth(unit: StorageUnit): {
  status: 'optimal' | 'warning' | 'critical'
  alerts: Alert[]
} {
  const vaccine = VACCINES.find((v) => v.id === unit.vaccineId)
  if (!vaccine) return { status: 'optimal', alerts: [] }

  const requirements = STORAGE_REQUIREMENTS[unit.vaccineId]
  const alerts: Alert[] = []

  // Temperature checks
  if (
    unit.currentTemp < requirements.min ||
    unit.currentTemp > requirements.max
  ) {
    alerts.push({
      id: `alert-temp-${unit.id}`,
      type: 'temperature',
      level: 'critical',
      message: `${unit.name}: Temperature ${unit.currentTemp}°C is outside range (${requirements.min}°C to ${requirements.max}°C)`,
      timestamp: new Date(),
      unitId: unit.id,
      unitName: unit.name,
    })
  } else if (
    Math.abs(unit.currentTemp - requirements.ideal) >
    Math.abs(requirements.max - requirements.ideal) * 0.5
  ) {
    alerts.push({
      id: `alert-temp-warn-${unit.id}`,
      type: 'temperature',
      level: 'warning',
      message: `${unit.name}: Temperature ${unit.currentTemp}°C is drifting from ideal ${requirements.ideal}°C`,
      timestamp: new Date(),
      unitId: unit.id,
      unitName: unit.name,
    })
  }

  // Humidity checks
  if (unit.humidity > 60) {
    alerts.push({
      id: `alert-humidity-${unit.id}`,
      type: 'humidity',
      level: 'warning',
      message: `${unit.name}: Humidity ${unit.humidity.toFixed(1)}% is elevated (safe limit: 60%)`,
      timestamp: new Date(),
      unitId: unit.id,
      unitName: unit.name,
    })
  }

  // Stock level checks
  const stockPercentage = (unit.currentStock / unit.capacity) * 100
  if (stockPercentage < 20) {
    alerts.push({
      id: `alert-stock-${unit.id}`,
      type: 'low_stock',
      level: 'info',
      message: `${unit.name}: Stock is at ${stockPercentage.toFixed(0)}% capacity`,
      timestamp: new Date(),
      unitId: unit.id,
      unitName: unit.name,
    })
  }

  // Determine overall status
  let status: 'optimal' | 'warning' | 'critical' = 'optimal'
  if (alerts.some((a) => a.level === 'critical')) status = 'critical'
  else if (alerts.some((a) => a.level === 'warning')) status = 'warning'

  return { status, alerts }
}

// Check batch expiry and generate alerts
export function checkBatchHealth(batch: VaccineBatch): Alert | null {
  const expiryDate = new Date(batch.expiryDate)
  const today = new Date()
  const daysUntilExpiry = Math.floor(
    (expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  )

  if (daysUntilExpiry < 0) {
    return {
      id: `alert-expired-${batch.id}`,
      type: 'expiry',
      level: 'critical',
      message: `Batch ${batch.batchNumber} has expired`,
      timestamp: new Date(),
    }
  } else if (daysUntilExpiry < 30) {
    return {
      id: `alert-expiring-${batch.id}`,
      type: 'expiry',
      level: 'warning',
      message: `Batch ${batch.batchNumber} expires in ${daysUntilExpiry} days`,
      timestamp: new Date(),
    }
  }

  return null
}

// Calculate inventory statistics
export function calculateInventoryStats(units: StorageUnit[]) {
  const totalCapacity = units.reduce((sum, u) => sum + u.capacity, 0)
  const totalStock = units.reduce((sum, u) => sum + u.currentStock, 0)
  const utilizationRate = (totalStock / totalCapacity) * 100

  const unitsByStatus = {
    optimal: units.filter((u) => checkStorageUnitHealth(u).status === 'optimal').length,
    warning: units.filter((u) => checkStorageUnitHealth(u).status === 'warning').length,
    critical: units.filter((u) => checkStorageUnitHealth(u).status === 'critical').length,
  }

  return {
    totalCapacity,
    totalStock,
    utilizationRate,
    unitsByStatus,
    totalUnits: units.length,
  }
}

// Generate all alerts
export function generateAllAlerts(
  units: StorageUnit[],
  batches: VaccineBatch[]
): Alert[] {
  const alerts: Alert[] = []

  // Unit alerts
  for (const unit of units) {
    const { alerts: unitAlerts } = checkStorageUnitHealth(unit)
    alerts.push(...unitAlerts)
  }

  // Batch expiry alerts
  for (const batch of batches) {
    const batchAlert = checkBatchHealth(batch)
    if (batchAlert) alerts.push(batchAlert)
  }

  return alerts.sort((a, b) => {
    const levelOrder = { critical: 0, warning: 1, info: 2 }
    return levelOrder[a.level] - levelOrder[b.level]
  })
}
