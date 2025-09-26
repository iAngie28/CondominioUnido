"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { formatDistanceToNow } from "date-fns"
import { es } from "date-fns/locale"

interface Activity {
  id: string
  type: "reservation" | "incident" | "payment" | "communication"
  title: string
  description: string
  user: string
  timestamp: Date
  status?: "pending" | "approved" | "completed" | "urgent"
}

const activities: Activity[] = [
  {
    id: "1",
    type: "reservation",
    title: "Nueva reserva de piscina",
    description: "María González reservó la piscina para el 25 de septiembre",
    user: "María González",
    timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    status: "pending",
  },
  {
    id: "2",
    type: "incident",
    title: "Reporte de fuga de agua",
    description: "Fuga reportada en el área común del edificio A",
    user: "Carlos Pérez",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    status: "urgent",
  },
  {
    id: "3",
    type: "payment",
    title: "Pago de expensa",
    description: "Expensa de septiembre pagada - Casa A101",
    user: "Ana Rodríguez",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
    status: "completed",
  },
  {
    id: "4",
    type: "communication",
    title: "Nuevo comunicado",
    description: "Reunión de copropietarios programada para el 30 de septiembre",
    user: "Administración",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6), // 6 hours ago
    status: "approved",
  },
]

const getStatusColor = (status?: string) => {
  switch (status) {
    case "pending":
      return "bg-yellow-100 text-yellow-800"
    case "approved":
      return "bg-green-100 text-green-800"
    case "completed":
      return "bg-blue-100 text-blue-800"
    case "urgent":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const getStatusText = (status?: string) => {
  switch (status) {
    case "pending":
      return "Pendiente"
    case "approved":
      return "Aprobado"
    case "completed":
      return "Completado"
    case "urgent":
      return "Urgente"
    default:
      return "Sin estado"
  }
}

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Actividad Reciente</CardTitle>
        <CardDescription>Últimas actividades en el condominio</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-4">
              <Avatar className="h-9 w-9">
                <AvatarFallback>
                  {activity.user
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium leading-none">{activity.title}</p>
                  {activity.status && (
                    <Badge variant="secondary" className={getStatusColor(activity.status)}>
                      {getStatusText(activity.status)}
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{activity.description}</p>
                <p className="text-xs text-muted-foreground">
                  {formatDistanceToNow(activity.timestamp, {
                    addSuffix: true,
                    locale: es,
                  })}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
