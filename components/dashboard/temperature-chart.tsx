'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { StorageUnit } from '@/lib/mock-data'

interface TemperatureChartProps {
  units: StorageUnit[]
}

export function TemperatureChart({ units }: TemperatureChartProps) {
  // Group units by type for visualization
  const chartData = units.slice(0, 6).map((unit, idx) => ({
    name: `Unit ${idx + 1}`,
    current: parseFloat(unit.currentTemp.toFixed(1)),
    target: 5,
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Temperature Monitoring</CardTitle>
        <CardDescription>Current temperature across storage units</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={chartData}>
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
            <Line
              type="monotone"
              dataKey="current"
              stroke="oklch(0.6 0.15 259)"
              strokeWidth={2}
              name="Current"
              connectNulls
              isAnimationActive
              animationDuration={900}
              animationEasing="ease-out"
            />
            <Line
              type="monotone"
              dataKey="target"
              stroke="oklch(0.7 0.15 180)"
              strokeWidth={2}
              strokeDasharray="5 5"
              name="Target"
              isAnimationActive
              animationDuration={900}
              animationBegin={120}
              animationEasing="ease-out"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
