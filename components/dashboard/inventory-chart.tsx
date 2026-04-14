'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { StorageUnit, VACCINES } from '@/lib/mock-data'

interface InventoryChartProps {
  units: StorageUnit[]
}

export function InventoryChart({ units }: InventoryChartProps) {
  // Calculate inventory by vaccine type
  const vaccineInventory = VACCINES.map((vaccine) => {
    const total = units
      .filter((u) => u.vaccineId === vaccine.id)
      .reduce((sum, u) => sum + u.currentStock, 0)
    return {
      name: vaccine.name,
      value: Math.round(total),
    }
  }).filter((item) => item.value > 0)

  const COLORS = ['oklch(0.6 0.15 259)', 'oklch(0.7 0.15 180)', 'oklch(0.65 0.18 140)']

  return (
    <Card>
      <CardHeader>
        <CardTitle>Inventory Distribution</CardTitle>
        <CardDescription>Vaccine stock by type</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={vaccineInventory}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name}: ${value}`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              isAnimationActive
              animationDuration={900}
              animationEasing="ease-out"
            >
              {vaccineInventory.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'oklch(0.15 0 0)',
                border: '1px solid oklch(0.2 0 0)',
                borderRadius: '6px',
              }}
              labelStyle={{ color: 'oklch(0.95 0 0)' }}
            />
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
