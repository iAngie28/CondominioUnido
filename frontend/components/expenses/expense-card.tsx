"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { Expensa, Casa } from "@/lib/types"
import { CreditCard, MoreHorizontal, Edit, Trash2, CheckCircle, Calendar } from "lucide-react"

interface ExpenseCardProps {
  expense: Expensa
  properties: Casa[]
  onEdit: (expense: Expensa) => void
  onDelete: (id: number) => void
  onMarkAsPaid: (id: number) => void
}

const getStatusColor = (estado: string) => {
  switch (estado) {
    case "pagada":
      return "bg-green-100 text-green-800"
    case "pendiente":
      return "bg-yellow-100 text-yellow-800"
    case "vencida":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const getStatusText = (estado: string) => {
  switch (estado) {
    case "pagada":
      return "Pagada"
    case "pendiente":
      return "Pendiente"
    case "vencida":
      return "Vencida"
    default:
      return estado
  }
}

export function ExpenseCard({ expense, properties, onEdit, onDelete, onMarkAsPaid }: ExpenseCardProps) {
  const getPropertyCode = (casaId: number) => {
    const property = properties.find((p) => p.id === casaId)
    return property?.codigo || `Casa ${casaId}`
  }

  const finalAmount = Number.parseFloat(expense.monto) - Number.parseFloat(expense.descuento)

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-semibold flex items-center">
          <CreditCard className="h-5 w-5 mr-2 text-primary" />
          {getPropertyCode(expense.casa)}
        </CardTitle>
        <div className="flex items-center space-x-2">
          <Badge variant="secondary" className={getStatusColor(expense.estado)}>
            {getStatusText(expense.estado)}
          </Badge>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {expense.estado === "pendiente" && (
                <DropdownMenuItem onClick={() => onMarkAsPaid(expense.id)}>
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Marcar como Pagada
                </DropdownMenuItem>
              )}
              <DropdownMenuItem onClick={() => onEdit(expense)}>
                <Edit className="h-4 w-4 mr-2" />
                Editar
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDelete(expense.id)} className="text-destructive">
                <Trash2 className="h-4 w-4 mr-2" />
                Eliminar
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center text-sm text-muted-foreground">
              <Calendar className="h-4 w-4 mr-2" />
              {expense.mes} {expense.ano}
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">${finalAmount.toLocaleString()}</div>
              {Number.parseFloat(expense.descuento) > 0 && (
                <div className="text-sm text-muted-foreground">
                  <span className="line-through">${Number.parseFloat(expense.monto).toLocaleString()}</span>
                  <span className="ml-2 text-green-600">-${Number.parseFloat(expense.descuento).toLocaleString()}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
