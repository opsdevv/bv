import { initializeStorageUnits } from '@/lib/mock-data'
import { checkStorageUnitHealth } from '@/lib/vaccine-utils'

// Store current state in memory (resets on server restart)
let storageUnitsCache: ReturnType<typeof initializeStorageUnits> | null = null

function getStorageUnits() {
  if (!storageUnitsCache) {
    storageUnitsCache = initializeStorageUnits()
  }
  return storageUnitsCache
}

// Simulate temperature drift
function simulateTemperatureVariation(unit: ReturnType<typeof initializeStorageUnits>[0]) {
  const variation = (Math.random() - 0.5) * 2 // -1 to 1 degree
  unit.currentTemp = Math.max(unit.currentTemp + variation, -85)
  unit.currentTemp = Math.min(unit.currentTemp, 35)

  // Occasionally introduce anomalies
  if (Math.random() < 0.05) {
    unit.currentTemp += (Math.random() - 0.5) * 8
  }

  // Simulate humidity changes
  unit.humidity = Math.max(20, Math.min(70, unit.humidity + (Math.random() - 0.5) * 3))

  // Update status based on health
  const { status } = checkStorageUnitHealth(unit)
  unit.status = status
  unit.lastChecked = new Date()
}

export async function GET() {
  const units = getStorageUnits()

  // Simulate temperature changes on each request
  units.forEach((unit) => {
    simulateTemperatureVariation(unit)
  })

  return Response.json(units)
}
