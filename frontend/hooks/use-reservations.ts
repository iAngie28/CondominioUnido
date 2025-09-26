"use client"

import { useState, useEffect } from "react"
import { apiClient } from "@/lib/api"
import type { Reserva, AreaComun } from "@/lib/types"

export function useReservations() {
  const [reservations, setReservations] = useState<Reserva[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchReservations = async () => {
    setLoading(true)
    setError(null)

    const response = await apiClient.get<Reserva[]>("/reservas/")

    if (response.data) {
      setReservations(response.data)
    } else {
      setError(response.error || "Error al cargar reservas")
    }

    setLoading(false)
  }

  const createReservation = async (reservationData: Omit<Reserva, "id">) => {
    const response = await apiClient.post<Reserva>("/reservas/", reservationData)

    if (response.data) {
      setReservations((prev) => [...prev, response.data!])
      return { success: true, data: response.data }
    } else {
      return { success: false, error: response.error }
    }
  }

  const updateReservation = async (id: number, reservationData: Partial<Reserva>) => {
    const response = await apiClient.patch<Reserva>(`/reservas/${id}/`, reservationData)

    if (response.data) {
      setReservations((prev) => prev.map((reservation) => (reservation.id === id ? response.data! : reservation)))
      return { success: true, data: response.data }
    } else {
      return { success: false, error: response.error }
    }
  }

  const deleteReservation = async (id: number) => {
    const response = await apiClient.delete(`/reservas/${id}/`)

    if (response.status === 204 || response.status === 200) {
      setReservations((prev) => prev.filter((reservation) => reservation.id !== id))
      return { success: true }
    } else {
      return { success: false, error: response.error }
    }
  }

  useEffect(() => {
    fetchReservations()
  }, [])

  return {
    reservations,
    loading,
    error,
    fetchReservations,
    createReservation,
    updateReservation,
    deleteReservation,
  }
}

export function useCommonAreas() {
  const [commonAreas, setCommonAreas] = useState<AreaComun[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchCommonAreas = async () => {
    setLoading(true)
    setError(null)

    const response = await apiClient.get<AreaComun[]>("/areas-comunes/")

    if (response.data) {
      setCommonAreas(response.data)
    } else {
      setError(response.error || "Error al cargar áreas comunes")
    }

    setLoading(false)
  }

  useEffect(() => {
    fetchCommonAreas()
  }, [])

  return {
    commonAreas,
    loading,
    error,
    fetchCommonAreas,
  }
}
