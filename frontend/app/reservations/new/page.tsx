"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/layout/header"
import { ReservationForm } from "@/components/reservations/reservation-form"
import { useReservations, useCommonAreas } from "@/hooks/use-reservations"
import type { Reserva } from "@/lib/types"

export default function NewReservationPage() {
  const router = useRouter()
  const { createReservation } = useReservations()
  const { commonAreas } = useCommonAreas()
  const [showForm, setShowForm] = useState(true)

  const handleFormSubmit = async (data: Omit<Reserva, "id">) => {
    const result = await createReservation(data)
    if (result.success) {
      router.push("/reservations")
    }
    return result
  }

  const handleFormClose = () => {
    router.push("/reservations")
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      <Header title="Nueva Reserva" subtitle="Reservar área común" />

      <ReservationForm
        commonAreas={commonAreas}
        open={showForm}
        onOpenChange={handleFormClose}
        onSubmit={handleFormSubmit}
      />
    </div>
  )
}
