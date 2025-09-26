"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { Reserva, AreaComun } from "@/lib/types"
import { format, parseISO, isPast, isToday } from "date-fns"
import { es } from "date-fns/locale"
import { Calendar, Clock, MapPin, MoreHorizontal, Edit, Trash2 } from "lucide-react"

interface ReservationListProps {
  reservations: Reserva[]
  commonAreas: AreaComun[]
  onEdit: (reservation: Reserva) => void
  onDelete: (id: number) => void
}

export function ReservationList({ reservations, commonAreas, onEdit, onDelete }: ReservationListProps) {
  const getCommonAreaName = (areaId: number) => {
    const area = commonAreas.find((a) => a.id === areaId)
    return area?.nombre || `Área ${areaId}`
  }

  const getCommonAreaPrice = (areaId: number) => {
    const area = commonAreas.find((a) => a.id === areaId)
    return area?.monto || "0"
  }

  const getReservationStatus = (reservation: Reserva) => {
    const reservationDate = parseISO(reservation.fecha)

    if (isPast(reservationDate) && !isToday(reservationDate)) {
      return { text: "Completada", color: "bg-green-100 text-green-800" }
    } else if (isToday(reservationDate)) {
      return { text: "Hoy", color: "bg-blue-100 text-blue-800" }
    } else {
      return { text: "Programada", color: "bg-yellow-100 text-yellow-800" }
    }
  }

  const sortedReservations = [...reservations].sort((a, b) => {
    const dateA = parseISO(a.fecha)
    const dateB = parseISO(b.fecha)
    return dateB.getTime() - dateA.getTime() // Most recent first
  })

  return (
    <div className="space-y-4">
      {sortedReservations.map((reservation) => {
        const status = getReservationStatus(reservation)
        const reservationDate = parseISO(reservation.fecha)

        return (
          <Card key={reservation.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-semibold flex items-center">
                <MapPin className="h-5 w-5 mr-2 text-primary" />
                {getCommonAreaName(reservation.area_comun)}
              </CardTitle>
              <div className="flex items-center space-x-2">
                <Badge variant="secondary" className={status.color}>
                  {status.text}
                </Badge>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onEdit(reservation)}>
                      <Edit className="h-4 w-4 mr-2" />
                      Editar
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onDelete(reservation.id)} className="text-destructive">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Cancelar
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4 mr-2" />
                  {format(reservationDate, "EEEE, d 'de' MMMM", { locale: es })}
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 mr-2" />
                  {reservation.hora_inicio} - {reservation.hora_salida}
                </div>
                <div className="text-sm font-medium text-right">${getCommonAreaPrice(reservation.area_comun)}</div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
