"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { Casa } from "@/lib/types"
import { Building2, Users, MoreHorizontal, Edit, Trash2 } from "lucide-react"

interface PropertyCardProps {
  property: Casa
  onEdit: (property: Casa) => void
  onDelete: (id: number) => void
}

const getStatusColor = (estado: string) => {
  switch (estado) {
    case "ocupada":
      return "bg-green-100 text-green-800"
    case "desocupada":
      return "bg-yellow-100 text-yellow-800"
    case "mantenimiento":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const getStatusText = (estado: string) => {
  switch (estado) {
    case "ocupada":
      return "Ocupada"
    case "desocupada":
      return "Desocupada"
    case "mantenimiento":
      return "Mantenimiento"
    default:
      return estado
  }
}

export function PropertyCard({ property, onEdit, onDelete }: PropertyCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-semibold flex items-center">
          <Building2 className="h-5 w-5 mr-2 text-primary" />
          {property.codigo}
        </CardTitle>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onEdit(property)}>
              <Edit className="h-4 w-4 mr-2" />
              Editar
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onDelete(property.id)} className="text-destructive">
              <Trash2 className="h-4 w-4 mr-2" />
              Eliminar
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Badge variant="secondary" className={getStatusColor(property.estado)}>
              {getStatusText(property.estado)}
            </Badge>
            <span className="text-sm text-muted-foreground">{property.area_m2} m²</span>
          </div>

          <div className="flex items-center text-sm text-muted-foreground">
            <Users className="h-4 w-4 mr-2" />
            {property.familia || "Sin familia asignada"}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
