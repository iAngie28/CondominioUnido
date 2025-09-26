"use client"

import { useState } from "react"
import { Header } from "@/components/layout/header"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ReservationCalendar } from "@/components/reservations/reservation-calendar"
import { ReservationForm } from "@/components/reservations/reservation-form"
import { ReservationList } from "@/components/reservations/reservation-list"
import { useReservations, useCommonAreas } from "@/hooks/use-reservations"
import type { Reserva } from "@/lib/types"
import { Plus, Calendar, List } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

export default function ReservationsPage() {
  const { reservations, loading, createReservation, updateReservation, deleteReservation } = useReservations()
  const { commonAreas } = useCommonAreas()
  const [selectedReservation, setSelectedReservation] = useState<Reserva | null>(null)
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined)
  const [showForm, setShowForm] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [reservationToDelete, setReservationToDelete] = useState<number | null>(null)

  const handleCreateReservation = () => {
    setSelectedReservation(null)
    setShowForm(true)
  }

  const handleEditReservation = (reservation: Reserva) => {
    setSelectedReservation(reservation)
    setShowForm(true)
  }

  const handleDeleteReservation = (id: number) => {
    setReservationToDelete(id)
    setShowDeleteDialog(true)
  }

  const confirmDelete = async () => {
    if (reservationToDelete) {
      await deleteReservation(reservationToDelete)
      setShowDeleteDialog(false)
      setReservationToDelete(null)
    }
  }

  const handleFormSubmit = async (data: Omit<Reserva, "id">) => {
    if (selectedReservation) {
      return await updateReservation(selectedReservation.id, data)
    } else {
      return await createReservation(data)
    }
  }

  if (loading) {
    return (
      <div className="flex-1 space-y-6 p-6">
        <Header title="Reservas" subtitle="Gestión de reservas de áreas comunes" />
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center justify-between">
        <Header title="Reservas" subtitle="Gestión de reservas de áreas comunes" />
        <Button onClick={handleCreateReservation}>
          <Plus className="h-4 w-4 mr-2" />
          Nueva Reserva
        </Button>
      </div>

      <Tabs defaultValue="calendar" className="space-y-6">
        <TabsList>
          <TabsTrigger value="calendar" className="flex items-center">
            <Calendar className="h-4 w-4 mr-2" />
            Calendario
          </TabsTrigger>
          <TabsTrigger value="list" className="flex items-center">
            <List className="h-4 w-4 mr-2" />
            Lista
          </TabsTrigger>
        </TabsList>

        <TabsContent value="calendar" className="space-y-6">
          <ReservationCalendar
            reservations={reservations}
            commonAreas={commonAreas}
            selectedDate={selectedDate}
            onDateSelect={setSelectedDate}
            onReservationSelect={handleEditReservation}
          />
        </TabsContent>

        <TabsContent value="list" className="space-y-6">
          {reservations.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-muted-foreground mb-2">No hay reservas registradas</h3>
              <p className="text-muted-foreground mb-4">Comienza creando tu primera reserva de área común</p>
              <Button onClick={handleCreateReservation}>
                <Plus className="h-4 w-4 mr-2" />
                Crear Primera Reserva
              </Button>
            </div>
          ) : (
            <ReservationList
              reservations={reservations}
              commonAreas={commonAreas}
              onEdit={handleEditReservation}
              onDelete={handleDeleteReservation}
            />
          )}
        </TabsContent>
      </Tabs>

      <ReservationForm
        reservation={selectedReservation}
        commonAreas={commonAreas}
        selectedDate={selectedDate}
        open={showForm}
        onOpenChange={setShowForm}
        onSubmit={handleFormSubmit}
      />

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Cancelar reserva?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. La reserva será cancelada permanentemente.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Mantener Reserva</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Cancelar Reserva
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
