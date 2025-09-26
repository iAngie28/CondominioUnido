"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { Perfil, Rol, Casa } from "@/lib/types"
import { User, MoreHorizontal, Edit, Trash2, Car, Home } from "lucide-react"

interface UserCardProps {
  profile: Perfil
  roles: Rol[]
  properties: Casa[]
  onEdit: (profile: Perfil) => void
  onDelete: (id: number) => void
}

export function UserCard({ profile, roles, properties, onEdit, onDelete }: UserCardProps) {
  const getRoleName = (rolId: number) => {
    const role = roles.find((r) => r.id === rolId)
    return role?.nombre || `Rol ${rolId}`
  }

  const getPropertyCode = (casaId: number) => {
    const property = properties.find((p) => p.id === casaId)
    return property?.codigo || `Casa ${casaId}`
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-semibold flex items-center">
          <User className="h-5 w-5 mr-2 text-primary" />
          {profile.nombre} {profile.apellido}
        </CardTitle>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onEdit(profile)}>
              <Edit className="h-4 w-4 mr-2" />
              Editar
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onDelete(profile.id)} className="text-destructive">
              <Trash2 className="h-4 w-4 mr-2" />
              Eliminar
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Badge variant="outline">{getRoleName(profile.rol)}</Badge>
            <div className="flex items-center text-sm text-muted-foreground">
              <Home className="h-4 w-4 mr-1" />
              {getPropertyCode(profile.casa)}
            </div>
          </div>

          {profile.placa && (
            <div className="flex items-center text-sm text-muted-foreground">
              <Car className="h-4 w-4 mr-2" />
              {profile.placa}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
