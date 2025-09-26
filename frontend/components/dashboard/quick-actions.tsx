"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, MessageSquare, AlertTriangle, UserPlus, CreditCard, PawPrint } from "lucide-react"
import Link from "next/link"

const quickActions = [
  {
    title: "Nueva Reserva",
    description: "Reservar área común",
    icon: Calendar,
    href: "/reservations/new",
    color: "bg-blue-500 hover:bg-blue-600",
  },
  {
    title: "Reportar Incidente",
    description: "Reportar problema",
    icon: AlertTriangle,
    href: "/incidents/new",
    color: "bg-red-500 hover:bg-red-600",
  },
  {
    title: "Invitar Visitante",
    description: "Registrar invitación",
    icon: UserPlus,
    href: "/invitations/new",
    color: "bg-green-500 hover:bg-green-600",
  },
  {
    title: "Ver Expensas",
    description: "Estado de pagos",
    icon: CreditCard,
    href: "/expenses",
    color: "bg-purple-500 hover:bg-purple-600",
  },
  {
    title: "Registrar Mascota",
    description: "Nueva mascota",
    icon: PawPrint,
    href: "/pets/new",
    color: "bg-orange-500 hover:bg-orange-600",
  },
  {
    title: "Comunicados",
    description: "Ver mensajes",
    icon: MessageSquare,
    href: "/communications",
    color: "bg-cyan-500 hover:bg-cyan-600",
  },
]

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Acciones Rápidas</CardTitle>
        <CardDescription>Accesos directos a las funciones más utilizadas</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {quickActions.map((action) => (
            <Link key={action.title} href={action.href}>
              <Button
                variant="outline"
                className="h-auto p-4 flex flex-col items-center space-y-2 hover:bg-muted/50 bg-transparent"
              >
                <div className={`p-2 rounded-lg ${action.color}`}>
                  <action.icon className="h-5 w-5 text-white" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium">{action.title}</p>
                  <p className="text-xs text-muted-foreground">{action.description}</p>
                </div>
              </Button>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
