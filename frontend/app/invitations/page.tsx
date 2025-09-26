"use client"

import { useState } from "react"
import { Header } from "@/components/layout/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { UserPlus, Search, Calendar, User, Car } from "lucide-react"

// Mock data for invitations
const mockInvitations = [
  {
    id: 1,
    nombre: "María García",
    cedula: "12345678",
    casa: "A101",
    fecha_desde: "2025-09-20T14:00:00Z",
    estado: "pendiente",
    placa: "XYZ789",
  },
  {
    id: 2,
    nombre: "Carlos López",
    cedula: "87654321",
    casa: "B205",
    fecha_desde: "2025-09-19T10:00:00Z",
    estado: "aprobada",
    placa: "ABC123",
  },
]

const getStatusColor = (estado: string) => {
  switch (estado) {
    case "aprobada":
      return "bg-green-100 text-green-800"
    case "pendiente":
      return "bg-yellow-100 text-yellow-800"
    case "rechazada":
      return "bg-red-100 text-red-800"
    case "vencida":
      return "bg-gray-100 text-gray-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const getStatusText = (estado: string) => {
  switch (estado) {
    case "aprobada":
      return "Aprobada"
    case "pendiente":
      return "Pendiente"
    case "rechazada":
      return "Rechazada"
    case "vencida":
      return "Vencida"
    default:
      return estado
  }
}

export default function InvitationsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredInvitations = mockInvitations.filter((invitation) =>
    invitation.nombre.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center justify-between">
        <Header title="Invitaciones" subtitle="Gestión de invitados y visitantes" />
        <Button>
          <UserPlus className="h-4 w-4 mr-2" />
          Nueva Invitación
        </Button>
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar invitaciones..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {filteredInvitations.length === 0 ? (
        <div className="text-center py-12">
          <UserPlus className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-muted-foreground mb-2">
            {mockInvitations.length === 0 ? "No hay invitaciones registradas" : "No se encontraron invitaciones"}
          </h3>
          <p className="text-muted-foreground mb-4">
            {mockInvitations.length === 0 ? "Comienza creando la primera invitación" : "Intenta ajustar la búsqueda"}
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredInvitations.map((invitation) => (
            <Card key={invitation.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg font-semibold flex items-center">
                  <User className="h-5 w-5 mr-2 text-primary" />
                  {invitation.nombre}
                </CardTitle>
                <Badge variant="secondary" className={getStatusColor(invitation.estado)}>
                  {getStatusText(invitation.estado)}
                </Badge>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Cédula:</span>
                    <span className="font-medium">{invitation.cedula}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Casa:</span>
                    <span className="font-medium">{invitation.casa}</span>
                  </div>
                  {invitation.placa && (
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Car className="h-4 w-4 mr-2" />
                      {invitation.placa}
                    </div>
                  )}
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-2" />
                    {new Date(invitation.fecha_desde).toLocaleDateString("es-ES", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
