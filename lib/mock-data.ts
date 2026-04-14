// Vaccine types
export const VACCINES = [
  { id: 'vac-001', name: 'COVID-19 mRNA', manufacturer: 'BioNTech' },
  { id: 'vac-002', name: 'Influenza Inactivated', manufacturer: 'Sanofi' },
  { id: 'vac-003', name: 'MMR', manufacturer: 'Merck' },
]

// Storage requirements (in Celsius)
export const STORAGE_REQUIREMENTS: Record<
  string,
  { min: number; max: number; ideal: number }
> = {
  'vac-001': { min: -80, max: -60, ideal: -70 },
  'vac-002': { min: 2, max: 8, ideal: 5 },
  'vac-003': { min: 2, max: 8, ideal: 5 },
}

// Warehouse data
export const WAREHOUSES = [
  { id: 'wh-001', name: 'Central Distribution Hub', location: 'New York, NY' },
  { id: 'wh-002', name: 'Regional Storage Facility', location: 'Chicago, IL' },
  { id: 'wh-003', name: 'West Coast Distribution', location: 'Los Angeles, CA' },
]

// Initialize storage units
export function initializeStorageUnits() {
  const units = []
  const unitTypes = [
    { type: 'Ultra-Cold Freezer', vaccineId: 'vac-001' },
    { type: 'Refrigerator', vaccineId: 'vac-002' },
    { type: 'Refrigerator', vaccineId: 'vac-003' },
  ]

  for (let i = 0; i < WAREHOUSES.length; i++) {
    const warehouse = WAREHOUSES[i]
    for (let j = 0; j < 3; j++) {
      const unitType = unitTypes[j]
      units.push({
        id: `su-${i}-${j}`,
        warehouseId: warehouse.id,
        warehouseName: warehouse.name,
        name: `${unitType.type} ${j + 1}`,
        type: unitType.type,
        vaccineId: unitType.vaccineId,
        currentTemp: STORAGE_REQUIREMENTS[unitType.vaccineId].ideal,
        humidity: 30 + Math.random() * 20,
        capacity: 1000,
        currentStock: 200 + Math.random() * 600,
        status: 'optimal' as const,
        lastChecked: new Date(),
      })
    }
  }
  return units
}

// Initialize vaccine batches
export function initializeVaccineBatches() {
  const batches = []
  const storageUnits = initializeStorageUnits()

  for (let i = 0; i < VACCINES.length; i++) {
    const vaccine = VACCINES[i]
    for (let j = 0; j < 4; j++) {
      const expiryDate = new Date()
      expiryDate.setDate(expiryDate.getDate() + 180 + Math.random() * 365)

      batches.push({
        id: `batch-${i}-${j}`,
        vaccineId: vaccine.id,
        vaccineName: vaccine.name,
        batchNumber: `BATCH${vaccine.id.slice(-3)}${String(j).padStart(3, '0')}`,
        quantity: 100 + Math.random() * 400,
        expiryDate: expiryDate.toISOString(),
        storageUnitId: storageUnits[Math.floor(Math.random() * storageUnits.length)].id,
        manufacturingDate: new Date(expiryDate.getTime() - 730 * 24 * 60 * 60 * 1000)
          .toISOString(),
      })
    }
  }
  return batches
}

export type StorageUnit = ReturnType<typeof initializeStorageUnits>[0]
export type VaccineBatch = ReturnType<typeof initializeVaccineBatches>[0]
export type Warehouse = (typeof WAREHOUSES)[0]
export type Vaccine = (typeof VACCINES)[0]
