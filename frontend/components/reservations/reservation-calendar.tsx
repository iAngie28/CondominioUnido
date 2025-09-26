"use client"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Reserva, AreaComun } from "@/lib/types"
import { format, isSameDay, parseISO } from "date-fns"
import { es } from "date-fns/locale"
import { CalendarDays, Clock, MapPin } from "lucide-react"

interface ReservationCalendarProps {
  reservations: Reserva[]
  commonAreas: AreaComun[]
  selectedDate: Date | undefined
  onDateSelect: (date: Date | undefined) => void
  onReservationSelect: (reservation: Reserva) => void
}

export function ReservationCalendar({
  reservations,
  commonAreas,
  selectedDate,
  onDateSelect,
  onReservationSelect,
}: ReservationCalendarProps) {
  const getCommonAreaName = (areaId: number) => {
    const area = commonAreas.find((a) => a.id === areaId)
    return area?.nombre || `Área ${areaId}`
  }

  const getReservationsForDate = (date: Date) => {
    return reservations.filter((reservation) => isSameDay(parseISO(reservation.fecha), date))
  }

  const selectedDateReservations = selectedDate ? getReservationsForDate(selectedDate) : []

  // Get dates that have reservations for calendar highlighting
  const reservationDates = reservations.map((reservation) => parseISO(reservation.fecha))

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <CalendarDays className="h-5 w-5 mr-2" />
            Calendario de Reservas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={onDateSelect}
            locale={es}
            className="rounded-md border"
            modifiers={{
              hasReservation: reservationDates,
            }}
            modifiersStyles={{
              hasReservation: {
                backgroundColor: "hsl(var(--primary))",
                color: "hsl(var(--primary-foreground))",
              },
            }}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            {selectedDate
              ? `Reservas para ${format(selectedDate, "d 'de' MMMM, yyyy", { locale: es })}`
              : "Selecciona una fecha"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {selectedDate ? (
            selectedDateReservations.length > 0 ? (
              <div className="space-y-4">
                {selectedDateReservations.map((reservation) => (
                  <div
                    key={reservation.id}
                    className="p-4 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                    onClick={() => onReservationSelect(reservation)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium flex items-center">
                        <MapPin className="h-4 w-4 mr-2 text-primary" />
                        {getCommonAreaName(reservation.area_comun)}
                      </h4>
                      <Badge variant="outline">Reservado</Badge>
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="h-4 w-4 mr-2" />
                      {reservation.hora_inicio} - {reservation.hora_salida}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <CalendarDays className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No hay reservas para esta fecha</p>
                <Button className="mt-4" size="sm">
                  Crear Reserva
                </Button>
              </div>
            )
          ) : (
            <div className="text-center py-8">
              <CalendarDays className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Selecciona una fecha para ver las reservas</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
