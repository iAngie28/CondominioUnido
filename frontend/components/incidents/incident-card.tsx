"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { Incidente } from "@/lib/types"
import { format, parseISO } from "date-fns"
import { es } from "date-fns/locale"
import { AlertTriangle, MoreHorizontal, Edit, Trash2, Clock } from "lucide-react"

interface IncidentCardProps {
  incident: Incidente
  onEdit: (incident: Incidente) => void
  onDelete: (id: number) => void
}

const getStatusColor = (estado: string) => {
  switch (estado) {
    case "abierto":
      return "bg-red-100 text-red-800"
    case "en_proceso":
      return "bg-yellow-100 text-yellow-800"
    case "cerrado":
      return "bg-green-100 text-green-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const getStatusText = (estado: string) => {
  switch (estado) {
    case "abierto":
      return "Abierto"
    case "en_proceso":
      return "En Proceso"
    case "cerrado":
      return "Cerrado"
    default:
      return estado
  }
}

export function IncidentCard({ incident, onEdit, onDelete }: IncidentCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div className="flex-1">
          <CardTitle className="text-lg font-semibold flex items-center">
            <AlertTriangle className="h-5 w-5 mr-2 text-primary" />
            Incidente #{incident.id}
          </CardTitle>
          <div className="flex items-center justify-between mt-2">
            <Badge variant="secondary" className={getStatusColor(incident.estado)}>
              {getStatusText(incident.estado)}
            </Badge>
            <div className="flex items-center text-sm text-muted-foreground">
              <Clock className="h-4 w-4 mr-1" />
              {format(parseISO(incident.fecha_creacion), "d 'de' MMMM, yyyy", { locale: es })}
            </div>
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onEdit(incident)}>
              <Edit className="h-4 w-4 mr-2" />
              Editar
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onDelete(incident.id)} className="text-destructive">
              <Trash2 className="h-4 w-4 mr-2" />
              Eliminar
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground leading-relaxed">{incident.descripcion}</p>
      </CardContent>
    </Card>
  )
}
