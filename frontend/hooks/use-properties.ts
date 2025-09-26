"use client"

import { useState, useEffect } from "react"
import { apiClient } from "@/lib/api"
import type { Casa } from "@/lib/types"

export function useProperties() {
  const [properties, setProperties] = useState<Casa[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchProperties = async () => {
    setLoading(true)
    setError(null)

    const response = await apiClient.get<Casa[]>("/casas/")

    if (response.data) {
      setProperties(response.data)
    } else {
      setError(response.error || "Error al cargar propiedades")
    }

    setLoading(false)
  }

  const createProperty = async (propertyData: Omit<Casa, "id">) => {
    const response = await apiClient.post<Casa>("/casas/", propertyData)

    if (response.data) {
      setProperties((prev) => [...prev, response.data!])
      return { success: true, data: response.data }
    } else {
      return { success: false, error: response.error }
    }
  }

  const updateProperty = async (id: number, propertyData: Partial<Casa>) => {
    const response = await apiClient.patch<Casa>(`/casas/${id}/`, propertyData)

    if (response.data) {
      setProperties((prev) => prev.map((property) => (property.id === id ? response.data! : property)))
      return { success: true, data: response.data }
    } else {
      return { success: false, error: response.error }
    }
  }

  const deleteProperty = async (id: number) => {
    const response = await apiClient.delete(`/casas/${id}/`)

    if (response.status === 204 || response.status === 200) {
      setProperties((prev) => prev.filter((property) => property.id !== id))
      return { success: true }
    } else {
      return { success: false, error: response.error }
    }
  }

  useEffect(() => {
    fetchProperties()
  }, [])

  return {
    properties,
    loading,
    error,
    fetchProperties,
    createProperty,
    updateProperty,
    deleteProperty,
  }
}
