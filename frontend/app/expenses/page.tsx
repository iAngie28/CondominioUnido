"use client"

import { useState } from "react"
import { Header } from "@/components/layout/header"
import { Button } from "@/components/ui/button"
import { ExpenseCard } from "@/components/expenses/expense-card"
import { ExpenseForm } from "@/components/expenses/expense-form"
import { ExpenseStats } from "@/components/expenses/expense-stats"
import { ExpenseFilters } from "@/components/expenses/expense-filters"
import { useExpenses } from "@/hooks/use-expenses"
import { useProperties } from "@/hooks/use-properties"
import type { Expensa } from "@/lib/types"
import { Plus, CreditCard } from "lucide-react"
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

export default function ExpensesPage() {
  const { expenses, loading, createExpense, updateExpense, markAsPaid, deleteExpense } = useExpenses()
  const { properties } = useProperties()
  const [selectedExpense, setSelectedExpense] = useState<Expensa | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [expenseToDelete, setExpenseToDelete] = useState<number | null>(null)

  // Filters
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [yearFilter, setYearFilter] = useState("all")
  const [monthFilter, setMonthFilter] = useState("all")

  // Get available years from expenses
  const availableYears = [...new Set(expenses.map((e) => e.ano))].sort((a, b) => b - a)

  // Filter expenses
  const filteredExpenses = expenses.filter((expense) => {
    const property = properties.find((p) => p.id === expense.casa)
    const propertyMatch = property
      ? property.codigo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.familia.toLowerCase().includes(searchTerm.toLowerCase())
      : false

    const statusMatch = statusFilter === "all" || expense.estado === statusFilter
    const yearMatch = yearFilter === "all" || expense.ano.toString() === yearFilter
    const monthMatch = monthFilter === "all" || expense.mes === monthFilter

    return propertyMatch && statusMatch && yearMatch && monthMatch
  })

  const handleCreateExpense = () => {
    setSelectedExpense(null)
    setShowForm(true)
  }

  const handleEditExpense = (expense: Expensa) => {
    setSelectedExpense(expense)
    setShowForm(true)
  }

  const handleDeleteExpense = (id: number) => {
    setExpenseToDelete(id)
    setShowDeleteDialog(true)
  }

  const confirmDelete = async () => {
    if (expenseToDelete) {
      await deleteExpense(expenseToDelete)
      setShowDeleteDialog(false)
      setExpenseToDelete(null)
    }
  }

  const handleFormSubmit = async (data: Omit<Expensa, "id">) => {
    if (selectedExpense) {
      return await updateExpense(selectedExpense.id, data)
    } else {
      return await createExpense(data)
    }
  }

  const handleClearFilters = () => {
    setSearchTerm("")
    setStatusFilter("all")
    setYearFilter("all")
    setMonthFilter("all")
  }

  if (loading) {
    return (
      <div className="flex-1 space-y-6 p-6">
        <Header title="Expensas" subtitle="Gestión de pagos y cuotas de mantenimiento" />
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center justify-between">
        <Header title="Expensas" subtitle="Gestión de pagos y cuotas de mantenimiento" />
        <Button onClick={handleCreateExpense}>
          <Plus className="h-4 w-4 mr-2" />
          Nueva Expensa
        </Button>
      </div>

      <ExpenseStats expenses={expenses} />

      <ExpenseFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        yearFilter={yearFilter}
        onYearFilterChange={setYearFilter}
        monthFilter={monthFilter}
        onMonthFilterChange={setMonthFilter}
        onClearFilters={handleClearFilters}
        availableYears={availableYears}
      />

      {filteredExpenses.length === 0 ? (
        <div className="text-center py-12">
          <CreditCard className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-muted-foreground mb-2">
            {expenses.length === 0 ? "No hay expensas registradas" : "No se encontraron expensas"}
          </h3>
          <p className="text-muted-foreground mb-4">
            {expenses.length === 0 ? "Comienza creando la primera expensa" : "Intenta ajustar los filtros de búsqueda"}
          </p>
          {expenses.length === 0 && (
            <Button onClick={handleCreateExpense}>
              <Plus className="h-4 w-4 mr-2" />
              Crear Primera Expensa
            </Button>
          )}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredExpenses.map((expense) => (
            <ExpenseCard
              key={expense.id}
              expense={expense}
              properties={properties}
              onEdit={handleEditExpense}
              onDelete={handleDeleteExpense}
              onMarkAsPaid={markAsPaid}
            />
          ))}
        </div>
      )}

      <ExpenseForm
        expense={selectedExpense}
        properties={properties}
        open={showForm}
        onOpenChange={setShowForm}
        onSubmit={handleFormSubmit}
      />

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. La expensa será eliminada permanentemente.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
