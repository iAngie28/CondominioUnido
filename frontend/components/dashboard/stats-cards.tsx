"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Users, Calendar, AlertTriangle } from "lucide-react"

interface StatsCardProps {
  title: string
  value: string | number
  description?: string
  icon: React.ComponentType<{ className?: string }>
  trend?: {
    value: number
    isPositive: boolean
  }
}

function StatsCard({ title, value, description, icon: Icon, trend }: StatsCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {description && <p className="text-xs text-muted-foreground">{description}</p>}
        {trend && (
          <p className={`text-xs ${trend.isPositive ? "text-green-600" : "text-red-600"}`}>
            {trend.isPositive ? "+" : ""}
            {trend.value}% desde el mes pasado
          </p>
        )}
      </CardContent>
    </Card>
  )
}

export function StatsCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatsCard
        title="Total Propiedades"
        value="124"
        description="Casas registradas"
        icon={Building2}
        trend={{ value: 2, isPositive: true }}
      />
      <StatsCard
        title="Ocupación"
        value="89%"
        description="110 de 124 ocupadas"
        icon={Users}
        trend={{ value: 5, isPositive: true }}
      />
      <StatsCard
        title="Reservas Activas"
        value="23"
        description="Para esta semana"
        icon={Calendar}
        trend={{ value: 12, isPositive: true }}
      />
      <StatsCard
        title="Incidentes Abiertos"
        value="7"
        description="Requieren atención"
        icon={AlertTriangle}
        trend={{ value: -15, isPositive: false }}
      />
    </div>
  )
}
