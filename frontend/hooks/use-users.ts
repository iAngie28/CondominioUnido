"use client"

import { useState, useEffect } from "react"
import { apiClient } from "@/lib/api"
import type { Perfil, Rol } from "@/lib/types"

export function useUsers() {
  const [profiles, setProfiles] = useState<Perfil[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchProfiles = async () => {
    setLoading(true)
    setError(null)

    const response = await apiClient.get<Perfil[]>("/perfiles/")

    if (response.data) {
      setProfiles(response.data)
    } else {
      setError(response.error || "Error al cargar perfiles")
    }

    setLoading(false)
  }

  const createProfile = async (profileData: Omit<Perfil, "id">) => {
    const response = await apiClient.post<Perfil>("/perfiles/", profileData)

    if (response.data) {
      setProfiles((prev) => [...prev, response.data!])
      return { success: true, data: response.data }
    } else {
      return { success: false, error: response.error }
    }
  }

  const updateProfile = async (id: number, profileData: Partial<Perfil>) => {
    const response = await apiClient.patch<Perfil>(`/perfiles/${id}/`, profileData)

    if (response.data) {
      setProfiles((prev) => prev.map((profile) => (profile.id === id ? response.data! : profile)))
      return { success: true, data: response.data }
    } else {
      return { success: false, error: response.error }
    }
  }

  const deleteProfile = async (id: number) => {
    const response = await apiClient.delete(`/perfiles/${id}/`)

    if (response.status === 204 || response.status === 200) {
      setProfiles((prev) => prev.filter((profile) => profile.id !== id))
      return { success: true }
    } else {
      return { success: false, error: response.error }
    }
  }

  useEffect(() => {
    fetchProfiles()
  }, [])

  return {
    profiles,
    loading,
    error,
    fetchProfiles,
    createProfile,
    updateProfile,
    deleteProfile,
  }
}

export function useRoles() {
  const [roles, setRoles] = useState<Rol[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchRoles = async () => {
    setLoading(true)
    setError(null)

    const response = await apiClient.get<Rol[]>("/roles/")

    if (response.data) {
      setRoles(response.data)
    } else {
      setError(response.error || "Error al cargar roles")
    }

    setLoading(false)
  }

  const createRole = async (roleData: Omit<Rol, "id">) => {
    const response = await apiClient.post<Rol>("/roles/", roleData)

    if (response.data) {
      setRoles((prev) => [...prev, response.data!])
      return { success: true, data: response.data }
    } else {
      return { success: false, error: response.error }
    }
  }

  const updateRole = async (id: number, roleData: Partial<Rol>) => {
    const response = await apiClient.patch<Rol>(`/roles/${id}/`, roleData)

    if (response.data) {
      setRoles((prev) => prev.map((role) => (role.id === id ? response.data! : role)))
      return { success: true, data: response.data }
    } else {
      return { success: false, error: response.error }
    }
  }

  const deleteRole = async (id: number) => {
    const response = await apiClient.delete(`/roles/${id}/`)

    if (response.status === 204 || response.status === 200) {
      setRoles((prev) => prev.filter((role) => role.id !== id))
      return { success: true }
    } else {
      return { success: false, error: response.error }
    }
  }

  useEffect(() => {
    fetchRoles()
  }, [])

  return {
    roles,
    loading,
    error,
    fetchRoles,
    createRole,
    updateRole,
    deleteRole,
  }
}
