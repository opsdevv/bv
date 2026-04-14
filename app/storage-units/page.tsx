'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { StorageUnit } from '@/lib/mock-data'
import { checkStorageUnitHealth } from '@/lib/vaccine-utils'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { Activity, Thermometer, AlertTriangle, AlertCircle } from 'lucide-react'
import Link from 'next/link'

export default function StorageUnitsPage() {
  const [units, setUnits] = useState<StorageUnit[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedWarehouse, setSelectedWarehouse] = useState<string>('all')

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch('/api/storage-units')
      const data: StorageUnit[] = await response.json()
      setUnits(data)
      setLoading(false)
    }

    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Activity className="w-12 h-12 animate-spin text-accent" />
      </div>
    )
  }

  const warehouses = [...new Set(units.map((u) => u.warehouseId))]
  const filteredUnits =
    selectedWarehouse === 'all'
      ? units
      : units.filter((u) => u.warehouseId === selectedWarehouse)

  const statusSummary = {
    optimal: units.filter((u) => checkStorageUnitHealth(u).status === 'optimal').length,
    warning: units.filter((u) => checkStorageUnitHealth(u).status === 'warning').length,
    critical: units.filter((u) => checkStorageUnitHealth(u).status === 'critical').length,
  }

  const chartData = filteredUnits.map((u) => ({
    name: u.name.split(' ')[0],
    temperature: parseFloat(u.currentTemp.toFixed(1)),
    humidity: parseFloat(u.humidity.toFixed(1)),
  }))

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-16 z-40">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold">Storage Units</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Detailed view of all storage devices
          </p>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Status Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border-l-4 border-l-green-500">
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">Optimal</p>
                <p className="text-3xl font-bold mt-2">{statusSummary.optimal}</p>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-yellow-500">
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">Warning</p>
                <p className="text-3xl font-bold mt-2">{statusSummary.warning}</p>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-red-500">
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">Critical</p>
                <p className="text-3xl font-bold mt-2">{statusSummary.critical}</p>
              </CardContent>
            </Card>
          </div>

          {/* Warehouse Filter */}
          {warehouses.length > 1 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Filter by Warehouse</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedWarehouse('all')}
                    className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                      selectedWarehouse === 'all'
                        ? 'bg-accent text-accent-foreground'
                        : 'bg-muted hover:bg-muted/80'
                    }`}
                  >
                    All Warehouses
                  </button>
                  {warehouses.map((warehouseId) => {
                    const warehouse = units.find((u) => u.warehouseId === warehouseId)
                    return (
                      <button
                        key={warehouseId}
                        onClick={() => setSelectedWarehouse(warehouseId)}
                        className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                          selectedWarehouse === warehouseId
                            ? 'bg-accent text-accent-foreground'
                            : 'bg-muted hover:bg-muted/80'
                        }`}
                      >
                        {warehouse?.warehouseName}
                      </button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Temperature and Humidity Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Environment Metrics</CardTitle>
              <CardDescription>Temperature and humidity across units</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.2 0 0)" />
                  <XAxis dataKey="name" stroke="oklch(0.65 0 0)" />
                  <YAxis stroke="oklch(0.65 0 0)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'oklch(0.15 0 0)',
                      border: '1px solid oklch(0.2 0 0)',
                      borderRadius: '6px',
                    }}
                    labelStyle={{ color: 'oklch(0.95 0 0)' }}
                  />
                  <Legend />
                  <Bar
                    dataKey="temperature"
                    fill="oklch(0.6 0.15 259)"
                    name="Temperature (°C)"
                    isAnimationActive
                    animationDuration={900}
                    animationEasing="ease-out"
                  />
                  <Bar
                    dataKey="humidity"
                    fill="oklch(0.7 0.15 180)"
                    name="Humidity (%)"
                    isAnimationActive
                    animationDuration={900}
                    animationBegin={120}
                    animationEasing="ease-out"
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Storage Units List */}
          <Card>
            <CardHeader>
              <CardTitle>Storage Units</CardTitle>
              <CardDescription>{filteredUnits.length} units</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {filteredUnits.map((unit) => {
                  const { status } = checkStorageUnitHealth(unit)
                  const statusColor = {
                    optimal: 'border-l-green-500 bg-green-500/5',
                    warning: 'border-l-yellow-500 bg-yellow-500/5',
                    critical: 'border-l-red-500 bg-red-500/5',
                  }

                  return (
                    <div
                      key={unit.id}
                      className={`p-4 border-l-4 rounded-lg ${statusColor[status]} border border-muted/50`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold">{unit.name}</h3>
                          <p className="text-xs text-muted-foreground mt-1">{unit.warehouseName}</p>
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
                          {status === 'critical' && <AlertCircle className="inline w-3 h-3 mr-1" />}
                          {status === 'warning' && <AlertTriangle className="inline w-3 h-3 mr-1" />}
                          {status.charAt(0).toUpperCase() + status.slice(1)}
                        </span>
                      </div>

                      <div className="grid grid-cols-4 gap-2 text-sm">
                        <div className="bg-muted/50 rounded p-2">
                          <p className="text-xs text-muted-foreground">Temperature</p>
                          <p className="font-semibold mt-1">{unit.currentTemp.toFixed(1)}°C</p>
                        </div>
                        <div className="bg-muted/50 rounded p-2">
                          <p className="text-xs text-muted-foreground">Humidity</p>
                          <p className="font-semibold mt-1">{unit.humidity.toFixed(1)}%</p>
                        </div>
                        <div className="bg-muted/50 rounded p-2">
                          <p className="text-xs text-muted-foreground">Stock</p>
                          <p className="font-semibold mt-1">{Math.round(unit.currentStock)}</p>
                        </div>
                        <div className="bg-muted/50 rounded p-2">
                          <p className="text-xs text-muted-foreground">Capacity</p>
                          <p className="font-semibold mt-1">
                            {Math.round((unit.currentStock / unit.capacity) * 100)}%
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
