"use client"

import { useState, useEffect } from "react"
import { apiClient } from "@/lib/api"
import type { Comunicado, Incidente } from "@/lib/types"

export function useCommunications() {
  const [communications, setCommunications] = useState<Comunicado[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchCommunications = async () => {
    setLoading(true)
    setError(null)

    const response = await apiClient.get<Comunicado[]>("/comunicados/")

    if (response.data) {
      setCommunications(response.data)
    } else {
      setError(response.error || "Error al cargar comunicados")
    }

    setLoading(false)
  }

  const createCommunication = async (communicationData: Omit<Comunicado, "id" | "fecha_creacion">) => {
    const response = await apiClient.post<Comunicado>("/comunicados/", communicationData)

    if (response.data) {
      setCommunications((prev) => [response.data!, ...prev])
      return { success: true, data: response.data }
    } else {
      return { success: false, error: response.error }
    }
  }

  const updateCommunication = async (id: number, communicationData: Partial<Comunicado>) => {
    const response = await apiClient.patch<Comunicado>(`/comunicados/${id}/`, communicationData)

    if (response.data) {
      setCommunications((prev) => prev.map((comm) => (comm.id === id ? response.data! : comm)))
      return { success: true, data: response.data }
    } else {
      return { success: false, error: response.error }
    }
  }

  const markAsRead = async (id: number) => {
    return await updateCommunication(id, { estado: "visto" })
  }

  const deleteCommunication = async (id: number) => {
    const response = await apiClient.delete(`/comunicados/${id}/`)

    if (response.status === 204 || response.status === 200) {
      setCommunications((prev) => prev.filter((comm) => comm.id !== id))
      return { success: true }
    } else {
      return { success: false, error: response.error }
    }
  }

  useEffect(() => {
    fetchCommunications()
  }, [])

  return {
    communications,
    loading,
    error,
    fetchCommunications,
    createCommunication,
    updateCommunication,
    markAsRead,
    deleteCommunication,
  }
}

export function useIncidents() {
  const [incidents, setIncidents] = useState<Incidente[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchIncidents = async () => {
    setLoading(true)
    setError(null)

    const response = await apiClient.get<Incidente[]>("/incidentes/")

    if (response.data) {
      setIncidents(response.data)
    } else {
      setError(response.error || "Error al cargar incidentes")
    }

    setLoading(false)
  }

  const createIncident = async (incidentData: Omit<Incidente, "id" | "fecha_creacion">) => {
    const response = await apiClient.post<Incidente>("/incidentes/", incidentData)

    if (response.data) {
      setIncidents((prev) => [response.data!, ...prev])
      return { success: true, data: response.data }
    } else {
      return { success: false, error: response.error }
    }
  }

  const updateIncident = async (id: number, incidentData: Partial<Incidente>) => {
    const response = await apiClient.patch<Incidente>(`/incidentes/${id}/`, incidentData)

    if (response.data) {
      setIncidents((prev) => prev.map((incident) => (incident.id === id ? response.data! : incident)))
      return { success: true, data: response.data }
    } else {
      return { success: false, error: response.error }
    }
  }

  const deleteIncident = async (id: number) => {
    const response = await apiClient.delete(`/incidentes/${id}/`)

    if (response.status === 204 || response.status === 200) {
      setIncidents((prev) => prev.filter((incident) => incident.id !== id))
      return { success: true }
    } else {
      return { success: false, error: response.error }
    }
  }

  useEffect(() => {
    fetchIncidents()
  }, [])

  return {
    incidents,
    loading,
    error,
    fetchIncidents,
    createIncident,
    updateIncident,
    deleteIncident,
  }
}
