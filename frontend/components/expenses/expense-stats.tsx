"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Expensa } from "@/lib/types"
import { CreditCard, TrendingUp, AlertCircle, CheckCircle } from "lucide-react"

interface ExpenseStatsProps {
  expenses: Expensa[]
}

export function ExpenseStats({ expenses }: ExpenseStatsProps) {
  const totalExpenses = expenses.length
  const paidExpenses = expenses.filter((e) => e.estado === "pagada").length
  const pendingExpenses = expenses.filter((e) => e.estado === "pendiente").length
  const overdueExpenses = expenses.filter((e) => e.estado === "vencida").length

  const totalAmount = expenses.reduce((sum, expense) => {
    const amount = Number.parseFloat(expense.monto) - Number.parseFloat(expense.descuento)
    return sum + amount
  }, 0)

  const paidAmount = expenses
    .filter((e) => e.estado === "pagada")
    .reduce((sum, expense) => {
      const amount = Number.parseFloat(expense.monto) - Number.parseFloat(expense.descuento)
      return sum + amount
    }, 0)

  const pendingAmount = expenses
    .filter((e) => e.estado === "pendiente")
    .reduce((sum, expense) => {
      const amount = Number.parseFloat(expense.monto) - Number.parseFloat(expense.descuento)
      return sum + amount
    }, 0)

  const collectionRate = totalExpenses > 0 ? (paidExpenses / totalExpenses) * 100 : 0

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Expensas</CardTitle>
          <CreditCard className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalExpenses}</div>
          <p className="text-xs text-muted-foreground">${totalAmount.toLocaleString()} en total</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Pagadas</CardTitle>
          <CheckCircle className="h-4 w-4 text-green-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-green-600">{paidExpenses}</div>
          <p className="text-xs text-muted-foreground">${paidAmount.toLocaleString()} recaudado</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Pendientes</CardTitle>
          <AlertCircle className="h-4 w-4 text-yellow-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-yellow-600">{pendingExpenses}</div>
          <p className="text-xs text-muted-foreground">${pendingAmount.toLocaleString()} por cobrar</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Tasa de Cobro</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{collectionRate.toFixed(1)}%</div>
          <p className="text-xs text-muted-foreground">{overdueExpenses} vencidas</p>
        </CardContent>
      </Card>
    </div>
  )
}
