"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { Comunicado } from "@/lib/types"
import { format, parseISO } from "date-fns"
import { es } from "date-fns/locale"
import { MessageSquare, MoreHorizontal, Eye, Edit, Trash2, Clock } from "lucide-react"

interface CommunicationCardProps {
  communication: Comunicado
  onMarkAsRead: (id: number) => void
  onEdit: (communication: Comunicado) => void
  onDelete: (id: number) => void
}

export function CommunicationCard({ communication, onMarkAsRead, onEdit, onDelete }: CommunicationCardProps) {
  const isUnread = communication.estado === "no_visto"

  return (
    <Card className={`hover:shadow-md transition-shadow ${isUnread ? "border-primary/50 bg-primary/5" : ""}`}>
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div className="flex-1">
          <CardTitle className="text-lg font-semibold flex items-center">
            <MessageSquare className="h-5 w-5 mr-2 text-primary" />
            {communication.titulo}
            {isUnread && (
              <Badge variant="secondary" className="ml-2 bg-primary text-primary-foreground">
                Nuevo
              </Badge>
            )}
          </CardTitle>
          <div className="flex items-center text-sm text-muted-foreground mt-1">
            <Clock className="h-4 w-4 mr-1" />
            {format(parseISO(communication.fecha_creacion), "d 'de' MMMM, yyyy 'a las' HH:mm", { locale: es })}
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {isUnread && (
              <DropdownMenuItem onClick={() => onMarkAsRead(communication.id)}>
                <Eye className="h-4 w-4 mr-2" />
                Marcar como leído
              </DropdownMenuItem>
            )}
            <DropdownMenuItem onClick={() => onEdit(communication)}>
              <Edit className="h-4 w-4 mr-2" />
              Editar
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onDelete(communication.id)} className="text-destructive">
              <Trash2 className="h-4 w-4 mr-2" />
              Eliminar
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground leading-relaxed">{communication.descripcion}</p>
      </CardContent>
    </Card>
  )
}
