"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { Rol } from "@/lib/types"
import { Shield, MoreHorizontal, Edit, Trash2 } from "lucide-react"

interface RoleCardProps {
  role: Rol
  onEdit: (role: Rol) => void
  onDelete: (id: number) => void
}

export function RoleCard({ role, onEdit, onDelete }: RoleCardProps) {
  const permissions = role.permisos.split(",").filter(Boolean)

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-semibold flex items-center">
          <Shield className="h-5 w-5 mr-2 text-primary" />
          {role.nombre}
        </CardTitle>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onEdit(role)}>
              <Edit className="h-4 w-4 mr-2" />
              Editar
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onDelete(role.id)} className="text-destructive">
              <Trash2 className="h-4 w-4 mr-2" />
              Eliminar
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div>
            <h4 className="text-sm font-medium text-muted-foreground mb-2">Permisos:</h4>
            <div className="flex flex-wrap gap-1">
              {permissions.length > 0 ? (
                permissions.map((permission, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {permission.trim()}
                  </Badge>
                ))
              ) : (
                <span className="text-sm text-muted-foreground">Sin permisos asignados</span>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
