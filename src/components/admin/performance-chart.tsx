"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ChartTooltip, ChartTooltipContent, ChartContainer } from "@/components/ui/chart"

const chartData = [
  { area: "Area A", collections: 186 },
  { area: "Area B", collections: 305 },
  { area: "Area C", collections: 237 },
  { area: "Area D", collections: 73 },
  { area: "Area E", collections: 209 },
  { area: "Area F", collections: 214 },
]

const chartConfig = {
  collections: {
    label: "Collections",
    color: "hsl(var(--primary))",
  },
}

export function PerformanceChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Area Performance</CardTitle>
        <CardDescription>Daily collection counts by area</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-64 w-full">
            <BarChart accessibilityLayer data={chartData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="area"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
              />
              <YAxis />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent />}
              />
              <Bar dataKey="collections" fill="var(--color-collections)" radius={4} />
            </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
