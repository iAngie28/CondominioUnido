"use client"

import { useState, useEffect } from "react"
import { apiClient } from "@/lib/api"
import type { Mascota } from "@/lib/types"

export function usePets() {
  const [pets, setPets] = useState<Mascota[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchPets = async () => {
    setLoading(true)
    setError(null)

    const response = await apiClient.get<Mascota[]>("/mascotas/")

    if (response.data) {
      setPets(response.data)
    } else {
      setError(response.error || "Error al cargar mascotas")
    }

    setLoading(false)
  }

  const createPet = async (petData: Omit<Mascota, "id">) => {
    const response = await apiClient.post<Mascota>("/mascotas/", petData)

    if (response.data) {
      setPets((prev) => [...prev, response.data!])
      return { success: true, data: response.data }
    } else {
      return { success: false, error: response.error }
    }
  }

  const updatePet = async (id: number, petData: Partial<Mascota>) => {
    const response = await apiClient.patch<Mascota>(`/mascotas/${id}/`, petData)

    if (response.data) {
      setPets((prev) => prev.map((pet) => (pet.id === id ? response.data! : pet)))
      return { success: true, data: response.data }
    } else {
      return { success: false, error: response.error }
    }
  }

  const deletePet = async (id: number) => {
    const response = await apiClient.delete(`/mascotas/${id}/`)

    if (response.status === 204 || response.status === 200) {
      setPets((prev) => prev.filter((pet) => pet.id !== id))
      return { success: true }
    } else {
      return { success: false, error: response.error }
    }
  }

  useEffect(() => {
    fetchPets()
  }, [])

  return {
    pets,
    loading,
    error,
    fetchPets,
    createPet,
    updatePet,
    deletePet,
  }
}
