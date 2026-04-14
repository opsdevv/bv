'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { initializeVaccineBatches, VACCINES, initializeStorageUnits } from '@/lib/mock-data'
import { checkBatchHealth } from '@/lib/vaccine-utils'
import { Search, Package, Calendar, AlertTriangle } from 'lucide-react'
import Link from 'next/link'

export default function InventoryPage() {
  const [batches, setBatches] = useState<ReturnType<typeof initializeVaccineBatches>>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedVaccine, setSelectedVaccine] = useState<string>('all')

  useEffect(() => {
    setBatches(initializeVaccineBatches())
  }, [])

  const filteredBatches = batches.filter((batch) => {
    const matchesSearch =
      batch.batchNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      batch.vaccineName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesVaccine = selectedVaccine === 'all' || batch.vaccineId === selectedVaccine
    return matchesSearch && matchesVaccine
  })

  const getBatchStatus = (batch: ReturnType<typeof initializeVaccineBatches>[0]) => {
    const alert = checkBatchHealth(batch)
    if (!alert) return { status: 'active', label: 'Active' }
    if (alert.level === 'critical') return { status: 'expired', label: 'Expired' }
    return { status: 'warning', label: 'Expiring Soon' }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-16 z-40">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold">Vaccine Inventory</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage and track vaccine batches
          </p>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle>Filters</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Search Batches</label>
                <div className="relative mt-2">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by batch number or vaccine..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-muted-foreground">Vaccine Type</label>
                <div className="flex flex-wrap gap-2 mt-2">
                  <button
                    onClick={() => setSelectedVaccine('all')}
                    className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                      selectedVaccine === 'all'
                        ? 'bg-accent text-accent-foreground'
                        : 'bg-muted hover:bg-muted/80'
                    }`}
                  >
                    All
                  </button>
                  {VACCINES.map((vaccine) => (
                    <button
                      key={vaccine.id}
                      onClick={() => setSelectedVaccine(vaccine.id)}
                      className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                        selectedVaccine === vaccine.id
                          ? 'bg-accent text-accent-foreground'
                          : 'bg-muted hover:bg-muted/80'
                      }`}
                    >
                      {vaccine.name}
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Inventory Table */}
          <Card>
            <CardHeader>
              <CardTitle>Vaccine Batches</CardTitle>
              <CardDescription>{filteredBatches.length} batches found</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-semibold">Batch Number</th>
                      <th className="text-left py-3 px-4 font-semibold">Vaccine</th>
                      <th className="text-left py-3 px-4 font-semibold">Quantity</th>
                      <th className="text-left py-3 px-4 font-semibold">Expiry Date</th>
                      <th className="text-left py-3 px-4 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBatches.map((batch) => {
                      const { status, label } = getBatchStatus(batch)
                      const expiryDate = new Date(batch.expiryDate)

                      return (
                        <tr key={batch.id} className="border-b border-border hover:bg-muted/50">
                          <td className="py-3 px-4 font-mono text-xs">{batch.batchNumber}</td>
                          <td className="py-3 px-4">{batch.vaccineName}</td>
                          <td className="py-3 px-4">{Math.round(batch.quantity)} units</td>
                          <td className="py-3 px-4">{expiryDate.toLocaleDateString()}</td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-2 py-1 rounded-lg text-xs font-medium flex items-center gap-1 w-fit ${
                                status === 'active'
                                  ? 'bg-green-500/20 text-green-400'
                                  : status === 'warning'
                                    ? 'bg-yellow-500/20 text-yellow-400'
                                    : 'bg-red-500/20 text-red-400'
                              }`}
                            >
                              {status === 'warning' && <AlertTriangle className="w-3 h-3" />}
                              {label}
                            </span>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
