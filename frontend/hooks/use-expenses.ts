"use client"

import { useState, useEffect } from "react"
import { apiClient } from "@/lib/api"
import type { Expensa } from "@/lib/types"

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expensa[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchExpenses = async () => {
    setLoading(true)
    setError(null)

    const response = await apiClient.get<Expensa[]>("/expensas/")

    if (response.data) {
      setExpenses(response.data)
    } else {
      setError(response.error || "Error al cargar expensas")
    }

    setLoading(false)
  }

  const createExpense = async (expenseData: Omit<Expensa, "id">) => {
    const response = await apiClient.post<Expensa>("/expensas/", expenseData)

    if (response.data) {
      setExpenses((prev) => [...prev, response.data!])
      return { success: true, data: response.data }
    } else {
      return { success: false, error: response.error }
    }
  }

  const updateExpense = async (id: number, expenseData: Partial<Expensa>) => {
    const response = await apiClient.patch<Expensa>(`/expensas/${id}/`, expenseData)

    if (response.data) {
      setExpenses((prev) => prev.map((expense) => (expense.id === id ? response.data! : expense)))
      return { success: true, data: response.data }
    } else {
      return { success: false, error: response.error }
    }
  }

  const markAsPaid = async (id: number) => {
    return await updateExpense(id, { estado: "pagada" })
  }

  const deleteExpense = async (id: number) => {
    const response = await apiClient.delete(`/expensas/${id}/`)

    if (response.status === 204 || response.status === 200) {
      setExpenses((prev) => prev.filter((expense) => expense.id !== id))
      return { success: true }
    } else {
      return { success: false, error: response.error }
    }
  }

  useEffect(() => {
    fetchExpenses()
  }, [])

  return {
    expenses,
    loading,
    error,
    fetchExpenses,
    createExpense,
    updateExpense,
    markAsPaid,
    deleteExpense,
  }
}
